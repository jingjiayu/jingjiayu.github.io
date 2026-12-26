"""Mirror a verified published Sites checkout. Only write to the selected Atlas folder."""
from pathlib import Path
import gzip, hashlib, json, http.client, argparse, concurrent.futures, re, subprocess, time, urllib.request
from urllib.parse import urljoin, urlsplit

root = Path(__file__).resolve().parents[1]
arg = argparse.ArgumentParser()
arg.add_argument("atlas", choices=["circuit", "organoid"])
arg.add_argument("checkout", type=Path)
arg.add_argument("published_sha")
arg.add_argument("published_file_count", type=int, help="Sites archive count including hosting.json")
arg.add_argument("--offline-dist", type=Path, help="Verify a local runtime copy in a disconnected staging branch, with no network requests")
args = arg.parse_args()
source = args.checkout.resolve()
slug = f"neural-{args.atlas}-atlas"
dest = root / slug
origin = f"https://{slug}.wwwwhale.chatgpt.site/"
base = f"https://jingjiayu.github.io/{slug}/"

def require(ok, message):
    if not ok:
        raise SystemExit(message)

def git(*cmd):
    return subprocess.check_output(["git", "-C", source, *cmd], text=True).strip()

def local_git(*cmd):
    return subprocess.check_output(["git", "-C", root, *cmd], text=True).strip()

def digest(data):
    return hashlib.sha256(data).hexdigest()

def check_portable_overlay(html):
    # Decode the one compacted input as JSON, without executing upstream JS.
    raw = (source/"priority-reviewed.js").read_bytes()
    prefix, marker, body = raw.partition(b"const rows = [")
    rows, end, suffix = body.partition(b"\n  ];")
    require(marker and end and prefix+b"const words = " in html and b".map(unpack);"+suffix in html,
            "Unexpected compacted overlay format")
    words = json.loads(html.split(prefix+b"const words = ",1)[1].split(b";\n  const fields = ",1)[0])
    fields = json.loads(html.split(b";\n  const fields = ",1)[1].split(b";\n  function unpack(v)",1)[0])
    payload = html.split(b".map(unpack);"+suffix,1)[0].rsplit(b"\n  const rows = ",1)[1]
    def unpack(value):
        if not isinstance(value,list):
            return words[value] if type(value) is int else value
        if value[0]==-1:
            return value[1]
        items = map(unpack,value[1:])
        return dict(zip(fields[value[0]-1],items,strict=True)) if value[0] else list(items)
    original = json.loads(b"["+rows.rstrip().rstrip(b",")+b"]")
    require([unpack(row) for row in json.loads(payload)]==original, "Stale compacted offline overlay")

require(git("rev-parse","HEAD")==args.published_sha and not git("status","--porcelain"), "Need clean published revision")
require(not dest.is_symlink() and not any(p.is_symlink() for p in dest.rglob("*")), "Unsafe destination")
tracked = set(git("ls-files").splitlines())
circuit = args.atlas == "circuit"
integrated = circuit and "atlas.html" in tracked
require(not circuit or integrated, "Circuit requires the integrated Atlas checkout")
retirable = {}
if args.offline_dist is not None:
    branch = local_git("branch","--show-current")
    require(integrated and (not branch or branch.startswith("staging/")) and
            not local_git("remote"), "Offline mode requires a disconnected Pages staging checkout")
    staged = args.offline_dist.resolve()
    require(staged.is_dir() and not staged.is_relative_to(root), "Invalid offline input")
if integrated:
    # Only a local staging branch may bootstrap the v273 maintenance baseline.
    # Future runs need history back to the last change to this subtree, even
    # when the other Atlas has since been published on the same Pages branch.
    pages_head = local_git("rev-parse","HEAD")
    last = local_git("log","-1","--format=%H%n%B","--",slug)
    if last.splitlines()[:1] == ["4c272a49925995de08dfe531356f27c99d31724b"]:
        require(args.offline_dist is not None, "Bootstrap v273 in disconnected staging")
        previous = "91c0c9bd4566b892db5634ff3140c888b464b833"
    else:
        markers = re.findall(r"^Sites v([0-9]+) ([0-9a-f]{40})$",last,re.M)
        require(len(markers)==1 and int(markers[0][0])>=273,
                "Unrecognized Circuit history. Fetch the last Circuit commit and check for independent edits")
        previous = markers[0][1]
    require(subprocess.run(["git","-C",source,"merge-base","--is-ancestor",previous,args.published_sha]).returncode==0,
            "Sites history missing or diverged. Fetch the previous release and check ancestry")
    if args.offline_dist is None:
        require(not local_git("status","--porcelain","--",slug), "Uncommitted Circuit changes")
    # This exact set of redundant script copies can retire only when the v271
    # hashes still match. New assets and editorial changes require review.
    approved = (root/".github/circuit-offline-v271.json").read_bytes()
    require(digest(approved)=="ef7ad9ad3a79426a498b2dd693fb22ed05326c43accaecbc2be1554f43cd06d1",
            "Unreviewed changes to offline allowlist")
    retirable = json.loads(approved)
    require(len(retirable)==40 and all(re.fullmatch(r"[a-z0-9.-]+\.js", f) for f in retirable), "Invalid v271 duplicates")
    require(set(json.loads((source/"scripts/offline-only.json").read_text()))==set(retirable)
            and set(retirable)<=tracked, "Review offline source list")
    template = re.compile(r'  <!-- Inert source order[^\n]*-->\s*<template id="offline-scripts">([\s\S]*?)</template>\s*')
    raw = (source/'index.html').read_text()
    homepage, n = template.subn('',raw)
    require(n==1, "Unexpected offline template")
    names = set(re.findall(r'<script defer src="\./([^"]+)"',template.search(raw)[1]))
    require(names==set(retirable)|{'language.js','app.js','pubmed.js'}, "Unexpected script in template")
    offline = (source/"offline.html").read_bytes()
    require(not re.search(rb'<script\b[^>]*\bsrc=', offline, re.I), "Offline export must be self-contained")
    for name in sorted((names|{"theme.js","styles.css"})-{"priority-reviewed.js"}):
        require((source/name).read_bytes() in offline, "Stale offline export: "+name)
    check_portable_overlay(offline)
    del offline

def public_data(f):
    if integrated and f=="index.html":
        return homepage.encode()
    return (source/f).read_bytes()

if circuit:
    # Retain archived data assets independently of the visible inventory.
    files = {"index.html","inventory.html","offline.html","screening.js","expanded-search.js"}
    files.update({'robots.txt','sitemap.xml','reader.css'})
    files.update(f for f in tracked if re.fullmatch(r'papers/[0-9]+/index\.html|topics/(?:(?:regions|methods|behaviors)/[a-z0-9-]+/(?:page-[1-9][0-9]*/)?)?index\.html',f))
    if integrated:
        files.add('atlas.html')
        files.update('atlas/'+n for n in ('abc.json allen.json ibl.json ccf-zh.json ccf.json ccf.bin '
            'ccf.css ccf.js explore.js guide.js locale.js network.js references.js shared.js style.css '
            'sources.html catalog-zh.bin evidence.bin matches.bin').split())
    for name in ('index.html','inventory.html','offline.html'):
        files.update(re.findall(r'(?:src|href)="\./([a-zA-Z0-9.-]+\.(?:js|css|ico|svg|html))', public_data(name).decode()))
    files.update(f for f in tracked if re.fullmatch(r"screening/(?:20\d\d\.json|manifest\.json|all-hits\.csv)", f))
    files.update(f for f in tracked if re.fullmatch(r"catalog/(?:page-[1-9]\d*|manifest|filters|search-(?:en|both))\.json", f))
else:
    files = {f[5:] for f in tracked if f.startswith("dist/")}
    source /= "dist"
    for f in files:
        require(re.fullmatch(r"(?:[A-Za-z0-9_-]+/)*index\.html|assets/[a-zA-Z0-9_.-]+\.(?:svg|js|css|webp|png|woff2)|robots\.txt|sitemap\.xml|\.nojekyll",f), "Check new asset: "+f)
require(len(files)+1 == args.published_file_count, f"Review file set: {len(files)} static files")
require(all((source/f).is_file() and (source/f).resolve()==source/f for f in files), "Missing or linked input")
existing = {f.relative_to(dest).as_posix() for f in dest.rglob("*") if f.is_file()}
if circuit:
    require(files<=tracked and not files.intersection(retirable), "Unknown dependency or offline script exposed")
    expected = set("""index.html inventory.html offline.html robots.txt sitemap.xml reader.css styles.css
        favicon.svg favicon.ico app.js catalog-meta.js catalog.js inventory-app.js language.js pubmed.js
        theme.js screening.js expanded-search.js atlas.html""".split())
    require({f for f in files if "/" not in f}==expected, "Review Circuit runtime dependencies")
    # Reconcile the independent Atlas projections with the actual published
    # shards. A correct file count alone cannot detect stale daily indexes.
    raw_manifest = public_data("catalog/manifest.json")
    manifest = json.loads(raw_manifest)
    versions = manifest["versions"]
    meta = public_data("catalog-meta.js")
    require(b"window.ATLAS_META="+raw_manifest.rstrip()+b";" in meta, "Stale catalogue metadata")
    for f in ("index.html","atlas.html"):
        require(("catalog-meta.js?v="+digest(meta)[:16]).encode() in public_data(f), "Stale metadata pointer: "+f)
    require({f for f in files if f.startswith("catalog/")}==
            {"catalog/"+key+".json" for key in versions}|{"catalog/manifest.json"}, "Catalogue files differ")
    formal, ids, titles = set(), set(), {}
    for key, version in versions.items():
        data = public_data("catalog/"+key+".json").rstrip()
        shard = json.loads(data)
        require(shard["version"]==version==digest(data.split(b',"rows":',1)[1][:-1])[:16], "Stale shard: "+key)
        if not key.startswith("page-"):
            continue
        for rec in shard["rows"]["records"]:
            pid = rec["pmid"]
            require(re.fullmatch(r"[0-9]+",pid) and pid not in ids, "Invalid or duplicate PMID")
            ids.add(pid)
            if rec.get("source")!="provisional":
                formal.add(pid)
                titles[pid] = rec["titleZh"]
    require(len(ids)==manifest["total"] and len(ids-formal)==manifest["provisional"], "Catalogue counts differ")
    require({"papers/"+pid+"/index.html" for pid in ids}=={f for f in files if f.startswith("papers/")},
            "PMID and reading page sets differ")
    def projection(name):
        return json.loads(gzip.decompress(public_data("atlas/"+name+".bin")))
    graph = projection("evidence")
    matches = projection("matches")
    zh = projection("catalog-zh")
    require(graph["catalogSha256"]==digest(raw_manifest) and matches["version"]==versions["page-1"] and
            len(graph["papers"])==len(formal) and {p["pmid"] for p in graph["papers"]}==set(matches["rows"])==formal
            and {k:v["title"] for k,v in zh.items()}==titles, "Stale Atlas projection")
    require(all(edge["pmid"] in formal for edge in graph["edges"]), "Unlinked evidence")
    del graph, matches, zh
    controls = public_data("theme.js")
    require(all(s in controls for s in (b"site-footer", b"page-jumps", b"atlas.html?view=", b"Circuits",
                                       b"Functions", b"Cells", b"Insights")), "Missing integrated controls")
if args.offline_dist is not None:
    require({p.relative_to(staged).as_posix() for p in staged.rglob("*") if p.is_file()}==files, "Staging file set differs")
retire = existing-files
require(retire <= set(retirable), "Review removed files before syncing")
for f in retire:
    require(hashlib.sha256((dest/f).read_bytes()).hexdigest()==retirable[f], "Preserve modified file: "+f)

def mirror(f):
    data = public_data(f)
    result = data.replace(origin.encode(),base.encode()) if f.endswith((".html",".xml",".txt",".js",".css")) else data
    # Pages only. Verify the unmodified upstream bytes below.
    if f.endswith('.html'):
        marker = b'</head>'
        require(result.count(marker)==1 and b'jiayu-page-counts.' not in result and b'pages-stats-v2.js' not in result, 'Check HTML: '+f)
        tag = b"""<script defer src="/pages-stats-v2.js" data-site="SITE_KEY"></script><link rel="privacy-policy" href="/privacy.html">""".replace(b'SITE_KEY',args.atlas.encode())
        result = result.replace(marker,tag+marker)
    out = dest/f
    changed = not out.exists() or out.read_bytes()!=result
    if args.offline_dist is not None:
        require((staged/f).resolve()==staged/f and (staged/f).read_bytes()==data, "Offline staging mismatch: "+f)
    elif (circuit and not f.startswith(("papers/","topics/"))) or f in ("papers/40550863/index.html","topics/index.html","topics/regions/mammillary-complex/index.html") or f.startswith("assets/") or f in ("index.html","en/index.html","zh/index.html","sitemap.xml"):
        for n in range(3):
            try:
                req = urllib.request.Request(origin+f, headers={"Cache-Control":"no-cache"})
                with urllib.request.urlopen(req,timeout=35) as response:
                    if response.url.startswith(origin) and response.read()==data:
                        break
            except (OSError, http.client.IncompleteRead):
                pass
            time.sleep(1+n)
        else:
            raise ValueError("Published content mismatch: "+f)
    if f.endswith(".html"):
        if integrated and f in ("atlas.html","atlas/sources.html"):
            require(('rel="canonical" href="'+base+f+'"').encode() in data, 'Missing canonical: '+f)
            require(b'noindex' not in data and b'<!-- header -->' not in data, 'Incomplete Atlas page')
        if circuit and f.startswith(("papers/","topics/")):
            require(('href="'+base+f[:-10]+'"').encode() in data, 'Missing canonical: '+f)
            # Static reading pages share the homepage controls. Permit only
            # the exact relative theme.js tag and inert JSON-LD on these pages.
            controls = ('<script src="' + '../' * f.count('/') + 'theme.js"></script>').encode()
            require(data.count(controls) == 1 and "theme.js" in files, 'Missing shared controls: '+f)
            inert = data.replace(controls, b'').replace(b'<script type="application/ld+json">', b'')
            require(not re.search(rb'<script\b|\son[a-z]+\s*=|(?:href|src)\s*=\s*["\\\x27]?\s*javascript:', inert, re.I), 'Unexpected active content: '+f)
        for ref in re.findall(r'(?:src|href)="([^"]+)"',result.decode()):
            if ref.startswith(("#","$","'","data:")): continue
            if ref in ("/pages-stats-v2.js","/privacy.html"): continue
            if circuit and f == "offline.html" and ref == "./papers/${esc(p.pmid)}/":
                # The offline renderer constructs this URL for each catalogue PMID.
                for shard in sorted(f for f in files if f.startswith("catalog/page-")):
                    for paper in json.loads((source/shard).read_bytes())["rows"]["records"]:
                        pid = str(paper["pmid"])
                        require(re.fullmatch("[0-9]+", pid) and "papers/"+pid+"/index.html" in files, "Missing reading page for "+pid)
                continue
            u = urlsplit(urljoin(base+f,ref))
            if u.netloc!="jingjiayu.github.io" or u.path=="/": continue
            require(u.path.startswith("/"+slug+"/"), f+" invalid path: "+u.path)
            rel = u.path[len(slug)+2:]
            if not rel or rel.endswith("/"): rel+="index.html"
            require(rel in files,f+" missing: "+rel)
    return (out,result) if changed else None
with concurrent.futures.ThreadPoolExecutor(5) as pool:
    changes = [item for item in pool.map(mirror, sorted(files)) if item]
if circuit:
    require(git("rev-parse","HEAD")==args.published_sha and not git("status","--porcelain") and
            local_git("rev-parse","HEAD")==pages_head, "Checkout changed during validation")
    if args.offline_dist is None:
        require(not local_git("status","--porcelain","--",slug), "Concurrent changes in Circuit")
        require(previous!=args.published_sha or not changes, "Independent changes at the same published revision")
for out,data in changes:
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_bytes(data)
# Every source, URL, checksum and link has been checked before retirement.
for f in sorted(retire):
    (dest/f).unlink()
print(slug,len(files),"files checked,",len(changes),"updated,",len(retire),"offline duplicates retired",
      "(offline, local only)" if args.offline_dist is not None else "")

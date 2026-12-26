"""Mirror a verified published Sites checkout. Only write to the selected Atlas folder."""
from pathlib import Path
import json, http.client, argparse, concurrent.futures, re, subprocess, time, urllib.request
from urllib.parse import urljoin, urlsplit

root = Path(__file__).resolve().parents[1]
arg = argparse.ArgumentParser()
arg.add_argument("atlas", choices=["circuit", "organoid"])
arg.add_argument("checkout", type=Path)
arg.add_argument("published_sha")
arg.add_argument("published_file_count", type=int, help="Sites archive count including hosting.json")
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

require(git("rev-parse","HEAD")==args.published_sha and not git("status","--porcelain"), "Need clean published revision")
require(not dest.is_symlink() and not any(p.is_symlink() for p in dest.rglob("*")), "Unsafe destination")
tracked = set(git("ls-files").splitlines())
circuit = args.atlas == "circuit"
if circuit:
    # Retain archived data assets independently of the visible inventory.
    files = {"index.html","inventory.html","offline.html","screening.js","expanded-search.js"}
    files.update({'robots.txt','sitemap.xml','reader.css'})
    files.update(f for f in tracked if re.fullmatch(r'papers/[0-9]+/index\.html|topics/(?:(?:regions|methods|behaviors)/[a-z0-9-]+/(?:page-[1-9][0-9]*/)?)?index\.html',f))
    for name in ('index.html','inventory.html','offline.html'):
        files.update(re.findall(r'(?:src|href)="\./([a-zA-Z0-9.-]+\.(?:js|css|ico|svg|html))', (source/name).read_text()))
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
require(not existing-files, "Review removed files before syncing")
def mirror(f):
    data = (source/f).read_bytes()
    result = data.replace(origin.encode(),base.encode()) if f.endswith((".html",".xml",".txt",".js",".css")) else data
    # Pages only. Verify the unmodified upstream bytes below.
    if f.endswith('.html'):
        marker = b'</head>'
        require(result.count(marker)==1 and b'jiayu-page-counts.' not in result and b'pages-stats-v2.js' not in result, 'Check HTML: '+f)
        tag = b"""<script defer src="/pages-stats-v2.js" data-site="SITE_KEY"></script><link rel="privacy-policy" href="/privacy.html">""".replace(b'SITE_KEY',args.atlas.encode())
        result = result.replace(marker,tag+marker)
    out = dest/f
    changed = not out.exists() or out.read_bytes()!=result
    if (circuit and not f.startswith(("papers/","topics/"))) or f in ("papers/40550863/index.html","topics/index.html","topics/regions/mammillary-complex/index.html") or f.startswith("assets/") or f in ("index.html","en/index.html","zh/index.html","sitemap.xml"):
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
for out,data in changes:
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_bytes(data)
print(slug,len(files),"files checked,",len(changes),"updated")

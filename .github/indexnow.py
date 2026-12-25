"""Submit verified public canonical URLs to IndexNow after a successful Pages deployment."""
from pathlib import Path
import urllib.request,json,sys,xml.etree.ElementTree as ET
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[1]
host='jingjiayu.github.io'
base='https://'+host+'/'
key='f093292fb72e2246dd38a0a282f6030f'
def read(u):
 with urllib.request.urlopen(u,timeout=35) as r:
  assert r.url==u
  return r.read()
def urls(f):
 return set(x.text for x in ET.fromstring(f).findall('./{*}url/{*}loc'))
def main():
 assert read(base+key+'.txt').decode().strip()==key
 allowed=set()
 for d in ['','neural-circuit-atlas/','neural-organoid-atlas/']:
  path=d+'sitemap.xml'
  raw=read(base+path)
  assert raw==(ROOT/path).read_bytes()
  allowed.update(urls(raw))
 assert all(u.startswith(base) and not urlsplit(u).query and not urlsplit(u).fragment for u in allowed)
 if sys.argv[1:]==['--initial']:send=allowed
 else:
  send={base+f.strip().removesuffix('index.html') for f in sys.stdin if f.strip().endswith('.html')} & allowed
 if not send:print('No changed canonical pages');return
 for i in range(0,len(send),10000):
  chunk=sorted(send)[i:i+10000]
  body=json.dumps(dict(host=host,key=key,keyLocation=base+key+'.txt',urlList=chunk)).encode()
  req=urllib.request.Request('https://api.indexnow.org/indexnow',data=body,headers={'Content-Type':'application/json; charset=utf-8'})
  with urllib.request.urlopen(req,timeout=50) as r:
   print(len(chunk),'submitted, HTTP',r.status)
if __name__=='__main__':main()

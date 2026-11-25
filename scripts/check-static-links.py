"""Validate generated page links, fragment targets, and local assets without sending forms."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote
import json
root=Path('out')
class Page(HTMLParser):
 def __init__(self):
  super().__init__();self.links=[];self.assets=[];self.ids=set();self.headings=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.add(a['id'])
  if tag=='a' and 'href' in a:self.links.append(a['href'])
  if tag in ['img','script','source','video'] and 'src' in a:self.assets.append(a['src'])
  if tag=='link' and a.get('rel') in ['stylesheet','preload','icon'] and 'href' in a:self.assets.append(a['href'])
pages={}
for file in root.rglob('*.html'):
 p=Page();p.feed(file.read_text());pages[file]=p
broken=[];fragments=[];missing=[];checked=0
for file,p in pages.items():
 for href in p.links:
  u=urlsplit(href)
  if u.scheme or u.netloc or not href:continue
  path=unquote(u.path)
  target=(root/path.lstrip('/')) if path.startswith('/') else (file.parent/path if path else file)
  if target.is_dir():target=target/'index.html'
  if not target.exists() and target.with_suffix('.html').exists():target=target.with_suffix('.html')
  checked+=1
  if not target.exists():broken.append({'page':str(file.relative_to(root)),'href':href})
  elif u.fragment and target in pages and unquote(u.fragment) not in pages[target].ids:
   # Dynamic client content can own hashes, so these are reviewed separately.
   fragments.append({'page':str(file.relative_to(root)),'href':href})
 for src in p.assets:
  u=urlsplit(src)
  if u.scheme or u.netloc:continue
  target=root/unquote(u.path).lstrip('/') if u.path.startswith('/') else file.parent/unquote(u.path)
  if not target.exists():missing.append({'page':str(file.relative_to(root)),'src':src})
report={'pages_checked':len(pages),'internal_links_checked':checked,'broken_links':broken,'missing_assets':missing,'fragment_review':fragments}
Path('reports/static-link-check.json').write_text(json.dumps(report,indent=2))
print(json.dumps({k:v if not isinstance(v,list) else len(v) for k,v in report.items()},indent=2))
for key in ['broken_links','missing_assets','fragment_review']:
 for row in report[key][:20]:print(key,row)
raise SystemExit(bool(broken or missing))

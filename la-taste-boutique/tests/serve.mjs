import { createServer } from 'node:http';
import fs from 'node:fs';
import {extname,resolve} from 'node:path';
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.webp':'image/webp','.woff':'font/woff','.woff2':'font/woff2'};
const root=resolve('out');
createServer((req,res)=>{
  const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(!path.startsWith('/latasteboutique'))return res.writeHead(404).end();
  let relative=path.slice('/latasteboutique'.length)||'/index.html';
  if(!extname(relative))relative+='.html';
  const file=resolve(root,'.'+relative);
  if(!file.startsWith(root+'/')||!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();
  res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
}).listen(5123,'127.0.0.1');

import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, extname, join, resolve, sep } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const argument = (flag, fallback) => { const index = args.indexOf(flag); return index === -1 ? fallback : args[index + 1]; };
const host = argument('--host', '127.0.0.1');
const port = Number(argument('--port', '4173'));
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.pdf':'application/pdf', '.xml':'application/xml; charset=utf-8', '.txt':'text/plain; charset=utf-8', '.md':'text/plain; charset=utf-8', '.ico':'image/x-icon' };
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const server = http.createServer(async (request,response) => {
 try {
  const url = new URL(request.url || '/', 'http://preview.invalid');
  if (url.pathname === '/__preview__/responsive') {
   const width = Math.min(1600, Math.max(320, Number(url.searchParams.get('width')) || 896));
   const requestedRoute = url.searchParams.get('route') || '/';
   const route = requestedRoute.startsWith('/') && !requestedRoute.startsWith('//') ? requestedRoute : '/';
   const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Responsive portfolio preview</title><style>body{margin:0;background:#e7e5e1}iframe{display:block;width:${width}px;height:2600px;border:0;background:#faf9f6}</style></head><body><iframe id="viewport" title="Portfolio at ${width} CSS pixels" src="${escape(route)}"></iframe><script>const frame=document.getElementById('viewport');const fit=()=>{try{frame.style.height=frame.contentDocument.documentElement.scrollHeight+'px'}catch{}};frame.addEventListener('load',()=>{fit();frame.contentDocument.fonts.ready.then(fit)});</script></body></html>`;
   response.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});response.end(page);return;
  }
  let pathname;
  try { pathname=decodeURIComponent(url.pathname); } catch { response.writeHead(400);response.end('Invalid address');return; }
  if (pathname.split('/').some(part=>part.startsWith('.'))) { response.writeHead(404);response.end('Not found');return; }
  let file=resolve(root,'.'+pathname);
  if(file!==root&&!file.startsWith(root+sep)){response.writeHead(403);response.end('Forbidden');return;}
  try {
   const info=await stat(file);
   if(info.isDirectory()){
    if(!pathname.endsWith('/')){response.writeHead(301,{Location:pathname+'/'+url.search});response.end();return;}
    file=join(file,'index.html');
   }
   const bytes=await readFile(file);
   response.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
   response.end(request.method==='HEAD'?undefined:bytes);
  } catch {
   const bytes=await readFile(join(root,'404.html'));
   response.writeHead(404,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
   response.end(request.method==='HEAD'?undefined:bytes);
  }
 } catch {response.writeHead(500,{'Content-Type':'text/plain; charset=utf-8'});response.end('Preview error');}
});
server.on('error',error=>{process.stderr.write(error.message+'\n');process.exitCode=1;});
server.listen(port,host,()=>process.stdout.write(`Portfolio preview listening on ${host}:${port}\n`));

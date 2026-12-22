'use strict';
const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const port=Number(process.env.PORT||8080);
if(!Number.isInteger(port)||port<1||port>65535)throw new RangeError('Invalid PORT');
const assets=new Map([['/',['index.html','text/html; charset=utf-8']],['/index.html',['index.html','text/html; charset=utf-8']],['/engine.js',['engine.js','text/javascript; charset=utf-8']],['/style.css',['style.css','text/css; charset=utf-8']]]);
const createServer=()=>http.createServer(async(req,res)=>{
res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; base-uri 'none'");
const send=(status,body,type='application/json')=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:body)};
try{if(!['GET','HEAD'].includes(req.method)){res.setHeader('Allow','GET, HEAD');return send(405,JSON.stringify({error:'method_not_allowed'}))}
const url=new URL(req.url,'http://localhost');if(url.pathname==='/health')return send(200,JSON.stringify({status:'ok'}));
const asset=assets.get(url.pathname);if(!asset)return send(404,JSON.stringify({error:'not_found'}));
return send(200,await fs.readFile(path.join(__dirname,asset[0])),asset[1]);
}catch{send(500,JSON.stringify({error:'internal_error'}))}});
if(require.main===module){const server=createServer();server.listen(port,'0.0.0.0',()=>console.log(JSON.stringify({event:'listening',port})));for(const signal of ['SIGTERM','SIGINT'])process.once(signal,()=>server.close(()=>process.exit(0)))}
module.exports={createServer};

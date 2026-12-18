import http from 'node:http'
import {randomBytes} from 'node:crypto'
import {createReadStream,readdirSync,statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {extname,resolve} from 'node:path'
const dir=fileURLToPath(new URL('./public/',import.meta.url))
const types={'.js':'text/javascript','.html':'text/html','.mp4':'video/mp4','.jpg':'image/jpeg'}
const files=new Map(readdirSync(dir).filter(f=>types[extname(f)]).map(f=>['/'+f,resolve(dir,f)]))
const rooms=new Map([['public',new Map()]])
setInterval(()=>{
 for(const [key,room] of rooms){
  for(const [id,p] of room)if(Date.now()-p.t>30000)room.delete(id)
  if(!room.size&&key!=='public')rooms.delete(key)
 }
},3000).unref()
export const server=http.createServer(async(req,res)=>{
 const send=(status,data={})=>{res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(data))}
 try{
 const path=req.url.split('?')[0]
 if(path==='/room'){
  if(req.method!=='POST'||req.headers['content-type']!=='application/json')return send(400)
  let body=''
  for await(const chunk of req){body+=chunk;if(body.length>1024)return send(413)}
  let {room,token,action,x,y,z,yaw}=JSON.parse(body)
  if(typeof token!=='string'||!(/^[a-f0-9]{32}$/).test(token)||![x,y,z,yaw].every(v=>Number.isFinite(v)&&Math.abs(v)<1e7))return send(400)
  if(action==='host'){
   if(rooms.size>=256)return send(503)
   do{room=randomBytes(5).toString('hex').toUpperCase()}while(rooms.has(room))
   rooms.set(room,new Map())
  }
  const group=rooms.get(room)
  if(!group)return send(404)
  if(action==='leave'){group.delete(token);if(!group.size&&room!=='public')rooms.delete(room);return send(200)}
  if(!group.has(token)&&group.size>=32)return send(429)
  const now=Date.now()
  group.set(token,{id:group.get(token)?.id??randomBytes(6).toString('hex'),x,y,z,yaw,t:now})
  return send(200,{room,players:[...group].filter(([id,p])=>id!==token&&now-p.t<6500).map(([,p])=>p)})
 }
 if(!['HEAD','GET'].includes(req.method))return send(405)
 if(path==='/health')return send(200,{ok:true})
 const file=files.get(path==='/'?'/index.html':path)
 if(!file)return send(404)
 const size=statSync(file).size
 let start=0,end=size-1
 res.setHeader('Content-Type',types[extname(file)])
 res.setHeader('Accept-Ranges','bytes')
 if(req.headers.range){
  const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range)
  if(m&&m[1]){start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]))}
  else if(m&&m[2])start=Math.max(0,size-Number(m[2]))
  else start=size
  if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
  res.statusCode=206;res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
 }
 res.setHeader('Content-Length',end-start+1)
 if(req.method==='HEAD')return res.end()
 createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res)
 }catch{if(!res.headersSent)send(400);else res.destroy()}
})
if(resolve(process.argv[1])===fileURLToPath(import.meta.url))server.listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('TwentyCity online on port '+server.address().port))

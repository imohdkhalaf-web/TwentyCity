import {server} from './server.js'
import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port
async function enter(room,id,action='join',x=12){
 const r=await fetch(url+'/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({room,token:id.repeat(32),action,x,y:0,z:3,yaw:0})})
 return r.ok?r.json():r.status
}
try{
 assert.match(await (await fetch(url)).text(),/Play Public/)
 assert.equal((await fetch(url+'/server.js')).status,404)
 const movies=readdirSync('public').filter(f=>f.endsWith('.mp4'))
 assert.equal(movies.length,20)
 for(const name of movies){
 const r=await fetch(url+'/'+name,{headers:{Range:'bytes=0-15'}})
 assert.equal(r.status,206);assert.equal((await r.arrayBuffer()).byteLength,16)
 }
 let {room}=await enter('','a','host')
 assert.equal((await enter(room,'b')).players.length,1)
 assert.equal((await enter('public','c')).players.length,0)
 assert.equal((await enter('public','d')).players.length,1)
 await enter(room,'a','sync',35)
 assert.equal((await enter(room,'b')).players[0].x,35)
 await enter(room,'a','leave')
 assert.equal((await enter(room,'b')).players.length,0)
 await enter(room,'b','leave')
 assert.equal(await enter(room,'a'),404)
 console.log('Passed homepage, video ranges, public and private rooms, movement, leave and expiry')
}finally{server.close()}

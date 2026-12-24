'use strict';
// TwentyCity hotel district: fixed world lots, not randomly generated homes.
const tcHotels=[
 {x:8,z:-32,w:11.5,levels:5,name:'TwentyCity Grand Hotel',sign:'GRAND HOTEL',color:0x243b56},
 {x:48,z:-32,w:11.5,levels:6,name:'Royal Skyline Hotel',sign:'ROYAL HOTEL',color:0x405963},
 {x:-32,z:-72,w:11.5,levels:4,name:'Sunset Plaza Hotel',sign:'SUNSET HOTEL',color:0x795648}
];
let tcHotelPin=null;
const tcHotelHere=()=>tcHotels.find(h=>p.x+ox>h.x&&p.x+ox<h.x+h.w&&p.z+oz>h.z&&p.z+oz<h.z+h.w&&p.y<h.levels*3.2);
const tcHotelBlock=(x,z)=>tcHotels.some(h=>h.x===x+8&&h.z===z+8);
const tcHotelLetters={F:[31,16,16,30,16,16,16],C:[14,17,16,16,16,17,14],H:[17,17,17,31,17,17,17],G:[14,17,16,23,17,17,14],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],0:[14,17,19,21,25,17,14]};
function tcHotelText(B,label,cx,y,z,unit,color,reverse=true){
 const glyphs={...aptLetters,...tcHotelLetters};
 const left=cx-label.length*unit*3;
 [...label].forEach((ch,i)=>(glyphs[ch]||[]).forEach((row,j)=>{for(let k=0;k<5;k++)if(row&(16>>k)){
  const x=left+(i*6+k)*unit;B(reverse?2*cx-x-unit:x,y+(6-j)*unit,z,unit*.92,unit*.92,.025,color)
 }}));
}
function tcHotelMesh(X,Z,h){
 const B=(x,y,z,w,height,d,c,solid=false)=>box(X+x,y,Z+z,w,height,d,c,solid);
 const ink=h.color,wall=0xe5ddcc,gold=0xd4a44e,steel=0x9ba7b2,glass=0x78a9c2;
 mapBuildings.push({x:X,z:Z,w:h.w,d:h.w,hotel:true,name:h.name});
 for(let i=0;i<h.levels;i++){
  const y=.14+i*3.2;
  B(0,y,0,11.5,.16,11.5,0xd6d0c3,true);
  B(0,y+.16,0,.22,3.04,11.5,wall,true);B(11.28,y+.16,0,.22,3.04,11.5,wall,true);
  B(.22,y+.16,11.28,11.06,3.04,.22,wall,true);
  if(i===0){
   B(.22,y+.16,0,4.03,3.04,.2,ink,true);B(7.25,y+.16,0,4.03,3.04,.2,ink,true);
   B(4.25,y+2.66,0,3,.54,.2,ink,true);
   B(3.8,2.74,-1.55,3.9,.18,1.55,ink,true);B(3.85,2.62,-1.51,3.8,.09,.1,gold);
   B(3.85,.14,-1.55,.15,2.60,.15,steel,true);B(7.5,.14,-1.55,.15,2.60,.15,steel,true);
  }else{
   B(.22,y+.16,0,11.06,3.04,.22,ink,true);
   for(let j=0;j<4;j++){
    B(.65+j*2.8,y+.79,-.048,1.9,1.64,.045,0x172d40);
    B(.77+j*2.8,y+.91,-.08,1.66,1.40,.032,glass);
    B(1.57+j*2.8,y+.91,-.105,.06,1.4,.025,0xc9d3d9);
   }
  }
  for(let j=0;j<4;j++){
   B(-.035,y+.90,.75+j*2.7,.035,1.4,1.65,glass);
   B(11.5,y+.90,.75+j*2.7,.035,1.4,1.65,glass);
  }
  B(-.08,y+3.04,-.09,11.66,.125,.09,gold);
  // First room: open, labeled elevator cab, identical on each floor.
  B(.45,y+.161,1.2,3.15,.025,3.5,steel);
  B(.25,y+.16,1,.22,2.7,3.9,ink,true);B(3.6,y+.16,1,.18,2.7,3.9,ink,true);
  B(.47,y+.16,1,3.13,2.7,.18,steel,true);
  B(.47,y+2.52,4.72,3.13,.27,.15,steel,true);
  B(.47,y+.16,4.72,.48,2.36,.15,steel,true);B(3.12,y+.16,4.72,.48,2.36,.15,steel,true);
  B(3.72,y+1.16,4.74,.18,.35,.08,ink);B(3.75,y+1.29,4.83,.10,.09,.03,0x5cffaa);
  tcHotelText(B,'LIFT',2.03,y+2.55,4.875,.03,0xffffff,false);
  if(i===0){
   B(7.4,y+.16,6.4,3.25,.96,.65,0x69452e,true);B(7.3,y+1.12,6.25,3.45,.12,.95,gold,true);
   tcHotelText(B,'RECEPTION',9.02,y+.60,6.25,.037,0xffffff);
   B(9.5,y+1.24,6.45,.55,.25,.32,ink);B(9.52,y+1.49,6.47,.51,.29,.08,0x324859);
   walker(X+8.75,Z+7.75,1,-1,0,1,y+.16,{skin:0xb77e54,shirt:0x263b52,pants:0x252a36,hair:0x3c2923,style:'Short'});
   B(4.5,y+.16,9.3,2.7,.42,1.2,0x54757b,true);B(4.5,y+.58,10.25,2.7,.57,.3,0x54757b,true);
   B(4.6,y+.161,1.1,2.25,.025,5.4,0x9a464b);
  }else{
   // Corridor in front of separate, numbered guest rooms.
   B(5.70,y+.16,6.3,.18,2.8,4.98,wall,true);
   for(const [j,x] of [1.1,7.1].entries()){
    const left=j?5.88:.22,right=j?11.28:5.70,door=x+.95;
    B(left,y+.16,6.3,door-left,2.8,.18,wall,true);
    B(door+1.35,y+.16,6.3,right-door-1.35,2.8,.18,wall,true);
    B(door,y+2.4,6.3,1.35,.56,.18,wall,true);
    B(door-.12,y+2.45,6.24,1.59,.40,.05,ink);
    tcHotelText(B,String(i*100+j+1),door+.675,y+2.52,6.20,.04,0xffffff);
    B(x,y+.16,8.1,2.2,.42,2.5,0x775340,true);B(x,y+.58,8.13,2.2,.25,2.46,0xf1e6d7);
    B(x,y+.83,8.13,2.2,.09,1.78,0x446a83);B(x+.2,y+.83,10,1.8,.12,.45,0xffffff);
    B(x+2.4,y+.16,9.8,.65,.67,.8,0x8c6f4f,true);
   }
  }
  B(4.6,y+2.88,5.3,2.4,.06,.6,0xffe2a1);
 }
 B(-.18,.14+h.levels*3.2,-.18,11.86,.24,11.86,ink,true);
 B(1.2,.38+h.levels*3.2,1.2,9.1,.8,9.1,ink);
 B(.4,3.25,-.16,10.7,.82,.14,ink);tcHotelText(B,h.sign,5.75,3.39,-.19,.075,gold);
}
function tcHotelAction(){
 const h=tcHotelHere();if(!h)return '';
 const x=p.x+ox-h.x,z=p.z+oz-h.z;
 if(x>.39&&x<4.35&&z>.55&&z<5.65)return 'Elevator';
 if(p.y<1&&x>6.7&&z>4.65&&z<8.6)return 'Talk to receptionist';
 return '';
}
function tcUseHotel(){
 const h=tcHotelHere(),action=tcHotelAction();
 if(action==='Talk to receptionist'){tcAudio.play('bell');toast('Reception: Welcome to '+h.name+'! Guest rooms are on floors 1–'+(h.levels-1)+'.');return true}
 if(action!=='Elevator')return false;
 tcOpenLift(h);return true;
}
function tcOpenLift(h){
 tcLiftPanel.querySelector('h2').textContent=h.name+' elevator';
 const floors=tcLiftPanel.querySelector('.tcLiftFloors');floors.replaceChildren();
 for(let i=0;i<h.levels;i++){const b=document.createElement('button');b.textContent=i?'Floor '+i:'G · Reception';b.onclick=()=>tcChooseFloor(h,i);floors.append(b)}
 tcLiftPanel.hidden=false;keys={};joy={x:0,y:0};auto=false;clearPace();playing=false;
 if(document.pointerLockElement)document.exitPointerLock?.();tcAudio.play('bell');
}
function tcChooseFloor(h,i){
 if(tcHotelHere()!==h||!Number.isInteger(i)||i<0||i>=h.levels){tcCloseLift();return}
 p.x=h.x+2-ox;p.z=h.z+3-oz;p.y=.30+i*3.2;p.vy=0;p.ground=true;tcLiftPanel.hidden=true;playing=true;tcAudio.play('lift');toast(i?h.name+' · Floor '+i:h.name+' · Lobby');
}

const TC_MARK='';
const tcFont=document.createElement('style');
tcFont.textContent='@font-face{font-family:TwentyCoin;src:url(data:font/ttf;base64,AAEAAAAKAIAAAwAgT1MvMiTgNegAAAEoAAAAYGNtYXAADOBTAAABkAAAADRnbHlmh5DrkQAAAcwAAABGaGVhZDGXk3IAAACsAAAANmhoZWEHPAOpAAAA5AAAACRobXR4BD0AAAAAAYgAAAAGbG9jYQAjAAAAAAHEAAAABm1heHAABAAWAAABCAAAACBuYW1lpAWr4gAAAhQAAADVcG9zdGQGAnQAAALsAAAAKQABAAAAAQAAwhYMv18PPPUAAwPoAAAAAOdMp9IAAAAA50yn0gBVAAADkwLuAAAAAwACAAAAAAAAAAEAAANS/2oAAAPoAFUAVQOTAAEAAAAAAAAAAAAAAAAAAAABAAEAAAACABQAAQAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAwPoAZAABQAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAPz8/PwAA4ADgAANS/2oAAANSAJYAAAAAAAAAAAAAAAAAAAAgAAAD6AAAAFUAAAAAAAIAAAADAAAAFAADAAEAAAAUAAQAIAAAAAQABAABAADgAP//AADgAP//IAEAAQAAAAAAAAAAACMAAAABAFUAAAOTAu4AEwAAEyEVJiMRNxUnBhcjNicHNRcRIgdVAz6Mw25uAw20DQNubsOMAu6UCv71CoIKm1BQmwqCCgELCgAAAAAAAAoAfgABAAAAAAABAAoAAAABAAAAAAACAAcACgABAAAAAAADAAwAEQABAAAAAAAEAAoAAAABAAAAAAAGAAoAAAADAAEECQABABQAHQADAAEECQACAA4AMQADAAEECQADABgAPwADAAEECQAEABQAHQADAAEECQAGABQAHVR3ZW50eUNvaW5SZWd1bGFyVHdlbnR5Q29pbi0xAFQAdwBlAG4AdAB5AEMAbwBpAG4AUgBlAGcAdQBsAGEAcgBUAHcAZQBuAHQAeQBDAG8AaQBuAC0AMQAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAECAnRjAAAA) format("truetype");unicode-range:U+E000} body,button,input,select,textarea{font-family:TwentyCoin,system-ui,-apple-system,sans-serif!important}';
document.head.append(tcFont);

const $=id=>document.getElementById(id), canvas=$('world'), gl=canvas.getContext('webgl',{antialias:true,alpha:false});
const ctx2=gl?null:canvas.getContext('2d');
let prog,attr,uni;
const vertex=`attribute vec3 aPos,aNormal,aColor;uniform vec3 eye,right,up,forward;uniform float aspect,lensScale;varying vec3 P,N,C;void main(){vec3 p=aPos-eye;float z=dot(p,forward);gl_Position=vec4(dot(p,right)*lensScale/aspect,dot(p,up)*lensScale,1.00093*z-.24,z);P=aPos;N=aNormal;C=aColor;}`;
const fragment=`precision highp float;
varying vec3 P,N,C;uniform vec3 eye,forward;uniform sampler2D playerMask;uniform float feet;uniform sampler2D shadows;
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);}
vec3 sun=normalize(vec3(.82,1.,1.15));
vec3 sky(vec3 d){
 float k=max(d.y,0.);vec3 c=mix(vec3(1.,.865,.71),vec3(.115,.367,.65),pow(k,.46));
 vec2 uv=d.xz*2.7/(k+.12);float cloud=noise(uv)*.54+noise(uv*2.4)*.3+noise(uv*5.)*.16;
 c=mix(c,vec3(1.,.975,.92),smoothstep(.48,.81,cloud)*smoothstep(.02,.26,k)*.85);
 float a=max(dot(d,sun),0.);return c+vec3(1.,.74,.41)*(.4*pow(a,15.)+.66*pow(a,240.)+smoothstep(.99975,.9999,a));}
void main(){
 vec3 d=normalize(P-eye);if(C.r>1.5){gl_FragColor=vec4(sky(d),1.);return;}
 vec2 uv=(P.xz-P.y*vec2(.82,1.15))/208.+.5;
 float sh=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
 vec2 t=texture2D(shadows,uv+vec2(float(i),float(j))/2048.).rg;
 sh+=step(t.r+t.g/255.,(P.y+.15)/48.)/9.;}
 float diffuse=max(dot(N,sun),0.);
 vec2 u=abs(N.y)>.5?P.xz:vec2(P.x+P.z,P.y);
 float grain=(hash(floor(u*95.))-.5)*(1.-smoothstep(3.,14.,length(P-eye)));
 vec3 base=C*(.95+.09*noise(u*1.8)+.065*grain);
 if(N.y>.9&&P.y<.3){base*=.97+.055*noise(u*8.)+.08*grain;
 if(P.y>.17&&P.y<.181){vec2 tile=fract(u);base*=.96+.075*hash(floor(u));base*=.78+.22*smoothstep(.0,.014,min(tile.x,tile.y));}}
 vec3 col=base*(vec3(.51,.61,.76)+vec3(.87,.71,.48)*diffuse*sh);
 if(abs(C.r-.27059)<.002&&abs(C.b-.52941)<.002){
 vec3 r=reflect(d,N);col=mix(vec3(.07,.16,.235),sky(r),.21+.48*max(r.y,0.)+.12*hash(floor(u)));col*=.76+.24*sh;}
 if(N.y>.9&&P.y<.16){
 vec2 g=abs(mod(P.xz+20.,40.)-20.);float a=min(g.x,g.y),b=max(g.x,g.y);
 if(P.y<.01){
 col*=.85+.18*noise(u*.9)+.19*grain;
 if((abs(a-.12)<.052&&b>5.)||(abs(a-4.72)<.072&&b>5.))col=mix(col,(a<1.?vec3(.99,.68,.2):vec3(.94))*(.56+.44*sh),.92);
 if(b>5.5&&b<8.&&a<4.5&&fract(a)<.58)col=vec3(.91,.9,.84)*(.58+.42*sh);
 float wet=smoothstep(.39,.87,noise(u*.62)+grain*.08);
 vec3 R=reflect(d,N);col=mix(col,sky(R)*(.55+.45*sh),wet*.5*pow(1.-abs(d.y),3.));
 }else{vec2 t=fract(u*.8);col*=.83+.17*smoothstep(.0,.018,min(t.x,t.y));if(a<5.22)col*=1.25;}
 }
 if(N.y>.9&&P.y<.26){
 vec2 uvBody=.5+(P.xz-eye.xz+vec2(.82,1.15)*(feet-P.y))/6.4;
 float opacity=texture2D(playerMask,uvBody).a;
 col*=1.-opacity*(.29+.33*sh)*(1.-.22*clamp(feet-P.y,0.,1.));
 }
 // Vary the window heights, mullions and neighboring silhouettes in reflected glass.
 if(abs(N.y)<.1&&P.y>.14&&(distance(C,vec3(.271,.42,.529))<.01||distance(C,vec3(.718,.604,.51))<.01||distance(C,vec3(.475,.592,.627))<.01||distance(C,vec3(.776,.737,.663))<.01)){
 vec2 pane=vec2(u.x/1.52,(P.y-.14)/3.2),f=fract(pane);
 float k=hash(floor(pane));
 vec3 r=reflect(d,N);
 float slope=max(.15,abs(dot(r,N)));
 vec2 facade=vec2(u.x+dot(r.xz,abs(N.zx))*15./slope,P.y+r.y*15./slope);
 float tower=hash(vec2(floor(facade.x/11.),2.));
 vec2 cell=fract(facade/vec2(1.6,3.15));
 float frame=step(.085,cell.x)*step(.2,cell.y);
 vec3 reflected=mix(vec3(.25,.27,.29),vec3(.12,.21,.27),frame)*(.74+tower*.65);
 reflected=mix(reflected,sky(r),smoothstep(7.+tower*28.,7.3+tower*28.,facade.y));
 float fresnel=pow(1.-clamp(slope,0.,1.),3.);
 vec3 glass=mix(vec3(.044,.091,.126),reflected,.58+.37*fresnel)+vec3(.04,.06,.07)*k;
 if(k>.87)glass=mix(glass,vec3(.99,.64,.3),.63+.18*f.y);
 if(k<.32&&f.y>k*2.+.17)glass+=.11+.035*sin(f.y*130.);
 if(f.x>.04&&f.y>.095&&f.y<.96)col=glass;
 if(f.y>.74&&f.y<.758)col*=.34;
 }
 if(P.y>.16&&P.y<3.36&&sh<.2)col+=base*vec3(.21,.15,.085);
 if(C.g>.98&&C.r<.06||C.r>.99&&C.b<.14)col=max(col,C);
 float dist=length(P-eye);
 if(N.y>.99&&P.y<.16){
 vec2 lane=abs(mod(P.xz+20.,40.)-20.);
 float curb=min(lane.x,lane.y);
 if(P.y<.01){
 float tire=abs(abs(curb-2.35)-.69);
 col*=1.-.15*exp(-tire*9.)-.27*exp(-abs(curb-4.98)*6.);
 col+=.037*(noise(u*22.)-.5);
 }else{
 vec2 paving=abs(fract(u*vec2(.65,1.3))-.5);
 col*=.99-.24*smoothstep(.483,.5,max(paving.x,paving.y));}
 }
 if(N.y>.9&&abs(P.y-.2)<.002){
 float line=floor(P.z/.29);vec2 board=vec2((P.x+hash(vec2(line,4.))*2.)/2.8,P.z/.29);
 col*=.93+.11*hash(floor(board));
 col*=.84+.16*smoothstep(.0,.01,fract(board.x));}
 if(abs(N.y)<.1&&dist<19.)col*=.965+.065*noise(u*28.);
 
 {
 float gleam=pow(max(0.,dot(reflect(d,N),sun)),36.);
 if(N.y>.9&&P.y<.015){
 vec2 st=P.xz;float ripple=noise(st*5.4);
 vec3 n=normalize(N+vec3(.045*(ripple-.5),0.,.04*grain));
 vec3 refl=reflect(d,n);float wetness=smoothstep(.22,.78,noise(st*.43)+.08*ripple);
 col=mix(col,sky(refl)*vec3(.75,.83,.94)*(.58+.42*sh),wetness*.55*pow(1.-abs(d.y),2.));
 col+=vec3(1.,.79,.46)*sh*gleam*wetness*.52;
 }else if(abs(N.y)<.1){
 col*=.85+.15*smoothstep(.16,1.05,P.y);
 col+=vec3(1.,.82,.55)*gleam*sh*.14;
 }
 if(N.y>.9&&P.y>.19&&P.y<.204){
 float grainWood=noise(vec2(P.x*1.4,P.z*53.));
 col*=.88+.22*grainWood;
 }
 col*=mix(vec3(.9,.96,1.05),vec3(1.12,1.04,.94),sh*diffuse);
 col=mix(col,vec3(.96,.81,.66),.24*(1.-exp(-.024*dist)));
 col=pow(max(col,vec3(0.)),vec3(1.055));
 col=mix(vec3(dot(col,vec3(.21,.72,.07))),col,.89);
 col*=1.-.11*pow(1.-max(0.,dot(d,forward)),2.);
 }
 gl_FragColor=vec4(mix(col,vec3(.96,.86,.73),smoothstep(3.,103.,dist)),1.);}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
if(gl){prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
attr=['aPos','aNormal','aColor'].map(n=>gl.getAttribLocation(prog,n)), uni=Object.fromEntries(['eye','right','up','forward','aspect','lensScale','feet','playerMask'].map(n=>[n,gl.getUniformLocation(prog,n)]));gl.enable(gl.DEPTH_TEST);gl.clearColor(.58,.75,.85,1);}
let verts=[],solid=[],mapBuildings=[];const rgb=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];
function tri(a,b,c,n,col){for(const p of [a,b,c])verts.push(...p,...n,...col)}
function quad(a,b,c,d,n,col){tri(a,b,c,n,col);tri(a,c,d,n,col)}
const casters=[];
function box(x,y,z,w,h,d,color,collision=false){if(!gl&&!moving&&h>.35&&y>=0&&Math.abs(x)<65&&Math.abs(z)<65)casters.push([x,y,z,w,h,d]);const C=rgb(color),X=x+w,Y=y+h,Z=z+d;quad([x,y,z],[X,y,z],[X,Y,z],[x,Y,z],[0,0,-1],C);quad([X,y,Z],[x,y,Z],[x,Y,Z],[X,Y,Z],[0,0,1],C);quad([x,y,Z],[x,y,z],[x,Y,z],[x,Y,Z],[-1,0,0],C);quad([X,y,z],[X,y,Z],[X,Y,Z],[X,Y,z],[1,0,0],C);quad([x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z],[0,1,0],C);quad([x,y,Z],[X,y,Z],[X,y,z],[x,y,z],[0,-1,0],C);if(collision)solid.push({x,y,z,w,h,d})}
let seed=31;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
function palm(x,z){
solid.push({x:x-.18,y:0,z:z-.18,w:.36,h:4,d:.36})
let H=4.5+rnd()*1.8;
for(let i=0;i<12;i++){let r=.21-i*.007;box(x-r,.14+i*H/12,z-r,2*r,H/12,2*r,i%2?0x715039:0x866044)}
for(let j=0;j<(gl?14:9);j++){
let a=j*2.4,dx=Math.cos(a),dz=Math.sin(a),l=1.6+rnd()*1.35,rise=.55+rnd()*1.4;
function leaf(t,w){return [x+dx*l*t-dz*w,H+.14+rise*t*2-2.1*t*t-Math.abs(w)*.6,z+dz*l*t+dx*w]}
for(let k=0;k<5;k++){let t=k/5,b=t+.2,w=.34*Math.sin(Math.PI*b);
for(let side of [-1,1]){let c=rgb([0x396039,0x698237,0x335932,0x899148][j%4]);let A=leaf(t,0),B=leaf(b,0),D=leaf(b+.04,side*w),E=leaf(t+.06,side*w);
quad(A,B,D,E,[0,1,0],c);}}
}}
let ox=0,oz=0,scene,staticMesh;
const homeBlocks=[[0,0],[40,0],[-40,0],[0,40],[40,40]];
const homeLots=homeBlocks.flatMap(([x,z])=>Array.from({length:4},(_,k)=>({x:x+13+(k%2)*14,z:z+9+(k>>1)*13})));
let inviteTime=0;let homeSlot=0,homePrefs={wall:0,pc:0,furniture:0,net:0,locked:false,car:false},doorbellTime=0;
try{let pref=JSON.parse(localStorage.getItem('tc.home.v2')||'{}');for(let k of ['wall','pc','furniture','net'])if(Number.isInteger(pref[k])&&pref[k]>=0&&pref[k]<=3)homePrefs[k]=pref[k];homePrefs.locked=!!pref.locked;homePrefs.car=!!pref.car;let slot=Number(localStorage.getItem('tc.home.slot'));if(Number.isInteger(slot)&&slot>=0&&slot<20)homeSlot=slot}catch{}
function saveHome(){try{localStorage.setItem('tc.home.v2',JSON.stringify(homePrefs));localStorage.setItem('tc.home.slot',String(homeSlot))}catch{}}
const apartments=[
 {name:'Skyline Residences',sign:'SKYLINE',x:-27,z:-31,color:0x496985,levels:5},
 {name:'Sunset Heights',sign:'SUNSET',x:-13,z:-31,color:0xb77b60,levels:4},
 {name:'Metro View',sign:'METRO',x:-27,z:-18,color:0x416f69,levels:6}
];
const aptPrice=10000;
let ownedApts=[],activeApt=-1;
function homeLot(){return apartments[activeApt]||homeLots[homeSlot]}
function homeName(){return apartments[activeApt]?.name||'House #'+(homeSlot+1)}
function apartmentAt(x,z){return apartments.findIndex(a=>a.x===x&&a.z===z)}

function lotAt(x,z){return homeLots.findIndex(h=>h.x===x&&h.z===z)}
function lotLocked(slot){return slot>=0&&slot!==homeSlot&&peers.some(q=>q.slot===slot&&q.locked)}
function goHome(){leaveSeat();driving=false;liftReturn=null;let h=homeLot();ox=Math.floor(h.x/40+.5)*40;oz=Math.floor(h.z/40+.5)*40;p={x:h.x-ox,y:.2,z:h.z+4.7-oz,yaw:0,pitch:-.115,vy:0,ground:true};city();auto=false;bob=0;keys={};clearPace()}

const doors=[],doorStates=new Map()
function addDoor(x,z,home){
 const id=(x+ox)+','+(z+oz),goal=closedDoors.has(id)?0:1,state=doorStates.get(id)||{angle:goal,goal}
 doors.push({x,z,home,id,state,slot:lotAt(x+ox,z+oz)})
}
function nearDoor(){return doors.find(d=>Math.hypot(d.x-p.x,d.z-p.z)<3.25&&p.y<2.4)}
function touchesDoor(d,x,z,a){
 let u=d.x+.98-x,v=d.z+.065-z,c=Math.cos(a*Math.PI/2),s=Math.sin(a*Math.PI/2)
 return Math.hypot(u*s-v*c,Math.max(0,-u*c-v*s,u*c+v*s-1.96))<.345
}
let doorRev=-1,closedDoors=new Set(),doorBusy=false
function applyDoors(snapshot,reset=false){
 if(!snapshot||(!reset&&snapshot.rev<=doorRev))return
 const instant=reset||doorRev<0
 doorRev=snapshot.rev
 closedDoors=new Set(snapshot.closed)
 doorStates.clear()
 for(const d of doors){
  const goal=closedDoors.has(d.id)?0:1
  if(instant)d.state.angle=goal
  else if(goal!==d.state.goal&&Math.hypot(d.x-p.x,d.z-p.z)<18)tcAudio.play('door',d.x,d.z)
  d.state.goal=goal
  doorStates.set(d.id,d.state)
 }
}
async function requestDoor(d,goal){
 if(doorBusy)return
 const epoch=roomEpoch
 doorBusy=true
 try{
  const response=await sendRoom(roomKey,'door',{doorId:d.id,goal})
  const data=await response.json()
  if(epoch!==roomEpoch)return
  applyDoors(data.doors)
  if(!response.ok||!data.doors)toast(data.error||'Door sync unavailable')
 }catch{if(epoch===roomEpoch)toast('Door connection interrupted')}
 finally{if(epoch===roomEpoch)doorBusy=false}
}
function useDoor(){
 let d=nearDoor();if(!playing||!d)return
 if(lotLocked(d.slot)){toast('Private home · Ring the doorbell');return}
 auto=false
 let st=d.state,goal=1-st.goal
 for(let i=0;i<=40;i++)if(touchesDoor(d,p.x,p.z,st.angle+(goal-st.angle)*i/40)){toast('Step back from the door');return}
 if(roomKey)return requestDoor(d,goal)
 st.goal=goal;doorStates.set(d.id,st);tcAudio.play('door',d.x,d.z)
}
function moveDoors(dt){
 for(let d of doors){
 let st=d.state,delta=st.goal-st.angle
 if(!delta)continue
 let a=st.angle+Math.sign(delta)*Math.min(Math.abs(delta),dt*1.85)
 if(!roomKey&&p.y<2.48&&touchesDoor(d,p.x,p.z,a)){st.goal=1-st.goal;auto=false;continue}
 st.angle=a
 }
}
function drawDoors(){
 for(let d of doors){
 if(Math.hypot(p.x-d.x,p.z-d.z)>43)continue
 const start=verts.length,a=d.state.angle*Math.PI/2,c=Math.cos(a),s=Math.sin(a)
 box(-1.96,.19,-.055,1.96,2.29,.11,d.home?0xa8332b:0x256456)
 if(Math.hypot(p.x-d.x,p.z-d.z)<16){
 for(let u of [-1.81,-.89])for(let y of [.37,1.43])box(u,y,-.072,.74,.86,.144,d.home?0xc34432:0x337c6d)
 box(-1.88,1.14,-.135,.12,.27,.27,0x67432a)
 box(-1.86,1.27,-.16,.32,.065,.32,0xffc552)
 }
 for(let i=start;i<verts.length;i+=9){
 let x=verts[i],z=verts[i+2],nx=verts[i+3],nz=verts[i+5]
 verts[i]=d.x+.98+x*c-z*s;verts[i+2]=d.z+.065+x*s+z*c
 verts[i+3]=nx*c-nz*s;verts[i+5]=nx*s+nz*c
 }
 }
}

let drape=[0,0],closed=[false,false]
try{closed=[0,1].map(i=>localStorage.getItem('tc.curtain'+i)==='1');drape=closed.map(Number)}catch{}
function windowIndex(){
 let h=homeLot(),x=p.x+ox-h.x,z=p.z+oz-h.z
 return !seated&&playing&&z>.2&&z<2.62&&Math.abs(x)>1.25&&Math.abs(x)<4.8?(x<0?0:1):-1
}
function nearPC(){
 let h=homeLot(),x=p.x+ox-h.x,z=p.z+oz-h.z
 return playing&&!seated&&!driving&&x>-4.8&&x<-1.55&&z>6.25&&z<11.8
}
function toggleCurtain(){
 const i=windowIndex();if(i<0)return
 auto=false;closed[i]=!closed[i];tcAudio.play('curtain')
 try{localStorage.setItem('tc.curtain'+i,closed[i]?'1':'0')}catch{}
}
function fabric(){
 let h=homeLot();if(Math.hypot(p.x+ox-h.x,p.z+oz-h.z)>44)return
 for(let i=0;i<2;i++)for(let side of [-1,1]){
 let width=.42+1.235*drape[i]
 for(let k=0;k<12;k++){
 let dx=side*(1.65-width*(k+.5)/12)
 box(h.x-3+6*i+dx-width/24-ox,.66,h.z+.426+.035*Math.cos(k*2.2)-oz,width/12+.001,1.96,.065,[0x286561,0x408680,0x33766f][k%3])
 }}
}

const aptLetters={S:[31,16,16,31,1,1,31],K:[17,18,20,24,20,18,17],Y:[17,17,10,4,4,4,4],L:[16,16,16,16,16,16,31],I:[31,4,4,4,4,4,31],N:[17,25,21,19,17,17,17],E:[31,16,16,30,16,16,31],U:[17,17,17,17,17,17,14],T:[31,4,4,4,4,4,4],M:[17,27,21,17,17,17,17],R:[30,17,17,30,20,18,17],O:[14,17,17,17,17,17,14]};
function apartmentFacade(B,a){
 const h=a.levels*3.05;
 B(-5,3.37,0,10,h-3.37,9,a.color,true);
 B(-5.25,h, -.25,10.5,.28,9.5,0xe2ddd0,true);
 for(let y=3.7;y<h-1;y+=3.05){
  B(-5.12,y-.13,-.14,10.24,.14,.19,0xc5cbd0);
  for(let x=-4.35;x<4;x+=2.1){B(x,y,.0,1.52,1.62,.025,0x172b3a);B(x+.11,y+.12,-.035,1.3,1.38,.035,0x8eb9c7);B(x+.74,y+.12,-.061,.045,1.38,.025,0xe0e5e5);}
  for(let z=1;z<8;z+=2.1){B(-5.039,y,z,.035,1.62,1.52,0x709aaa);B(5.004,y,z,.035,1.62,1.52,0x709aaa);}
 }
 B(-4.1,2.68,-.23,8.2,.48,.18,0x203044);
 const unit=.056,step=6*unit,origin=-a.sign.length*step/2;
 [...a.sign].forEach((ch,i)=>(aptLetters[ch]||[]).forEach((row,j)=>{for(let k=0;k<5;k++)if(row&(16>>k))B(-origin-i*step-k*unit-unit,3.08-j*unit,-.27,unit*.94,unit*.94,.025,0xffe6a5)}));
}
function house(X,Z,k,detail){
 const slot=lotAt(X+ox,Z+oz),apt=apartmentAt(X+ox,Z+oz),home=apt>=0?apt===activeApt:activeApt<0&&slot===homeSlot,pcHome=slot>=0||apt>=0,wall=home?[0xffecd1,0xe8d3ff,0xd9edf5,0xffe2a5][homePrefs.wall]:[0xffecd1,0xe7d3c3,0xdbe4df,0xf7deb2][k],wood=0x925734,dark=0x35302b,roof=[0xa3452c,0x445363,0x7a4935,0x64564d][k];
 const B=(x,y,z,w,h,d,c,block=false)=>box(X+x,y,Z+z,w,h,d,c,block);
 mapBuildings.push({x:X-5,z:Z,w:10,d:9,home,slot,apt});
 B(-5,.14,0,10,.06,9,0xc28a58);
 B(-5,.2,.2,.2,3,8.6,wall,true);B(4.8,.2,.2,.2,3,8.6,wall,true);B(pcHome?-1.41:-5,.2,8.8,pcHome?6.41:10,3,.2,wall,true);
 B(-5.35,3.2,-.5,10.7,.16,10,0xf6e8d4,true);
 if(apt>=0){apartmentFacade(B,apartments[apt]);}else{
 for(let i=0;i<2;i++){
 let A=[X-5.45,3.36,Z+(i?9.6:-.6)],D=[X+5.45,A[1],A[2]],M=[X-5.45,5.24,Z+4.5],R=[X+5.45,5.24,Z+4.5];
 quad(A,D,R,M,[0,.94,i?.35:-.35],rgb(roof));
 let g=i?5:-5;
 tri([X+g,3.36,Z-.6],[X+g,3.36,Z+9.6],[X+g,5.24,Z+4.5],[i?1:-1,0,0],rgb(wall));
 }
 B(-5.5,5.21,4.39,11,.12,.22,roof);B(3,3.44,5.5,.69,2,.66,0x97533e);}
 B(-1,2.57,0,2,.63,.2,wall,true);
 for(let a of [-5,1]){
 B(a,.2,0,4,.76,.2,wall,true);B(a,2.48,0,4,.72,.2,wall,true);
 B(a,.96,0,.64,1.52,.2,wall,true);B(a+3.36,.96,0,.64,1.52,.2,wall,true);
 solid.push({x:X+a+.64,y:.96,z:Z,w:2.72,h:1.52,d:.2});
 if(detail){
 B(a+.54,.9,-.08,2.92,.08,.46,wood);
 for(let j of [.64,2,3.32])B(a+j,.97,.045,.045,1.51,.09,dark);
 B(a+.64,2.08,.04,2.72,.05,.11,dark);
 if(!home)for(let j of [.35,3.23])B(a+j,.66,.23,.42,1.96,.105,0x387577);
 B(a+.26,2.64,home?.44:.26,3.5,.045,.05,wood)
 }}
 addDoor(X,Z,home);
 if(!detail)return;
 B(-1.15,2.5,-.07,2.3,.13,.37,wood);
 for(let a of [-1.12,.99])B(a,.2,-.07,.13,2.3,.37,wood);
 B(-.93,.143,-3.95,1.86,.022,3.95,0xe3d6c0);
 for(let a of [-4.65,1.6])B(a,.14,-1.13,3.05,.66,.72,0x487348,true)
 // Three separate rear rooms, each opening directly into the lounge.
 const trim=0x794934, ivory=0xfff0d9, blue=0x82b5bc, sage=0x7e9c85;
 for(const [x,w] of [[-4.8,1.1],[-2.1,1.3],[.8,1.3],[3.7,1.1]])B(x,.2,5.78,w,3,.14,ivory,true)
 for(const x of [-1.55,1.41])B(x,.2,5.92,.14,3,2.88,ivory,true)
 for(const x of [-2.9,0,2.9]){
 B(x-.8,2.52,5.78,1.6,.68,.14,ivory,true)
 for(const side of [-.87,.8])B(x+side,.2,5.735,.07,2.32,.22,trim)
 B(x-.88,2.49,5.725,1.76,.1,.24,trim)
 B(x-.32,3.11,7.07,.64,.09,.48,0xffdf98)
 }
 // Bedroom
 B(-4.79,.21,5.94,3.23,.017,2.85,0xc3a080);
 B(-4.65,.23,6.42,1.74,.32,2.29,wood,true)
 B(-4.65,.55,6.42,1.74,.22,2.29,0xfbf2db)
 B(-4.67,.77,6.4,1.78,.1,1.61,0x357782)
 for(const x of [-4.55,-3.75])B(x,.77,8.11,.7,.14,.45,ivory)
 if(!pcHome){ B(-2.65,.23,8.07,.75,.57,.62,wood,true)
 B(-2.35,.8,8.32,.1,.33,.1,dark);B(-2.53,1.13,8.14,.46,.32,.46,0xffbd58)
 B(-4.3,1.54,8.72,1.46,1,.07,trim);B(-4.23,1.61,8.7,1.32,.86,.02,0x84b5bf)
 B(-4.23,1.61,8.68,1.32,.32,.02,0x3d7772);B(-3.35,2.09,8.67,.25,.25,.03,0xffcf70)
 }
 if(pcHome){
 B(-5,.14,9,3.59,.06,2.96,0xc28a58)
 for(let x of [-5,-1.55])B(x,.2,8.8,x===-5?.2:.14,3,3.16,wall,true)
 B(-4.8,.2,11.76,3.25,3,.2,0x344660,true)
 B(-5.12,3.2,9.5,3.85,.22,2.7,0x39415b,true)
 B(-4.79,.21,8.79,3.23,.017,2.96,0xc3a080)
 B(-4.62,1.01,10.83,2.89,.095,.88,wood,true)
 for(let x of [-4.55,-1.96])B(x,.22,10.92,.12,.79,.75,dark,true)
 B(-4.59,1.11,11.26,.45,.89,.43,0x11182a)
 for(let i=0;i<3;i++){B(-4.525,1.17+i*.27,11.24,.3,.22,.025,[0xff4267,0x9866ff,0x43f3ff][i]);B(-4.47,1.21+i*.27,11.23,.19,.13,.012,0x181b2c)}
 B(-3.3,1.1,11.49,.13,.4,.1,dark)
 B(-3.98,1.37,11.42,1.52,.88,.1,0x111422)
 B(-3.94,1.41,11.405,1.44,.8,.02,0x254be2)
 for(let k=0;k<6;k++)B(-3.83+k*.2,1.53,11.385,.15,.12+k*.077,.022,[0x2fdfee,0x5ebeff,0x9b72ff,0xf15cff,0xff5b7f,0xffbe34][k])
 B(-3.68,1.11,10.91,.87,.04,.31,dark)
 for(let k=0;k<11;k++)for(let j=0;j<4;j++)B(-3.65+k*.073,1.15,10.93+j*.072,.06,.014,.06,[0xff5a83,0xb890ff,0x69dbff,0x4cfbd8][j])
 B(-2.54,1.105,10.96,.18,.07,.27,0x182032)
 B(-3.63,.66,9.86,.84,.16,.77,0x202638,true);B(-3.29,.23,10.18,.16,.43,.16,dark)
 B(-3.62,.79,9.81,.82,.87,.12,0x1b2034,true);B(-3.5,1.55,9.795,.58,.08,.02,0xed3a51)
 B(-4.79,2.85,11.71,3.22,.045,.035,home&&homePrefs.pc?[0x61e8ff,0xffc550,0xff4db8,0x89ffa0][homePrefs.pc]:0x61e8ff)
 if(home&&homePrefs.pc>=2){B(-2.36,1.37,11.42,.68,.55,.1,0x111422);B(-2.33,1.40,11.39,.62,.49,.02,0xe79b48)}
 if(home&&homePrefs.net){B(-2.13,1.11,11.43,.26,.12,.22,0xf3f3e9);B(-2.1,1.23,11.48,.025,.24,.025,0x24242a)}

 }
 // Kitchen
 B(-1.4,.206,5.94,2.8,.014,2.84,0xdcd3bb)
 B(-1.38,.22,8,.84,2.12,.77,0xd7e2e0,true)
 B(-1.38,1.59,7.98,.84,.036,.02,dark);B(-.68,1.05,7.94,.045,.41,.05,dark)
 B(-.51,.22,8,1.89,.88,.77,sage,true);B(-.53,1.1,7.95,1.92,.085,.83,ivory)
 for(const x of [-.48,.15,.78]){
 B(x,1.93,8.35,.59,.82,.42,sage,true)
 B(x+.2,1.99,8.31,.2,.034,.05,0xffda82);B(x+.2,.97,7.96,.2,.034,.05,trim)}
 B(-.42,1.185,8.08,.74,.03,.54,0x586774);B(-.12,1.2,8.58,.05,.39,.05,dark);B(-.12,1.55,8.36,.05,.05,.22,dark)
 B(.48,1.185,8.04,.82,.035,.64,0x20262b);B(.53,.38,7.965,.72,.53,.035,0x283543)
 for(const x of [.57,.98])B(x,1.22,8.2,.23,.012,.25,0x687076)
 // Bathroom
 B(1.56,.21,5.93,3.23,.019,2.86,blue)
 B(1.56,.23,8.73,3.23,2.95,.06,0x92bcbe)
 B(1.69,.23,7.98,1.12,.82,.71,wood,true);B(1.64,1.05,7.94,1.22,.15,.78,0xf5faf9)
 B(1.83,1.2,8.06,.82,.02,.46,blue);B(2.2,1.21,8.55,.075,.24,.08,dark)
 B(1.7,1.53,8.65,1.1,1.13,.07,dark);B(1.75,1.58,8.63,1,1.03,.02,0xc2dce3)
 B(3.56,.23,6.34,1.16,.48,2.35,0xf5f8f5,true);B(3.65,.71,6.43,.98,.02,2.17,0x61b6ca)
 B(4.12,.73,8.54,.065,1.86,.07,dark);B(3.98,2.53,8.27,.35,.07,.34,0x626e71)

 if(home&&homePrefs.furniture){B(1.95,.22,3.1,.95,.55,.95,0x674f9b,true);B(1.97,.77,3.12,.9,.06,.9,0xddddff);if(homePrefs.furniture>1)B(2.1,.83,3.3,.6,.12,.4,0xffd66e)}
 if(home)
 for(let i=1;i<30;i++)B(-4.79,.201,i*.29,9.58,.002,.009,0x99633e)
 B(-4.5,.204,1.26,3.5,.02,4.4,0xf6d8a6);B(-4.37,.225,1.39,3.24,.01,4.14,0xb84e36)
 for(let i=0;i<5;i++)B(-4.32,.236,1.6+i*.89,3.14,.003,.045,0xffdb9c)
 B(-4.55,.24,1.65,1.18,.4,3.65,0x215458,true);B(-4.56,.64,1.65,.28,.71,3.65,0x2f7776,true)
 for(let i=0;i<3;i++)B(-4.26,.64,1.68+1.2*i,.91,.16,1.16,0x429794)
 for(let a of [1.64,4.98]){B(-4.3,.65,a,1.01,.47,.32,0x327973);B(-4.22,.8,a===1.64?2:4.45,.32,.53,.48,0xffbd48)}
 B(-2.72,.63,2.25,1.18,.11,2.15,wood,true);
 for(let a of [-2.64,-1.74])for(let b of [2.34,4.18])B(a,.23,b,.1,.4,.1,dark)
 B(-2.4,.74,2.8,.55,.08,.38,0xffdc65);B(-2.36,.82,2.82,.51,.06,.34,0x3d556c)
 B(3.92,.2,1.5,.84,.61,4.2,wood,true);B(4.63,1.07,1.94,.13,1.74,3.24,dark);B(4.6,1.13,2,.035,1.62,3.12,0x142839)
 for(let [x,z] of [[2.16,1.26]]){
 B(x-.29,.2,z-.29,.58,.64,.58,0xe4aa79,true);B(x-.04,.84,z-.04,.08,.97,.08,wood)
 for(let i=0;i<9;i++)B(x+.31*Math.sin(i*2.4)-.16,1+i*.105,z+.31*Math.cos(i*2.4)-.16,.34,.32,.34,i%2?0x448653:0x6d9e48)}
 B(-.02,2.76,2.2,.04,.44,.04,dark);B(-.37,2.59,1.85,.74,.17,.74,0xf5b862);B(-.3,2.56,1.92,.6,.03,.6,0xfff4c4)
}

let seated=false,standing=null,showTime=0,tvPaused=false
function canSit(){if(windowIndex()>=0)return false;
 const h=homeLot(),x=p.x+ox-h.x,z=p.z+oz-h.z
 return playing&&!crash&&p.ground&&x>=-4.74&&x<=.26&&z>1.4&&z<5.76&&!nearDoor()
}
function leaveSeat(){
 if(!seated)return
 seated=false;p=standing;standing=null;keys={};joy={x:0,y:0};auto=run=false
 document.body.classList.remove('watching')
}
function sit(){
 if(!canSit()||seated)return
 standing={...p};seated=true;auto=run=false;keys={};joy={x:0,y:0};jid=look=null
 $('knob').style.transform='';clearPace()
 p={x:homeLot().x-3.76-ox,y:-.065,z:homeLot().z+3.56-oz,yaw:Math.PI/2,pitch:Math.atan2(.425,8.36),vy:0,ground:false}
 document.body.classList.add('watching');tvPaused=false;$('tvPause').textContent='Pause'
}
function lens(){return seated?Math.min(6.05,4.27*innerWidth/innerHeight):1.28}

function roomName(){const hotel=tcHotelHere();if(hotel){const n=Math.floor(p.y/3.2),x=p.x+ox-hotel.x,z=p.z+oz-hotel.z;return hotel.name+' · '+(!n?'Lobby':z>6.5?'Room '+(n*100+(x<5.75?1:2)):'Floor '+n+' corridor')};let h=homeLot();if(p.x+ox>h.x-4.8&&p.x+ox<h.x-1.55&&p.z+oz>=h.z+8.8&&p.z+oz<h.z+11.96)return 'Home · Gaming room';if(inside())return 'Grocery store';
 for(const b of mapBuildings){
 if(b.w!==10||b.d!==9)continue;
 const x=p.x-b.x-5,z=p.z-b.z;
 if(Math.abs(x)<4.9&&z>.1&&z<8.85)return (b.apt>=0?apartments[b.apt].name+' · ':b.home?homeName()+' · ':b.slot>=0?'House #'+(b.slot+1)+' · ':'')+(z<5.85?'Living room':x<-1.48?'Bedroom':x>1.48?'Bathroom':'Kitchen')
 }
 return ''
}
const moneyKey='twentycity.wallet.v1'
let cash=0,shift=0,saved=true,wasNear=false
try{let value=Number(localStorage.getItem(moneyKey));if(Number.isSafeInteger(value)&&value>=0)cash=value}catch{saved=false}
let stamina=100,hunger=15,tired=false,bag,saveClock=0
const products=[['🍎','Apple',3,20],['🥪','Sandwich',7,50],['🍱','Lunch box',12,85],
 ['💧','Water',3,25,true],['🧃','Orange juice',6,50,true],['🥤','Berry smoothie',10,100,true]]
bag=products.map(()=>0)
let showDrinks=false
const lifeKey='twentycity.life.1'
try{
 const data=JSON.parse(localStorage.getItem(lifeKey))
 if(data){
 if(Number.isSafeInteger(data.cash)&&data.cash>=0)cash=data.cash
 if(Array.isArray(data.bag))bag=bag.map((_,i)=>{
  const n=data.bag[i]
  return Number.isSafeInteger(n)&&n>=0?n:0
 })
 if(Number.isFinite(data.hunger))hunger=Math.max(0,Math.min(100,data.hunger))
 if(Array.isArray(data.ownedApts))ownedApts=[...new Set(data.ownedApts.filter(i=>Number.isInteger(i)&&apartments[i]))];
 if(ownedApts.includes(data.activeApt))activeApt=data.activeApt;


 }
}catch{}
function saveLife(){
 try{localStorage.setItem(lifeKey,JSON.stringify({cash,bag,hunger,ownedApts,activeApt}));localStorage.setItem(moneyKey,String(cash));saved=true}catch{saved=false}
}
function buyProduct(i){
 if(!inside()||!products[i]||cash<products[i][2])return false
 cash-=products[i][2];bag[i]++;saveLife();return true
}
function eatFood(i){
 if(products[i]?.[4]||!bag[i]||hunger<.01)return false
 hunger=Math.max(0,hunger-products[i][3]);bag[i]--;saveLife();return true
}
function drinkItem(i){
 if(!products[i]?.[4]||!bag[i]||stamina>=100)return false
 stamina=Math.min(100,stamina+products[i][3])
 if(stamina>=25)tired=false
 bag[i]--
 saveLife()
 return true
}
function vitals(dt,sprinting){
 hunger=Math.min(100,hunger+dt*(sprinting?.39:.145))
 stamina=Math.min(100,Math.max(0,stamina+dt*(sprinting?-6.5:(seated?16:9)*(hunger>=80?.5:1))))
 if(!stamina&&!tired){tired=true;run=false;clearPace();toast('Catching your breath')}
 if(stamina>=25)tired=false
 saveClock+=dt;if(saveClock>=12){saveClock=0;saveLife()}
}
function crossing(t){
 const time=mod(t,24)
 return {walk:time>=16,seconds:Math.ceil((time>=16?24:16)-time)}
}
function pedestrianSignal(x,z,t){
 const green=crossing(t).walk,light=green?0x08ff66:0xff241c
 box(x-.23,1.84,z-.23,.46,.68,.46,0x152535)
 for(let axis=0;axis<2;axis++)for(let sign of [-1,1]){
 function led(a,h,w,d){
 let b=.243*sign
 box(x+(axis?b:a)-(axis?.012:w/2),h,z+(axis?a:b)-(axis?w/2:.012),axis?.024:w,d,axis?w:.024,light)
 }
 led(0,2.34,.095,.095);led(0,2.12,.085,.19)
 for(let j of [-1,1]){
 led(j*.085,green?2.19+j*.04:2.2,.09,.05)
 led(j*.048,2.03,.055,.1);led(j*(green?.102:.048),1.94,green?.097:.055,.09)
 }
 }
}

const careers=[
 {name:'Grocery worker',pay:30,route:[[13,-9.6,'Clock in','Grocery store'],[11.9,-12.4,'Stock apples','Apples'],[14.1,-15.2,'Stock milk','Milk'],[13,-18.1,'Stock cereal','Cereal']]},
 {name:'Food delivery',pay:650,route:[[6.1,-6.4,'Collect food order','Market pickup'],[6.2,16.5,'Deliver lunch','Residential stop'],[6.2,28.5,'Deliver dinner','Residential stop']]},
 {name:'City maintenance',pay:850,route:[[-6.1,-6.1,'Collect tools','Maintenance depot'],[-6.1,-16.8,'Inspect streetlight','Streetlight'],[-6.1,-28.4,'Clear litter','City sidewalk'],[-16,-6.1,'Log inspection','City office']]},
 {name:'Parcel courier',pay:1000,route:[[6.1,6.1,'Collect parcels','Courier pickup'],[28.8,6.1,'Deliver parcel','East block'],[46.1,6.1,'Deliver parcel','East district'],[46.1,27.6,'Confirm final delivery','Courier stop']]},
 {name:'Network technician',pay:1250,route:[[-6.1,-6.1,'Collect service kit','Tech depot'],[-27,-34.9,'Check Skyline connection','Skyline Residences'],[-13,-34.9,'Install Sunset router','Sunset Heights'],[-27,-21.9,'Test Metro network','Metro View']]}
];
let selectedJob=0;
function currentCareer(){return careers[selectedJob]}
function inside(){return p.x+ox>8.15&&p.x+ox<19.35&&p.z+oz<-8&&p.z+oz>-19.3}
function destination(){
 const career=currentCareer();
 let [x,z,label,name]=career.route[shift],dx=x-p.x-ox,dz=z-p.z-oz,d=Math.hypot(dx,dz);
 return {dx,dz,d,label,name,near:!driving&&(selectedJob!==0||inside())&&d<(selectedJob===0?1.8:2.4)}
}
function work(){
 if(!playing||!destination().near)return;
 auto=false;
 const career=currentCareer(),task=career.route[shift];shift++;
 if(shift===career.route.length){cash+=career.pay;shift=0;saveLife();toast('Shift complete · +'+TC_MARK+career.pay.toLocaleString('en-US'))}
 else toast(task[2]+' ✓ · Follow the next marker');
 wasNear=false;if(selectedJob===0)city();jobHud()
}
function jobHud(){
 let {dx,dz,d,label,name,near}=destination(),career=currentCareer();
 if(near&&!wasNear)auto=false;
 wasNear=near;
 $('wallet').textContent=TC_MARK+cash.toLocaleString('en-US')+(saved?'':' · session only');
 $('task').textContent=career.name+' · '+(shift?shift+'/'+career.route.length+' · ':'')+name+' · '+Math.ceil(d)+' m';
 $('needle').style.transform='rotate('+(Math.atan2(dx,-dz)-p.yaw)+'rad)';
 $('work').hidden=!near;$('work').textContent=label;
}
function market(){
 const B=(x,y,z,w,h,d,c,s=false)=>box(x-ox,y,z-oz,w,h,d,c,s)
 const green=0x09664c,cream=0xfff1d1,ink=0x233e3a
 mapBuildings.push({x:8-ox,z:-19.5-oz,w:11.5,d:11.5,shop:true})
 B(8,.14,-19.5,11.5,3.9,.2,cream,true)
 for(let x of [8,19.3])B(x,.14,-19.3,.2,3.9,11.3,cream,true)
 B(7.88,4.04,-19.62,11.74,.24,11.84,ink,true)
 B(8,.14,-19.5,11.5,.035,11.5,0xe1dfcf)
 for(let [x,w] of [[8.2,3.45],[14.35,4.95]]){
 B(x,.14,-8.22,w,.65,.22,green,true)
 solid.push({x:x-ox,y:.79,z:-8.2-oz,w,h:2.3,d:.2})
 for(let k=0;k<=3;k++)B(x+k*(w-.08)/3,.79,-8.2,.08,2.25,.2,ink)
 }
 B(8,2.96,-8.26,11.5,1.08,.52,green,true)
 B(7.96,2.8,-8.25,11.58,.16,1.02,cream)
 for(let i=0;i<23;i++)B(8+i*.5,2.57,-7.26,.498,.27,.08,i%2?cream:green)
 const letters=[[17,27,21,17,17,17,17],[14,17,17,31,17,17,17],[30,17,17,30,20,18,17],[17,18,20,24,20,18,17],[31,16,16,30,16,16,31],[31,4,4,4,4,4,4]]
 letters.forEach((rows,i)=>rows.forEach((r,j)=>{for(let b=0;b<5;b++)if(r&(16>>b))B(11.48+i*.76+b*.125,3.84-j*.12,-7.73,.126,.121,.04,0xfffae2)}))
 for(let x of [10,13,16.5])for(let z of [-18,-14,-10.8])B(x-.16,3.94,z,.32,.1,1.95,0xfffac9)
 B(9,.18,-10.4,2.65,.97,1.05,green,true);B(8.94,1.15,-10.46,2.77,.09,1.17,cream)
 B(10.6,1.24,-10,.72,.55,.16,ink);B(10.65,1.3,-9.83,.6,.41,.015,0x66e4b8)
 for(let i=1;i<=3;i++){
 let x=[0,11.05,14.4,11.85][i],z=[0,-13.47,-16.28,-19.23][i]
 function shelf(a,y,b,w,h,d,c,block=false){if(i===3)B(x+b,y,z+a,d,h,w,c,block);else B(x+a,y,z+b,w,h,d,c,block)}
 shelf(0,.18,0,.57,1.73,2.16,ink,true)
 shelf(-.04,1.91,-.04,.65,.17,2.24,selectedJob===0&&shift===i?0xffcd36:green)
 for(let row=0;row<3;row++){
 let y=.27+.53*row
 shelf(-.08,y,0,.73,.065,2.16,0xe5b572)
 for(let k=0;k<7;k++){
 if(row===1&&selectedJob===0&&shift>0&&shift<=i)continue
 let a=i===2?-.065:.38,b=.05+.3*k,h=[0,.23,.39,.434][i]
 shelf(a,y+.066,b,.26,h,.245,[0,k%2?0xdb352b:0xaf2119,0xf4f8ff,k%2?0xff9436:0xffcf43][i])
 if(i===2)shelf(a-.01,y+.18,b,.28,.12,.245,0x3593de)
 if(i===1)shelf(a+.09,y+.293,b+.08,.075,.063,.08,0x76ab43)
 }}
 }
 for(let x of [8.25,18.56]){
 B(x,.18,-18.5,.68,2.2,6.7,ink,true)
 for(let n=0;n<4;n++)for(let j=0;j<12;j++)B(x+(x<10?.62:-.1),.26+n*.52,-18.42+j*.55,.16,.42,.45,[0xe69a43,0x98b945,0xba493f,0x6099af][(n+j)%4])
 }
}

let trafficTime=1.6,footTime=0,moving=false;
const vehicleMesh=gl?{b:gl.createBuffer(),count:0}:null
const paints=[0xea4839,0xf7bc32,0x3c83cc,0xe4e9ef,0x225b58,0x753758]
const mod=(n,m)=>((n%m)+m)%m
function phase(axis,t){let u=mod(t-axis*8,24);return u<5.6?2:u<7.3?1:0}
function progress(axis,t){
 let n=t-axis*8,u=Math.min(1,mod(n,24)/7.25)
 return 40*(Math.floor(n/24)+u*u*(3-2*u))
}
function cars(time,visit){
 for(let axis=0;axis<2;axis++)for(let dir of [-1,1]){
 let dist=progress(axis,time),base=axis?oz:ox,side=axis?ox:oz
 for(let j=-1;j<=1;j++){
 let lane=40*j+(axis?-1:1)*dir*2.35
 for(let i=-2;i<=2;i++){
 let a=40*i+dir*(mod(dist,40)-10.8)
 let x=axis?lane:a,z=axis?a:lane
 if(Math.hypot(x-p.x,z-p.z)>52)continue
 let id=mod(i+base/40-dir*Math.floor(dist/40)+3*(j+side/40)+axis+dir,6)
 visit(x,z,axis,dir,id)
 }
 }
 }
}
let crash=null
function beginCrash(axis,dir){
 const fx=axis?0:dir,fz=axis?dir:0,rx=-fz,rz=fx
 const points=[],links=[]
 function point(side,height,forward,r){
 let a=[p.x+side*rx+fx*forward,p.y+height,p.z+side*rz+fz*forward]
 let v=1.1+height*2.3
 points.push({a,old:[a[0]-(fx*v+rx*side*.85)/120,a[1]-(3.8+side*2)/120,a[2]-(fz*v+rz*side*.85)/120],r})
 return points.length-1
 }
 function link(i,j,width,color){
 let a=points[i].a,b=points[j].a
 links.push({i,j,len:Math.hypot(...a.map((n,k)=>n-b[k])),width,color})
 }
 point(0,.88,0,.2);point(0,1.39,0,.2);point(0,1.68,0,.17)
 link(0,1,.4,0xef3845);link(1,2,.14,0xffc355);link(0,2)
 for(let s of [-1,1]){
 let shoulder=point(.26*s,1.36,0,.1),elbow=point(.39*s,1.07,-.08,.09),hand=point(.45*s,.79,.08,.09)
 let hip=point(.125*s,.86,0,.11),knee=point(.145*s,.51,.075,.1),foot=point(.16*s,.11,-.09,.11)
 link(1,shoulder,.19,0xef3845);link(0,shoulder);link(shoulder,elbow,.17,0xef3845);link(elbow,hand,.145,0xffc355)
 link(0,hip,.2,0x233959);link(1,hip);link(hip,knee,.195,0x263b5e);link(knee,foot,.17,0x36547b);link(hip,shoulder)
 }
 link(3,9);link(6,12);link(3,12);link(9,6)
 crash={points,links,fx,fz,rx,rz,time:0,acc:0}
 playing=false;keys={};auto=run=false;joy={x:0,y:0};jid=look=null
 $('knob').style.transform='';clearPace()
 document.body.classList.add('tumbling')
}
function updateCrash(dt){
 let c=crash;c.time+=dt;c.acc+=dt*.76
 while(c.acc>=1/120){
 c.acc-=1/120
 for(let {a,old} of c.points)for(let k=0;k<3;k++){
 let n=a[k];a[k]+=(n-old[k])*.995-(k===1?12/14400:0);old[k]=n
 }
 for(let it=0;it<7;it++){
 for(let {i,j,len} of c.links){
 let a=c.points[i].a,b=c.points[j].a,L=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),f=.5*(1-len/Math.max(.0001,L))
 for(let k=0;k<3;k++){let q=(a[k]-b[k])*f;a[k]-=q;b[k]+=q}
 }
 for(let {a,old,r} of c.points)if(a[1]<r+.025){
 a[1]=r+.025;old[1]=a[1]+Math.min(0,a[1]-old[1])*.19
 for(let k of [0,2])old[k]+=(a[k]-old[k])*.32
 }
 }
 }
 if(c.time>=3.1){
 crash=null;document.body.classList.remove('tumbling');keys={};pace=0;reset();playing=true;toast('Back home')
 }
}
function crashView(){
 const {points,rx,rz,fx,fz}=crash,a=points[0].a,b=points[1].a
 const dx=-rx*3.2+fx*1.1,dz=-rz*3.2+fz*1.1
 return {x:(a[0]+b[0])/2+dx,z:(a[2]+b[2])/2+dz,y:(a[1]+b[1])/2+1.12,pitch:-Math.atan2(2.7,Math.hypot(dx,dz)),yaw:Math.atan2(-dx,dz),ground:false}
}
function doll(){
 const {points,links}=crash
 for(let {i,j,width:w,color} of links){
 if(!w)continue
 const a=points[i].a,b=points[j].a,L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),u=b.map((v,k)=>(v-a[k])/L)
 const l=Math.hypot(u[0],u[2]),v=l<.001?[1,0,0]:[u[2]/l,0,-u[0]/l],q=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]]
 let start=verts.length
 box(-w/2,-.035,-w/2,w,L+.07,w,color)
 for(let n=start;n<verts.length;n+=9)for(let h of [0,3]){
 let x=verts[n+h],y=verts[n+h+1],z=verts[n+h+2]
 for(let k=0;k<3;k++)verts[n+h+k]=(h?0:a[k])+v[k]*x+u[k]*y+q[k]*z
 }
 }
 const [x,y,z]=points[2].a
 box(x-.155,y-.145,z-.155,.31,.3,.31,0xffc355)
 box(x-.166,y-.055,z-.166,.332,.115,.332,0x192537)
 box(x-.17,y+.086,z-.17,.34,.09,.34,0xec3545)
 for(let j of [8,14]){const [x,y,z]=points[j].a;box(x-.13,y-.09,z-.12,.26,.18,.24,0xffdd54)}
}
function advanceTraffic(dt){
 footTime+=dt
 cars(trafficTime,(x,z,axis,dir)=>{
 if(crash||driving||p.y>1.45)return
 const step=progress(axis,trafficTime+dt)-progress(axis,trafficTime)
 const along=(axis?p.z-z:p.x-x)*dir,across=Math.abs(axis?p.x-x:p.z-z)
 if(step>.000001&&across<1.12&&along>=-2.24&&along<=2.24+step)beginCrash(axis,dir)
 })
 trafficTime+=dt
}
function car(x,z,axis,dir,id){
 const body=paints[id],glass=0x244052,black=0x1d2430
 function part(a,b,y,l,w,h,c){
 let u=x+(axis?b:a*dir),v=z+(axis?a*dir:b),W=axis?w:l,D=axis?l:w
 box(u-W/2,y,v-D/2,W,h,D,c)
 }
 part(0,0,.028,4.18,1.87,.012,0x292833)
 part(0,0,.29,4.16,1.79,.49,body)
 part(-.12,0,.78,3.83,1.73,.14,body)
 part(-.21,0,.92,2.36,1.59,.46,glass)
 part(-.26,0,1.38,2.14,1.58,.085,body)
 part(2.088,0,.42,.027,.91,.22,black)
 part(-2.087,0,.4,.025,.48,.18,0xf3eadd)
 for(let s of [-1,1]){
 part(2.09,s*.65,.61,.026,.37,.14,0xfff3ba)
 part(-2.09,s*.63,.56,.03,.42,.19,0xff211f)
 part(-.13,s*.801,.92,.099,.027,.46,black)
 part(.76,s*.939,.95,.22,.18,.12,body)
 for(let a of [-1.31,1.31]){
 for(let k=0;k<5;k++){
 let h=(k-2)*.12
 part(a,s*.836,.31+h-.06,2*Math.sqrt(.1-h*h),.21,.121,black)
 }
 part(a,s*.95,.155,.31,.023,.31,0xabb6be)
 }
 }
}
function walker(x,z,axis,dir,walk,id,feet,avatar){
 let step=Math.sin(walk)*.22,base=grid(x)>5&&grid(z)>5?.14:0
 if(feet!==undefined)base=feet
 let skin=avatar?.skin??[0xc58558,0x854f39,0xf4bd92][id%3],shirt=avatar?.shirt??paints[id%6],pants=avatar?.pants??0x283545,hair=avatar?.hair??0x36241f
 function part(a,b,y,l,w,h,c){let L=axis?w:l,W=axis?l:w;box(x+(axis?b:a*dir)-L/2,base+y,z+(axis?a*dir:b)-W/2,L,h,W,c)}
 part(0,0,.68,.24,.37,.14,pants)
 part(0,0,.78,.29,.45,.63,shirt)
 part(0,0,1.41,.18,.18,.11,skin)
 part(0,0,1.49,.275,.27,.29,skin)
 if(avatar?.style!=='Bald'){part(-.03,0,1.74,.29,.3,.105,hair);part(-.13,0,1.57,.082,.29,.2,hair);if(avatar?.style==='Long')part(-.14,0,1.33,.10,.30,.43,hair);if(avatar?.style==='Curly'||avatar?.style==='Spiky')for(let i=0;i<3;i++)part(-.03,(i-1)*.1,1.84,.13,.09,avatar.style==='Curly'?.06:.12,hair)}
 for(let s of [-1,1]){
 part(step*s*.42,s*.102,.28,.165,.16,.48,pants)
 part(step*s,s*.102,.09,.16,.16,.31,avatar?.pants??0x344257)
 part(step*s+.04,s*.102,0,.27,.17,.11,0x252227)
 part(-step*s*.35,s*.277,1.02,.145,.116,.35,shirt)
 part(-step*s*.8,s*.277,.73,.125,.112,.32,skin)
 }
}
function traffic(){
 moving=true;verts=[];drawDoors();fabric();drawPeers();drawPersonalCar();tcDrawAvatar()
 cars(trafficTime,car);if(crash)doll()
 const t=mod(trafficTime,24),cross=Math.max(0,Math.min(1,(t-16)/7.8)),sign=mod(Math.floor(trafficTime/24),2)?-1:1
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 let X=i*40,Z=j*40
 if(Math.hypot(X-p.x,Z-p.z)>46)continue
 for(let s of [-1,1])for(let axis=0;axis<2;axis++){
 let x=X+s*5.29,z=Z+(axis?-s:s)*5.29
 if(Math.hypot(x-p.x,z-p.z)<25)pedestrianSignal(x,z,t);box(x-.065,.14,z-.065,.13,2.67,.13,0x303943)
 box(x-.25,2.78,z-.25,.5,1.26,.5,0x161e26)
 for(let k=0;k<3;k++){
 let c=phase(axis,t)===k?[0xff2822,0xffbd08,0x0aff75][k]:[0x521e22,0x594320,0x124937][k]
 for(let d of [-1,1])box(x+(axis?0:d*.26)-(axis?.142:.023),3.66-k*.39,z+(axis?d*.26:0)-(axis?.023:.142),axis?.284:.046,.284,axis?.046:.284,c)
 }
 }
 let id=mod((X+ox)/40+3*(Z+oz)/40,6)
 walker(X+6.95,Z+sign*(cross*11.6-5.8),1,sign,cross*16*Math.PI,id)
 walker(X-sign*(cross*11.6-5.8),Z-6.95,0,-sign,cross*16*Math.PI,id+1)
 }
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let axis=0;axis<2;axis++){
 let id=mod((ox/40+i)*3+oz/40+j+axis*2,6),u=mod(footTime*1.32+id*6,48),along=8+Math.min(u,48-u)
 let x=i*40+(axis?7.12:along),z=j*40+(axis?along:5.8)
 if(Math.hypot(x-p.x,z-p.z)<34)walker(x,z,axis,u<24?1:-1,footTime*7+id,id+2)
 }
 moving=false
 if(gl){vehicleMesh.count=verts.length/9;gl.bindBuffer(gl.ARRAY_BUFFER,vehicleMesh.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.DYNAMIC_DRAW)}
}

function city(){doors.length=0;
verts=[];solid=[];casters.length=0;mapBuildings=[];
box(-160,-.5,-160,320,.5,320,0x42444a)
for(let i=-3;i<3;i++)for(let j=-3;j<3;j++){
let x=i*40,z=j*40,near=Math.abs(x+20)<55&&Math.abs(z+20)<55;
seed=1+Math.abs(((ox+x+13219)*73856093^(oz+z+9127)*19349663)%2147483646)
box(x+5,0,z+5,30,.14,30,0xbab7ac);
const hotelBlock=tcHotelBlock(ox+x,oz+z);
let park=rnd()<.16&&!(ox+x===0&&oz+z===-40)&&!hotelBlock;
let reserved=homeBlocks.some(([X,Z])=>X===ox+x&&Z===oz+z);
let residential=!hotelBlock&&(reserved||((Math.abs(ox+x)+Math.abs(oz+z))>40&&rnd()<.21));
if(ox+x===-40&&oz+z===-40){for(let k=0;k<3;k++){const a=apartments[k];house(a.x-ox,a.z-oz,k,true)}}
else if(residential){for(let k=0;k<4;k++)house(x+13+(k%2)*14,z+9+(k>>1)*13,k,near)}
else if(park)box(x+8,.14,z+8,24,.09,24,0x638045)
else for(let k=0;k<4;k++){
let X=x+8+(k%2)*12.5,Z=z+8+(k>>1)*12.5,H=3.2*(2+Math.floor(rnd()*12)),w=11.5;
if(ox+X===8&&oz+Z===-19.5){market();continue}
const hotel=tcHotels.find(h=>h.x===ox+X&&h.z===oz+Z);if(hotel){tcHotelMesh(X,Z,hotel);continue}
box(X,.14,Z,w,H,w,[0x456b87,0xb79a82,0x7997a0,0xc6bca9][Math.floor(rnd()*4)],true);
mapBuildings.push({x:X,z:Z,w,d:w});
box(X+2,H+.14,Z+2,6,1.45,5,0x75818a)
if(!near)continue;
for(let y=3.22;y<H;y+=3.2)box(X-.23,y,Z-.23,w+.46,.18,w+.46,0xd5cbbc)
for(let a=0;a<12;a+=2.28){
box(X+a,.14,Z-.09,.14,H,.12,0x363e43);box(X+a,.14,Z+w-.02,.14,H,.12,0x363e43);
box(X-.09,.14,Z+a,.12,H,.14,0x363e43);box(X+w-.02,.14,Z+a,.12,H,.14,0x363e43)}
let A=k%2?X+w:X-1.35;
box(A,2.77,Z+.2,1.35,.21,11,k%2?0x354345:0x99512e);
for(let b=0;b<5;b++)box(A+.1,2.71,Z+.5+b*2,1.1,.06,1.6,0xffe3a1)
}
if(near){
for(let a of [6.45,33.55])for(let b of [10,22,31])palm(x+a,z+b)
for(let a of [5.5,34.5]){
box(x+a,0,z+16,.105,5.8,.105,0x222b32,true)
box(x+a-(a<10?1.5:0),5.75,z+15.97,1.6,.1,.17,0x293035)
box(x+a+(a<10?-1.49:.9),5.69,z+15.96,.64,.06,.19,0xffe9ab)
for(let b=0;b<6;b++)box(x+a+.11*b,.58,z+24,.095,.07,2,0x955333)
for(let b of [24.1,25.8])box(x+a,.14,z+b,.635,.44,.09,0x21272b,true)
}
}
}
box(-151,-55,-151,302,180,302,0xffffff);for(let i=verts.length-324;i<verts.length;i+=9)verts[i+6]=2;
scene=new Float32Array(verts);verts=[];
if(gl){if(staticMesh)gl.deleteBuffer(staticMesh.b);staticMesh=upload(scene);bake()}else fillShade()
}
function upload(data){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return {b,count:data.length/9}}
let oldTex;
function bake(){if(oldTex)gl.deleteTexture(oldTex);
const pr=gl.createProgram();
gl.attachShader(pr,shader(gl.VERTEX_SHADER,`attribute vec3 aPos;varying float h;void main(){h=aPos.y/48.;gl_Position=vec4((aPos.xz-aPos.y*vec2(.82,1.15))/104.,1.-2.*h,1.);}`));
gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,`precision highp float;varying float h;void main(){gl_FragColor=vec4(floor(h*255.)/255.,fract(h*255.),0.,1.);}`));gl.linkProgram(pr);gl.useProgram(pr);
const tex=gl.createTexture(),fb=gl.createFramebuffer(),depth=gl.createRenderbuffer();
oldTex=tex;gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,2048,2048,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
for(let k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);
gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,2048,2048);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
gl.viewport(0,0,2048,2048);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const a=gl.getAttribLocation(pr,'aPos');gl.bindBuffer(gl.ARRAY_BUFFER,staticMesh.b);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,0);gl.drawArrays(gl.TRIANGLES,0,staticMesh.count-36);gl.disableVertexAttribArray(a);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteProgram(pr);gl.deleteFramebuffer(fb);gl.deleteRenderbuffer(depth);gl.useProgram(prog);gl.viewport(0,0,canvas.width,canvas.height)}

function draw(mesh){gl.bindBuffer(gl.ARRAY_BUFFER,mesh.b);for(let i=0;i<3;i++){gl.enableVertexAttribArray(attr[i]);gl.vertexAttribPointer(attr[i],3,gl.FLOAT,false,36,i*12)}gl.drawArrays(gl.TRIANGLES,0,mesh.count)}
let p={x:13,y:.2,z:13.7,yaw:0,pitch:-.115,vy:0,ground:true},playing=false,run=false,joy={x:0,y:0},keys={},sensitivity=.004;
function reset(){goHome()}
let bob=0,pace=0,auto=false;
function grid(x){return Math.abs(x-Math.round(x/40)*40)}
function updateCityBlocks(){let a=Math.abs(p.x)>24?Math.sign(p.x)*40:0,b=Math.abs(p.z)>24?Math.sign(p.z)*40:0;if(a||b){ox+=a;oz+=b;p.x-=a;p.z-=b;city()}}

let toastTimer;function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),1400)}
function jump(){if(playing&&!seated&&p.ground){p.vy=7.25;p.ground=false}}
function doorCollision(d,x,z){
 const {angle,goal}=d.state
 if(!roomKey||angle===goal)return touchesDoor(d,x,z,angle)
 // Keep the remaining swing path clear while a shared door moves.
 const closest=Math.atan2(d.z+.065-z,d.x+.98-x)*2/Math.PI
 return touchesDoor(d,x,z,Math.max(Math.min(angle,goal),Math.min(Math.max(angle,goal),closest)))
}
function hit(x,y,z){if(y<2.48&&doors.some(d=>lotLocked(d.slot)&&Math.abs(x-d.x)<1.25&&Math.abs(z-d.z)<.38))return true;if(y<2.48&&doors.some(d=>Math.abs(x-d.x)<2&&Math.abs(z-d.z)<3&&doorCollision(d,x,z)))return true;if(Math.abs(x+ox)>10000||Math.abs(z+oz)>10000)return true;return solid.some(b=>x+.27>b.x&&x-.27<b.x+b.w&&z+.27>b.z&&z-.27<b.z+b.d&&y+1.65>b.y+.01&&y<b.y+b.h-.035)}
function floor(x,z,y){let f=Math.min(grid(x),grid(z))>5?.14:0;for(const b of solid)if(x+.23>b.x&&x-.23<b.x+b.w&&z+.23>b.z&&z-.23<b.z+b.d&&b.y+b.h<=y+.06)f=Math.max(f,b.y+b.h);return f}
function tick(dt){moveDoors(dt);if(seated){vitals(dt,false);return}if(driving){driveTick(dt);return}let px=p.x,pz=p.z;let mx=joy.x+padMove.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),mz=(auto&&!joy.y&&!padMove.y?1:-joy.y)-padMove.y+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}const sprint=!tired&&(run||padPace||keys.KeyF||keys.ShiftLeft||keys.ShiftRight),speed=sprint?(run===2||padPace===2||keys.KeyF||((keys.ControlLeft||keys.ControlRight)&&(keys.ShiftLeft||keys.ShiftRight))?5.4:3.2):1.9, dx=(Math.cos(p.yaw)*mx+Math.sin(p.yaw)*mz)*speed*dt,dz=(Math.sin(p.yaw)*mx-Math.cos(p.yaw)*mz)*speed*dt;
if(!hit(p.x+dx,p.y,p.z))p.x+=dx;if(!hit(p.x,p.y,p.z+dz))p.z+=dz;
let old=p.y;p.vy-=18*dt;p.y+=p.vy*dt;const ground=floor(p.x,p.z,old);if(p.vy<=0&&p.y<=ground){p.y=ground;p.vy=0;p.ground=true}else p.ground=false;
if(p.vy>0&&hit(p.x,p.y,p.z)){p.y=old;p.vy=0}
vitals(dt,sprint&&Math.hypot(p.x-px,p.z-pz)>.00001);pace+=(Math.hypot(p.x-px,p.z-pz)>0.00001?1-pace:-pace)*Math.min(1,dt*12);if(pace<.001)pace=0;bob+=Math.hypot(p.x-px,p.z-pz)*4.25;updateCityBlocks();
}
function resize(){const d=gl?Math.min(devicePixelRatio||1,1.5):Math.min(1,800/innerWidth),w=Math.floor(innerWidth*d),h=Math.floor(innerHeight*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;if(gl)gl.viewport(0,0,w,h)}}
const map=$('map'),ctx=map.getContext('2d');function drawMap(){const S=180,scale=3.15;ctx.clearRect(0,0,S,S);ctx.fillStyle='#14243b';ctx.fillRect(0,0,S,S);ctx.save();ctx.translate(90,90);ctx.scale(scale,scale);ctx.translate(-p.x,-p.z);ctx.fillStyle='#34495b';for(let i=-40;i<=40;i+=40){ctx.fillRect(i-5,-80,10,160);ctx.fillRect(-80,i-5,160,10)}ctx.fillStyle='#8599aa';for(const b of mapBuildings){ctx.fillStyle=b.hotel?"#e7b550":b.shop?"#128456":b.home?"#ffce55":b.apt>=0?"#ac8eff":"#8599aa";ctx.fillRect(b.x,b.z,b.w,b.d)}const [tx,tz]=currentCareer().route[shift];ctx.beginPath();ctx.arc(tx-ox,tz-oz,1.35,0,Math.PI*2);ctx.fillStyle='#afff83';ctx.fill();ctx.restore();
 const hx=homeLot().x-ox-p.x,hz=homeLot().z-oz-p.z,hs=Math.min(scale,70/Math.max(.1,Math.hypot(hx,hz)));
 ctx.save();ctx.translate(90+hx*hs,90+hz*hs);ctx.fillStyle='#ffdc51';ctx.strokeStyle='#14243b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,2);ctx.lineTo(-12,-12);ctx.arc(0,-17,13,Math.PI*.88,Math.PI*2.12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#172537';ctx.beginPath();ctx.moveTo(-9,-17);ctx.lineTo(0,-25);ctx.lineTo(9,-17);ctx.fill();ctx.fillRect(-6,-17,12,7);ctx.restore();
 if(tcHotelPin){const dx=tcHotelPin.x+5.75-ox-p.x,dz=tcHotelPin.z-1-oz-p.z,hs=Math.min(scale,70/Math.max(.1,Math.hypot(dx,dz)));ctx.save();ctx.translate(90+dx*hs,90+dz*hs);ctx.fillStyle='#ec71ae';ctx.beginPath();ctx.arc(0,0,9,0,Math.PI*2);ctx.fill();ctx.fillStyle='#25182c';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('H',0,4);ctx.restore()}
 ctx.save();ctx.translate(90,90);ctx.rotate(p.yaw);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(-5,5);ctx.lineTo(0,2);ctx.lineTo(5,5);ctx.closePath();ctx.fill();ctx.restore()}
const mask=new Uint8Array(192*192),bodyTexture=gl?gl.createTexture():null
let lastPose=''
function playerShade(){
 const key=crash||mainMenu?'tumble':[p.yaw,bob,pace,p.ground].join('/')
 if(key===lastPose)return
 lastPose=key;mask.fill(0)
 if(!crash&&!mainMenu){const C=Math.cos(p.yaw),S=Math.sin(p.yaw),step=Math.sin(bob)*pace,lift=p.ground?0:.15
 function joint(side,h,front=0){
 return [96+30*(side*C+front*S-.82*h),96+30*(side*S-front*C-1.15*h)]
 }
 function bone(a,b,r){
 let vx=b[0]-a[0],vy=b[1]-a[1],den=vx*vx+vy*vy||1,R=r*30,F=1.1+Math.hypot(a[0]-96,a[1]-96)*.024
 let x0=Math.max(0,Math.floor(Math.min(a[0],b[0])-R-F)),x1=Math.min(191,Math.ceil(Math.max(a[0],b[0])+R+F))
 for(let y=Math.max(0,Math.floor(Math.min(a[1],b[1])-R-F));y<=Math.min(191,Math.ceil(Math.max(a[1],b[1])+R+F));y++)for(let x=x0;x<=x1;x++){
 let u=x-a[0],v=y-a[1],t=Math.max(0,Math.min(1,(u*vx+v*vy)/den)),dist=Math.sqrt((u-t*vx)**2+(v-t*vy)**2)
 let k=y*192+x;mask[k]=Math.max(mask[k],255*Math.max(0,Math.min(1,.5+(R-dist)/F)))
 }}
 bone(joint(0,1.59),joint(0,1.71),.13)
 bone(joint(0,1.38),joint(0,1.58),.085)
 bone(joint(0,.93),joint(0,1.35),.188)
 bone(joint(-.155,1.38),joint(.155,1.38),.115)
 for(let s of [-1,1]){
 let swing=s*step,foot=.05+lift+.11*Math.max(0,-s*Math.cos(bob))*pace
 let hip=joint(.095*s,.92),knee=joint(.112*s,.52+lift,.14*swing+.035+lift),ankle=joint(.115*s,foot,.31*swing)
 bone(hip,knee,.096);bone(knee,ankle,.069);bone(ankle,joint(.115*s,foot,.31*swing+.155),.068)
 let elbow=joint(.296*s,1.1,-swing*.16-.04),hand=joint((.32+lift)*s,.81+lift+.07*Math.abs(swing),.07-.33*swing)
 bone(joint(.202*s,1.39),elbow,.075);bone(elbow,hand,.059);bone(hand,hand,.067)
 }
 }
 if(gl){
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,bodyTexture)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.ALPHA,192,192,0,gl.ALPHA,gl.UNSIGNED_BYTE,mask)
 gl.uniform1i(uni.playerMask,1);gl.activeTexture(gl.TEXTURE0)
 }
}

const tv=$('broadcast'),tc=tv.getContext('2d')
$('sit').onclick=sit;$('stand').onclick=leaveSeat
$('tvPause').onclick=()=>{tvPaused=!tvPaused;$('tvPause').textContent=tvPaused?'Play':'Pause'}
$('next').onclick=()=>{showTime=(Math.floor(showTime/12)+1)*12;tvPaused=false;$('tvPause').textContent='Pause'}
function showTV(dt){
 $('sit').hidden=seated||!canSit()
 if(!seated)return
 if(!tvPaused&&playing)showTime+=dt
 const w=innerWidth,h=innerHeight,f=h*lens()/2,cp=Math.cos(p.pitch),sp=Math.sin(p.pitch)
 const edge=y=>h/2-f*(cp*y-sp*8.36)/(cp*8.36+sp*y)
 const top=edge(1.235),bot=edge(-.385),width=3.12*f/(cp*8.36+sp*1.235)
 Object.assign(tv.style,{left:(w-width)/2+'px',top:top+'px',width:width+'px',height:bot-top+'px'})
 let t=showTime%12,i=Math.floor(showTime/12)%3
 const accent=['#59e6ff','#ffbe4e','#8ff3a2'][i],c=tc
 const bg=c.createLinearGradient(0,0,960,500);bg.addColorStop(0,'#10182e');bg.addColorStop(1,['#074d63','#532534','#124639'][i])
 c.fillStyle=bg;c.fillRect(0,0,960,500)
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function label(s,x,y,size,color='white'){c.fillStyle=color;c.font='800 '+size+'px system-ui';c.fillText(s,x,y)}
 function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
 rect(40,32,180,48,accent);label('TECH TV',57,68,34,'#071627')
 label('M20',835,69,35,accent)
 label(['Pixels','Processors','Wi-Fi'][i],40,202,i===1?67:84)
 let lines=[
 [['A screen is a grid','of tiny pixels.'],['Red, green and blue','light mix in each pixel.'],['Zoom out to see','the full picture.']],
 [['A CPU follows','instructions.'],['It can add numbers','and compare values.'],['Multiple cores can','work at the same time.']],
 [['A router sends data','using radio waves.'],['Your devices send','signals back, too.'],['Walls can weaken','the signal.']]
 ][i][Math.floor(t/4)]
 lines.forEach((s,k)=>label(s,43,283+49*k,38,'#ecf3ff'))
 c.save();c.translate(706,254)
 if(i===0){
 let size=24-11*Math.max(0,Math.min(1,(t-8)/3))
 for(let y=0;y<11;y++)for(let x=0;x<13;x++){
 let a=(x-6)*size,b=(y-5)*size,on=(x===4||x===8)&&y>=2&&y<=4||y===8&&x>3&&x<9||y===7&&(x===3||x===9)
 if(t>=4&&t<8){for(let j=0;j<3;j++)rect(a+j*size/3,b,size/3-1,size-2,on?['#ff4141','#56ff72','#568aff'][j]:'#245169')}
 else rect(a,b,size-2,size-2,on?'#fff38f':(x+y)<t*7?accent:'#1e475e')
 }
 }else if(i===1){
 for(let j=0;j<10;j++){let v=j*26-119;rect(v,-151,9,302,'#ecb575');rect(-151,v,302,9,'#ecb575')}
 rect(-126,-126,252,252,'#111831');rect(-110,-110,220,220,'#354061')
 for(let n=0;n<4;n++){let x=n%2*102-95,y=Math.floor(n/2)*102-95;rect(x,y,88,88,t>8||Math.floor(t*2)%4===n?accent:'#1b2842')}
 if(t>=4&&t<8){rect(-133,-41,266,82,'#14192c');label(t<6?'3 + 4':'3 + 4 = 7',-105,15,44,accent)}
 }else{
 for(let j=0;j<4;j++){c.beginPath();c.arc(0,87,44+j*40+13*(t*1.5%1),-2.37,-.77);c.strokeStyle=j===Math.floor(t*2)%4?'white':accent;c.lineWidth=16;c.stroke()}
 dot(0,87,18,accent);if(t>8)rect(-155,-44,310,22,'#8793aa')
 }
 c.restore();rect(40,447,880,7,'#ffffff33');rect(40,447,880*t/12,7,accent)
}

function lifeHud(){
 const s=Math.ceil(stamina),h=Math.floor(hunger)
 $('stam').style.width=s+'%';$('hun').style.width=h+'%'
 $('stext').textContent=s+'%';$('htext').textContent=h+'%'
 $('bagBtn').textContent=inside()?'Shop · '+TC_MARK+cash.toLocaleString('en-US'):'Bag · '+bag.reduce((a,b)=>a+b,0)
 let x=grid(p.x),z=grid(p.z),a=Math.min(x,z),b=Math.max(x,z)
 const sig=crossing(trafficTime)
 $('signal').hidden=seated||a>7.6||b<5.2||b>8.45||p.y>1.9
 $('signal').textContent=(sig.walk?'WALK':'WAIT')+' · '+sig.seconds+'s'
 $('signal').classList.toggle('go',sig.walk)
 $('run').disabled=$('dash54').disabled=tired
}
function displayBag(msg=''){
 const shop=inside()
 $('storeTitle').textContent=shop?'Twenty Market':'Your bag'
 $('balance').textContent=TC_MARK+cash.toLocaleString('en-US')+'  ·  '+(showDrinks?'Stamina '+Math.floor(stamina):'Hunger '+Math.floor(hunger))+'%'
 let tabs=$('tcProductTabs')
 if(!tabs){
  tabs=document.createElement('div')
  tabs.id='tcProductTabs'
  tabs.style.cssText='display:flex;gap:8px;margin:8px 0'
  $('goods').before(tabs)
 }
 tabs.replaceChildren()
 for(const drinks of [false,true]){
  const b=document.createElement('button')
  b.textContent=drinks?'Drinks':'Food'
  b.setAttribute('aria-pressed',String(drinks===showDrinks))
  b.style.cssText='flex:1;min-height:40px;border-radius:12px;font-weight:700;'+
    (drinks===showDrinks?'background:#8ce6ff;color:#092039':'background:#203751;color:white')
  b.onclick=()=>{showDrinks=drinks;displayBag()}
  tabs.append(b)
 }
 $('goods').replaceChildren()
 products.forEach(([icon,name,price,amount,drink=false],i)=>{
 if(drink!==showDrinks)return
 const row=document.createElement('div');row.className='food'
 row.innerHTML='<div>'+icon+' '+name+' × '+bag[i]+'<small>'+(drink?'+'+amount+'% stamina':'−'+amount+'% hunger')+'</small></div>'
 function add(label,disabled,fn){
 let button=document.createElement('button');button.textContent=label;button.disabled=disabled;button.onclick=fn;row.append(button)
 }
 if(shop)add('Buy '+TC_MARK+price,cash<price,()=>{if(buyProduct(i))displayBag(name+' added to your bag.')})
 if(drink)add('Drink',!bag[i]||stamina>=100,()=>{
  if(drinkItem(i)){lifeHud();displayBag(name+' · Stamina '+Math.floor(stamina)+'%')}
 })
 else add('Eat',!bag[i]||hunger<.01,()=>{if(eatFood(i))displayBag('Ate '+name.toLowerCase()+'.')})
 $('goods').append(row)
 })
 $('receipt').textContent=msg||(showDrinks&&stamina>=100?'Stamina full. Save your drinks for later.':shop?'Stock shelves to earn '+TC_MARK+'30 per shift.':'Buy food and drinks at the green market across from home.')
}
$('bagBtn').onclick=()=>{
 if(!playing||seated||crash)return
 playing=false;auto=run=false;keys={};joy={x:0,y:0};jid=look=null
 clearPace();$('knob').style.transform='';displayBag();$('shopPanel').hidden=false
}
$('backCity').onclick=()=>{$('shopPanel').hidden=true;keys={};playing=true}
let mainMenu=true,headMotion=true,started=false,pausedCity=null
try{headMotion=localStorage.getItem('tc.motion')!=='0';const n=Number(localStorage.getItem('tc.sense'));if(n>=.002&&n<=.009)sensitivity=n}catch{}
function syncCamera(){
 $('headBob').checked=headMotion
 $('sensitivity').value=$('menuSense').value=sensitivity
 try{localStorage.setItem('tc.motion',headMotion?'1':'0');localStorage.setItem('tc.sense',String(sensitivity))}catch{}
}
syncCamera()
$('menuSense').oninput=e=>{sensitivity=Number(e.target.value);syncCamera()}
$('headBob').onchange=e=>{headMotion=e.target.checked;syncCamera()}
function settings(open){$('choices').hidden=open;$('settingsPanel').hidden=!open}
$('settingsBtn').onclick=()=>settings(true)
$('done').onclick=()=>settings(false)
function startCity(){
 goHome();if(pausedCity){[trafficTime,footTime]=pausedCity;pausedCity=null}mainMenu=false;playing=true;started=true;keys={};$('mainMenu').hidden=true
 document.body.classList.remove('opening');prev=performance.now()
}
$('toMenu').onclick=()=>{leaveRoom();$('notice').textContent=''
 pausedCity=[trafficTime,footTime];saveLife();leaveSeat();playing=false;mainMenu=true;keys={};settings(false)
 $('overlay').hidden=true;$('mainMenu').hidden=false;$('enterCity').textContent='Play Public'
 document.body.classList.add('opening')
}
function cityView(now){
 return {x:-1.5,y:3.65,z:4.2,yaw:.12+.1*Math.sin(now*.00015),pitch:.025,ground:false}
}
window.addEventListener('pagehide',saveLife)

let mode='',sourceURL='',gameState='ready',lane=0,displayLane=0,travel=0,air=0
const film=$('film'),course=$('course'),pen=course.getContext('2d')
function panel(next){
 if(next!=='toblox')closeToBlox();
 mode=next;session++
 $('device').textContent=mode==='mini'?$('device').textContent:mode==='collection'?'Arcade':mode==='arcade'?'ToBlox':mode==='library'?'M20 PC':'GlueWatch'

 for(let k of ['library','player','arcade','collection','mini','cinema'])$(k).hidden=k!==mode
 $('mediaHub').hidden=!mode
 $('quitDesk').textContent=(mode==='library'||(seated&&mode==='cinema'))?(seated?'Back to TV':'Leave PC'):'Back'
 if(mode!=='player'){
 film.pause();film.removeAttribute('src');film.load()
 if(sourceURL)URL.revokeObjectURL(sourceURL)
 sourceURL='';$('movieFile').value=''
 }
}
function media(){
 if(!playing||(!seated&&!nearPC()))return
 playing=auto=run=false;keys={};joy={x:0,y:0};jid=look=null
 $('knob').style.transform='';clearPace()
 $('device').textContent=seated?'TwentyCity TV':'M20 PC'
 $('toBlox').hidden=seated;panel(seated?'cinema':'library')
}
function back(){
 if(mode==='toblox')return panel('library');if(mode==='player')return panel('cinema');if(mode==='mini')return panel('collection');if(mode!=='library'&&!(mode==='cinema'&&seated))return panel('library')
 panel('');keys={};playing=true
}
function watch(src){
 panel('player');$('filmError').textContent='';film.src=src
 film.play().catch(e=>{if(e.name==='NotSupportedError')$('filmError').textContent='Try an MP4 video supported by your browser.'})
}
$('videos').onclick=media;$('quitDesk').onclick=back
$('furnish').onclick=()=>nearPC()?media():toggleCurtain()
document.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>watch(b.dataset.film+'.mp4'))
$('movieFile').onchange=e=>{let file=e.target.files[0];if(file){$('nextFilm').hidden=true;$('nowTitle').textContent='Your video';sourceURL=URL.createObjectURL(file);watch(sourceURL)}}
const gaps=[[-1,0],[0,1],[1],[0],[-1,1],[-1],[0,1],[0],[-1,0],[1],[0],[-1,1]]
function playCourse(){
 if(gameState!=='go'){gameState='go';travel=air=lane=displayLane=0;$('launch').textContent='Jump'}
 else if(!air)air=.84
}
$('toBlox').onclick=openToBlox;$('toBlox').innerHTML='<b>ToBlox 3D</b>4 obbies · Online · Studio'
$('launch').onclick=playCourse
$('leftLane').onclick=()=>lane=Math.max(-1,lane-1)
$('rightLane').onclick=()=>lane=Math.min(1,lane+1)
function race(dt){
 if(mode!=='arcade')return
 if(gameState==='go'){
 air=Math.max(0,air-dt);travel+=dt*5;displayLane+=(lane-displayLane)*Math.min(1,dt*15)
 for(let i=0;i<gaps.length;i++){
 const z=9+i*7-travel
 if(z<.26&&z>-.86&&gaps[i].includes(Math.round(displayLane))&&height()<.72)gameState='retry'
 }
 if(travel>=91)gameState='won'
 if(gameState!=='go')$('launch').textContent='Replay'
 }
 function height(){return 1.7*Math.sin(air*Math.PI/.84)}
 const c=pen,H=126,sky=c.createLinearGradient(0,0,0,400);sky.addColorStop(0,'#357ace');sky.addColorStop(.45,'#c1f4ff');sky.addColorStop(1,'#937de6')
 c.fillStyle=sky;c.fillRect(0,0,800,400)
 c.fillStyle='#ffeeac';c.beginPath();c.arc(600,68,39,0,Math.PI*2);c.fill()
 function project(x,y,z){let d=Math.max(.8,z+2);return [400+(x-displayLane*2)*300/d,H+(1.7+height()-y)*300/d]}
 function face(corners,color){c.fillStyle=color;c.beginPath();for(let v of corners)c.lineTo(...project(...v));c.closePath();c.fill()}
 for(let n=100;n>=Math.floor(travel)-1;n--){
 let z=n-travel
 for(let l=-1;l<=1;l++){
 let x=l*2-1
 face([[x,0,z],[x+1.98,0,z],[x+1.98,0,z+1],[x,0,z+1]],n>=91?'#76ebac':(n+l)%2?'#254979':'#315891')
 let i=(n-9)/7
 if(gaps[i]?.includes(l)){
 face([[x,.72,z],[x+1.98,.72,z],[x+1.98,.72,z+1],[x,.72,z+1]],'#ffbb56')
 face([[x,0,z],[x+1.98,0,z],[x+1.98,.72,z],[x,.72,z]],'#ff4159')
 face([[x+.14,.32,z],[x+1.84,.32,z],[x+1.84,.43,z],[x+.14,.43,z]],'#fff2a4')
 }
 }}
 c.fillStyle='#0b1832';c.font='bold 22px system-ui';c.textAlign='left';c.fillText('ToBlox   /   Sky Run',20,37);c.fillText(Math.min(100,Math.floor(travel/91*100))+'%',710,37)
 if(gameState!=='go'){
 c.fillStyle='#091830de';c.fillRect(0,136,800,122);c.fillStyle='white';c.textAlign='center';c.font='900 40px system-ui'
 c.fillText(gameState==='won'?'Course complete!':gameState==='retry'?'Try again':'Sky Run',400,188)
 c.font='bold 24px system-ui';c.fillText('Switch lanes or jump over the red blocks.',400,230)
 }
}
window.addEventListener('keydown',e=>{
 if(!mode)return
 if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();back()}
 else if(mode==='arcade'&&!e.repeat){
 if(e.code==='Space'){e.preventDefault();playCourse()}
 if(['ArrowLeft','KeyA'].includes(e.code))$('leftLane').click()
 if(['ArrowRight','KeyD'].includes(e.code))$('rightLane').click()
 }
})
function furniture(dt){
 for(let i=0;i<2;i++)drape[i]+=Math.sign(+closed[i]-drape[i])*Math.min(dt*1.7,Math.abs(+closed[i]-drape[i]))
 let i=windowIndex(),pc=nearPC()
 $('furnish').hidden=!pc&&i<0
 $('furnish').textContent=pc?'Use PC':closed[i]?'Open curtains':'Close curtains'
 race(dt)
}

const films='Neon Tunnel|Peach Peaks|Tidal Wave|Warp Speed|Triangle Twist|City Beats|Pentagon Rush|Blue Hills|Solar Strings|Meteor Shower|Square Spiral|Bass Garden|Hex Drive|Golden Ridge|Radio Waves|Hyperflight|Prism Bloom|Pulse Party|Orbit|Sunset Coast'.split('|')
const games=['Pairs','Lights Out','Number Rush','Color Spy','Sliding 15','Echo','Star Tap','Mine Finder','Four in a Row','Knight Tour','Math Sprint']
const icons=['◆','☀','123','◉','▦','♫','★','⚑','●','♞','+']
let session=0,clip=-1
function tile(group,title,sub,i,fn,img){
 let b=document.createElement('button');b.innerHTML='<b>'+title+'</b><small>'+sub+'</small>'
 b.style.background=img?'linear-gradient(transparent 25%,#060a1ae8),url('+img+'.jpg) center/cover':'linear-gradient(140deg,hsl('+i*47+' 74% 54%),#161b42)'
 b.onclick=fn;$(group).appendChild(b)
}
function playGlueClip(i){
 clip=(i+20)%20
 $('nowTitle').textContent=films[clip];$('nextFilm').hidden=false
 watch((clip<18?'v'+clip:['orbit','coast'][clip-18])+'.mp4')
}
films.forEach((f,i)=>tile('movies',f,i<18?'0:12  •  Music':'0:15  •  Silent',i,()=>playGlueClip(i),i<18?'v'+i:['orbit','coast'][i-18]))
games.forEach((g,i)=>tile('games',g,icons[i],i+1,()=>mini(i)))
$('nextFilm').onclick=()=>playGlueClip(clip+1)
$('glue').onclick=()=>panel('cinema')
$('moreGames').onclick=()=>panel('collection')
function mini(g){
 $('device').textContent=games[g];panel('mini');let token=session,board=$('grid'),msg=$('goal'),busy=false,score=0,first=-1,path=[],n=0
 board.innerHTML='';$('again').onclick=()=>mini(g)
 const ids=Array.from({length:16},(_,i)=>i),pick=a=>a[Math.floor(Math.random()*a.length)],near=(i,j)=>Math.abs(i%4-j%4)+Math.abs((i>>2)-(j>>2))===1
 const cells=ids.map(i=>{let b=document.createElement('button');b.onclick=()=>{if(!busy)tap(i)};board.appendChild(b);return b})
 const say=t=>msg.textContent=t,end=t=>{busy=true;say(t)},win=()=>end('You won!'),later=(fn,t)=>setTimeout(()=>{if(token===session)fn()},t)
 let a=ids.map(()=>0),shuffle=v=>{for(let i=v.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}return v}
 function paint(){cells.forEach((b,i)=>{b.textContent=a[i]||'';b.style.background=a[i]?'#395ad0':'#202f51'})}
 function flip(i){ids.forEach(j=>{if(i===j||near(i,j))a[j]=a[j]?'':'☀'})}
 function slide(i){let j=a.indexOf(0);if(near(i,j))[a[i],a[j]]=[a[j],a[i]]}
 function odd(){first=pick(ids);let hue=Math.random()*360;cells.forEach((b,i)=>b.style.background='hsl('+hue+' 74% '+(i===first?72-score*1.4:48)+'%)');say('Tap the lighter square • '+score+'/10')}
 function echo(){busy=true;path.push(pick(ids));n=0;say('Watch • '+path.length+'/6');path.forEach((v,i)=>{later(()=>cells[v].style.background='gold',400+i*600);later(paint,820+i*600)});later(()=>{busy=false;say('Repeat the pattern')},path.length*600+350)}
 function star(){first=pick(ids.filter(i=>i!==first));a.fill(0);a[first]='⭐';paint();say('Catch 15 stars in 12s • '+score)}
 function math(){let x=pick(ids)+1,y=pick(ids)+1;first=x+y;a=shuffle(ids.map(i=>i+Math.max(1,first-7)));paint();say(x+' + '+y+' = ?   •   '+score+'/10')}
 if(g===0){path=shuffle(Array.from('🍊🍓🥝🍉🍍🍇🍎🍐'.repeat(2)));say('Find all eight pairs')}
 if(g===1){for(let j=0;j<11;j++)flip(pick(ids));say('Turn off every light. Taps flip neighbors too.')}
 if(g===2){a=shuffle(ids.map(i=>i+1));say('Tap 1 to 16 in 20 seconds');later(()=>{if(!busy)end('Time up • '+score+'/16')},20000)}
 if(g===4){a=ids.map(i=>(i+1)%16);for(let j=0;j<65;j++)slide(pick(ids.filter(i=>near(i,a.indexOf(0)))));say('Slide tiles into order • 1 to 15')}
 if(g===7){path=shuffle(ids.slice()).slice(0,3);say('Avoid 3 mines • numbers count adjacent mines')}
 if(g===8)say('Drop four in a row • You vs CPU')
 if(g===9)say('Visit 12 squares once • Move 2 across and 1 over')
 paint();if(g===3)odd();if(g===5)echo();if(g===6){star();later(()=>{if(!busy)end('Time up • '+score+'/15')},12000)}if(g===10)math()
 function drop(i,s){
 let j=i%4+12;while(j>=0&&a[j])j-=4;if(j<0)return false
 a[j]=s;paint()
 if([0,4,8,12].some(r=>[0,1,2,3].every(c=>a[r+c]===s)||[0,1,2,3].every(c=>a[r/4+c*4]===s))||[0,1,2,3].every(c=>a[c*5]===s)||[0,1,2,3].every(c=>a[3+c*3]===s))end(s==='🔴'?'You won!':'CPU wins')
 else if(a.every(Boolean))end('Draw')
 return true
 }
 function tap(i){
 switch(g){
 case 0:if(a[i])return;a[i]=path[i];paint();if(first<0){first=i;return}
 if(a[i]!==a[first]){busy=true;later(()=>{a[i]=a[first]=0;first=-1;busy=false;paint()},650)}else{first=-1;if(++score===8)win()}break
 case 1:flip(i);paint();if(!a.some(Boolean))win();break
 case 2:if(a[i]===score+1){a[i]=0;paint();if(++score===16)win()}break
 case 3:if(i!==first)end('Try again • '+score);else if(++score===10)win();else odd();break
 case 4:slide(i);paint();if(ids.every(j=>a[j]===(j+1)%16))win();break
 case 5:if(i!==path[n++])return end('Try again • '+(path.length-1)+' rounds');cells[i].style.background='orange';later(paint,180);if(n===path.length)path.length===6?win():echo();break
 case 6:if(i===first){if(++score===15)win();else star()}break
 case 7:if(a[i])return;if(path.includes(i)){path.forEach(j=>a[j]='💥');paint();return end('Mine hit • '+score+'/13')}
 a[i]=String(path.filter(j=>Math.abs(j%4-i%4)<=1&&Math.abs((j>>2)-(i>>2))<=1).length);paint();if(++score===13)win();break
 case 8:if(drop(i,'🔴')&&!busy)drop(pick(ids.filter(j=>!a[j])),'🟡');break
 case 9:let legal=j=>!a[j]&&(first<0||Math.abs((first%4-j%4)*((first>>2)-(j>>2)))===2)
 if(!legal(i))return;a[i]=++score;first=i;paint();cells[i].style.background='#df5745';ids.filter(legal).forEach(j=>cells[j].style.background='#108575');if(score===12)win();else if(!ids.some(legal))end('Stuck • '+score+'/16');break
 case 10:if(a[i]!==first)end('Try again • '+score);else if(++score===10)win();else math()
 }
 }
}

let prev=performance.now();function frame(now){const dt=Math.min((now-prev)/1000,.12);prev=now;pollControls(dt);if(mode==='toblox'){tcAudio.update(now,dt);pushMotion(now);requestAnimationFrame(frame);return}if(mainMenu){trafficTime+=dt;footTime+=dt}else if(crash)updateCrash(dt);else if(playing){for(let i=0;i<12&&!crash;i++){tick(dt/12);advanceTraffic(dt/12)}}tcAudio.update(now,dt);pushMotion(now);const player=p;if(mainMenu)p=cityView(now);traffic();if(crash)p=crashView();playerShade();if(!crash&&!mainMenu)p=tcThirdCamera();resize();if(gl){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const cy=Math.cos(p.yaw),sy=Math.sin(p.yaw),cp=Math.cos(p.pitch),sp=Math.sin(p.pitch);
gl.uniform3f(uni.eye,p.x,p.y+1.58+(headMotion&&p.ground?.016*Math.sin(bob):0),p.z);gl.uniform3f(uni.right,cy,0,sy);gl.uniform3f(uni.up,-sy*sp,cp,cy*sp);gl.uniform3f(uni.forward,sy*cp,sp,-cy*cp);gl.uniform1f(uni.lensScale,lens());gl.uniform1f(uni.aspect,canvas.width/canvas.height);gl.uniform1f(uni.feet,p.y);draw(staticMesh);draw(vehicleMesh)}else software();p=player;furniture(dt);extraFrame(now,dt);if(mainMenu){requestAnimationFrame(frame);return}showTV(dt);drawMap();jobHud();lifeHud();const door=windowIndex()>=0?null:nearDoor();$('door').hidden=!door;if(door)$('door').textContent=door.state.goal?'Close door':'Open door';$('walk').textContent=auto?'STOP':'WALK';$('walk').classList.toggle('active',auto);$('pos').textContent=roomName()||Math.round(ox+p.x)+' m E  /  '+Math.round(-oz-p.z)+' m N';const a=((Math.round(p.yaw*180/Math.PI)%360)+360)%360;$('compass').textContent=['N','NE','E','SE','S','SW','W','NW'][Math.round(a/45)%8]+' · '+String(a).padStart(3,'0')+'°';requestAnimationFrame(frame)}
function showOverlay(overline,title,desc,button){$('overline').textContent=overline;$('title').textContent=title;$('description').textContent=desc;$('play').textContent=button;$('restart').hidden=false;$('overlay').hidden=false;keys={};joy={x:0,y:0};$('knob').style.transform='';run=auto=false;clearPace()}
$('play').onclick=()=>{$('overlay').hidden=true;playing=true};$('restart').onclick=()=>{reset();playing=true;$('overlay').hidden=true};$('pause').onclick=()=>{playing=false;showOverlay('M20 / PAUSED','Take a break.','Joystick / WASD. Mouse or right stick to look. P opens your phone.','Resume')};$('sensitivity').oninput=e=>{sensitivity=Number(e.target.value);syncCamera()};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else toast('Fullscreen is not supported here.')}catch{toast('Fullscreen is not supported here.')}};
window.addEventListener('keydown',e=>{if(mode)return;if(mainMenu){if(e.code==='Escape')settings(false);return}if(!$('shopPanel').hidden){if(e.code==='Escape')$('backCity').click();return}if(crash)return;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();auto=false;keys[e.code]=true;if(e.code==='Space')jump();if(e.code==='Escape'&&playing)$('pause').click()});window.addEventListener('keyup',e=>keys[e.code]=false);window.addEventListener('blur',()=>{keys={};joy={x:0,y:0};$('knob').style.transform='';});
$('door').onclick=useDoor;$('work').onclick=work;window.addEventListener('keydown',e=>{if(playing&&e.code==='KeyE'&&!e.repeat)interact()});
$('walk').onclick=()=>{clearPace();auto=!auto};let jid=null;function joystick(e){auto=false;const r=$('joy').getBoundingClientRect(),radius=r.width*.28;let x=(e.clientX-r.left-r.width/2)/radius,y=(e.clientY-r.top-r.height/2)/radius,d=Math.max(1,Math.hypot(x,y));joy={x:x/d,y:y/d};$('knob').style.transform='translate('+joy.x*radius+'px,'+joy.y*radius+'px)'}
$('joy').onpointerdown=e=>{if(!playing)return;jid=e.pointerId;$('joy').setPointerCapture(jid);joystick(e)};$('joy').onpointermove=e=>{if(e.pointerId===jid)joystick(e)};function endJoy(e){if(e.pointerId===jid){jid=null;joy={x:0,y:0};$('knob').style.transform=''}}$('joy').onpointerup=endJoy;$('joy').onpointercancel=endJoy;
let look=null,lx=0,ly=0;canvas.onpointerdown=e=>{if(!playing||seated)return;if(e.pointerType==='mouse'&&canvas.requestPointerLock){try{let req=canvas.requestPointerLock();req?.catch(()=>{})}catch{}}look=e.pointerId;lx=e.clientX;ly=e.clientY;canvas.setPointerCapture(look)};canvas.onpointermove=e=>{if(e.pointerId!==look||!playing)return;p.yaw+=(e.clientX-lx)*sensitivity;p.pitch=Math.max(-1.35,Math.min(1.35,p.pitch-(e.clientY-ly)*sensitivity));lx=e.clientX;ly=e.clientY};canvas.onpointerup=canvas.onpointercancel=e=>{if(e.pointerId===look)look=null};
$('jump').onpointerdown=e=>{e.preventDefault();jump()};const dash54=document.createElement('button')
dash54.id='dash54';dash54.className='round';dash54.innerHTML='<b>⚡</b>SPRINT'
const stack54=document.createElement('div')
stack54.style.cssText='display:grid;gap:7px'
$('run').before(stack54);stack54.append(dash54,$('run'))
function clearPace(){
 run=false
 $('run').classList.remove('active')
 $('dash54')?.classList.remove('active')
}
function selectPace(level){
 const next=run===level?0:level
 clearPace()
 if(!tired&&next){run=next;$(next===2?'dash54':'run').classList.add('active')}
 toast(run===2?'Sprint · 5.4 m/s':run?'Run · 3.2 m/s':'Walk · 1.9 m/s')
}
$('run').onclick=()=>selectPace(1)
dash54.onclick=()=>selectPace(2)
requestAnimationFrame(frame);

let depthBuffer,pixels,screen;
const shade=new Uint8Array(768*768);
function fillShade(){shade.fill(0);for(let [x,y,z,w,h,d] of casters){
for(let a=y;a<=y+h;a+=.1){
let l=Math.max(0,Math.floor((x-.82*a+48)*8)),r=Math.min(768,Math.ceil((x+w-.82*a+48)*8));
for(let j=Math.max(0,Math.floor((z-1.15*a+48)*8));j<Math.min(768,(z+d-1.15*a+48)*8);j++)if(l<r)shade.fill(1,j*768+l,j*768+r)
}}

}
city();
function software(){
 const W=canvas.width,H=canvas.height,F=H*lens()/2,X=W/2,Y=H/2,cy=Math.cos(p.yaw),sy=Math.sin(p.yaw),cp=Math.cos(p.pitch),sp=Math.sin(p.pitch),eye=p.y+1.58+(headMotion&&p.ground?.016*Math.sin(bob):0);
 if(!screen||screen.width!==W||screen.height!==H){screen=ctx2.createImageData(W,H);pixels=new Uint32Array(screen.data.buffer);depthBuffer=new Float32Array(W*H)}
 depthBuffer.fill(0);
 for(let y=0;y<H;y++){let k=Math.min(1,Math.max(0,(Y-y)/F+sp));pixels.fill(0xff000000|((211-k*7)<<16)|((218-k*84)<<8)|(255-k*184|0),y*W,(y+1)*W)}
 function raster(a,b,c,color,wall){
 let x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0]))),x1=Math.min(W-1,Math.floor(Math.max(a[0],b[0],c[0]))),y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1]))),y1=Math.min(H-1,Math.floor(Math.max(a[1],b[1],c[1])));
 let u=b[0]-a[0],v=b[1]-a[1],m=c[0]-a[0],n=c[1]-a[1],det=u*n-v*m;if(!det)return;
 for(let y=y0;y<=y1;y++){
 let q=((x0-a[0])*n-(y-a[1])*m)/det,r=((y-a[1])*u-(x0-a[0])*v)/det;
 for(let x=x0,index=y*W+x;x<=x1;x++,index++,q+=n/det,r-=v/det){
 if(q<-.00001||r<-.00001||q+r>1.00001)continue;
 let z=a[2]+q*(b[2]-a[2])+r*(c[2]-a[2]);if(z>depthBuffer[index]){depthBuffer[index]=z;pixels[index]=color;if(wall){let h=eye+((Y-y)/F*cp+sp)/z,v=(x-X)/F/z,r=(cp-(Y-y)/F*sp)/z,u=p.x+p.z+(cy+sy)*v+(sy-cy)*r;
let row=(h-.14)/3.2,col=u/1.52,k=(Math.floor(row)*113+Math.floor(col)*337+123456)%31;
if(row%1>.095&&row%1<.96&&col-Math.floor(col)>.045){
let skyline=9+Math.sin(u*.33)*4+Math.floor(Math.abs(Math.sin(u*.15))*8),v=Math.min(132,Math.max(0,Math.floor(h*.98+k*.65+11+(h>skyline?56:0)+(row%1>.74?9:0))));
pixels[index]=k>27?0xff659de1:0xff493422+0x010101*v}}}
 }}}
 for(const mesh of [scene,verts])for(let i=0;i<mesh.length-(mesh===scene?324:0);i+=27){
 let nx=mesh[i+3],ny=mesh[i+4],nz=mesh[i+5];
 if(!(ny===1&&mesh[i+1]>3&&mesh[i+1]!==mesh[i+10])&&(mesh[i]-p.x)*nx+(mesh[i+1]-eye)*ny+(mesh[i+2]-p.z)*nz>0)continue;
 
 let t=[];
 for(let j=i;j<i+27;j+=9){let x=mesh[j]-p.x,y=mesh[j+1]-eye,z=mesh[j+2]-p.z,d=x*sy-z*cy;t.push([x*cy+z*sy,y*cp-d*sp,d*cp+y*sp])}
 let out=[];
 for(let j=0;j<3;j++){let a=t[j],b=t[(j+1)%3];if(a[2]>=.065)out.push(a);if((a[2]>=.065)!=(b[2]>=.065)){let k=(.065-a[2])/(b[2]-a[2]);out.push([a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1]),.065])}}
 if(out.length<3)continue;
 for(let a of out){a[2]=1/a[2];a[0]=X+a[0]*F*a[2];a[1]=Y-a[1]*F*a[2]}
 let light=Math.max(0,nx*.82+ny+nz*1.15),fog=Math.min(.45,Math.abs(t[0][2])*.006);
 function ch(j,k){return Math.min(255,mesh[i+j]*255*k*(1-fog)+fog*218)|0}
 let color=0xff000000|ch(6,.56+.51*light)|(ch(7,.65+.39*light)<<8)|(ch(8,.76+.24*light)<<16);
 let wall=ny===0&&Math.max(mesh[i+1],mesh[i+10],mesh[i+19])-Math.min(mesh[i+1],mesh[i+10],mesh[i+19])>6;raster(out[0],out[1],out[2],color,wall);if(out.length===4)raster(out[0],out[2],out[3],color,wall)
 }
 for(let y=0;y<H;y++){
let dy=(Y-y)/F*cp+sp;if(dy>=0)continue;
for(let x=0;x<W;x++){let i=y*W+x,d=1/depthBuffer[i],h=eye+dy*d;if(h>.245||h<-.01)continue;
let lat=(x-X)/F*d,fw=(cp-(Y-y)/F*sp)*d,xx=p.x+cy*lat+sy*fw,zz=p.z+sy*lat-cy*fw;
let c=pixels[i],aa=Math.min(grid(xx),grid(zz)),bb=Math.max(grid(xx),grid(zz));
if(h<.05&&bb>5){if(Math.abs(aa-.12)<.055)c=0xff46b1ed;if(Math.abs(aa-4.7)<.075||(bb>5.5&&bb<8&&aa<4.5&&aa%1<.58))c=0xffdbe7ef}
let light=shade[Math.floor((zz+48)*8)*768+Math.floor((xx+48)*8)]?.64:1;
let sx=Math.round(96+30*(xx-p.x+.82*(p.y-h))),sz=Math.round(96+30*(zz-p.z+1.15*(p.y-h)));
if(sx>=0&&sz>=0&&sx<192&&sz<192)light*=1-mask[sz*192+sx]/255*(light<1?.29:.6)*(p.ground?1:.8);
if(h<.04&&c!==0xff46b1ed&&c!==0xffdbe7ef){
 let wet=Math.max(0,Math.sin(xx*1.83+zz*.45)*.25+Math.cos(zz*2.3-xx*.75)*.19+.47)*Math.min(1,d/12);
 c+=((wet*42)<<16)+((wet*32)<<8)+(wet*23|0)
}
if(h>.198&&h<.202){let plank=Math.floor(zz/.29);light*=.87+.12*Math.abs(Math.sin(plank*421.1))+.05*Math.sin(zz*380+Math.sin(xx*2+plank)*2)}
if(h<.02)light*=1-.2*Math.exp(-Math.abs(aa-5)*6)-.13*Math.exp(-Math.abs(Math.abs(aa-2.35)-.69)*10)
light*=.93+.07*((i*7919%137)/137);
pixels[i]=0xff000000|((c&255)*light|0)|(((c>>8&255)*light)<<8)|(((c>>16&255)*light)<<16)
}}
ctx2.putImageData(screen,0,0)
{let wash=ctx2.createLinearGradient(0,0,0,H);wash.addColorStop(0,'#2059ac22');wash.addColorStop(.47,'#ffbe6e19');wash.addColorStop(1,'#13183130');ctx2.fillStyle=wash;ctx2.fillRect(0,0,W,H)}
}

const identity=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
let roomKey='',roomEpoch=0,peers=[],heartbeat,joining=false
function sendRoom(room,action,extra={}){
 return fetch('/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({room,action,token:identity,x:ox+p.x,y:p.y,z:oz+p.z,yaw:p.yaw,preferred:homeSlot,locked:homePrefs.locked,avatar:tcPublicAvatar(),...extra}),signal:AbortSignal.timeout(6000),keepalive:action==='leave'})
}
let motionSocket=null,fastLink=false,lastPacket=0,lastPoseSent='',lastPush=0,nextPush=0,period=1000/60
function openMotion(epoch){
 if(epoch!==roomEpoch||!roomKey)return
 clearTimeout(heartbeat)
 let socket
 try{socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/motion')}
 catch{return refreshRoom(epoch)}
 motionSocket=socket
 const roster=new Map()
 let fallbackStarted=false
 function fallback(){
  if(fallbackStarted||epoch!==roomEpoch||socket!==motionSocket)return
  fallbackStarted=true;motionSocket=null;fastLink=false
  clearInterval(timer);socket.close()
  refreshRoom(epoch)
 }
 lastPacket=performance.now()
 const timer=setInterval(()=>{
  if(epoch!==roomEpoch||motionSocket!==socket){clearInterval(timer);return}
  if(performance.now()-lastPacket>5000)return fallback()
  if(fastLink)pushMotion(performance.now())
 },800)
 socket.onopen=()=>{if(epoch===roomEpoch)socket.send(JSON.stringify({room:roomKey,token:identity}))}
 socket.onclose=fallback
 socket.onerror=fallback
 socket.onmessage=e=>{
  if(epoch!==roomEpoch||motionSocket!==socket)return
  lastPacket=performance.now()
  const msg=JSON.parse(e.data)
  if(msg.ready){
   applyDoors(msg.doors)
   if(Number.isInteger(msg.slot)&&msg.slot!==homeSlot){homeSlot=msg.slot;saveHome();goHome()}
   fastLink=true;nextPush=lastPush=0;lastPoseSent='';period=1000/60
   pushMotion(lastPacket);return
  }
  const [rows,gone,bell,invite,changes]=msg;applyDoors(changes);showBell(bell);showInvite(invite)
  for(const id of gone)roster.delete(id)
  for(const [id,x,y,z,yaw,t,slot,locked,avatar] of rows)roster.set(id,{id,x,y,z,yaw,t,slot,locked,avatar})
  syncPeers({players:[...roster.values()]})
 }
}
function pushMotion(now){
 if(!fastLink||!roomKey||motionSocket?.readyState!==1||now<nextPush-1)return
 if(motionSocket.bufferedAmount>1024){
  period=Math.min(200,period*1.6);nextPush=now+period;return
 }
 const pose=JSON.stringify([+(ox+p.x).toFixed(3),+p.y.toFixed(3),+(oz+p.z).toFixed(3),+p.yaw.toFixed(3)])
 if(pose===lastPoseSent&&now-lastPush<1000)return
 period=Math.max(1000/60,period*.96)
 nextPush=Math.max(now+period*.6,nextPush+period)
 lastPush=now;lastPoseSent=pose;motionSocket.send(pose)
}
function leaveRoom(){
 if(roomKey){doorBusy=false;applyDoors({rev:-1,closed:[]},true)}
 fastLink=false
 const prior=motionSocket;motionSocket=null;prior?.close()

 ++roomEpoch;clearTimeout(heartbeat);peers=[]
 if(roomKey)sendRoom(roomKey,'leave').catch(()=>{})
 roomKey='';$('online').hidden=true
}
function syncPeers(data){
 applyDoors(data.doors)
 const now=performance.now();showBell(data.doorbell);showInvite(data.invite)
 peers=data.players.map(v=>{
  const last=peers.find(w=>w.id===v.id)
  if(!last||now-last.at>1000||Math.hypot(last.x-v.x,last.z-v.z)>6)
   return {...v,X:v.x,Y:v.y,Z:v.z,at:now,ms:fastLink?30:120,drawn:now,vx:0,vz:0}
  const elapsed=Number.isFinite(v.t-last.t)?v.t-last.t:now-last.at
  if(elapsed<=0)return {...last,slot:v.slot,locked:v.locked,avatar:v.avatar}
  const ms=Math.min(fastLink?85:400,Math.max(fastLink?22:65,last.ms*.55+elapsed*.45))
  const scale=Math.min(1/elapsed,.0054/Math.max(.0001,Math.hypot(v.x-last.x,v.z-last.z)))
  return {...v,X:last.X,Y:last.Y,Z:last.Z,at:now,drawn:last.drawn,ms,vx:(v.x-last.x)*scale,vz:(v.z-last.z)*scale}
 })
 const caption=(roomKey==='public'?'Public':'Code  '+roomKey)+'   •   '+(1+peers.length)+'/20 online'+(fastLink?' • Live':'')
 if($('online').textContent!==caption)$('online').textContent=caption
 $('online').hidden=false
}
let retryMotionAt=0
async function refreshRoom(epoch){
 const sent=performance.now();let delay=1200
 if(epoch!==roomEpoch)return
 try{
 const res=await sendRoom(roomKey,'sync')
 if(epoch!==roomEpoch)return
 if(res.status===404||res.status===429){leaveRoom();toast('Room unavailable • Playing solo');return}
 if(!res.ok)throw Error()
 const data=await res.json();if(epoch!==roomEpoch)return
 if(Number.isInteger(data.slot)&&data.slot!==homeSlot){homeSlot=data.slot;saveHome();goHome()}syncPeers(data);delay=Math.max(18,100-(performance.now()-sent))
 if(performance.now()>retryMotionAt){retryMotionAt=performance.now()+20000;openMotion(epoch);return}
 }catch{if(epoch!==roomEpoch)return;peers=peers.filter(v=>performance.now()-v.at<1800);$('online').textContent='Reconnecting…'}
 heartbeat=setTimeout(()=>refreshRoom(epoch),document.hidden?3000:delay)
}
async function connectRoom(key,action){
 if(joining)return
 joining=true;$('notice').textContent='Connecting…'
 try{
 const res=await sendRoom(key,action)
 if(!res.ok){$('notice').textContent=res.status===404?'Room closed or code incorrect.':res.status===429?'Server full (20/20). Host a new room.':'Could not connect. Try again.';return}
 const data=await res.json()
 roomKey=data.room;doorBusy=false;applyDoors(data.doors||{rev:-1,closed:[]},true);homeSlot=data.slot??0;saveHome();syncPeers(data);startCity();expandRooms(false)
 const epoch=++roomEpoch;retryMotionAt=performance.now()+20000;openMotion(epoch)
 $('notice').textContent=''
 }catch{$('notice').textContent='Connection failed. Try again or play solo.'}
 finally{joining=false}
}
function expandRooms(open){
 $('rooms').hidden=!open;$('expand').textContent=open?'⌃':'⌄';$('expand').setAttribute('aria-expanded',String(open))
}
$('expand').onclick=()=>expandRooms($('rooms').hidden)
$('enterCity').onclick=()=>connectRoom('public','join')
$('host').onclick=()=>connectRoom('','host')
$('joinRoom').onsubmit=e=>{e.preventDefault();let code=$('code').value.trim().toUpperCase();if(/^[A-F0-9]{10}$/.test(code))connectRoom(code,'join');else $('notice').textContent='Enter the 10-character room code.'}
$('solo').onclick=()=>{if(!joining){expandRooms(false);startCity()}}
$('online').onclick=async()=>{if(roomKey&&roomKey!=='public'){try{await navigator.clipboard.writeText(roomKey);toast('Room code copied')}catch{toast('Room code '+roomKey)}}}
window.addEventListener('pagehide',leaveRoom)
function drawPeers(){
 if(mainMenu)return
 for(let v of peers){
 let d=Math.hypot(v.X-v.x,v.Z-v.z)
 const now=performance.now(),lead=Math.min(now-v.at,fastLink?Math.min(65,v.ms*1.4):110)
 const blend=1-Math.exp(-Math.max(0,now-v.drawn)/(v.ms*.65))
 v.drawn=now
 v.X+=(v.x+lead*v.vx-v.X)*blend
 v.Y+=(v.y-v.Y)*blend
 v.Z+=(v.z+lead*v.vz-v.Z)*blend
 let x=v.X-ox,z=v.Z-oz,a=Math.sin(v.yaw),b=-Math.cos(v.yaw),axis=Math.abs(b)>Math.abs(a)
 if(Math.hypot(x-p.x,z-p.z)>50||Math.hypot(x-p.x,z-p.z)<.45)continue
 walker(x,z,axis,Math.sign(axis?b:a),d>.04||Math.hypot(v.vx,v.vz)>.00025&&now-v.at<150?now*.009:0,parseInt(v.id,16)%6,v.Y,v.avatar)
 box(x-.105,v.Y+2,z-.105,.21,.065,.21,0x40ffeb)
 box(x-.055,v.Y+1.94,z-.055,.11,.06,.11,0x40ffeb)
 }
}

const TOBLOX_HTML="<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover\"><title>ToBlox 3D</title>\n<style>\n:root{color-scheme:dark;--yellow:#ffe455;--red:#f7414f;--pane:rgba(15,22,42,.86);--line:rgba(255,255,255,.15)}\n*{box-sizing:border-box}html,body{height:100%;margin:0;overflow:hidden;background:#182e4f;font-family:system-ui,-apple-system,sans-serif;color:white}button,input,select{font:inherit}button{cursor:pointer;touch-action:manipulation;border:1px solid var(--line);color:white;background:#263550;border-radius:12px;font-weight:750;padding:11px 15px}button:hover{background:#384b70}button:active{transform:scale(.97)}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--yellow)}button.primary{background:var(--yellow);color:#182035;border:0}button.red{background:#ba3040}button[disabled]{opacity:.5;cursor:not-allowed}input,select{background:#182238;color:white;border:1px solid var(--line);border-radius:10px;padding:10px 12px;min-width:0}input[type=color]{width:50px;padding:4px;height:42px}#scene{width:100%;height:100%;position:absolute;inset:0;touch-action:none;background:linear-gradient(180deg,#438be1 0%,#93d5ff 59%,#e2f4ff 100%)}#labels{pointer-events:none;position:absolute;inset:0;overflow:hidden}.nametag{position:absolute;transform:translate(-50%,-100%);padding:3px 9px;border-radius:8px;background:#152034bb;font-size:12px;font-weight:700;white-space:nowrap}.top{position:absolute;top:max(12px,env(safe-area-inset-top));left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));display:flex;gap:8px;align-items:center;pointer-events:none}.top{z-index:5}.top>*{pointer-events:auto}.brand{display:flex;align-items:center;gap:9px;font-size:20px;font-weight:950;letter-spacing:-.7px;background:var(--pane);padding:8px 12px;border-radius:13px;border:1px solid var(--line);white-space:nowrap}.logo{background:var(--red);color:var(--yellow);display:grid;place-items:center;width:35px;height:35px;border-radius:9px;font-style:italic;font-weight:1000;letter-spacing:-3px;padding-right:3px;box-shadow:inset 0 -3px #0003}.brand em{font-style:normal;color:var(--yellow)}.pill{background:var(--pane);padding:11px 14px;border:1px solid var(--line);border-radius:12px;font-size:13px;white-space:nowrap}#status{color:#ffde7b}.push{flex:1}.overlay{position:absolute;inset:0;background:linear-gradient(90deg,#0a142bd9,#0a142b20);display:flex;align-items:center;padding:85px clamp(20px,7vw,100px) 24px;overflow:auto}.overlay[hidden], [hidden]{display:none!important}.panel{padding:24px;background:var(--pane);border:1px solid var(--line);border-radius:23px;box-shadow:0 20px 70px #142b5b55;max-width:560px;width:100%;backdrop-filter:blur(15px)}h1,h2,p{margin:0}h1{font-weight:950;font-size:clamp(32px,5vw,55px);line-height:.99;letter-spacing:-2px}h1 span{color:var(--yellow)}.muted{color:#b9c9e6;font-size:13px;line-height:1.5}h1+.muted{margin:10px 0 19px}.field{display:flex;align-items:center;gap:8px;margin:10px 0}.field input:not([type=color]){flex:1;min-width:0}.smallLabel{font-size:12px;color:#b9c9e6;font-weight:700;margin:12px 0 6px}.courses{display:grid;grid-template-columns:1fr 1fr;gap:8px}.course{text-align:left;display:flex;align-items:center;gap:9px;padding:10px;border:1px solid var(--line);font-size:14px}.course.active{border:2px solid var(--yellow);background:#3c3b31;padding:9px}.swatch{display:block;width:30px;height:30px;border-radius:7px;box-shadow:inset 0 -7px #0002;flex:none;transform:rotate(-8deg)}.course small{display:block;color:#bac7dd;font-size:10px;font-weight:600}.row{display:flex;gap:8px;align-items:center;margin-top:12px}.row>*{flex:1}.hint{font-size:12px;color:#c2cee4;margin-top:13px}.playhud{position:absolute;left:12px;top:76px;width: min(245px,45vw);background:var(--pane);border:1px solid var(--line);border-radius:14px;padding:12px;pointer-events:none}#courseName{font-size:17px;font-weight:850}.stats{display:flex;justify-content:space-between;font-size:12px;color:#b9c9e6;margin:8px 0}.progress{height:7px;background:#ffffff20;border-radius:9px;overflow:hidden}.progress span{display:block;height:100%;width:0;background:var(--yellow);border-radius:9px;transition:width .2s}.controls{position:absolute;inset:0;pointer-events:none;display:flex;justify-content:space-between;align-items:flex-end;padding:0 max(25px,env(safe-area-inset-right)) max(30px,env(safe-area-inset-bottom)) max(25px,env(safe-area-inset-left))}.controls>*{pointer-events:auto}#stick{width:132px;height:132px;background:#12213e55;border:2px solid #ffffff63;border-radius:50%;display:grid;place-items:center;touch-action:none;position:relative;box-shadow:inset 0 0 0 6px #ffffff10}#knob{width:55px;height:55px;border-radius:50%;background:#ffffffb0;border:2px solid white;box-shadow:0 4px 10px #0002;pointer-events:none}#jump{width:96px;height:96px;border-radius:50%;background:#ffe455d9;color:#192238;touch-action:none;font-size:15px;box-shadow:0 6px 0 #d6a738aa;border:2px solid #fff1a4}.actions{display:flex;flex-direction:column;gap:10px;align-items:center}.actions button:not(#jump){padding:8px;background:#18243fa8;font-size:12px}.chatbox{position:absolute;right:14px;top:76px;width:min(240px,42vw);background:var(--pane);border:1px solid var(--line);border-radius:13px;padding:10px}#chat{max-height:90px;overflow:auto;font-size:12px;margin:6px 0;color:#dce8ff;overflow-wrap:anywhere}#roster{max-height:40px;overflow:auto;font-size:11px;color:#b4c9e9}.chatbox .row{margin:6px 0 0}.chatbox select{width:120px;padding:7px;font-size:12px}.chatbox button{padding:7px;font-size:12px}#toast{position:absolute;top:35%;left:50%;transform:translate(-50%,-50%);text-align:center;background:var(--pane);padding:12px 22px;border:1px solid var(--line);border-radius:12px;color:var(--yellow);font-weight:900;pointer-events:none;opacity:0;transition:opacity .2s;white-space:nowrap}#toast.on{opacity:1}.centerOverlay{position:absolute;inset:0;background:#101a395c;display:grid;place-items:center;padding:20px}.centerOverlay .panel{max-width:440px;text-align:center}.centerOverlay h2{font-size:32px;color:var(--yellow);margin-bottom:8px}.studio{position:absolute;right:12px;top:76px;width:min(320px,48vw);padding:12px;background:var(--pane);border:1px solid var(--line);border-radius:15px}.studio h2{font-size:18px}.studio .coords{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:8px 0}.coords label{font-size:10px;color:#b9c9e6}.coords input{display:block;width:100%;padding:7px}.studio button{font-size:12px;padding:8px}.studio .row{margin-top:7px}.studio p{font-size:11px;margin-top:7px}.studio select{width:100%;margin-top:8px;font-size:12px}#fatal{position:absolute;inset:0;background:#14213a;display:grid;place-items:center;text-align:center;padding:24px;z-index:99}#fatal p{max-width:470px}\n@media (max-width:600px){.top{gap:5px}.brand{font-size:15px;padding:7px 8px}.logo{width:27px;height:27px}.top button,.pill{font-size:11px;padding:9px 8px}.top .brand .logo{display:none}.overlay{padding:70px 10px 15px;align-items:center}.panel{padding:17px}h1{font-size:38px}.course{font-size:12px}.swatch{width:23px;height:23px}.playhud,.chatbox{top:65px}.chatbox{width:43vw}.chatbox select{width:80px}#stick{width:105px;height:105px}#knob{width:43px;height:43px}#jump{height:78px;width:78px}.controls{padding-bottom:22px}.studio{width:48vw;top:65px}.studio .row{flex-wrap:wrap}.studio button{padding:6px}.studio .coords{grid-template-columns:1fr 1fr}.studio p{font-size:10px}}\n@media (max-height:550px){.overlay{align-items:flex-start;padding-top:68px}.panel{padding:15px}h1{font-size:34px}h1+.muted{margin:6px 0 10px}.field{margin:5px 0}.smallLabel{margin:5px 0}.course{padding:6px}.course.active{padding:5px}.row{margin-top:7px}.controls{padding-bottom:15px}#stick{width:95px;height:95px}#jump{width:75px;height:75px}.studio{max-height:calc(100% - 80px);overflow:auto}}\n</style></head>\n<body>\n<canvas id=\"scene\" aria-label=\"3D obby world\"></canvas><div id=\"labels\"></div>\n<header class=\"top\"><div class=\"brand\"><div class=\"logo\">TB</div>ToBlox <em>3D</em></div><div class=\"pill\" id=\"status\">Offline</div><div class=\"push\"></div><button id=\"exitPC\">Exit PC</button><button id=\"full\" aria-label=\"Toggle fullscreen\">⛶ Fullscreen</button><button id=\"leave\" hidden>Menu</button></header>\n<main class=\"overlay\" id=\"menu\"><section class=\"panel\"><h1>Jump into<br><span>another dimension.</span></h1><p class=\"muted\">Four colorful 3D worlds. Choose an obby and make it to the finish.</p><div class=\"smallLabel\">Your avatar</div><div class=\"field\"><input id=\"name\" maxlength=\"18\" placeholder=\"Local nickname\" aria-label=\"Local nickname\" autocomplete=\"off\"><input id=\"color\" type=\"color\" value=\"#f8404f\" aria-label=\"Avatar color\"></div><div class=\"smallLabel\">Choose a world</div><div class=\"courses\" id=\"courses\"></div><div class=\"row\"><button class=\"primary\" id=\"join\">Play online</button><button id=\"solo\">Play solo</button></div><div class=\"row\"><button id=\"studioBtn\">ToBlox Studio</button><button id=\"sharedBtn\">Shared worlds</button></div><div id=\"sharedList\"></div><p class=\"hint\">Joystick / WASD / controller • Drag or right stick to turn • Space / A / Cross to jump</p></section></main>\n<section class=\"playhud\" id=\"hud\" hidden><div id=\"courseName\">Skyline</div><div class=\"stats\"><span id=\"stage\">Stage 1 / 10</span><span id=\"timer\">0:00</span></div><div class=\"progress\"><span id=\"bar\"></span></div></section>\n<section class=\"chatbox\" id=\"chatbox\" hidden><strong id=\"count\">1 player</strong><div id=\"roster\"></div><div id=\"chat\" aria-live=\"polite\"></div><div class=\"row\"><select id=\"phrase\" aria-label=\"Quick chat phrase\"><option>Hello!</option><option>Nice jump!</option><option>Good game!</option><option>Follow me!</option></select><button id=\"send\">Send</button></div></section>\n<div class=\"controls\" id=\"controls\" hidden><div id=\"stick\" aria-label=\"Move joystick\"><div id=\"knob\"></div></div><div class=\"actions\"><button id=\"resetCam\">Reset camera</button><div style=\"display:flex;gap:5px\"><button id=\"zoomIn\" aria-label=\"Zoom in\">＋</button><button id=\"zoomOut\" aria-label=\"Zoom out\">−</button></div><button id=\"respawn\">↻ Respawn</button><button id=\"jump\" aria-label=\"Jump\">JUMP ↑</button></div></div>\n<div id=\"toast\" role=\"status\"></div>\n<div id=\"win\" class=\"centerOverlay\" hidden><div class=\"panel\"><h2>OBBY COMPLETE!</h2><p class=\"muted\" id=\"result\"></p><div class=\"row\"><button class=\"primary\" id=\"again\">Play again</button><button id=\"winMenu\">Back to menu</button></div></div></div>\n<section id=\"studio\" class=\"studio\" hidden><h2>Studio · Local world</h2><p class=\"muted\">Create platforms in a real 3D space. X = left/right, Y = height, Z = depth. Negative Z goes forward.</p><div class=\"coords\"><label>X<input id=\"sx\" type=\"number\" min=\"-50\" max=\"50\" step=\".5\" value=\"0\"></label><label>Y<input id=\"sy\" type=\"number\" min=\"-10\" max=\"30\" step=\".5\" value=\"0\"></label><label>Z<input id=\"sz\" type=\"number\" min=\"-150\" max=\"20\" step=\".5\" value=\"-5\"></label><label>Width<input id=\"sw\" type=\"number\" min=\"1\" max=\"12\" step=\".5\" value=\"4\"></label><label>Depth<input id=\"sd\" type=\"number\" min=\"1\" max=\"12\" step=\".5\" value=\"4\"></label></div><div class=\"row\"><button id=\"addBlock\">+ Platform</button><button id=\"removeBlock\" class=\"red\">Remove last</button></div><div class=\"row\"><button id=\"saveStudio\">Save world</button><button id=\"publishStudio\">Share world</button><button class=\"primary\" id=\"testStudio\">Test obby</button></div><p id=\"studioStatus\" role=\"status\">Save locally or share with your city server.</p></section>\n<div id=\"fatal\" hidden><div><h2>3D graphics unavailable</h2><p>Try opening ToBlox in Safari or another browser with WebGL enabled.</p></div></div>\n<script>\n'use strict';\nconst $=id=>document.getElementById(id), canvas=$('scene');\nconst clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), mix=(a,b,t)=>a+(b-a)*t;\nconst V={sub:(a,b)=>a.map((x,i)=>x-b[i]),dot:(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm:a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)}};\nfunction mul(a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)r[c*4+row]+=a[k*4+row]*b[c*4+k];return r}\nfunction perspective(fov,aspect,n,f){const s=1/Math.tan(fov/2);return new Float32Array([s/aspect,0,0,0,0,s,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0])}\nfunction look(eye,target){const z=V.norm(V.sub(eye,target)),x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V.dot(x,eye),-V.dot(y,eye),-V.dot(z,eye),1])}\nfunction model(x,y,z,w,h,d,yaw=0){const c=Math.cos(yaw),s=Math.sin(yaw);return new Float32Array([c*w,0,-s*w,0,0,h,0,0,s*d,0,c*d,0,x,y,z,1])}\nfunction rgb(hex){return [parseInt(hex.slice(1,3),16)/255,parseInt(hex.slice(3,5),16)/255,parseInt(hex.slice(5,7),16)/255]}\nlet gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'high-performance'});if(!gl){$('fatal').hidden=false;throw new Error('WebGL unavailable')}\nfunction shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}\nconst prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,'attribute vec3 aPos;attribute vec3 aNormal;uniform mat4 uVP,uModel;varying vec3 vNormal;varying vec3 vWorld;void main(){vec4 p=uModel*vec4(aPos,1.);vWorld=p.xyz;vNormal=normalize(mat3(uModel)*aNormal);gl_Position=uVP*p;}'));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,'precision mediump float;uniform vec3 uColor,uEye,uFog;uniform float uAlpha;varying vec3 vNormal,vWorld;void main(){float light=.57+.43*max(dot(normalize(vNormal),normalize(vec3(-.4,.9,.5))),0.);float fog=smoothstep(24.,105.,length(vWorld-uEye));gl_FragColor=vec4(mix(uColor*light,uFog,fog),uAlpha);}'));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);\nconst loc={};['uVP','uModel','uColor','uEye','uFog','uAlpha'].forEach(k=>loc[k]=gl.getUniformLocation(prog,k));\nconst pts=[];function face(n,a,b,c,d){for(const p of [a,b,c,a,c,d])pts.push(...p,...n)}\nconst h=.5;face([0,0,1],[-h,-h,h],[h,-h,h],[h,h,h],[-h,h,h]);face([0,0,-1],[h,-h,-h],[-h,-h,-h],[-h,h,-h],[h,h,-h]);face([1,0,0],[h,-h,h],[h,-h,-h],[h,h,-h],[h,h,h]);face([-1,0,0],[-h,-h,-h],[-h,-h,h],[-h,h,h],[-h,h,-h]);face([0,1,0],[-h,h,h],[h,h,h],[h,h,-h],[-h,h,-h]);face([0,-1,0],[-h,-h,-h],[h,-h,-h],[h,-h,h],[-h,-h,h]);\nconst buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pts),gl.STATIC_DRAW);for(const [name,offset] of [['aPos',0],['aNormal',12]]){const a=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,24,offset)}\ngl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.clearColor(0,0,0,0);\nconst colors=new Map();function box(x,y,z,w,h,d,color,yaw=0){if(!colors.has(color))colors.set(color,rgb(color));gl.uniformMatrix4fv(loc.uModel,false,model(x,y,z,w,h,d,yaw));gl.uniform3fv(loc.uColor,colors.get(color));gl.uniform1f(loc.uAlpha,1);gl.drawArrays(gl.TRIANGLES,0,36)}\nconst defs=[\n{name:'Skyline',desc:'Easy · 12 stages',top:'#52e6b5',side:'#275d8b',sky:'#a6daff',bg:'linear-gradient(#3989df,#acdfff 66%,#f0fbff)',positions:[0,0,0,1.4,2.6,2.6,1.2,-.8,-2.2,-2.2,-1,0]},\n{name:'Sunset Steps',desc:'Medium · 15 stages',top:'#ffba58',side:'#894d9b',sky:'#fbc5b2',bg:'linear-gradient(#7c70c6,#ff9e79 65%,#ffdb9d)',positions:[0,0,1.5,3,2,0,-2,-3,-1.5,.3,2.4,3.6,1.8,0,0]},\n{name:'Neon Circuit',desc:'Hard · 18 stages',top:'#b0f34e',side:'#384a9c',sky:'#7b89c1',bg:'linear-gradient(#21245d,#606dba 65%,#a4b9e9)',positions:[0,0,1.5,3,1.7,-.5,-2.7,-4,-2,-.4,1.7,3.5,4,2,0,-2,-1,0]},\n{name:'Ice Islands',desc:'Expert · 20 stages',top:'#7df4ff',side:'#4c7ad1',sky:'#a6dfff',bg:'linear-gradient(#4466be,#b3e3ff 65%,#e5fcff)',positions:[0,0,-1.7,-3.4,-1.6,.5,2.5,4,2.7,.5,-1.7,-3.5,-4,-1.7,.6,2.8,4,2,0,0]}\n];\nfunction makeCourse(i){const d=defs[i],len=d.positions.length;return d.positions.map((x,j)=>({x,y:j===0?0:.35+(j%4)*.25+(i===3?.2:0),z:-j*(i>=2?4.8:4.5),w:j===0||j===len-1?6:(i===3?3:3.7),d:j===0||j===len-1?5.7:3.4,check:j%3===0,finish:j===len-1}))}\nlet selected=0,course=makeCourse(0),mode='menu',active=false,won=false,ws=null,netId=null,netPeers=new Map(),yaw=0,pitch=.47,zoom=8.8,view=0,eye=[0,0,0],camera=[0,4,9],vp,player={x:0,y:0,z:0,vy:0,dir:0,ground:true,stage:0,checkpoint:0,walk:0},lastTime=0,elapsed=0,keys={},joystick=[0,0],jumpReq=false,jumpHeld=false,lastSend=0;\nlet custom=[{x:0,y:0,z:0,w:6,d:6,check:true}];try{let v=JSON.parse(localStorage.getItem('tc.toblox.world')||'null');if(Array.isArray(v)&&v.length>0&&v.length<=100&&v.every(p=>['x','y','z','w','d'].every(k=>Number.isFinite(p[k]))&&p.w>=1&&p.d>=1))custom=v;$('name').value=localStorage.getItem('tc.toblox.name')||'';$('color').value=localStorage.getItem('tc.toblox.color')||'#f8404f'}catch{}\nconst saveName=()=>{try{localStorage.setItem('tc.toblox.name',nickname());localStorage.setItem('tc.toblox.color',$('color').value)}catch{}};\nfunction nickname(){return $('name').value.replace(/[^a-zA-Z0-9_]/g,'').slice(0,18)||'Player'}\nfunction notify(s){$('toast').textContent=s;$('toast').classList.add('on');clearTimeout(notify.t);notify.t=setTimeout(()=>$('toast').classList.remove('on'),1800)}\nfunction bestLabel(i){try{const n=Number(localStorage.getItem('tc.toblox.best.'+i));return n>0?' · Best '+Math.round(n)+'s':''}catch{return ''}}\ndefs.forEach((d,i)=>{const b=document.createElement('button');b.className='course'+(i===0?' active':'');b.innerHTML='<span class=\"swatch\" style=\"background:'+d.top+'\"></span><span>'+d.name+'<small>'+d.desc+bestLabel(i)+'</small></span>';b.onclick=()=>{document.querySelectorAll('.course').forEach(t=>t.classList.remove('active'));b.classList.add('active');selected=i;course=makeCourse(i);resetPlayer();setSky()};$('courses').append(b)});\nfunction setSky(){canvas.style.background=defs[selected].bg}\nfunction clearInput(){keys={};joystick=[0,0];$('knob').style.transform='';jumpReq=false;jumpHeld=false}\nfunction resetPlayer(idx=0){const p=course[idx]||course[0];player={x:p.x,y:p.y,z:p.z,vy:0,dir:0,ground:true,stage:idx,checkpoint:idx,walk:0};yaw=0;pitch=.47;zoom=8.8;camera=[p.x,p.y+4,p.z+9];}\nfunction resetRun(){won=false;elapsed=0;resetPlayer();clearInput();$('win').hidden=true;updateHud()}\nfunction disconnect(){const old=ws;ws=null;netId=null;netPeers.clear();if(old)old.close();$('chat').textContent='';$('roster').textContent=''}\nfunction back(){disconnect();mode='menu';active=false;won=false;clearInput();course=makeCourse(selected);resetPlayer();$('menu').hidden=false;$('leave').hidden=true;$('hud').hidden=true;$('chatbox').hidden=true;$('controls').hidden=true;$('win').hidden=true;$('studio').hidden=true;$('status').textContent='Offline';setSky()}\nfunction playing(next){disconnect();saveName();mode=next;active=true;course=next==='test'?custom.map((p,i)=>({...p,finish:i===custom.length-1})):makeCourse(selected);resetRun();$('menu').hidden=true;$('leave').hidden=false;$('hud').hidden=false;$('controls').hidden=false;$('studio').hidden=true;$('chatbox').hidden=next!=='online';$('status').textContent=next==='online'?'Connecting…':next==='test'?'Studio test':'Solo';setSky();if(next==='online')connect()}\nfunction send(m){if(ws&&ws.readyState===1)ws.send(JSON.stringify(m))}\nfunction connect(){const config=parent.tcToBloxSession();if(!config.room){notify('Use the hosted version to play online.');playing('solo');return}let socket;try{socket=new WebSocket((parent.location.protocol==='https:'?'wss:':'ws:')+'//'+parent.location.host+'/toblox')}catch{playing('solo');return}ws=socket;socket.onopen=()=>{if(ws!==socket)return;send({type:'join',...config,course:selected,color:$('color').value});$('status').textContent='Online'};socket.onmessage=e=>{if(ws!==socket)return;let m;try{m=JSON.parse(e.data)}catch{return}if(m.type==='id')netId=m.id;if(m.type==='state'&&Array.isArray(m.players)){const seen=new Set();for(const p of m.players){if(p.id===netId||!['x','y','z'].every(k=>Number.isFinite(p[k])))continue;seen.add(p.id);const old=netPeers.get(p.id);netPeers.set(p.id,{...p,px:old?.px??p.x,py:old?.py??p.y,pz:old?.pz??p.z})}for(const id of netPeers.keys())if(!seen.has(id))netPeers.delete(id);$('count').textContent=m.players.length+' player'+(m.players.length===1?'':'s');$('roster').textContent=m.players.map(p=>p.name).join(' • ')}if(m.type==='chat'){const d=document.createElement('div');d.textContent=m.name+': '+m.text;$('chat').append(d);while($('chat').children.length>15)$('chat').firstChild.remove();$('chat').scrollTop=$('chat').scrollHeight}};socket.onclose=()=>{if(ws!==socket)return;ws=null;netPeers.clear();mode='solo';$('status').textContent='Offline · solo';$('chatbox').hidden=true;notify('Disconnected. Continue in solo mode.')};socket.onerror=()=>{$('status').textContent='Connection unavailable'}}\n$('join').onclick=()=>playing('online');$('solo').onclick=()=>playing('solo');$('leave').onclick=back;$('winMenu').onclick=back;$('again').onclick=resetRun;$('send').onclick=()=>send({type:'chat',text:$('phrase').value});\n$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else notify('Already using the full browser viewport.')}catch{notify('Fullscreen unavailable in this browser.')}};\n$('resetCam').onclick=()=>{yaw=0;pitch=.47;zoom=8.8};$('zoomIn').onclick=()=>zoom=clamp(zoom-1.5,4,14);$('zoomOut').onclick=()=>zoom=clamp(zoom+1.5,4,14);function respawn(){const i=player.checkpoint;const p=course[i];player.x=p.x;player.y=p.y;player.z=p.z;player.vy=0;player.ground=true;clearInput();notify('Checkpoint!')}$('respawn').onclick=respawn;\nlet stickID=null;function stick(e){const r=$('stick').getBoundingClientRect(),max=r.width*.31;let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,l=Math.hypot(x,y);if(l>max){x=x/l*max;y=y/l*max}joystick=[x/max,y/max];$('knob').style.transform='translate('+x+'px,'+y+'px)'}\n$('stick').onpointerdown=e=>{e.preventDefault();stickID=e.pointerId;$('stick').setPointerCapture(e.pointerId);stick(e)};$('stick').onpointermove=e=>{if(e.pointerId===stickID)stick(e)};function releaseStick(e){if(e.pointerId!==stickID)return;stickID=null;joystick=[0,0];$('knob').style.transform=''}$('stick').onpointerup=$('stick').onpointercancel=$('stick').onlostpointercapture=releaseStick;\n$('jump').onpointerdown=e=>{e.preventDefault();$('jump').setPointerCapture(e.pointerId);jumpReq=true;jumpHeld=true};$('jump').onpointerup=$('jump').onpointercancel=$('jump').onlostpointercapture=()=>jumpHeld=false;\nconst keyMap={w:'up',ArrowUp:'up',s:'down',ArrowDown:'down',a:'left',ArrowLeft:'left',d:'right',ArrowRight:'right',' ':'jump'};window.addEventListener('keydown',e=>{if(e.code==='Escape'){e.preventDefault();mode==='menu'?parent.tcCloseToBlox():$('leave').click();return}if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(keyMap[e.key.length===1?e.key.toLowerCase():e.key]){e.preventDefault();keys[keyMap[e.key.length===1?e.key.toLowerCase():e.key]]=true;if(keyMap[e.key.length===1?e.key.toLowerCase():e.key]==='jump'&&!e.repeat)jumpReq=true}});window.addEventListener('keyup',e=>{if(keyMap[e.key.length===1?e.key.toLowerCase():e.key])keys[keyMap[e.key.length===1?e.key.toLowerCase():e.key]]=false});window.addEventListener('blur',clearInput);\nlet drag=null;canvas.onpointerdown=e=>{if(!active&&mode!=='studio')return;canvas.focus?.();drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)};canvas.onpointermove=e=>{if(drag?.id!==e.pointerId)return;yaw-=(e.clientX-drag.x)*.009;pitch=clamp(pitch+(e.clientY-drag.y)*.005,.12,1.14);drag.x=e.clientX;drag.y=e.clientY};canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom+e.deltaY*.014,4,14)},{passive:false});\n$('studioBtn').onclick=()=>{disconnect();mode='studio';active=false;course=custom;resetPlayer();$('menu').hidden=true;$('studio').hidden=false;$('leave').hidden=false;$('status').textContent='Studio';$('controls').hidden=false;$('jump').hidden=true;$('respawn').hidden=true;notify('Drag to look around')};function studioView(){course=custom;const p=custom[custom.length-1];player.x=p.x;player.y=p.y;player.z=p.z}\n$('addBlock').onclick=()=>{if(custom.length>=100){$('studioStatus').textContent='Maximum 100 platforms.';return}const read=(id,a,b,f)=>{const v=Number($(id).value);return Number.isFinite(v)?clamp(v,a,b):f};custom.push({x:read('sx',-50,50,0),y:read('sy',-10,30,0),z:read('sz',-150,20,-5),w:read('sw',1,12,4),d:read('sd',1,12,4),check:custom.length%3===0});studioView();$('sz').value=custom[custom.length-1].z-5;$('studioStatus').textContent=custom.length+' platforms.'};$('removeBlock').onclick=()=>{if(custom.length>1)custom.pop();studioView();$('studioStatus').textContent=custom.length+' platforms.'};$('saveStudio').onclick=()=>{try{localStorage.setItem('tc.toblox.world',JSON.stringify(custom));$('studioStatus').textContent='World saved on this device.'}catch{$('studioStatus').textContent='Could not save in this browser.'}};$('testStudio').onclick=()=>{if(custom.length<2){$('studioStatus').textContent='Add at least one more platform.';return}playing('test')};\nfunction updateHud(){const max=course.length;$('courseName').textContent=mode==='test'?'Your studio world':defs[selected].name;$('stage').textContent='Stage '+Math.min(player.stage+1,max)+' / '+max;$('bar').style.width=Math.round((player.stage+1)/max*100)+'%';const s=Math.floor(elapsed);$('timer').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}\nfunction sim(dt){if(mode==='studio'){const u=joystick[0]+pad[0]+(keys.right?1:0)-(keys.left?1:0),v=joystick[1]+pad[1]+(keys.down?1:0)-(keys.up?1:0);player.x+=dt*7*(u*Math.cos(yaw)+v*Math.sin(yaw));player.z+=dt*7*(-u*Math.sin(yaw)+v*Math.cos(yaw));return}if(!active||won)return;elapsed+=dt;let u=joystick[0]+pad[0]+(keys.right?1:0)-(keys.left?1:0),v=joystick[1]+pad[1]+(keys.down?1:0)-(keys.up?1:0);const length=Math.hypot(u,v);if(length>1){u/=length;v/=length}const dx=u*Math.cos(yaw)+v*Math.sin(yaw),dz=-u*Math.sin(yaw)+v*Math.cos(yaw);if(length>.05){player.dir=Math.atan2(dx,dz);player.walk+=dt*13}\nplayer.x+=dx*6.8*dt;player.z+=dz*6.8*dt;if((jumpReq||jumpHeld||keys.jump)&&player.ground){player.vy=8.8;player.ground=false}jumpReq=false;const old=player.y;player.vy-=21*dt;player.y+=player.vy*dt;player.ground=false;let landed=-1,highest=-Infinity;\nfor(let i=0;i<course.length;i++){const p=course[i];if(Math.abs(player.x-p.x)<p.w/2+.24&&Math.abs(player.z-p.z)<p.d/2+.24&&player.vy<=0&&old>=p.y-.035&&player.y<=p.y&&p.y>highest){landed=i;highest=p.y}}\nif(landed>=0){const p=course[landed];player.y=p.y;player.vy=0;player.ground=true;if(landed>player.stage){player.stage=landed;if(p.check){player.checkpoint=landed;notify('Checkpoint '+(landed+1))}}if(p.finish){won=true;if(mode!=='test'){try{const key='tc.toblox.best.'+selected;const old=Number(localStorage.getItem(key));if(!old||elapsed<old)localStorage.setItem(key,String(elapsed))}catch{}}$('result').textContent=defs[selected].name+' • '+$('timer').textContent;$('win').hidden=false}}\nif(player.y<-15||Math.abs(player.x)>160||Math.abs(player.z)>240)respawn();updateHud()}\nfunction avatar(x,y,z,col,dir,walk,remote=false){const c=Math.cos(dir),s=Math.sin(dir),transform=(lx,ly,lz)=>[x+c*lx+s*lz,y+ly,z-s*lx+c*lz];const part=(lx,ly,lz,w,h,d,color)=>{const p=transform(lx,ly,lz);box(...p,w,h,d,color,dir)};const step=Math.sin(walk)*.11;part(0,1.02,0,.64,.72,.42,col);part(0,1.63,0,.55,.54,.55,'#ffdc9b');part(-.40,1.01,step,.19,.61,.25,col);part(.40,1.01,-step,.19,.61,.25,col);part(-.17,.34,-step,.26,.65,.32,'#29364f');part(.17,.34,step,.26,.65,.32,'#29364f');part(-.12,1.66,.28,.15,.095,.025,'#121a28');part(.12,1.66,.28,.15,.095,.025,'#121a28');part(0,1.55,.282,.13,.035,.025,'#a55a42')}\nfunction world(t){const d=defs[selected];for(let i=0;i<course.length;i++){const p=course[i];box(p.x,p.y-.54,p.z,p.w,.72,p.d,d.side);box(p.x,p.y-.09,p.z,p.w,.18,p.d,p.finish?'#ffdc55':p.check?'#fff0a5':d.top);if(p.check||p.finish){box(p.x-p.w/2+.26,p.y+.70,p.z-p.d/2+.26,.15,1.4,.15,'#ffffff');box(p.x-p.w/2+.61,p.y+1.25,p.z-p.d/2+.26,.7,.45,.11,p.finish?'#f7414f':'#f6ca4e')}if(i===course.length-1){box(p.x-p.w/2+.4,p.y+1.3,p.z-p.d/2+.35,.25,2.6,.25,'#fff1a4');box(p.x+p.w/2-.4,p.y+1.3,p.z-p.d/2+.35,.25,2.6,.25,'#fff1a4');box(p.x,p.y+2.6,p.z-p.d/2+.35,p.w-.5,.3,.35,'#f7414f')}else if(!p.check){box(p.x,p.y+.026,p.z-p.d/2+.17,p.w*.78,.05,.12,'#ffffff')}}\nfor(let i=0;i<14;i++){let zz=-i*9+6;let xx=(i%2===0?-1:1)*(14+(i%3)*4);box(xx,-3.5-i%3,zz,5.2,.6,2.1,'#e6f7ff');box(xx+1,-3.05-i%3,zz,3.8,.5,2.8,'#f7fcff');box(xx*.9,-10,zz+1,5,2,6,d.side)}\nconst foot=course.find(p=>Math.abs(player.x-p.x)<p.w/2&&Math.abs(player.z-p.z)<p.d/2&&player.y>=p.y);if(foot)box(player.x,foot.y+.018,player.z,.77,.025,.55,'#64788b');\navatar(player.x,player.y,player.z,$('color').value,player.dir,player.walk);\nfor(const p of netPeers.values()){p.px=mix(p.px,p.x,.22);p.py=mix(p.py,p.y,.22);p.pz=mix(p.pz,p.z,.22);avatar(p.px,p.py,p.pz,/^#[a-f0-9]{6}$/i.test(p.color)?p.color:'#38aaff',p.dir||0,t*.008,true)}}\nfunction project(x,y,z){const m=vp,w=m[3]*x+m[7]*y+m[11]*z+m[15];if(w<=0)return null;return [((m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5+.5)*canvas.clientWidth,(.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5)*canvas.clientHeight]}\nfunction tags(){const root=$('labels');root.replaceChildren();if(mode==='menu')return;for(const p of netPeers.values()){const xy=project(p.px,p.py+2,p.pz);if(!xy||xy[0]<0||xy[0]>canvas.clientWidth||xy[1]<0||xy[1]>canvas.clientHeight)continue;const d=document.createElement('div');d.className='nametag';d.textContent=p.name;d.style.left=xy[0]+'px';d.style.top=xy[1]+'px';root.append(d)}}\nlet acc=0;\nfunction frame(t){const dt=Math.min(.05,(t-lastTime)/1000||.016);lastTime=t;gamepad(dt);acc+=dt;while(acc>=1/120){sim(1/120);acc-=1/120}const target=[player.x,player.y+1.0,player.z];let angle=yaw;if(mode==='menu')angle=Math.sin(t*.00035)*.35;const want=[target[0]+Math.sin(angle)*Math.cos(pitch)*zoom,target[1]+Math.sin(pitch)*zoom,target[2]+Math.cos(angle)*Math.cos(pitch)*zoom];const smoothing=1-Math.exp(-dt*12);camera=camera.map((v,i)=>mix(v,want[i],smoothing));eye=camera;const scale=Math.min(devicePixelRatio||1,1.65),w=Math.round(canvas.clientWidth*scale),h=Math.round(canvas.clientHeight*scale);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}vp=mul(perspective(Math.PI/3,w/h,.12,150),look(eye,target));gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(loc.uVP,false,vp);gl.uniform3fv(loc.uEye,eye);gl.uniform3fv(loc.uFog,rgb(defs[selected].sky));world(t);tags();if(mode==='online'&&t-lastSend>50){lastSend=t;send({type:'move',x:player.x,y:player.y,z:player.z,dir:player.dir})}requestAnimationFrame(frame)}\n$('leave').onclick=()=>{$('jump').hidden=false;$('respawn').hidden=false;back()};$('winMenu').onclick=()=>$('leave').click();$('testStudio').onclick=()=>{if(custom.length<2){$('studioStatus').textContent='Add at least one more platform.';return}$('jump').hidden=false;$('respawn').hidden=false;playing('test')};\nlet pad=[0,0],padButtons=[];\nfunction gamepad(dt){\n let g;try{g=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}\n if(!g){pad=[0,0];padButtons=[];return}\n const axis=i=>Math.abs(g.axes[i]||0)>.16?g.axes[i]:0;\n const pressed=i=>!!g.buttons[i]?.pressed,edge=i=>pressed(i)&&!padButtons[i];\n if(mode==='menu'){if(edge(14)||edge(15)){selected=(selected+(edge(15)?1:3))%4;document.querySelectorAll('.course')[selected].click()}if(edge(0))playing(parent.tcToBloxSession().room?'online':'solo');if(edge(2))playing('solo');if(edge(3))$('studioBtn').click()}\n if(active||mode==='studio'){pad=[axis(0),axis(1)];yaw-=axis(2)*dt*2.8;pitch=clamp(pitch+axis(3)*dt*1.6,.12,1.14);if(edge(0))jumpReq=true;if(edge(3))respawn()}else pad=[0,0]\n if(edge(1)||edge(9)){mode==='menu'?parent.tcCloseToBlox():$('leave').click()}\n padButtons=g.buttons.map(b=>b.pressed)\n}\n$('exitPC').onclick=()=>{disconnect();parent.tcCloseToBlox()};\nasync function studioApi(action,blocks){\n const cfg=parent.tcToBloxSession();if(!cfg.room)throw Error('Join TwentyCity online first.')\n const res=await fetch(parent.location.origin+'/studio',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...cfg,action,blocks})});\n if(!res.ok)throw Error('Could not share or load worlds.');return res.json()\n}\n$('publishStudio').onclick=async()=>{try{await studioApi('publish',custom);$('studioStatus').textContent='Shared with your TwentyCity server.'}catch(e){$('studioStatus').textContent=e.message}};\n$('sharedBtn').onclick=async()=>{\n const root=$('sharedList');root.textContent='Loading…';\n try{const data=await studioApi('list');root.replaceChildren();\n if(!data.worlds.length)root.textContent='No shared worlds yet.';\n for(const w of data.worlds){const b=document.createElement('button');b.textContent='House '+(w.slot+1)+' · '+w.blocks.length+' platforms';b.onclick=()=>{const original=custom;custom=w.blocks;playing('test');custom=original};root.append(b)}\n }catch(e){root.textContent=e.message}\n};\n\nresetPlayer();setSky();requestAnimationFrame(frame);\n</script></body></html>\n";

// TwentyCity expansion — original city controls, economy and stamina remain intact.
let tbFrame=null, phoneOpen=false,padMove={x:0,y:0},padPace=0,padOld=[],driving=false,liftReturn=null,carPose=null;
let cityClock=9*60,weather='Clear',weatherChoice='Auto',weatherBucket=-1,extraClock=0,extraPrev=performance.now();
window.tcToBloxSession=()=>({room:roomKey,token:identity});
window.tcCloseToBlox=()=>{if(mode==='toblox'){panel('');playing=true;canvas.focus()}};
function closeToBlox(){if(tbFrame){tbFrame.remove();tbFrame=null}}
function openToBlox(){
 if(mode!=='library')return;
 panel('toblox');if(document.pointerLockElement)document.exitPointerLock?.();
 tbFrame=document.createElement('iframe');
 tbFrame.title='ToBlox 3D';tbFrame.allow='fullscreen; gamepad';tbFrame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2000;background:#17253e';
 tbFrame.srcdoc=TOBLOX_HTML;document.body.append(tbFrame);tbFrame.focus();
}
function showInvite(invite){if(invite&&invite.time>inviteTime){inviteTime=invite.time;toast('Player '+invite.from+' invites you to ToBlox · Use your home PC')}}
function showBell(bell){if(bell&&bell.time>doorbellTime){doorbellTime=bell.time;tcAudio.play('bell');toast('Doorbell · Player '+bell.from+' is visiting')}}
function updateLock(){if(motionSocket?.readyState===1&&fastLink)motionSocket.send(JSON.stringify({type:'home',locked:homePrefs.locked}));else if(roomKey)sendRoom(roomKey,'sync').catch(()=>{})}
function interact(){
 if(playing&&!seated&&!driving&&tcUseHotel())return;
 if(seated)return leaveSeat();
 if(driving)return exitCar();
 if(destination().near)return work();
 if(nearPC())return media();
 if(windowIndex()>=0)return toggleCurtain();
 if(canSit())return sit();
 if(nearDoor())return useDoor();
 if(nearCar())return enterCar();
 return work();
}
document.addEventListener('mousemove',e=>{
 if(document.pointerLockElement===canvas&&playing&&!seated&&!phoneOpen&&!mode){
  p.yaw+=e.movementX*sensitivity;p.pitch=Math.max(-1.35,Math.min(1.35,p.pitch-e.movementY*sensitivity))
 }
});
canvas.addEventListener('pointermove',e=>{if(document.pointerLockElement===canvas)look=null},{capture:true});
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement!==canvas)look=null});
function pollControls(dt){
 if(mode==='toblox'){padMove={x:0,y:0};padPace=0;return}
 let g;try{g=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}
 if(!g){padMove={x:0,y:0};padPace=0;padOld=[];return}
 const axis=i=>Math.abs(g.axes[i]||0)>.16?g.axes[i]:0,pressed=i=>!!g.buttons[i]?.pressed,edge=i=>pressed(i)&&!padOld[i];
 if(mainMenu){if(edge(0))$('enterCity').click();if(edge(2))$('solo').click()}
 else if(phoneOpen){if(edge(1)||edge(9))closePhone()}
 else if(mode){if(edge(1)||edge(9))back();if(edge(0)&&mode==='library')$('toBlox').click()}
 else if(playing){
  padMove={x:axis(0),y:axis(1)};if(Math.hypot(padMove.x,padMove.y)>.1)auto=false;
  padPace=pressed(10)?2:pressed(7)?1:0;
  if(!seated){p.yaw+=axis(2)*dt*2.8;p.pitch=Math.max(-1.35,Math.min(1.35,p.pitch-axis(3)*dt*1.8))}
  if(edge(0)&&!driving)jump();if(edge(2))interact();
  if(edge(1))seated?leaveSeat():driving?exitCar():openPhone();
  if(edge(9))$('pause').click();
 }else if(edge(9)&&!$('overlay').hidden)$('play').click();
 if(!playing){padMove={x:0,y:0};padPace=0}
 padOld=g.buttons.map(b=>b.pressed);
}
// A personally owned low-speed neighborhood vehicle. Collision uses the existing city geometry.
function parkedCar(){const h=homeLot();return carPose||{x:h.x+7.1,z:h.z+1.1,yaw:0}}
function nearCar(){const c=parkedCar();return homePrefs.car&&!driving&&Math.hypot(p.x+ox-c.x,p.z+oz-c.z)<3.3}
function enterCar(){if(!nearCar())return toast('Walk up to your parked car');const c=parkedCar();p.x=c.x-ox;p.z=c.z-oz;p.y=0;p.yaw=c.yaw;driving=true;auto=false;clearPace();toast('Car · W/S or left stick · E to leave')}
function exitCar(){if(!driving)return;carPose={x:p.x+ox,z:p.z+oz,yaw:p.yaw};driving=false;let dx=Math.cos(p.yaw)*1.25,dz=Math.sin(p.yaw)*1.25;if(!hit(p.x+dx,p.y,p.z+dz)){p.x+=dx;p.z+=dz}p.y=floor(p.x,p.z,2);toast('Car parked')}
function driveTick(dt){
 const turn=(joy.x+padMove.x+(keys.KeyD?1:0)-(keys.KeyA?1:0)),dir=-joy.y-padMove.y+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);
 if(Math.abs(dir)>.05)p.yaw+=Math.max(-1,Math.min(1,turn))*dt*1.3* Math.sign(dir);
 const speed=Math.max(-1,Math.min(1,dir))*7,dx=Math.sin(p.yaw)*speed*dt,dz=-Math.cos(p.yaw)*speed*dt;
 if(![[-.8,-.8],[-.8,.8],[.8,-.8],[.8,.8],[0,0]].some(([a,b])=>hit(p.x+dx+a,p.y,p.z+dz+b))){p.x+=dx;p.z+=dz}
 p.y=floor(p.x,p.z,p.y+.25);p.vy=0;p.ground=true;vitals(dt,false);updateCityBlocks();
}
function drawPersonalCar(){
 if(!homePrefs.car||driving)return;
 const c=parkedCar(),x=c.x-ox,z=c.z-oz;
 if(Math.hypot(x-p.x,z-p.z)>45)return;
 car(x,z,Math.abs(Math.cos(c.yaw))>Math.abs(Math.sin(c.yaw)),Math.cos(c.yaw)>0?-1:1,2)
}
function tryLift(){
 if(tcHotelHere()){if(!tcUseHotel())toast('Walk inside the hotel elevator first');return}
 if(liftReturn){p={...liftReturn};liftReturn=null;updateCityBlocks();toast('Ground floor');return}
 let b=mapBuildings.find(b=>b.w===11.5&&b.d===11.5&&!b.shop&&!b.hotel&&p.x>b.x-4&&p.x<b.x+b.w+4&&p.z>b.z-4&&p.z<b.z+b.d+4);
 if(!b)return toast('Walk beside a city tower first');
 let top=solid.filter(s=>s.x===b.x&&s.z===b.z).sort((a,b)=>b.h-a.h)[0];
 if(!top)return toast('Elevator unavailable');
 liftReturn={...p};p.x=b.x+.8;p.z=b.z+.8;p.y=top.y+top.h+.04;p.vy=0;p.ground=true;toast('Roof terrace')
}
const extraStyle=document.createElement('style');extraStyle.textContent=`
#tcPhoneButton,#tcInteract{position:fixed;z-index:12;border:1px solid #ffffff55;background:#14233ce8;color:white;border-radius:14px;padding:10px 14px;font-weight:800;pointer-events:auto;touch-action:manipulation}
#tcPhoneButton{right:max(14px,env(safe-area-inset-right));top:48%;transform:translateY(-50%)}#tcInteract{left:50%;bottom:27%;transform:translateX(-50%)}
#tcPhone{position:fixed;inset:0;z-index:80;background:#040b19c7;display:grid;place-items:center;padding:15px;touch-action:pan-y}
#tcPhone[hidden],#tcPhoneButton[hidden],#tcInteract[hidden]{display:none!important}
#tcPhone section{width:min(470px,96vw);max-height:90vh;overflow:auto;touch-action:pan-y;background:linear-gradient(145deg,#243959,#10192d);border:1px solid #526580;border-radius:23px;padding:20px;box-shadow:0 18px 60px #0008}
#tcPhone h2{font-size:22px;margin:0}#tcPhone p{font-size:14px;color:#c8d9f1;margin:8px 0}#tcPhone button{background:#314868;border:1px solid #ffffff2d;border-radius:12px;padding:11px;color:white;font-weight:750;touch-action:manipulation;text-align:left}#tcPhone button:disabled{opacity:.45}#tcPhone strong{font-size:14px}#tcPhone .tcRows{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}#tcPhone select{width:100%;background:#314868;color:white;padding:10px;border-radius:10px;border:1px solid #61758b}
#tcWeather{position:fixed;inset:0;pointer-events:none;z-index:1;width:100%;height:100%;opacity:.65}
#tcNight{position:fixed;inset:0;pointer-events:none;z-index:1;background:#10295e;mix-blend-mode:multiply;opacity:0}
`;document.head.append(extraStyle);
const phoneBtn=document.createElement('button');phoneBtn.id='tcPhoneButton';phoneBtn.textContent='📱 Phone';phoneBtn.hidden=true;document.body.append(phoneBtn);
const interactBtn=document.createElement('button');interactBtn.id='tcInteract';interactBtn.hidden=true;document.body.append(interactBtn);
const phone=document.createElement('div');phone.id='tcPhone';phone.hidden=true;phone.innerHTML='<section><div style="display:flex;justify-content:space-between;align-items:center"><h2>TwentyPhone</h2><button id="tcClosePhone">Close</button></div><p id="tcPhoneInfo"></p><strong>Home & upgrades</strong><div class="tcRows" id="tcUpgrades"></div><p><strong>Real estate</strong></p><div class="tcRows" id="tcApartments"></div><p><strong>Jobs</strong></p><div class="tcRows" id="tcCareers"></div><p><strong>World</strong></p><div class="tcRows" id="tcWorldActions"></div><p id="tcPhoneStatus" role="status"></p></section>';document.body.append(phone);
const weatherCanvas=document.createElement('canvas');weatherCanvas.id='tcWeather';document.body.append(weatherCanvas);
const nightShade=document.createElement('div');nightShade.id='tcNight';document.body.append(nightShade);
const weatherCtx=weatherCanvas.getContext('2d');
const upgrades=[['wall','Wall finish',[0,15,30,50]],['furniture','Furniture',[0,25,45,80]],['pc','Gaming PC',[0,40,90,150]],['net','PC connection',[0,25,50,100]]];
function buttonTo(root,label,fn,disabled=false){const b=document.createElement('button');b.textContent=label;b.onclick=fn;b.disabled=disabled;root.append(b);return b}
function phoneMessage(msg){$('tcPhoneStatus').textContent=msg}
function openPhone(){
 if(!playing||mainMenu||seated||crash||mode||driving)return;
 phoneOpen=true;phone.hidden=false;playing=false;keys={};auto=false;joy={x:0,y:0};clearPace();if(document.pointerLockElement)document.exitPointerLock?.();renderPhone();
}
function closePhone(){if(!phoneOpen)return;phoneOpen=false;phone.hidden=true;playing=true;keys={}}
function renderPhone(){
 const h=homeLot();$('tcPhoneInfo').textContent=homeName()+' · '+Math.round(Math.hypot(p.x+ox-h.x,p.z+oz-h.z))+' m from home · '+TC_MARK+cash.toLocaleString('en-US')+' · '+clockString()+' · '+weather;
 const up=$('tcUpgrades'),world=$('tcWorldActions');up.replaceChildren();world.replaceChildren();
 const rent=$('tcApartments'),careerList=$('tcCareers');rent.replaceChildren();careerList.replaceChildren();
 apartments.forEach((a,i)=>{
  let owned=ownedApts.includes(i);
  buttonTo(rent,a.name+' · '+(activeApt===i?'Current home':owned?'Move in (owned)':TC_MARK+'10,000'),()=>{
   if(activeApt===i)return;
   if(!owned){if(cash<aptPrice)return;if(!confirm('Move into '+a.name+' for 10,000 TwentyCoins?'))return;cash-=aptPrice;ownedApts.push(i);}
   activeApt=i;saveLife();closePhone();goHome();toast('Welcome to '+a.name);
  },activeApt===i||(!owned&&cash<aptPrice));
 });
 buttonTo(rent,'Return to original house',()=>{activeApt=-1;saveLife();closePhone();goHome();toast('Welcome home')},activeApt<0);
 careers.forEach((c,i)=>buttonTo(careerList,c.name+' · '+TC_MARK+c.pay.toLocaleString('en-US')+'/shift'+(i===selectedJob?' ✓':''),()=>{
  if(i===selectedJob)return;if(shift&&!confirm('Cancel the current shift and switch jobs?'))return;
  selectedJob=i;shift=0;wasNear=false;city();jobHud();closePhone();toast('Follow the job marker: '+c.name);
 },i===selectedJob));

 for(const [key,title,prices] of upgrades){let n=homePrefs[key];buttonTo(up,title+' '+(n+1)+'/4'+(n<3?' · '+TC_MARK+prices[n+1]:' · MAX'),()=>{
  if(n>=3||cash<prices[n+1])return;cash-=prices[n+1];homePrefs[key]++;saveLife();saveHome();city();renderPhone();phoneMessage(title+' upgraded.')
 },n>=3||cash<prices[n+1])}
 buttonTo(up,homePrefs.car?'Car owned':'Buy city car · '+TC_MARK+'75',()=>{if(cash<75||homePrefs.car)return;cash-=75;homePrefs.car=true;saveLife();saveHome();renderPhone();phoneMessage('Car parked outside your house.')},homePrefs.car||cash<75);
 buttonTo(up,homePrefs.locked?'🔒 Private house':'🔓 Visitors allowed',()=>{homePrefs.locked=!homePrefs.locked;saveHome();updateLock();renderPhone();phoneMessage('House permissions updated.')});
 buttonTo(world,'Map · Home route',()=>{closePhone();toast('Follow the yellow home marker on your map')});
 for(const h of tcHotels)buttonTo(world,'Map · '+h.name,()=>{tcHotelPin=h;closePhone();toast('Follow the pink H marker to '+h.name)});
 const door=nearDoor();
 buttonTo(world,'Ring doorbell',async()=>{if(!door||door.slot<0||door.slot===homeSlot||!roomKey)return phoneMessage('Stand near another occupied house.');try{const r=await sendRoom(roomKey,'knock',{knock:door.slot});phoneMessage(r.ok?'Doorbell rang.':'No one home or please wait.')}catch{phoneMessage('Connection unavailable.')}},!door||door.slot<0||door.slot===homeSlot||!roomKey);
 buttonTo(world,'Invite players to ToBlox',async()=>{if(!roomKey)return;try{const r=await sendRoom(roomKey,'invite');phoneMessage(r.ok?'Invitation sent to this server.':'Wait before inviting again.')}catch{phoneMessage('Connection unavailable.')}},!roomKey);
 buttonTo(world,'Elevator · roof / street',()=>{closePhone();tryLift()});
 buttonTo(world,'Arcade / cinema',()=>{closePhone();if(nearPC())media();else if(canSit())sit();else toast('Use the PC or TV inside your home')});
 const select=document.createElement('select');select.setAttribute('aria-label','Weather');for(const v of ['Auto','Clear','Rain','Snow','Fog']){const o=document.createElement('option');o.value=o.textContent=v;select.append(o)}select.value=weatherChoice;select.onchange=()=>{weatherChoice=select.value;weatherBucket=-1;weather=select.value==='Auto'?'Clear':select.value;renderPhone()};world.append(select);
 buttonTo(world,'Controller & keyboard',()=>phoneMessage('WASD / left stick: move. Mouse / right stick: look. Space / A: jump. Shift / RT: run. Ctrl+Shift or F / L3: sprint. E / X or Square: interact. B or Circle: phone/exit. Esc / Menu: pause.'));
}
$('tcClosePhone').onclick=closePhone;phoneBtn.onclick=openPhone;interactBtn.onclick=interact;
window.addEventListener('keydown',e=>{if(e.code==='KeyP'&&!e.repeat){if(phoneOpen)closePhone();else openPhone()}else if(e.code==='Escape'&&phoneOpen){closePhone();e.preventDefault()}});
function clockString(){let n=Math.floor(cityClock)%1440;return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function extraFrame(now,dt){
 const active=playing&&!mainMenu&&!crash&&!mode&&!phoneOpen&&!seated;
 phoneBtn.hidden=!active||driving;
 const hotelAction=active&&!driving?tcHotelAction():'';const near=active&&(driving||nearCar()||hotelAction);interactBtn.hidden=!near;interactBtn.textContent=hotelAction|| (driving?'Exit car':'Drive car');
 if(active||mainMenu)cityClock=(cityClock+dt*2.5)%1440;
 const bucket=Math.floor(cityClock/120);
 if(bucket!==weatherBucket){weatherBucket=bucket;weather=weatherChoice==='Auto'?['Clear','Clear','Fog','Clear','Rain','Clear','Clear','Snow','Clear','Rain','Clear','Clear'][bucket]:weatherChoice}
 let sun=Math.max(0,Math.sin((cityClock/60-6)*Math.PI/12));nightShade.style.opacity=String((1-sun)*.66);nightShade.hidden=!!mode||phoneOpen;
 weatherCanvas.hidden=!!mode||phoneOpen||weather==='Clear';
 if(!weatherCanvas.hidden&&weatherCtx){
  let w=Math.min(960,innerWidth),h=Math.round(w*innerHeight/innerWidth);
  if(weatherCanvas.width!==w||weatherCanvas.height!==h){weatherCanvas.width=w;weatherCanvas.height=h}
  const c=weatherCtx;c.clearRect(0,0,w,h);
  if(weather==='Fog'){c.fillStyle='rgba(222,232,240,.45)';c.fillRect(0,0,w,h)}
  else for(let i=0;i<80;i++){
   let x=(i*97.37+now*(weather==='Rain'?.045:.011))%w,y=(i*151.1+now*(weather==='Rain'?.7:.06))%h;
   if(weather==='Rain'){c.strokeStyle='#d1eaff88';c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+19);c.stroke()}else{c.fillStyle='#ffffffbc';c.beginPath();c.arc(x,y,1+i%3,0,Math.PI*2);c.fill()}
  }
 }
 if(now-extraClock>1000){extraClock=now;if(!mainMenu){$('wallet').textContent=TC_MARK+cash.toLocaleString('en-US')+(saved?'':' · session only')};}
}

const tcStyle=document.createElement('style');tcStyle.textContent=`
#tcAvatarPanel,#tcLiftPanel{position:fixed;inset:0;z-index:1200;display:grid;place-items:center;background:#070e20dc;padding:16px;touch-action:pan-y}
#tcAvatarPanel[hidden],#tcLiftPanel[hidden]{display:none!important}
.tcUpdateCard{width:min(500px,94vw);max-height:88vh;overflow:auto;background:#18283f;border:1px solid #64738a;border-radius:23px;padding:22px;color:white;touch-action:pan-y;box-shadow:0 20px 65px #0007}
.tcUpdateCard h2{margin:0 0 12px;font-size:24px}.tcUpdateCard p{color:#c7d6e8;font-size:14px}
.tcUpdateCard button{border:1px solid #61748d;border-radius:12px;padding:10px 14px;color:white;background:#304761;touch-action:manipulation;font-weight:750}
.tcAvatarPreview{width:100%;height:220px;object-fit:contain;background:radial-gradient(ellipse at 50% 50%,#48647d,#101d30);border-radius:15px}
.tcAvatarFields{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.tcAvatarFields label{display:grid;gap:5px;font-size:13px;color:#d9e3f1}
.tcAvatarFields input,.tcAvatarFields select{width:100%;min-height:40px;border:1px solid #60728a;border-radius:9px;background:#263b56;color:white;padding:6px;touch-action:manipulation}
.tcLiftFloors{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:14px 0}
`;document.head.append(tcStyle);
const tcDefaults={skin:0xc58558,hair:0x36241f,shirt:0xf33d4e,pants:0x334965,style:'Short',third:false};
let tcAvatar={...tcDefaults};
try{const a=JSON.parse(localStorage.getItem('tc.avatar')||'{}');for(const k of ['skin','hair','shirt','pants'])if(Number.isInteger(a[k])&&a[k]>=0&&a[k]<=0xffffff)tcAvatar[k]=a[k];if(['Short','Long','Curly','Bald','Spiky'].includes(a.style))tcAvatar.style=a.style;tcAvatar.third=!!a.third}catch{}
function tcPublicAvatar(){const {skin,hair,shirt,pants,style}=tcAvatar;return {skin,hair,shirt,pants,style}}
function tcSaveAvatar(){try{localStorage.setItem('tc.avatar',JSON.stringify(tcAvatar))}catch{}}
function tcSyncAvatar(){if(roomKey){if(fastLink&&motionSocket?.readyState===1)motionSocket.send(JSON.stringify({type:'avatar',avatar:tcPublicAvatar()}));else sendRoom(roomKey,'sync').catch(()=>{})}}
function tcAvatarWorldView(){return tcAvatar.third&&playing&&!mainMenu&&!crash&&!seated&&!driving&&!mode&&!phoneOpen}
function tcThirdCamera(){
 if(!tcAvatarWorldView())return p;
 let d=3.1;for(;d>.8;d-=.25){let x=p.x-Math.sin(p.yaw)*d,z=p.z+Math.cos(p.yaw)*d;if(!hit(x,p.y+.5,z)&&!hit((x+p.x)/2,p.y+.5,(z+p.z)/2))return {...p,x,z,y:p.y+.55,pitch:Math.min(p.pitch,-.13)}}
 return p;
}
function tcDrawAvatar(){
 if(!tcAvatarWorldView())return;
 let a=Math.sin(p.yaw),b=-Math.cos(p.yaw),axis=Math.abs(b)>Math.abs(a);
 walker(p.x,p.z,axis,Math.sign(axis?b:a),pace>.05?bob:0,0,p.y,tcAvatar)
}
const tcAvatarPanel=document.createElement('div');tcAvatarPanel.id='tcAvatarPanel';tcAvatarPanel.hidden=true;
tcAvatarPanel.innerHTML=`<section class="tcUpdateCard"><h2>Edit Avatar</h2><canvas class="tcAvatarPreview" id="tcAvatarPreview" width="420" height="260" aria-label="Your avatar preview"></canvas><div class="tcAvatarFields" id="tcAvatarFields"></div><label style="display:flex;align-items:center;gap:8px;margin-bottom:14px"><input type="checkbox" id="tcThirdView"> Show avatar in third-person view</label><div style="display:flex;gap:8px"><button id="tcAvatarDone" style="background:#e8b64d;color:#171b21;flex:1">Save &amp; Back</button><button id="tcAvatarReset">Reset avatar</button></div></section>`;
document.body.append(tcAvatarPanel);
const tcEditAvatar=document.createElement('button');tcEditAvatar.textContent='Edit Avatar';tcEditAvatar.id='tcEditAvatar';$('choices').append(tcEditAvatar);
const tcColorHex=n=>'#'+n.toString(16).padStart(6,'0');
const tcAvatarInputs={};
for(const [k,title] of [['skin','Skin color'],['hair','Hair color'],['shirt','Shirt color'],['pants','Pants color']]){
 const l=document.createElement('label');l.textContent=title;const i=document.createElement('input');i.type='color';i.setAttribute('aria-label',title);i.value=tcColorHex(tcAvatar[k]);i.oninput=()=>{tcAvatar[k]=parseInt(i.value.slice(1),16);tcSaveAvatar();tcPaintAvatar()};l.append(i);$('tcAvatarFields').append(l);tcAvatarInputs[k]=i;
}
const tcHairLabel=document.createElement('label');tcHairLabel.textContent='Hair style';
const tcHairSelect=document.createElement('select');for(const s of ['Short','Long','Curly','Bald','Spiky']){const o=document.createElement('option');o.textContent=s;tcHairSelect.append(o)}tcHairSelect.value=tcAvatar.style;tcHairSelect.onchange=()=>{tcAvatar.style=tcHairSelect.value;tcSaveAvatar();tcPaintAvatar()};tcHairLabel.append(tcHairSelect);$('tcAvatarFields').append(tcHairLabel);
$('tcThirdView').checked=tcAvatar.third;$('tcThirdView').onchange=()=>{tcAvatar.third=$('tcThirdView').checked;tcSaveAvatar()};
function tcPaintAvatar(){
 const c=$('tcAvatarPreview').getContext('2d'),a=tcAvatar;c.clearRect(0,0,420,260);
 c.fillStyle='#0005';c.beginPath();c.ellipse(211,237,67,12,0,0,Math.PI*2);c.fill();
 function shade(color,f){let r=(color>>16&255)*f,g=(color>>8&255)*f,b=(color&255)*f;return 'rgb('+[r,g,b].map(x=>Math.floor(Math.min(255,x))).join(',')+')'}
 function poly(points,color){c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
 function cube(x,y,w,h,d,color){
  const dx=d*.58,dy=d*.3;c.fillStyle=shade(color,.95);c.fillRect(x,y,w,h);
  poly([[x+w,y],[x+w+dx,y-dy],[x+w+dx,y+h-dy],[x+w,y+h]],shade(color,.66));
  poly([[x,y],[x+dx,y-dy],[x+w+dx,y-dy],[x+w,y]],shade(color,1.16));
 }
 cube(181,168,22,60,15,a.pants);cube(210,168,22,60,15,a.pants);
 cube(177,222,30,12,17,0x222831);cube(207,222,30,12,17,0x222831);
 cube(160,109,18,46,14,a.shirt);cube(160,154,18,30,14,a.skin);
 cube(179,101,58,74,25,a.shirt);cube(238,109,18,46,14,a.shirt);cube(238,154,18,30,14,a.skin);
 cube(201,91,16,14,12,a.skin);cube(184,35,49,59,27,a.skin);
 if(a.style!=='Bald'){
  cube(181,28,55,19,28,a.hair);
  if(a.style==='Long'){cube(180,41,10,65,24,a.hair);cube(233,40,10,64,21,a.hair)}
  if(a.style==='Curly')for(let i=0;i<5;i++)cube(181+i*11,23+(i%2)*3,13,15,18,a.hair);
  if(a.style==='Spiky')for(let i=0;i<4;i++)poly([[182+i*14,29],[188+i*14,12+(i%2)*5],[195+i*14,29]],tcColorHex(a.hair));
 }
 c.fillStyle='#27272d';c.fillRect(194,62,5,5);c.fillRect(218,62,5,5);c.fillStyle='#70433b';c.fillRect(204,80,11,2)
}
tcEditAvatar.onclick=()=>{tcAvatarPanel.hidden=false;tcPaintAvatar()};
function tcCloseAvatar(){tcSaveAvatar();tcSyncAvatar();tcAvatarPanel.hidden=true}
$('tcAvatarDone').onclick=tcCloseAvatar;
$('tcAvatarReset').onclick=()=>{tcAvatar={...tcDefaults};for(const k of Object.keys(tcAvatarInputs))tcAvatarInputs[k].value=tcColorHex(tcAvatar[k]);tcHairSelect.value=tcAvatar.style;$('tcThirdView').checked=tcAvatar.third;tcSaveAvatar();tcPaintAvatar()};
const tcLiftPanel=document.createElement('div');tcLiftPanel.id='tcLiftPanel';tcLiftPanel.hidden=true;tcLiftPanel.innerHTML='<section class="tcUpdateCard"><h2>Grand Hotel elevator</h2><p>Select your floor.</p><div class="tcLiftFloors"></div><button id="tcLiftBack">Back</button></section>';document.body.append(tcLiftPanel);

function tcCloseLift(){tcLiftPanel.hidden=true;playing=true}
$('tcLiftBack').onclick=tcCloseLift;
window.addEventListener('keydown',e=>{if(e.code!=='Escape')return;if(!tcAvatarPanel.hidden){e.stopImmediatePropagation();tcCloseAvatar()}else if(!tcLiftPanel.hidden){e.stopImmediatePropagation();tcCloseLift()}},true);

// TwentyCity: generated sound effects, without downloading extra sound files.
const tcAudio=(()=>{
 let ctx,master,world,noise,wind,engines=[],last=null,step=0,balance=cash,nextBird=0,nextHorn=0,lastTraffic=0,lastTV=-1;
 let volume=.65,muted=false;
 try{let v=JSON.parse(localStorage.getItem('tc.audio')||'{}');if(Number.isFinite(v.volume))volume=Math.max(0,Math.min(1,v.volume));muted=!!v.muted}catch{}
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function save(){try{localStorage.setItem('tc.audio',JSON.stringify({volume,muted}))}catch{}}
 function refresh(){
  if(master)master.gain.setTargetAtTime(muted?0:volume,ctx.currentTime,.05);
  film.muted=muted;try{film.volume=volume}catch{}
  if(muteBtn){muteBtn.textContent=muted?'🔇 Sound off':'🔊 Sound on';muteBtn.setAttribute('aria-pressed',String(muted))}
  if(volumeInput)volumeInput.value=String(Math.round(volume*100));
 }
 function unlock(){
  try{
   if(!ctx){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    ctx=new C();master=ctx.createGain();world=ctx.createGain();world.gain.value=0;
    const compressor=ctx.createDynamicsCompressor();master.connect(compressor);compressor.connect(ctx.destination);world.connect(master);
    noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);let data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    let n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=noise;n.loop=true;f.type='lowpass';f.frequency.value=420;g.gain.value=0;n.connect(f);f.connect(g);g.connect(world);n.start();wind={g,f};
    for(let j=0;j<3;j++){
     let o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain(),pan=ctx.createStereoPanner?ctx.createStereoPanner():ctx.createGain();
     o.type='sawtooth';o.frequency.value=50;f.type='lowpass';f.frequency.value=240;g.gain.value=0;o.connect(f);f.connect(g);g.connect(pan);pan.connect(world);o.start();engines.push({o,g,pan});
    }
    refresh();
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch{}
 }
 function spatial(x,z){
  const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);
  return {pan:clamp((dx*Math.cos(p.yaw)+dz*Math.sin(p.yaw))/Math.max(2,d),-1,1),gain:1/(1+(d/10)**2)}
 }
 function hitSound({freq=200,end=freq,dur=.12,amp=.12,type='sine',filter=800,pan=0,delay=0,noiseSound=false}={}){
  if(!ctx||ctx.state!=='running'||muted||document.hidden)return;
  const t=ctx.currentTime+delay,g=ctx.createGain(),s=noiseSound?ctx.createBufferSource():ctx.createOscillator(),f=ctx.createBiquadFilter();
  if(noiseSound){s.buffer=noise;f.type='lowpass';f.frequency.value=filter}
  else{s.type=type;s.frequency.setValueAtTime(freq,t);s.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+dur);f.type='lowpass';f.frequency.value=filter}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f);f.connect(g);let pn;if(ctx.createStereoPanner){pn=ctx.createStereoPanner();pn.pan.value=pan;g.connect(pn);pn.connect(master)}else g.connect(master);
  s.onended=()=>{s.disconnect();f.disconnect();g.disconnect();pn?.disconnect()};s.start(t);s.stop(t+dur+.02);
 }
 function play(kind,x,z){
  const sp=Number.isFinite(x)&&Number.isFinite(z)?spatial(x,z):{gain:1,pan:0};
  const s=(opts)=>hitSound({...opts,amp:(opts.amp||.1)*sp.gain,pan:sp.pan});
  if(kind==='step'){s({noiseSound:true,dur:.15,filter:roomName()?480:850,amp:.12});s({freq:93,end:43,dur:.11,amp:.07})}
  if(kind==='door'){s({noiseSound:true,dur:.20,filter:1100,amp:.11});s({freq:130,end:50,dur:.18,amp:.13,delay:.10})}
  if(kind==='curtain')s({noiseSound:true,dur:.45,filter:1300,amp:.08});
  if(kind==='cash'||kind==='buy'){[520,780,1040].forEach((freq,i)=>s({freq,end:freq*.98,dur:.14,amp:.065,delay:i*.07}));if(kind==='buy')s({noiseSound:true,dur:.08,filter:1700,amp:.07})}
  if(kind==='click')s({noiseSound:true,dur:.045,filter:2400,amp:.055});
  if(kind==='bell'||kind==='lift'){[660,880].forEach((freq,i)=>s({freq,dur:.30,amp:.07,delay:i*.18}))}
  if(kind==='horn'){s({freq:330,end:320,type:'triangle',dur:.26,amp:.085});s({freq:440,end:430,type:'triangle',dur:.26,amp:.04})}
  if(kind==='bird'){[1900,2400,1650].forEach((freq,i)=>s({freq,end:freq*.72,dur:.11,amp:.026,delay:i*.12,filter:3500}))}
  if(kind==='tv')s({freq:480,end:600,dur:.09,amp:.025});
 }
 function update(now,dt){
  const active=playing&&!mainMenu&&!crash&&!mode&&!phoneOpen&&!document.hidden, outdoor=active&&!roomName()&&!seated;
  if(cash!==balance){play(cash>balance?'cash':'buy');balance=cash}
  const pos={x:p.x+ox,z:p.z+oz,ground:p.ground};
  if(last&&active&&!seated&&!driving&&p.ground&&last.ground){let d=Math.hypot(pos.x-last.x,pos.z-last.z);if(d<2&&d>.001){step+=d;if(step>=.76){step%=.76;play('step')}}else if(d>=2)step=0}else step=0;
  last=pos;
  if(!ctx)return;
  const t=ctx.currentTime;world.gain.setTargetAtTime(active?1:0,t,.09);
  if(now-lastTraffic>90){
   lastTraffic=now;const near=[];
   if(active){cars(trafficTime,(x,z,axis)=>{let d=Math.hypot(x-p.x,z-p.z);if(d<32)near.push({x,z,d,speed:(progress(axis,trafficTime+.05)-progress(axis,trafficTime))/.05})});near.sort((a,b)=>a.d-b.d)}
   if(driving&&active)near.unshift({x:p.x,z:p.z,d:0,speed:Math.abs(joy.y+padMove.y)+(keys.KeyW||keys.KeyS?1:0)});
   engines.forEach((e,i)=>{let c=near[i],sp=c?spatial(c.x,c.z):{gain:0,pan:0};e.g.gain.setTargetAtTime(c?(.016+.018*Math.min(1,c.speed/5))*sp.gain*(outdoor||driving?1:.23):0,t,.12);e.o.frequency.setTargetAtTime(c?46+Math.min(32,c.speed*3):46,t,.15);if(e.pan.pan)e.pan.pan.setTargetAtTime(sp.pan,t,.12)});
   wind.g.gain.setTargetAtTime(outdoor?(weather==='Rain'?.12:.035):active?.008:0,t,.3);wind.f.frequency.setTargetAtTime(weather==='Rain'?2500:350,t,.3);
   if(outdoor&&now>=nextBird){nextBird=now+7000+Math.random()*10000;if(weather!=='Rain')play('bird',p.x+8,p.z-9)}
   if(outdoor&&now>=nextHorn){nextHorn=now+12000+Math.random()*16000;if(near[0]&&near[0].d<19)play('horn',near[0].x,near[0].z)}
  }
  let tvScene=Math.floor(showTime/12);if(active&&seated&&!tvPaused&&tvScene!==lastTV){lastTV=tvScene;play('tv')}
 }
 let muteBtn,volumeInput;
 const settingsWrap=document.createElement('div');settingsWrap.style.cssText='display:grid;gap:8px;margin:12px 0;touch-action:pan-y';
 const label=document.createElement('label');label.textContent='Sound volume';label.style.display='grid';label.style.gap='6px';
 volumeInput=document.createElement('input');volumeInput.type='range';volumeInput.min=0;volumeInput.max=100;volumeInput.setAttribute('aria-label','Sound volume');volumeInput.style.width='100%';label.append(volumeInput);
 muteBtn=document.createElement('button');muteBtn.type='button';muteBtn.onclick=()=>{unlock();muted=!muted;refresh();save()};
 volumeInput.oninput=()=>{unlock();volume=Number(volumeInput.value)/100;refresh();save()};settingsWrap.append(label,muteBtn);$('settingsPanel').append(settingsWrap);
 refresh();
 ['pointerdown','touchend','keydown','click'].forEach(event=>document.addEventListener(event,unlock,{passive:true,capture:true}));
 document.addEventListener('visibilitychange',()=>{if(ctx&&document.hidden){world.gain.setTargetAtTime(0,ctx.currentTime,.02);ctx.suspend().catch(()=>{})}});
 document.addEventListener('click',e=>{if(mode&&e.target.closest?.('button'))play('click')});
 return {play,update,unlock};
})();


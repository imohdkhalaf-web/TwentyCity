'use strict';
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
const doors=[],doorStates=new Map()
function addDoor(x,z,home){
 const id=(x+ox)+','+(z+oz),state=doorStates.get(id)||{angle:1,goal:1}
 doors.push({x,z,home,id,state})
}
function nearDoor(){return doors.find(d=>Math.hypot(d.x-p.x,d.z-p.z)<3.25&&p.y<2.4)}
function touchesDoor(d,x,z,a){
 let u=d.x+.98-x,v=d.z+.065-z,c=Math.cos(a*Math.PI/2),s=Math.sin(a*Math.PI/2)
 return Math.hypot(u*s-v*c,Math.max(0,-u*c-v*s,u*c+v*s-1.96))<.345
}
function useDoor(){
 let d=nearDoor();if(!playing||!d)return
 auto=false
 let st=d.state,goal=1-st.goal
 for(let i=0;i<=40;i++)if(touchesDoor(d,p.x,p.z,st.angle+(goal-st.angle)*i/40)){toast('Step back from the door');return}
 st.goal=goal;doorStates.set(d.id,st)
}
function moveDoors(dt){
 for(let d of doors){
 let st=d.state,delta=st.goal-st.angle
 if(!delta)continue
 let a=st.angle+Math.sign(delta)*Math.min(Math.abs(delta),dt*1.85)
 if(touchesDoor(d,p.x,p.z,a)){st.goal=1-st.goal;auto=false;continue}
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
 let x=p.x+ox-13,z=p.z+oz-9
 return !seated&&playing&&z>.2&&z<2.62&&Math.abs(x)>1.25&&Math.abs(x)<4.8?(x<0?0:1):-1
}
function nearPC(){
 let x=p.x+ox,z=p.z+oz
 return playing&&!seated&&x>8.2&&x<11.45&&z>15.25&&z<20.8
}
function toggleCurtain(){
 const i=windowIndex();if(i<0)return
 auto=false;closed[i]=!closed[i]
 try{localStorage.setItem('tc.curtain'+i,closed[i]?'1':'0')}catch{}
}
function fabric(){
 if(Math.hypot(p.x+ox-13,p.z+oz-9)>44)return
 for(let i=0;i<2;i++)for(let side of [-1,1]){
 let width=.42+1.235*drape[i]
 for(let k=0;k<12;k++){
 let dx=side*(1.65-width*(k+.5)/12)
 box(10+6*i+dx-width/24-ox,.66,9.426+.035*Math.cos(k*2.2)-oz,width/12+.001,1.96,.065,[0x286561,0x408680,0x33766f][k%3])
 }}
}

function house(X,Z,k,detail){
 const home=X+ox===13&&Z+oz===9,wall=[0xffecd1,0xe7d3c3,0xdbe4df,0xf7deb2][k],wood=0x925734,dark=0x35302b,roof=[0xa3452c,0x445363,0x7a4935,0x64564d][k];
 const B=(x,y,z,w,h,d,c,block=false)=>box(X+x,y,Z+z,w,h,d,c,block);
 mapBuildings.push({x:X-5,z:Z,w:10,d:9,home});
 B(-5,.14,0,10,.06,9,0xc28a58);
 B(-5,.2,.2,.2,3,8.6,wall,true);B(4.8,.2,.2,.2,3,8.6,wall,true);B(home?-1.41:-5,.2,8.8,home?6.41:10,3,.2,wall,true);
 B(-5.35,3.2,-.5,10.7,.16,10,0xf6e8d4,true);
 for(let i=0;i<2;i++){
 let A=[X-5.45,3.36,Z+(i?9.6:-.6)],D=[X+5.45,A[1],A[2]],M=[X-5.45,5.24,Z+4.5],R=[X+5.45,5.24,Z+4.5];
 quad(A,D,R,M,[0,.94,i?.35:-.35],rgb(roof));
 let g=i?5:-5;
 tri([X+g,3.36,Z-.6],[X+g,3.36,Z+9.6],[X+g,5.24,Z+4.5],[i?1:-1,0,0],rgb(wall));
 }
 B(-5.5,5.21,4.39,11,.12,.22,roof);B(3,3.44,5.5,.69,2,.66,0x97533e);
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
 if(!detail)return;
 B(-1.15,2.5,-.07,2.3,.13,.37,wood);
 for(let a of [-1.12,.99])B(a,.2,-.07,.13,2.3,.37,wood);
 addDoor(X,Z,home);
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
 if(!home){ B(-2.65,.23,8.07,.75,.57,.62,wood,true)
 B(-2.35,.8,8.32,.1,.33,.1,dark);B(-2.53,1.13,8.14,.46,.32,.46,0xffbd58)
 B(-4.3,1.54,8.72,1.46,1,.07,trim);B(-4.23,1.61,8.7,1.32,.86,.02,0x84b5bf)
 B(-4.23,1.61,8.68,1.32,.32,.02,0x3d7772);B(-3.35,2.09,8.67,.25,.25,.03,0xffcf70)
 }
 if(home){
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
 B(-4.79,2.85,11.71,3.22,.045,.035,0x61e8ff)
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
 const x=p.x+ox-13,z=p.z+oz-9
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
 p={x:9.24-ox,y:-.065,z:12.56-oz,yaw:Math.PI/2,pitch:Math.atan2(.425,8.36),vy:0,ground:false}
 document.body.classList.add('watching');tvPaused=false;$('tvPause').textContent='Pause'
}
function lens(){return seated?Math.min(6.05,4.27*innerWidth/innerHeight):1.28}

function roomName(){if(p.x+ox>8.2&&p.x+ox<11.45&&p.z+oz>=17.8&&p.z+oz<20.76)return 'Home · Bedroom';if(inside())return 'Grocery store';
 for(const b of mapBuildings){
 if(b.w!==10||b.d!==9)continue;
 const x=p.x-b.x-5,z=p.z-b.z;
 if(Math.abs(x)<4.9&&z>.1&&z<8.85)return (b.home?'Home · ':'')+(z<5.85?'Living room':x<-1.48?'Bedroom':x>1.48?'Bathroom':'Kitchen')
 }
 return ''
}
const moneyKey='twentycity.wallet.v1'
let cash=0,shift=0,saved=true,wasNear=false
try{let value=Number(localStorage.getItem(moneyKey));if(Number.isSafeInteger(value)&&value>=0)cash=value}catch{saved=false}
let stamina=100,hunger=15,tired=false,bag=[0,0,0],saveClock=0
const products=[['🍎','Apple',3,20],['🥪','Sandwich',7,50],['🍱','Lunch box',12,85]]
const lifeKey='twentycity.life.1'
try{
 const data=JSON.parse(localStorage.getItem(lifeKey))
 if(data){
 if(Number.isSafeInteger(data.cash)&&data.cash>=0)cash=data.cash
 if(data.bag?.length===3&&data.bag.every(n=>Number.isSafeInteger(n)&&n>=0))bag=data.bag
 if(Number.isFinite(data.hunger))hunger=Math.max(0,Math.min(100,data.hunger))

 }
}catch{}
function saveLife(){
 try{localStorage.setItem(lifeKey,JSON.stringify({cash,bag,hunger}));localStorage.setItem(moneyKey,String(cash));saved=true}catch{saved=false}
}
function buyFood(i){
 if(!inside()||!products[i]||cash<products[i][2])return false
 cash-=products[i][2];bag[i]++;saveLife();return true
}
function eatFood(i){
 if(!bag[i]||hunger<.01)return false
 hunger=Math.max(0,hunger-products[i][3]);bag[i]--;saveLife();return true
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

const jobs=[
 [13,-9.6,'Start shift · $30','Grocery job'],
 [11.9,-12.4,'Stock apples','Apples'],
 [14.1,-15.2,'Stock milk','Milk'],
 [13,-18.1,'Stock cereal','Cereal']
]
function inside(){return p.x+ox>8.15&&p.x+ox<19.35&&p.z+oz<-8&&p.z+oz>-19.3}
function destination(){
 let [x,z,label,name]=jobs[shift],dx=x-p.x-ox,dz=z-p.z-oz,d=Math.hypot(dx,dz);
 return {dx,dz,d,label,name,near:inside()&&d<(shift?1.65:1.8)}
}
function work(){
 if(!playing||!destination().near)return
 auto=false;shift++;
 if(shift===jobs.length){
 cash+=30;shift=0;
 saveLife()
 toast('Shift complete · +$30')
 }else toast(shift===1?'Clocked in · Stock 3 shelves':jobs[shift-1][3]+' stocked ✓')
 wasNear=false;city();jobHud()
}
function jobHud(){
 let {dx,dz,d,label,name,near}=destination()
 if(near&&!wasNear)auto=false;
 wasNear=near
 $('wallet').textContent='$'+cash.toLocaleString('en-US')+(saved?'':' · session only')
 $('task').textContent=(shift?(shift-1)+'/3 · ':'')+name+' · '+Math.ceil(d)+' m'
 $('needle').style.transform='rotate('+(Math.atan2(dx,-dz)-p.yaw)+'rad)'
 $('work').hidden=!near;$('work').textContent=label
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
 shelf(-.04,1.91,-.04,.65,.17,2.24,shift===i?0xffcd36:green)
 for(let row=0;row<3;row++){
 let y=.27+.53*row
 shelf(-.08,y,0,.73,.065,2.16,0xe5b572)
 for(let k=0;k<7;k++){
 if(row===1&&shift>0&&shift<=i)continue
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
 if(crash||p.y>1.45)return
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
function walker(x,z,axis,dir,walk,id,feet){
 let step=Math.sin(walk)*.22,base=grid(x)>5&&grid(z)>5?.14:0
 if(feet!==undefined)base=feet
 let skin=[0xc58558,0x854f39,0xf4bd92][id%3],shirt=paints[id%6]
 function part(a,b,y,l,w,h,c){let L=axis?w:l,W=axis?l:w;box(x+(axis?b:a*dir)-L/2,base+y,z+(axis?a*dir:b)-W/2,L,h,W,c)}
 part(0,0,.68,.24,.37,.14,0x283545)
 part(0,0,.78,.29,.45,.63,shirt)
 part(0,0,1.41,.18,.18,.11,skin)
 part(0,0,1.49,.275,.27,.29,skin)
 part(-.03,0,1.74,.29,.3,.105,0x36241f)
 part(-.13,0,1.57,.082,.29,.2,0x36241f)
 for(let s of [-1,1]){
 part(step*s*.42,s*.102,.28,.165,.16,.48,0x283545)
 part(step*s,s*.102,.09,.16,.16,.31,0x344257)
 part(step*s+.04,s*.102,0,.27,.17,.11,0x252227)
 part(-step*s*.35,s*.277,1.02,.145,.116,.35,shirt)
 part(-step*s*.8,s*.277,.73,.125,.112,.32,skin)
 }
}
function traffic(){
 moving=true;verts=[];drawDoors();fabric();drawPeers()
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
let park=rnd()<.16&&!(ox+x===0&&oz+z===-40);
let residential=(ox+x===0&&oz+z===0)||((Math.abs(ox+x)+Math.abs(oz+z))>40&&rnd()<.21);
if(residential){for(let k=0;k<4;k++)house(x+13+(k%2)*14,z+9+(k>>1)*13,k,near)}
else if(park)box(x+8,.14,z+8,24,.09,24,0x638045)
else for(let k=0;k<4;k++){
let X=x+8+(k%2)*12.5,Z=z+8+(k>>1)*12.5,H=3.2*(2+Math.floor(rnd()*12)),w=11.5;
if(ox+X===8&&oz+Z===-19.5){market();continue}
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
function reset(){leaveSeat();ox=oz=0;city();auto=false;p={x:13,y:.2,z:13.7,yaw:0,pitch:-.115,vy:0,ground:true};bob=0;}
let bob=0,pace=0,auto=false;
function grid(x){return Math.abs(x-Math.round(x/40)*40)}
function updateCityBlocks(){let a=Math.abs(p.x)>24?Math.sign(p.x)*40:0,b=Math.abs(p.z)>24?Math.sign(p.z)*40:0;if(a||b){ox+=a;oz+=b;p.x-=a;p.z-=b;city()}}

let toastTimer;function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),1400)}
function jump(){if(playing&&!seated&&p.ground){p.vy=7.25;p.ground=false}}
function hit(x,y,z){if(y<2.48&&doors.some(d=>Math.abs(x-d.x)<2&&Math.abs(z-d.z)<3&&touchesDoor(d,x,z,d.state.angle)))return true;if(Math.abs(x+ox)>10000||Math.abs(z+oz)>10000)return true;return solid.some(b=>x+.27>b.x&&x-.27<b.x+b.w&&z+.27>b.z&&z-.27<b.z+b.d&&y+1.65>b.y+.01&&y<b.y+b.h-.035)}
function floor(x,z,y){let f=Math.min(grid(x),grid(z))>5?.14:0;for(const b of solid)if(x+.23>b.x&&x-.23<b.x+b.w&&z+.23>b.z&&z-.23<b.z+b.d&&b.y+b.h<=y+.06)f=Math.max(f,b.y+b.h);return f}
function tick(dt){if(seated){vitals(dt,false);return}moveDoors(dt);let px=p.x,pz=p.z;let mx=joy.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),mz=(auto&&!joy.y?1:-joy.y)+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}const sprint=!tired&&(run||keys.KeyF||keys.ShiftLeft||keys.ShiftRight),speed=sprint?(run===2||keys.KeyF?5.4:3.2):1.3, dx=(Math.cos(p.yaw)*mx+Math.sin(p.yaw)*mz)*speed*dt,dz=(Math.sin(p.yaw)*mx-Math.cos(p.yaw)*mz)*speed*dt;
if(!hit(p.x+dx,p.y,p.z))p.x+=dx;if(!hit(p.x,p.y,p.z+dz))p.z+=dz;
let old=p.y;p.vy-=18*dt;p.y+=p.vy*dt;const ground=floor(p.x,p.z,old);if(p.vy<=0&&p.y<=ground){p.y=ground;p.vy=0;p.ground=true}else p.ground=false;
if(p.vy>0&&hit(p.x,p.y,p.z)){p.y=old;p.vy=0}
vitals(dt,sprint&&Math.hypot(p.x-px,p.z-pz)>.00001);pace+=(Math.hypot(p.x-px,p.z-pz)>0.00001?1-pace:-pace)*Math.min(1,dt*12);if(pace<.001)pace=0;bob+=Math.hypot(p.x-px,p.z-pz)*4.25;updateCityBlocks();
}
function resize(){const d=gl?Math.min(devicePixelRatio||1,1.5):Math.min(1,800/innerWidth),w=Math.floor(innerWidth*d),h=Math.floor(innerHeight*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;if(gl)gl.viewport(0,0,w,h)}}
const map=$('map'),ctx=map.getContext('2d');function drawMap(){const S=180,scale=3.15;ctx.clearRect(0,0,S,S);ctx.fillStyle='#14243b';ctx.fillRect(0,0,S,S);ctx.save();ctx.translate(90,90);ctx.scale(scale,scale);ctx.translate(-p.x,-p.z);ctx.fillStyle='#34495b';for(let i=-40;i<=40;i+=40){ctx.fillRect(i-5,-80,10,160);ctx.fillRect(-80,i-5,160,10)}ctx.fillStyle='#8599aa';for(const b of mapBuildings){ctx.fillStyle=b.shop?"#128456":b.home?"#ffce55":"#8599aa";ctx.fillRect(b.x,b.z,b.w,b.d)}const [tx,tz]=jobs[shift];ctx.beginPath();ctx.arc(tx-ox,tz-oz,1.35,0,Math.PI*2);ctx.fillStyle='#afff83';ctx.fill();ctx.restore();
 const hx=13-ox-p.x,hz=9-oz-p.z,hs=Math.min(scale,70/Math.max(.1,Math.hypot(hx,hz)));
 ctx.save();ctx.translate(90+hx*hs,90+hz*hs);ctx.fillStyle='#ffdc51';ctx.strokeStyle='#14243b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,2);ctx.lineTo(-12,-12);ctx.arc(0,-17,13,Math.PI*.88,Math.PI*2.12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#172537';ctx.beginPath();ctx.moveTo(-9,-17);ctx.lineTo(0,-25);ctx.lineTo(9,-17);ctx.fill();ctx.fillRect(-6,-17,12,7);ctx.restore();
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
 $('bagBtn').textContent=inside()?'Shop · $'+cash:'Bag · '+bag.reduce((a,b)=>a+b,0)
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
 $('balance').textContent='$'+cash+' available  ·  Hunger '+Math.floor(hunger)+'%'
 $('goods').replaceChildren()
 products.forEach(([icon,name,price,amount],i)=>{
 const row=document.createElement('div');row.className='food'
 row.innerHTML='<div>'+icon+' '+name+' × '+bag[i]+'<small>−'+amount+'% hunger</small></div>'
 function add(label,disabled,fn){
 let button=document.createElement('button');button.textContent=label;button.disabled=disabled;button.onclick=fn;row.append(button)
 }
 if(shop)add('Buy $'+price,cash<price,()=>{if(buyFood(i))displayBag(name+' added to your bag.')})
 add('Eat',!bag[i]||hunger<.01,()=>{if(eatFood(i))displayBag('Ate '+name.toLowerCase()+'.')})
 $('goods').append(row)
 })
 $('receipt').textContent=msg||(shop?'Stock shelves to earn $30 per shift.':'Buy food at the green market across from home.')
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
 if(pausedCity){[trafficTime,footTime]=pausedCity;pausedCity=null}mainMenu=false;playing=true;started=true;keys={};$('mainMenu').hidden=true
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
 if(mode==='player')return panel('cinema');if(mode==='mini')return panel('collection');if(mode!=='library'&&!(mode==='cinema'&&seated))return panel('library')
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
$('toBlox').onclick=()=>{panel('arcade');gameState='ready';travel=air=lane=displayLane=0;$('launch').textContent='Start'}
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

let prev=performance.now();function frame(now){const dt=Math.min((now-prev)/1000,.12);prev=now;if(mainMenu){trafficTime+=dt;footTime+=dt}else if(crash)updateCrash(dt);else if(playing){for(let i=0;i<12&&!crash;i++){tick(dt/12);advanceTraffic(dt/12)}}const player=p;if(mainMenu)p=cityView(now);traffic();if(crash)p=crashView();playerShade();resize();if(gl){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const cy=Math.cos(p.yaw),sy=Math.sin(p.yaw),cp=Math.cos(p.pitch),sp=Math.sin(p.pitch);
gl.uniform3f(uni.eye,p.x,p.y+1.58+(headMotion&&p.ground?.016*Math.sin(bob):0),p.z);gl.uniform3f(uni.right,cy,0,sy);gl.uniform3f(uni.up,-sy*sp,cp,cy*sp);gl.uniform3f(uni.forward,sy*cp,sp,-cy*cp);gl.uniform1f(uni.lensScale,lens());gl.uniform1f(uni.aspect,canvas.width/canvas.height);gl.uniform1f(uni.feet,p.y);draw(staticMesh);draw(vehicleMesh)}else software();p=player;furniture(dt);if(mainMenu){requestAnimationFrame(frame);return}showTV(dt);drawMap();jobHud();lifeHud();const door=windowIndex()>=0?null:nearDoor();$('door').hidden=!door;if(door)$('door').textContent=door.state.goal?'Close door':'Open door';$('walk').textContent=auto?'STOP':'WALK';$('walk').classList.toggle('active',auto);$('pos').textContent=roomName()||Math.round(ox+p.x)+' m E  /  '+Math.round(-oz-p.z)+' m N';const a=((Math.round(p.yaw*180/Math.PI)%360)+360)%360;$('compass').textContent=['N','NE','E','SE','S','SW','W','NW'][Math.round(a/45)%8]+' · '+String(a).padStart(3,'0')+'°';requestAnimationFrame(frame)}
function showOverlay(overline,title,desc,button){$('overline').textContent=overline;$('title').textContent=title;$('description').textContent=desc;$('play').textContent=button;$('restart').hidden=false;$('overlay').hidden=false;keys={};joy={x:0,y:0};$('knob').style.transform='';run=auto=false;clearPace()}
$('play').onclick=()=>{$('overlay').hidden=true;playing=true};$('restart').onclick=()=>{reset();playing=true;$('overlay').hidden=true};$('pause').onclick=()=>{playing=false;showOverlay('M20 / PAUSED','Take a break.','Move with the joystick or WASD. Drag to look around.','Resume')};$('sensitivity').oninput=e=>{sensitivity=Number(e.target.value);syncCamera()};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else toast('Fullscreen is not supported here.')}catch{toast('Fullscreen is not supported here.')}};
window.addEventListener('keydown',e=>{if(mode)return;if(mainMenu){if(e.code==='Escape')settings(false);return}if(!$('shopPanel').hidden){if(e.code==='Escape')$('backCity').click();return}if(crash)return;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();auto=false;keys[e.code]=true;if(e.code==='Space')jump();if(e.code==='Escape'&&playing)$('pause').click()});window.addEventListener('keyup',e=>keys[e.code]=false);window.addEventListener('blur',()=>{keys={};joy={x:0,y:0};$('knob').style.transform='';});
$('door').onclick=useDoor;$('work').onclick=work;window.addEventListener('keydown',e=>{if(playing&&e.code==='KeyE'&&!e.repeat)seated?leaveSeat():nearPC()?media():windowIndex()>=0?toggleCurtain():canSit()?sit():nearDoor()?useDoor():work()});
$('walk').onclick=()=>{clearPace();auto=!auto};let jid=null;function joystick(e){auto=false;const r=$('joy').getBoundingClientRect(),radius=r.width*.28;let x=(e.clientX-r.left-r.width/2)/radius,y=(e.clientY-r.top-r.height/2)/radius,d=Math.max(1,Math.hypot(x,y));joy={x:x/d,y:y/d};$('knob').style.transform='translate('+joy.x*radius+'px,'+joy.y*radius+'px)'}
$('joy').onpointerdown=e=>{if(!playing)return;jid=e.pointerId;$('joy').setPointerCapture(jid);joystick(e)};$('joy').onpointermove=e=>{if(e.pointerId===jid)joystick(e)};function endJoy(e){if(e.pointerId===jid){jid=null;joy={x:0,y:0};$('knob').style.transform=''}}$('joy').onpointerup=endJoy;$('joy').onpointercancel=endJoy;
let look=null,lx=0,ly=0;canvas.onpointerdown=e=>{if(!playing||seated)return;look=e.pointerId;lx=e.clientX;ly=e.clientY;canvas.setPointerCapture(look)};canvas.onpointermove=e=>{if(e.pointerId!==look||!playing)return;p.yaw+=(e.clientX-lx)*sensitivity;p.pitch=Math.max(-1.35,Math.min(1.35,p.pitch-(e.clientY-ly)*sensitivity));lx=e.clientX;ly=e.clientY};canvas.onpointerup=canvas.onpointercancel=e=>{if(e.pointerId===look)look=null};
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
 toast(run===2?'Sprint · 5.4 m/s':run?'Run · 3.2 m/s':'Walk · 1.3 m/s')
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
function sendRoom(room,action){
 return fetch('/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({room,action,token:identity,x:ox+p.x,y:p.y,z:oz+p.z,yaw:p.yaw}),signal:AbortSignal.timeout(6000),keepalive:action==='leave'})
}
function leaveRoom(){
 ++roomEpoch;clearTimeout(heartbeat);peers=[]
 if(roomKey)sendRoom(roomKey,'leave').catch(()=>{})
 roomKey='';$('online').hidden=true
}
function syncPeers(data){
 const now=performance.now()
 peers=data.players.map(v=>{
  const last=peers.find(w=>w.id===v.id)
  if(!last||now-last.at>1000||Math.hypot(last.x-v.x,last.z-v.z)>6)
   return {...v,X:v.x,Y:v.y,Z:v.z,at:now,ms:120,drawn:now,vx:0,vz:0}
  const elapsed=Number.isFinite(v.t-last.t)?v.t-last.t:now-last.at
  if(elapsed<=0)return last
  const ms=Math.min(400,Math.max(65,last.ms*.5+elapsed*.5))
  const scale=Math.min(1/elapsed,.0054/Math.max(.0001,Math.hypot(v.x-last.x,v.z-last.z)))
  return {...v,X:last.X,Y:last.Y,Z:last.Z,at:now,drawn:last.drawn,ms,vx:(v.x-last.x)*scale,vz:(v.z-last.z)*scale}
 })
 $('online').textContent=(roomKey==='public'?'Public':'Code  '+roomKey)+'   •   '+(1+peers.length)+' online'
 $('online').hidden=false
}
async function refreshRoom(epoch){
 const sent=performance.now();let delay=1200
 if(epoch!==roomEpoch)return
 try{
 const res=await sendRoom(roomKey,'sync')
 if(epoch!==roomEpoch)return
 if(res.status===404){leaveRoom();toast('Room closed • Playing solo');return}
 if(!res.ok)throw Error()
 const data=await res.json();if(epoch!==roomEpoch)return
 syncPeers(data);delay=Math.max(18,100-(performance.now()-sent))
 }catch{if(epoch!==roomEpoch)return;peers=peers.filter(v=>performance.now()-v.at<1800);$('online').textContent='Reconnecting…'}
 heartbeat=setTimeout(()=>refreshRoom(epoch),document.hidden?3000:delay)
}
async function connectRoom(key,action){
 if(joining)return
 joining=true;$('notice').textContent='Connecting…'
 try{
 const res=await sendRoom(key,action)
 if(!res.ok){$('notice').textContent=res.status===404?'Room closed or code incorrect.':'Could not connect. Try again.';return}
 const data=await res.json()
 roomKey=data.room;syncPeers(data);startCity();expandRooms(false)
 const epoch=++roomEpoch;heartbeat=setTimeout(()=>refreshRoom(epoch),100)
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
 const now=performance.now(),lead=Math.min(now-v.at,110)
 const blend=1-Math.exp(-Math.max(0,now-v.drawn)/(v.ms*.65))
 v.drawn=now
 v.X+=(v.x+lead*v.vx-v.X)*blend
 v.Y+=(v.y-v.Y)*blend
 v.Z+=(v.z+lead*v.vz-v.Z)*blend
 let x=v.X-ox,z=v.Z-oz,a=Math.sin(v.yaw),b=-Math.cos(v.yaw),axis=Math.abs(b)>Math.abs(a)
 if(Math.hypot(x-p.x,z-p.z)>50||Math.hypot(x-p.x,z-p.z)<.45)continue
 walker(x,z,axis,Math.sign(axis?b:a),d>.04?performance.now()*.009:0,parseInt(v.id,16)%6,v.Y)
 box(x-.105,v.Y+2,z-.105,.21,.065,.21,0x40ffeb)
 box(x-.055,v.Y+1.94,z-.055,.11,.06,.11,0x40ffeb)
 }
}

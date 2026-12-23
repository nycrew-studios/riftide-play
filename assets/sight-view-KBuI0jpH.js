import{observersOf as ve}from"./sight-B-MdDSyt.js";import{F as C,S as K,a as oe,e as de,E as ee,s as he,c as ge,b as pe,d as me,w as xe,f as we,g as ye}from"./raidRuntime-DSzwRv8B.js";import{isRival as be}from"./camera-cover-Bl4OuLUT.js";import{F as re}from"./Pass-BqArCsxH.js";import{a as q,V as B,b as A,W as ne,H as se,S as le,a5 as te,c6 as Te,bs as ie,cY as Se,q as ze,aF as ke,M as Me,a4 as Ee,a6 as Ce}from"./three.core-ChG_Aowe.js";import"./main-cvnvg9LG.js";import"./interactionSound-BVKoaepw.js";import"./localBackend-B45dDUZU.js";import"./roster-kFLHIcO2.js";import"./diver-mods-oJb38cBJ.js";import"./lootFoley-DG94g9QH.js";import"./three.module-ThdhuBBd.js";const T={size:384,span:{front:44,walls:76,radius:36},shared:64,open:.09,close:.26,wobble:{front:1.5,walls:1.5,radius:.3},grain:3.4,tall:1.15},De="varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",X=(a,n,S={})=>new re(new le({uniforms:a,vertexShader:De,fragmentShader:n,depthTest:!1,depthWrite:!1,...S})),M=a=>Number(a).toFixed(5),Re=`
varying vec2 coord;
uniform sampler2D table;uniform vec2 origin,eye,look;uniform float span,texel,front,wobble;uniform vec3 ranges;uniform vec4 edge;
#define PI2 6.283185307
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float bits(uint v){
v=v-((v>>1u)&0x55555555u);v=(v&0x33333333u)+((v>>2u)&0x33333333u);
return float((((v+(v>>4u))&0x0f0f0f0fu)*0x01010101u)>>24u);}

float clearView(vec2 to,float d,float jitter){
if(d<.001)return 1.;
vec2 u=to/d;
int row=int(floor((atan(to.x,to.y)+.5*PI2)/PI2*${M(K)}));
  row=row>=${K}?0:row;
  uint blocked=0u;
  for(int i=0;i<${oe};i++){
vec4 s=texelFetch(table,ivec2(i,row),0);
if(s.w>d)break;
float along=dot(s.xy,u),past=d-along;
if(along<=0.||past<=0.)continue;
float r=s.z*smoothstep(0.,.5,along)*smoothstep(.7*s.z,1.5*s.z,past);
if(r<=0.)continue;
float side=s.x*u.y-s.y*u.x,k=d/past;

float a=ceil(((side-r)*k+${M(C.eye/2)})*${M(32/C.eye)}-.5+jitter);
float b=floor(((side+r)*k+${M(C.eye/2)})*${M(32/C.eye)}-.5+jitter);
int from=int(clamp(a,0.,32.)),to_=int(clamp(b,-1.,31.));
if(to_<from)continue;
int n=to_-from+1;
blocked|=(n>=32?0xffffffffu:((1u<<uint(n))-1u))<<uint(from);

if(int(blocked)==-1)return 0.;
}
return 1.-bits(blocked)/32.;
}
void main(){
vec2 p=origin+(floor(coord*${M(T.size)})+.5)*texel;
vec2 to=p-eye;
float d=length(to);
float wide=ranges.x;
if(front>.5){
float turn=acos(clamp(dot(to,look)/max(d,.001),-1.,1.));
wide=mix(ranges.x,ranges.y,smoothstep(ranges.z-${M(C.arcSoft*Math.PI/180)},ranges.z+${M(C.arcSoft*Math.PI/180)},turn));
}
vec2 g=p/${M(T.grain)};
float grain=.65*vnoise(g)+.35*vnoise(g*2.13+5.7)-.5;
wide+=grain*wobble*2.*smoothstep(2.,9.,wide);
float range=1.-smoothstep(wide-edge.x-edge.y*wide,wide+edge.z+edge.w*wide,d);
float view=range>0.?range*smoothstep(${M(ee[0])},${M(ee[1])},clearView(to,d,hash(floor(p/texel+.5))-.5)):0.;
gl_FragColor=vec4(view,range,0.,1.);
}`,Fe=`
varying vec2 coord;uniform sampler2D view,old;uniform vec2 shift,rate;uniform float fresh,cell;
void main(){
vec2 n=vec2(0.);
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)
n+=texture2D(view,coord+vec2(x,y)*cell).rg*(x==0?.5:.25)*(y==0?.5:.25);
vec2 from=coord+shift;
bool lost=any(lessThan(from,vec2(0.)))||any(greaterThan(from,vec2(1.)));
if(fresh>.5||lost){gl_FragColor=vec4(n,0.,1.);return;}
vec2 o=texture2D(old,from).rg;
gl_FragColor=vec4(mix(o,n,mix(rate.yy,rate.xx,step(o,n))),0.,1.);
}`,_e=`
varying vec2 coord;uniform sampler2D view;uniform float reach;
void main(){
vec2 c=texture2D(view,coord).rg;
float sum=c.r*c.r*c.r,n=1.;
for(int i=0;i<16;i++){
float a=float(i)*2.39996,r=sqrt((float(i)+.5)/16.)*reach;
float v=texture2D(view,coord+vec2(cos(a),sin(a))*r).r;
sum+=v*v*v;n+=1.;
}
gl_FragColor=vec4(pow(sum/n,1./3.),c.g,0.,1.);
}`;function Ie(a){const{size:n}=T,S=s=>new ne(s,s,{type:se,depthBuffer:!1,generateMipmaps:!1}),_=S(n),w=S(n/2);let i=S(n),z=S(n);const g=[],t={table:{value:null},origin:{value:new A},eye:{value:new A},look:{value:new A(0,1)},span:{value:1},texel:{value:1},front:{value:1},ranges:{value:new B},edge:{value:new q},wobble:{value:0}},v={view:{value:_.texture},old:{value:z.texture},shift:{value:new A},rate:{value:new A(1,1)},fresh:{value:1},cell:{value:1/n}},p={view:{value:null},reach:{value:.03}},D=X(t,Re,{blending:ie,blendEquation:Te,blendSrc:te,blendDst:te}),c=X(v,Fe),I=X(p,_e),b=new A;let m=!0,u="";function E(s,y){let d=g[s];return(!d||d.image.data!==y.data)&&(d?.dispose(),d=g[s]=new Se(y.data,oe,K,ze,ke)),d.userData.version!==y.version&&(d.userData.version=y.version,d.needsUpdate=!0),d}function $(s,y,d,V=!1){const k=V?Math.max(T.shared,T.span[s]):T.span[s],R=k/n;(s!==u||k!==t.span.value)&&(u=s,m=!0);const L=y[0].eye;b.set((Math.floor(L.x/R)-n/2)*R,(Math.floor(L.z/R)-n/2)*R),v.shift.value.set(Math.round((b.x-t.origin.value.x)/R)/n,Math.round((b.y-t.origin.value.y)/R)/n),t.origin.value.copy(b),t.span.value=k,t.texel.value=R,t.front.value=s==="front"?1:0;const{side:N,arc:U}=C,H=de(s);t.ranges.value.set(C[s],N,U*Math.PI/360),t.edge.value.set(...H.near,...H.far),t.wobble.value=T.wobble[s];const e=a.getRenderTarget(),f=a.autoClear;a.autoClear=!1,a.setRenderTarget(_),a.clear(),y.forEach(({eye:l,yaw:o},x)=>{t.table.value=E(x,l),t.eye.value.set(l.x,l.z),t.look.value.set(Math.sin(o),Math.cos(o)),D.render(a)}),[i,z]=[z,i],v.old.value=z.texture,v.fresh.value=m?1:0,v.rate.value.set(1-Math.exp(-d/T.open),1-Math.exp(-d/T.close)),m=!1,a.setRenderTarget(i),c.render(a),p.view.value=i.texture,p.reach.value=T.tall/k,a.setRenderTarget(w),I.render(a),a.setRenderTarget(e),a.autoClear=f}return{draw:$,reset(){m=!0},get frame(){return{x:t.origin.value.x,z:t.origin.value.y,scale:1/t.span.value}},get ground(){return i.texture},get tall(){return w.texture},dispose(){for(const s of[_,w,i,z,...g])s?.dispose();for(const s of[D,c,I])s.material.dispose(),s.dispose()}}}const j={light:{dark:.34,grey:.45,veil:.14},medium:{dark:.53,grey:.68,veil:.2},strong:{dark:.68,grey:.86,veil:.25}},ce={tall:[.7,2.4],pull:1.6,crown:[3,6],light:[.95,2.2],mist:.85,ally:.7},Q=3,Ae="varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",$e=`varying vec2 coord;
uniform sampler2D depthTex,ground,tallTex;uniform mat4 back;uniform vec3 frame,eye;
uniform vec4 tall,allies[${Q}];uniform vec2 crown;

vec2 at(sampler2D mask,vec2 p){
vec2 m=(p-frame.xy)*frame.z;
vec2 e=smoothstep(vec2(0.),vec2(.03),m)*(1.-smoothstep(vec2(.97),vec2(1.),m));
return texture2D(mask,m).rg*e.x*e.y;
}
float hidden(out float up){
vec4 w=back*vec4(vec3(coord,texture2D(depthTex,coord).x)*2.-1.,1.);
vec3 p=w.xyz/w.w;
up=smoothstep(tall.x,tall.y,p.y);
float seen=at(ground,p.xz).r;
if(up>0.){
vec2 to=eye.xz-p.xz;
float far=length(to);
vec2 t=at(tallTex,p.xz+to/max(far,.001)*min(far,tall.z*up));
seen=mix(seen,mix(t.r,t.g,.6*smoothstep(crown.x,crown.y,p.y)),up);
}
float hide=1.-clamp(seen,0.,1.);
for(int i=0;i<${Q};i++){
vec4 a=allies[i];
hide*=1.-a.w*(1.-smoothstep(.45,.95,distance(p.xz,a.xy)))*smoothstep(.05,.3,p.y-a.z);
}
return hide;
}`;function Pe(a){const n={src:{value:null},depthTex:{value:null},ground:{value:null},tallTex:{value:null},back:{value:new Me},frame:{value:new B},eye:{value:new B},fogCol:{value:new B},amount:{value:new q},tall:{value:new q},crown:{value:new A},allies:{value:Array.from({length:Q},()=>new q(0,0,0,0))},knee:{value:new A}},S=(t,v)=>new re(new le({uniforms:n,vertexShader:Ae,fragmentShader:$e+t,depthTest:!1,depthWrite:!1,...v})),_=S(`
uniform sampler2D src;uniform vec3 fogCol;uniform vec4 amount;uniform vec2 knee;
void main(){
vec4 c=texture2D(src,coord);
float up,hide=hidden(up);
if(hide<=.001){gl_FragColor=c;return;}
const vec3 LUMA=vec3(.2126,.7152,.0722);
float l=dot(c.rgb,LUMA),peak=max(c.r,max(c.g,c.b));

float light=smoothstep(knee.x,knee.y,peak);
vec3 hue=mix(vec3(1.),fogCol/max(dot(fogCol,LUMA),.001),.55);
vec3 o=mix(c.rgb,l*hue,amount.y*hide*(1.-.8*light));

o*=1.-amount.x*hide*mix(.4,1.,smoothstep(.003,.05,l))*(1.-.35*light);
o=mix(o,fogCol,amount.z*hide*(1.-.6*up)*(1.-light));
gl_FragColor=vec4(o,c.a);
}`),w=S(`
uniform vec4 amount;
void main(){float up;gl_FragColor=vec4(vec3(1.-amount.w*hidden(up)),1.);}`,{blending:ie,blendSrc:Ce,blendDst:Ee});let i=null;function z(t,v,p,D,c){i||(i=new ne(1,1,{type:se,depthBuffer:!1})),(i.width!==t.width||i.height!==t.height)&&i.setSize(t.width,t.height);const{tall:I,pull:b,crown:m,ally:u,light:E,mist:$}=ce;n.src.value=t.texture,n.depthTex.value=t.depthTexture,n.ground.value=D.ground,n.tallTex.value=D.tall,n.back.value.multiplyMatrices(v.matrixWorld,v.projectionMatrixInverse);const s=D.frame;n.frame.value.set(s.x,s.z,s.scale),n.eye.value.set(c.x,0,c.z),n.fogCol.value.set(p.r,p.g,p.b),n.amount.value.set(c.strength.dark,c.strength.grey,c.strength.veil,$),n.tall.value.set(I[0],I[1],b,0),n.crown.value.set(m[0],m[1]),n.knee.value.set(E[0],E[1]),n.allies.value.forEach((d,V)=>{const k=c.allies[V];k?d.set(k.x,k.z,k.y,u):d.w=0});const y=a.getRenderTarget();return a.setRenderTarget(i),_.render(a),a.setRenderTarget(y),i}function g(t){const v=a.getRenderTarget(),p=a.autoClear;a.autoClear=!1,a.setRenderTarget(t),w.render(a),a.setRenderTarget(v),a.autoClear=p}return{render:z,thinMist:g,dispose(){i?.dispose();for(const t of[_,w])t.material.dispose(),t.dispose()}}}const G={fade:.15,turn:.05,jump:3},ae=4,{hypot:Ve,sin:Le,cos:Oe,atan2:Ge,exp:He,max:Y,min:W}=Math,je=a=>a.r??a.reach??a.radius??0;function tt(a,n,S=()=>0){const _=he(n),w=Array.from({length:ae},()=>({eye:ge(_),yaw:0})),i=new Map,z=[],g={x:0,z:0,strength:j.medium,allies:[]};let t=null,v=null,p=!1,D=!1,c="off",I="medium",b=0,m=0,u=null,E=null,$=0,s="off";function y(e,f){let l=0;for(let o=0;o<b&&l<1;o++)l=Y(l,w[o].eye.share(e,f,w[o].yaw,c));return l}const d=(e,f)=>y(e,f)>=C.show,V=()=>w.slice(0,b).map(e=>e.eye),k=(e,f,l=0)=>we(d,V(),e,f,l);function R(e,f){if(e.mine||e.team!=null&&e.team===u.team)return!0;const l=e.owner??e.stickId,o=l==null?null:i.get(l);return o&&e.stickId===l?o.alpha>0:o?.on?!0:k(e.x,e.z,f)}function L(e){for(const f of e?.fighters??[])f&&(f.sightAlpha=1);i.clear()}function N(e,f=null,l=0){if(c==="off"||!e?.p)return s!=="off"&&L(E),s="off",null;u=e.p;const o=e!==E||s!==c||Ve(u.x-g.x,u.z-g.z)>G.jump;E=e,s=c,$=l=W(.1,Y(0,l)),o&&(i.clear(),t?.reset()),g.x=u.x,g.z=u.z;const x=Number.isFinite(f)?f:u.yaw??0,F=Ge(Le(x-m),Oe(x-m));m=o?x:m+F*(1-He(-l/G.turn)),ve(e.fighters,u,z,p),D=e.fighters.some(r=>r&&r!==u&&r.team===u.team),b=W(ae,z.length);const P=pe(c)+T.wobble[c];for(let r=0;r<b;r++){const h=z[r];w[r].eye.place(h.x,h.z,P),w[r].yaw=h===u?m:h.yaw??0}const ue=e.clock??e.t??0;g.allies.length=0;for(const r of e.fighters){if(!r)continue;if(!be(r,u)){const O=i.get(r.id);O&&(O.alpha=W(1,O.alpha+l/G.fade)),r.sightAlpha=O?O.alpha:1,r.sightAlpha>=1&&i.delete(r.id),r!==u&&r.hp>0&&!r.unseen&&r.team===u.team&&g.allies.push({x:r.x,y:S(r.x,r.z),z:r.z});continue}let h=i.get(r.id);const fe=!h;h||i.set(r.id,h={on:!1,since:-1,alpha:0}),me(h,r.culled?0:y(r.x,r.z),ue);const Z=h.on&&!r.unseen&&!r.culled?1:0,J=l/G.fade;h.alpha=fe&&o?Z:Z?W(1,h.alpha+J):Y(0,h.alpha-J),r.sightAlpha=h.alpha,r.unseen=h.alpha<=0}return U(e)}function U(e){const f=[];for(const o of["fx","shots","bolts"]){const x=e[o];if(!Array.isArray(x))continue;const F=x.filter(P=>R(P,o==="fx"?je(P):.3));f.push([o,x,F,F.length]),e[o]=F}const l=[];for(const o of e.fighters)!o?.warning||o.team===u.team||!o.unseen||xe(d,V(),o.warning)||(l.push([o,o.warning]),o.warning=null);return()=>{for(const[o,x,F,P]of f)F.length>P&&x.push(...F.slice(P)),e[o]===F&&(e[o]=x);for(const[o,x]of l)o.warning=x}}const H={render(e,f,l){if(!(c==="off"||!e.depthTexture))return t??=Ie(a.renderer),v??=Pe(a.renderer),t.draw(c,w.slice(0,b||1),$,p&&D),$=0,v.render(e,f,l,t,g)},mist(e){c!=="off"&&v?.thinMist(e)}};return{update:N,share:y,inView:d,get mode(){return c},setMode(e){e=ye(e),e!==c&&(c=e,a.setSight?.(c==="off"?null:H))},setShared(e){p=!!e},get shared(){return p},get preset(){return I},setPreset(e){Object.hasOwn(j,e)&&(I=e,g.strength=j[e])},tune:{rule:C,mask:T,grade:ce,presets:j,view:G},bodies:i,get yaw(){return m},reset(){E=null},dispose(){a.setSight?.(null),L(E),t?.dispose(),v?.dispose(),t=v=null,c="off"}}}export{G as SIGHT_VIEW,tt as createSightView};

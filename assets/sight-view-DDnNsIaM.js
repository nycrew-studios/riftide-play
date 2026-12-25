import{observersOf as he}from"./sight-CPM1EPYy.js";import{F as _,S as P,e as pe,a as Z,E as ae,b as ge,c as me,d as xe,f as we,w as ye,g as be,h as Te}from"./raidRuntime-B5KIK8mP.js";import{i as Se}from"./camera-cover-BIFtYYq2.js";import{F as ne}from"./Pass-BqArCsxH.js";import{s as ze}from"./send-rows-CTWo7PHI.js";import{a as N,V as U,b as V,W as se,H as le,S as ie,a5 as oe,c6 as ke,bs as ce,cY as Me,q as Ee,aF as De,M as Fe,a4 as Re,a6 as Ce}from"./three.core-ChG_Aowe.js";import"./main-e8CFfOIM.js";import"./posesBundle-BPpn4WPx.js";import"./roster-xhkgxFWV.js";import"./ground-BYy1eIwb.js";import"./interactionSound-CVrkijKu.js";import"./confirmWindow-26N5QjKz.js";import"./fights-_NjRXwU5.js";import"./kit-DWh6QOIW.js";import"./wishing-well-DbaI4N0e.js";import"./loot-places-yyCVzqDC.js";import"./lootFoley-CKcJQO9o.js";import"./three.module-ThdhuBBd.js";const k={size:384,span:{front:44,walls:76,radius:36},shared:64,open:.09,close:.26,wobble:{front:1.5,walls:1.5,radius:.3},grain:3.4,tall:1.15},_e="varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",K=(a,o,p={})=>new ne(new ie({uniforms:a,vertexShader:_e,fragmentShader:o,depthTest:!1,depthWrite:!1,...p})),R=a=>Number(a).toFixed(5),Ie=`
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
int row=int(floor((atan(to.x,to.y)+.5*PI2)/PI2*${R(P)}));
  row=row>=${P}?0:row;
uint blocked=0u;

vec2 list=texelFetch(table,ivec2(row,0),0).xy;
for(int i=int(list.x),end=i+int(list.y);i<end;i++){
vec4 s=texelFetch(table,ivec2(i%${P},1+i/${P}),0);
if(s.w>d)break;
float along=dot(s.xy,u),past=d-along;
if(along<=0.||past<=0.)continue;
float r=s.z*smoothstep(0.,.5,along)*smoothstep(.7*s.z,1.5*s.z,past);
if(r<=0.)continue;
float side=s.x*u.y-s.y*u.x,k=d/past;

float a=ceil(((side-r)*k+${R(_.eye/2)})*${R(32/_.eye)}-.5+jitter);
float b=floor(((side+r)*k+${R(_.eye/2)})*${R(32/_.eye)}-.5+jitter);
int from=int(clamp(a,0.,32.)),to_=int(clamp(b,-1.,31.));
if(to_<from)continue;
int n=to_-from+1;
blocked|=(n>=32?0xffffffffu:((1u<<uint(n))-1u))<<uint(from);

if(int(blocked)==-1)return 0.;
}
return 1.-bits(blocked)/32.;
}
void main(){
vec2 p=origin+(floor(coord*${R(k.size)})+.5)*texel;
vec2 to=p-eye;
float d=length(to);
float wide=ranges.x;
if(front>.5){
float turn=acos(clamp(dot(to,look)/max(d,.001),-1.,1.));
wide=mix(ranges.x,ranges.y,smoothstep(ranges.z-${R(_.arcSoft*Math.PI/180)},ranges.z+${R(_.arcSoft*Math.PI/180)},turn));
}
vec2 g=p/${R(k.grain)};
float grain=.65*vnoise(g)+.35*vnoise(g*2.13+5.7)-.5;
wide+=grain*wobble*2.*smoothstep(2.,9.,wide);
float range=1.-smoothstep(wide-edge.x-edge.y*wide,wide+edge.z+edge.w*wide,d);
float view=range>0.?range*smoothstep(${R(ae[0])},${R(ae[1])},clearView(to,d,hash(floor(p/texel+.5))-.5)):0.;
gl_FragColor=vec4(view,range,0.,1.);
}`,Ae=`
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
}`,$e=`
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
}`;function Pe(a,o){let p=0;for(let g=0;g<P;g++){const M=p;for(let l=0,u=g*Z*4;l<Z&&a[u+3]<1e9;l++,u+=4,p++){const y=4*(P+p);for(let t=0;t<4;t++)o[y+t]=a[u+t]}o[4*g]=M,o[4*g+1]=p-M}return 1+Math.ceil(p/P)}function Ve(a){const{size:o}=k,p=s=>new se(s,s,{type:le,depthBuffer:!1,generateMipmaps:!1}),g=p(o),M=p(o/2);let l=p(o),u=p(o);const y=[],t={table:{value:null},origin:{value:new V},eye:{value:new V},look:{value:new V(0,1)},span:{value:1},texel:{value:1},front:{value:1},ranges:{value:new U},edge:{value:new N},wobble:{value:0}},v={view:{value:g.texture},old:{value:u.texture},shift:{value:new V},rate:{value:new V(1,1)},fresh:{value:1},cell:{value:1/o}},m={view:{value:null},reach:{value:.03}},E=K(t,Ie,{blending:ce,blendEquation:ke,blendSrc:oe,blendDst:oe}),T=K(v,Ae),f=K(m,$e),I=new V;let b=!0,D="";function h(s,x){let d=y[s];if(!d){const C=Z+1;d=y[s]=new Me(new Float32Array(4*P*C),P,C,Ee,De),d.needsUpdate=!0}return(d.userData.eye!==x||d.userData.version!==x.version)&&(Object.assign(d.userData,{eye:x,version:x.version}),ze(a,d,0,Pe(x.data,d.image.data))),d}function A(s,x,d,C=!1){const S=C?Math.max(k.shared,k.span[s]):k.span[s],$=S/o;(s!==D||S!==t.span.value)&&(D=s,b=!0);const j=x[0].eye;I.set((Math.floor(j.x/$)-o/2)*$,(Math.floor(j.z/$)-o/2)*$),v.shift.value.set(Math.round((I.x-t.origin.value.x)/$)/o,Math.round((I.y-t.origin.value.y)/$)/o),t.origin.value.copy(I),t.span.value=S,t.texel.value=$,t.front.value=s==="front"?1:0;const{side:H,arc:X}=_,W=pe(s);t.ranges.value.set(_[s],H,X*Math.PI/360),t.edge.value.set(...W.near,...W.far),t.wobble.value=k.wobble[s];const Y=a.getRenderTarget(),e=a.autoClear;a.autoClear=!1,a.setRenderTarget(g),a.clear(),x.forEach(({eye:c,yaw:i},r)=>{t.table.value=h(r,c),t.eye.value.set(c.x,c.z),t.look.value.set(Math.sin(i),Math.cos(i)),E.render(a)}),[l,u]=[u,l],v.old.value=u.texture,v.fresh.value=b?1:0,v.rate.value.set(1-Math.exp(-d/k.open),1-Math.exp(-d/k.close)),b=!1,a.setRenderTarget(l),T.render(a),m.view.value=l.texture,m.reach.value=k.tall/S,a.setRenderTarget(M),f.render(a),a.setRenderTarget(Y),a.autoClear=e}return{draw:A,reset(){b=!0},get frame(){return{x:t.origin.value.x,z:t.origin.value.y,scale:1/t.span.value}},get ground(){return l.texture},get tall(){return M.texture},dispose(){for(const s of[g,M,l,u,...y])s?.dispose();for(const s of[E,T,f])s.material.dispose(),s.dispose()}}}const q={light:{dark:.34,grey:.45,veil:.14},medium:{dark:.53,grey:.68,veil:.2},strong:{dark:.68,grey:.86,veil:.25}},ue={tall:[.7,2.4],pull:1.6,crown:[3,6],light:[.95,2.2],mist:.85,ally:.7},J=3,Le="varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",Oe=`varying vec2 coord;
uniform sampler2D depthTex,ground,tallTex;uniform mat4 back;uniform vec3 frame,eye;
uniform vec4 tall,allies[${J}];uniform vec2 crown;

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
for(int i=0;i<${J};i++){
vec4 a=allies[i];
hide*=1.-a.w*(1.-smoothstep(.45,.95,distance(p.xz,a.xy)))*smoothstep(.05,.3,p.y-a.z);
}
return hide;
}`;function Ge(a){const o={src:{value:null},depthTex:{value:null},ground:{value:null},tallTex:{value:null},back:{value:new Fe},frame:{value:new U},eye:{value:new U},fogCol:{value:new U},amount:{value:new N},tall:{value:new N},crown:{value:new V},allies:{value:Array.from({length:J},()=>new N(0,0,0,0))},knee:{value:new V}},p=(t,v)=>new ne(new ie({uniforms:o,vertexShader:Le,fragmentShader:Oe+t,depthTest:!1,depthWrite:!1,...v})),g=p(`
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
}`),M=p(`
uniform vec4 amount;
void main(){float up;gl_FragColor=vec4(vec3(1.-amount.w*hidden(up)),1.);}`,{blending:ce,blendSrc:Ce,blendDst:Re});let l=null;function u(t,v,m,E,T){l||(l=new se(1,1,{type:le,depthBuffer:!1})),(l.width!==t.width||l.height!==t.height)&&l.setSize(t.width,t.height);const{tall:f,pull:I,crown:b,ally:D,light:h,mist:A}=ue;o.src.value=t.texture,o.depthTex.value=t.depthTexture,o.ground.value=E.ground,o.tallTex.value=E.tall,o.back.value.multiplyMatrices(v.matrixWorld,v.projectionMatrixInverse);const s=E.frame;o.frame.value.set(s.x,s.z,s.scale),o.eye.value.set(T.x,0,T.z),o.fogCol.value.set(m.r,m.g,m.b),o.amount.value.set(T.strength.dark,T.strength.grey,T.strength.veil,A),o.tall.value.set(f[0],f[1],I,0),o.crown.value.set(b[0],b[1]),o.knee.value.set(h[0],h[1]),o.allies.value.forEach((d,C)=>{const S=T.allies[C];S?d.set(S.x,S.z,S.y,D):d.w=0});const x=a.getRenderTarget();return a.setRenderTarget(l),g.render(a),a.setRenderTarget(x),l}function y(t){const v=a.getRenderTarget(),m=a.autoClear;a.autoClear=!1,a.setRenderTarget(t),M.render(a),a.setRenderTarget(v),a.autoClear=m}return{render:u,thinMist:y,dispose(){l?.dispose();for(const t of[g,M])t.material.dispose(),t.dispose()}}}const G={fade:.15,turn:.05,jump:3},re=4,{hypot:je,sin:He,cos:We,atan2:qe,exp:Be,max:Q,min:B}=Math,Ne=a=>a.r??a.reach??a.radius??0;function ft(a,o,p=()=>0,g=null){const M=ge(o,g),l=Array.from({length:re},()=>({eye:me(M),yaw:0})),u=new Map,y=[],t={x:0,z:0,strength:q.medium,allies:[]};let v=null,m=null,E=!1,T=!1,f="off",I="medium",b=0,D=0,h=null,A=null,s=0,x="off";function d(e,c){let i=0;for(let r=0;r<b&&i<1;r++)i=Q(i,l[r].eye.share(e,c,l[r].yaw,f));return i}const C=(e,c)=>d(e,c)>=_.show,S=()=>l.slice(0,b).map(e=>e.eye),$=(e,c,i=0)=>be(C,S(),e,c,i,g);function j(e,c){if(e.mine||e.team!=null&&e.team===h.team)return!0;const i=e.owner??e.stickId,r=i==null?null:u.get(i);return r&&e.stickId===i?r.alpha>0:r?.on?!0:$(e.x,e.z,c)}function H(e){for(const c of e?.fighters??[])c&&(c.sightAlpha=1);u.clear()}function X(e,c=null,i=0){if(f==="off"||!e?.p)return x!=="off"&&H(A),x="off",null;h=e.p;const r=e.eye??h,z=e!==A||x!==f||je(r.x-t.x,r.z-t.z)>G.jump;A=e,x=f,s=i=B(.1,Q(0,i)),z&&(u.clear(),v?.reset()),t.x=r.x,t.z=r.z;const F=Number.isFinite(c)?c:h.yaw??0,L=qe(He(F-D),We(F-D));D=z?F:D+L*(1-Be(-i/G.turn)),he(e.fighters,h,y,E),e.eye&&y[0]===h&&(y[0]=e.eye),T=e.fighters.some(n=>n&&n!==h&&n.team===h.team),b=B(re,y.length);const fe=xe(f)+k.wobble[f];for(let n=0;n<b;n++){const w=y[n];l[n].eye.place(w.x,w.z,fe),l[n].yaw=w===h?D:w.yaw??0}const ve=e.clock??e.t??0;t.allies.length=0;for(const n of e.fighters){if(!n)continue;if(!Se(n,h)){const O=u.get(n.id);O&&(O.alpha=B(1,O.alpha+i/G.fade)),n.sightAlpha=O?O.alpha:1,n.sightAlpha>=1&&u.delete(n.id),n!==h&&n.hp>0&&!n.unseen&&n.team===h.team&&t.allies.push({x:n.x,y:p(n.x,n.z),z:n.z});continue}let w=u.get(n.id);const de=!w;w||u.set(n.id,w={on:!1,since:-1,alpha:0}),we(w,n.culled?0:d(n.x,n.z),ve);const ee=w.on&&!n.unseen&&!n.culled?1:0,te=i/G.fade;w.alpha=de&&z?ee:ee?B(1,w.alpha+te):Q(0,w.alpha-te),n.sightAlpha=w.alpha,n.unseen=w.alpha<=0}return W(e)}function W(e){const c=[];for(const r of["fx","shots","bolts"]){const z=e[r];if(!Array.isArray(z))continue;const F=z.filter(L=>j(L,r==="fx"?Ne(L):.3));c.push([r,z,F,F.length]),e[r]=F}const i=[];for(const r of e.fighters)!r?.warning||r.team===h.team||!r.unseen||ye(C,S(),r.warning,g)||(i.push([r,r.warning]),r.warning=null);return()=>{for(const[r,z,F,L]of c)F.length>L&&z.push(...F.slice(L)),e[r]===F&&(e[r]=z);for(const[r,z]of i)r.warning=z}}const Y={render(e,c,i){if(!(f==="off"||!e.depthTexture))return v??=Ve(a.renderer),m??=Ge(a.renderer),v.draw(f,l.slice(0,b||1),s,E&&T),s=0,m.render(e,c,i,v,t)},mist(e){f!=="off"&&m?.thinMist(e)}};return{update:X,share:d,inView:C,get mode(){return f},setMode(e){e=Te(e),e!==f&&(f=e,a.setSight?.(f==="off"?null:Y))},setShared(e){E=!!e},get shared(){return E},get preset(){return I},setPreset(e){Object.hasOwn(q,e)&&(I=e,t.strength=q[e])},tune:{rule:_,mask:k,grade:ue,presets:q,view:G},bodies:u,get yaw(){return D},reset(){A=null},dispose(){a.setSight?.(null),H(A),v?.dispose(),m?.dispose(),v=m=null,f="off"}}}export{G as SIGHT_VIEW,ft as createSightView};

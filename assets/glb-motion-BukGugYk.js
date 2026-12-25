import"./three.module-ThdhuBBd.js";import{a as Y}from"./three.core-ChG_Aowe.js";const K={crimson:0,frost:2,hostile:3,friendly:4,steel:5},U=[[4.6,2.1,1.25],[5.4,3,.8],[2.2,4.2,5.4],[4.6,1.7,1.1],[1.9,3.7,5.4],[2.9,3.4,4.1]],V=[[1.75,.07,.035],[2.6,.52,.03],[.2,1.35,2.7],[1.9,.13,.06],[.14,.9,2.6],[.66,.86,1.2]],J=[[.33,.003,.011],[.6,.06,.004],[.014,.14,.46],[.38,.01,.01],[.01,.09,.42],[.07,.1,.16]],G=t=>`vec3[${t.length}](${t.map(a=>`vec3(${a.map(n=>n.toFixed(3)).join(",")})`).join(",")})`,ce=`varying vec2 q;varying vec3 run;varying vec4 wear;
`,we=ce+`
const vec3 CORE[${U.length}]=${G(U)};
const vec3 HOT[${V.length}]=${G(V)};
const vec3 BODY[${J.length}]=${G(J)};
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){
vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
void main(){
float ring=step(.5,wear.w)*step(wear.w,1.5),lance=step(1.5,wear.w);

vec2 at=clamp(q,0.,1.);
float s=mix(1.-at.x,.42,ring),v=mix(at.y,1.-abs(at.y*2.-1.),lance),dry=wear.x;
vec2 p=vec2(run.x,run.y+run.z*3.);
float lock=noise(vec2(p.x*.62+run.z*31.,p.y*7.)),hair=noise(vec2(p.x*1.7-run.z*13.,p.y*31.));
float fine=noise(vec2(p.x*4.6+run.z*3.,p.y*88.));
float brush=lock*.52+hair*.32+fine*.16;

float need=.08+.55*pow(s,1.25)+.36*pow(1.-v,1.7)+dry*1.02;
float wide=fwidth(brush)*.6;
float body=smoothstep(need-.05-wide,need+.15+wide,brush+.17);

body*=mix(smoothstep(0.,.02+.14*hair*lock,s),1.,ring);
float head=exp(-s*(7.+9.*dry))*(1.-ring);
float edge=smoothstep(.87,.965,v)*(1.-smoothstep(.988,1.,v)*(1.-lance));
edge*=(1.-smoothstep(.25,1.,s+dry*.85))*(.45+.55*smoothstep(.2,.6,hair));
float heat=clamp(head*1.05+edge*.6+smoothstep(.72,.97,v)*.4*(1.-s)-dry*.75,0.,1.);
int k=int(wear.z+.5);
vec3 light=BODY[k]*body*(.35+1.5*brush*brush)+HOT[k]*body*heat*(.35+.9*brush)
+CORE[k]*(edge*(.85-.6*dry)+body*head*smoothstep(.42,.75,brush)*.62*(1.-dry));
float cover=clamp(body*(.5+.42*lock)*(1.-dry*.6)+edge*.3,0.,.88);
if(cover+light.r+light.b<.004)discard;
gl_FragColor=vec4(light*wear.y,cover*min(wear.y,1.));
}`,Q={squad:{cloth:[.008,.06,.24],edge:[.05,.36,1.1]},rival:{cloth:[.31,.005,.005],edge:[1.1,.05,.03]}},ee={off:{body:0,ring:0,waves:0},on:{body:1,ring:1,waves:0},waves:{body:1,ring:1,waves:1}},re=new URLSearchParams(globalThis.location?.search??"").get("sides"),ne={...ee[re]??ee.on};function le(t,a){return ne.body&&a.isHero&&a.team!=null&&t?.p?.team!=null?a.team===t.p.team:null}let oe=new Set;function be(t){oe=new Set(ne.waves?t.fighters.filter(a=>le(t,a)).map(a=>a.id):[])}const _e=t=>oe.has(t)?K.friendly:K.crimson;function Ee(t){return t.uSideCloth??={value:new Y},t.uSideEdge??={value:new Y},t}function Oe(t,a){if(!t?.uSideCloth)return;const{cloth:n,edge:o}=a===!1?Q.rival:Q.squad,r=a==null?0:1;t.uSideCloth.value.set(...n,r),t.uSideEdge.value.set(...o,r)}const he=.12,j=["Run","Forward_L","Strafe_L","Back_L","Backpedal","Back_R","Strafe_R","Forward_R"],y=(t,a=0,n=1)=>Math.min(n,Math.max(a,t));function A(t){const a=y(t);return a*a*(3-2*a)}const te=t=>Math.atan2(Math.sin(t),Math.cos(t));function Te(t){const a=6/t,n={value:0,speed:0,set(o,r=0){n.value=o,n.speed=r},step(o){const r=n.speed+a*n.value,e=Math.exp(-a*o);return n.value=(n.value+r*o)*e,n.speed=(n.speed-a*r*o)*e,Math.abs(n.value)<1e-4&&Math.abs(n.speed)<.002&&n.set(0),n.value}};return n}function fe(t,a){if(t.poseStep==null||!a)return t.step;const n=Math.floor((t.poseStep+5e-4)/Math.PI),o=Math.max(t.poseStep,n*Math.PI+1e-7),r=(n+1)*Math.PI;return Math.min(r-1e-4,o+Math.PI*(t.poseLeadM??0)/a)}const ue=.13,pe=.15,de=16/120,ge=.065,ve=.2,ae=[1.6,2],me=.1;function Se(){const t=new Float64Array(8),a=new Float64Array(8);let n=0,o=0,r=0,e=0;function D(w,d,u,p,S){const g=6/de,l=Math.exp(-g*p);for(let i=0;i<8;i++){const x=i===w?1-u:i===d?u:0,c=t[i]-x,v=a[i]+g*c;t[i]=S?x:x+(c+v*p)*l,a[i]=S?0:(a[i]-g*v*p)*l}return t}function C(w,d,u,p,S,g,l,i,x){const c=+w.moving,v=6/(c?ue:pe),E=Math.exp(-v*u),s=n-c,h=o+v*s;if(n=p?c:c+(s+h*u)*E,o=p?0:(o-v*h*u)*E,p||S)r=e=0;else{const m=d.poseStep==null&&d.ax!=null&&d.az!=null,F=m?d.ax:i/(.132-.036),T=m?d.az:x/(.132-.036),z=Math.min(ge,ve/Math.max(.001,Math.hypot(F,T))),B=1-Math.exp(-u/.04);r+=(F*z-r)*B,e+=(T*z-e)*B}return w.leanX=r*g-e*l,w.leanZ=e*g+r*l,y(n)}return{direction:D,advance:C}}function ze(t,a,n=!1){const o=n?Se():null,r=j.map(x=>{const c=t[x];return Math.hypot(...c.velocity)*c.duration}),e={phase:0,idle:0,amount:0,direction:0,first:"Run",second:"Forward_L",mix:0,moving:!1,change:null,changeTime:0,changeWeight:0,speed:0,distance:0,left:["Start","Stop"].map(x=>({name:x,time:0,part:0,age:0,weight:0})),strideScale:1,leanX:0,leanZ:0,plant:-1};let D,C,w,d=0,u=0,p=0,S=0,g=0,l=0,i=0;return function(c,v,E,s,h,m,F){const T=c.x??0,z=c.z??0,B=T-D,se=z-C;D=T,C=z;const X=h?0:Math.hypot(B,se),P=c.gx??c.vx??0,R=c.gz??c.vz??0,O=Math.hypot(P,R),q=(s>0&&X>1e-5&&X<Math.max(.045,1.8*O*s)?X:O*s)/E,ie=o?F?e.moving?ae[0]:ae[1]:.09:e.moving?.06:.12,I=!m&&O>ie,L=I!==e.moving;if(L&&e.changeWeight>0){const f=e.left[+(e.change==="Stop")];Object.assign(f,{time:e.changeTime,part:e.changeWeight,age:0})}const Z=fe(c,a);e.plant=-1;const N=!h&&L&&i<.25;if(e.moving=I,a){const f=Math.floor(Z/Math.PI);if(s&&!m&&f===w+1&&(e.plant=f%2),(s||h)&&(w=f),h||m)u=S=m?0:P,p=g=m?0:R;else if(s){const b=1-Math.exp(-s/.036),_=1-Math.exp(-s/.132);u+=(P-u)*b,p+=(R-p)*b,S+=(P-S)*_,g+=(R-g)*_}if(o)i=o.advance(e,c,s,h,m,Math.cos(v),Math.sin(v),u-S,p-g);else{const b=(u-S)*.072,_=(p-g)*.072,k=Math.cos(v),M=Math.sin(v);e.leanX=y(b*k-_*M,-.16,.16),e.leanZ=y(_*k+b*M,-.15,.15)}}if(h&&(e.phase=0,e.change=null,e.idle=(c.id||0)*.377%t.Idle.duration,i=I?1:0),I){const f=Math.atan2(P,R),b=s*40*y(O/.45,.15,1),_=y(te(f-d),-b,b);d=o||h||N?f:d+_,e.direction=te(d-v);const k=(e.direction*4/Math.PI+8)%8,M=Math.floor(k),W=(M+1)%8;e.first=j[M],e.second=j[W],e.mix=k-M,o&&(e.weights=o.direction(M,W,e.mix,s,h||N&&i<.02));const H=r[M]+(r[W]-r[M])*e.mix,$=y(O/(E*3.32),.51,1);L&&(e.change=null),N&&(e.phase=.68,e.change=Math.abs(e.direction)<.46?"Start":null),e.speed=O,e.distance+=q,a&&Z>0?((s||h)&&(e.phase=(Z/(2*Math.PI)+.375)%1),e.strideScale=Math.min(1,2*a/(E*H*$))):(e.phase=(e.phase+q/(H*$))%1,e.strideScale=1),e.reach=h||N?$:e.reach+y($-e.reach,-6*s,6*s)}else L&&(e.change=!m&&Math.abs(e.direction)<.6?"Stop":null);(m||h)&&(e.change=null),L&&(l=0),l+=s,e.idle=(e.idle+s)%t.Idle.duration,o||(i=y(i+s/he*(I?1:-1))),e.amount=(o?i:A(i))*(e.reach??1),e.changeWeight=0,e.change==="Start"?(e.changeTime=l*1.57,e.changeWeight=(1-A((l-.074)/.14))*(e.reach??1)):e.change==="Stop"&&(e.changeTime=.19+l*1.77,e.changeWeight=A(l/.11)*(1-A((l-.16)/.11)));for(const f of e.left)f.age+=s,f.weight=m||h?0:f.part*(1-A(f.age/me)),f.weight||(f.part=0);return(l>.27||e.change==="Start"&&l>.214)&&(e.change=null),e}}export{j as D,K as P,we as S,Te as a,ze as b,y as c,Ee as d,A as e,le as f,ce as g,_e as h,ne as i,be as r,Oe as s,te as w};

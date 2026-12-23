import{S as on,W as ys,P as ci,T as li}from"./three.module-ThdhuBBd.js";import{ar as bt,V as Q,cY as da,q as fi,U as ui,a8 as di,e4 as Ms,ab as ma,a9 as aa,a as $e,W as Do,v as Mo,cW as ye,ft as Ie,dt as gt,b as _e,dS as na,cE as zs,fz as Ss,B as Ao,F as Ne,ef as Ba,C as et,dG as mi,em as Gt,D as to,c as Ye,f as pa,dH as Va,dA as ha,dz as sa,S as Nt,A as an,br as pi,g as ks,M as at,d8 as Cs,ao as Ts,ap as Ls,cv as nn,az as Pt,fJ as Pn,L as hi,N as Fn,H as sn,eY as va,cA as vi,eQ as gi,bP as xi,dB as bi,dq as io,ez as Ds,as as wi,bS as As,bW as yi,P as Mi,dg as zi,d3 as _s,dr as Ps,cC as _o,dC as Si,bL as ga,eu as ki,bE as Re,e_ as Yo,dd as Zo,ew as Oe,f7 as Fs,ex as Ci,eK as Ti,bG as Li,d6 as Ee,eB as Di,O as $s,fd as Ai,fe as _i,eh as Rs,eX as Pi,n as Fi,c9 as $i}from"./three.core-ChG_Aowe.js";import{m as rn}from"./BufferGeometryUtils-BEGqQ8ax.js";import{c as zo,b as Is,l as ce,m as Je,o as de,f as ze,h as Te,n as Es,p as cn,t as ft,a as Ri,q as $n,r as Rn,u as ln,i as Bs,w as Ii,x as Ei,y as wt,v as Bi}from"./vesper-bridge-LAu5TH9p.js";import{tier as We,vesperTierSettings as Ua,cinemaTier as In}from"./tier-D6xYN3Cd.js";import{b as Vi,c as Ui,A as ji,e as Ni,i as Gi,P as Oi,f as Wi}from"./light-probes-sh-D6NrRq_x.js";import{R as xt}from"./RoundedBoxGeometry-CVQe7_gd.js";import{w as ja,x as Vs,y as qi,z as Hi,A as Xi,B as Yi,l as Ko,C as Zi,N as Ki,R as Ge,D as Ji,E as Us,F as En,G as Qi,H as js,I as ec,J as tc,K as oc,L as ac,M as nc,O as sc,P as rc,Q as Ns,S as ic}from"./layout-BlzJiZlz.js";import{s as fn}from"./supplies-yybKiYqG.js";import{F as xo,s as _t,a as Ma,C as za,S as Gs,e as cc,G as lc,t as fc,f as uc,b as un,c as dn,w as dc,g as mc}from"./kit-CYmhuw0o.js";import{buildForestCampChests as mn,getForestCampChestLidStates as pn,syncForestCampChests as hn}from"./chests-C1T-VMih.js";import{b as pc,B as hc,F as Bn,c as vc,f as gc,a as xc,m as bc,l as wc}from"./light-chunk-CQOmAVeu.js";import{F as Na}from"./Pass-BqArCsxH.js";import{s as ra,f as Ga,o as yc,a as Mc,b as zc,c as Sc,D as Os,C as Ws,d as qs,F as Fo,N as kc,e as Hs}from"./cinema-passes-BZye0hUW.js";import{HERO_CUT as Oa}from"./camera-cover-Bl4OuLUT.js";import{c as Wa,B as vn,a as oo}from"./biomes-CzvKR0kF.js";const Xs=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),Cc=`
uniform float heatTime, heatScale;
uniform mat4 heatToWorld;
const float molten=64./255.;
const float guardBand=.15;
float clearLava(vec2 uv){
return 1.-smoothstep(.001,.18,abs(texture2D(source,uv).a-molten));
}
vec3 shimmer(vec2 uv,vec4 src,float d){

if(heatScale==0. || abs(src.a-molten)>.001) return src.rgb;


vec3 p=(heatToWorld*vec4(uv*2.-1.,(d-.1)*(2./99.9)-1.,1.)).xyz;
float phase=(p.y-.72*p.z)*(28./12.)-heatTime*2.6;
float wave=sin(phase*2.1+sin(p.x*2.2+heatTime))*.66+.34*sin(phase*4.7);
vec2 flow=vec2(.97*wave,.22*cos(phase+p.x));


vec2 guard=stepUV*(guardBand/worldPixel)*flow/max(length(flow),.001);
float clear=clearLava(uv+guard*.25)*.4+clearLava(uv+guard*.6)*.4+clearLava(uv+guard)*.2;
vec2 tap=uv+flow*stepUV*heatScale*clear;
if(any(lessThan(tap,stepUV)) || any(greaterThan(tap,1.-stepUV)))return src.rgb;
vec4 sampleAt=texture2D(source,tap);
float distanceToEdge=abs(texture2D(depth,tap).r*99.9+.1-d);
if(abs(sampleAt.a-molten)>.001)return src.rgb;
return mix(sampleAt.rgb,src.rgb,smoothstep(.03,guardBand,distanceToEdge));
}`;function Tc(e){e.onBeforeCompile=t=>{t.vertexShader=`attribute float magma; varying float hot;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hot=magma;`),t.fragmentShader=`varying float hot;
`+t.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=mix(1.,.25,hot);`)}}const Lc=new Set(["wall","pillar","gate","door","cell","banner","crate","barrel","chest","rubble","boulder","new:rock","new:landmark","new:grass","bridge-curb"]);function Dc(e,t){const a=t==="snow-drift"?128:Lc.has(t)?64:0;if(!a)return;const s=e.attributes.edgeD.array;for(let o=3;o<s.length;o+=4)s[o]|=a}function Ac(e,t=!1){const a=t?"chip.x":"texture2D(brush,place.xz*vec2(.31,.44)+place.y*.23).r",s=`varying float snowCap;
`;e.vertexShader=s+e.vertexShader.replace("bool across=code>=32.;","snowCap=floor(code/64.); code-=64.*snowCap; bool across=code>=32.;"),e.fragmentShader=s+e.fragmentShader.replace("#include <opaque_fragment>",`
if(snowCap>.5 && abs(paintUV.z-5.)>.1){
vec3 snowNormal=inverseTransformDirection(normal,viewMatrix);
float top=snowNormal.y;
float dune=${a};
float fleck=daub.x*.32+dune*.68-.5;
float cover=smoothstep(.58,.77,top+fleck*.10)*smoothstep(.015,.61,bevel.w)*step(.55,top);
float cold=1.-smoothstep(.12,.85,lampSum*1.35);
float drift=smoothstep(-.18,.14,fleck+(chip.x-.5)*.18);
float facing=.55+.45*max(0.,dot(snowNormal,normalize(vec3(-.52,.84,.27))));
float snowTone=(.73+.24*drift+.03*smoothstep(.22,.34,fleck))*facing;
vec3 snow=vec3(.82,.89,.95)*snowTone;
outgoingLight=mix(outgoingLight,max(outgoingLight,snow),cover*cold);


if(snowCap>1.5){
vec3 shoulder=mix(vec3(.12,.21,.37),vec3(.59,.72,.85),smoothstep(-.28,.84,top));
outgoingLight=max(outgoingLight,shoulder*(.87+.13*drift)*cold);
}
}
#include <opaque_fragment>`)}const _c={value:0},Pc={value:new Q},Fc={value:0},$c=`
float windPhase(vec2 p, float t) { return dot(p, vec2(.56,.19)) - 1.8*t; }
float gust(vec2 p, float t) {
float wave = windPhase(p,t);
return .62*sin(wave) + .38*sin(1.83*wave + .46*p.y + .61*t);
}
float windDrift(vec2 p, float t) {
float wave = windPhase(p,t);
return .344*cos(wave) + .142*cos(1.83*wave + .46*p.y + .61*t);
}`;function Rc(e,t,a){const s=e.attributes.position,o=new Int8Array(s.count);if(t.userData.flagstone)o.fill(-127);else if(t.userData.damp)o.fill(-16-Math.round(44*t.userData.damp));else if(t.userData.blade){const n=t.parent.matrixWorld.elements[13]-a.matrixWorld.elements[13];for(let i=0;i<o.length;i++)o[i]=Math.round(127*Math.min(1,Math.max(0,(s.getY(i)-n-.025)*2)))}e.setAttribute("weather",new bt(o,1,!0))}function Ic(e,t){e.uniforms.weatherTime=_c,e.uniforms.visitor=Pc,e.uniforms.moving=Fc;const a=`varying float surfaceWeight; uniform float weatherTime, moving;
`;e.vertexShader=a+$c+`
attribute float weather;
uniform vec3 visitor;
`+e.vertexShader.replace("#include <begin_vertex>",`
#include <begin_vertex>
surfaceWeight = weather;
if (weather > 0. && moving > .5) {
vec3 p = (modelMatrix*vec4(position,1.)).xyz;
vec3 delta = p - visitor;
vec2 push = delta.xz * (1. - smoothstep(.22,1.,length(delta))) * .64;
vec2 wind = vec2(.104,.035) * gust(p.xz,weatherTime);
transformed.xz += weather * (wind + push);
transformed.y -= weather * dot(push,push)*1.6;
}
`),e.fragmentShader=a+`

float cliffFog(vec3 point, float vertical, float clockTime) {
float below = clamp(.8 - point.y, 0., 6.);
float drift = .17 * sin(dot(point.xz,vec2(.34,.18)) - .37*clockTime);
float opticalDepth = .19 * (exp2(.98*below)-1.) * (1.+drift) / max(.35,abs(vertical));
return 1.-exp(-opticalDepth);
}
`+e.fragmentShader.replace("#include <opaque_fragment>",`
if (surfaceWeight > 0.) {

float through = max(0.,-dot(N,L));
outgoingLight += surfaceWeight*vec3(.045,.22,.085)*(.52+.48*through);
}

if (surfaceWeight < -.1 && surfaceWeight > -.5) {
float damp = (-surfaceWeight * 127. - 16.) / 44.;
float shelter = 1. - smoothstep(.16,.9,bevel.w);
float patchiness = abs(fract(dot(place, vec3(.19,.17,-.26))) - .5) * 2.;
${t?"":"patchiness += .17*sin(dot(place,vec3(4.7,2.2,5.1))) + .35*(chip.r-.5);"}
float wetness = .42*damp + .20*shelter + .26*patchiness + .56*grain;
float mud = smoothstep(.38,.8,wetness) * damp;
float growth = smoothstep(.55,.78,wetness + .16*max(N.y,0.)) * smoothstep(-.52,0.,N.y);
outgoingLight *= mix(vec3(1.),vec3(.9,.85,.78),mud);
float value = dot(outgoingLight,vec3(.22,.70,.08));
outgoingLight = mix(outgoingLight, value*vec3(.65,1.15,.84), .55*growth);
}
if (surfaceWeight < -.5) {
vec2 grid = mat2(.93,.37,-.37,.93) * place.xz * vec2(.25,.31) + vec2(.17,.63);
vec2 cell = floor(grid);
float seed = fract(sin(dot(cell,vec2(12.7,71.3))) * 417.39);
vec2 q = fract(grid) - .5;
q += (vec2(fract(seed*9.),fract(seed*5.3))-.5)*.18;
q.x += (fract(seed*14.)-.5)*1.24*q.y;
float basin = length(q*vec2(1.,1.+.78*fract(seed*7.)));
float lobes = sin(24.*q.x+seed*7.+q.y*17.)+.6*sin(32.*q.y-q.x*9.);
vec2 border = abs(fract(grid)-.5);
float depth = mix(-.15,.29,smoothstep(.14,.95,seed)) - basin + .092*grain + .044*lobes;
depth -= .28*smoothstep(.405,.50,max(border.x,border.y));
float wet = smoothstep(-.046,.008,depth);
float pool = smoothstep(.002,.018,depth);
float phase = fract(.32*weatherTime + fract(seed*18.));
float radius = length(q*vec2(1.,.80));
float ring = 1.-smoothstep(.002,.011,abs(radius-.23*phase));
${t?"":"ring += .45*(1.-smoothstep(.002,.009,abs(radius+.031-.23*phase)));"}
ring *= moving * smoothstep(.01,.08,phase)*(1.-smoothstep(.16,.52,phase));
vec3 gleam = mix(vec3(.125,.235,.30),vec3(.61,.33,.092),clamp(inkLamp,0.,1.));
float glimmer = smoothstep(.37,.84,daub.g + .1*sin(place.z*13.+weatherTime*1.6));
outgoingLight *= mix(vec3(1.),vec3(.56,.68,.77),wet);
outgoingLight += pool*gleam*(.125 + .27*glimmer + .69*ring);
outgoingLight += gleam*.22*(1.-smoothstep(.002,.011,abs(depth-.012)));
}
#include <opaque_fragment>
`)}const fo=2;function Ec(e){if(e.length<12||e.length>255)return null;const t=e.map(({at:r,room:u})=>{const d=r.w*Math.sqrt(3.6)+.001,[g,p,m,v]=u??[-1/0,-1/0,1/0,1/0];return[Math.floor(Math.max(r.x-d,g-.381)/fo),Math.floor(Math.max(r.z-d,p-.381)/fo),Math.floor(Math.min(r.x+d,m+.381)/fo),Math.floor(Math.min(r.z+d,v+.381)/fo)]}),a=Math.min(...t.map(r=>r[0])),s=Math.min(...t.map(r=>r[1])),o=Math.max(...t.map(r=>r[2]))-a+1,n=Math.max(...t.map(r=>r[3]))-s+1;if(!(o>0&&n>0&&o<=128&&n<=128))return null;const i=new Uint8Array(o*n),l=r=>t.forEach(([u,d,g,p],m)=>{for(let v=d;v<=p;v++)for(let M=u;M<=g;M++)r((v-s)*o+M-a,m)});l(r=>i[r]++);const c=Math.ceil(Math.max(...i)/4);if(!c||c>3||c*4>=e.length)return null;const f=new Uint8Array(i.length*c*4);return i.fill(0),l((r,u)=>{f[r*c*4+i[r]++]=u+1}),{left:a,bottom:s,cols:o,rows:n,slots:c,data:f,step:fo}}function Bc(e,t){return e?`
    ivec2 tile = ivec2(floor(place.xz / ${e.step}.0)) - ivec2(${e.left},${e.bottom});
    tile = clamp(tile,ivec2(0),ivec2(${e.cols-1},${e.rows-1}));
    ivec4 ids = ivec4(0);
    for(int slot=0;slot<${e.slots*4};slot++){
      if((slot & 3)==0)
        ids = ivec4(texelFetch(lampTiles,ivec2(tile.x*${e.slots}+slot/4,tile.y),0)*255.+.5);
      int i = ids[slot & 3]-1;
      if(i<0) break;`:`for(int i=0;i<${t};i++){`}const Ys=.48,Vc=.38,Uc=.42,jc=64,Nc=new Set(["wall","door","gate","cell","alcove"]),Gc=new Set(["stairs","modular-stairs","bridge","bridge-curb"]),Oc=new Set(["pillar","barrel","crate","brazier","lantern","lamp","chest","seam","rubble","banner","prop","bones","chains","grass","frost-shrine","slag-crucible"]),bo=e=>Math.max(0,Math.min(1,e)),Wc=Math.round(255*Uc);function qc(e,t,a,s,o,n,i){let l=s;for(;!l.userData.pieceKind&&l!==a&&l.parent;)l=l.parent;l.userData.pieceKind?e.kit2=!0:l=s;let c=t.get(l);c===void 0&&(c=t.size,t.set(l,c));const f=l.userData.pieceKind??s.userData.kind??"ground",r=s.userData.kind==="snow-drift"?"snow":s.userData.blade?"blade":s.userData.aoRole,u={kind:f,pieceId:c,aoRole:r,start:n,count:o.attributes.position.count,box:null,run:null};if(r==="tread"||r==="scuff"){const d=(i??s.matrixWorld).elements;u.run={x:d[8],z:d[10],center:d[8]*d[12]+d[10]*d[14]}}e.push(u)}function Hc(e,t,a){let s=1/0,o=1/0,n=1/0,i=-1/0,l=-1/0,c=-1/0;for(let f=t*3;f<a*3;f+=3){const r=e[f],u=e[f+1],d=e[f+2];s=Math.min(s,r),o=Math.min(o,u),n=Math.min(n,d),i=Math.max(i,r),l=Math.max(l,u),c=Math.max(c,d)}return{x0:s,y0:o,z0:n,x1:i,y1:l,z1:c}}const Zs=(e,t)=>e<<16|t&65535;function $o(e,t,a,s=!1){const o=t.wall?Ys:Vc,n=(a.x1-a.x0)/2,i=(a.z1-a.z0)/2,l={piece:t,radius:o,x:a.x0+n,z:a.z0+i,hx:n,hz:i,bevel:Math.min(n,i,s?1/0:t.wall?.04:.12)};for(let c=Math.floor((a.x0-o)/2);c<=Math.floor((a.x1+o)/2);c++)for(let f=Math.floor((a.z0-o)/2);f<=Math.floor((a.z1+o)/2);f++){const r=Zs(c,f);e.has(r)||e.set(r,[]),e.get(r).push(l)}}function Xc(e,t){const a=[],s=new Map;for(const o of e){const{kind:n,pieceId:i,aoRole:l}=o;let c=a[i];if(c||(c=a[i]={kind:n,wall:Nc.has(n),prop:Oc.has(n),stair:Gc.has(n),x0:1/0,y0:1/0,z0:1/0,x1:-1/0,y1:-1/0,z1:-1/0,base:null,feet:[],nearby:[]}),l==="snow"||c.stair)continue;if(n==="edge"){for(let r=o.start*3+1,u=(o.start+o.count)*3;r<u;r+=3)c.y0=Math.min(c.y0,t[r]),c.y1=Math.max(c.y1,t[r]);continue}const f=Hc(t,o.start,o.start+o.count);if(o.box=f,c.x0=Math.min(c.x0,f.x0),c.y0=Math.min(c.y0,f.y0),c.z0=Math.min(c.z0,f.z0),c.x1=Math.max(c.x1,f.x1),c.y1=Math.max(c.y1,f.y1),c.z1=Math.max(c.z1,f.z1),l==="plinth"&&(c.base=f),(l==="pier"||c.wall&&n!=="wall")&&c.feet.push(f),c.prop&&l!=="blade"&&f.y1-f.y0>=.09){const r=c.base;(!r||f.y0<r.y0-.07||f.y0<=r.y0+.07&&Vn(f)>Vn(r))&&(c.base=f)}}for(const o of a)if(o.kind==="wall"){$o(s,o,o.base??o);for(const n of o.feet)$o(s,o,n,!0)}else if(o.wall)for(const n of o.feet)n.y0<=o.y0+.12&&n.y1>o.y0+.14&&$o(s,o,n);else o.base&&o.kind!=="grass"&&$o(s,o,o.base,o.kind!=="chest"&&o.kind!=="crate");for(const o of a)if(!(o.stair||o.kind==="edge"||o.kind==="ground"||!s.size))for(let n=Math.floor(o.x0/2);n<=Math.floor(o.x1/2);n++)for(let i=Math.floor(o.z0/2);i<=Math.floor(o.z1/2);i++){const l=s.get(Zs(n,i));if(l)for(const c of l)c.piece===o||!Ks(o,c)||o.nearby.includes(c)||o.wall&&c.piece.wall&&Un(o)===Un(c.piece)||o.nearby.push(c)}return a}const Vn=e=>(e.x1-e.x0)*(e.z1-e.z0),Un=e=>e.x1-e.x0>e.z1-e.z0;function Ks(e,t){return e.x1>=t.x-t.hx-t.radius&&e.x0<=t.x+t.hx+t.radius&&e.z1>=t.z-t.hz-t.radius&&e.z0<=t.z+t.hz+t.radius&&e.y1+.13>=t.piece.y0&&e.y0+.04<t.piece.y1}function Yc(e,t,a,s,o,n,i,l){let c=0,f=0;for(let u=0;u<e.length;u++){const d=e[u],g=d.piece;if(g.y0>a+.13||g.y1<=a+.04)continue;const p=d.x-t,m=d.z-s;if(n<.5&&p*o+m*i<=.05)continue;const v=Math.abs(p)-d.hx,M=Math.abs(m)-d.hz;if(v>=d.radius||M>=d.radius)continue;const x=Math.max(0,v+d.bevel),h=Math.max(0,M+d.bevel),T=bo(1-(Math.sqrt(x*x+h*h)-d.bevel)/d.radius),k=T*T*(3-2*T)*(g.wall?.81:.74);v>M?c=Math.max(c,k):f=Math.max(f,k)}const r=Math.max(c,f)+.18*Math.min(c,f);return l-Math.max(0,l-108)*r}function Zc(e,t,a,s,o,n){const i=1/Math.max(.1,n.y1-n.y0);for(let l=s;l<o;l++){const c=l*3+1,f=a[c],r=n.y1-t[c],u=r*i;if(f<-.2)e[l]=133;else if(f>.5)e[l]=248-66*u;else{const d=Math.max(0,1-Math.abs(r-.19)/.18);e[l]=225-81*d-68*u}}}function Kc(e,t,a,s,o,n){let i=1/0,l=-1/0;for(let r=s*3+1;r<o*3;r+=3)i=Math.min(i,t[r]),l=Math.max(l,t[r]);const c=(i+l)/2,f=n.run;for(let r=s;r<o;r++){const u=r*3,d=a[u+1];if(d>.45){const g=f&&t[u]*f.x+t[u+2]*f.z>f.center;e[r]=g?n.aoRole==="scuff"?191:163:249}else d<-.45?e[r]=142:e[r]=t[u+1]<c?Wc:232}}function Jc(e,t,a,s,o,n,i){const l=bo(1-(a-e.y0)/Ys),c=n<.35?bo(1-Math.abs(e.y1-a-.29)/.19):0;let f=246-115*l*l-46*c;if(n<-.25&&(f=Math.min(f,124)),e.kind==="cell"||e.kind==="alcove"){const r=o*(e.x0+e.x1-2*t)+i*(e.z0+e.z1-2*s);f-=Math.max(0,f-123)*bo(r)*(.7-.17*(a-e.y0))}return f}function Qc(e,t,a){const s=bo(1-(t-e.y0)/.3),o=a<-.2?147:a<.55?225:247;return o-(o-121)*s*s}function el(e,t,a){t.attributes.normal||t.computeVertexNormals();const s=t.attributes.position.array,o=t.attributes.normal.array,n=new Uint8Array(t.attributes.position.count),i=Xc(e,s),l=[];for(const c of e){const f=i[c.pieceId],r=c.start,u=r+c.count;if(c.aoRole==="snow")for(let d=r;d<u;d++)n[d]=o[d*3+1]<-.15?165:246;else if(f.kind==="edge")Zc(n,s,o,r,u,f);else if(f.stair)Kc(n,s,o,r,u,c);else{l.length&&(l.length=0);for(const d of f.nearby)Ks(c.box,d)&&l.push(d);if(!l.length&&(c.aoRole==="slab"||c.aoRole==="seal"||c.aoRole==="bed")){n.fill(c.aoRole==="bed"?146:250,r,u);continue}for(let d=r;d<u;d++){const g=d*3,p=s[g],m=s[g+1],v=s[g+2],M=o[g+1];let x;f.wall?x=Jc(f,p,m,v,o[g],M,o[g+2]):f.prop?x=Qc(f,m,M):c.aoRole==="bed"||!c.aoRole&&f.y1-m>.0045?x=146:x=250,l.length&&M>-.5&&(x=Yc(l,p,m,v,o[g],M,o[g+2],x)),n[d]=Math.max(jc,Math.round(x))}}}return n}function tl(e,t){return t.setAttribute("pigment",new bt(el(e,t),1,!0)),t.userData.baked=!0,t.userData.proceduralAO=!0,t}const Js=new Set([5517384,8800564,9918520,7487542,11365448,9129015,6304058,9721144,7815734,9064248,9983810,3875353,9064768,3880274,8933447,2760742,8738111]),Qs=new Set([15053704,15058614,15841676,16763537,14917240,16774091]),jn=new Set([9425908,11066610,9682908,10997222,8696531,11126236,14218495,8308991,13033712,11126492,14546687,6921411,2974864,5807048]),er=new Set([10114100,12087356,14522451,11623221,16757831,16767623,4416635,3227732,11452609,4411747,12418371,2902627]),Nn={leather:0,steel:1,wood:2,skin:3,cloth:4,ice:5,brass:6,bone:7},ol=new Set([12354888,15842919,12620358,12950352,12618308,11565628,13867592,15315039,16767623,16757831,11623221,12418371,8014374,14522451,10114100,12087356]),al=new Set([5584705,3417913,2300715,7622724,8738111,11764053,9593929,10055755,6962476,9524536,10182711,2759972,2760999,1971740,5714746,7423029,9983810,8477778,9529680,8472370]),nl=new Set([15259306,14666663,11576467,15983293]),sl=new Set([9425908,11066610,15004667,2266516,3778987,9682908,10997222]);function rl(e,t,a){return a&&a in Nn?Nn[a]:ol.has(e)?6:sl.has(e)?5:t||er.has(e)?1:nl.has(e)?7:al.has(e)?0:Js.has(e)?2:Qs.has(e)?3:4}const Rt=[new Q,new Q,new Q],Gn=new Q,On=new Q,yt=new Q;function il(e,t,a=!1,s=!1,o=!1,n=null,i=!1){const l=e.attributes.position,c=new Uint8Array(l.count*4);if(o){c.fill(255);const v=!a&&jn.has(t)?5:6;for(let M=3;M<c.length;M+=4)c[M]=v;e.setAttribute("edgeD",new bt(c,4,!0));return}const f=Is&&a,r=f?rl(t,s,n):s||er.has(t)?1:Js.has(t)?2:Qs.has(t)?3:jn.has(t)?5:a||t===3108723||t===14207392?4:0;r===2&&e.computeBoundingBox();const u=r===2?e.boundingBox.getSize(new Q):null,d=new Map,g=new Map,p=[],m=a?2:8;for(let v=0;v<l.count;v+=3){for(let z=0;z<3;z++){const b=Rt[z].fromBufferAttribute(l,v+z),w=Math.imul(Math.round(b.x*1e5),73856093)^Math.imul(Math.round(b.y*1e5),19349663)^Math.imul(Math.round(b.z*1e5),83492791);d.has(w)||d.set(w,d.size),p[z]=d.get(w)}Gn.subVectors(Rt[1],Rt[0]),On.subVectors(Rt[2],Rt[0]),yt.crossVectors(Gn,On);const M=yt.length();yt.normalize();const x=Math.abs(yt.x),h=Math.abs(yt.y),T=Math.abs(yt.z),k=h>Math.max(x,T)?0:x>T?1:2;if(i){for(let z=0;z<3;z++){const b=(v+z)*4;c[b]=c[b+1]=c[b+2]=255,c[b+3]=r+8*k}continue}for(let z=0;z<3;z++){const b=(z+1)%3,w=(z+2)%3,y=Math.min(p[b],p[w])*l.count+Math.max(p[b],p[w]),S=g.get(y),P=v*4+z,$=f?r===4||r===3?.62:r===0||r===7?.8:.9:r===4||r===3?.59:.912;if(S&&yt.dot(S.normal)>$)for(let C=0;C<12;C+=4)c[P+C]=c[S.offset+C]=255;else{const C=M/(Rt[b].distanceTo(Rt[w])||1);c[P+4*z]=Math.min(255,Math.round(255*Math.sqrt(C/m))),S||g.set(y,{offset:P,normal:yt.clone()})}const U=u&&(k===0?u.x>u.z:k===1?u.z>u.y:u.x>u.y);c[(v+z)*4+3]=r+8*k+(U?32:0)}}e.setAttribute("edgeD",new bt(c,4,!0))}function cl(e,t,a,s=null){const o=e.attributes.position.count,n=new Float32Array(o*4);if(t&&t.weights&&(t.rgb||t.color!=null)){const i=t.rgb??(a?a(t.color).color.toArray():[t.color.r,t.color.g,t.color.b]),l=t.weights,c=s&&s.count===o&&l.length!==o;for(let f=0;f<o;f++){const r=c?s.getX(f):f,u=r<l.length?l[r]:0,d=f*4;n[d]=i[0],n[d+1]=i[1],n[d+2]=i[2],n[d+3]=u}}e.setAttribute("aBlend",new bt(n,4))}const ll={};function fl(e,t=!1){if(!zo)return e;if(e.userData.proceduralAO&&e.attributes.pigment)return e.userData.baked=!0,e;const{array:a,count:s}=e.attributes.position;let o=t?1:0;const n=Math.max(1,Math.floor(a.length/256));for(let f=0;f<a.length;f+=n)o=Math.imul(o^Math.round(a[f]*1e3),16777619);const i=(t?"a":"s")+s+"-"+(o>>>0);e.userData.bake=i;const l=new Uint8Array(s),c=ll[i];if(e.userData.baked=!!c,c){const f=atob(c);for(let r=0;r<s;r++)l[r]=f.charCodeAt(r)}else l.fill(255);return e.setAttribute("pigment",new bt(l,1,!0)),e}const ul=`
vec2 stoneOffset(vec2 id) {
vec3 p=fract(id.xyx*vec3(.1031,.1030,.0973));
p+=dot(p,p.yzx+33.33);
return fract((p.xx+p.yz)*p.zy);
}
vec4 stoneDaub(sampler2D atlasMap, vec2 uv) {

vec2 dx=dFdx(uv), dy=dFdy(uv);
if(surfaceWeight>=-.1) return textureGrad(atlasMap,uv,dx,dy);
vec2 tile=uv*.73;
vec2 cell=floor(tile), f=fract(tile);
float d=1.-f.x-f.y;
vec3 w=vec3(abs(d),min(f.x,1.-f.y),min(f.y,1.-f.x));
vec4 a=textureGrad(atlasMap,uv+stoneOffset(cell+vec2(step(d,0.))),dx,dy);
vec4 b=textureGrad(atlasMap,uv+stoneOffset(cell+vec2(1.,0.)),dx,dy);
vec4 c=textureGrad(atlasMap,uv+stoneOffset(cell+vec2(0.,1.)),dx,dy);

vec4 pigment=w.x*a+w.y*b+w.z*c;
return clamp(.5+(pigment-.5)*inversesqrt(dot(w,w)),0.,1.);
}
`,dl=`
float stoneVisibility(vec3 n, vec3 lightDir, vec4 daub) {
if(surfaceWeight>=-.1) return 1.;

vec3 an=abs(n);
vec2 sun=an.y>max(an.x,an.z)?lightDir.xz:an.x>an.z?lightDir.zy:lightDir.xy;
float uphill=dot(daub.gb-.5,sun);
float elevation=max(dot(n,lightDir),0.);
float ridge=smoothstep(.012,.085,uphill);
float hollow=1.-smoothstep(.32,.56,daub.r);
return 1.-.16*ridge*hollow*(1.-elevation);
}
`,tr=128,ml=.36,pl=[.48,.86],hl=.42,Wn=.88,vl=[.72,.94,1],qn=.5,gl=[.14,.66,.78],xl=3,bl=.35,wl=.34,Jo=e=>e<0?0:e>1?1:e,Sa=(e,t,a)=>{const s=Jo((a-e)/(t-e));return s*s*(3-2*s)},Ot=(e,t,a)=>e+(t-e)*a;function yl(e,t,a,s){const n=(((Math.imul(a+17,374761393)^Math.imul(s+31,668265263))>>>0&255)/255-.5)*.018,i=Math.sin(e*11.5+t*4.2)*.032,l=Math.cos(e*23-t*15.5)*.018;return i+l+n}function Ml(e=tr){const t=new Uint8Array(e*e*4),a=[.16,.34,.52],s=[.44,.76,.94],o=[.8,.94,.99];for(let i=0;i<e;i++){const l=(i+.5)/e*2-1;for(let c=0;c<e;c++){const f=(c+.5)/e*2-1,r=yl(f,l,c,i),u=l*.78-f*.48+r,d=Sa(-.04,.05,u),g=Sa(.32,.41,u),p=Math.hypot((f+.36)*1.15,(l-.46)*1.55),m=Sa(.34,.18,p+r*.6),v=Math.max(g,m);let M=Ot(a[0],s[0],d),x=Ot(a[1],s[1],d),h=Ot(a[2],s[2],d);M=Ot(M,o[0],v),x=Ot(x,o[1],v),h=Ot(h,o[2],v);const T=(i*e+c)*4;t[T]=Math.round(Jo(M)*255),t[T+1]=Math.round(Jo(x)*255),t[T+2]=Math.round(Jo(h)*255),t[T+3]=255}}const n=new da(t,e,e,fi,ui);return n.wrapS=n.wrapT=di,n.minFilter=Ms,n.magFilter=ma,n.generateMipmaps=!0,n.needsUpdate=!0,n}let zl=null;function Sl(){return zl??=Ml(tr)}const kl={value:1},Cl={value:new URLSearchParams(globalThis.location?.search).get("sss")==="0"?0:1};function or(e){const t=Math.max(1,e?.exposure??1),a=Math.max(1,...e?.tint??[1,1,1]),s=Math.min(1,...e?.gamma??[1,1,1]),o=(e?.bloom??0)*4,n=(e?.warmAmount??0)*.5,i=Math.min(Wn-.1,.78),l=Math.pow(Math.max(.1,i-n)/a,1/s),c=Math.max(.45,Math.min(.95,l/t-o));return{lumaCap:Math.min(c,Wn*.94/t),peakCap:c}}const Tl=`
vec2 folds=abs(fract(vec2(dot(shardUV,vec2(.79,.38)),dot(shardUV,vec2(-.41,1.13))))-.5);
float fault=folds.x+.43*folds.y-.35;
float branch=abs(folds.y-.21+.57*fault);
float vein=max(1.-smoothstep(.006,.065,abs(fault)),
(1.-smoothstep(.0,.047,branch))*(1.-smoothstep(.02,.23,abs(fault))));
float facet=smoothstep(-.04,.04,fault)*(.5+.5*smoothstep(.17,.25,folds.y));
vec3 throughIce=mix(vec3(.07,.32,.29),vec3(.49,.91,.88),facet);
throughIce=mix(throughIce,vec3(.95,1.,1.),vein);
float scatter=min(1.,.22+.65*wrapSide+.75*backTrans+.34*facet+.56*vein);`;function Ll({ink:e=!1,grade:t}={}){const[a,s,o]=gl,n=e?"*(1.-clamp(creaseDark,0.,.8))":"",i=(1+qn).toFixed(2),l=`
float sssNdl=dot(N,L);
float sssWrapL=clamp((sssNdl+${qn.toFixed(2)})/${i},0.,1.);
float wrapSide=clamp(sssWrapL-max(sssNdl,0.),0.,1.);
float edgeDist=min(bevel.x,min(bevel.y,bevel.z));
float thinEdge=1.-smoothstep(0.,.38,edgeDist);
float thickness=.35+.65*thinEdge;
float backDot=clamp(dot(V,-normalize(L+N*${bl.toFixed(2)})),0.,1.);
float backTrans=backDot>1e-4?pow(backDot,${xl.toFixed(2)}):0.;
vec2 shardUV=paintUV.xy*vec2(2.65,1.72);
${Tl}
vec3 innerIce=outgoingLight*throughIce+vec3(${a.toFixed(2)},${s.toFixed(2)},${o.toFixed(2)})*scatter*${wl.toFixed(2)};
outgoingLight=mix(outgoingLight,innerIce,thickness*(.45+.55*ao)${n});`;if(!t)return`
        if(iceSss>.5&&up<.97){${l}
        }`;const{lumaCap:c,peakCap:f}=or(t);return`
      if(ice&&iceLight>.5&&iceSss>.5&&up<.97){${l}
float iceLum=dot(outgoingLight,vec3(.22,.70,.08));
float icePeak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float iceScale=min(1.,min(${c.toFixed(4)}/max(iceLum,1e-4),${f.toFixed(4)}/max(icePeak,1e-4)));
outgoingLight*=iceScale;
}`}function Hn({ink:e=!1,grade:t}={}){const[a,s]=pl,[o,n,i]=vl,{lumaCap:l,peakCap:c}=or(t),f=e?"*(1.-clamp(creaseDark,0.,.8))":"";return`
if(ice&&iceLight>.5&&(iceGloss>.5||iceSss>.5)){
if(iceGloss>.5){
vec3 nView=normalize((viewMatrix*vec4(N,0.)).xyz);
vec3 mc=texture2D(iceMatcap,clamp(nView.xy*.5+.5,.01,.99)).rgb;
float fStep=smoothstep(${a.toFixed(2)},${s.toFixed(2)},1.-clamp(dot(N,V),0.,1.));
float iceVis=(.45+.55*ao)*(.40+.60*lit)${f};
outgoingLight=mix(outgoingLight,mc,${ml.toFixed(2)}*iceVis);
outgoingLight+=vec3(${o.toFixed(2)},${n.toFixed(2)},${i.toFixed(2)})*fStep*${hl.toFixed(2)}*(.45+.55*ao)*(.55+.45*lit)${f};
        }${Ll({ink:e})}
float iceLum=dot(outgoingLight,vec3(.22,.70,.08));
float icePeak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float iceScale=min(1.,min(${l.toFixed(4)}/max(iceLum,1e-4),${c.toFixed(4)}/max(icePeak,1e-4)));
outgoingLight*=iceScale;
}`}const Dl={value:$n==="a"?0:$n==="c"?2:1},Xn=.1,Al=.45,_l=Je?`
if(tag<.5 && N.y>.52){
float worn=smoothstep(.32,.67,daub.r+.24*(chip.r-.5));
float polish=smoothstep(.48,.69,daub.g+.16*(chip.g-.5))*worn;
vec3 tint=mix(vec3(${Je.stone}),vec3(1.),fireLift);
base*=mix(.76,1.21,worn)*tint;
base+=polish*ao*mix(vec3(${Je.shade}),vec3(${Je.glint})*.11,fireLift);
      }`:"",Pl=de.map==="ice_dungeon"?`
vec3 rime=base*coverRatio+vec3(.032,.073,.094)*ao*(.5+chip.r);
base=mix(base,min(rime,vec3(.23,.35,.45)),hBlend);
base+=vec3(.034,.063,.074)*lip*ao;`:de.map==="lava_dungeon"?`
float heat=smoothstep(.46,.70,vBlend.a+drift+.8*(daub.r-.5));
base=mix(base,base*coverRatio*.78,hBlend);
base+=vec3(.56,.081,.008)*heat*slabEdge*slabEdge*hBlend*(.35+.9*chip.r);
base+=vec3(.032,.021,.016)*lip*ao;`:`
vec3 damp=base*mix(vec3(1.),coverRatio,.72);
float moss=smoothstep(.95,1.32,coverRatio.g/max(.1,coverRatio.r));
damp+=mix(vec3(.013,.008,.004),vec3(.011,.039,.018),moss)*ao*(.6+chip.r);
base=mix(base,damp,hBlend)+vec3(.016,.024,.008)*lip*ao;`,Yn=`
if(vBlend.a>0.004){
float joint=min(bevel.x,min(bevel.y,bevel.z));


vec2 gust=abs(fract(mat2(.46,-.32,.26,.81)*paintUV.xy+daub.rb*.24)-.5);
float drift=dot(gust-vec2(.30),vec2(.60,.38));
float slabEdge=1.-smoothstep(0.,.11+.11*vBlend.a,joint);
float relief=.5+1.65*(daub.r-.5)+.62*(chip.r-.5);
float heightMask=mix(relief,slabEdge,${Al.toFixed(2)})+drift;
float hBlend=smoothstep(1.-vBlend.a-${Xn.toFixed(2)},1.-vBlend.a+${Xn.toFixed(2)},heightMask);
float lip=4.*hBlend*(1.-hBlend)*smoothstep(.36,.63,daub.g);
vec3 coverRatio=clamp(vBlend.rgb/max(diffuseColor.rgb,vec3(.04)),vec3(.25),vec3(2.5));
${Pl}
      }`;function Fl(){const t=new Float32Array(262144);let a=764;function s(){return a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296}const o=(l,c)=>(l&511)+512*(c&511);for(const[l,c,f]of[[380,42,.18],[1650,17,.15],[4900,7,.113],[18e3,2,.093]])for(let r=0;r<l;r++){const u=s()*512|0,d=s()*512|0,g=(s()-.5)*f,p=c*(.45+.55*s()),m=s()*.67-.52;for(let v=-Math.ceil(p);v<p;v++){const M=p*(.28-.18*Math.abs(v/p));for(let x=-Math.floor(M);x<=M;x++){const h=o(u+v,d+x+Math.round(v*m));t[h]=t[h]*.87+g*(1-.54*Math.abs(x/M))}}}const n=new Uint8ClampedArray(512*512*4);for(let l=0;l<t.length;l++){const c=l%512,f=l>>9;n.set([128+t[l]*505,128+488*(t[o(c+1,f)]-t[l]),128+488*(t[o(c,f+1)]-t[l]),255*s()],l*4)}const i=new da(new Uint8Array(n.buffer),512,512);return i.wrapS=i.wrapT=aa,i.minFilter=Ms,i.magFilter=ma,i.generateMipmaps=!0,i.needsUpdate=!0,i}let $l;function Rl(){return de.map==="dungeon"?`
outgoingLight+=diffuseColor.rgb*vec3(.074,.104,.151)*ao*(1.-.52*contrast)
+vec3(.004,.006,.011)*up*(1.-.48*contrast);`:de.map==="lava"?`

vec3 fill=vec3(.072,.073,.089)*(.46+.54*up)*ao*(1.-smoothstep(.055,.245,lum));
float ash=1.-contrast/1.5;
outgoingLight+=fill*mix(vec3(.06,.025,.18),vec3(1.),ash*ash);
outgoingLight+=contrast*diffuseColor.rgb*vec3(.06,.036,.082)*ao;`:`

outgoingLight+=contrast*vec3(.006,.009,.017)*ao*(1.-smoothstep(.0,.11,lum));`}function Il(){const e=de.map==="dungeon",t=de.map==="lava_dungeon"||de.map==="ice_dungeon";return`
vec3 shIrr=evalProbeSH(N)*uProbeOn;
vec3 shUnder=shIrr*fresnel*max(0.,-N.y)*(.32+.36*ao);
${e?"outgoingLight=outgoingLight*1.47+diffuseColor.rgb*(vec3(.04,.045,.055)+shIrr*.90)+vec3(.012,.022,.042)*up*uProbeOn+shUnder;":t?`outgoingLight=outgoingLight*${Te?"1.16":"1.46"}+diffuseColor.rgb*(${Te?"vec3(.03,.035,.04)":"vec3(.04,.045,.055)"}+shIrr*.90)+vec3(.010,.016,.028)*up*uProbeOn+shUnder;`:"outgoingLight+=diffuseColor.rgb*shIrr*.75+shUnder*.6;"}
outgoingLight+=evalPracticalLights(vWorldPos,N,V,diffuseColor.rgb);
{
float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float over=max(0.,peak-.86);
if(over>0.) outgoingLight*=1.-over*over/((over+.28)*peak);
}`}const Zn=`
float top=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float over=max(0.,top-.76);
outgoingLight*=1.-min(1.,contrast)*over*over/((over+.24)*max(.76,top));`,ar=`
#ifdef LIVE_CONTRAST
uniform float contrast;
#else
const float contrast=${ce.contrast.toFixed(6)};
#endif
`,go=new Set;function El(e){if(go.size){go.add(e);for(const t of go)t.defines={...t.defines,LIVE_CONTRAST:1},t.needsUpdate=!0;go.clear()}}function Bl(){const e=de.map==="dungeon",t=de.map==="lava_dungeon",a=de.map==="ice_dungeon";return`
float tag=paintUV.z;
bool leather=tag<.5,steel=abs(tag-1.)<.1,wood=abs(tag-2.)<.1,skin=abs(tag-3.)<.1;
bool cloth=abs(tag-4.)<.1,ice=abs(tag-5.)<.1,brass=abs(tag-6.)<.1,bone=tag>6.5;
float optA=1.-clamp(charStyle,0.,1.);
float optB=1.-abs(charStyle-1.);
float optC=clamp(charStyle-1.,0.,1.);
vec3 N=inverseTransformDirection(normal,viewMatrix);
vec3 V=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
vec3 L=normalize(${ze?Te?"vec3(-23.,25.,8.)":"vec3(-20.,24.,9.)":"vec3(-17.,35.,11.)"});
float up=N.y*.5+.5;
float sunFace=clamp(dot(N,L),0.,1.);
float lum=dot(outgoingLight,vec3(.22,.70,.08));

float desat=skin?.03:optA*max(0.,.11-.09*contrast)+optB*max(0.,.06-.05*contrast);
vec3 base=mix(outgoingLight,vec3(lum),desat);
if(optC>.01&&!skin) base=mix(vec3(lum),base,1.+.16*optC);
if(steel) base/=1.+.34*lum;
else if(brass) base/=1.+.22*lum;
vec4 daub=texture2D(brush,paintUV.xy);
vec4 chip=texture2D(brush,paintUV.xy*3.29+vec2(.24));
float grain=${ze?"(daub.x-.5)*1.15+(chip.x-.5)*.22":"(daub.x-.5)*1.47+(chip.x-.5)*.73+(chip.a-.5)*.12"};
float bumpScale=(optA*.11+optB*.18+optC*.14)*${ze?".52":"1."};
vec2 bump=(daub.gb-.5)*bumpScale+(chip.gb-.5)*(bumpScale*${ze?".25":".56"});
if(skin) bump*=.24;
else if(ice||brass||steel) bump*=.62;
N=normalize(N+vec3(bump.x,bump.y,-bump.x));
float matDye=skin?.12:(steel||brass)?.40:ice?.34:(cloth||leather||wood)?.66:.46;
float dye=matDye*(optA*.72+optB*1.08+optC*.88);
base*=1.+dye*(grain*.90+dot(N,L)*.14);
vec3 warmChip=brass?vec3(.13,.09,.025):leather?vec3(.12,.068,.026):vec3(.10,.058,.021);
vec3 coolChip=ice?vec3(.025,.06,.095):vec3(.020,.034,.058);
base+=dye*(warmChip*max(grain,0.)+coolChip*max(-grain,0.))*(.42+lum);

float aoFloor=${ze?"(optA*.18+optB*.12+optC*.08)":"(optA*.30+optB*.20+optC*.11)"}-(optA*.04+optB*.035+optC*.025)*contrast;
float ao=mix(aoFloor,1.,smoothstep(.03,.94,bevel.w));
vec3 aoTint=mix(${ze?"vec3(.52,.62,.86)":"vec3(.72,.80,1.)"},vec3(1.),ao);
base*=aoTint*ao;
base*=(optA*.88+optB*.84+optC*.78)+(optA*.22+optB*.28+optC*.36)*up;
float fresnel=pow(1.-clamp(dot(N,V),0.,1.),optA*3.2+optB*2.8+optC*2.2);
float specExp=steel?(48.+16.*contrast):brass?(38.+12.*contrast):ice?56.:bone?22.:wood?20.:leather?16.:9.;
float shine=pow(max(0.,dot(N,normalize(L+V))),specExp);
float lit=clamp(lum*4.+.30,.28,1.);
vec3 specCol=brass?vec3(1.,.88,.54):ice?vec3(.86,.97,1.):steel?vec3(.96,.97,1.):leather?vec3(1.,.87,.73):vec3(1.,.90,.72);
float specPow=steel?.90:brass?.96:ice?.62:leather?.22:bone?.16:wood?.12:skin?.025:.018;
vec3 glint=specCol*shine*specPow*(optA*.82+optB*1.06+optC*1.32);
vec3 rimCol=ice?vec3(.48,.92,1.):brass?vec3(1.,.82,.48):vec3(.56,.82,1.);
float rimPow=steel?.48:ice?.54:brass?.40:cloth?.26:leather?.18:bone?.16:wood?.12:.06;
vec3 rim=rimCol*fresnel*rimPow*(optA*.65+optB*1.12+optC*1.65);

float dist=min(bevel.x,min(bevel.y,bevel.z));
float baseWidth=(optA*.010+optB*.0135+optC*.0165)*((steel||brass)?.86:1.)*(1.-.14*contrast);
float footprint=max(baseWidth,min(.11,fwidth(dist)));
float cut=(1.-smoothstep(0.,footprint,dist))*baseWidth/footprint;
float wear=.64+.54*grain;
vec3 edge=brass?mix(vec3(.90,.74,.44),vec3(1.,.92,.64),up):ice?mix(vec3(.62,.90,1.),vec3(.94,.99,1.),up):leather?mix(vec3(.64,.50,.40),vec3(.95,.80,.60),up):mix(vec3(.54,.76,1.),vec3(1.,.90,.68),up);
float matBand=steel?.36:brass?.35:ice?.30:leather?.12:bone?.13:wood?.10:cloth?.058:.004;
float dirMask=(.28+.72*up)*(.35+.65*sunFace);
float band=cut*wear*matBand*dirMask*(optA*.80+optB*1.08+optC*1.38);
${ze?`

float actorShadow=1.-smoothstep(.06,.48,dot(reflectedLight.directDiffuse,vec3(.25,.62,.13)));
if(!skin){
float seamInk=cut*(.55+.45*actorShadow)*(1.-.55*sunFace*up)*((steel||brass)?.46:.38);
base=mix(base,vec3(.020,.024,.038),clamp(seamInk,0.,.66));
}`:""}
vec3 specAndEdge=lit*ao*(edge*band+rim+glint)*.84;
vec3 shIrr=evalProbeSH(N)*uProbeOn;
vec3 shUnder=shIrr*pow(1.-clamp(dot(N,V),0.,1.),3.2)*max(0.,-N.y)*(.36+.42*ao);
${ze&&(t||a)?`

float tightRim=pow(1.-clamp(dot(N,V),0.,1.),3.6);
vec3 coolRim=vec3(.56,.82,1.)*tightRim*(.32+.68*up)*(ice?.56:steel?.34:.22);
vec3 frostPop=ice?vec3(.16,.44,.60)*(.42+.58*fresnel):vec3(0.);
outgoingLight=base*${Te?".92":"1.28"}+diffuseColor.rgb*(${Te?"vec3(.025,.035,.05)":"vec3(.035,.042,.058)"}+shIrr*.85)+vec3(.010,.018,.034)*up*uProbeOn+specAndEdge*.96+coolRim+shUnder+frostPop;`:e?"outgoingLight=base*1.36+diffuseColor.rgb*(vec3(.035,.045,.060)+shIrr*.90)+vec3(.012,.022,.042)*up*uProbeOn+specAndEdge*.92+shUnder;":"outgoingLight=base+diffuseColor.rgb*shIrr*.65+specAndEdge+shUnder*.5;"}
      ${de.map==="lava"?"outgoingLight+=vec3(.14,.21,.34)*fresnel*(.35+.65*up)*(optB*.45+optC*.75);":""}
outgoingLight+=evalPracticalLights(vWorldPos,N,V,diffuseColor.rgb);
{
float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float over=max(0.,peak-.86);
if(over>0.) outgoingLight*=1.-over*over/((over+.28)*peak);
}
#include <opaque_fragment>`}function Vl(){const e=de.map==="dungeon",t=de.map==="lava_dungeon",a=de.map==="ice_dungeon";return`
float tag=paintUV.z;
bool leather=tag<.5,steel=abs(tag-1.)<.1,wood=abs(tag-2.)<.1,skin=abs(tag-3.)<.1;
bool cloth=abs(tag-4.)<.1,ice=abs(tag-5.)<.1,brass=abs(tag-6.)<.1,bone=tag>6.5;
bool hard=steel||brass||ice;
vec3 N=inverseTransformDirection(trueNormal,viewMatrix);
vec3 V=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
vec3 L=normalize(vec3(-17.,35.,11.));
float up=N.y*.5+.5;
float ndl=dot(N,L);
float key=smoothstep(-.06,.07,ndl);
float core=smoothstep(-.75,-.45,ndl);

vec3 shadeTint=skin?vec3(.80,.66,.70):vec3(.64,.62,.80);
vec3 base=outgoingLight*mix(shadeTint*mix(.80,1.,core),vec3(1.08),key);
float lum=dot(base,vec3(.22,.70,.08));
base=mix(vec3(lum),base,1.12);
base*=.90+.16*up;

vec4 daub=texture2D(brush,paintUV.xy*.42);
base*=1.+(daub.x-.5)*(hard?.05:.11);
float ao=mix(.52,1.,smoothstep(.03,.94,bevel.w));
base*=mix(vec3(.74,.78,1.),vec3(1.),ao)*ao;
float fresnel=1.-clamp(dot(N,V),0.,1.);
vec3 H=normalize(L+V);
float nh=max(0.,dot(N,H));
vec3 specCol=brass?vec3(1.,.90,.60):ice?vec3(.88,.98,1.):vec3(.90,.95,1.);
float glint=hard?smoothstep(.86,.90,nh)*(brass?.42:ice?.34:.36):leather?smoothstep(.93,.96,nh)*.07:0.;
vec3 rimCol=ice?vec3(.60,.92,1.):brass?vec3(1.,.88,.60):vec3(.62,.80,1.);
float rim=smoothstep(.60,.74,fresnel)*key*(hard?.20:.10);

float dist=min(bevel.x,min(bevel.y,bevel.z));
float width=.012;
float footprint=max(width,min(.11,fwidth(dist)));
float cut=hard?(1.-smoothstep(0.,footprint,dist))*width/footprint:0.;
vec3 extra=specCol*glint+rimCol*rim+specCol*cut*(.20+.25*up)*(.4+.6*key);
float lit=clamp(lum*4.+.30,.28,1.);

base*=mix(1.,.70,smoothstep(.78,.97,fresnel)*(1.-key*.6));

vec3 shIrr=evalProbeSH(N)*uProbeOn;
vec3 shUnder=shIrr*smoothstep(.58,.86,fresnel)*max(0.,-N.y)*.28;
${e?"outgoingLight=base*1.58+diffuseColor.rgb*(vec3(.04,.045,.055)+shIrr)+vec3(.012,.020,.038)*up*uProbeOn+extra*lit*.85+shUnder;":t||a?`outgoingLight=base*${Te?"1.16":"1.46"}+diffuseColor.rgb*(${Te?"vec3(.03,.035,.04)":"vec3(.04,.045,.055)"}+shIrr)+vec3(.010,.016,.028)*up*uProbeOn+extra*lit*.85+shUnder;`:"outgoingLight=base+diffuseColor.rgb*shIrr*.80+extra*lit+shUnder*.85;"}
      ${de.map==="lava"?"outgoingLight+=vec3(.14,.21,.34)*smoothstep(.55,.8,fresnel)*(.35+.65*up)*.5;":""}
outgoingLight+=evalPracticalLights(vWorldPos,N,V,diffuseColor.rgb);
{
float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float over=max(0.,peak-.86);
if(over>0.) outgoingLight*=1.-over*over/((over+.28)*peak);
}
#include <opaque_fragment>`}function Ul(e,t){go.add(e);const a=e.onBeforeCompile,s=!!(t&&Is),o=s&&Ri,n=!t&&de.map==="dungeon",i=n&&We.name!=="phone",l=i?"stoneDaub":"texture2D",c=n?"base*=stoneVisibility(N,L,daub);":"",f=()=>!!globalThis.__GILT_ICE_GLOSS__||!!globalThis.document?.body?.hasAttribute("data-ice-studio"),r=()=>!t&&(de.map==="ice"||de.map==="ice_dungeon"||ft.map==="ice"||f()),u=de.map==="lava"?"vec3(.21,.31,.02)":"vec3(.19,.14,.045)";t&&!e.userData.actorLighting&&Vi(e,Ui()),e.customProgramCacheKey=()=>"brush/"+t+"/"+de.map+(o?"/v3":s?"/v2":"")+(ze?"/ink":"")+(Te?"/day":"")+(t?"/pl"+ji:"")+(r()?"/icegloss":""),e.onBeforeCompile=function(d,g){const p=r();if(t||a.call(e,d,g),d.uniforms.contrast=Es,d.uniforms.brush={value:$l??=Fl()},s&&(d.uniforms.charStyle=Dl),t){const v=this?.userData?.actorLighting??e.userData.actorLighting;d.uniforms.uProbeSH=v.uProbeSH,d.uniforms.uProbeOn=v.uProbeOn,Ni(d.uniforms,v)}p&&(d.uniforms.iceMatcap={value:Sl()},d.uniforms.iceLight=cn,d.uniforms.iceGloss=kl,d.uniforms.iceSss=Cl);const m=`varying vec4 bevel; varying vec3 paintUV;${t?"":" varying vec4 vBlend;"}
`;d.vertexShader=`attribute vec4 edgeD; attribute float pigment;${t?"":" attribute vec4 aBlend;"}
`+m+d.vertexShader.replace("#include <begin_vertex>",`
#include <begin_vertex>
bevel=vec4(edgeD.xyz*edgeD.xyz*${t?"2.":"8."},pigment);
      ${t?"":"vBlend=aBlend;"}
float code=floor(edgeD.w*255.+.5);
bool across=code>=32.;
if(across)code-=32.;
vec2 planar=code<8.?position.xz:code<16.?position.zy:position.xy;
float kind=mod(code,8.);
if(kind==2.)planar=(across?planar.yx:planar)*vec2(2.65,.61);
paintUV=vec3(planar*${t?"2.4":".84"},kind);
      `),t&&(d.vertexShader=Gi(d.vertexShader)),o&&(d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 trueNormal=normal;
normal=normalize(mix(normal,normalize((viewMatrix*vec4(-.25,1.,.16,0.)).xyz),.78));`)),d.fragmentShader=m+(t?Oi+Wi:"")+(n?dl:"")+(i?ul:"")+`uniform sampler2D brush; ${s?"uniform float charStyle; ":""}${p?"uniform sampler2D iceMatcap; uniform float iceLight,iceGloss,iceSss; ":""}${ar}
`+d.fragmentShader.replace("#include <opaque_fragment>",o?Vl():s?Bl():ze&&!t?`
float tag=paintUV.z;
bool steel=abs(tag-1.)<.1,wood=abs(tag-2.)<.1,skin=abs(tag-3.)<.1;
bool cloth=abs(tag-4.)<.1,ice=abs(tag-5.)<.1,inlay=tag>5.5;
vec3 N=inverseTransformDirection(normal,viewMatrix);
vec3 V=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
vec3 L=normalize(${Te?"vec3(-23.,25.,8.)":"vec3(-20.,24.,9.)"});
float up=N.y*.5+.5;
float sunFace=clamp(dot(N,L),0.,1.);

outgoingLight+=contrast*(${Te?".32":".10"}*reflectedLight.directDiffuse-reflectedLight.indirectDiffuse*${Te?"vec3(.16,.10,.01)":"vec3(.24,.22,.08)"});
float directLum=dot(reflectedLight.directDiffuse,vec3(.25,.62,.13));

float sunRatio=directLum/max(.12,sunFace);
float inCastShadow=smoothstep(.08,.28,sunFace)*(1.-smoothstep(.08,.48,sunRatio));
float fireLift=clamp(inkLamp*.95,0.,1.);
float shadowMask=clamp(max(1.-smoothstep(.02,.45,directLum*1.3),inCastShadow),0.,1.)*(1.-fireLift*.85);
float lum=dot(outgoingLight,vec3(.22,.70,.08));
vec3 base=mix(outgoingLight,vec3(lum),max(0.,.08-.06*contrast));
if(steel) base/=1.+.32*lum;

vec3 shTint=${Te?"vec3(.25,.35,.58)":"vec3(.18,.22,.34)"};
vec3 litTint=${Te?"vec3(1.16,1.11,1.01)":"vec3(1.)"};
      base*=mix(litTint,shTint,shadowMask);
      // Extra crisp deepening specifically inside cast shadow cores on floors & stairs.
      base*=1.-inCastShadow*(1.-fireLift*.85)*${Te?".22":".18"};

vec4 daub=${l}(brush,paintUV.xy*.85);
      ${c}
vec4 chip=texture2D(brush,paintUV.xy*2.1+vec2(.24));
float grain=(daub.x-.5)*1.12+(chip.x-.5)*.22;
vec2 bump=(daub.gb-.5)*.085+(chip.gb-.5)*.022;
N=normalize(N+vec3(bump.x,bump.y,-bump.x));
float dye=.42*(inlay?.28:1.);
base*=1.+dye*(grain*.90+dot(N,L)*.14);

base+=dye*(vec3(.075,.044,.018)*max(grain,0.)+vec3(.014,.024,.042)*max(-grain,0.))*(.28+lum);

float ao=inlay?1.:mix(.08-.02*contrast,1.,pow(smoothstep(.03,.94,bevel.w),1.36));
base*=mix(${Te?"vec3(.30,.40,.62)":"vec3(.24,.30,.46)"},vec3(1.),ao)*ao;
base*=.80+.28*up;

vec2 hUV=paintUV.xy*2.5;
float rotA=hUV.x*.78+hUV.y*.62+(daub.x-.5)*.32;
float fw=fwidth(rotA);
float hatchAA=1.-smoothstep(.26,.72,fw);
float lineA=smoothstep(.76,.92,abs(sin(rotA*3.14159)))*hatchAA;
float vertShadow=shadowMask*(1.-smoothstep(.45,.82,up));
base*=1.-lineA*vertShadow*(inlay?.0:.14);
${Yn}
      ${_l}

float dist=min(bevel.x,min(bevel.y,bevel.z));
float inkW=.024*(steel?.78:1.)*(.78+.38*clamp(grain+.5,0.,1.));
float inkFoot=max(inkW,min(.10,fwidth(dist)));
float inkCut=(1.-smoothstep(0.,inkFoot,dist))*inkW/inkFoot;
float creaseMask=(1.-.46*sunFace*up)*(.62+.38*smoothstep(-.25,.35,grain));
float creaseDark=inkCut*creaseMask*(inlay?.20:wood?.66:steel?.56:.62);
base=mix(base,vec3(.013,.017,.028),clamp(creaseDark,0.,.80));

float fresnel=pow(1.-clamp(dot(N,V),0.,1.),3.);
float shine=pow(max(0.,dot(N,normalize(L+V))),steel?44.+16.*contrast:wood?20.:11.);
float lit=clamp(lum*4.+.28,.24,1.);
vec3 glint=mix(vec3(.88,.93,1.),${Je?`vec3(${Je.glint})`:"vec3(1.,.74,.38)"},clamp(inkLamp*1.1,0.,1.))*shine*(steel?.76:wood?.08:ice?.22:.024);
vec3 rim=vec3(.44,.64,.88)*fresnel*(steel?.38:cloth?.16:ice?.24:.055);
float hiW=.019*(steel?.8:1.)*(1.-.15*contrast);
float hiFoot=max(hiW,min(.10,fwidth(dist)));
float hiCut=(1.-smoothstep(0.,hiFoot,dist))*hiW/hiFoot;
float wear=.64+.52*grain;
vec3 edge=mix(vec3(.56,.70,.88),${Je?`vec3(${Je.glint})`:"vec3(1.,.76,.42)"},clamp(inkLamp*1.3+(1.-up)*.2,0.,1.));
float band=hiCut*wear*(steel?.42:wood?.088:cloth?.06:.14)*(.28+.72*up)*(.25+.75*sunFace);
outgoingLight=base+lit*ao*(edge*band+rim+glint)*.84;

outgoingLight+=${Je?`vec3(${Je.shade})`:"vec3(.018,.024,.038)"}*(.45+.55*up)*ao*(1.-smoothstep(.02,.20,lum));
      ${Je?`

outgoingLight+=lampTint*ao*(.025+.07*up)*inkLamp/(1.+inkLamp);`:""}
      ${p?Hn({ink:!0,grade:ce.grade}):""}
      ${Zn}
      #include <opaque_fragment>`:`
float tag=paintUV.z;
bool steel=abs(tag-1.)<.1,wood=abs(tag-2.)<.1,skin=abs(tag-3.)<.1;
bool cloth=abs(tag-4.)<.1,ice=abs(tag-5.)<.1,inlay=tag>5.5;
vec3 N=inverseTransformDirection(normal,viewMatrix);
vec3 V=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
vec3 L=normalize(vec3(-17.,35.,11.));
float up=N.y*.5+.5;

${t?"":`outgoingLight+=contrast*(.09*reflectedLight.directDiffuse-
reflectedLight.indirectDiffuse*${u});`}
float lum=dot(outgoingLight,vec3(.22,.70,.08));
vec3 base=mix(outgoingLight,vec3(lum),skin?.04:max(0.,.105-.095*contrast));
if(steel) base/=1.+.36*lum;
vec4 daub=${l}(brush,paintUV.xy);
      ${c}
vec4 chip=texture2D(brush,paintUV.xy*3.29+vec2(.24));
float grain=(daub.x-.5)*1.47+(chip.x-.5)*.73+(chip.a-.5)*.12;
vec2 bump=(daub.gb-.5)*.155+(chip.gb-.5)*.09;
N=normalize(N+vec3(bump.x,bump.y,-bump.x));
float dye=.51*(skin?.18:inlay?.36:1.);
base*=1.+dye*(grain*.94+dot(N,L)*.14);
base+=dye*(vec3(.106,.061,.021)*max(grain,0.)+vec3(.019,.032,.053)*max(-grain,0.))*(.4+lum);
float ao=inlay?1.:mix(.27-.055*contrast,1.,smoothstep(.02,.96,bevel.w));
base*=mix(vec3(.79,.87,1.),vec3(1.),ao)*ao;
base*=.86+.24*up;
${t?"":Yn}
float fresnel=pow(1.-clamp(dot(N,V),0.,1.),3.);
float shine=pow(max(0.,dot(N,normalize(L+V))),steel?42.+18.*contrast:wood?19.:9.);
float lit=clamp(lum*4.+.31,.28,1.);
vec3 glint=vec3(1.,.88,.69)*shine*(steel?.78:wood?.081:ice?.21:.018);
vec3 rim=vec3(.48,.72,.91)*fresnel*(steel?.4:cloth?.16:ice?.26:.053);

float dist=min(bevel.x,min(bevel.y,bevel.z));
float width=${t?".008":".026"}*(steel?.8:1.)*(1.-.19*contrast);
float footprint=max(width,min(.12,fwidth(dist)));
float cut=(1.-smoothstep(0.,footprint,dist))*width/footprint;
float wear=.675+.56*grain;
vec3 edge=mix(vec3(.50,.73,1.),vec3(1.,.88,.62),up);
float band=cut*wear*(steel?.42:skin?.004:cloth?.066:wood?.074:.132);
outgoingLight=base+lit*ao*(edge*band*(.45+.64*up)+rim+glint)*.84;
${t?Il():Rl()}
      ${p?Hn({ink:!1,grade:ce.grade}):""}
      ${t?"":Zn}
      #include <opaque_fragment>`),!t&&(de.map==="ice"||de.map==="ice_dungeon")&&Ac(d,We.name==="phone"),n&&Ic(d,We.name==="phone")}}const jl=`
float depthAt(vec2 uv){return texture2D(depth,uv).x*99.9+.1;}
float slope(float back,float here,float ahead){
return abs(back-here)<abs(ahead-here) ? back-here : here-ahead;
}
float contactShade(vec2 uv,float d){
vec2 dx=vec2(stepUV.x,0.), dy=vec2(0.,stepUV.y);
vec3 N=normalize(vec3(-slope(depthAt(uv-dx),d,depthAt(uv+dx)),
-slope(depthAt(uv-dy),d,depthAt(uv+dy)),worldPixel));
float sum=0.;
vec2 dir=vec2(.7071,.7071);
for(int i=0;i<8;i++){
float r=.05+.05*float(i);
vec2 delta=r*dir;
vec2 p=uv+delta*stepUV/worldPixel;
vec3 D=vec3(delta,d-depthAt(p));
float dist=length(D);
if(all(greaterThan(p,vec2(0.))) && all(lessThan(p,vec2(1.))))
sum+=max(dot(N,D)/dist-.08,0.)*(1.-smoothstep(.12,.65,dist));
dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
}
return 1.-min(.32,sum*.132);
}
`;function nr(e){return .42*Math.min(1,Math.max(0,(1-e)*2))}const sr=`
vec3 boundedDetail(vec3 color, vec3 n, vec3 s, vec3 e, vec3 w, float gain) {
vec3 lo = min(color, min(min(n, s), min(e, w)));
vec3 hi = max(color, max(max(n, s), max(e, w)));
vec3 span = hi - lo;
float strength = gain * (1. - smoothstep(.10, .32, max(span.r, max(span.g, span.b))));
vec3 delta = strength * (color - .25 * (n + s + e + w));
return clamp(color + clamp(delta, -.018, .018), lo, hi);
}`,Nl=`
 ${sr}
uniform float detailGain;
vec3 sharpenWorld(vec2 uv,vec3 color,float alpha,float coverage,float blur){

if(detailGain<=0. || coverage>0. || blur>.025 || alpha<.999) return color;
vec2 dx=vec2(stepUV.x,0.), dy=vec2(0.,stepUV.y);
vec4 n=texture2D(source,uv+dy), s=texture2D(source,uv-dy);
vec4 e=texture2D(source,uv+dx), w=texture2D(source,uv-dx);
if(min(min(n.a,s.a),min(w.a,e.a))<.999) return color;
return boundedDetail(color, n.rgb, s.rgb, e.rgb, w.rgb, detailGain);
}`,rr=`
 ${sr}
uniform float detailGain;
vec3 sharpenScene(sampler2D sourceTex, vec2 uv, vec2 texel, vec3 color) {
if (detailGain <= 0.) return color;
vec2 dx = vec2(texel.x, 0.), dy = vec2(0., texel.y);
vec3 n = texture2D(sourceTex, uv + dy).rgb, s = texture2D(sourceTex, uv - dy).rgb;
vec3 e = texture2D(sourceTex, uv + dx).rgb, w = texture2D(sourceTex, uv - dx).rgb;
vec3 hi = max(color, max(max(n, s), max(e, w)));
if (max(hi.r, max(hi.g, hi.b)) >= 1.) return color;
return boundedDetail(color, n, s, e, w, detailGain);
}`,Gl=.65,Ol=.24,qa=8,gn=de.map==="dungeon",ir={value:new Q(.4104,0,.9119)},cr={value:new Q(-.6732,.6746,.3029)},lr={value:Gl},fr={value:Ol},ia={value:0},Ha={value:0},ur={value:Array.from({length:qa},()=>new $e(0,0,0,0))},Wl=new Q(-20,24,9).normalize();let ql=!1;function Hl(){ia.value=0}function Xl(e){Hl()}function Yl(){return{mapEnabled:gn,configured:ql,active:ia.value>0,strength:ia.value,pitch:lr.value,barFill:fr.value,count:Ha.value,sunDir:Wl.toArray(),u:ir.value.toArray(),v:cr.value.toArray(),apertures:ur.value.slice(0,Ha.value).map(e=>e.toArray())}}const dr={value:40},Zl=`
vec2 texel = 1.0 / shadowMapSize;
vec2 uv = shadowCoord.xy;
float receiver = shadowCoord.z;
float wide = 40. / sunSpan;
mat2 turn = mat2(-.73737, .67549, -.67549, -.73737);
vec2 direction = vec2(1.,0.);
float gap=0., count=0.;
for(int i=0;i<8;i++){
vec2 p=uv+direction*sqrt(float(i))*.00065*wide;
float dz = receiver - unpackRGBAToDepth(texture2D(shadowMap,p));
if(dz>0.) {gap+=dz;count+=1.;}
direction=turn*direction;
}


float radius=clamp(gap/max(1.,count)*79.5*${ze?".0020":".007"}/40.*wide,texel.x*${ze?"1.05":"1.12"},${ze?".00105":".003"}*wide);
shadow=1.;


bool lit=count<.5;
if(lit){
for(int i=0;i<4;i++){
vec2 p=uv+direction*radius;
if(texture2DCompare(shadowMap,p,receiver)<.5) lit=false;
direction=vec2(-direction.y,direction.x);
}
}
if(!lit){
shadow=0.;
for(int i=0;i<20;i++){
vec2 p = uv+direction*(radius*sqrt((float(i)+.5)/20.));
shadow+=texture2DCompare(shadowMap,p,receiver);
direction=turn*direction;
}
shadow*=.05;
${ze?"shadow=smoothstep(.16,.84,shadow);":""}
  }
`,Kl=gn?`
varying vec3 vSunWorldPos;
uniform vec3 goboU;
uniform vec3 goboV;
uniform float goboPitch;
uniform float goboBarFill;
uniform float goboStrength;
uniform int goboCount;
uniform vec4 goboApertures[${qa}];

float goboBar1D( float coord, float fw, float fill ) {
float d = abs( fract( coord + 0.5 ) - 0.5 );
float halfW = fill * 0.5;
float edge = max( fw * 1.25, 0.024 );
float raw = 1.0 - smoothstep( halfW - edge * 0.5, halfW + edge * 0.5, d );
return mix( raw, fill, smoothstep( 0.35, 0.85, fw ) );
}

float getSunGobo( vec3 worldPos ) {
if ( goboStrength <= 0.001 || goboCount <= 0 ) return 1.0;

vec2 gCoord = vec2( dot( worldPos, goboU ), dot( worldPos, goboV ) ) / max( goboPitch, 0.05 );
vec2 gFw = max( fwidth( gCoord ), vec2( 1e-4 ) );
float aperture = 0.0;
for ( int i = 0; i < ${qa}; i++ ) {
if ( i >= goboCount ) break;
vec4 ap = goboApertures[ i ];
vec3 rel = worldPos - ap.xyz;
vec2 q = vec2( dot( rel, goboU ), dot( rel, goboV ) );
float r = ap.w;
vec2 b = max( abs( q ) - vec2( r * 0.72 ), vec2( 0.0 ) );
float sdf = length( b ) - r * 0.28;
float mask = 1.0 - smoothstep( -0.35, 0.35, sdf );
float yFade = smoothstep( -1.8, -0.25, rel.y ) * ( 1.0 - smoothstep( 4.5, 7.5, rel.y ) );
aperture = max( aperture, mask * yFade );
}
if ( aperture <= 0.001 ) return 1.0;
float barMain = goboBar1D( gCoord.x, gFw.x, goboBarFill );
float barCross = goboBar1D( gCoord.y * 0.5, gFw.y * 0.5, goboBarFill * 0.55 );
float bar = max( barMain, barCross * 0.85 );
return clamp( 1.0 - aperture * bar * goboStrength, 1.0 - goboStrength, 1.0 );
}
`:"",mr=on.shadowmap_pars_fragment.replace(/(#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \))[^]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`$1
`+Zl+`
`).replace("float getShadow(",`uniform float sunSpan;
	float getShadow(`),Jl=Kl+mr,pr=/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap\[ i \][^?]*?\)) : 1\.0;/,Ql=on.lights_fragment_begin.replace(pr,"directLight.color *= ( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) ? $1 : 1.0;"),e0=on.lights_fragment_begin.replace(pr,"{ float sunGobo = getSunGobo( vSunWorldPos ); directLight.color *= ( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) ? ( $1 * sunGobo ) : 1.0; }"),Kn=new WeakSet;function t0(e,{gobo:t=!1}={}){if(Kn.has(e))return;Kn.add(e);const a=!!(t&&gn),s=e.customProgramCacheKey();e.customProgramCacheKey=()=>s+"/soft-sun"+(ze?"-ink":"")+(a?"-gobo":"");const o=e.onBeforeCompile;e.onBeforeCompile=function(n,i){o.call(this,n,i),n.uniforms.sunSpan=dr,a&&(n.uniforms.goboU=ir,n.uniforms.goboV=cr,n.uniforms.goboPitch=lr,n.uniforms.goboBarFill=fr,n.uniforms.goboStrength=ia,n.uniforms.goboCount=Ha,n.uniforms.goboApertures=ur,n.vertexShader=`varying vec3 vSunWorldPos;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 sunGoboWp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
sunGoboWp = instanceMatrix * sunGoboWp;
#endif
vSunWorldPos = ( modelMatrix * sunGoboWp ).xyz;`)),n.fragmentShader=n.fragmentShader.replace("#include <shadowmap_pars_fragment>",a?Jl:mr).replace("#include <lights_fragment_begin>",a?e0:Ql)}}const Ro=new Q,ka=new Q,Io=new Q,uo=new Q,mo=new Q,Ca=new Q,Jn=new Q,Ta=new Q,Wt=new Q(0,1,0);function o0(e,t,a,s=null,{below:o=2,above:n=3,most:i=40,margin:l=1}={}){t.updateMatrixWorld();const c=t.matrixWorld.elements;Ca.set(c[0],c[1],c[2]),Jn.set(c[4],c[5],c[6]),mo.set(-c[8],-c[9],-c[10]),Ta.set(c[12],c[13],c[14]),Io.copy(a).normalize(),Wt.crossVectors(Io,Ca),Wt.lengthSq()<1e-8&&Wt.set(0,1,0),Wt.normalize(),e.shadow.camera.up.copy(Wt),Ro.crossVectors(Wt,Io).normalize(),ka.crossVectors(Io,Ro);const f=s??Ta.y+mo.y*40;let r=1/0,u=-1/0,d=1/0,g=-1/0;for(const T of[t.left,t.right])for(const k of[t.bottom,t.top])for(const z of[f-o,f+n]){uo.copy(Ta).addScaledVector(Ca,T/t.zoom).addScaledVector(Jn,k/t.zoom),Math.abs(mo.y)>1e-4&&uo.addScaledVector(mo,(z-uo.y)/mo.y);const b=uo.dot(Ro),w=uo.dot(ka);r=Math.min(r,b),u=Math.max(u,b),d=Math.min(d,w),g=Math.max(g,w)}const p=Math.min(i,Math.ceil((Math.max(u-r,g-d)+2*l)/2)*2),m=p/e.shadow.mapSize.x,v=Math.round((r+u)/2/m)*m,M=Math.round((d+g)/2/m)*m;e.target.position.set(0,0,0).addScaledVector(Ro,v).addScaledVector(ka,M),e.position.copy(e.target.position).add(a);const x=p/2,h=e.shadow.camera;return h.right!==x&&(Object.assign(h,{left:-x,right:x,top:x,bottom:-x}),h.updateProjectionMatrix()),dr.value=p,p}const Xa=3,So={value:null},ko=new Set;let Qe=null;function a0(e){return e?e.isObject3D?{object:e}:e:null}function hr(e,t){if(We.name==="phone")return null;const a=Math.max(1,e|0),s=Math.max(1,t|0);return Qe?(Qe.width!==a||Qe.height!==s)&&Qe.setSize(a,s):Qe=new Do(a,s,{samples:0,depthBuffer:!0,stencilBuffer:!1,depthTexture:new Mo(a,s)}),So.value=Qe.depthTexture,Qe}function n0(e){const t=a0(e);return t?(ko.add(t),()=>ko.delete(t)):()=>{}}function vr(){for(const e of ko){if(typeof e.isActive=="function"){if(e.isActive())return!0;continue}const t=e.object;if(!(!t||!t.visible||!t.parent)&&!(t.geometry?.isInstancedBufferGeometry&&t.geometry.instanceCount<=0))return!0}return!1}function s0(e,t){const a=Math.max(1,e|0),s=Math.max(1,t|0);Qe&&We.name!=="phone"&&(Qe.width!==a||Qe.height!==s)&&Qe.setSize(a,s);for(const o of ko)o.onResize?.(a,s)}function r0(e){return We.name==="phone"||!vr()?!1:!!hr(e?.width||1,e?.height||1)}function i0(e,t,a,s){const o=hr(a,s);if(!o)return!1;let n=e.properties.get(o);n.__webglFramebuffer||(e.setRenderTarget(o),n=e.properties.get(o)),e.setRenderTarget(null);const i=e.properties.get(t),l=Array.isArray(i.__webglFramebuffer)?i.__webglFramebuffer[0]:i.__webglFramebuffer,c=n.__webglFramebuffer;if(!l||!c)return So.value=null,!1;const f=e.getContext(),r=f.isEnabled(f.SCISSOR_TEST);return r&&f.disable(f.SCISSOR_TEST),f.bindFramebuffer(f.READ_FRAMEBUFFER,l),f.bindFramebuffer(f.DRAW_FRAMEBUFFER,c),f.blitFramebuffer(0,0,a,s,0,0,a,s,f.DEPTH_BUFFER_BIT,f.NEAREST),f.bindFramebuffer(f.READ_FRAMEBUFFER,null),f.bindFramebuffer(f.DRAW_FRAMEBUFFER,null),r&&f.enable(f.SCISSOR_TEST),So.value=o.depthTexture,!0}function gr(e,t,a,s,o){const n=!!o&&vr(),i=a.layers.mask;if(a.layers.set(0),n&&We.name==="phone"){So.value=null,a.layers.enable(Xa),e.setRenderTarget(s),e.render(t,a),a.layers.mask=i,e.setRenderTarget(null);return}if(e.setRenderTarget(s),e.render(t,a),n){i0(e,s,s.width,s.height),e.setRenderTarget(s);const l=e.autoClear;e.autoClear=!1,a.layers.set(Xa),e.render(t,a),e.autoClear=l}a.layers.mask=i,e.setRenderTarget(null)}function c0(){return{registered:ko.size,depthCopyAllocated:!!Qe}}const ct=Math.PI,Eo=2*ct;function xn(e){const{base:t,obs:a,pole:s,put:o,lash:n,fires:i,wood:l,stone:c,metal:f,timber:r,darkWood:u,iron:d,bronze:g}=e,p=_t(34186);function m(){const x=[[.003,.47],[.16,.49],[.245,.56],[.282,.68],[.25,.785],[.225,.812],[.24,.85],[.21,.85],[.19,.794],[.214,.68],[.001,.63]].map(([h,T])=>new _e(h,T));o(new na(x,16),2564908,0,0,0,f,0,0,0,.035);for(const[h,T]of[[.838,.237],[.573,.249]])o(new Ie(T,.017,5,16),d,0,h,0,f,ct/2,0,0,.36);o(new ye(.206,.206,.014,16),2299673,0,.744,0,f,0,0,0,0,2);for(const h of[-1,1])o(new Ie(.054,.016,5,9),d,h*.266,.768,0,f,ct/2,0,0,.53),o(new gt(.033),g,h*.254,.728,.078,f,0,0,0,.63,1);o(new Ie(.279,.014,5,16,ct).scale(1,1.46,1),d,0,.77,0,f,0,0,0,.44);for(let h=0;h<9;h++){const T=new Ie(.03,.009,4,8).scale(1,1.74,1);o(T,d,0,1.218+h*.075,0,f,0,h*ct/2+.27,0,.58)}}function v(x,h,T=0,k=1.15){t(x,h,T),a(0,0,.82);for(let z=0;z<4;z++){const b=z*ct/2,w=Math.cos(b),y=-Math.sin(b),S=.91*Math.sin(b)+w*.116,P=.91*Math.cos(b)+y*.116;o(new xt(1.79,.066,.193,1,.012),z%2?7690305:u,S,.023+z*.001,P,l,0,b+(p()-.5)*.018,0,0,xo.Hearth);for(const $ of[-1,1])o(new ye(.024,.021,.014,6),d,S+$*.8*w,.059,P+$*.8*y,f)}o(new gt(1,1).scale(.76,.078,.74),3419953,0,-.006,0,c,0,0,0,0,2);for(let z=0;z<15;z++){const b=(z+.28*p())*Eo/15,w=.58+.052*p(),y=.129+p()*.062,S=new gt(y,1),P=S.attributes.position;for(let C=0;C<P.count;C++){const E=P.getX(C),O=P.getY(C),L=P.getZ(C),W=1+.11*Math.cos(22*E+7*O)*Math.sin(18*L-8*E);P.setXYZ(C,E*W*1.04,O*W*.73,L*W*.85)}const $=Math.cos(b)*w,U=Math.sin(b)*w;o(S,z%3?9998731:7696235,$,.044,U,c,p()*.35,ct/2-b,.22,.18,2),o(new gt(.029+p()*.04),8682353,$*1.23,.022,U*1.23,c,0,b,.5,.09,2)}for(let z=0;z<6;z++){const b=z*Eo/6,w=Math.cos(b),y=Math.sin(b);s(w*.474,.113,y*.474,-.195*y,.17+z%2*.084,.195*w,.059,.045,u,7,l,xo.Fuel)}for(let z=0;z<3;z++){const b=z*Eo/3+.22,w=Math.cos(b),y=Math.sin(b),S=2.18+.19*p(),P=.901*(1-S/1.877);s(w*.901,-.024,y*.901,w*P,S,y*P,.063,.042,u,8,l,xo.Scorched),s(w*P,S,y*P,w*P-.023,S+.064,y*P,.042,.012,r,5)}n(0,1.871,0,.082,5),m(),i.push({x,y:.071,z:h,size:1,power:k,hearth:!0})}function M(x,h,T=0,k=.72){t(x,h,T),a(0,0,.22),s(0,-.05,0,0,1.81,0,.073,.051,u,7),n(0,.23,0,.078,3),n(0,1.48,0,.065,4);for(let z=0;z<3;z++){const b=z*Eo/3;s(.252*Math.cos(b),0,.252*Math.sin(b),0,.54,0,.036,.029,r,5)}n(0,.476,0,.086,2),o(new ye(.11,.069,.32,8),3682874,0,1.763,0,f);for(let z=0;z<6;z++){const b=Math.cos(z*ct/3),w=Math.sin(z*ct/3);s(.07*b,1.63,.07*w,.154*b,2.038,.154*w,.019,.008,d,4,f)}for(const[z,b]of[[1.642,.08],[1.813,.12],[1.941,.139]])o(new Ie(b,.018,4,10),g,0,z,0,f,ct/2,0,0,.45,1);i.push({x,y:1.915,z:h,size:.5,power:k})}return{tripodFire:v,torch:M}}const dt=Math.PI;function Bo(e,t,a){const s=[],o=[],n=[];for(let l=0;l<=t;l++)for(let c=0;c<=e;c++){const f=c/e,[r,u,d,g]=a(f,l);if(s.push(r,u,d),o.push(f,g),c<e&&l<t){const p=l*(e+1)+c,m=p+e+1;n.push(p,p+1,m,m,p+1,m+1)}}const i=new Ao;return i.setAttribute("position",new Ne(s,3)),i.setAttribute("uv",new Ne(o,2)),i.setIndex(n),i.computeVertexNormals(),i}function xr(e){const{base:t,obs:a,pole:s,put:o,wood:n,tarp:i,cord:l,lash:c,timber:f,darkWood:r,palePlank:u,canvasWarm:d,canvasCol:g}=e;function p(v,M,x,h=4.6,T=3,k=!1){t(v,M,x);const z=2.52,b=1.91,w=h*.5,y=T*.5,S=v*.81+M*.47;for(const L of[-1,1]){for(const W of[-1,1]){const q=L*w,V=W*y,_=W>0?z:b;a(q,V,.22),s(q,-.05,V,q,_+.28,V,.095,.067,f,8),s(q,_+.28,V,q-.02*L,_+.36,V,.067,.036,u),c(q,_+.09,V,.087,4),c(q,.37,V,.103);const N=q+L*.44,F=V+W*.54;s(N,-.04,F,N+.062*L,.36,F+.074*W,.044,.034,u);const D=new Q(q+L*.29,_*.52,V+W*.34),A=new zs([new Q(q+.05*L,_+.11,V+.05*W),D,new Q(N+.036*L,.2,F+.044*W)]);o(new Ss(A,5,.016,5),l,0,0,0,n,0,0,0,0,xo.Rope),c(N+.036*L,.2,F+.044*W,.044,2)}s(L*w,z+.03,y+.24,L*w,b-.05,-y-.24,.059,.055,f,7),s(L*w,z-.7,y,L*(w-.59),z,y,.043,.038,r),c(L*w,z-.59,y,.093,2)}s(-w-.3,z,y,w+.3,z,y,.069,.058,f,7),s(-w-.26,b,-y,w+.26,b,-y,.059,.055,r,7);const P=14,$=Bo(40,P+4,(L,W)=>{const q=Ba.clamp((W-2)/P,0,1),V=Math.abs(W-2-P*q)/2,_=Math.sin(L*dt),N=Math.sin(q*dt),F=q<.5?1:-1,D=Math.min(L,1-L),A=Math.min(q,1-q),R=Math.sin(28*L+.28*Math.sin(q*5)+S)*.023,G=.048*Math.sin(38*D-16*A)*Math.exp(-4.8*D-4*A),j=(R+G+.012*Math.sin(61*L+2*q+S))*(.42+.58*N),I=_*N*.215+.067*N*(1-_),B=.5-.5*Math.cos(10*dt*L+.47*Math.sin(19*L+S)),X=Math.sin(47*L+S)**12*.073,H=V**2.2*(.2+.1*B+.118*Math.sin(L*7+S)+.04*_-X),K=z+(b-z)*q+.116-I+j-H,Z=y-q*T+F*(.156*Math.sin(V*2)+V*j*1.6);return[(L-.5)*(h-.018)+.03*N*Math.cos(L*dt),K,Z,.07+.86*q-F*V*.07]});o($,k?d:g,0,0,0,i);const U=Math.sin(x)<0?1:-1,C=Bo(13,7,(L,W)=>{const q=W/7,V=U*(w-(.04+L*(1.42-.54*Math.sin(q*dt)))),_=b-.04-q*(1.4-.25*L+.036*Math.cos(L*12)),N=-y+.05+.065*Math.sin(L*31+q)+.08*Math.sin(q*dt);return[V,_,N,q]});o(C,k?7754813:4741218,0,0,0,i,0,0,0,0,Ma.Flap);const E=h*(k?.71:.38),O=Bo(42,9,(L,W)=>{const q=W/9,V=.106*Math.sin(L*27+S)**14+.042*Math.sin(L*58)**8,_=(k?.49+1.2*Math.sin(L*2.1):1.65-.93*L)+.069*Math.sin(22*L)-V,N=k?.44*(1-L):-.37*L,F=U*(-w+.103+E*L+q*N+.04*Math.sin(dt*q)*Math.cos(L*17+S)),D=z-.045-q*_,A=y-.1-(.026+.055*q)*Math.sin(34*L-q*2.61+S)-.031*Math.sin(64*L+q)-.173*Math.sin(q*dt)*Math.sin(L*5.6+.4);return[F,D,A,q]});o(O,k?8020563:5793130,0,0,0,i,0,0,0,0,Ma.Flap);for(let L=0;L<=4;L++){const W=U*(-w+.1+E*L/4);o(new Ie(.097,.012,4,9),l,W,z-.033,y-.024,n,0,dt/2,.12,0,xo.Rope)}}function m(v){const M=Bo(12,8,(x,h)=>{const T=h/8,k=1.53-.41*Math.abs(x-.5)-.16*Math.abs(Math.sin(x*9+v))**14;return[v+(x-.5)*.78+T*T*.092,2.92-k*T,.38+.04*Math.sin(x*16)+.09*T*Math.sin(x*8+T+v),T]});o(M,9708600,0,0,0,i,0,0,0,0,Ma.Banner)}return{awning:p,banner:m}}const Co=[{id:"watch",name:"South Camp",x:0,z:24,r:10.8,guards:[["guard",.4,-3.4,18.8],["guard",1.5,3.6,19.2],["cultist",1.1,.4,16.8]]},{id:"lumber",name:"West Camp",x:-25,z:3,r:9.8,guards:[["guard",.5,-27.2,-.8],["guard",1.6,-21.8,.2],["cultist",1.2,-25.4,-2.8]]},{id:"crossroads",name:"Crossroads",x:0,z:0,r:10.6,stonePad:5.4,guards:[["guard",.4,-3.6,-2.6],["guard",1.5,3.8,-2.4],["cultist",1,0,-4.6]]},{id:"outpost",name:"East Outpost",x:25,z:2,r:10.2,guards:[["guard",.4,22.5,-1.8],["guard",1.4,27.6,-1.2],["cultist",1.1,25,-3.8]]},{id:"stronghold",name:"North Camp",x:0,z:-24,r:11.4,stonePad:6.4,guards:[["guard",.3,-4.2,-26.8],["guard",1.2,4.2,-26.6],["guard",1.9,0,-28],["cultist",.9,-2.2,-29.8],["cultist",1.6,2.4,-29.8]]}],l0=ja.map(({width:e,pts:t})=>({width:e,sections:t.slice(1).map(([a,s],o)=>{const[n,i]=t[o],l=a-n,c=s-i;return{ax:n,az:i,dx:l,dz:c,inv:1/(l*l+c*c)}})}));function bn(e,t){let a=1/0;for(const s of Co)a=Math.min(a,Math.sqrt((e-s.x)**2+(t-s.z)**2)-s.r);return a}function br(e,t){let a=1/0;for(const{width:s,sections:o}of l0){let n=1/0;for(const{ax:i,az:l,dx:c,dz:f,inv:r}of o){const u=e-i,d=t-l,g=Math.max(0,Math.min(1,(u*c+d*f)*r));n=Math.min(n,(u-c*g)**2+(d-f*g)**2)}a=Math.min(a,Math.sqrt(n)-s)}return a}function Dt(e,t){return Math.min(bn(e,t),br(e,t))}function wn(e,t){let a=1/0;for(const s of Co)s.stonePad&&(a=Math.min(a,Math.hypot(e-s.x,t-s.z)-s.stonePad));return a}function f0({base:e,put:t,stone:a,contact:s}){const o=_t(4491),n=Math.PI*2,i=[9673116,11843757,7830914,10001569,8749175];function l(c,f,r,u,d){e(c,f,u);const g=Math.floor(o()*i.length);for(let p=0;p<d;p++){const m=p?r*(.19+.41*o()):r,v=p?(p%2?-1:1)*(.9+.94*p)*r:0,M=p?(o()-.5)*(2.1+.55*p)*r:0,x=new gt(m,m>.16?1:0),h=x.attributes.position;for(let T=0;T<h.count;T++){const k=h.getX(T),z=h.getY(T),b=h.getZ(T);h.setY(T,z+.21*m*Math.sin(11*k+b*27+c))}x.scale(.98+.34*o(),.33+.3*o(),.65+.45*o()),x.computeVertexNormals(),t(x,i[(g+p%2)%i.length],v,m*.094,M,a,.43*(o()-.5),o()*n,.46*(o()-.5),.14,2),m>.053&&s(v,M,m*.78)}}for(let c=0;c<850;c++){const f=(o()-.5)*76,r=(o()-.5)*76,u=Dt(f,r);u>1.82||u<-2.58||wn(f,r)<-.1||l(f,r,.051+o()**2*.185,o()*n,2+Math.floor(4*o()))}for(const[c,f,r,u]of[[-4.64,22.78,.24,.63],[-5.39,23.18,.1,.51],[-6.53,26.56,.21,-.3],[-3.02,28.19,.08,1.3],[-1.67,25.06,.09,-.9],[4.46,21.47,.19,-.39],[5.62,23.87,.12,-1.24],[7.66,25.69,.28,-.44],[7.81,29.49,.19,.63],[1.73,27.83,.13,-1.2],[2.33,29.86,.154,1.12],[2.21,29.24,.08,.66],[-2.24,22.83,.086,.33],[-.37,26.35,.074,.27],[-16.48,21.32,.19,-.6],[-23.96,5.74,.144,-.39],[-26.88,4.03,.115,.2],[23.6,4.51,.136,.41],[-4.24,3.82,.19,.92],[4.97,3.59,.21,-.65],[6.1,-20.77,.18,-.63],[4.56,22.66,.15,-.38],[4.91,22.14,.088,.52],[5.97,24.85,.093,-.21],[-5.58,24.39,.174,-.4],[-6.26,24.71,.072,.84],[7.61,27.27,.097,-.87]])l(c,f,r,u,5)}const He=Q,mt=et,we=Math.PI*2,Fe=new He(0,1,0),qe=(e,t,a=0)=>new He(t*Math.cos(e),a,t*Math.sin(e)),le=(e,t,a,s=0)=>qe(t,a,s).add(e),ue=(e,t)=>e.clone().multiplyScalar(t);class It{pages=[];page=new Float32Array(0);cursor=0;tag=0;put(t,a,s,o){this.cursor===this.page.length&&(this.page=new Float32Array(12*16384),this.pages.push(this.page),this.cursor=0);const n=this.page,i=this.cursor;n[i]=t.x,n[i+1]=t.y,n[i+2]=t.z,n[i+3]=a.x,n[i+4]=a.y,n[i+5]=a.z,n[i+6]=s.r,n[i+7]=s.g,n[i+8]=s.b,n[i+9]=o[0],n[i+10]=o[1],n[i+11]=this.tag,this.cursor+=12}tri(t,a,s,o,n=o,i=o,l,c=l,f=l,r=Gs,u=r,d=r){const g=a.clone().sub(t).cross(s.clone().sub(t)).normalize();this.put(t,l??g,o,r),l&&g.dot(l)<0?(this.put(s,f,i,d),this.put(a,c,n,u)):(this.put(a,c??g,n,u),this.put(s,f??g,i,d))}card(t,a,s=!1){const o=t[0].p.length,n=(i,l)=>cc(a,s?1-i/(o-1):i/(o-1),l);for(let i=0;i<t.length-1;i++){const l=t[i],c=t[i+1];for(let f=0;f<o-1;f++)this.tri(l.p[f],l.p[f+1],c.p[f+1],l.c[f],l.c[f+1],c.c[f+1],l.n[f],l.n[f+1],c.n[f+1],n(f,l.v),n(f+1,l.v),n(f+1,c.v)),this.tri(l.p[f],c.p[f+1],c.p[f],l.c[f],c.c[f+1],c.c[f],l.n[f],c.n[f+1],c.n[f],n(f,l.v),n(f+1,c.v),n(f,c.v))}}mount(t,a,s,o,n,i,l=""){const c=new Ao,f=new Float32Array((this.pages.length-1)*this.page.length+this.cursor);this.pages.forEach((v,M)=>f.set(v===this.page?v.subarray(0,this.cursor):v,M*v.length)),this.pages.length=0,this.page=new Float32Array(0),this.cursor=0;const r=new mi(f,12),u=(v,M,x)=>c.setAttribute(v,new Va(r,M,x));u("position",3,0),u("normal",3,3),u("color",3,6),l&&(u("uv",2,9),u("tag",1,11));const{atlas:d,bark:g}=s.foliage,p=new Gt(l==="leaf"?{vertexColors:!0,roughness:.86,side:to,map:d,alphaTest:.5,alphaToCoverage:!0}:l==="bark"?{vertexColors:!0,roughness:1,side:to,map:g.map,normalMap:g.normalMap,roughnessMap:g.roughnessMap}:{vertexColors:!0,roughness:.91,side:to});s.patch(p,n,o,!1,l);const m=new Ye(c,p);m.name=t,m.castShadow=i,m.receiveShadow=i||!n,s.register(m),a.add(m)}}function yn(e,t,a=()=>0,s=210453){function o(){return s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296}const n=(V,_)=>V+o()*(_-V),i=V=>new mt(V[Math.floor(o()*V.length)]),l=new It,c=new It,f=new It,r=new It,u=new It,d=new It,g=new It,p=[2974551,3167841,2708821,3563099,2709323],m=[6259790,5077344,7637320,5668966,4681814],v=new mt(6771527),M=lc.slice(0,4),x=(V,_)=>{const N=e(V,_),F=[0,1,2].map(D=>M.reduce((A,R,G)=>A+R[D]*N[G],0)/255);return new mt().setRGB(F[0],F[1],F[2],pa).multiplyScalar(.78)},h={pine:1.85,leaf:1.1,fern:1.32,bark:1.55},T=.85;function k(V,_,N,F,D,A,R=5,G=0){const j=N.clone().sub(_).normalize(),I=new He(0,0,1).cross(j);I.lengthSq()<.005&&I.copy(Fe).cross(j),I.normalize();const B=j.clone().cross(I),X=n(0,we),H=_.distanceTo(N),K=(F-D)/Math.max(H,.001),Z=se=>I.clone().multiplyScalar(Math.cos(X+se*we/R)).addScaledVector(B,Math.sin(X+se*we/R)),Y=V===l,J=Math.max(1,Math.round(we*F/T)),te=_.y/(T*1.6),ne=te+H/(T*1.6),oe=(se,pe)=>Y?[se/R*J,pe?ne:te]:Gs,re=ue(A,n(.86,1.12)*(Y&&!G?h.bark:1)),ie=ue(re,_.y<.3?.58:.86);V.tag=G;for(let se=0;se<R;se++){const pe=Z(se),Me=Z(se+1),Pe=pe.clone().addScaledVector(j,K).normalize(),Le=Me.clone().addScaledVector(j,K).normalize(),ee=_.clone().addScaledVector(pe,F),ae=_.clone().addScaledVector(Me,F);if(D>0){const ge=N.clone().addScaledVector(pe,D),ke=N.clone().addScaledVector(Me,D);V.tri(ee,ae,ge,ie,ie,re,Pe,Le,Pe,oe(se,0),oe(se+1,0),oe(se,1)),V.tri(ge,ae,ke,re,ie,re,Pe,Le,Le,oe(se,1),oe(se+1,0),oe(se+1,1))}else{const ge=Pe.clone().add(Le).normalize();V.tri(ee,ae,N,ie,ie,re,Pe,Le,ge,oe(se,0),oe(se+1,0),oe(se+.5,1))}}V.tag=0}function z(V,_,N,F){const D=new He(V.x-_.x,0,V.z-_.z);return D.lengthSq()<.0025&&D.copy(qe(N,1)),D.normalize().multiplyScalar(.82).addScaledVector(Fe,F).normalize()}function b(V,_,N,F,D,A,R,G){const j=ue(R,n(.72,1.3)*h.pine),I=ue(j,n(1.12,1.45)).lerp(new mt(7843207),.06+.061*G),B=ue(j,.42),X=[_.clone().addScaledVector(qe(F,1),-D*.06),le(_,F,D*.5,-A*.38),le(_,F,D,-A)],H=qe(F+Math.PI/2,1),K=D*n(.4,.5);for(const Z of[-.5,.5]){const Y=H.clone().multiplyScalar(Math.cos(Z)).addScaledVector(Fe,Math.sin(Z)),J=X.map((te,ne)=>{const oe=[te.clone().addScaledVector(Y,-K),te.clone().addScaledVector(Y,K)],re=.85-.25*ne,ie=[B,j,I][ne];return{p:oe,n:oe.map(se=>z(se,N,F,re)),c:[ie,ie],v:ne/2}});V.card(J,za.pine,o()<.5)}}function w(V,_,N=0,F=!1){const D=N?d:l,A=N?d:c,R=ue(v,n(.48,.85)),G=i(p),j=_*n(.18,.253)*(F?1.35:1),I=qe(o()*we,_*n(.015,.079)),B=Y=>V.clone().addScaledVector(Fe,_*Y).addScaledVector(I,Y);if(k(D,B(-.02),B(.93),_*.039,0,R,N?5:9),!N)for(let Y=0;Y<8;Y++){const J=Y*2.4;k(D,B(n(.04,.11)),le(V,J,_*n(.06,.136),-.05),_*n(.012,.029),.017,R),k(D,B(.12+Y*.063),le(B(.095+Y*.064),J,_*.131),_*.012,0,R,4)}const X=N===2?4:N?7:10;if(N===2){for(let Y=0;Y<X;Y++){const J=Y/(X-1),te=.36+J*.64,ne=Math.round(8-J*4),oe=o()*we,re=ue(G,(.54+J*.65)*n(.8,1.13));for(let ie=0;ie<ne;ie++){const se=oe+(ie+o()*.26)*we/ne,pe=B(te+n(-.02,.025)),Me=j*(1-.75*J)*n(.77,1.2),Pe=_*(n(.14,.206)-J*.044),Le=nt=>le(pe,se+we/ne*nt,Me*(1-.39*Math.abs(nt))*n(.78,1.15),-Pe*n(.81,1.11)),ee=ue(re,n(.69,1.38)),ae=ue(ee,n(1.18,1.8)).lerp(new mt(7843207),.06+.061*J),ge=qe(se,.75,1).normalize(),ke=ue(ee,.39),he=Le(-.8),Ft=Le(.8),$t=Le(0);A.tri(pe,he,$t,ke,ee,ae,ge),A.tri(pe,$t,Ft,ke,ae,ee,ge)}}return}const H=ue(G,.42),K=7,Z=F?.49:.34;for(let Y=0;Y<K;Y++){const J=Y*we/K,te=(Y+1)*we/K,ne=le(B(Z-.04),J,j*.5),oe=le(B(Z-.04),te,j*.5),re=B(.97);A.tri(ne,oe,re,ue(H,.6),ue(H,.6),H,z(ne,V,J,.7),z(oe,V,te,.7),Fe)}A.tag=1;for(let Y=0;Y<X;Y++){const J=Y/(X-1),te=Z+J*(.98-Z),ne=Math.round((N?7:11)-J*4),oe=o()*we,re=ue(G,(.54+J*.65)*n(.8,1.13));for(let ie=0;ie<ne;ie++){const se=oe+(ie+o()*.3)*we/ne,pe=B(te+n(-.02,.025)),Me=j*(1-.72*J)*n(F?.68:.8,F?1.32:1.2);b(A,pe,B(te),se,Me*1.12,_*(n(.12,.19)-J*.04),re,J)}}A.tag=0}function y(V,_,N,F,D){const A=X=>X.clone().sub(_).multiply(new He(1,1.55,1)).normalize(),R=_.clone().addScaledVector(Fe,N*.42),G=_.clone().addScaledVector(Fe,-N*.32),j=ue(F,.34);let I=le(_,0,N*.52);for(let X=1;X<=7;X++){const H=le(_,X*we/7,N*n(.44,.58),N*n(-.08,.1));V.tri(R,H,I,j,ue(j,.7),ue(j,.7),Fe,A(H),A(I)),V.tri(G,H,I,ue(j,.4),ue(j,.6),ue(j,.6),Fe.clone().negate(),A(H),A(I)),I=H}V.tag=1;const B=Math.round(D*.5);for(let X=0;X<B;X++){const H=.95-1.4*(X+.5)/B,K=Math.sqrt(Math.max(0,1-H*H)),Z=X*2.4+n(-.3,.3),Y=_.clone().add(new He(Math.cos(Z)*K*N*.6,H*N*.5,Math.sin(Z)*K*N*.6)),J=A(Y),te=Math.abs(J.y)>.92?new He(1,0,0):Fe.clone().cross(J).normalize(),ne=J.clone().cross(te),oe=ue(F,n(.78,1.18)*(1+H*.55)*h.leaf),re=N*n(.7,.95);for(let ie=0;ie<2;ie++){const se=n(0,we)+ie*Math.PI/2,pe=n(.35,.75),Me=te.clone().multiplyScalar(Math.cos(se)).addScaledVector(ne,Math.sin(se)),Pe=J.clone().cross(Me).multiplyScalar(Math.cos(pe)).addScaledVector(J,Math.sin(pe)),Le=[0,1].map(ee=>{const ae=Y.clone().addScaledVector(Pe,re*(ee-.42)),ge=[ae.clone().addScaledVector(Me,-re*.5),ae.clone().addScaledVector(Me,re*.5)],ke=ue(oe,ee?1.12:.62);return{p:ge,n:ge.map(A),c:[ke,ke],v:ee}});V.card(Le,za.leaf,o()<.5)}}V.tag=0}function S(V,_,N){const F=N?new mt(12895403):new mt(6443077),D=_*(N?.027:.045),A=N?1:0;let R=V;for(let j=0;j<7;j++)k(l,le(V,j,.025,_*.096),le(V,j,D*n(2,4),-.07),D*.66,0,v);const G=o()*we;for(let j=0;j<6;j++){const I=D*(1-j*.15),B=le(R,G,n(.01,.045)*_,_/6),X=le(B,o()*we,_*(N?.028:.073));if(k(l,R,X,I,I-D*.134,F,8,A),j>0)for(let H=0;H<(N?2:1);H++){const K=j*2.4+H*3.4,Z=le(R,K,_*n(.08,.17),_*n(.02,.1)),Y=le(Z,K+.4,_*.058,_*n(.09,.21));k(l,R,Z,I*.64,I*.43,F,5,A),k(l,Z,Y,I*.43,0,v);const J=le(Z,K-.9,_*.082,_*.066);k(l,Z,J,I*.26,I*.17,v),k(l,J,le(J,K-.54,_*.069,_*.095),I*.17,0,v),k(l,Z.clone().lerp(Y,.68),le(Y,K+1.3,_*.055,-_*.03),I*.16,0,v),N&&j>1&&y(c,Y,_*n(.123,.21),i([10459469,9149268,6455376,11252830]),39)}R=X}}function P(V,_,N,F=!1){const D=F?d:u,A=i([5592421,5462376,4737625,6055018,6842485]),R=A.clone().lerp(i(m),n(.08,.68)),G=F?6:7,j=o()*we,I=qe(o()*we,_*.21),B=[];for(let H=0;H<G;H++)B.push(qe(j+H*we/G,_*n(.83,1.14),N*n(.8,1.11)));const X=V.clone().addScaledVector(Fe,N).add(I);for(let H=0;H<G;H++){const K=B[H],Z=B[(H+1)%G],Y=ee=>V.clone().add(new He(ee.x,-N*.3,ee.z)),J=ee=>V.clone().addScaledVector(ee,.89).addScaledVector(I,.75),te=ee=>X.clone().addScaledVector(new He(ee.x,ee.y-N,ee.z),.57),ne=Y(K),oe=Y(Z),re=J(K),ie=J(Z),se=te(K),pe=te(Z),Me=ue(A,n(.51,1.13)),Pe=ue(Me,.35),Le=ue(R,n(.73,1.24));D.tri(ne,oe,re,Pe,Pe,Me),D.tri(re,oe,ie,Me,Pe,Me),D.tri(re,ie,se,Me,Me,Le),D.tri(se,ie,pe,Le,Me,Le),D.tri(se,pe,X,Le,Le,R)}}function $(V,_){const N=i([7709261,5870438,8494676,5936212]),F=x(V.x,V.z);f.tag=1;for(let D=0;D<7;D++){const A=D*2.4+o()*.31,R=_*n(.6,1.25),G=H=>le(V,A,R*H,_*(1.3*H-H*H*.98)),j=ue(N,n(.75,1.2)*h.fern),I=qe(A+Math.PI/2,1),B=_*n(.26,.32),X=[0,.25,.5,.75,1].map(H=>{const K=G(H),Z=-_*(.03+.07*H),Y=[K.clone().addScaledVector(I,-B).add(new He(0,Z,0)),K.clone().add(new He(0,_*.02,0)),K.clone().addScaledVector(I,B).add(new He(0,Z,0))],J=[-1,0,1].map(ne=>qe(A,.38,1).addScaledVector(I,ne*.38).normalize()),te=H?ue(j,.62+.75*H):F.clone().lerp(ue(j,.5),.45);return{p:Y,n:J,c:[te,te,te],v:H}});f.card(X,za.fern,o()<.5)}f.tag=0}function U(V,_){const N=i([5601340,5076806,7640148,10131018,6522445,5735784]),F=x(V.x,V.z);f.tag=.8;for(let D=0;D<6;D++){const A=o()*we,R=le(V,A,_*o()*.59),G=_*n(.43,1.12),j=G*n(.1,.81),I=_*n(.05,.1),B=qe(A+Math.PI/2,1),X=pe=>le(R,A,j*pe*pe,G*(1.12*pe-.12*pe*pe)),H=X(.5),K=X(1),Z=F.clone().lerp(N,.2),Y=ue(N,n(.62,.9)).lerp(F,.25),J=ue(N,n(.88,2.26)),te=R.clone().addScaledVector(B,-I),ne=R.clone().addScaledVector(B,I),oe=H.clone().addScaledVector(B,-I*.62),re=H.clone().addScaledVector(B,I*.62),ie=qe(A,.3,1).normalize(),se=qe(A,.48,1).normalize();f.tri(te,ne,re,Z,Z,Y,Fe,Fe,ie),f.tri(te,re,oe,Z,Y,Y,Fe,ie,ie),f.tri(oe,re,K,Y,Y,J,ie,ie,se)}f.tag=0}function C(V){const _=i([12827391,12366079,9863379,14864281]);for(let N=0;N<6;N++){const F=N*2.4,D=le(V,F,n(.03,.21),n(.15,.52));f.tri(V,le(V,F+.85,.025),D,new mt(7902043),void 0,void 0,Fe);for(let A=0;A<4;A++){const R=A*we/4;f.tri(D,le(D,R-.53,.056,.044),le(D,R+.53,.056,.049),ue(_,.52),ue(_,1.73),ue(_,1.37),Fe)}}}function E(V){const _=i([14118453,12539445,12944969]);for(let N=0;N<4;N++){const F=n(.075,.19),D=le(V,N*2.4,o()*.23),A=le(D,N,.029,F);k(r,D,A,F*.21,F*.14,new mt(14072721),4),k(r,A,A.clone().addScaledVector(Fe,F*.51),F*.68,0,_,7)}}const O={x:6,z:8,h:9.4};function L(V,_,N,F="pine"){F!=="pine"?N=Math.min(7.1,N):(V!==O.x||_!==O.z)&&(N=Math.min(8.82,N));const D=new He(V,a(V,_),_);t.push({x:V,z:_,r:N*.049}),F==="pine"?w(D,N):S(D,N,F==="birch");for(let A=0;A<13;A++)U(le(D,o()*we,n(.32,1.29)),n(.19,.53));$(le(D,o()*we,.59),.57),o()<.5&&E(le(D,o()*we,.54))}function W(V,_){const N=ue(v,.91);for(let F=0;F<6;F++){const D=F*2.4+o()*.45,A=_*n(.56,1.05),R=le(V,D,.097,.54),G=le(V,D,.32*A,.12),j=le(G,D+n(-.64,.64),A*.38,-.069),I=le(j,D+n(-.82,.82),A*.38,-.079);k(l,R,G,.19,.124,N,6),k(l,G,j,.13,.074,N,6),k(l,j,I,.075,.016,N,5),F%2&&k(l,j,le(j,D+1.05,A*.29,-.078),.054,0,N,5)}}function q(V,_){l.mount("Rooted trunks",V,_,!1,!0,!0,"bark"),c.mount("Forest crowns",V,_,!0,!0,!0,"leaf"),f.mount("Understory",V,_,!0,!1,!1,"leaf"),g.mount("Thickets",V,_,!0,!0,!0,"leaf"),r.mount("Leaf litter",V,_,!1,!1,!1),u.mount("Mossy outcrops",V,_,!1,!0,!0),d.mount("Outer ridges",V,_,!1,!0,!1,"leaf")}return{rand:o,range:n,pick:i,shrubs:m,tree:O,batches:{trunks:l,crowns:c,low:f,litter:r,crags:u,back:d,thickets:g},plant:L,pine:w,roots:W,hardwood:S,tuft:y,slab:P,fern:$,grass:U,blooms:C,mushrooms:E,mount:q}}const Qn=Math.PI*2;function u0(e,t,a,s){const{pine:o,roots:n,rand:i,range:l,grass:c,fern:f,tuft:r,pick:u,shrubs:d,batches:g}=e,p=[[-7.98,29.45,9.8],[10.04,28.05,8.85],[-8.4,17,8.6],[8.65,16.09,8.9],[-33.77,9.3,9.9],[-18,9,8.6],[17.2,7.1,9.3],[33.55,8.4,9.9],[-8.63,6.91,9.4],[8.7,7.89,9.7],[-8.89,-17,9.3],[9.45,-17,9.8]],m=(x,h,T)=>!t.some(k=>Math.hypot(x-k.x,h-k.z)<k.r+T),v=(x,h,T)=>new Q(x.x+Math.cos(h)*T,0,x.z+Math.sin(h)*T);function M(x,h){const T=i()*Qn;for(let z=0;z<14;z++){const b=v(x,T+z*2.4,l(.46,1.44)*h);c(b,l(.12,.43)),z%5===1&&f(b,l(.31,.66))}const k=v(x,T,h*.7);r(g.thickets,k.setY(.31),.66,u(d),19)}for(const[x,h,T]of p){if(!m(x,h,.7)||br(x,h)<.74)continue;const k=new Q(x,0,h);o(k,T,0,!0),n(k,2.63),M(k,1.21),t.push({x,z:h,r:T*.049})}for(const[x,h]of a)Dt(x,h)<3.5&&n(new Q(x,0,h),l(1.45,2.55));for(let x=0;x<850;x++){const h=l(-38,38),T=l(-38,38),k=Dt(h,T);if(k<.43||k>2.6||!m(h,T,.85))continue;const z=new Q(h,0,T);if(i()<.43&&m(h,T,1.46)){const b=l(3.8,7.4);o(z,b),t.push({x:h,z:T,r:b*.049})}M(z,.82)}for(const{x,z:h,r:T}of s){if(bn(x,h)<-5.46)continue;const k=i()*Qn,z=new Q(x,0,h);for(let b=0;b<11;b++){const w=v(z,k+l(-1.6,1.6),T*l(.75,1.4)+l(.04,.34));c(w,l(.12,.38)),b===0&&i()<.36&&f(w,l(.26,.58))}}for(const[x,h,T]of[[-5.76,23.69,.49],[-6.28,24.32,.31],[-5.24,21.77,.52],[4.8,22.19,.44],[5.92,24.26,.33],[8.08,26.43,.43]]){const k=new Q(x,0,h);for(let z=0;z<13;z++){const b=i();c(v(k,z*2.4,.52*b),T*(1-.65*b))}}}const wr=e=>Math.max(0,Math.min(1,e));function Ya(e){return e=wr(e),e*e*(3-2*e)}function Mn(e,t,a){const s=a+.58*Math.sin(.91*e+.48*t)+.4*Math.cos(t*.57-e*.45);return Ya((s+3.12)/6.42)}function d0(e,t,a){const s=a/t,o=i=>(i+.5-t/2)*s,n=i=>Math.floor(i/s+t/2);for(const i of ja){const{width:l}=i,c=i===ja[0]?[[2.65,34.3],[1.06,29.25],...i.pts]:i.pts;for(let f=0;f<c.length-1;f++){let p=function(M,x){const h=(d[M]-r[M])*.5,T=(g[M]-u[M])*.5,k=d[M]-u[M];return u[M]+x*(h+x*(3*k-T-2*h+x*(h+T-2*k)))};const r=c[Math.max(0,f-1)],u=c[f],d=c[f+1],g=c[Math.min(c.length-1,f+2)];let[m,v]=u;for(let M=1;M<=8;M++){const x=p(0,M/8),h=p(1,M/8),T=x-m,k=h-v,z=T*T+k*k,b=n(Math.min(m,x)-l),w=n(Math.max(m,x)+l),y=n(Math.min(v,h)-l),S=n(Math.max(v,h)+l);for(let P=y;P<=S;P++)for(let $=b;$<=w;$++){const U=o($),C=o(P),E=wr(((U-m)*T+(C-v)*k)/z),O=Math.hypot(U-m-E*T,C-v-E*k),L=4*($+P*t),q=(.48+.52*Ya((bn(U,C)+9)/6))*Ya((l-.32-O)/1.9);e[L+1]=Math.max(e[L+1],Math.round(255*q)),O<l&&(e[L+2]=Math.max(e[L+2],Math.round(255*(1-O/3.2))))}m=x,v=h}}}}const jt=e=>Math.max(0,Math.min(1,e)),m0=(e,t)=>.34*Math.sin(.95*e+.72*t)+.22*Math.cos(1.65*t-.85*e)+.09*Math.sin(4.1*e+3.7*t),p0=(e,t)=>.5+.26*Math.sin(e*.27+t*.19)+.17*Math.sin(t*.43-e*.23+1.4)+.07*Math.sin(e*1.1+t*.85);function wo(e,t,a=Dt(e,t)){const s=m0(e,t),o=p0(e,t),n=wn(e,t)+s*1.22+.84*(o-.5),i=a+s*.95,l=jt((-n+.4)*.95)*jt(.72+.35*o),c=jt((-i+1.1)*.42)*jt(.76+.32*o+s*.12),f=jt(c)*(1-l),r=Math.max(0,1-l-f),u=r*jt(.18+.48*Math.cos(t*.85+e*.52)+s*.55+.22*Math.sin(e*1.9-t));return[Math.max(0,r-u),f,l,u]}const yr=(e,t)=>jt((wn(e,t)+1.8)/1.6);function h0(e,t){const a=new Uint8Array(e*e*4),s=new Uint8Array(a.length),o=n=>((n+.5)/e-.5)*t;for(let n=0;n<e;n++)for(let i=0;i<e;i++){const l=o(i),c=o(n),f=Dt(l,c),r=4*(i+n*e),u=wo(l,c,f);for(let d=0;d<4;d++)a[r+d]=Math.round(255*u[d]);s[r]=Math.round(255*yr(l,c)),s[r+3]=Math.round(255*Mn(l,c,f))}return d0(s,e,t),{colour:a,masks:s}}const v0={field:wo,rim:yr,woodland:{raster:h0},cx:0,cz:0,size:112,setts:.9,n:1024},Ae=Q,st=Math.PI*2;function g0(e,t,a){const s=yn(wo,t,()=>0,77419),{rand:o,range:n,pick:i,shrubs:l,batches:{thickets:c,litter:f},plant:r,pine:u,tuft:d,slab:g,fern:p,grass:m,blooms:v,mushrooms:M}=s,[x,h,T,k]=Vs,z=[],b=t.slice();for(let U=x-12;U<=T+12;U+=2.65)for(let C=h-12;C<=k+12;C+=2.65){const E=U+n(-.95,.95),O=C+n(-.95,.95);if(Dt(E,O)<1.55||z.some(([_,N])=>Math.hypot(_-E,N-O)<2.65)||t.some(_=>Math.hypot(_.x-E,_.z-O)<_.r+1.15))continue;const W=Math.max(x-E,E-T,h-O,O-k,0);if(o()>(W>0?.86:.74))continue;const q=n(5.4,10.2)+Math.min(W,6)*.25,V=o()<.18?"birch":o()<.14?"dead":"pine";z.push([E,O]),r(E,O,q,V)}const w=T-x,y=k-h;function S(U,C){const E=2*(w+y)+st*C;U=(U%E+E)%E;const O=[w,C*st/4,y,C*st/4,w,C*st/4,y,C*st/4],L=(W,q)=>{if(W===0)return new Ae(x+q,0,h-C);if(W===1){const _=-Math.PI/2+q/C;return new Ae(T+C*Math.cos(_),0,h+C*Math.sin(_))}if(W===2)return new Ae(T+C,0,h+q);if(W===3){const _=q/C;return new Ae(T+C*Math.cos(_),0,k+C*Math.sin(_))}if(W===4)return new Ae(T-q,0,k+C);if(W===5){const _=Math.PI/2+q/C;return new Ae(x+C*Math.cos(_),0,k+C*Math.sin(_))}if(W===6)return new Ae(x-C,0,k-q);const V=Math.PI+q/C;return new Ae(x+C*Math.cos(V),0,h+C*Math.sin(V))};for(let W=0;W<8;W++){if(U<=O[W])return L(W,U);U-=O[W]}return L(0,0)}for(const[U,C,E,O,L]of[[13.5,2.1,[2,2.8],[1.9,5],[5.5,10.5]],[18.5,2.9,[3.4,5.6],[4.2,7.2],[6.5,11.5]]]){const W=2*(w+y)+st*U;for(let q=0;q<W;q+=C){const V=S(q+n(0,C*.4),U+n(-.8,.8)),_=n(O[0],O[1]);g(V,n(E[0],E[1]),_,!0),u(V.clone().setY(_*.77),n(L[0],L[1]),1)}}for(let U=0;U<320;U++){const C=n(23,38),E=2*(w+y)+st*C;u(S(o()*E,C),n(9.5,22),2)}const P=t.slice();for(let U=0;U<420;U++){const C=new Ae(n(x-6,T+6),0,n(h-6,k+6));if(Dt(C.x,C.z)<.7)continue;const O=n(.24,.86);if(!P.some(L=>Math.hypot(L.x-C.x,L.z-C.z)<L.r+.35)){if(o()<.48){const L=O*n(.58,1.25);g(C,O,L),t.push({x:C.x,z:C.z,r:O*.88,y:0});for(let W=0;W<3;W++)g(C.clone().add(new Ae(Math.cos(W*2.4),0,Math.sin(W*2.4)).multiplyScalar(O)),O*n(.2,.45),L*n(.2,.55))}else for(let L=0;L<3;L++)d(c,C.clone().add(new Ae(Math.cos(L*2.4)*O*.42,O*.52,Math.sin(L*2.4)*O*.42)),O*n(.68,1.08),i(l),21);for(let L=0;L<8;L++){const W=o()*st,q=O*n(.8,1.45);m(C.clone().add(new Ae(Math.cos(W)*q,0,Math.sin(W)*q)),n(.15,.4))}}}for(let U=0;U<8200;U++){const C=n(x-8,T+8),E=n(h-8,k+8);if(Dt(C,E)<-1.8)continue;const[L,W,,q]=wo(C,E);if(o()>L+q*.85+W*.1)continue;const V=new Ae(C,0,E),_=n(.16,.48);for(let N=0;N<4;N++){const F=N*2.4,D=o()*.42;m(V.clone().add(new Ae(Math.cos(F)*D,0,Math.sin(F)*D)),_*n(.65,1.25))}o()<.11?p(V,n(.32,.72)):o()<.15?v(V):o()<.045&&M(V)}for(let U=0;U<2e3;U++){const C=n(x-6,T+6),E=n(h-6,k+6),[,O,,L]=wo(C,E);if(o()>.26+L-O*.16)continue;const W=i([10117682,6305309,7751468,9663818,7566667]);for(let q=0;q<10;q++){const V=o()*st,_=o()**2*1.4,N=o()*st,F=new Ae(C+Math.cos(N)*_,.016+o()*.01,E+Math.sin(N)*_),D=n(.012,.041),A=(j,I,B=0)=>F.clone().add(new Ae(Math.cos(V+j)*I,B,Math.sin(V+j)*I)),R=A(-1.57,D,.016),G=A(1.57,D);f.tri(R,G,A(0,D*1.75),new et(W),new et(W),new et(W).multiplyScalar(1.25),new Ae(0,1,0)),f.tri(R,G,A(0,-D*1.32,.01),new et(W),new et(W),new et(W).multiplyScalar(.7),new Ae(0,1,0))}}u0(s,t,z,b),s.mount(e,a);const $=z[0]??[10,24];return{tree:{x:$[0],z:$[1],h:8.5}}}function zn(e,t,a,s){const o=_t(7984),n=t.map(d=>[d.x,d.y,d.z,d.size,o()*97]),i=[];n.forEach((d,g)=>{if(!t[g].hearth){i.push(d);return}const[p,m,v,,M]=d;i.push([p,m,v,.48,M]);for(let x=0;x<6;x++){const h=x*Math.PI/3+M;i.push([p+Math.cos(h)*.247,m+.038,v+Math.sin(h)*.247,.22+.11*(x%3),M+x*7.3])}});const l=[],c=[];for(const[d,g,p,m]of n)for(let v=0;v<(m<.3?2:m<1?7:19);v++)l.push([d,g,p,m,o()*94]);if(s){const[d,g,p,m]=s.bounds,v=(M,x)=>[d+M*(p-d),g+x*(m-g)];for(let M=0;M<s.spores;M++){const[x,h]=v(o(),o()),T=o()*3.6;l.push([x,s.floor(x,h)+T+.42,h,-1-T,o()*93])}if(s.mist==="woodland"){const M=.5*Math.max(p-d,m-g)+24;for(const x of[.18,.71])c.push([(d+p)/2,x,(g+m)/2,M,x])}else for(let M=0;M<s.mist;M++){const[x,h]=v(o(),o());c.push([x,s.floor(x,h)+.15+o()*.52,h,2.1+o()*3.7,o()*52])}}else{for(let d=0;d<310;d++){const g=(o()-.5)*32,p=o()*3.6,m=(o()-.5)*32;l.push([g,p+.42,m,-1-p,o()*93])}for(let d=0;d<46;d++){const g=d*2.4,p=6.3+o()*12.7;c.push([Math.cos(g)*p,.15+o()*.52,Math.sin(g)*p,2.1+o()*3.7,o()*52])}}const f=_t(3119);for(const[d,g,p,m]of n){if(m<.4)continue;const v=m<.6?5:10;for(let M=0;M<v;M++)c.push([d,g,p,-m,(M+f()*.36)/v])}function r(d,g,p,m,v,M){const x=new ha;x.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),x.setIndex([0,1,2,2,3,0]),x.setAttribute("origin",new sa(new Float32Array(p.flatMap(z=>z.slice(0,3))),3)),x.setAttribute("sizeSeed",new sa(new Float32Array(p.flatMap(z=>z.slice(3))),2)),x.instanceCount=p.length;const h=`
uniform float time,ambientTime,mistFlat,moteRise;
varying vec2 p;
varying float seed;
varying float sc;
varying float fade;
varying vec3 world;
varying float base;
varying float fire;
`,T=new Nt({transparent:!0,depthWrite:!1,side:to,forceSinglePass:!0,blending:m?an:pi,uniforms:{time:a.time,ambientTime:a.ambientTime,moteRise:a.moteRise,shade:a.shade,airRange:a.airRange,rimTex:a.rimTex,splatXf:a.splatXf,veilMul:a.veilMul,haze:a.haze,mistFlat:{value:s?1:0},mistCol:a.mistCol,mistAlpha:a.mistAlpha,beamAdd:a.beamAdd,beamGain:a.beamGain,fireEdge:a.fireEdge,fireBody:a.fireBody,fireCore:a.fireCore,emberLo:a.emberLo,emberHi:a.emberHi,fireAir:a.fireAir,cinderCol:a.cinderCol,sporeA:a.sporeA,sporeB:a.sporeB},vertexShader:h+`
attribute vec3 origin;
attribute vec2 sizeSeed;
void main(){
p=position.xy;
sc=sizeSeed.x;
seed=sizeSeed.y;
fade=1.;
world=origin;
base=origin.y;
fire=0.;
vec2 screenOffset=vec2(0.);
${v}
vec4 mv=modelViewMatrix*vec4(world,1.);
mv.xy+=screenOffset;
gl_Position=projectionMatrix*mv;
}
`,fragmentShader:h+`
uniform sampler2D shade,rimTex;
uniform vec2 airRange;
uniform vec3 splatXf;
uniform float veilMul;
uniform vec3 haze,mistCol,beamAdd,fireEdge,fireBody,fireCore,emberLo,emberHi,fireAir,cinderCol,sporeA,sporeB;
uniform float mistAlpha,beamGain;
float cloud(vec2 uv){ return texture2D(shade,uv).r; }
float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
vec2 hash2(vec2 q){ q=vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))); return fract(sin(q)*43758.5453); }

vec2 plates(vec2 x){
vec2 n=floor(x),f=fract(x),mg=vec2(0.),mr=vec2(0.);
float md=8.;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
vec2 g=vec2(i,j),r=g+hash2(n+g)-f;
float d=dot(r,r);
if(d<md){md=d;mr=r;mg=g;}
}
float ed=8.;
for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
vec2 g=mg+vec2(i,j),r=g+hash2(n+g)-f;
if(dot(mr-r,mr-r)>1e-5)ed=min(ed,dot(.5*(mr+r),normalize(r-mr)));
}
return vec2(ed,hash2(n+mg).x);
}
void paint(){${M}}
void main(){
paint();


float falloff=1.-smoothstep(airRange.x,airRange.y,1./gl_FragCoord.w);
gl_FragColor.a*=falloff*falloff;
}
`}),k=new Ye(x,T);k.name=d,k.renderOrder=g,k.frustumCulled=!1,e.add(k)}r("Hollow mist",2,c,!1,`
if(sc<0.){
float life=fract(time*.146+seed);
float h=life*3.42,ph=seed*19.;
float eddy=sin(2.7*h-time*.91+origin.z);
world.y-=sc*(.28+h);
world.xz-=sc*vec2(.09*h*h+.13*eddy+.054*sin(ph+h),.11*h+.11*cos(h*2.+ph));
screenOffset=-sc*p*vec2(.16+.72*life,.34+.49*life);
fade=smoothstep(0.,.16,life)*(1.-smoothstep(.34,1.,life))*(-sc);
}else if(sc>15.){
world.xz+=p*sc;
}else{
float a=seed*7.5;
vec2 along=vec2(cos(a),sin(a));

float rim=mistFlat>.5?.6:smoothstep(5.,9.,length(origin.xz));
if(mistFlat<.5)world.y*=1.-.42*rim;
world.xz+=along*(p.x*sc+.86*sin(seed+ambientTime*.14)+.27*sin(seed*2.3+ambientTime*.33));
world.xz+=vec2(-along.y,along.x)*p.y*sc*(.31+.1*rim);
world.y+=.07*sin(world.x*1.57+ambientTime*.62+seed)*(1.-.5*rim);
}
`,`
if(sc<0.){
float r=length(p);
vec2 q=p*.14+vec2(seed*3.7,-time*.02);
float curl=cloud(q+.35*vec2(cloud(q*1.9+seed),cloud(q*1.9-seed))-.17);
float wisp=cloud(p*.3+vec2(seed*5.1,-time*.04));
float body=1.-smoothstep(.08,.95,r+(.5-curl)*.62+(.5-wisp)*.22);
float warm=1.-smoothstep(.38,1.9,(world.y-base)/(-sc)+.34*p.y);
vec3 smoke=mix(mix(haze,mistCol*.48,.58),fireAir*.48,warm*.86);
gl_FragColor=vec4(smoke*(.75+.5*wisp),.41*body*fade*(.55+.45*curl));
return;
}
if(sc>15.){


float upper=step(.5,base);
vec2 uv=world.xz*vec2(.031,.061)+seed+vec2(-.004,.001)*ambientTime*(1.+upper);
vec2 curl=vec2(cloud(uv*.72+ambientTime*.002),cloud(uv*.68+.41-ambientTime*.0024))-.5;
float edge=texture2D(rimTex,(world.xz-splatXf.xy+curl*2.35)*splatXf.z+.5).a;
vec2 drift=uv+curl*.28;
float billow=cloud(drift+.22);
float thread=cloud(drift*2.6-vec2(ambientTime*.004,.17));
float n=smoothstep(.27,.69,.78*billow+.38*thread);
float dist=1./gl_FragCoord.w;
float pool=smoothstep(.015,.93,edge)*mix(.57,1.35,smoothstep(11.,26.,dist));
float density=mix(.21+.69*n,.5*n*n,upper);
vec3 vapour=mix(haze,mistCol,.34+.35*billow);
gl_FragColor=vec4(vapour,mistAlpha*pool*density*(.56+veilMul));
return;
}
vec2 v=world.xz*.063+seed;
vec2 warp=vec2(cloud(v*.71+ambientTime*vec2(.009,-.004)),cloud(v*.71+vec2(.31,.17)-ambientTime*vec2(.006,.011)))-.5;
v+=warp*.38;
float n=cloud(v+ambientTime*vec2(.012,.002));
float detail=cloud(v*2.67-ambientTime*vec2(.018,.009));
float wisp=cloud(v*5.9+ambientTime*vec2(.031,-.017));
float density=smoothstep(.2,.78,n*.62+detail*.33+wisp*.2);
float e=dot(p,p)+.5*(detail-.5)+.28*(wisp-.5);
float feather=1.-smoothstep(0.,.92,e);
feather*=feather*(1.-smoothstep(.7,1.,abs(p.x)))*(1.-smoothstep(.6,1.,abs(p.y)));
float rim=length(world.xz);
float pool=mistFlat>.5?1.3:.9+.75*smoothstep(5.,8.5,rim)*(1.-smoothstep(16.,22.,rim));
vec3 fog=mix(haze,mistCol,.48+.18*density);
gl_FragColor=vec4(fog,(mistAlpha/.155)*.2*density*feather*pool);
`);const u=[];for(const[d,g]of s?s.beams:[[-4.8,-2.4],[2.7,-6.3],[8,2],[-7,8],[4.8,7.6]])for(let p=0;p<5;p++){const m=d+o()*2.3,v=g+o()*.84;u.push([m,(s?s.floor(m,v):0)+.06,v,.15+o()*.87,o()*42])}r("Moonbeams",2,u,!0,`
vec3 axis=vec3(-.625,1.,-.5625);
float h=(p.y+1.)*4.;
world+=axis*h;
vec3 towardEye=normalize(cameraPosition-world);
vec3 side=normalize(cross(towardEye,axis));
world+=side*p.x*sc;
float align=abs(dot(towardEye,normalize(axis)));
fade=smoothstep(9.,15.,distance(cameraPosition,world))*(1.-smoothstep(.8,.96,align));
`,`
float dust=cloud(vec2(p.x*.5+seed,world.y*.075+ambientTime*.019));
float motes=cloud(vec2(p.x*1.25+seed*2.3,world.y*.21-ambientTime*.034));
float air=smoothstep(.22,.82,dust*.66+motes*.4);
float across=exp(-p.x*p.x*2.4)*(1.-smoothstep(.6,1.,abs(p.x)));
float ends=smoothstep(-1.,-.7,p.y)*(1.-smoothstep(.1,1.,p.y));
float power=(.013+.067*air)*fade*across*ends;
gl_FragColor=vec4(haze*1.52+beamAdd,power*beamGain);
`),r("Hot coals",3,n,!1,`
    world.y+=sc*.016;
    world.xz+=p*sc*(sc<1.?.318:.435);
  `,`
float r=length(p);
vec2 warp=vec2(cloud(p*.06+seed),cloud(p*.06+seed+.37))-.5;
vec2 cell=plates(p*3.7+seed*13.+warp*1.8);
float breathe=.58+.42*sin(time*1.7+seed+cell.y*6.283);
float flick=.86+.14*sin(time*7.3+cell.y*19.+seed);
float heat=clamp(1.1-r*.8,0.,1.);
float wide=.04+.06*breathe*heat;
float fissure=1.-smoothstep(0.,wide,cell.x);
float bleed=exp(-cell.x*7.)*(.35+.65*heat);
float grain=cloud(p*.045+seed*.5);
vec3 ash=mix(vec3(.03,.02,.018),vec3(.17,.135,.12),smoothstep(.35,1.,cell.y*.75+grain*.45));
ash=mix(ash,emberLo*1.9*breathe,clamp(bleed*.8+step(.74,cell.y)*.7*heat*breathe,0.,1.));
vec3 ember=mix(emberLo*2.4,emberHi*1.25,breathe*flick*heat);
vec3 light=mix(ash,ember,fissure*(.45+.55*heat));
light+=emberHi*.36*heat*heat*heat*breathe*.5;
light*=mix(1.,.3,smoothstep(.74,1.,r));
if(sc<.6)light=emberHi*flick*(.75+.25*heat);
gl_FragColor=vec4(light,1.-smoothstep(.88,1.,r));
`),r("Flame tongues",4,i,!1,`
    p.y=p.y*.5+.5;
    world.y+=sc*(p.y*1.5-.045);
    world.x+=p.y*p.y*sc*.165;
    screenOffset.x=p.x*(sc<1.?.59:.66)*sc;
  `,`
float y=p.y, t=time*5.+seed, x=p.x;
float n=cloud(vec2(x*.25+seed,y*.49-time*.55))-.5;
float w=cloud(vec2(x*.48+seed,y*1.03-time*.72))-.5;
float fine=cloud(vec2(x*.42+seed*1.7,y*.86-time*.95))-.5;
float shake=.105*sin(t-y*10.)+.072*cos(t*1.7-y*16.)+.44*n;
x-=shake*sqrt(y);
float center=abs(x)*1.86+y*(1.1+.18*sin(t))-.14*sin(y*6.);
float left=abs(x+.39+y*.08+.07*sin(t*2.-y*9.))*3.4+y*(1.9+.49*cos(t*1.26));
float right=abs(x-.3-y*.24+.03*sin(t*2.-y*11.))*4.2+y*(2.2+.56*sin(t*1.63));
float f=smin(center,smin(left,right,.12),.15)+.43*n+.3*w+.14*fine*y;
float intensity=1.-smoothstep(.58,1.05,f);
intensity*=smoothstep(0.,.06,y)*(1.-smoothstep(.78,1.,y));
float lick=1.-smoothstep(.04,.36,abs(x+.05*sin(y*9.-t*1.3))*2.5+y*1.5+.45*fine-.12*sin(y*15.-time*10.+seed));
vec3 tip=fireEdge*.44;
vec3 edge=fireEdge;
vec3 body=fireBody;
vec3 core=fireCore;
vec3 fire=mix(tip,edge,1.-smoothstep(.62,.95,f+y*.12));
fire=mix(fire,body,1.-smoothstep(.24,.84,f+y*.21));
fire=mix(fire,core,1.-smoothstep(.06,.42,f+y*.37));
fire+=fireCore*.38*lick*(1.-smoothstep(.3,.8,y));
gl_FragColor=vec4(fire,intensity*(.7+.3*(1.-smoothstep(.5,1.,f))));
`),r("Firelight in the air",5,n,!0,`
    world.y+=.42*sc;
    screenOffset=p*1.56*sc;
    fade=.86+.07*sin(seed+time*6.)+.11*sin(time*12.5+seed*3.);
  `,`
float r=length(p);
float radiance=(.49*exp(-r*5.8)+.079*exp(-r*r*5.1))*(1.-smoothstep(.64,1.,r));
gl_FragColor=vec4(fireAir,radiance*fade);
`),r("Cinders and spores",6,l,!0,`
float phase=seed*4.8;
float variation=fract(seed*2.71);
if(sc>0.){
float life=fract(time*(.35+.39*variation)+seed);
float y=life*(1.57+fract(seed*3.8)*1.57);
world.y+=sc*(.1+y);
world.xz+=sc*(vec2(cos(phase),sin(phase))*(.15+.21*life)
+vec2(.23*life*y+.085*sin(y*4.+phase),.092*cos(y*2.+seed)));
vec2 axis=vec2(.03*y+.15*sin(seed+y*3.),1.);
screenOffset=(p.x*vec2(axis.y,-axis.x)+p.y*axis*(1.+variation*2.9))*.023*sc;
fade=smoothstep(0.,.12,life)*(1.-smoothstep(.5,1.,life));
}else{
world.xz+=vec2(.84*sin(ambientTime*.37+phase),.57*cos(ambientTime*.46+seed));
screenOffset=p*(.023+variation*.036);
if(moteRise==0.){
world.y+=.42*sin(ambientTime*.83+seed);
fade=.14+.7*pow(.5+.5*sin(seed+ambientTime*(.54+variation)),2.);

if(variation>.84){
float loop=ambientTime*(.5+.5*fract(seed*5.3));
world.xz+=1.1*vec2(sin(loop+phase)+.4*sin(loop*2.7),cos(loop*.83+seed)+.4*cos(loop*2.3+phase));
world.y=base-.42-(-sc-1.)*.62+.35+.3*sin(loop*1.9+phase);
screenOffset=p*.2;
fade=smoothstep(.1,.75,sin(ambientTime*(.9+fract(seed*3.1))+phase));
fire=1.;
}
}else{

float lift=-sc-1.;
float h=fract((lift+moteRise*ambientTime)/3.6);
world.y+=h*3.6-lift;
fade=(.35+.35*variation)*smoothstep(0.,.14,h)*(1.-smoothstep(.86,1.,h));
}
}
`,`
float r=length(p);
if(fire>.5){
float bead=(exp(-r*r*150.)*5.+exp(-r*r*17.)*.2)*(1.-smoothstep(.8,1.,r));
gl_FragColor=vec4(sporeB*vec3(1.15,1.2,.8),bead*fade);
return;
}
float glow=exp(-r*4.7)*(1.-smoothstep(.65,1.,r));
vec3 light=sc>0.?cinderCol:mix(sporeA,sporeB,fract(seed*4.));
gl_FragColor=vec4(light,glow*fade);
`)}function x0(e){const t=e.getAttribute("position"),a=new Q,s=new Map,o=[],n=new Uint32Array(t.count/3);for(let i=0;i<t.count;i+=3){const l=Math.floor(t.getX(i)/6),c=Math.floor(t.getZ(i)/6),f=l+65536*c;let r=s.get(f);r===void 0&&(r=o.length,s.set(f,r),o.push({box:new nn,count:0,indices:new Uint32Array(0),visible:!1})),n[i/3]=r;const u=o[r];u.count+=3;for(let d=0;d<3;d++)u.box.expandByPoint(a.fromBufferAttribute(t,i+d))}for(const i of o)i.box.expandByScalar(.32),i.indices=new Uint32Array(i.count),i.count=0;for(let i=0;i<t.count;i+=3){const l=o[n[i/3]];l.indices[l.count++]=i,l.indices[l.count++]=i+1,l.indices[l.count++]=i+2}return o}function b0(e){if(e.length<32)return null;const t=24,a=new Map;for(const s of e){const{min:o,max:n}=s.box,i=Math.floor((o.x+n.x)/(2*t)),l=Math.floor((o.z+n.z)/(2*t)),c=i+65536*l;let f=a.get(c);f||(f={box:new nn,tiles:[],active:!1},a.set(c,f)),f.box.union(s.box),f.tiles.push(s)}return a.size*2>=e.length?null:[...a.values()]}function Mr(e,t,a){let s=!1;for(const o of e){const n=t!==null&&t.intersectsBox(o.box)||a!==null&&a.intersectsBox(o.box);n!==o.visible&&(s=!0),o.visible=n}return s}function w0(e,t,a){let s=!1;for(const o of e){const n=t.intersectsBox(o.box),i=a!==null&&a.intersectsBox(o.box);!n&&!i&&!o.active||(o.active=n||i,Mr(o.tiles,n?t:null,i?a:null)&&(s=!0))}return s}function y0(){const e=[],t=new ks,a=new at;function s(n){const i=n.geometry;if(i.index||i.attributes.position.count<12e3)return;const l=x0(i),c=new bt(new Uint32Array(i.attributes.position.count),1);return c.setUsage(Cs),i.setIndex(c),i.setDrawRange(0,0),e.push({mesh:n,tiles:l,index:c,groups:b0(l)}),l}function o(n,i,l){t.setFromProjectionMatrix(a.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),t.planes[4].constant-=Math.max(0,n.far-l);const c=i.castShadow;c&&i.shadow.updateMatrices(i);const f=c?i.shadow.getFrustum():null;for(const{mesh:r,tiles:u,index:d,groups:g}of e){const p=r.castShadow?f:null;if(!(g?w0(g,t,p):Mr(u,t,p)))continue;let v=0;for(const M of u)M.visible&&(d.array.set(M.indices,v),v+=M.indices.length);r.geometry.setDrawRange(0,v),v&&(d.clearUpdateRanges(),d.addUpdateRange(0,v),d.needsUpdate=!0)}}return{register:s,select:o}}const es=new $e;function F2(e,t,a=1){const s=e.projectionMatrix;es.set(t.x,t.y+1,t.z,1).applyMatrix4(e.matrixWorldInverse).applyMatrix4(s);const{x:o,y:n,z:i,w:l}=es,c=2*a;return Math.abs(i)<=l&&Math.abs(o)<=l+Math.min(.25*l,c*s.elements[0])&&Math.abs(n)<=l+Math.min(.25*l,c*s.elements[5])}function M0(e){const a=new WeakMap,s=()=>{const o=new Ts({depthPacking:Ls}),n=o.userData.body={value:1};return o.onBeforeCompile=i=>{i.uniforms.hero=e,i.uniforms.body=n,i.uniforms.shadowEnd={value:14.5},i.vertexShader=`uniform vec3 hero; uniform float shadowEnd; varying float fade;
`+i.vertexShader.replace("#include <project_vertex>",`
#include <project_vertex>
float d = distance(modelMatrix[3].xz, hero.xz);
fade = smoothstep(shadowEnd - 2.5, shadowEnd, d);
`),i.fragmentShader=`varying float fade; uniform float body;
`+i.fragmentShader.replace("#include <alphatest_fragment>",`
#include <alphatest_fragment>
float threshold = fract(52.982 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711, .005837))));
if (threshold < fade || threshold >= body) discard;
`)},o};return(o,n=null,i=1)=>{let l=a.get(o);l||a.set(o,l=s()),l.userData.body.value=i,o.customDepthMaterial=l,o.castShadow=!n||(n.x-e.value.x)**2+(n.z-e.value.z)**2<14.5**2}}function zr(e,t){return e.replace("#include <begin_vertex>",`
#include <begin_vertex>
vec3 p = transformed;
float sway = min(1., p.y*.16 + .08) * smoothstep(0., .35, p.y);
${t?`

float freeHem = clamp(2.6 * (sin(aux.x*3.14159) + sin(aux.y*3.14159)), 0., .58);
sway *= aux.z > 2.5 ? 0. : aux.z > .5 ? aux.y : freeHem;`:""}
float wave = sin(p.x*1.5 + p.z*.75 + ambientTime*1.15) + .32*sin(ambientTime*2.1 - p.z*2.1);
transformed += vec3(1., .07, .44) * sway * .136 * windMul * wave;
`)}function z0(e,t,a){const s=new Ts({depthPacking:Ls});return s.customProgramCacheKey=()=>a?"wind-canvas":"wind",s.onBeforeCompile=o=>{Object.assign(o.uniforms,{ambientTime:e,windMul:t}),o.vertexShader=`uniform float ambientTime, windMul;
`+(a?`attribute vec3 aux;
`:"")+zr(o.vertexShader,a)},s}const S0=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")??null;function k0(e){let t=null;return{paused:!1,advance(a){t!==null&&!this.paused&&!S0?.matches&&(e.value+=Math.max(0,a-t)),t=a}}}const Sr=`
uniform sampler2D shade;
float glitter=0.;

float crystals(vec3 at,float size){
vec3 c=floor(at*size),r=fract(sin(vec3(dot(c,vec3(127.1,311.7,74.7)),dot(c,vec3(269.5,183.3,246.1)),dot(c,vec3(113.5,271.9,124.6))))*43758.5453);
vec3 h=normalize(normalize(cameraPosition-at)+vec3(-.478,.765,-.43));
vec2 q=fract(at.xz*size)-.5-(r.xy-.5)*.5;
return pow(max(dot(normalize(r*2.-1.+vec3(0.,.9,0.)),h),0.),240.)*(1.-smoothstep(0.,.2,dot(q,q)*4.))*(1.-smoothstep(16.,27.,distance(cameraPosition,at)));
}

float snowRise(vec2 at,float ripple){
float mound=texture2D(shade,at*.052+.3).r,lump=texture2D(shade,at*.17+.6).r;
vec2 way=at+vec2(0.,3.4)*mound;
return .72*mound+.2*lump+ripple*texture2D(shade,way*vec2(.05,.27)).r;
}
`,C0="outgoingLight+=vec3(2.2,2.7,3.4)*glitter*band;",T0=e=>Sr+e.replace("#include <color_fragment>",`
#include <color_fragment>
vec2 uvSnow=wPos.xz+vec2(.14,.39)*wPos.y;
float grain=texture2D(shade,uvSnow*vec2(.29,.76)).r;
float blown=texture2D(shade,uvSnow*vec2(.064,.35)+grain*.035).r;
float edge_=smoothstep(.29,.68,blown+.19*(grain-.5));
diffuseColor.rgb*=mix(vec3(.57,.67,.82),vec3(1.08,1.04,1.),edge_)*(.94+.12*grain);

diffuseColor.rgb*=mix(vec3(.6,.62,.65),vec3(1.),smoothstep(.02,.62,wPos.y+.25*(blown-.5)));
glitter=crystals(wPos,26.);`).replace("#include <normal_fragment_maps>",`
#include <normal_fragment_maps>
vec2 dent=vec2(grain-texture2D(shade,(uvSnow+vec2(.09,0.))*vec2(.29,.76)).r,grain-texture2D(shade,(uvSnow+vec2(0.,.09))*vec2(.29,.76)).r);
normal=normalize(normal+mat3(viewMatrix)*vec3(dent.x,0.,dent.y)*.8);`),L0=e=>`uniform sampler2D shade;
`+e.replace("#include <color_fragment>",`
#include <color_fragment>
vec3 iceN=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz);
vec2 uvIce=mix(vec2(dot(wPos.xz,vec2(.71,.7)),wPos.y),wPos.xz,step(.6,abs(iceN.y)));
float cloudy=texture2D(shade,uvIce*.31).r;
float crack=1.-smoothstep(0.,.035,abs(texture2D(shade,uvIce*.21+.4).r+.4*texture2D(shade,uvIce*.67).r-.7));
float rime=smoothstep(.45,.95,iceN.y)*smoothstep(.3,.62,cloudy+.12*crack);
diffuseColor.rgb*=mix(.3,1.05,smoothstep(.25,.75,cloudy));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.6,.76),max(crack*.5,rime*.8));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.17,.72,max(rime,.4*cloudy));").replace("#include <normal_fragment_maps>",`
#include <normal_fragment_maps>
vec2 wave=vec2(cloudy-texture2D(shade,(uvIce+vec2(.08,0.))*.31).r,cloudy-texture2D(shade,(uvIce+vec2(0.,.08))*.31).r);
normal=normalize(normal+mat3(viewMatrix)*vec3(wave.x,0.,wave.y)*2.6);`).replace("#include <emissivemap_fragment>",`
float thin=pow(max(1.-abs(dot(normal,normalize(vViewPosition))),0.),2.);
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.1,.3,.42)*(.25+1.4*thin)*(1.-rime);`),D0=(e,t="")=>`
#include <color_fragment>
float flurry=texture2D(shade,p*vec2(.034,.21)+drift*.08).r;
float scud=smoothstep(.24,.82,flurry*.72+.12*tuft+.2*det.a);
float bed=smoothstep(1.55,5.6,abs(p.y+.19*p.x)+(hue-.5)*3.);

float trod=smoothstep(.02,.34,worn),pack=(.72+.24*bed)*(1.-.24*trod)*(1.-.3*paved);

float ripple=.05+.16*smoothstep(.5,.66,texture2D(shade,p*.021+.71).r),crest=snowRise(p,ripple);
vec2 climb=vec2(snowRise(p+vec2(.2,0.),ripple),snowRise(p+vec2(0.,.2),ripple))-crest;
vec2 lean=clamp(climb*-4.4,-.4,.4)*(1.-.6*trod);
vec3 frostCol=mix(vec3(.25,.335,.46),vec3(.6,.705,.84),clamp(scud*.2+bed*.54+.42*(crest-.31),0.,1.));
diffuseColor.rgb=mix(diffuseColor.rgb,frostCol*${e},pack);
det.rg=mix(det.rg,vec2(.5)+.5*lean,pack*.9);
groundR=mix(groundR,.74,pack);
glitter=crystals(wPos,26.)*pack;
${t}`,Vo=38,ts=6.5,os=130,A0=`
attribute vec4 seed;uniform float ambientTime,ground;uniform vec2 middle;uniform vec4 fall;
varying vec2 q;varying float lit,mark;
void main(){
float t=ambientTime,turns=seed.y+t*fall.x*(.7+.6*seed.z)/${ts.toFixed(1)},age=fract(turns);

float down=min(age*1.25,1.),land=smoothstep(.97,1.,down),free=1.-land;
vec2 base=fract(seed.xw+floor(turns)*vec2(.7549,.5698))*${Vo.toFixed(1)};
base+=vec2(sin(down*(9.+7.*seed.z)+seed.x*40.),cos(down*(7.+6.*seed.x)+seed.z*40.))*fall.y+vec2(1.9,.8)*down;
vec2 at=middle+mod(base-middle+${(Vo/2).toFixed(1)},${Vo.toFixed(1)})-${(Vo/2).toFixed(1)};
float a=seed.w*6.28+down*(11.+9.*seed.x),b=seed.x*6.28+down*(17.+15.*seed.z);
vec3 n=normalize(mix(vec3(sin(b),cos(b)*.8,sin(a*.7)),vec3(.12*sin(b),1.,.12*cos(a)),land));
vec3 u=normalize(cross(n,vec3(cos(a),.01,sin(a)))),v=cross(n,u);
float size=fall.z*(.6+.8*seed.z)*smoothstep(0.,.04,age)*(1.-smoothstep(.94,1.,age))*step(fract(seed.w*7.),fall.w);
vec3 root=vec3(at.x,ground+.03+${ts.toFixed(1)}*(1.-down),at.y);

size*=smoothstep(6.,12.,distance(root,cameraPosition));
q=position.xy;mark=fract(seed.z*7.3+floor(turns)*.37);
lit=.3+.7*abs(dot(n,vec3(-.478,.765,-.43)));
gl_Position=projectionMatrix*viewMatrix*vec4(root+(u*q.x+v*q.y)*size,1.);
}`,_0=`
uniform vec3 low,high,hot;varying vec2 q;varying float lit,mark;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
bool ash=hot.r>0.;

float y=q.y,wide=.52*pow(max(1.-y*y,0.),.7)*(1.-.32*y),edge=ash?.78+.5*(noise(q*2.6+mark*50.)-.5)-length(q):wide-abs(q.x);
if(edge<0.)discard;
vec3 col=mix(low,high,mark)*lit;
if(ash)col+=hot*(1.-smoothstep(0.,.12,edge))*step(.62,mark);
else col*=.62+.38*smoothstep(.02,.1,abs(q.x+.03*sin(y*5.)))+.25*(noise(q*5.+mark*9.)-.5);
gl_FragColor=vec4(col,1.);
}`;function P0(e,t){const a=new Pt(2,2),s=new ha,o=_t(4411);s.setIndex(a.index),s.setAttribute("position",a.attributes.position),s.setAttribute("seed",new sa(Float32Array.from({length:os*4},o),4)),s.instanceCount=os;const n=new Nt({vertexShader:A0,fragmentShader:_0,side:to,toneMapped:!1,uniforms:{ambientTime:t.ambientTime,ground:{value:0},middle:{value:new _e},fall:{value:new $e},low:{value:new Q},high:{value:new Q},hot:{value:new Q}}}),i=new Ye(s,n);return i.name="Falling leaves",i.frustumCulled=i.visible=!1,e.add(i),{mesh:i,update(l,c,f){if(i.visible=!!f,!f)return;const r=n.uniforms;r.middle.value.set(l.x,l.z),r.ground.value=c,r.fall.value.set(f.speed,f.sway,f.size,f.share),r.low.value.fromArray(f.low),r.high.value.fromArray(f.high),r.hot.value.fromArray(f.hot??[0,0,0])},dispose(){i.removeFromParent(),s.dispose(),a.dispose(),n.dispose()}}}const F0=`
uniform sampler2D shade;
uniform float normStr,roughBias,frost,soot;
uniform vec3 timberTint,clothTint,mossDark,mossLight,emberLo,emberHi;
`,$0=`
vec2 uvCraft=vNormalMapUv;
vec4 stock=texture2D(normalMap,uvCraft);
float grain=stock.b*2.;
vec2 bump=(stock.rg*2.-1.)*normStr;
vec2 locale=wPos.xz+vec2(.36,-.7)*wPos.y;
float stain=texture2D(shade,locale*.39).r;
float snow=frost*smoothstep(.47,.84,normalize(wNrm).y+.64*(stain-.5)+.29*(grain-1.));
float craftRough=stock.a;
`,R0=`

float bark=step(.5,vAux.y)*(1.-step(1.5,vAux.y));
float binding=step(1.5,vAux.y)*(1.-step(2.5,vAux.y));
float pad=step(4.5,vAux.y);
float burn=step(2.5,vAux.y)*(1.-pad)*(1.-smoothstep(.08,.87,wPos.y+.32*(stain-.5)));
float fuel=step(3.5,vAux.y)*(1.-pad);
float foot=(1.-smoothstep(.03,.52,wPos.y+.46*(stain-.5)))*(1.-burn);
float damp=foot*smoothstep(.31,.74,stain+.26*(1.-grain));
float charred=max(soot*(.48+.48*stain),max(burn,fuel));
float relief=mix(1.,1.52,bark);
bump*=relief;
grain=max(.16,1.+(grain-1.)*relief);
vec3 wood=diffuseColor.rgb*timberTint*grain*(1.38+.22*stain);
wood=mix(wood,mix(mossDark,mossLight,stain)*grain,damp*.67);
wood=mix(wood,vec3(.024,.021,.027)*(.32+grain*grain),charred*.92);
if(binding>.5){
float twist=sin((uvCraft.y*71.+uvCraft.x*5.)*6.283);
wood=diffuseColor.rgb*(1.14+.23*twist)*grain;
bump+=vec2(.07,.19)*twist*normStr;
}


snow*=.58*(1.-max(pad,max(burn,fuel)))*smoothstep(.28,.64,stain+.19*(grain-1.));
diffuseColor.rgb=mix(wood,vec3(.33,.42,.54)*grain,snow);
craftRough=mix(craftRough+.07*bark-.2*damp+.1*charred,.93,snow);
`,I0=`


vec2 hem=min(vAux.xy,1.-vAux.xy)*vec2(5.,3.2);
float edge=min(hem.x,hem.y);
float line=fract(vAux.x*5.+.5)-.5;
float seam=abs(line);
float aa=clamp(fwidth(line)*.48,.002,.04);
float ridge=1.-smoothstep(.008,.03+aa,seam);
float stitch=1.-smoothstep(.004,.01+aa,abs(seam-.024));
float pitch=vAux.y*59.;
stitch*=mix(.4,smoothstep(.33,.58,fract(pitch)),1.-smoothstep(.45,1.,fwidth(pitch)));
float tape=1.-smoothstep(.065,.085+aa,edge);
float stripe=1.-smoothstep(.006,.018+aa,abs(edge-.127));
float panel=step(vAux.z,.5);
float flap=step(.5,vAux.z)*step(vAux.z,1.5);
float banner=step(1.5,vAux.z)*step(vAux.z,2.5);
float pattern=1.+panel*(-.35*ridge+.42*stitch-.52*tape+.41*stripe);
vec3 cloth=diffuseColor.rgb*clothTint*grain*pattern*(.84+.39*stain);
cloth*=1.+flap*(.52*stripe-.37*tape-.13*ridge);

vec2 mark=abs(vAux.xy-vec2(.5,.42));
float motif=abs(mark.x+mark.y*1.21-.283);
float frame=abs(hem.x-.467);
float border=1.-smoothstep(.054,.083+aa,frame);
float gold=max(border,1.-smoothstep(.019,.034+aa,motif));
gold=max(gold,1.-smoothstep(.057,.086+aa,mark.x+mark.y*.95));
cloth=mix(cloth,vec3(.61,.336,.093)*grain,banner*gold*(.48+.49*stain));
cloth*=1.-soot*(.17+.35*tape+.19*stain);
snow*=.56*panel*smoothstep(.27,.63,stain+.13*tape);
diffuseColor.rgb=mix(cloth,vec3(.37,.46,.55)*grain,snow);
bump.x+=panel*line*14.*ridge*normStr;
bump*=.73;
`,E0=`
#include <lights_physical_pars_fragment>
vec3 throughCloth=vec3(0.);
vec3 transmit(IncidentLight light,vec3 n){
float back=saturate(.24-.76*dot(n,light.direction));
return light.color*back*back;
}
#undef RE_Direct
#define RE_Direct(l,p,n,v,c,m,r) RE_Direct_Physical(l,p,n,v,c,m,r);throughCloth+=transmit(l,n)
`;function B0(e,t){let a=F0+e.replace("#include <color_fragment>",`#include <color_fragment>
`+$0+(t?I0:R0)).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(craftRough+roughBias,.12,1.);").replace("#include <normal_fragment_maps>","normal=normalize(tbn*vec3(bump,1.));");return t||(a=a.replace("#include <emissivemap_fragment>",`
#include <emissivemap_fragment>
float coal=fuel*smoothstep(.38,.69,stain+.42*(1.-grain));
float pulse=.5+.5*sin(time*2.61+uvCraft.y*63.);
totalEmissiveRadiance+=coal*mix(emberLo,emberHi,.37*pulse*coal);`)),t&&(a=a.replace("#include <lights_physical_pars_fragment>",E0).replace("#include <opaque_fragment>",`
outgoingLight+=throughCloth*diffuseColor.rgb*(.2+.23*flap)*(1.-.77*snow);
#include <opaque_fragment>`)),a}const To=[3.1,4.3,5.3,2.9,3.9],kr=[.05,.05,.05,.036,.062],V0=`
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 rnd(vec2 c,float per,float s){ivec2 i=ivec2(mod(c,vec2(per)));return vec3(pcg(uvec3(i,uint(s))))/4294967295.;}
vec2 dir(vec2 c,float per,float s){float a=rnd(c,per,s).x*6.28318;return vec2(cos(a),sin(a));}
float gradient(vec2 p,float per,float s){
vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);
return 1.42*mix(mix(dot(dir(i,per,s),f),dot(dir(i+vec2(1,0),per,s),f-vec2(1,0)),u.x),
mix(dot(dir(i+vec2(0,1),per,s),f-vec2(0,1)),dot(dir(i+vec2(1,1),per,s),f-vec2(1,1)),u.x),u.y);
}

float fbm(vec2 uv,float f,int octaves,float s){
float a=.5,v=0.;
for(int i=0;i<octaves;i++){v+=a*gradient(uv*f,f,s+float(i));f*=2.;a*=.52;}
return v;
}

vec4 cells(vec2 uv,float f,float jitter,float s,out vec3 id){
vec2 p=uv*f,n=floor(p),q=p-n,mr=vec2(0.),mg=vec2(0.);float md=9.;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
vec2 g=vec2(i,j),r=g+.5+(rnd(n+g,f,s).xy-.5)*jitter-q;float d=dot(r,r);
if(d<md){md=d;mr=r;mg=g;}
}
id=rnd(n+mg,f,s+17.);float b=9.;
for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
vec2 g=mg+vec2(i,j),r=g+.5+(rnd(n+g,f,s).xy-.5)*jitter-q;
if(dot(mr-r,mr-r)>1e-5)b=min(b,dot(.5*(mr+r),normalize(r-mr)));
}
return vec4(b,length(mr),mr);
}

float stones(vec2 uv,float f,float s,float keep,out vec3 id){
vec2 p=uv*f,n=floor(p),q=p-n;float best=0.;id=vec3(0.);
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
vec2 g=vec2(i,j);vec3 a=rnd(n+g,f,s),b=rnd(n+g,f,s+9.);
if(a.z>keep)continue;
vec2 d=q-(g+.5+(a.xy-.5)*.72);
float t=b.x*6.28318,c=cos(t),w=sin(t);d=vec2(c*d.x+w*d.y,c*d.y-w*d.x);d.y*=1.18+b.z*.55;
float ang=atan(d.y,d.x),k=1.+.09*sin(ang*3.+b.z*21.)+.07*sin(ang*5.+b.x*43.)+.04*sin(ang*8.+b.y*17.);
float l=length(d)/(mix(.19,.46,b.y*b.y)*k),h=pow(max(1.-l*l*l,0.),.6)*(.5+.5*b.y);
if(h>best){best=h;id=b;}
}
return best;
}
`,U0=`
void turf(vec2 uv,out vec3 c,out float h,out float r){
float clump=fbm(uv,5.,4,301.),fine=fbm(uv,44.,3,305.),best=0.,tone=0.,hue=0.;
float flow=fbm(uv,3.,3,311.)*5.;
for(int k=0;k<8;k++){
float f=24.;vec2 p=uv*f+vec2(k)*.37,n=floor(p),q=p-n;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
vec2 g=vec2(i,j);vec3 a=rnd(n+g,f,320.+float(k)),b=rnd(n+g,f,340.+float(k));
float t=flow+(a.z-.5)*3.4,len=.55+.6*b.x;vec2 d=q-(g+a.xy),e=vec2(cos(t),sin(t));
float along=dot(d,e)/len;if(along<0.||along>1.)continue;
float half_=.105*(1.-along*along),w=half_-abs(dot(d,vec2(-e.y,e.x)));
if(w<=0.)continue;
float z=.16+.075*float(k)+.3*along+w*1.4;
if(z>best){best=z;tone=(.3+.7*along)*(.7+.4*b.y);hue=b.z;}
}
}

float moss=.2+.16*clump+.2*fine;
h=clamp(max(moss,best*.86)+clump*.2,0.,1.);
vec3 low=mix(vec3(.15,.165,.1),vec3(.24,.27,.14),clamp(.5+fine+clump,0.,1.));
vec3 blade=mix(vec3(.2,.24,.125),mix(vec3(.31,.37,.19),vec3(.43,.45,.26),hue*hue),tone);
c=best*.86>moss?blade:low;
c*=1.+clump*.55;c=mix(c,c.grb*vec3(1.12,.86,.8),smoothstep(.1,.5,fbm(uv,4.,3,360.))*.35);
r=.93;
}

`,j0=`

void press(float z,vec3 i,float size,float bed,vec2 uv,inout vec3 c,inout float h,inout float r){
float top=bed+z*size;
if(z<=0.||top<=h)return;
float rim=smoothstep(0.,.42,z);
vec3 k=mix(vec3(.37,.375,.385),vec3(.6,.565,.51),i.x)*(.72+.42*i.z)*(1.+.35*fbm(uv,90.,2,95.));
c=mix(c*.55,k,rim);r=mix(r,.58+.2*i.y,rim);h=top;
}

void earth(vec2 uv,out vec3 c,out float h,out float r){
float wide=fbm(uv,3.,5,1.),fine=fbm(uv,22.,4,7.),grit=gradient(uv*170.,170.,13.),patchy=fbm(uv,4.,3,41.);
vec3 id,sid,gid,did;
vec4 v=cells(uv+.014*vec2(fbm(uv,7.,3,21.),fbm(uv,7.,3,27.)),12.,1.,31.,id);

float mud=smoothstep(-.02,.2,patchy);
float crack=(1.-smoothstep(.0,.022+.03*id.x+.03*max(fine,0.),v.x))*mud*smoothstep(-.28,.12,fbm(uv,10.,3,45.));
h=.4+.3*wide+.13*fine+.035*grit-.2*crack+(id.y-.5)*.09*mud;
c=mix(vec3(.335,.3,.262),vec3(.475,.432,.375),smoothstep(-.35,.4,wide+fine*.6));
c=mix(c,vec3(.52,.468,.4)*(.86+.3*id.z),mud*.5);
c*=1.+fine*.42+grit*.14-crack*.55;
r=.9-.12*mud;

float gravel=smoothstep(-.12,.25,fbm(uv,5.,3,61.));
float big=stones(uv,13.,71.,.17,sid),mid=stones(uv,31.,81.,.3+.22*gravel,did),small=stones(uv,74.,91.,.2+.55*gravel,gid);
float seat=h*.45;
press(small,gid,.16,seat+.24,uv,c,h,r);
press(mid,did,.3,seat+.2,uv,c,h,r);
press(big,sid,.42,seat+.18,uv,c,h,r);
h=clamp(h,0.,1.);
}

`,N0=`
const float ROWS[7]=float[7](0.,.2,.345,.53,.69,.86,1.);

void slab(vec2 uv,out vec2 at,out vec2 half_,out vec3 id,out vec3 id2){
int row=0;for(int k=1;k<6;k++)if(uv.y>=ROWS[k])row=k;
float y0=ROWS[row],y1=ROWS[row+1];vec3 a=rnd(vec2(row,3),64.,501.);
float n=4.+step(.5,a.x),x=fract(uv.x+a.y),total=0.,start=0.,x0=0.,x1=1.,pick=0.;
for(int k=0;k<5;k++)if(float(k)<n)total+=.5+rnd(vec2(k,row),64.,503.).x;
for(int k=0;k<5;k++){
if(float(k)>=n)break;
float w=(.5+rnd(vec2(k,row),64.,503.).x)/total;
if(x<start+w||float(k)>n-1.5){x0=start;x1=start+w;pick=float(k);break;}
start+=w;
}
id=rnd(vec2(pick,row),64.,509.);id2=rnd(vec2(pick,row),64.,521.);

float L=${To[2].toFixed(2)};
if(id2.z<.3&&(y1-y0)*L>.8){
float m=mix(y0,y1,.42+.16*id2.x);
if(uv.y<m)y1=m;else{y0=m;id=id.zxy;id2=rnd(vec2(pick,row+20),64.,521.);id2.z=.9;}
}
half_=.5*vec2(x1-x0,y1-y0)*L;
at=(vec2(x,uv.y)-vec2(x0+x1,y0+y1)*.5)*L;
}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}

void flags(vec2 uv,out vec3 c,out float h,out float r){
float L=${To[2].toFixed(2)};
float wide=fbm(uv,4.,4,401.),fine=fbm(uv,30.,4,411.),grain=gradient(uv*230.,230.,421.),wobble=fbm(uv,26.,3,431.);
vec2 at,b;vec3 id,id2;slab(uv,at,b,id,id2);

float d=-box(at,b-.006-.005*id.y,.034)-.02*max(wobble,0.)-.022*max(fbm(uv,60.,2,441.),0.);
vec2 corner=vec2(id.x<.5?-1.:1.,id.y<.5?-1.:1.)*b;
float lost=length((at-corner)*vec2(1.,1.2))-(id2.x<.4?.05+.1*id2.y:0.)+wobble*.11;
d=min(d,lost);
float face=smoothstep(0.,.024,d);

vec2 sink=(id.xy-.5)*vec2(.34,.3);
float top=.74+(id.z-.5)*.14+dot(at/b,sink)*.36+wide*.09+fine*.045+grain*.012;

top-=.05*exp(-dot(at/b,at/b)*2.2);
float tone=.8+.36*id.z,rough=.36+.3*id2.x+.14*fine-.05*wide;
vec3 stone=mix(vec3(.39,.4,.425),vec3(.485,.47,.445),id2.y)*tone;
stone*=1.+wide*.3+fine*.34+grain*.07;

float frame=0.;
if(id2.y>.62&&min(b.x,b.y)>.34){
float g=abs(d-.1-.02*id.x)-.008;frame=1.-smoothstep(0.,.008,g);
float inner=smoothstep(.1,.135,d);top-=frame*.2-inner*.02;stone*=1.-frame*.45+inner*.05;
}

vec3 cid;vec4 v=cells(uv+.02*vec2(fbm(uv,9.,3,451.),fbm(uv,9.,3,457.)),5.,1.,461.,cid);
float broken=step(id2.z,.88)*step(.44,id.y);
float crack=broken*(1.-smoothstep(.0,.0075+.02*max(fine,0.),v.x));

top-=crack*.24+broken*(cid.x-.5)*.09;stone*=(1.-crack*.62)*(1.+broken*(cid.y-.5)*.12);

vec3 pid;float pit=stones(uv,64.,489.,.34,pid)*(.4+.6*id2.x);top-=pit*.05;stone*=1.-pit*.2;rough+=pit*.12;

vec4 w=cells(uv+.05*vec2(fbm(uv,6.,4,471.),fbm(uv,6.,4,477.)),7.,1.,481.,cid);
float vein=step(.7,id2.x)*(1.-smoothstep(0.,.03,w.x))*smoothstep(-.1,.3,fbm(uv,12.,2,487.));
stone=mix(stone,vec3(.66,.66,.65),vein*.5);

for(int k=0;k<2;k++){
float f=5.;vec2 p=uv*f+float(k)*.5,n=floor(p),q=p-n;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
vec2 g=vec2(i,j);vec3 a=rnd(n+g,f,491.+float(k)*3.),e=rnd(n+g,f,497.+float(k)*3.);
vec2 o=q-(g+a.xy);float t=a.z*6.28318;vec2 u=vec2(cos(t),sin(t));
float s=dot(o,u),m=abs(dot(o,vec2(-u.y,u.x))+.03*s*s);
float mark=(1.-smoothstep(.0015,.006,m))*(1.-smoothstep(.2,.55*(.4+e.x),abs(s)))*step(.35,e.y);
top-=mark*.045;stone*=1.+mark*.22;rough+=mark*.12;
}
}

float arris=smoothstep(.0,.016,d)*(1.-smoothstep(.016,.045,d));
stone*=1.+arris*.2-(1.-smoothstep(.02,.16,d))*.16*(.6+wobble);

vec3 gid;float grit=stones(uv,95.,499.,.6,gid);
float bed=.3+.1*fbm(uv,40.,3,503.)+grit*.12;
vec3 soil=mix(vec3(.165,.15,.125),vec3(.33,.31,.27),grit*(.4+.6*gid.x));
soil=mix(soil,vec3(.13,.165,.085),smoothstep(.02,.3,fbm(uv,9.,3,507.))*.75);
h=clamp(mix(bed,top,face),0.,1.);
c=mix(soil,stone,face);
r=mix(.95,clamp(rough,.24,.85),face);
}

`,G0=`
void leaves(vec2 uv,out vec3 c,out float h,out float r){
float wide=fbm(uv,4.,4,601.),fine=fbm(uv,40.,3,607.);
h=.16+.1*wide+.08*fine;c=vec3(.17,.135,.105)*(1.+fine*.8+wide*.5);r=.94;

for(int k=0;k<9;k++){
float f=k<2?7.:12.;vec2 p=uv*f+float(k)*.31,n=floor(p),q=p-n;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
vec2 g=vec2(i,j);vec3 a=rnd(n+g,f,611.+float(k)),b=rnd(n+g,f,631.+float(k)),e=rnd(n+g,f,651.+float(k));
vec2 d=q-(g+a.xy);float t=a.z*6.28318;vec2 u=vec2(cos(t),sin(t));d=vec2(dot(d,u),dot(d,vec2(-u.y,u.x)));
if(k<2){
float s=abs(d.x)/.9;if(s>1.||b.x>.4)continue;
float w=.03*(1.-.6*s)-abs(d.y+.06*sin(d.x*5.+b.y*9.));
if(w>0.){float z=.42+w*7.;if(z>h){h=z;c=vec3(.25,.205,.165)*(.75+.6*b.z)*(1.+fine*.7);r=.86;}}
continue;
}
if(b.x>.86)continue;
float len=.3+.2*b.y,s=d.x/len;if(abs(s)>1.)continue;

float half_=len*(.36+.12*b.z)*(1.-s*s)*(1.-.28*s);
half_*=e.x<.5?1.+.1*abs(fract(s*7.)-.5):.66+.42*abs(cos(s*7.4+.6));
float w=half_-abs(d.y);if(w<=0.)continue;
float curl=abs(d.y)/(half_+1e-4),rib=1.-smoothstep(0.,.018,abs(d.y)),side=1.-smoothstep(.0,.016,abs(fract((s*3.+curl*.9)*1.6)-.5)*.35);
float z=.2+.062*float(k)+.1*curl*curl*(b.z-.2)+.05*s*(e.y-.5)-rib*.03;
if(z>h){
h=z;vec3 k0=e.z<.3?vec3(.41,.235,.13):e.z<.42?vec3(.47,.35,.185):e.z<.78?vec3(.315,.225,.155):e.z<.94?vec3(.345,.155,.11):vec3(.29,.3,.18);
c=k0*(.62+.62*e.y)*(1.+fine*.6)*(.72+.34*smoothstep(0.,.05,w));c=mix(c,c*1.35+.02,rib*.6+side*.16);

c*=1.-.45*smoothstep(.12,.4,fbm(uv,26.,3,671.));r=.72+.16*e.x;
}
}
}
h=clamp(h,0.,1.);
}

`,O0=`
void setts(vec2 uv,out vec3 c,out float h,out float r){
float wide=fbm(uv,4.,4,701.),fine=fbm(uv,30.,4,707.),grain=gradient(uv*190.,190.,709.),rough=fbm(uv,64.,3,711.);
vec3 id;vec4 v=cells(uv+.016*vec2(fbm(uv,13.,3,713.),fbm(uv,13.,3,717.)),10.,.93,719.,id);

float e=v.x-.02-.025*id.x-.05*max(rough,0.)-.05*smoothstep(.42,.7,v.y);
float face=smoothstep(0.,.05,e),dome=smoothstep(0.,.26,e);
float top=.5+.22*dome+(id.y-.5)*.22+dot(v.zw,(id.xz-.5))*.5+fine*.12+wide*.1+grain*.02;

vec3 k;vec4 w=cells(uv+.01*vec2(rough,fine),16.,1.,731.,k);
top-=step(.55,id.z)*(1.-smoothstep(.0,.02,w.x))*.09+(k.y-.5)*.09*step(.4,id.x);
vec3 pid;float pit=stones(uv,58.,737.,.3,pid);top-=pit*.05;
vec3 stone=mix(vec3(.37,.38,.4),vec3(.5,.47,.425),id.y*id.y)*(.76+.42*id.z);
stone*=1.+fine*.45+wide*.2+grain*.1-pit*.2;stone*=1.+.16*(1.-dome)*face;
vec3 gid;float grit=stones(uv,84.,741.,.55,gid);
float bed=.3+.12*wide+.09*fine+grit*.13;
vec3 sand=mix(vec3(.33,.295,.25),vec3(.52,.48,.42),grit*(.3+.7*gid.x)+max(fine,0.)*.6);
h=clamp(mix(bed,max(top,bed),face),0.,1.);
c=mix(sand,stone,face*smoothstep(-.02,.06,top-bed));
r=mix(.93,clamp(.46+.26*id.x+.2*fine+.1*pit,.3,.85),face);
}

`,W0=[[U0,"turf"],[j0,"earth"],[N0,"flags"],[G0,"leaves"],[O0,"setts"]].map(([e,t])=>`${V0}${e}
#define paint ${t}
`),as=e=>`float[5](${e.map(t=>t.toFixed(5)).join(",")})`,q0=Sr+`
uniform highp sampler2DArray colorsTex,packedTex;
uniform sampler2D splat,rimTex;
uniform float cookie,gndContrast,normStr,roughBias,frost,soot,wet,setts,relief;
uniform vec3 gndGrass,gndDirt,gndStone,gndLeaf,splatXf,soilTint;
const float TILES[5]=${as(To.map(e=>1/e))};
const float DEEP[5]=${as(kr)};
vec2 groundX,groundY,groundJump;


vec3 spot(int l,vec2 q){return vec3(q*TILES[l]+(l==2||l==4?vec2(0.):groundJump),float(l));}
vec4 bump(int l,vec2 q){return textureGrad(packedTex,spot(l,q),groundX*TILES[l],groundY*TILES[l]);}
`,H0=`
vec2 p=wPos.xz,sUV=(p-splatXf.xy)*splatXf.z+.5;
groundX=dFdx(p);groundY=dFdy(p);
float drift=texture2D(shade,p*.023+vec2(.61,.29)).r,hue=texture2D(shade,p*.017-vec2(.13,.47)).r;
float tuft=smoothstep(.36,.64,texture2D(shade,p*.19+vec2(.23,.71)).r);
float damp=smoothstep(.44,.74,texture2D(shade,p*.041+vec2(.37,.11)).r);

vec2 wander=vec2(texture2D(shade,p*.076).r,texture2D(shade,p*.083+.27).r)-.5;
vec4 trails=texture2D(rimTex,sUV+wander*.44*splatXf.z);
float worn=trails.g,rim=smoothstep(.2,.8,trails.r+(drift-.5)*.45);

float rut=abs(3.2*(1.-trails.b)-.84+.09*(tuft-.5));
float broken=smoothstep(.19,.71,drift+.36*(tuft-.5));
float groove=(1.-smoothstep(.03,.26,rut))*worn*(.25+.75*broken);
float shoulder=(1.-smoothstep(.03,.2,abs(rut-.29)))*worn*broken;
vec4 wt=texture2D(splat,sUV);

float road=setts*smoothstep(.12,.6,worn)*smoothstep(.45,.57,texture2D(shade,p*.031+vec2(.83,.17)).r+.16*(tuft-.5)-.2*groove);
float w[5]=float[5](wt.x,wt.y*(1.-road),wt.z,wt.w,wt.y*road);
groundJump=fract(vec2(.7548777,.5698403)*floor(texture2D(shade,p*.0127+.37).r*8.+(texture2D(shade,p*.47).r-.5)*.5));

int la=0,lb=1;float wa=-1.,wb=-1.;
for(int l=0;l<5;l++){if(w[l]>wa){wb=wa;lb=la;wa=w[l];la=l;}else if(w[l]>wb){wb=w[l];lb=l;}}
float share=wb/max(wa+wb,1e-4);
float deep=mix(DEEP[la],DEEP[lb],share)*relief*(1.-smoothstep(26.,42.,vViewPosition.z));
if(deep>.002){
vec3 sight=normalize(wPos-cameraPosition);

vec2 fall=sight.xz/max(-sight.y,.3)*deep,step_=fall/8.;
float level=1.,high=0.,last=0.;p-=fall*.5;
for(int i=0;i<9;i++){
last=high;high=bump(la,p).a;
if(share>.05)high=mix(high,bump(lb,p).a,share);
if(high>=level)break;
level-=.125;p+=step_;
}
float over=high-level,under=level+.125-last;
p-=step_*clamp(over/max(over+under,1e-4),0.,1.);
}


vec4 ld[5];float lift[5],most=0.,sum=0.;
for(int l=0;l<5;l++){
lift[l]=0.;ld[l]=vec4(0.);
if(w[l]<.012)continue;
ld[l]=bump(l,p);lift[l]=w[l]*(ld[l].a*ld[l].a+.05);most=max(most,lift[l]);
}
for(int l=0;l<5;l++){lift[l]=max(lift[l]-most*.74,0.);sum+=lift[l];}
vec4 alb=vec4(0.),det=vec4(0.);
for(int l=0;l<5;l++){
if(lift[l]<=0.)continue;
lift[l]/=sum;
vec4 c=textureGrad(colorsTex,spot(l,p),groundX*TILES[l],groundY*TILES[l]);
vec3 tint=l==0?gndGrass:l==1?gndDirt*soilTint:l==2?gndStone:l==3?gndLeaf:mix(gndStone,gndDirt*soilTint,.4);
alb+=lift[l]*vec4(pow(c.rgb,vec3(2.2))*tint,c.a);det+=lift[l]*ld[l];
}
wt=vec4(lift[0],lift[1]+lift[4],lift[2],lift[3]);
float paved=wt.z+lift[4];
`,X0=`

vec3 macro=(1.+(drift-.5)*.3*gndContrast)*mix(vec3(1.05,1.,.94),vec3(.95,.99,1.06),smoothstep(.3,.7,hue));
vec3 col=alb.rgb*macro*mix(1.,.84+.32*texture2D(shade,p*.063).r,gndContrast);
float hgt=det.a;

float soil=lift[1];
col*=1.-soil*(.26*groove-.05*worn-.1*shoulder);
hgt-=soil*.24*groove;
det.rg=mix(det.rg,vec2(.5),soil*(.12*worn+.22*groove));

float moss=paved*rim*(1.-smoothstep(.3,.72,hgt+.25*(tuft-.5)));
col=mix(col,vec3(.035,.062,.022)*gndGrass*(.7+.6*tuft),moss*.75);
float groundR=mix(det.b,.95,moss);

float s=texture2D(shade,wPos.xz*.089+vec2(.032*sin(ambientTime*.41),.016*cos(ambientTime*.32))).r;
moonGap=mix(1.,.5+.62*smoothstep(.36,.6,s),cookie*(1.-.45*worn));

float open=1.-wt.x-.7*wt.w;
float rain=wet*open*clamp(smoothstep(.45,.62,texture2D(shade,wPos.xz*.047+vec2(.11,.64)).r+.1*(tuft-.5))+.8*soil*groove,0.,1.);
float pool=smoothstep(-.03,.06,rain*.74-hgt)*step(.001,wet);
float moist=clamp(rain*1.3+.35*wet*damp*open,0.,1.);
col*=mix(1.,.6,moist)*mix(vec3(1.),vec3(.4,.46,.5),pool);

float shine=.3+.7*relief;
groundR=mix(groundR,max(groundR*.6,.24),moist*shine);

float cover=frost*smoothstep(-.12,.22,.36+.62*trails.a+.5*(hue-.5)+.26*(tuft-.5)-.42*worn-.24*paved-hgt*.62);
col=mix(col,vec3(.34,.41,.5)*(.72+.4*texture2D(shade,p*.21).r),cover*.86);
groundR=mix(groundR,.8,cover);
if(cover>.3)glitter=crystals(wPos,26.)*cover;
pool*=1.-cover;
det.rg=mix(det.rg,vec2(.5),max(cover*.62,pool));

float vent=soot*smoothstep(.56,.7,texture2D(shade,wPos.xz*.036+vec2(.27,.81)).r)*(1.-.85*worn)*(1.-wt.x);
float ember=vent*(1.-smoothstep(.1,.34,hgt));
diffuseColor.rgb*=col*alb.a;
`,Y0=`
totalEmissiveRadiance+=vec3(2.6,.42,.03)*ember*(.55+.45*sin(ambientTime*.7+wPos.x*.8+wPos.z*.6));
float mirror=max(pool,.05*moist);
if(mirror>.02){
vec3 V=normalize(vViewPosition),R=reflect(-V,normal),tall=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
float fresnel=.035+.965*pow(max(1.-max(dot(normal,V),0.),0.),5.);
#if NUM_HEMI_LIGHTS > 0
vec3 away=(vec4(R,0.)*viewMatrix).xyz;
float sky=mix(1.,smoothstep(.42,.6,texture2D(shade,(wPos.xz+away.xz/max(away.y,.2)*7.)*.055).r),cookie);
vec3 dome=hemisphereLights[0].skyColor;
totalEmissiveRadiance+=pool*mix(dome,vec3(dot(dome,vec3(.3,.5,.2))),.5)*(.015+.1*sky);
#endif
#if NUM_POINT_LIGHTS > 0
for(int i=0;i<NUM_POINT_LIGHTS;i++){
vec3 to=pointLights[i].position+tall*.16+vViewPosition;float b=dot(to,R);
if(b<=0.)continue;
vec3 gap=to-R*b;
float high=dot(gap,tall);gap-=tall*high;
float wide=(.06+b*mix(.2,.014,pool))*mix(1.,.4,pool*smoothstep(.05,-.45,high)),tip=.24+b*mix(.24,.022,pool);
vec3 flame=pointLights[i].color*mirror*fresnel*.05/(wide*tip)*exp(-dot(gap,gap)/(wide*wide)-high*high/(tip*tip));
totalEmissiveRadiance+=flame*.7/(.7+max(flame.r,max(flame.g,flame.b)));
}
#endif
}
`,Z0=`
float sheen=max(reflectedLight.directSpecular.r,max(reflectedLight.directSpecular.g,reflectedLight.directSpecular.b)),above=max(sheen-.22,0.);
reflectedLight.directSpecular*=(min(sheen,.22)+above/(1.+above*3.4))/max(sheen,1e-4)*(1.-.8*pool);
`,K0=`
#include <lights_fragment_end>
reflectedLight.directSpecular/=1.+pool*1.4*dot(reflectedLight.directSpecular,vec3(.3333));
`,J0=e=>q0+e.replace("#include <map_fragment>",H0+X0).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(mix(groundR,.2,pool*shine)+roughBias,.08,1.);").replace("#include <normal_fragment_maps>",`
vec2 slope=(det.rg*2.-1.)*normStr;
slope+=pool*.05*(vec2(texture2D(shade,wPos.xz*.7+ambientTime*.021).r,texture2D(shade,wPos.xz*.7-ambientTime*.017+.4).r)-.5);
normal=normalize(mat3(viewMatrix)*vec3(slope.x,sqrt(max(1.-dot(slope,slope),.05)),slope.y));`).replace("#include <emissivemap_fragment>",Y0).replace(pc,Z0).replace("#include <lights_fragment_end>",K0),Uo=To.length,Q0=e=>new Na(new gi({glslVersion:xi,depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position;in vec2 uv;out vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;precision highp int;
in vec2 coord;layout(location=0) out vec4 colour;layout(location=1) out vec4 finish;
${e}
void main(){vec3 c;float h,r;paint(coord,c,h,r);colour=vec4(c,h);finish=vec4(r,0.,0.,1.);}`}));function e1(e,t=1024){const a={depthBuffer:!1,generateMipmaps:!0,minFilter:hi,magFilter:ma,wrapS:aa,wrapT:aa,anisotropy:Math.min(8,e.capabilities.getMaxAnisotropy())},s=new Pn(t,t,Uo,a),o=new Pn(t,t,Uo,a);s.texture.name="Ground colours",o.texture.name="Ground relief";function n(){const i=new Do(t,t,{count:2,type:sn,depthBuffer:!1,magFilter:Fn,minFilter:Fn}),l={raw:{value:i.textures[0]},finish:{value:i.textures[1]},texel:{value:1/t},metres:{value:0}},c=`uniform sampler2D raw,finish;uniform float texel,metres;float H(vec2 o){return texture2D(raw,fract(coord+o*texel)).a;}
`,f=ra(l,`${c}void main(){
vec4 s=texture2D(raw,coord);
float shade=0.;
for(int k=0;k<24;k++){
float t=float(k)*2.39996,r=(1.5+float(k)*float(k)*.085)*${(t/1024).toFixed(3)};
shade+=max(H(vec2(cos(t),sin(t))*r)-s.a,0.);
}
gl_FragColor=vec4(s.rgb,exp(-shade*.3));
}`),r=ra(l,`${c}void main(){
vec2 slope=vec2(H(vec2(-1,0))-H(vec2(1,0)),H(vec2(0,-1))-H(vec2(0,1)))*metres;
gl_FragColor=vec4(slope/sqrt(1.+dot(slope,slope))*.5+.5,texture2D(finish,coord).r,H(vec2(0.)));
}`),u=W0.map(Q0),d=e.getRenderTarget(),g=e.autoClear;e.autoClear=!1,e.setRenderTarget(i);const p=new va,m=new vi;for(const v of u)p.add(new Ye(f._mesh?.geometry,v.material));e.compile(p,m);for(let v=0;v<Uo;v++){l.metres.value=kr[v]*t/(2*To[v]),e.setRenderTarget(i),u[v].render(e);for(const[M,x]of[[s,f],[o,r]])M.texture.generateMipmaps=v===0||v===Uo-1,e.setRenderTarget(M,v),x.render(e)}e.setRenderTarget(d),e.autoClear=g,i.dispose();for(const v of[...u,r,f])Ga(v)}return n(),e.domElement.addEventListener?.("webglcontextrestored",n),{colours:s.texture,packed:o.texture,dispose(){e.domElement.removeEventListener?.("webglcontextrestored",n),s.dispose(),o.dispose()}}}const Ct={step:.31,blades:11,tile:6,tall:[.16,.5],rise:1.5,fall:.03},Cr=64,Ve=160,po=Cr/Ve;function t1(e){const t=[],a=[],s=[],o=[0,.36,.72,1];for(let i=0;i<Ct.blades;i++){const l=i/Ct.blades*Math.PI*2+e()*.9,c=.03+.2*Math.sqrt(e()),f=Math.cos(l)*c,r=Math.sin(l)*c,u=l+(e()-.5)*1.9,d=.1+.34*e(),g=.55+.45*e(),p=.027+.017*e(),m=Math.cos(u),v=Math.sin(u),M=t.length/3;o.forEach((h,T)=>{const k=d*h*h,z=g*(h-.16*d*h*h),b=p*(1-h**1.7)*(.75+.6*h);for(const w of T===o.length-1?[0]:[-1,1])t.push(f+m*k-v*b*w,z,r+v*k+m*b*w),a.push(m*d,h,v*d)});for(let h=0;h<o.length-2;h++){const T=M+h*2;s.push(T,T+1,T+2,T+2,T+1,T+3)}const x=M+(o.length-2)*2;s.push(x,x+1,x+2)}const n=new ha;return n.setAttribute("position",new Ne(t,3)),n.setAttribute("normal",new Ne(a.map((i,l)=>l%3===1?1:0),3)),n.setAttribute("blade",new Ne(a,3)),n.setIndex(s),n}const o1=`
attribute vec3 blade;attribute vec4 root;attribute vec2 kind;
uniform sampler2D shade,pressed;varying vec3 vTurf;`,a1=`
float turn=root.w*6.28318,tc=cos(turn),ts=sin(turn),v=blade.y;
vec3 lean=vec3(tc*blade.x-ts*blade.z,0.,ts*blade.x+tc*blade.z);
vec3 transformed=vec3(tc*position.x-ts*position.z,position.y*root.z,ts*position.x+tc*position.z);
transformed.xz*=.72+.7*fract(root.w*7.3);

float gust=smoothstep(.42,.74,texture2D(shade,root.xy*.0173-vec2(.031,.013)*ambientTime).r);
float tremble=sin(ambientTime*(2.3+1.4*root.w)+root.w*40.+root.x*.9);
vec2 bend=vec2(.92,.4)*(.05+.5*gust+(.035+.07*gust)*tremble)*windMul*2.4;

vec4 foot=texture2D(pressed,root.xy*${(1/Cr).toFixed(8)});
vec2 away=foot.xy*2.-1.;float weight=foot.z;
bend=mix(bend,away*1.45,weight);
transformed.xz+=bend*v*v*root.z*.9;
transformed.y*=1.-min(dot(bend,bend)*.3,.45)*v-weight*.38*v;
transformed.xz+=root.xy;
objectNormal=normalize(vec3(lean.x*1.5+bend.x*.35,1.,lean.z*1.5+bend.y*.35));
vTurf=vec3(v,kind.x,kind.y*(.9+.25*gust*v));`,n1=`
float hue=texture2D(shade,wPos.xz*.017-vec2(.13,.47)).r,drift=texture2D(shade,wPos.xz*.023+vec2(.61,.29)).r;
vec3 young=mix(vec3(.048,.135,.03),vec3(.115,.18,.04),smoothstep(.3,.7,hue)),old=vec3(.2,.15,.06);
vec3 stem=mix(young,old,vTurf.y)*gndGrass;
stem=mix(stem,vec3(dot(stem,vec3(.27,.64,.09))),floraDesat*.7)*mix(vec3(1.),floraTint,.6);


diffuseColor.rgb=stem*vTurf.z*mix(.16,1.5,pow(clamp(vTurf.x,0.,1.),1.25))*(.75+.5*drift);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.32,.42),frost*smoothstep(.35,1.,vTurf.x+.4*(drift-.5))*.75);
diffuseColor.rgb*=1.-soot*.5*(1.-vTurf.x);`;function Tr(e,{obstacles:t=[],cover:a=1}={}){const{cx:s,cz:o,size:n,n:i}=e.groundMap,l=e.uni.splat.value.image.data,c=_t(90217),f=new Map,r=(C,E)=>Math.floor(C/4)+4096*Math.floor(E/4);for(const C of t)for(let E=-1;E<=1;E++)for(let O=-1;O<=1;O++){const L=r(C.x+E*4,C.z+O*4);f.has(L)||f.set(L,new Set),f.get(L).add(C)}const u=new Map,d=n/2,g=Math.floor(n/Ct.step);let p=0;for(let C=0;C<g;C++)for(let E=0;E<g;E++){const O=c(),L=c(),W=c(),q=c(),V=c(),_=(E+O)/g,N=(C+L)/g,F=4*(Math.min(i-1,Math.floor(_*i))+i*Math.min(i-1,Math.floor(N*i))),D=l[F]/255,A=l[F+3]/255,R=D+.62*A;if(R*a<.16+.5*W)continue;const G=s-d+_*n,j=o-d+N*n;let I=!0;for(const Z of f.get(r(G,j))??[])(Z.x-G)**2+(Z.z-j)**2<Math.max(0,Z.r-.04)**2&&(I=!1);if(!I)continue;const[B,X]=Ct.tall,H=(B+(X-B)*R**2*(.45+.55*q))*(q>.96?1.25:1),K=Math.floor(G/Ct.tile)+4096*Math.floor(j/Ct.tile);u.has(K)||u.set(K,[]),u.get(K).push(G,j,H,V,Math.min(1,A*.85+(W>.9?.5:0)),.78+.44*q),p++}const m=[...u.values()].map(C=>{const E=Float32Array.from(C),O=new nn;for(let L=0;L<E.length;L+=6)O.expandByPoint(new Q(E[L],0,E[L+1]));return O.expandByVector(new Q(.6,.6,.6)),{data:E,box:O,visible:!1}}),v=t1(c),M=new bi(new Float32Array(Math.max(1,p)*6),6);M.setUsage(Cs),v.setAttribute("root",new Va(M,4,0)),v.setAttribute("kind",new Va(M,2,4)),v.instanceCount=0;const x=new Uint8Array(Ve*Ve*4).fill(128),h=new Float32Array(Ve*Ve*3),T=new Float32Array(Ve*Ve*3);for(let C=0;C<x.length;C+=4)x[C+2]=0;const k=new da(x,Ve,Ve);k.wrapS=k.wrapT=aa,k.minFilter=k.magFilter=ma,k.needsUpdate=!0;let z=!1;function b(C,E,O=.62,L=1,W=0,q=0){const V=Math.ceil(O/po),_=Math.floor(C/po),N=Math.floor(E/po);for(let F=N-V;F<=N+V;F++)for(let D=_-V;D<=_+V;D++){const A=(D+.5)*po-C,R=(F+.5)*po-E,G=Math.hypot(A,R);if(G>=O)continue;const j=Math.min(1,L*(1-(G/O)**2)*1.25),I=3*((D%Ve+Ve)%Ve+Ve*((F%Ve+Ve)%Ve));if(j<T[I+2])continue;const B=W||q,X=Math.max(G,.08);T[I]=B?W:A/X,T[I+1]=B?q:R/X,T[I+2]=j,z=!0}}function w(C){const E=Math.exp(-C/Ct.rise),O=1-Math.exp(-C/Ct.fall);z=!1;for(let L=0,W=0;L<h.length;L+=3,W+=4)if(T[L+2]!==0){h[L+2]===0&&(h[L]=T[L],h[L+1]=T[L+1]);for(let q=0;q<3;q++)h[L+q]+=(T[L+q]-h[L+q])*O;T[L+2]*=E,T[L+2]<.02&&(T[L+2]=h[L+2]=0),x[W]=Math.round(127.5+127.5*h[L]),x[W+1]=Math.round(127.5+127.5*h[L+1]),x[W+2]=Math.round(255*h[L+2]),z=!0}k.needsUpdate=!0}const y=new Gt({roughness:.78,side:to});e.uni.pressed.value=k,e.patch(y,!1,!1,!1,"turf");const S=new Ye(v,y);S.name="Turf",S.receiveShadow=!0,S.frustumCulled=!1,e.scene.add(S);const P=new ks,$=new at;function U(C,E,O){if(z&&w(E),!S.visible)return;P.setFromProjectionMatrix($.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),P.planes[4].constant-=Math.max(0,C.far-O);let L=!1;for(const q of m){const V=P.intersectsBox(q.box);V!==q.visible&&(L=!0),q.visible=V}if(!L)return;let W=0;for(const q of m)q.visible&&(M.array.set(q.data,W),W+=q.data.length);v.instanceCount=W/6,M.clearUpdateRanges(),M.addUpdateRange(0,W),M.needsUpdate=!0}return{mesh:S,total:p,press:b,update:U,dispose(){S.removeFromParent(),v.dispose(),y.dispose(),k.dispose()}}}const Lr=`
uniform vec4 shadeAt[2], shadeColor[2];
vec3 combatShades(vec3 rgb, float alpha, vec2 at) {
for (int i = 0; i < 2; i++) {
if (shadeColor[i].a <= 0.) continue;
vec4 circle = shadeAt[i];
float t = clamp((distance(at, circle.xy) - circle.z) / (circle.w - circle.z), 0., 1.);
rgb = mix(rgb, shadeColor[i].rgb * alpha, shadeColor[i].a * t);
}
return rgb;
}`,ns=.4,Dr=`
uniform vec4 heatLens;
vec2 bendLens(vec2 uv){
if(heatLens.w<=0.)return uv;
vec2 wide=vec2(texel.y/texel.x,1.),q=(uv-heatLens.xy)*wide;
float s=length(q)/heatLens.z;

float front=exp(-pow((s-.92)*4.6,2.)),inside=1.-smoothstep(.1,1.,s);
float heat=sin(q.y*150.-heatLens.w*34.+3.*sin(q.x*46.))*inside;
return uv-(q/max(length(q),.0001)*front*.021+vec2(heat*.0032,0.))/wide*heatLens.w;
}`,Xe={x:0,y:0,z:0,radius:0,amount:0};function $2(){Xe.amount=0}function R2(e,t,a,s,o,n=1){if(Xs?.matches||s<0||s>=ns)return;const i=s/ns,l=n*(1-i)**2;l<=Xe.amount||(Xe.x=e,Xe.y=t,Xe.z=a,Xe.radius=o*(.25+.95*Math.sqrt(i)),Xe.amount=l)}const jo=e=>e.toFixed(2);function ss(e,{full:t,mist:a,feedback:s,uniforms:o,edgeMistGLSL:n},i){t.depthTexture||(t.depthTexture=new Mo(Math.max(1,t.width),Math.max(1,t.height)));const l={depthTex:{value:t.depthTexture},clipNF:{value:new _e(.22,512)},ray:{value:new _e(1,1)},invViewProj:{value:new at},eye:{value:new Q}},c=new Do(1,1,{type:sn,depthBuffer:!1}),f=yc(l),r=Mc(l,i),u=zc(),d=Sc(),g={...a,...l,src:{value:t.texture},aoTex:{value:f.texture},airTex:{value:r.texture},half2:{value:new _e},airTexel:{value:r.texel},heroZ:{value:16},aoCol:{value:new Q(.1,.12,.2)},parts:{value:new Q(1,1,1)}},p=ra(g,`
    ${Os}
uniform sampler2D src,aoTex,airTex,mistTex;
uniform vec2 half2,airTexel,mistTexel;uniform vec4 mistCol;uniform vec3 aoCol,parts;uniform float heroZ;
${n}
    ${Ws}
void main(){
vec3 c=cleanHDR(texture2D(src,coord).rgb);
float z=linZ(coord),tight=6./max(z*.05,.12);

vec2 g=coord/half2-.5,f=fract(g),b=(floor(g)+.5)*half2;
float ao=0.,w=1e-4;
for(int i=0;i<4;i++){
vec2 o=vec2(i&1,i>>1),s=texture2D(aoTex,b+o*half2).rg;
float e=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)*(exp(-abs(s.g-z)*tight)+1e-3);
ao+=s.r*e;w+=e;
}
ao/=w;

float light=dot(c,vec3(.2126,.7152,.0722));
ao=mix(1.,mix(ao,1.,smoothstep(.1,1.1,light)*.8),parts.x);
c*=mix(aoCol,vec3(1.),ao);
c=mix(c,mistCol.rgb*.55,mistCol.a*edgeMist(coord));

g=coord/airTexel-.5;f=fract(g);b=(floor(g)+.5)*airTexel;
vec4 a=vec4(0.);w=1e-4;
for(int i=0;i<4;i++){
vec2 o=vec2(i&1,i>>1),p=b+o*airTexel;
float e=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)*(exp(-abs(texture2D(aoTex,p).g-z)*tight*.5)+1e-3);
a+=texture2D(airTex,p)*e;w+=e;
}
a/=w;
c=mix(c,c*a.a+a.rgb,parts.y);
float dz=z-heroZ,near=smoothstep(${jo(Fo.near[0])},${jo(Fo.near[1])},-dz);
gl_FragColor=vec4(c,(near>0.?-near:smoothstep(${jo(Fo.far[0])},${jo(Fo.far[1])},dz))*parts.z);
    }`),m={...o,...s,src:{value:c.texture},glow:{value:u.texture},softTex:{value:d.texture},ambientTime:i.ambientTime,toneLow:{value:new Q(1,1,1)},toneHigh:{value:new Q(1,1,1)},vignetteCol:{value:new Q(0,0,0)}},v=ra(m,`
uniform sampler2D src,glow,softTex;uniform vec2 texel;
uniform float grey,bloomGain,vignette,saturation,contrast,ambientTime;uniform vec3 toneLow,toneHigh,vignetteCol;
${kc}${rr}${Lr}${Dr}
void main(){
vec2 uv=bendLens(coord);
vec4 s=texture2D(src,uv),soft=texture2D(softTex,uv);
vec3 c=sharpenScene(src,uv,texel,s.rgb);
c=mix(c,soft.rgb,max(smoothstep(.03,.42,s.a),smoothstep(0.,.8,soft.a)));
c+=texture2D(glow,uv).rgb*bloomGain*.34;

float edge=smoothstep(.2,.8,length((uv-vec2(.5,.52))*vec2(.98,1.12)));
c*=mix(vec3(1.),vignetteCol,edge*vignette);
float light=dot(c,vec3(.2126,.7152,.0722));
c*=mix(toneLow,toneHigh,smoothstep(.04,.8,light/(light+.16)));
c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,saturation),0.);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
if(contrast!=1.)gl_FragColor.rgb=clamp((gl_FragColor.rgb-.5)*contrast+.5,0.,1.);
gl_FragColor.rgb=combatShades(gl_FragColor.rgb,1.,vec2(uv.x,1.-uv.y)/texel);
if(grey>.5)gl_FragColor.rgb=vec3(dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722)));

float seed=floor(mod(ambientTime,41.)*24.);
float n=ign(gl_FragCoord.xy+vec2(5.588*seed,-3.217*seed))-.5;
gl_FragColor.rgb+=n*mix(.016,.005,smoothstep(0.,.6,dot(gl_FragColor.rgb,vec3(.333))));
}`),M=new Q,x={texture:c.texture,depthTexture:t.depthTexture,get width(){return c.width},get height(){return c.height}};return{parts:g.parts.value,air:r.uniforms,targets:{lit:c},resize(h,T){c.setSize(h,T),f.resize(h,T),r.resize(h,T),u.resize(h,T),d.resize(h,T),g.half2.value.set(1/Math.max(1,h>>1),1/Math.max(1,T>>1))},setLook(h){const T=r.uniforms;T.airSky.value.fromArray(h.airSky),T.airMoon.value.fromArray(h.airMoon),T.airShape.value.set(h.density,h.height,T.airShape.value.z,h.lampGlow),g.aoCol.value.fromArray(h.occlusion),m.toneLow.value.fromArray(h.shadows),m.toneHigh.value.fromArray(h.lights),m.vignetteCol.value.fromArray(h.corners)},render(h,T,k,z,b=null){const w=Math.tan(h.fov*Math.PI/360)/h.zoom;l.clipNF.value.set(h.near,h.far),l.ray.value.set(w*h.aspect,w),l.invViewProj.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),l.eye.value.setFromMatrixPosition(h.matrixWorld),g.heroZ.value=T?-M.copy(T).applyMatrix4(h.matrixWorldInverse).z:16;const{x:y,y:S,z:P}=g.parts.value;f.render(e),S>0&&r.render(e,T,k),e.setRenderTarget(c),p.render(e);const $=b?.(x)??c;m.src.value=$.texture,u.render(e,$,z),P>0&&d.render(e,$),e.setRenderTarget(null),v.render(e),qs()},dispose(){c.dispose();for(const h of[f,r,u,d])h.dispose();Ga(p),Ga(v)}}}const tt={gap:[3.5,8],reach:56,strength:.8,lift:1.6,grain:3.2,crown:6},La=`
float edgeMist(vec2 uv){
if(mistCol.a<=0.)return 0.;
float m=texture2D(mistTex,uv).r*.2;
for(int i=0;i<8;i++){
float a=float(i)*.7854+.39;
m+=texture2D(mistTex,uv+vec2(cos(a),sin(a))*mistTexel*(i<4?1.6:3.)).r*.1;
}
return m;
}`;function s1(e,t,a,s,o,n,i=null){const l=Ua(We),c=o===void 0?l.samples:o;let f=n===void 0?l.edgeMist:!!n;const r=(D=!1)=>new Do(1,1,{type:sn,depthBuffer:D}),u=r(!0),d=r(),g=r(),p=r();u.samples=Math.max(0,Math.min(4,c|0));let m=null,v=null,M=null;const x={src:{value:u.texture},pixel:{value:new _e},cut:{value:0},glow:{value:p.texture},grey:{value:0},bloomGain:{value:.56},vignette:{value:.46},saturation:{value:1.045},contrast:{value:1}},h={depthTex:{value:null},clipNF:{value:new _e(.22,512)},mistCol:{value:new $e},mistGap:{value:new _e(...tt.gap)},mistReach:{value:tt.reach},heroCut:{value:new $e(-1e4,-1e4,0,1)},fullTexel:{value:new _e},invProj:{value:new at},camWorld:{value:new at},grain:{value:tt.grain},mistTex:{value:null},mistTexel:{value:new _e}},T=()=>new Na(new Nt({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;
${Os}
uniform vec2 mistGap,fullTexel;uniform vec4 heroCut;uniform float mistReach,grain;
uniform mat4 invProj,camWorld;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){
vec2 uv=coord;
float d=texture2D(depthTex,uv).x;
float open=smoothstep(heroCut.z,heroCut.w,distance(uv/fullTexel,heroCut.xy));
if(d>.9999||open<=0.){gl_FragColor=vec4(0.);return;}
float z=viewZ(d),sum=0.,wsum=0.;

for(int i=0;i<24;i++){
float fi=float(i)+.5,rr=sqrt(fi/24.),a=fi*2.39996;
float w=exp(-2.6*rr*rr);
sum+=w*smoothstep(mistGap.x,mistGap.y,z-linZ(uv+vec2(cos(a),sin(a))*rr*mistReach*fullTexel));
wsum+=w;
}
float cover=sum/wsum;

vec4 v=invProj*vec4(uv*2.-1.,d*2.-1.,1.);v/=v.w;
vec2 g=(camWorld*v).xz/grain;
float n=.55*vnoise(g)+.3*vnoise(g*2.07+7.3)+.15*vnoise(g*4.13+2.1);
gl_FragColor=vec4(smoothstep(0.,.35,cover)*mix(.4,1.,smoothstep(.2,.8,n))*open,0.,0.,1.);
}`}));function k(){u.depthTexture||(u.depthTexture=new Mo(Math.max(1,u.width),Math.max(1,u.height))),h.depthTex.value=u.depthTexture,m||(m=r(),m.setSize(Math.max(1,u.width>>2),Math.max(1,u.height>>2))),h.mistTex.value=m.texture,h.mistTexel.value.set(1/m.width,1/m.height),v||(v=T())}function z(){h.mistCol.value.w=0,h.depthTex.value=null,h.mistTex.value=null,m&&(m.dispose(),m=null),v&&(v.material.dispose(),v.dispose(),v=null),u.depthTexture&&!M&&(u.depthTexture.dispose(),u.depthTexture=null)}f&&k();let b=null;function w(){!b||u.depthTexture||(u.dispose(),u.depthTexture=new Mo(Math.max(1,u.width),Math.max(1,u.height)))}function y(D){b=D,w(),!(b||f||M||!u.depthTexture)&&(u.dispose(),u.depthTexture.dispose(),u.depthTexture=null)}const S={shadeAt:{value:[new $e,new $e]},shadeColor:{value:[new $e(0,0,0,0),new $e(0,0,0,0)]},detailGain:{value:0},texel:{value:new _e},heatLens:{value:new $e(0,0,1,0)}},P=(D,A="")=>new Na(new Nt({uniforms:x,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord; uniform sampler2D src,glow; uniform vec2 pixel;uniform float cut,grey,bloomGain,vignette,saturation,contrast;
${A}
void main(){vec2 uv=coord;vec2 d=pixel; ${D} }`})),$=P(`
vec3 c=(texture2D(src,uv+d).rgb+texture2D(src,uv-d).rgb+texture2D(src,uv+vec2(-d.x,d.y)).rgb+texture2D(src,uv+vec2(d.x,-d.y)).rgb)*.25;


c=cleanHDR(c);
float peak=max(max(c.r,c.g),c.b);
float knee=max(cut*.42,.0001);
float soft=clamp(peak-cut+knee,0.,2.*knee);
float energy=min(5.4,max(soft*soft/(4.*knee),peak-cut));
gl_FragColor=vec4(c*(energy/max(peak,1.e-5)),1.);
`,Ws),U=P(`
uv=bendLens(uv);
vec3 c=sharpenScene(src,uv,texel,texture2D(src,uv).rgb);
c=mix(c,mistCol.rgb,mistCol.a*edgeMist(uv));
vec3 light=texture2D(glow,uv).rgb*.4;
light+=(texture2D(glow,uv+d).rgb+texture2D(glow,uv-d).rgb+texture2D(glow,uv+vec2(d.x,-d.y)).rgb+texture2D(glow,uv+vec2(-d.x,d.y)).rgb)*.15;
c+=light*bloomGain*.91;
c*=1.-vignette*smoothstep(.12,.71,length((uv-.5)*vec2(.93,1.1)));
c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,saturation);
c=max(vec3(0.),c);
c+=vec3(.002,.003,.007)*exp(-c*15.);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>

if (contrast != 1.) gl_FragColor.rgb=clamp((gl_FragColor.rgb-.5)*contrast+.5,0.,1.);
gl_FragColor.rgb=combatShades(gl_FragColor.rgb,1.,vec2(uv.x,1.-uv.y)/texel);

if (grey > .5) gl_FragColor.rgb=vec3(dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722)));
`,`uniform vec2 texel;
${Dr}
 ${rr}
 ${Lr}
uniform sampler2D mistTex;uniform vec2 mistTexel;uniform vec4 mistCol;
${La}`);U.material.uniforms={...x,...S,...h},M=i?ss(e,{full:u,mist:h,feedback:S,uniforms:x,edgeMistGLSL:La},i):null;const C=new Q,E=new Q,O=new Q,L=new Q,W=new Q,q=new Q;function V(D,A,R,G=0){x.src.value=D.texture,x.pixel.value.set(R/D.width,R/D.height),x.cut.value=G,e.setRenderTarget(A),(A?$:U).render(e)}function _(D,A,R=M?i:null){const G=Math.max(0,Math.min(4,D|0)),j=!!A,I=u.samples!==G,B=f!==j;!I&&!B&&!(!!M!=!!R)||(M&&!R&&(M.dispose(),M=null),u.dispose(),u.samples=G,B&&(f=j,f?k():z()),w(),R&&!M&&(i=R,M=ss(e,{full:u,mist:h,feedback:S,uniforms:x,edgeMistGLSL:La},i),M.resize(u.width,u.height)))}function N(D){_(D,f)}function F(D){_(u.samples,D)}return{feedback:S,mist:h,target:u,get edgeMistEnabled(){return f},get fogTarget(){return m},get cinema(){return M},setTier:_,setSight:y,setSamples:N,setEdgeMist:F,resize(D,A){[u,d,g,p].forEach((R,G)=>R.setSize(D>>G,A>>G)),S.texel.value.set(1/D,1/A),h.fullTexel.value.set(1/D,1/A),m&&(m.setSize(Math.max(1,D>>2),Math.max(1,A>>2)),h.mistTexel.value.set(1/m.width,1/m.height)),M?.resize(D,A)},dispose(){M?.dispose(),M=null,[u,d,g,p].forEach(D=>D.dispose()),z(),$.dispose(),U.dispose(),$.material.dispose(),U.material.dispose()},render(D,A,R=null,G=null,j=0){const I=f&&tt.strength>0;if(I){if(R){const X=tt.lift;h.mistCol.value.set(R.r*X,R.g*X,R.b*X,tt.strength)}if(h.clipNF.value.set(A.near,A.far),h.grain.value=tt.grain,h.mistGap.value.set(...tt.gap),h.invProj.value.copy(A.projectionMatrixInverse),h.camWorld.value.copy(A.matrixWorld),h.mistReach.value=tt.reach*u.height/720,G){const X=ne=>[(ne.x*.5+.5)*u.width,(ne.y*.5+.5)*u.height];q.subVectors(A.position,G);const H=Math.min(tt.crown,Math.max(0,q.length()-6));q.normalize().multiplyScalar(H).add(G);const[K,Z]=X(O.copy(q).project(A));W.setFromMatrixColumn(A.matrixWorld,0);const[Y,J]=X(L.copy(q).addScaledVector(W,Oa.outer).project(A)),te=Math.hypot(Y-K,J-Z);h.heroCut.value.set(K,Z,te,te*1.3)}}else h.mistCol.value.w=0;if(S.heatLens.value.w=0,Xe.amount>0){C.set(Xe.x,Xe.y,Xe.z),E.setFromMatrixColumn(A.matrixWorld,1).multiplyScalar(Xe.radius).add(C).project(A),C.project(A);const X=Math.hypot((E.x-C.x)*A.aspect,E.y-C.y)*.5;C.z<1&&X>.001&&S.heatLens.value.set(C.x*.5+.5,C.y*.5+.5,X,Xe.amount)}x.grey.value=a.grey,x.bloomGain.value=t.bloomGain,x.vignette.value=t.vignette,x.saturation.value=t.saturation,x.contrast.value=s.contrast,e.setRenderTarget(u),e.render(D,A);const B=M?u:b?.render(u,A,R)??u;if(I&&m&&v&&(e.setRenderTarget(m),v.render(e),M||b?.mist(m)),M){M.render(A,G,j,t.bloomCut,b&&(X=>b.render(X,A,R)));return}qs(),V(B,d,.5,t.bloomCut),V(d,g,1.25),V(g,p,1.6),V(B,null,11)}}}const Ar=e=>e<0?0:e>1?1:e,_r=e=>e*e*(3-2*e),r1=.042,i1=e=>_r(Ar(e/r1)),I2=e=>e.age-(e.late??0),c1={power:.26,rise:.06,fall:.3};function E2(e=c1){let t=0,a=NaN;return(s,o)=>{const n=o-a;return a=o,n>=0&&n<.25?t=Ar(t+(s?n/e.rise:-n/e.fall)):t=0,_r(t)}}const Pr=24,Fr=Array.from({length:Pr},()=>({x:0,y:0,z:0,r:0,g:0,b:0,power:0,range:0,score:0}));let ca=0,$r=1;const B2=(e=1)=>{$r=e};function V2(e,t,a,s,o,n,i,l=6,c=1/0){i*=$r*i1(c),!(ca>=Pr||!(i>.05)||!Number.isFinite(e+t+a+i))&&Object.assign(Fr[ca++],{x:e,y:t,z:a,r:s,g:o,b:n,power:i,range:l})}function l1(e,t){const a=new io;a.name="Ability lights";const s=Array.from({length:t},()=>{const n=new Ds(16777215,0,6,2);return a.add(n),n});e.add(a);const o=[];return{lights:s,apply(n){o.length=0;for(let i=0;i<ca;i++){const l=Fr[i];l.score=l.power/(1+.02*n.distanceToSquared(f1.set(l.x,l.y,l.z))),o.push(l),Hs(l.x,l.y,l.z,l.range*.62,l.r,l.g,l.b,l.power/30)}o.sort((i,l)=>l.score-i.score),s.forEach((i,l)=>{const c=o[l];if(!c){i.intensity=0;return}i.position.set(c.x,c.y,c.z),i.color.setRGB(c.r,c.g,c.b),i.intensity=c.power,i.distance=c.range}),ca=0},dispose(){a.removeFromParent();for(const n of s)n.dispose()}}}const f1=new Q,u1=`
uniform sampler2D stoneAlb,stoneDet,ironDet,shade;uniform float normStr,roughBias;uniform vec3 mossDark,mossLight;
vec3 triWeights(vec3 n){vec3 b=pow(abs(n),vec3(5.));return b/(b.x+b.y+b.z);}
vec3 triNormal(vec3 n,vec3 b,vec2 tx,vec2 ty,vec2 tz){
vec3 s=vec3(n.x<0.?-1.:1.,n.y<0.?-1.:1.,n.z<0.?-1.:1.);
vec3 nx=vec3(tx+n.zy,abs(n.x)*s.x),ny=vec3(ty+n.xz,abs(n.y)*s.y),nz=vec3(tz+n.xy,abs(n.z)*s.z);
return normalize(nx.zyx*b.x+ny.xzy*b.y+nz.xyz*b.z);
}
`,d1=`
vec3 gn=normalize(wNrm),tb=triWeights(gn);
vec2 uX=wPos.zy*.625+vec2(.31,.0),uY=wPos.xz*.625+vec2(.57,.23),uZ=wPos.xy*.625;
vec4 aX=texture2D(stoneAlb,uX),aY=texture2D(stoneAlb,uY),aZ=texture2D(stoneAlb,uZ);
vec4 dX=texture2D(stoneDet,uX),dY=texture2D(stoneDet,uY),dZ=texture2D(stoneDet,uZ);
vec4 alb=aX*tb.x+aY*tb.y+aZ*tb.z,det=dX*tb.x+dY*tb.y+dZ*tb.z;
float river=step(1.5,vAux.y);
float bump=(1.35*step(vAux.y,.5)+.29*river)*normStr;
vec3 wn=triNormal(gn,tb,(dX.rg*2.-1.)*bump,(dY.rg*2.-1.)*bump,(dZ.rg*2.-1.)*bump);

float wide=texture2D(shade,wPos.xz*.11+wPos.y*.05).r,close=texture2D(shade,(wPos.xz+wPos.yy*vec2(.7,-.4))*.53).r;
float hgt=alb.a,cav=det.a;
diffuseColor.rgb*=mix(alb.rgb,vec3(.71),river*.55)*(.82+.36*wide);

float wear=vAux.x*(.55+.9*hgt);
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.32+vec3(.012,.01,.008),clamp(wear,0.,1.));


vec2 uM=mix(vec2(dot(wPos.xz,vec2(.71,.7)),wPos.y),wPos.xz,step(.5,abs(gn.y)));
float cush=texture2D(shade,uM*1.3).r,fuzz=texture2D(shade,uM*5.9+.37).r;
float edge=(hgt-.5)*.55+(close-.5)*.6+(cush-.5)*.7+(fuzz-.5)*.25;
float top=smoothstep(.54,.68,gn.y*.47+wn.y*.22+(wide-.5)*1.7+edge);
float lift=wPos.y-vAux.z;
float foot=(1.-smoothstep(.05,.5,lift+(close-.5)*.45))*smoothstep(.5,.66,wide+edge*.5);
float crev=smoothstep(.58,.78,wide)*(1.-smoothstep(.3,.55,hgt+close*.2))*.8;
float moss=clamp(max(top,max(foot,crev)),0.,1.)*step(vAux.y,.5)*(1.-.6*clamp(wear,0.,1.));
float heap=smoothstep(.3,.68,cush*.7+fuzz*.3),leafy=smoothstep(.26,.72,fuzz);
vec3 mossCol=mix(mossDark,mossLight,heap*.75+leafy*.3)*(.3+.6*heap+.42*leafy);

diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.5*moss),mossCol,smoothstep(.15,.7,moss));
vec2 puffy=vec2(cush-texture2D(shade,uM*1.3+vec2(.06,0.)).r,cush-texture2D(shade,uM*1.3+vec2(0.,.06)).r)*3.6
+vec2(fuzz-texture2D(shade,uM*5.9+vec2(.41,.37)).r,fuzz-texture2D(shade,uM*5.9+vec2(.37,.41)).r)*1.5;
wn=normalize(mix(wn,normalize(gn+vec3(puffy.x,0.,puffy.y)),moss*.85));

float contact=mix(.45,1.,smoothstep(.0,.8,lift))*mix(1.,cav,.75);
diffuseColor.rgb*=mix(contact,.86,river);
float propRough=mix(det.b+wear*.05,.97,moss),propMetal=0.;
`,m1=`
vec3 gn=normalize(wNrm),tb=triWeights(gn);
vec2 uX=wPos.zy*2.3,uY=wPos.xz*2.3+vec2(.4,.1),uZ=wPos.xy*2.3;
vec4 mX=texture2D(ironDet,uX),mY=texture2D(ironDet,uY),mZ=texture2D(ironDet,uZ);
vec4 m=mX*tb.x+mY*tb.y+mZ*tb.z;
float wax=step(1.5,vAux.y),bronze=step(.5,vAux.y)*(1.-wax);
float bump=(1.-wax)*.9*normStr;
vec3 wn=triNormal(gn,tb,(mX.rg*2.-1.)*bump,(mY.rg*2.-1.)*bump,(mZ.rg*2.-1.)*bump);


float curv=length(fwidth(gn))/max(length(fwidth(wPos)),1e-4);
float under=1.-smoothstep(-.7,.05,gn.y),soot=m.a;
float burnish=clamp(vAux.x+smoothstep(8.,45.,curv)*.55+(m.b-.5)*1.5+max(gn.y,0.)*.3-soot*.55-under*.5,0.,1.);
vec3 base=diffuseColor.rgb;
vec3 iron=mix(base*(.42+.3*m.b)*(1.-.45*soot),vec3(.42,.27,.13),burnish*.62);
vec3 gilt=mix(base*vec3(.5,.4,.27)*(1.-.4*soot),base*vec3(1.12,1.,.86),burnish);
diffuseColor.rgb=mix(mix(iron,gilt,bronze),base,wax);
diffuseColor.rgb*=mix(.55,1.,smoothstep(.0,.6,wPos.y-vAux.z));
float propRough=mix(mix(mix(.82,.36,burnish),mix(.55,.22,burnish),bronze),.6,wax);
float propMetal=mix(mix(mix(.35,.85,burnish),mix(.6,.95,burnish),bronze),0.,wax);
`,Za={grey:0,bright:0},p1=19.8,Da=.91,h1=.85,v1={moonIntensity:1.5,hemiIntensity:.36,envIntensity:.26,brazierIntensity:62,fogFar:43,veilStrength:.36,rampMix:1,rampShadowCool:1,worldFresnel:1,actorRim:1,canopyShade:1,windSway:.32,groundContrast:1,normalStrength:1,roughnessBias:0,bloomGain:.56,bloomCut:.8,vignette:.46,saturation:1.045,exposure:1.03,fov:40,pitch:38},be={...v1};function g1(e){{const{moonIntensity:t,hemiIntensity:a}=oo().tune;be.moonIntensity=+(t*(1+Za.bright*.47)).toFixed(2),be.hemiIntensity=+(a+Za.bright*.46).toFixed(2)}}function rs(e){Wa.id=e,Object.assign(be,vn[e].tune),g1()}function x1(){const e={};for(const[t,a]of Object.entries(oo().u))e[t]={value:typeof a=="number"?a:new Q(...a)};return e}function b1(e,t){const a=vn[t],s=un(256),o=s.createLinearGradient(0,0,0,256);o.addColorStop(0,a.sky[0]),o.addColorStop(.4,a.sky[1]),o.addColorStop(.53,a.sky[2]),o.addColorStop(1,a.sky[3]),s.fillStyle=o,s.fillRect(0,0,256,256),s.fillStyle=a.disc,s.fillRect(112,30,42,35);const n=new _o(s.canvas);n.colorSpace=pa;const i=new ci(e),l=i.fromEquirectangular(n).texture;return i.dispose(),n.dispose(),l}function is(e,t,a=null){return t>0?(e.castShadow=!0,(e.shadow.mapSize.x!==t||e.shadow.mapSize.y!==t)&&(e.shadow.mapSize.set(t,t),e.shadow.map?.dispose(),e.shadow.map=null),a&&(a.shadowMap.needsUpdate=!0),32/t):(e.castShadow=!1,e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null),32/2048)}function Sn({canvas:e,groundMap:t,biomeId:a="vesper",pixelRatio:s,tier:o=We}){a&&rs(a);let n=Ua(o),i=In(o);const l=!!t.woodland,c=new ys({canvas:e??document.querySelector("canvas"),powerPreference:"high-performance"}),f={exposure:1,contrast:1};c.shadowMap.enabled=!0,c.shadowMap.type=l?wi:As,c.toneMapping=yi,c.toneMappingExposure=be.exposure,c.info.autoReset=!1;const r=new va,u=new Mi(be.fov,1,.22,512),d={};let g=null;const p=()=>{g!==Wa.id&&(g=Wa.id,r.environment=d[g]??=b1(c,g),r.background.set(oo().background))};r.environmentIntensity=be.envIntensity,r.background=new et;const m=r.fog=new zi(3622763,21,43),v=new _s(11521535,2),M=new Ps(9545215,5719389,.53);p(),v.position.set(-10,16,-9),v.shadow.radius=1.7,Object.assign(v.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:50}),v.shadow.camera.updateProjectionMatrix(),v.shadow.normalBias=.024,v.shadow.bias=-2e-4;let x=is(v,n.moonShadow,c);r.add(v,v.target,M);const h=fc(t),T=uc(),k=e1(c,i.ground),z={time:{value:0},ambientTime:{value:0},airRange:{value:new _e},hero:{value:new Q},ramp:{value:1},cookie:{value:1},haze:{value:m.color},occlude:{value:1},rampCool:{value:1},fresMul:{value:1},actorRim:{value:1},veilMul:{value:.36},veilOrigin:{value:0},gndContrast:{value:1},normStr:{value:1},roughBias:{value:0},windMul:{value:.32},splat:{value:h.splat},splatXf:{value:new Q(t.cx,t.cz,1/t.size)},rimTex:{value:h.rim},colorsTex:{value:k.colours},packedTex:{value:k.packed},shade:{value:h.shade},setts:{value:t.setts??0},relief:{value:+i.relief},leafGlow:{value:.95},stoneAlb:{value:h.stoneAlb},stoneDet:{value:h.stoneDet},ironDet:{value:h.ironDet},fireMap:{value:i.fireShadows?null:vc()},fireFx:{value:+i.fireShadows},fireAt:{value:Array.from({length:Bn},()=>new $e)},bodyAt:{value:Array.from({length:hc},()=>new $e)},bodyCount:{value:0},heroGlow:{value:new $e},pressed:{value:null},...x1()},b=()=>{for(const[ee,ae]of Object.entries(oo().u)){const ge=z[ee];typeof ae=="number"?ge.value=ae:ge.value.fromArray(ae)}},w=new WeakMap,y=ee=>xc(!0)+ee.replace("#include <shadowmap_pars_fragment>",bc).replace("#include <lights_fragment_begin>",wc("wPos",!0));function S(ee,ae=!1,ge=!1,ke=!1,he=""){const Ft=he==="leaf"||he==="bark",$t=he==="timber"||he==="canvas",nt=$t||he==="stone"||he==="metal";ge&&w.set(ee,z0(z.ambientTime,z.windMul,he==="canvas")),ee.customProgramCacheKey=()=>[ae,ge,ke,he].join(":"),ee.onBeforeCompile=fe=>{Object.assign(fe.uniforms,z);const _n=`varying vec3 wPos; uniform float time,ambientTime,occlude,windMul; uniform vec3 hero;
`+(Ft?`varying float vTag;
`:"")+(nt?`varying vec3 wNrm; varying vec3 vAux;
`:"");fe.vertexShader=_n+(Ft?`attribute float tag;
`:"")+(nt?`attribute vec3 aux;
`:"")+fe.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    ${Ft?"vTag=tag;":""}
wPos=(vec4(mvPosition.xyz,0.) * viewMatrix).xyz+cameraPosition;
${nt?"wNrm=normalize(mat3(modelMatrix)*objectNormal);vAux=aux;":""}
   `),ge&&(fe.vertexShader=zr(fe.vertexShader,he==="canvas")),he==="turf"&&(fe.vertexShader=o1+fe.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal;"+a1).replace("#include <begin_vertex>","")),fe.fragmentShader=y(fe.fragmentShader),fe.fragmentShader=_n+`uniform float ramp,rampCool,fresMul,actorRim,veilMul,veilOrigin;uniform vec3 haze,rampCoolCol,rampWarmCol,fresCol,actorRimCol;
`+fe.fragmentShader,ae&&(fe.fragmentShader=fe.fragmentShader.replace("#include <clipping_planes_fragment>",`
#include <clipping_planes_fragment>
vec3 ray=normalize(cameraPosition-hero);
float along=dot(ray,wPos-hero);
float side=length(cross(ray,wPos-hero));
float keep=smoothstep(${Oa.inner.toFixed(2)},${Oa.outer.toFixed(2)},side);


float torn=sin(wPos.x*3.1+1.7*sin(wPos.z*2.3+wPos.y*1.9))*sin(wPos.y*3.4+wPos.z*2.7+1.3*sin(wPos.x*2.1));
float dither=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));


float blocked=smoothstep(.05,1.2,along)*smoothstep(-.1,.55,wPos.y-hero.y);
if(occlude>.5 && .5+.32*torn+.1*(dither-.5)>mix(1.,keep,blocked))discard;`)),ke&&(fe.fragmentShader=J0(fe.fragmentShader)),he==="leaf"&&(fe.fragmentShader=`uniform float leafGlow,floraDesat,frost,soot;uniform vec3 floraTint,leafGlowCol;uniform sampler2D shade;
`+fe.fragmentShader.replace("#include <color_fragment>",`
#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.27,.64,.09))),floraDesat)*floraTint;
${l?`


vec3 crownN=(vec4(normalize(vNormal),0.)*viewMatrix).xyz;
float patchy=texture2D(shade,wPos.xz*.34+wPos.y*vec2(.17,-.26)).r;
float layer=smoothstep(.2,.74,crownN.y+1.21*(patchy-.51));
float snow=frost*layer*vTag*smoothstep(.04,.66,wPos.y);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.46,.58)*(.37+.73*patchy),snow*.74);
diffuseColor.rgb*=1.-soot*(.09+.38*patchy);


diffuseColor.rgb*=mix(.46,1.,smoothstep(10.,19.,vViewPosition.z));`:""}`).replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      #ifdef DOUBLE_SIDED
       normal*=faceDirection;nonPerturbedNormal=normal;
      #endif`).replace("#include <lights_physical_pars_fragment>",`
#include <lights_physical_pars_fragment>
vec3 leafLight=vec3(0.);
vec3 leafTransmit(IncidentLight l,vec3 n,vec3 v){
float back=saturate((dot(-n,l.direction)+.35)/1.35);
float scatter=pow(saturate(dot(v,-normalize(l.direction+n*.45))),4.);
return l.color*(back*back*.45+scatter*1.2);
}
#undef RE_Direct
#define RE_Direct(l,p,n,v,c,m,r) RE_Direct_Physical(l,p,n,v,c,m,r);leafLight+=leafTransmit(l,n,v)`)),he==="turf"&&(fe.fragmentShader=`varying vec3 vTurf;uniform sampler2D shade;uniform vec3 gndGrass,floraTint;uniform float floraDesat,frost,soot;
`+fe.fragmentShader.replace("#include <color_fragment>",n1).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;nonPerturbedNormal=normal;`)),he==="bark"&&(fe.fragmentShader=`uniform float soot,frost,normStr,roughBias;uniform vec3 mossDark,mossLight;uniform sampler2D shade;
`+fe.fragmentShader.replace("#include <map_fragment>",`
vec4 bk=texture2D(map,vMapUv);
float peel=clamp(bk.a*2.,0.,1.),lent=clamp(bk.a*2.-1.,0.,1.);
vec3 birch=mix(mix(vec3(1.),vec3(.66,.44,.3),peel),vec3(.08,.07,.07),lent);
diffuseColor.rgb*=mix(bk.rgb,birch,vTag);
${l?`
float patchy=texture2D(shade,wPos.xz*.47+wPos.y*vec2(.12,.53)).r;
float root=(1.-smoothstep(.17,1.17,wPos.y+.81*(patchy-.53)));
float lichen=root*smoothstep(.23,.63,patchy+.15*bk.g);
diffuseColor.rgb=mix(diffuseColor.rgb,mix(mossDark,mossLight,patchy)*bk.rgb,lichen*.72);
diffuseColor.rgb*=1.-soot*(.3+.38*patchy);
float snow=frost*root*smoothstep(.36,.82,(vec4(normalize(vNormal),0.)*viewMatrix).y+.66*(patchy-.5));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.34,.44),snow*.68);`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+roughBias,.12,1.);`).replace("#include <normal_fragment_maps>",`
vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
mapN.xy*=normalScale*normStr*(1.-.8*vTag);
normal=normalize(tbn*mapN);`)),he==="powder"&&(fe.fragmentShader=T0(fe.fragmentShader)),he==="ice"&&(fe.fragmentShader=L0(fe.fragmentShader)),$t?fe.fragmentShader=B0(fe.fragmentShader,he==="canvas"):nt&&(fe.fragmentShader=u1+fe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(he==="stone"?d1:m1)).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(propRough+roughBias,.06,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=propMetal;").replace("#include <normal_fragment_maps>","normal=normalize(mat3(viewMatrix)*wn);")),fe.fragmentShader=fe.fragmentShader.replace("#include <opaque_fragment>",`
float facing=clamp(dot(normal,normalize(vViewPosition)),-1.,1.);
float fres=pow(max(1.-${he==="leaf"?"abs(facing)":"max(0.,facing)"},0.),3.);
float key=dot(totalDiffuse,vec3(.27,.64,.09))/(.022+dot(diffuseColor.rgb,vec3(.27,.64,.09)));
float band=smoothstep(.18,.52,key);
vec3 coolTint=mix(vec3(1.),rampCoolCol,rampCool);
vec3 paint=outgoingLight*mix(coolTint,rampWarmCol,band);
paint=mix(paint,paint/(1.+paint*.32),smoothstep(.5,1.,key)*.6);
outgoingLight=mix(outgoingLight,paint,ramp)+fresCol*fres*(.43+band*.57)*fresMul;
${he==="leaf"?"outgoingLight+=leafLight*diffuseColor.rgb*leafGlowCol*vTag*leafGlow;":ke||he==="powder"?C0:""}
float veil=(1.-smoothstep(.0,4.,wPos.y))*smoothstep(17.,36.,vViewPosition.z);
${l?`

float low=1.-smoothstep(.32,6.5,wPos.y);
veil=(.2+.8*low)*smoothstep(2.,18.8,vViewPosition.z-veilOrigin);`:""}
outgoingLight=mix(outgoingLight,haze,veil*veilMul);
#include <opaque_fragment>`)}}const P=new Gt;S(P,!1,!1,!0);const $=1280,U=new Pt(2*$,2*$,3,3),C=U.attributes.position;for(let ee=0;ee<C.count;ee++)Math.abs(C.getX(ee))<$&&C.setX(ee,120*Math.sign(C.getX(ee))),Math.abs(C.getY(ee))<$&&C.setY(ee,120*Math.sign(C.getY(ee)));const E=new Ye(U,P);E.rotation.x=-Math.PI/2,E.receiveShadow=!0,r.add(E),E.name="Terrain";const O=new Q(10,-16,9).normalize(),L=new Q().crossVectors(O,new Q(0,1,0)).normalize(),W=new Q().crossVectors(L,O),q=Math.hypot(10,16,9),V=new Q;function _(ee){const ae=Math.round(ee.dot(L)/x)*x,ge=Math.round(ee.dot(W)/x)*x,ke=ee.dot(O);V.copy(L).multiplyScalar(ae).addScaledVector(W,ge).addScaledVector(O,ke),v.target.position.copy(V),v.position.copy(V).addScaledVector(O,-q),v.target.updateMatrixWorld(),v.updateMatrixWorld()}const{register:N,select:F}=y0(),D=i.fireShadows?gc(c,z,Bn):null,A=l1(r,i.abilityLights);function R(ee){ee.castShadow&&!Array.isArray(ee.material)&&(ee.customDepthMaterial=w.get(ee.material));const ae=N(ee);ee.castShadow&&!ee.material.alphaTest&&D?.add(ee.geometry,ae)}const G={...z,patch:S,foliage:T,ground:E,shadowFollow:_,register:R,actorShadow:M0(z.hero),woodland:l},j={moonLight:v,shade:z.shade,ambientTime:z.ambientTime},I=s1(c,be,Za,f,n.samples,n.edgeMist,i.finish?j:null);function B(ee){const ae=Ua(ee);return ae.name===n.name&&ae.samples===n.samples&&ae.moonShadow===n.moonShadow&&ae.edgeMist===n.edgeMist||(n=ae,i=In(ee),x=is(v,n.moonShadow,c),z.fireFx.value=D&&i.fireShadows?1:0,z.relief.value=+i.relief,H&&(H.mesh.visible=i.grass),I.setTier(n.samples,n.edgeMist,i.finish?j:null)),n}const X=k0(z.ambientTime);let H=null,K=0;const Z=l&&i.finish?P0(r,z):null;function Y(ee){X.advance(ee),z.time.value=ee,z.ramp.value=be.rampMix,z.cookie.value=be.canopyShade,z.rampCool.value=be.rampShadowCool,z.fresMul.value=be.worldFresnel,z.actorRim.value=be.actorRim,z.veilMul.value=be.veilStrength,z.gndContrast.value=be.groundContrast,z.normStr.value=be.normalStrength,z.roughBias.value=be.roughnessBias,z.windMul.value=be.windSway;const ae=oo();b(),p(),v.color.set(ae.moon),v.intensity=be.moonIntensity,M.color.set(ae.hemiSky),M.groundColor.set(ae.hemiGround),M.intensity=be.hemiIntensity,r.environmentIntensity=be.envIntensity,m.color.set(ae.fog),m.far=be.fogFar,m.near=Math.max(4,be.fogFar-22),z.airRange.value.set(m.near,m.far),z.heroGlow.value.set(z.hero.value.x,z.hero.value.y,z.hero.value.z,ae.cinema.heroGlow),A.apply(z.hero.value),z.fireFx.value&&D.update(),c.toneMappingExposure=be.exposure*f.exposure,F(u,v,m.far),Z?.update(te,z.hero.value.y-Da,ae.cinema.leaves),H?.update(u,Math.max(0,Math.min(.1,ee-K)),m.far),K=ee,c.info.reset(),I.cinema?.setLook(ae.cinema),I.render(r,u,m.color,z.hero.value,z.hero.value.y-Da)}function J(ee=e?.clientWidth||innerWidth,ae=e?.clientHeight||innerHeight,ge=s??Math.min(globalThis.devicePixelRatio||1,1.5)){const ke=Math.max(1,Math.round(ee*ge)),he=Math.max(1,Math.round(ae*ge));c.setSize(ke,he,!1),I.resize(ke,he),u.aspect=ke/he,u.updateProjectionMatrix()}J();const te=new Q,ne=new Q,oe=new Q;let re=!1;function ie({targetX:ee=0,targetY:ae=0,targetZ:ge=0,pitchDeg:ke=be.pitch,yawDeg:he=0,fovDeg:Ft=be.fov,dist:$t=p1,shakeX:nt=0,shakeY:fe=0}={}){te.set(ee,ae,ge),re=!0,u.fov=Ft,u.position.setFromSphericalCoords($t,Math.PI/2-Ba.degToRad(ke),Ba.degToRad(he)).add(te),u.lookAt(te),(nt||fe)&&(u.updateMatrix(),ne.setFromMatrixColumn(u.matrix,0),oe.setFromMatrixColumn(u.matrix,1),u.position.addScaledVector(ne,nt).addScaledVector(oe,fe)),u.updateProjectionMatrix(),u.updateMatrixWorld()}function se(ee){z.hero.value.set(ee.x,(ee.y??0)+Da,ee.z)}function pe(ee=0,ae=0,ge=null,ke=null){ge&&se(ge),z.veilOrigin.value=-ne.copy(z.hero.value).applyMatrix4(u.matrixWorldInverse).z,_(re?te:z.hero.value),ke?.(ee,ae),Y(ae)}function Me({exposure:ee,contrast:ae}={}){Number.isFinite(ee)&&(f.exposure=ee),Number.isFinite(ae)&&(f.contrast=1+(ae-h1)*.6)}const Pe=()=>({calls:c.info.render.calls,triangles:c.info.render.triangles});function Le(){r.traverse(ee=>{ee.geometry?.dispose();for(const ae of[ee.material,ee.customDepthMaterial].flat())ae?.dispose()});for(const ee of[...Object.values(h),T.atlas,...Object.values(T.bark),...Object.values(d)])ee?.dispose?.();D?.dispose(),z.fireMap.value?.dispose(),A.dispose(),k.dispose(),H?.dispose(),Z?.dispose(),I.dispose(),c.dispose()}return{renderer:c,camera:u,scene:r,shared:G,feedback:I.feedback,hdrTarget:I.target,get cinema(){return I.cinema},edgeMist:tt,uni:z,ambient:X,moon:v,hemi:M,fog:m,ground:E,patch:S,draw:Y,shadowFollow:_,register:R,focus:te,groundMap:t,fireShade:D,flashes:A,get turf(){return H},setTurf(ee){H=ee,H&&(H.mesh.visible=i.grass)},setBiome:rs,setTier:B,setSight:I.setSight,getTier:()=>n,applyTone:Me,resize:J,updateCamera:ie,setHero:se,renderFrame:pe,getStats:Pe,dispose:Le}}const cs=34,w1=10.5;function kn(e,t,a=6,s=null,o=null){const n=t.filter(m=>m.power),i=new io;i.name="Fire lights",s?(s.scene.add(i),s.scene.children.unshift(s.scene.children.pop())):e.add(i);const l=Array.from({length:a},()=>{const m=new Ds(16741929,0,w1,2);return i.add(m),{light:m,fire:-1,weight:0}}),c=n.map((m,v)=>v),f=new Float32Array(n.length),r=(m,v)=>24+2.1*Math.sin(m*12+v*7)+1.67*Math.cos(m*22+v*3)+.87*Math.cos(m*37+v),u=new et;function d(m,v,M,x=!1){n.forEach((y,S)=>f[S]=(y.x-M.x)**2+(y.z-M.z)**2+((y.y-M.y)*1.5)**2),c.sort((y,S)=>f[y]-f[S]);const h=new Set(c.slice(0,a)),T=x?1:Math.min(1,v*3.2);for(const y of l){const S=y.fire>=0&&h.has(y.fire);y.weight=x?Number(S):Math.max(0,Math.min(1,y.weight+(S?T:-T)))}const k=new Set(l.map(y=>y.fire));for(const y of c.slice(0,a)){if(k.has(y))continue;const S=l.find(P=>P.weight===0&&!h.has(P.fire));if(!S)break;S.fire=y,k.add(y),x&&(S.weight=1)}const z=be.brazierIntensity/24,b=o??oo().brazier;let w=0;for(const{light:y,fire:S,weight:P}of l){if(S<0){y.intensity=0,s?.fireShade?.seat(w++,null);continue}const $=n[S],U=S;y.position.set($.x,$.y+($.hearth?.24:.4),$.z),s?.fireShade?.seat(w++,y.position,$.hearth?.8:$.clear??.16+.42*$.size),y.color.set(b),y.intensity=P*$.power*z*($.hearth?.68:1)*r(m,U)}u.set(b);for(const y of c){const S=Math.sqrt(f[y]);if(S>cs)break;const P=n[y],$=Math.sqrt(P.power);Hs(P.x,P.y+(P.hearth?.5:.42),P.z,5.4*$,u.r,u.g,u.b,$*r(m,y)/24*Math.min(1,(cs-S)/6))}}function g(){return l.filter(m=>m.fire>=0&&m.light.intensity>0).map(({light:m})=>({x:m.position.x,y:m.position.y,z:m.position.z,color:m.color.clone(),intensity:m.intensity}))}function p(){i.removeFromParent();for(const{light:m}of l)m.dispose()}return{update:d,count:n.length,lights:l.map(m=>m.light),active:g,dispose:p}}const ve=(e,t)=>new _e(e,t);function Qo(e,t,a,s){const o=Math.sin(Math.round(e*997)*.1271+Math.round(t*991)*.3117+Math.round(a*983)*.0747+s*19.31)*43758.5453;return o-Math.floor(o)}function Et(e,t,a){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),i=s.getY(o),l=s.getZ(o);s.setXYZ(o,n+(Qo(n,i,l,a)-.5)*t,i+(Qo(i,l,n,a)-.5)*t*.6,l+(Qo(l,n,i,a)-.5)*t)}return e}function ls(e,t,a,s){const o=e.attributes.position;for(let n=0;n<o.count;n++){const i=o.getX(n),l=o.getY(n),c=o.getZ(n);if(l<t*.5-.075)continue;const f=.5+.32*Math.sin(i*7.3+s*3.1)+.18*Math.sin(i*17.9-s)+.22*(Qo(i,0,c,s)-.5);o.setY(n,l-a*Math.max(0,Math.min(1,f))*(.75+.25*(l-(t*.5-.075))/.075))}return e.computeVertexNormals(),e}function y1(e,t,a,s,o=20){const n=[];for(let i=0;i<=o;i++){const l=Math.PI*i/o,c=Math.cos(l),f=Math.sin(l),r=a.map(([d,g,p])=>{const m=d*c+g*f;return m+Math.sqrt(Math.max(0,p*p-(d*d+g*g-m*m)))}),u=s?Math.max(...r):Math.min(...r);n.push(ve(Math.max(-e/2,Math.min(e/2,c*u)),t+f*u))}return n}function Aa(e,t,a,s=0){const o=e===0?.866*t:e===1?.48*t:.5*t,n=a-o,i=e===0?[[-t/2,0,t],[t/2,0,t]]:e===1?[[-t*.25,0,t*.25],[t*.25,0,t*.25],[0,t*.22,t*.26]]:[[0,0,t/2]];return[ve(-t/2,s),ve(t/2,s),...y1(t,n,i,e===1).map(c=>c.setY(c.y+s))]}function M1(e,t,a,s=9381){const o=_t(s),n=Math.PI,i=[],l=11909825,c=9147291,f=7765384,r=3420732,u=15050845,d=12159566,g=16768430,p=[],m=[],v=[],M=new ki,x=F=>(o()-.5)*2*F;function h(F,D,A,R,G,j=p,I={}){F.index&&(F=F.toNonIndexed());const B=F.attributes.normal,X=I.wear??0,H=[];for(let J=0;J<B.count;J++){const te=Math.abs(B.getX(J)),ne=Math.abs(B.getY(J)),oe=Math.abs(B.getZ(J)),re=X==="box"?Math.min(1,(1-Math.max(te,ne,oe))*3.4):X==="extrude"?oe>.12&&oe<.97?1:0:X;H.push(re,I.tag??(j!==m?0:D===u||D===d?1:D===g?2:0),M.position.y)}F.setAttribute("aux",new Ne(H,3)),F.rotateX(I.rx??0),F.rotateZ(I.rz??0),F.rotateY(I.ry??0),F.translate(A,R,G),M.updateMatrix(),F.applyMatrix4(M.matrix);const K=F.attributes.position,Z=new et(D).multiplyScalar(.76+o()*.39),Y=[];for(let J=0;J<K.count;J++){const te=j===v?.48+.52*Math.min(1,Math.max(0,K.getY(J))*1.5):1;Y.push(Z.r*te,Z.g*te,Z.b*te)}F.setAttribute("color",new Ne(Y,3)),j.push(F)}function T(F,D,A,R,G,j,I=l,B=0,X=0){const H=new xt(R,G,j,1,Math.min(.047,R*.1,G*.15));h(X?Et(H,X,o()*99):H,I,F,D,A,p,{ry:B,wear:"box"})}function k(F,D,A,R,G,j,I=r,B=8,X=m){h(new ye(R,G,j,B),I,F,D,A,X)}function z(F,D,A,R,G,j,I=r,B=0){h(new Re(R,G,j),I,F,D,A,m,{rz:B})}function b(F,D,A,R,G,j=u,I={},B=14){h(new Ie(R,G,4,B),j,F,D,A,m,{rx:n/2,...I})}function w(F,D,A=0,R=0,G=1){M.position.set(F,R,D),M.rotation.y=A,M.scale.setScalar(G)}function y(F,D,A=0){M.updateMatrix();const R=new Q(F,0,A).applyMatrix4(M.matrix);t.push({x:R.x,z:R.z,r:D*M.scale.x,y:M.position.y})}function S(F,D,A){if(o()<.55){const R=Et(new gt(A,0).toNonIndexed().scale(1,.55+o()*.3,.7+o()*.5),A*.45,o()*99);R.computeVertexNormals(),h(R,o()<.5?c:l,F,A*.3,D,p,{ry:o()*n,wear:.28})}else{const R=A*(1.6+o()),G=A*(.8+o()*.4);h(Et(new xt(R,G,A*(1.1+o()*.5),1,.03),A*.25,o()*99),c,F,G*.42,D,p,{ry:o()*n,rz:x(.25),rx:x(.2),wear:"box"})}}function P(F,D){const A=Math.round(F/.23);for(let R=0;R<A;R++){const G=-F/2+.115+R*.23,j=R%5===0,I=.81+o()*.06+.11*Math.cos(G*3)+(j?.1:0);if(j){h(new Re(.05,I,.05),r,G,D+I/2,0,m),k(G,D+I+.035,0,.045,.045,.05,u,8),h(new Fs(.05,8,5),u,G,D+I+.1,0,m),k(G,D+I+.21,0,0,.025,.12,r,4);continue}k(G,D+I/2,0,.016,.02,I,r,6),k(G,D+I-.02,0,.034,.034,.04,u,8),h(new ye(0,.052,.17,4).scale(1,1,.42),r,G,D+I+.08,0,m,{wear:.5});for(const B of[-1,1])h(new ye(0,.015,.09,4),r,G+B*.04,D+I+.02,0,m,{rz:B*.75,wear:.5})}for(const R of[.19,.56])z(0,D+R,0,F,.05,.044);for(let R=0;R<A-1;R+=2)b(-F/2+.23+R*.23,D+.375,0,.09,.009,r,{rx:0},12)}function $(F,D,A,R,G=0,j=l){const I=new Yo([ve(-.44,0),ve(.44,0),ve(.44,.055),ve(.37,.085),ve(0,.15),ve(-.37,.085),ve(-.44,.055)]),B=new Zo(I,{depth:A,bevelSegments:1,bevelSize:.012,bevelThickness:.014}).translate(0,0,-A/2);h(Et(B,.008,o()*99),j,F,D,G,p,{ry:-n/2+x(.03),rz:R,wear:"extrude"})}const U=.33,C=.22;function E(F,D,A,R,G,j=!1,I=0){w(F,D,A,I);const B=[];for(let X=0;X<R;X++){const H=X-R/2+.5;y(H,.44),B.push(j?G:Math.max(1,G-Math.floor(o()*2+(X===0?1:0)))),T(H+x(.01),.065,x(.015),1,.13,.98,f,x(.012),.01),T(H,.175,0,.995,.09,.84,c,0,.006)}for(let X=0;X<G;X++){let H=-R/2+(X%2?.32+o()*.2:0);const K=R/2,Z=C+U*(X+.5);for(;H<K-.05;){const Y=Math.min(K-H,.55+o()*.65),J=H+Y/2,te=Math.max(0,Math.min(R-1,Math.floor(J+R/2))),ne=B[te];if(H+=Y,X>=ne)continue;const oe=X===ne-1&&!j,re=U-.012+x(.012),ie=oe&&o()<.55;if(oe&&!ie&&o()<.18)continue;const se=Et(new xt(Y-.014,re,.7+x(.03),ie?2:1,.045),.016,o()*99);ie&&ls(se,re,.08+o()*.16,o()*9),h(se,o()<.35?c:l,J,Z,x(.018),p,{ry:x(.025),rz:x(.012),wear:"box"})}}for(let X=0;X<R;X++){const H=X-R/2+.5,K=B[X],Z=C+U*K;if(j?T(H,Z+.065,0,1.01,.13,.86,c,0,.006):(X<R-1&&B[X+1]===K?o()<.8:o()<.55)&&$(H,Z,.97,x(.03)),!j||o()<.3)for(let Y=o()*2.6;Y>1;Y--){const J=o()<.5?-1:1;S(H+x(.45),J*(.5+o()*.45),.07+o()*.1)}if(!j&&K<G&&o()<.35){const Y=o()<.5?-1:1;$(H+x(.3),-.02,.45+o()*.3,Y*(.25+o()*.3),Y*(.62+o()*.2))}}j&&P(R,C+G*U+.13)}function O(F,D,A,R=0,G=1,j=!0){w(F,D,A,R,G);for(const I of[-1,1]){const B=I*2.05;y(B,.68),T(B,.17,0,1.34,.34,1.37,c),T(B,.43,0,1.16,.2,1.18);for(let K=0;K<6;K++)T(B,.744+.424*K,0,.91,.417,.94,K%3===0?c:l);for(const K of[-.33,.33])k(B+K,1.79,.49,.126,.147,2.6,l,8,p);for(const[K,Z]of[[.69,1.08],[2.92,1.11],[3.13,1.26],[3.45,.75]])T(B,K,0,Z,.17,Z);k(B,3.97,0,.03,.5,1.14,c,4,p),k(B,4.62,0,0,.11,.42,u,4);const X=(K,Z)=>new _e(I*(1-K)*(1.57+.53*K+Z),3.17+1.99*K+.62*K*K+Z*K);for(const[K,Z,Y]of[[0,.12,.99],[.13,.51,.8],[.64,.1,1.02]])for(let J=0;J<9;J++){const te=(J+.012)/9,ne=(J+.994)/9,oe=new Yo([X(te,K),X(ne,K),X(ne,K+Z),X(te,K+Z)]),re=new Zo(oe,{depth:Y,bevelSegments:1,bevelSize:.014,bevelThickness:.012});h(re,J%3===1?c:l,0,0,-Y*.5,p,{wear:"extrude"})}const H=B+I*.84;z(H,2.99,.34,1.27,.048,.06,u);for(let K=0;K<14;K++){const Z=(K-6.5)*.062,Y=1.54-.75*Math.abs(Z)-.32*o()**4;h(new Re(.064,Y,.035),K===0||K===13?u:11932457,H+Z,2.97-Y*.5,.38+.04*Math.sin(K*1.2),v)}for(const K of[-1,1])z(H+K*.095,2.59,.46,.035,.38,.023,u,K*.56),z(H+K*.095,2.29,.46,.035,.38,.023,u,-K*.56);z(H,2.35,.46,.038,.92,.026,u)}if(h(new Oe(.44).scale(.78,1.57,1.53),u,0,5.94,0,m),j)for(let I=-5;I<=5;I++){const B=3.2-Math.abs(I)*.21;k(I*.29,B*.5+.54,-2.25,.038,.046,B,r),k(I*.29,B+.66,-2.25,0,.11,.36,u,4)}if(j)for(const I of[1,2.06])z(0,I,-2.25,3.1,.1,.08);w(0,0)}function L(F,D,A,R=0){k(F,R+A*.5,D,.046,.056,A,g),i.push({x:F,z:D,y:R+A,size:.184})}function W(F,D,A,R,G=0,j=!0){w(F,D,o()*.82-.41,G),y(0,.34),T(0,.06,0,.84,.12,.52,f,x(.03),.012),T(0,.17,0,.7,.1,.41,c,x(.03),.008);const I={rx:x(.07),rz:x(.06)},B=.92+o()*.18,X=.22,H=(Z,Y,J=p,te="extrude")=>h(Z,Y,0,X,0,J,{...I,wear:te}),K=(Z,Y,J,te=[])=>{const ne=new Yo(Z);return te.forEach(oe=>ne.holes.push(new Ci(oe))),new Zo(ne,{depth:Y,bevelSegments:1,bevelSize:J,bevelThickness:J}).translate(0,J,-Y/2)};if(A===3){H(K([ve(-.24,0),ve(.24,0),ve(.2,.2),ve(-.2,.2)],.26,.02),c);const Z=.13*B,Y=.29*B,J=.68*B,te=1.02*B;H(K([ve(-Z/2,.2),ve(Z/2,.2),ve(Z/2,J-Z/2),ve(Y,J-Z/2),ve(Y,J+Z/2),ve(Z/2,J+Z/2),ve(Z/2,te),ve(-Z/2,te),ve(-Z/2,J+Z/2),ve(-Y,J+Z/2),ve(-Y,J-Z/2),ve(-Z/2,J-Z/2)],.12,.016),l);for(const[ne,oe,re,ie]of[[0,te,0,1],[Y,J,1,0],[-Y,J,-1,0]])for(const se of[-1,0,1]){const pe=.046*B,Me=ne+re*(se?0:.035)+ie*se*.05,Pe=oe+ie*(se?0:.035)-re*se*.05;H(new ye(pe,pe,.13,10).rotateX(n/2).translate(Me,Pe+.016,0),l,p,.3)}H(new Ie(.17*B,.022,5,20).translate(0,J+.016,0),c,p,.3)}else{const Z=(A===1?.64:A===0?.56:.6)*B,Y=(A===0?1.1:.98)*B,J=.15;H(K(Aa(A,Z,Y),J,.022),l);const te=A===2?0:A,ne=K(Aa(A,Z-.07,Y-.07,.035),.024,.008,[Aa(te,Z-.2,Y-.2-(A===2?.1:0),.1).reverse()]);H(ne.translate(0,0,J/2+.032),l);const oe=R%2?d:r,re=Y*.55;H(new Re(.05,.34*B,.03).translate(0,re,J/2+.03),oe,m,0),H(new Re(.2*B,.05,.03).translate(0,re+.06*B,J/2+.03),oe,m,0),A===2&&o()<.7&&(H(new Re(.06,.36,.06).translate(0,Y+.18,0),r,m,0),H(new Re(.24,.06,.06).translate(0,Y+.24,0),r,m,0))}w(0,0),j&&(L(F+.26,D+.4,.21,G),L(F+.4,D+.36,.34,G))}const q=[[.05,1.16],[.13,1.2],[.25,1.28],[.37,1.38],[.46,1.49],[.51,1.56],[.475,1.565],[.43,1.5],[.34,1.41],[.22,1.33],[0,1.3]].map(([F,D])=>ve(F,D)),V=[[0,.5],[.15,.5],[.16,.54],[.1,.58],[.075,.68],[.12,.76],[.125,.8],[.075,.86],[.06,1.02],[.1,1.08],[.11,1.13],[.05,1.17],[0,1.17]].map(([F,D])=>ve(F,D));function _(F,D,A=0,R=1){w(F,D,0,A),y(0,.42);for(const[I,B,X]of[[.52,.05,.1],[.44,.15,.1],[.35,.26,.12]])h(Et(new ye(I,I+.02,X,8),.008,o()*9),B===.05?f:c,0,B,0,p,{ry:n/8,wear:.35});h(new ye(.2,.25,.2,8),l,0,.42,0,p,{ry:n/8,wear:.2}),h(new na(V,8),r,0,0,0,m,{ry:n/8});for(const I of[.55,.8,1.1])b(0,I,0,I===.8?.125:.1,.018,u);const G=new na(q,32),j=G.attributes.position;for(let I=0;I<j.count;I++){const B=j.getY(I),X=Math.max(0,Math.min(1,(B-1.42)/.14));j.setY(I,B+X*(.075*Math.sqrt(Math.abs(Math.cos(4*Math.atan2(j.getX(I),j.getZ(I)))))-.03))}G.computeVertexNormals(),h(G,r,0,0,0,m),b(0,1.38,0,.37,.02,u),b(0,1.2,0,.14,.022,u);for(let I=0;I<4;I++){const B=I*n/2+n/4,X=new Q(Math.sin(B),0,Math.cos(B)),H=(Z,Y)=>X.clone().multiplyScalar(Z).setY(Y),K=new zs([H(.07,.92),H(.17,.94),H(.25,1.03),H(.22,1.15),H(.3,1.27),H(.4,1.4)]);h(new Ss(K,12,.017,4),r,0,0,0,m,{wear:.25}),h(new Ie(.045,.013,4,8,n*1.5).rotateY(B-n/2).translate(...H(.21,.97).toArray()),u,0,0,0,m,{wear:.3})}for(let I=0;I<8;I++){const B=I*n/4;k(Math.sin(B)*.49,1.69,Math.cos(B)*.49,0,.024,.19,r,4)}w(0,0),i.push({x:F,z:D,y:A+1.54,size:1,power:R})}function N(){const F={stone:p,metal:m,"":v};for(const[D,A]of Object.entries(F)){if(!A.length)continue;const R=rn(A),G=new Gt({vertexColors:!0,roughness:A===m?.43:.85,metalness:A===m?.53:0});a.patch(G,!0,A===v,!1,D);const j=new Ye(R,G);j.castShadow=j.receiveShadow=!0,j.name="Ruins "+(D||"cloth"),a.register(j),e.add(j),A.length=0}}return{rng:o,jit:x,pi:n,fires:i,colours:{stone:l,grey:c,dark:f,iron:r,gold:u,bronze:d,wax:g},sets:{masonry:p,metal:m,cloth:v},put:h,block:T,shaft:k,bar:z,ring:b,base:w,obstacle:y,rubble:S,fence:P,coping:$,wall:E,arch:O,candle:L,grave:W,brazier:_,mount:N,chisel:Et,breakTop:ls}}function z1(e,t){const a=un(1024);a.translate(512,512);const s=(c,f=2)=>{a.lineWidth=f,a.beginPath(),a.arc(0,0,c,0,7),a.stroke()};a.strokeStyle="#342d29";for(const c of[108,124,338,424,477,491])s(c,7);a.strokeStyle="#bd9b62";for(const c of[108,124,338,424,477,491])s(c,2.8);for(let c=0;c<32;c++)a.rotate(Math.PI/16),a.beginPath(),a.moveTo(0,432),a.lineTo(-10,451),a.lineTo(0,469),a.lineTo(10,451),a.closePath(),a.stroke(),c%4===0&&(a.beginPath(),a.moveTo(0,413),a.lineTo(-65,208),a.lineTo(0,129),a.lineTo(65,208),a.closePath(),a.stroke(),a.beginPath(),a.moveTo(0,391),a.lineTo(0,175),a.stroke());const o=_t(762);a.globalCompositeOperation="destination-out";for(let c=0;c<4e3;c++)a.globalAlpha=o(),a.fillRect(o()*1024-512,o()*1024-512,o()*26,o()*19);const n=new _o(a.canvas);n.colorSpace=pa;const i=rn(t.map(([c,f,r,u=0])=>new Pt(r,r).rotateX(-Math.PI/2).translate(c,u+.009,f))),l=new Ye(i,new Gt({map:n,transparent:!0,opacity:.69,depthWrite:!1,roughness:.62}));l.receiveShadow=!0,l.renderOrder=-3,l.name="Sigils",e.add(l)}function Cn(e,t,a){const s=un(128),o=s.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(1,0,7,.91)"),o.addColorStop(.3,"rgba(1,0,7,.64)"),o.addColorStop(1,"rgba(1,0,7,0)"),s.fillStyle=o,s.fillRect(0,0,128,128);const n=new Si(new Pt(1,1).rotateX(-Math.PI/2),new ga({map:new _o(s.canvas),transparent:!0,depthWrite:!1}),t.length+a.length);n.frustumCulled=!1,n.renderOrder=-2,e.add(n);function i(l,c,f,r,u=r,d=0){n.setMatrixAt(l,new at().makeScale(r,1,u).setPosition(c,d+.013,f))}return t.forEach(({x:l,z:c,r:f,y:r},u)=>i(u,l,c,5*f,5*f,r)),()=>{a.forEach((l,c)=>i(t.length+c,l.x,l.z,l.hp?1.72:Math.max(0,1.5-1.9*l.progress),1.29,l.y)),n.instanceMatrix.clearUpdateRanges(),n.instanceMatrix.addUpdateRange(t.length*16,a.length*16),n.instanceMatrix.needsUpdate=!0}}const qt=Math.PI;function S1(e,t,a){const s=dn(t),{rng:o,wood:n,stone:i,metal:l,timber:c,darkWood:f,palePlank:r,rockCol:u,darkRock:d,iron:g,bronze:p,base:m,obs:v,put:M,pole:x,fires:h,contact:T,contacts:k,lash:z}=s,{tripodFire:b,torch:w}=xn(s),{awning:y,banner:S}=xr(s);function P(_,N,F,D){m(_,N,F);const A=.24,R=D*A;for(let G=0;G<D;G++){const j=-R*.5+(G+.5)*A,I=1.72+o()*.52+.14*Math.sin(G*.7),B=.068+o()*.024,X=(o()-.5)*.12,H=(o()-.5)*.14;x(j,-.06,0,j+X,I-.28,H,B,B*.9,G%3===0?f:c,6),x(j+X,I-.28,H,j+X*1.15,I+.06,H*1.15,B*.9,.006,r,5),G%4===1&&v(j,0,.42)}for(const G of[.58,1.32])x(-R*.52,G,.1,R*.52,G+(o()-.5)*.08,.1,.052,.048,f,6);for(const G of[-1,1]){const j=G*R*.52;x(j,-.08,.06,j,2.38,.06,.11,.092,f,7);for(const I of[.58,1.32])z(j,I,.06,.122,3);x(j+G*.23,0,-.46,j,1.31,.06,.058,.046,c)}}const{cart:$}=fn(s);function U(_,N,F,D=!0){m(_,N,F);for(const A of[-1,1]){const R=A*2.1;v(R,0,.68),M(new xt(1.28,.34,1.28,1,.04),d,R,.17,0,i,0,0,0,.25,0);for(let B=0;B<6;B++)M(new xt(.88,.42,.9,1,.04),B%2?d:u,R,.56+B*.42,0,i,0,(o()-.5)*.04,0,.22,0);M(new xt(1.18,.22,1.18,1,.03),u,R,3.04,0,i,0,0,0,.3,0),M(new ye(.03,.46,1.05,4),d,R,3.66,0,i,0,qt/4,0,.2,0);const G=1.02,j=10,I=(B,X)=>new _e(A*(1.62+X)*(Math.cos(B*G)-Math.cos(G))/(1-Math.cos(G)),3.14+(2.41+X)*Math.sin(B*G)/Math.sin(G));for(let B=0;B<j;B++){const X=(B+.017)/j,H=(B+.983)/j,K=new Yo([I(X,.06),I(H,.06),I(H,.62),I(X,.62)]),Z=new Zo(K,{depth:.84,bevelSegments:1,bevelSize:.012,bevelThickness:.01});M(Z,B%3?u:d,0,0,-.42,i,0,0,0,.32);const Y=I(B/j,.12),J=I((B+1)/j,.12);x(Y.x,Y.y,.423,J.x,J.y,.423,.033,.033,10056782,5,l,1)}for(const B of[.39,2.82])M(new xt(1.04,.134,1.073,1,.032),u,R,B,0,i),M(new Re(1.058,.034,1.081),10320205,R,B,0,l,0,0,0,.63,1);if(x(0,5.63,.25,.26*A,5.06,.25,.029,.029,p,5,l,1),x(.26*A,5.06,.25,0,4.68,.25,.029,.018,p,5,l,1),D){const B=R+A*.78;x(B-.55,2.94,.36,B+.55,2.94,.36,.03,.03,p,6,l,1),S(B)}}M(new Oe(.4).scale(.87,1.48,1.52),p,0,5.91,0,l,0,0,0,.63,1),M(new Oe(.14).scale(.86,1.58,1),8564922,0,5.06,.25,l,0,0,0,.67,2)}function C(_,N){m(_,N,0),v(0,0,.46),M(new ye(.42,.5,.22,8),d,0,.11,0,i,0,0,0,.25,0),M(new ye(.14,.22,.85,8),g,0,.64,0,l,0,0,0,.4,0),M(new ye(.46,.18,.4,8),g,0,1.24,0,l,0,0,0,.45,0),M(new Ie(.45,.04,5,12),p,0,1.44,0,l,qt/2,0,0,.6,1),M(new ye(.287,.34,.16,8),g,0,.286,0,l);for(const[F,D]of[[.355,.271],[.978,.199],[1.119,.24]])M(new Ie(D,.032,4,8),p,0,F,0,l,qt/2,0,0,.43,1);for(let F=0;F<8;F++){const D=F*qt/4,A=Math.sin(D),R=Math.cos(D);x(.19*A,1.04,.19*R,.456*A,1.44,.456*R,.049,.039,p,5,l,1),x(.456*A,1.44,.456*R,.498*A,F%2?1.61:1.76,.498*R,.046,.004,g,5,l)}h.push({x:_,y:1.46,z:N,size:1,power:1.1})}const E={fire:b,awning:y,palisade:P,torch:w,cart:$,arch:U,brazier:C};for(const[_,...N]of Hi)E[_](...N);f0(s),s.mount(e,a);const O=document.createElement("canvas");O.width=O.height=512;const L=O.getContext("2d");L.translate(256,256);const W=(_,N)=>{L.lineWidth=N,L.beginPath(),L.arc(0,0,_,0,7),L.stroke()};L.strokeStyle="#342d29";for(const _ of[64,178,224,240])W(_,5);L.strokeStyle="#bd9b62";for(const _ of[64,178,224,240])W(_,2);L.lineJoin="round";for(let _=0;_<32;_++){const N=_%8===0,F=_%4===0;L.beginPath(),L.moveTo(0,185),L.lineTo(0,F?214:195),L.lineWidth=F?4:2,L.stroke(),F&&(L.beginPath(),L.moveTo(0,N?36:67),L.lineTo(N?22:13,112),L.lineTo(0,N?179:143),L.lineTo(N?-22:-13,112),L.closePath(),L.lineWidth=N?4:2,L.stroke()),L.rotate(qt/16)}L.globalCompositeOperation="destination-out";for(let _=0;_<1800;_++)L.globalAlpha=o(),L.fillRect(o()*512-256,o()*512-256,o()*18,o()*14);const q=new _o(O);q.colorSpace=pa;const V=new Ye(new Pt(8.8,8.8),new Gt({map:q,transparent:!0,opacity:.73,depthWrite:!1,roughness:.7}));return V.position.set(Co[2].x,.011,Co[2].z),V.rotation.x=-qt/2,V.receiveShadow=!0,V.renderOrder=-3,e.add(V),{fires:h,contacts:k}}const k1=[[3.75,16.2],[-3,11.87],[1.3,-13.5],[-19.49,17.85],[16.21,19.6],[-17.67,-19.31],[15.02,-20.76],[-13.1,3.38],[12.39,-.91]];function C1({canvas:e,biomeId:t="vesper",pixelRatio:a,tier:s}={}){return Sn({canvas:e,groundMap:v0,biomeId:t,pixelRatio:a,tier:s})}function U2(e,{biomeId:t,chests:a=[],actorContacts:s=0}={}){const{scene:o,shared:n}=e;n.woodland||console.warn("buildForestCamp: create the world with CAMP_GROUND (createForestCampWorld)"),t&&e.setBiome(t);const i=new io;i.name="Forest Camp",o.add(i);const l=[],c=S1(i,l,n),f=c.fires,r=qi(),u=r.length,{tree:d}=g0(i,r,n);l.push(...r.slice(u));const g=[...l,...c.contacts],[p,m,v,M]=Vs;zn(i,f,n,{bounds:[p-8,m-8,v+8,M+8],floor:()=>0,mist:"woodland",spores:850,beams:[...Co.map($=>[$.x-2.4,$.z-1.2]),...k1]});const x=mn(i,n,a);l.push(...x.obstacles),e.cinema&&e.setTurf(Tr(e,{obstacles:l})),g.push(...x.contacts);const h=Array.from({length:s},()=>({x:0,y:0,z:0,hp:0,progress:1})),T=Cn(i,g,h),k=kn(i,f,6,e);let z=!0;function b($,U,C){C&&(k.update(U,$,{x:C.x,y:C.y??0,z:C.z},z),z=!1),x.update($,U)}function w(){z=!0}function y($){h.forEach((U,C)=>{const E=$[C];E?Object.assign(U,{x:E.x,y:E.y??0,z:E.z,hp:E.hp??1,progress:E.progress??0}):Object.assign(U,{hp:0,progress:1})}),h.length&&T()}const S=new Set([n.foliage.atlas,...Object.values(n.foliage.bark)]);function P(){x.dispose(),k.dispose(),i.traverse($=>{$.geometry?.dispose();for(const U of[$.material,$.customDepthMaterial].flat())if(U){for(const C of[U.map,U.normalMap,U.roughnessMap])C&&!S.has(C)&&C.dispose();U.dispose()}}),i.removeFromParent()}return{root:i,update:b,snapLights:w,syncChests:hn,getChestLidStates:pn,updateActorContacts:y,fireLights:f,activeFireLights:k.active,obstacles:l,tree:d,dispose:P}}const xa=Ko==="vesper_hollows"?Xi:Yi,Tt=e=>Math.max(0,Math.min(1,e)),fs=e=>(e=Tt(e),e*e*(3-2*e)),T1=(e,t)=>.34*Math.sin(.95*e+.72*t)+.22*Math.cos(1.65*t-.85*e)+.09*Math.sin(4.1*e+3.7*t),L1=(e,t)=>.5+.26*Math.sin(e*.27+t*.19)+.17*Math.sin(t*.43-e*.23+1.4)+.07*Math.sin(e*1.1+t*.85),{openEdge:Rr,stoneEdge:Tn,overgrown:D1,trails:A1,GROUND_SIZE:us}=xa;function la(e,t,a=Rr(e,t)){const s=T1(e,t),o=L1(e,t),n=Tn(e,t)+s*1.1+.8*(o-.5),i=a+s*.95,l=D1(e,t)?.55+.3*o:0,c=Tt((-n+.3)*.9)*Tt(.74+.34*o),r=Tt((-i+1.1)*.42)*(1-c)*Tt(1-l+s*.2),u=Math.max(0,1-c-r),d=u*Tt(.2+.46*Math.cos(t*.85+e*.52)+s*.55+.22*Math.sin(e*1.9-t));return[Math.max(0,u-d),r,c,d]}const Ir=(e,t)=>Tt((Tn(e,t)+1.6)/1.5);function _1(e,t,a){const s=a/t,o=l=>(l+.5-t/2)*s,n=l=>Math.floor(l/s+t/2),i=1.5;for(const[l,c,f,r]of A1){const u=f-l,d=r-c,g=u*u+d*d||1;for(let p=n(Math.min(c,r)-i);p<=n(Math.max(c,r)+i);p++)for(let m=n(Math.min(l,f)-i);m<=n(Math.max(l,f)+i);m++){if(m<0||p<0||m>=t||p>=t)continue;const v=o(m),M=o(p),x=Tt(((v-l)*u+(M-c)*d)/g),h=Math.hypot(v-l-x*u,M-c-x*d);if(h>=i)continue;const T=4*(m+p*t),k=.35*fs(Tn(v,M)/1.2);e[T+1]=Math.max(e[T+1],Math.round(255*k*fs((i-.2-h)/1.1))),e[T+2]=Math.max(e[T+2],Math.round(255*k*(1-h/i)))}}}function P1(e,t){const a=new Uint8Array(e*e*4),s=new Uint8Array(a.length),o=n=>((n+.5)/e-.5)*t;for(let n=0;n<e;n++)for(let i=0;i<e;i++){const l=o(i),c=o(n),f=Rr(l,c),r=4*(i+n*e),u=la(l,c,f);for(let d=0;d<4;d++)a[r+d]=Math.round(255*u[d]);s[r]=Math.round(255*Ir(l,c)),s[r+3]=Math.round(255*Mn(l,c,f))}return _1(s,e,t),{colour:a,masks:s}}const F1={field:la,rim:Ir,woodland:{raster:P1},cx:0,cz:0,size:us,setts:1,n:us>200?1280:1024},{bounds:$1,decor:R1,clearance:I1,outside:ds,rim:No}=xa,ho=Q;function E1(e,t,a){const s=yn(la,t,()=>0,51713),{rand:o,range:n,plant:i,pine:l,slab:c,grass:f,fern:r,blooms:u,mushrooms:d}=s,[g,p,m,v]=$1,M=[];for(const k of R1)if(k.kind==="tree")i(k.x,k.z,n(6.4,9.6),o()<.2?"birch":o()<.12?"dead":"pine"),M.push([k.x,k.z]);else if(k.kind==="boulder"){const z=new ho(k.x,0,k.z),b=Math.min(.9,Math.max(.3,k.r*1.05));c(z,k.r,b);for(let w=0;w<3;w++)c(z.clone().add(new ho(Math.cos(w*2.4),0,Math.sin(w*2.4)).multiplyScalar(k.r)),k.r*n(.2,.42),b*n(.2,.5))}for(let k=g-12;k<=m+12;k+=2.7)for(let z=p-12;z<=v+12;z+=2.7){const b=k+n(-.95,.95),w=z+n(-.95,.95),y=ds(b,w);y<2.2||y>14||o()>.8||M.some(([S,P])=>Math.hypot(S-b,P-w)<2.6)||(M.push([b,w]),i(b,w,n(6.2,11)+Math.min(y,8)*.22,o()<.16?"birch":o()<.1?"dead":"pine"))}const x=(k,z)=>{const[b,w]=No.point(k,z);return new ho(b,0,w)};for(const[k,z,b,w,y]of[[15.5,2.3,[2,2.8],[1.9,5],[5.5,10.5]],[20.5,3.1,[3.4,5.6],[4.2,7.2],[6.5,11.5]]]){const S=No.length(k);for(let P=0;P<S;P+=z){const $=x(P+n(0,z*.4),k+n(-.8,.8)),U=n(w[0],w[1]);c($,n(b[0],b[1]),U,!0),l($.clone().setY(U*.77),n(y[0],y[1]),1)}}const h=Math.round(380*No.length(32)/681);for(let k=0;k<h;k++){const z=n(25,40);l(x(o()*No.length(z),z),n(9.5,22),2)}const T=Math.round(9e3*(m-g+16)*(v-p+16)/18496);for(let k=0;k<T;k++){const z=n(g-8,m+8),b=n(p-8,v+8),[w,y,S,P]=la(z,b);if(o()>w+P*.8+y*.08+S*.02||ds(z,b)<.6&&I1(z,b)<.25)continue;const $=new ho(z,0,b),U=n(.16,.46);for(let C=0;C<4;C++){const E=C*2.4,O=o()*.42;f($.clone().add(new ho(Math.cos(E)*O,0,Math.sin(E)*O)),U*n(.65,1.25))}o()<.1?r($,n(.32,.7)):o()<.12?u($):o()<.04&&d($)}return s.mount(e,a),{tree:{x:M[0]?.[0]??0,z:M[0]?.[1]??0,h:8.5}}}const{bounds:B1,walls:V1,arches:U1,sigils:j1,decor:Er,modules:N1,rim:ms}=xa,G1={wall:1,low:0,curtain:2};function O1(e,t,a){const s=M1(e,t,a,60213),{rng:o,colours:{stone:n,grey:i,dark:l},sets:c}=s;for(const[u,d,g,p,m,v]of V1){const M=Math.hypot(g-u,p-d),x=Math.max(1,Math.round(M));s.wall((u+g)/2,(d+p)/2,Math.atan2(-(p-d),g-u),x,m+(G1[v]??0))}for(const[u,d,g]of U1)s.arch(u,d,g,0,1,!1);let f=0;for(const u of Er)if(u.kind==="pillar"){s.base(u.x,u.z,u.yaw),s.obstacle(0,.5),s.block(0,.08,0,1.12,.16,1.12,l),s.block(0,.23,0,.94,.14,.94,i);const d=o()<.34,g=d?2+Math.floor(o()*3):7;for(let p=0;p<g;p++)s.shaft(s.jit(.015),.5+.42*p,s.jit(.015),.33,.35,.41,p%3?n:i,10,c.masonry);if(!d)s.block(0,3.42,0,.84,.18,.84,i),s.block(0,3.58,0,1.02,.16,1.02,n);else for(let p=0;p<3;p++)s.rubble(s.jit(1.3),s.jit(1.3),.12+o()*.16);s.base(0,0)}else if(u.kind==="brazier")s.brazier(u.x,u.z);else if(u.kind==="grave")s.grave(u.x,u.z,f%4,f++,0,f%3===0);else if(u.kind==="rubble")for(let d=0;d<6;d++)s.rubble(u.x+s.jit(1.4),u.z+s.jit(1.4),.1+o()*.22);const r=ms.length(0);for(let u=0,d=Math.round(r/4);u<d;u++){const[g,p]=ms.point(o()*r,0),m=1.4+o()*1.4,v=Math.hypot(g,p)||1;s.rubble(g*(1-m/v),p*(1-m/v),.08+o()*.18)}return s.mount(),z1(e,j1.map(([u,d,g])=>[u,d,g,0])),s.fires}function W1(e,t,a){const s=dn(t),{cart:o}=fn(s),{tripodFire:n,torch:i}=xn(s),{awning:l}=xr(s);let c=0;for(const f of Er)f.kind==="cart"?o(f.x,f.z,f.yaw):f.kind==="torch"?i(f.x,f.z,f.yaw,.74):f.kind==="hearth"?n(f.x,f.z,.3,1.15):f.kind==="awning"&&l(f.x,f.z,f.yaw,f.w,f.d,c++%2===0);return s.mount(e,a),{fires:s.fires,contacts:s.contacts}}function q1({canvas:e,biomeId:t="vesper",pixelRatio:a,tier:s}={}){return Sn({canvas:e,groundMap:F1,biomeId:t,pixelRatio:a,tier:s})}function j2(e,{biomeId:t,chests:a=[],actorContacts:s=0}={}){const{scene:o,shared:n}=e;t&&e.setBiome(t);const i=new io;i.name=xa.id==="vesper_hollows"?"Vesper Hollows":"Vesper Ruins",o.add(i);const l=[],c=W1(i,l,n),f=[...c.fires,...O1(i,l,n)],{tree:r}=E1(i,l,n),u=[...l,...c.contacts],[d,g,p,m]=B1;zn(i,f,n,{bounds:[d-10,g-10,p+10,m+10],floor:()=>0,mist:"woodland",spores:1100,beams:N1.filter(y=>y.kind!=="spawn"&&y.kind!=="cache").map(y=>[y.cx-2.4,y.cz-1.2])});const v=mn(i,n,a);l.push(...v.obstacles),e.cinema&&e.setTurf(Tr(e,{obstacles:l})),u.push(...v.contacts);const M=Array.from({length:s},()=>({x:0,y:0,z:0,hp:0,progress:1})),x=Cn(i,u,M),h=kn(i,f,6,e);let T=!0;function k(y,S,P){P&&(h.update(S,y,{x:P.x,y:P.y??0,z:P.z},T),T=!1),v.update(y,S)}function z(y){M.forEach((S,P)=>{const $=y[P];$?Object.assign(S,{x:$.x,y:$.y??0,z:$.z,hp:$.hp??1,progress:$.progress??0}):Object.assign(S,{hp:0,progress:1})}),M.length&&x()}const b=new Set([n.foliage.atlas,...Object.values(n.foliage.bark)]);function w(){v.dispose(),h.dispose(),i.traverse(y=>{y.geometry?.dispose();for(const S of[y.material,y.customDepthMaterial].flat())if(S){for(const P of[S.map,S.normalMap,S.roughnessMap])P&&!b.has(P)&&P.dispose();S.dispose()}}),i.removeFromParent()}return{root:i,update:k,snapLights:()=>T=!0,syncChests:hn,getChestLidStates:pn,updateActorContacts:z,fireLights:f,activeFireLights:h.active,obstacles:l,tree:r,dispose:w}}function H1(e,t=.3){const a=e.length/3,s=new Float32Array(e.length),o=new Float32Array(a),n=new Float32Array(a);for(let r=0;r<e.length;r+=9){const u=e[r+3]-e[r],d=e[r+4]-e[r+1],g=e[r+5]-e[r+2],p=e[r+6]-e[r],m=e[r+7]-e[r+1],v=e[r+8]-e[r+2],M=d*v-g*m,x=g*p-u*v,h=u*m-d*p,T=Math.sqrt(M*M+x*x+h*h)||1,k=r/3;o[k]=M,o[k+1]=x,o[k+2]=h,n[k]=M/T,n[k+1]=x/T,n[k+2]=h/T}let i=1024;for(;i<a*1.5;)i*=2;const l=new Int32Array(i).fill(-1),c=new Int32Array(a),f=new Int32Array(a);for(let r=0,u=0;r<a;r++,u+=3){let d=Math.imul(Math.round(e[u]*400),73856093)^Math.imul(Math.round(e[u+1]*400),19349663)^Math.imul(Math.round(e[u+2]*400),83492791);d=Math.imul(d^d>>>15,739982445),d=(d^d>>>13)&i-1,f[r]=d,c[r]=l[d],l[d]=r}for(let r=0,u=0;r<a;r++,u+=3){const d=r-r%3,g=e[u],p=e[u+1],m=e[u+2],v=n[d],M=n[d+1],x=n[d+2];let h=0,T=0,k=0;for(let b=l[f[r]];b>=0;b=c[b]){const w=b*3,y=b-b%3;Math.abs(e[w]-g)+Math.abs(e[w+1]-p)+Math.abs(e[w+2]-m)>.006||n[y]*v+n[y+1]*M+n[y+2]*x<t||(h+=o[y],T+=o[y+1],k+=o[y+2])}const z=Math.sqrt(h*h+T*T+k*k);s[u]=z>0?h/z:v,s[u+1]=z>0?T/z:M,s[u+2]=z>0?k/z:x}return s}const ps=(e,t,a,s,o)=>t.map((n,i)=>n+.5*o*(a[i]-e[i]+o*(2*e[i]-5*n+4*a[i]-s[i]+o*(3*(n-a[i])+s[i]-e[i]))));function X1(e,t,a=!0){const s=e[0].length,o=a?2*s:s,n=[],l=[e[0].map(([r,u,d])=>[t[0]+(r-t[0])*1.3,Math.min(u,0)-.05,t[1]+(d-t[1])*1.3]),...e],c=[];for(let r=0;r<l.length-1;r++)for(const u of[0,.5])c.push(l[r].map((d,g)=>u?ps(l[Math.max(0,r-1)][g],d,l[r+1][g],l[Math.min(l.length-1,r+2)][g],u):d));c.push(l.at(-1));const f=a?c.map(r=>r.flatMap((u,d)=>[u,ps(r[(d+s-1)%s],u,r[(d+1)%s],r[(d+2)%s],.5)])):c;for(let r=1;r<f.length;r++){const u=f[r-1],d=f[r];for(let g=0;g<o;g++){const p=(g+1)%o;n.push(...u[g],...d[g],...u[p]),r<f.length-1&&n.push(...d[g],...d[p],...u[p])}}return n}function Ka(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}function Y1(e,t,a){const s=Ka(713),o=Ka(61),n=[],i=[],l=[],c=[],f=new Map,r=new at,u=new at,d=new at,g=new Q,p=new et;let m=1;function v(y,S,P=0,$=1){m=$,r.makeRotationY(P).scale(new Q($,$,$)).setPosition(y,0,S)}function M(y,S,P,$){const U=new Q(y,0,S).applyMatrix4(r);n.push({x:U.x,z:U.z,r:P*m,kind:$})}function x(y,S,P,$){const U=new Q(y,S,P).applyMatrix4(r);i.push({x:U.x,y:U.y,z:U.z,size:.71*m,power:$,clear:.66*m})}function h(y,S,P,$){const U=new Q(y,S,P).applyMatrix4(r);l.push({x:U.x,y:U.y-.4,z:U.z,size:.5*m,power:$})}function T(y){const S=new Q().applyMatrix4(r);c.push({x:S.x,z:S.z,h:y*m})}function k(y,S,P,$,U,C="stone",E=0,O=0,L=0){u.makeRotationFromEuler(new Li(E,O,L,"YXZ")).setPosition(P,$,U),d.multiplyMatrices(r,u);const W=a.merge?.[C]??C;f.has(W)||f.set(W,{points:[],colors:[],aux:[]});const{points:q,colors:V,aux:_}=f.get(W),N=y.attributes.position;p.set(S);let F=1;for(let D=0,A=y.index?.count??N.count;D<A;D++){if(D%3===0){const G=.88+.22*o();F=W==="powder"?1:G}g.fromBufferAttribute(N,y.index?y.index.getX(D):D).applyMatrix4(d),q.push(g.x,g.y,g.z);const R=F*(.72+.28*Math.min(1,Math.max(0,g.y*1.7)));V.push(p.r*R,p.g*R,p.b*R),_.push(.22+.25*o(),C==="metal"?1:0,0)}y.dispose()}function z(y,S,P,$,U,C,E,O,L=0,W=0){const q=W?new xt($,U,C,1,W):new Re($,U,C);k(q,E,y,S,P,O,0,0,L)}function b(y,S,P,$,U,C="timber",E=7){const O=new Q(...y),L=new Q(...S),W=L.clone().sub(O),q=new ye($,P,W.length(),E);q.applyQuaternion(new Ti().setFromUnitVectors(new Q(0,1,0),W.normalize())),O.lerp(L,.5),k(q,U,O.x,O.y,O.z,C)}function w(){for(const[y,{points:S,colors:P,aux:$}]of f){const U=new Ao;U.setAttribute("position",new Ne(S,3)),U.setAttribute("color",new Ne(P,3)),U.setAttribute("aux",new Ne($,3)),y==="powder"?U.setAttribute("normal",new bt(H1(S),3)):U.computeVertexNormals();const C=y==="glass"||y==="signal",E=new Gt({vertexColors:!0,roughness:y==="ice"?.31:.86});if(C&&(E.emissive.set(y==="signal"?3342291:a.blue?4639487:16742177),E.emissiveIntensity=3.8),y==="timber"||y==="cloth"){const W=[];for(let q=0;q<S.length;q+=3)W.push(S[q]+S[q+2]*.4,S[q+1]+S[q+2]*.57);U.setAttribute("uv",new Ne(W,2)),E.normalMap=y==="timber"?dc():mc()}const O=y==="cloth"?"canvas":["metal","stone","timber","powder","ice"].includes(y)?y:"";e.patch(E,!0,!1,!1,O);const L=new Ye(U,E);L.name="Buried Hour / "+y,L.castShadow=L.receiveShadow=!C,t.add(L),e.register(L)}f.clear()}return{at:v,put:k,box:z,strut:b,solid:M,fire:x,fires:i,lamp:h,lamps:l,fir:T,firs:c,circles:n,rng:s,mount:w,options:a,size:()=>m}}const eo={z:-23.5,spans:[0,12.5]};function Z1(e,t){const a=Math.abs(t-eo.z)/4.52;return a>=1||!eo.spans.some(s=>Math.abs(e-s)<1.85)?0:.43*(1-a*a)}const Go=3753046,hs=13933136,K1=7830928,vs=7883577;function J1(e,t){const{snow:a,ice:s}=t,{box:o,put:n,strut:i,solid:l,at:c,rng:f,lamp:r}=e,u=p=>Z1(0,eo.z+p)*(e.options.deckScale??1);function d(){for(let p=-13;p<=13;p++){const m=p*.33,v=u(m);o(0,v-.094,m,3.74+f()*.14,.19,.324,p%3?vs:9789253,"timber",0,.015);for(const M of[-1,1]){const x=.49+f()*.65+(M===1?t.lee*.25:0);o(M*(1.86-x*.5),v+.023,m,x,.09,.337,a,"powder",M*.044,.026),p%2===0&&o(M*1.29,v+.018,m,.074,.032,.077,Go,"metal")}p%6===0&&o(0,v+.019,m,2.83,.036,.078,hs,"metal")}for(const p of[-1,1]){const m=1.83*p;for(let v=-10;v<=10;v++)l(m,v*.4,.21,"bridge");for(const v of[-4.08,-2.04,0,2.04,4.08]){const M=Math.abs(v)>4,x=u(v)+(M?1.88:1.14);o(m,x/2-.05,v,.33,x+.1,.33,vs,"timber",0,.022);for(const h of[.1,.36])o(m,x-h,v,.408,.09,.408,hs,"metal",0,.015);if(M){o(m,.31,v,.58,.62,.58,K1,"stone",0,.057),o(m,x+.21,v,.32,.46,.32,Go,"glass"),p*v>0&&r(m,x+.21,v,.5);for(const h of[-.18,.18])for(const T of[-.18,.18])o(m+h,x+.21,v+T,.055,.5,.055,Go,"metal");i([m,x+.42,v],[m,x+.79,v],.409,.053,Go,"metal",4),i([m,x+.51,v],[m,x+.84,v],.37,.026,a,"powder",4)}else o(m,x+.045,v,.44,.13,.44,a,"powder",0,.056);if(!(v>4)){o(m,(u(v)+u(v+2.04))/2+.68,v+1.02,.14,.26,2.04,6898997,"timber",0,.012);for(const h of[1.05]){const T=k=>[m,u(v+2.04*k)+h-.65*k*(1-k),v+2.04*k];for(let k=0;k<6;k++){const z=T(k/6),b=T((k+1)/6);i(z,b,.064,.064,6898997),h>1&&(i([z[0],z[1]+.043,z[2]],[b[0],b[1]+.043,b[2]],.055,.055,a,"powder"),i([m,z[1]-.13-f()*.31,z[2]],z,.005,.048,s,"ice",5))}}}}}}function g(){for(let p=-23;p<=23;p++)if(!eo.spans.some(m=>Math.abs(m-p)<2.56)){for(const m of[-1,1]){const v=eo.z+m*(3.39+f()*.34);if(c(p,v),n(new Ee(1).scale(.96,.18+f()*.34,.82),5011614,0,-.05,0,"ice"),t.drift(0,m*.2,.97,.85,.33+f()*.29),p%3===0)for(let M=0;M<4;M++){const x=f()-.5;i([x,0,-m*.36],[x+.21,.45+f()*.94,-m*.74],.24,.014,M%2?7588328:4431557,"ice",5)}}for(let m=0;m<3;m++){c(p,eo.z+f()*5-2.5);const v=.17+f()*.61;n(new Ee(v).scale(1.42,.146,.78),m%2?6989758:3897756,0,.012,0,"ice")}}}return{bridge:d,channelIce:g}}const me=14347260,Lo=9686254,gs=Math.PI*2;function Q1({put:e,strut:t,solid:a,rng:s,options:o,fir:n,size:i=()=>1}){const l=o.uniform?0:1;function c(d,g,p,m,v){const M=o.drift??"curl",[x,h,T]={curl:[1,1,.46],ripple:[.4,1.28,.22],bank:[1.6,.79,.66]}[M],k=v*x;if(k>.92){const S=Math.min(.89,.85*Math.sqrt(1-.76/k)),P=d+p*h*l*T*(S-.48),$=p*h*S,U=m*S;if($>1.3*U)for(const C of[-1,0,1]){const E=C?.85*U:U;a(P+C*($-E),g,E,"drift")}else if(U>1.3*$)for(const C of[-1,0,1]){const E=C?.85*$:$;a(P,g+C*(U-E),E,"drift")}else a(P,g,.5*($+U),"drift")}const z=k>.92?v*x:Math.min(v*x,.6),b=[];for(const[S,P]of[[1,.05],[.8,.24],[.52,.64],[.23,.91],[0,1]]){const $=[];for(let U=0;U<13;U++){const C=gs*U/13,E=S*(.89+s()*.2);$.push([p*h*(E*Math.cos(C)+l*T*(S-.48)),z*(P+E*.13*Math.sin(C*3))-.027,E*m*Math.sin(C)])}b.push($)}const w=new Ao,y=i()*Math.max(p*h,m)>2;w.setAttribute("position",new Ne(X1(b,[p*h*l*T*.52,0],y),3)),e(w,me,d,0,g,"powder")}function f(d,g,p,m,v,M=1){for(let x=0;x<m;x++){const h=d+x*v,T=M*(.17+.6*s());t([h+.045,g-T,p],[h,g,p],.005,.105*T,Lo,"ice",5)}}function r(d){const g=.19*d,p=d*.235,m=.92/(d*.65+.2);if(a(g*.25*m,0,.044*d-.025*d*m,"pine"),o.firs){n(d),c(.35,0,p,p*.84,.45);return}t([0,-.2,0],[g*.25,d*.65,0],.044*d,.019*d,5389622),t([g*.25,d*.65,0],[g,d,0],.021*d,.006*d,6309686);for(let v=0;v<6;v++){const M=v/6,x=p*(1-M*.83),h=g*M**2,T=d*(.35+.119*v);for(let k=0;k<8;k++){const z=k*gs/8+v*1.61+s()*.18,b=Math.cos(z),w=Math.sin(z),y=x*(.78+.35*s()),S=d*(.104+.045*s())*(1-.66*M),P=[h+y*b+.1*x,T-S,y*w];t([h,T,0],P,.31*x,.018,k%3?2177346:3558481,"needles",5);for(const U of[-1,1]){const C=[P[0]-y*(.14*b+U*.18*w),P[1]+S*.08,P[2]-y*(.14*w-U*.18*b)];t([h+y*.25*b,T-.24*S,y*.25*w],C,.18*x,.003,2376011,"needles",5)}const $=x*(.18+l*b*.07);t([h+.035,T+.17*x,0],[P[0],P[1]+$*.42,P[2]],$+x*.1,.025,k%3?13098218:11389154,"powder",5)}}t([g*.76,d*.91,0],[g+.12,d*1.04,0],.24,.012,me,"powder"),c(.35,0,p,p*.84,.45)}function u(d,g){for(let p=-2;p<=2;p++){const m=d*(.69+s()*.36),v=p*1.36;if(a(v,0,.96,"cliff"),t([v,-.7,0],[v+.34,m,-.3],1.17,.87,p%2?4675700:3752789,"stone",6),c(v,-.18,1.42,1.17,.63),e(new Ee(1).scale(1.13,.56,1.04),me,v+.3,m,-.3,"powder"),g){for(let M=0;M<5;M++){const x=v+M*.27-.54;t([x,0,1.25],[x-.14,m*(.66+.32*s()),.71],.42,.18,[5611718,7056077,11723765][M%3],"ice",5)}f(v-.5,m*.77,1.22,8,.16,3)}}if(g)for(let p=-2.5;p<=2.5;p++)a(p*1.14,.62,.88,"falls")}return{drift:c,icicles:f,pine:r,cliff:u,lee:l,snow:me,ice:Lo}}function ef(e,t,a,s,o){const n=new ha().copy(new Pt(1,1)),i=Ka(383),l=Float32Array.from({length:Math.max(a,9800)*4},()=>i());n.setAttribute("seed",new sa(l,4)),n.instanceCount=a;const c=new Nt({uniforms:{clock:t,hero:o,wind:{value:s},offset:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
uniform float clock,wind,offset;
uniform vec3 hero;
attribute vec4 seed;
varying vec2 tex;
varying float alpha;
void main(){
float speed=.76+seed.w*.45;
float t=clock*speed;
float fall=1.8+seed.w;
vec3 p=mod(seed.xyz*vec3(44.,11.,40.)+t*vec3(wind,-fall,1.)+vec3(offset*speed,0.,0.),vec3(44.,11.,40.))-vec3(22.,0.,22.);
p.xz=hero.xz+mod(p.xz-hero.xz+vec2(22.,20.),vec2(44.,40.))-vec2(22.,20.);
p.y+=sin(t*2.+seed.x*20.)*.12;
vec4 mv=modelViewMatrix*vec4(p,1.);
vec2 dir=normalize(vec2(wind,-fall*.67-.74));
mv.xy+=(dir*position.x*(.04+wind*.03)+vec2(-dir.y,dir.x)*position.y*.034)*(.42+seed.w*.9);
gl_Position=projectionMatrix*mv;
tex=uv*2.-1.;
alpha=(.32+seed.w*.56)*smoothstep(6.,16.,-mv.z)*smoothstep(0.,.5,p.y);
}`,fragmentShader:`
varying float alpha;
varying vec2 tex;
void main(){gl_FragColor=vec4(.8,1.,1.3,alpha*max(0.,1.-dot(tex,tex)));}`}),f=new Ye(n,c);return f.frustumCulled=!1,f.renderOrder=9,e.add(f),(r,u)=>{c.uniforms.offset.value+=t.value*(c.uniforms.wind.value-u),c.uniforms.wind.value=u,n.instanceCount=Math.min(l.length/4,r)}}const Ze=14918742,Oo=10315064,Ht=3487814,tf=6503728,Bt=9723973,_a=8554903,pt=7929820,Ja=Math.PI*2;function of(e,t){const{box:a,strut:s,put:o,solid:n}=e;function i(r,u,d,g,p,m,v="metal",M=0,x=0){o(new Ie(g,p,6,40),m,r,u,d,v,M,x)}function l(r,u,d){for(const g of[-1,1]){a(0,r+g*d*.9,u,d*1.56,d*.12,d*.23,Ze,"metal"),s([0,r,u],[0,r+g*.81*d,u],.025,.56*d,pt,"signal",4);for(const p of[-1,1])s([0,r,u+.04],[p*.69*d,r+g*.87*d,u+.04],.052,.052,Oo,"metal")}}function c(){for(const r of[-1,1]){const u=r*2.43;for(const d of[-1.2,1.2]){n(u,d,.58,"lift pier"),a(u,.52,d,1.04,1.09,1.04,_a,"stone",0,.066),a(u,3.31,d,.51,5.68,.56,tf,"timber",0,.035);for(const g of[1.16,1.49,4.04,5.39,5.87])a(u,g,d,.61,.149,.66,Ze,"metal",0,.019);s([u,4.53,d],[r*1.34,5.78,d],.132,.16,Bt)}for(const d of[-1,1])s([u,1.33,1.2*d],[u,5.37,-1.2*d],.133,.14,Bt);a(u,6.17,0,.78,.24,3.41,me,"powder",0,.062);for(const d of[-.44,0,.44])n(u,d,.22,"lift brace");a(u,.72,0,.16,.3,1.4,Bt,"timber",0,.02),s([r*1.42,3.3,0],[r*1.42,6.27,0],.047,.047,Ht,"metal"),i(r*1.42,6.27,0,.5,.102,Oo,"metal",0,Math.PI/2),s([r*1.42,6.77,0],[r*1.42,12,-16],.047,.047,Ht,"metal"),a(r*1.42,.92,0,.11,1.47,2.65,Bt,"timber");for(const d of[-1.27,1.27]){a(r*1.41,1.78,d,.142,3.6,.158,Ht,"metal");for(const g of[.31,1.53,3.09])a(r*1.41,g,d,.19,.153,.21,Ze,"metal")}for(const d of[.28,1.52])a(r*1.42,d,0,.16,.14,2.83,Ze,"metal");a(r*1.42,1.66,0,.21,.118,2.69,me,"powder");for(let d=0;d<7;d++)n(r*1.41,-1.14+.38*d,.2,"lift cage");t.drift(u,1.36,1.29,1.04,.78)}for(const r of[-1.2,1.2])a(0,5.85,r,5.88,.52,.52,Bt,"timber"),a(0,6.21,r,6.03,.25,.72,me,"powder",0,.109);t.icicles(-2.87,6.21,1.48,30,.19,1.55);for(let r=-5;r<=5;r++)a(r*.254,.026,0,.24,.066,2.76,Bt,"timber"),a(r*.254,1.72,-1.31,.087,3.24,.119,Ht,"metal");for(let r=-3;r<=3;r++)n(r*.44,-1.32,.24,"cage back");a(0,3.42,0,3.43,.31,3.06,Ht,"metal",0,.042),a(0,3.64,0,3.49,.168,3.11,me,"powder",0,.08),a(0,3.44,1.55,2.94,.079,.06,pt,"signal");for(let r=0;r<16;r++){const u=Ja*r/16,d=Math.cos(u),g=Math.sin(u);s([d*.27,5.37+g*.27,1.88],[d*1.27,5.37+g*1.27,1.88],.078,.062,Oo,"metal"),a(d*1.37,5.37+g*1.37,1.88,.21,.18,.29,Ze,"metal",u)}for(const r of[.42,1.17,1.31])i(0,5.37,1.91,r,.085,Ze);i(0,5.37,2.01,.94,.038,pt,"signal"),o(new ye(.76,.76,.126,24),Ht,0,5.37,2,"metal",Math.PI/2),l(5.37,2.13,.642);for(const r of[1.43,1.79,2.15]){a(0,.042,r,2.86,.071,.312,Bt,"timber");for(const u of[-1,1])a(u*1.27,.089,r,.17,.038,.274,pt,"signal")}}function f(){for(let r=0;r<24;r++){const u=Ja*r/24,d=Math.sin(u),g=Math.cos(u);o(new Re(.66,.144,.55),r%2?_a:5529464,d*2.68,.024,g*2.68,"stone",0,u),o(new Re(.07,.035,r%3?.24:.47),r%3?Ze:pt,d*2.64,.112,g*2.64,r%3?"metal":"signal",0,u)}for(const r of[1.72,2.27,3.04])i(0,.06,0,r,.031,r===2.27?pt:Ze,r===2.27?"signal":"metal",Math.PI/2);for(const r of[-1,1]){for(const u of[-1,1]){const d=r*2.17,g=u*1.55,p=u<0?4.21:1.91;n(d,g,.57,"dial spire"),a(d,.24,g,1.04,.51,1.04,_a,"stone",0,.061),s([d,.44,g],[d,p,g],.635,.337,4610169,"stone",5);for(const m of[.61,p-.18])a(d,m,g,.924,.141,.925,Ze,"metal",0,.035);a(d,(p+.35)*.5,g+.48,.079,p-.87,.09,pt,"signal"),s([d,p-.08,g],[d+r*.22,p+1.31,g],.52,.01,Lo,"ice",5),t.drift(d,g,1.04,.81,.53)}for(let u=0;u<6;u++){const d=r*(.28+u*.51);o(new Oe(.23).scale(.79,1.88,.77),u%2?pt:Ze,Math.sin(d)*1.89,3.49+Math.cos(d)*1.89,0,u%2?"signal":"metal",0,0,-d)}}i(0,3.49,0,1.89,.076,Oo),i(0,3.49,0,1.54,.044,pt,"signal"),i(0,3.49,0,1.72,.061,Ze,"metal",.93,.54),i(0,3.49,0,1.72,.061,Ze,"metal",-.93,-.54),l(3.49,.22,1.06)}return{lift:c,frostDial:f}}function af(e,t,a){const s=[],o=[];for(const[l,c]of t)for(let f=0;f<54;f++){const r=Ja*f/54,u=.5+f%9*.16;s.push(l+u*Math.cos(r),f*.447%4.8,c+u*Math.sin(r)),o.push(.21,1,.81)}const n=new Ao;n.setAttribute("position",new Ne(s,3)),n.setAttribute("color",new Ne(o,3));const i=new Nt({uniforms:{clock:a},transparent:!0,depthWrite:!1,vertexColors:!0,blending:an,vertexShader:`
uniform float clock;
varying vec3 tint;
void main(){
vec3 p=position;
p.y=mod(p.y+clock*.54,4.8);
p.x+=.18*sin(1.73*p.y+position.x);
tint=color*sin(p.y*.6545);
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
gl_PointSize=clamp(95./gl_Position.w,1.,10.);
}`,fragmentShader:`
varying vec3 tint;
void main(){
float d=length(gl_PointCoord-.5)*2.;
gl_FragColor=vec4(tint*(1.-smoothstep(0.,1.,d)),.84);
}`});e.add(new Di(n,i))}const Be=12616514,Mt=16762218,rt=3619143,zt=7620152,ht=5781034,St=6908025,Xt=9606049,nf=9969979,Wo=2*Math.PI;function sf({box:e,put:t,solid:a,strut:s,rng:o,fire:n,lamp:i,options:l,size:c},{drift:f,lee:r,icicles:u}){function d(b,w,y,S,P){const $=Math.sin(P),U=Math.cos(P);function C(E,O,L,W,q,V=0,_="metal"){t(E.scale(S,S,S),O,b+S*L,w+S*(W*U+q*$),y+S*(q*U-W*$),_,-P,0,V)}C(new ye(1,1,.32,24).rotateX(Math.PI/2),rt,0,0,0),C(new ye(.89,.89,.047,24).rotateX(Math.PI/2),1974835,0,0,.17,0,"dial");for(const[E,O]of[[1,.077],[.875,.018],[.55,.019],[.48,.012],[.18,.018]])C(new Ie(E,O,6,36),E===1?Be:Mt,0,0,.21);for(let E=0;E<24;E++){const O=Wo*E/24,L=Math.cos(O),W=Math.sin(O);C(new Re(.115,.16,.17),Be,L*1.05,W*1.05,0,O),E%2?C(new Oe(.04),Mt,L*.78,W*.78,.23):(C(new Re(.2,.048,.024),Mt,L*.715,W*.715,.23,O),C(new Oe(.076).scale(1.48,.75,.5),Mt,L*.59,W*.59,.23,O),C(new Re(.275,.024,.016),Be,L*.325,W*.325,.21,O))}for(const[E,O]of[[145,.59],[30,.82]]){const L=E*Math.PI/180;C(new Re(O,.067,.05),16765063,O*.5*Math.cos(L),O*.5*Math.sin(L),.285,L,"dial"),C(new Oe(.089).scale(1.46,.79,.55),Mt,O*Math.cos(L),O*Math.sin(L),.285,L)}C(new Oe(.12),Mt,0,0,.33)}function g(){for(const w of[-1.1,0,1.1])for(const y of[-1.4,0,1.4])a(y,w,.87,"cottage");e(0,.99,0,4.34,2.08,3.7,Xt,"stone",0,.06);for(let w=0;w<11;w++)e(0,2+w*.2,0,4.37-w*.39,.19,3.65,w%2?zt:ht,"timber");for(let w=-2;w<=2;w++)e(w,.91,1.875,.14,2.25,.14,ht,"timber");for(const w of[-1,1]){const y=w*1.25,S=-w*.81;e(y,2.72,0,3.77,.21,4.51,ht,"timber",S);for(let P=0;P<8;P++)e(y,2.84,-1.96+P*.56,3.8,.14,.53,P%2?St:rt,"stone",S);e(y,3.136+r*w*.105,-.03,3.88,.38+r*w*.16,4.58,me,"powder",S,.13);for(let P=0;P<7;P++){const $=w*(.38+P*.304);t(new gt(1,1).scale(.46,.112,.41),me,$,4.71-Math.abs($)*1.04+.19*r*w,2.12,"powder",0,0,S)}e(y,2.69,2.32,3.98,.21,.21,zt,"timber",S,.03),e(y,2.75,2.44,3.86,.029,.03,Be,"metal",S);for(const P of[-.7,0,.7])u(y+P,2.67-P*w,2.34,3,.076,.7);e(w*2.56,1.64,0,.2,.26,4.72,ht,"timber"),e(w*2.55,1.83,0,.39,.22+w*r*.1,4.64,me,"powder",0,.1),f(w*2.17,.1,1.52,2.97,1.2+w*r*.43),f(w*1.33,2,1.73,1.16,1.02+w*r*.37)}e(0,2.04,1.93,4.47,.2,.22,zt,"timber"),e(0,1.93,1.99,1.21,1.65,.15,rt,"timber");for(const w of[-.3,0,.3])for(let y=0;y<3;y++)e(w,1.58+.37*y,2.08,.236,.294,.063,4334853,"glass");i(0,2.05,2.95,.7),e(0,1.29,2.06,1.48,.18,.4,ht,"timber"),d(0,3.05,1.89,.459,0),e(-1,3.65,-.75,.66,2.19,.63,St,"stone",0,.05);for(const w of[4.44,4.75])e(-1,w,-.75,.82,.12,.82,Xt,"stone",0,.035);e(-1,4.88,-.75,.89,.2,.89,me,"powder",0,.08),f(.1,2.36,1.66,1.25,.66)}function p(b,w,y){s([b-.67,w,y],[b+.67,w,y],.049,.049,Be,"metal");for(let S=0;S<11;S++){const P=S*.086-.43,$=1.95-Math.abs(P)*1.48-o()*.19,U=.072*Math.sin(S*1.54);e(b+P+.09,w-$*.5,y+U,.104,$,.074,S%2?nf:8394797,"cloth",.11),(S===0||S===10)&&e(b+P+.09,w-$*.5,y+U+.04,.04,$,.04,Be,"metal",.11)}for(const S of[-1,1])for(const P of[-1,1])s([b+.08,w-.74+P*.37,y+.125],[b+.08+S*.22,w-.74,y+.125],.024,.024,Mt,"metal")}function m(){for(let b=-1;b<=1;b++){a(b*.93,0,.54,"wall");for(let w=0;w<3;w++)e(b*.93,.19+w*.4,0,.91,.396,.9,w%2?St:Xt,"stone",o()*.04,.053)}e(0,1.26,0,2.92,.17,1.04,St,"stone",0,.04),e(.12*r,1.44,0,3,.27,1.12,me,"powder",r*.047,.12),f(.9,.4,1.54,.85,.54),u(-1,1.39,.55,9,.12,.77)}function v(){for(const b of[-1,1]){const w=2.67*b;a(w,0,.71,"gate");for(let S=0;S<8;S++){const P=[1.41,1.18,1.12,1.12,1.12,1.12,1.19,1.44][S];e(w,.21+S*.44,0,P,.433,P,S%3?St:Xt,"stone",0,.055)}for(const S of[.55,2.91,3.5])e(w,S,0,1.28,.083,1.28,Be,"metal");s([w,3.53,0],[w,5.01,0],.72,.025,St,"stone",4),s([w,3.84,0],[w,5.13,0],.653,.01,me,"powder",4);const y=S=>[b*2.66*(1-S*S),3.51+1.53*S,0];for(let S=0;S<8;S++){const P=y(S/8),$=y((S+1)/8);s(P,$,.55,.54,S%2?St:Xt,"stone",8),s([P[0],P[1]-.21,.52],[$[0],$[1]-.21,.52],.056,.052,Be,"metal"),S>2&&(s([P[0],P[1]+.4,0],[$[0],$[1]+.4,0],.29,.24,me,"powder"),u(P[0],P[1]-.31,.33,3,.111,1.3))}p(w,3.38,.72),f(w,.52,1.27,1.25,.82)}t(new Oe(.47).scale(1,1.65,1.29),Be,0,5.1,.1,"metal")}function M(){for(const w of[-1,1]){a(w*1.6,0,.55,"bell"),e(w*1.6,.53,0,.84,1.17,.82,Xt,"stone",0,.045),e(w*1.6,2.28,0,.42,3.56,.47,ht,"timber"),e(w*1.02,3.46,0,1.74,.21,.3,zt,"timber",w*-.71);for(const y of[1.34,1.58,3.9])e(w*1.6,y,0,.51,.116,.53,Be,"metal")}e(0,4.14,0,4.42,.34,.63,zt,"timber",-.056),e(0,4.37,0,4.52,.27,.74,me,"powder",-.056,.106),u(-1.97,4.23,.34,21,.2),s([0,4,0],[.32,3.47,0],.099,.082,rt,"metal");const b=[[.04,1.3],[.31,1.27],[.46,1.14],[.55,.44],[.7,.13],[.85,.04],[.85,-.06],[.73,-.04],[.47,.42],[.35,1]];t(new na(b.map(w=>new _e(...w)),16),Be,0,2.17,0,"metal",0,0,-.23),s([0,2.61,0],[-.09,1.88,0],.041,.105,rt,"metal"),t(new gt(.168),Mt,-.09,1.86,0,"metal")}function x(){a(0,0,.235,"brazier"),s([0,0,0],[0,.43,0],.5,.38,St,"stone",8),s([0,.38,0],[0,1.33,0],.29,.17,rt,"metal"),s([0,1.08,0],[0,1.44,0],.19,.5,Be,"metal",10);for(let b=0;b<8;b++){const w=Math.cos(b*Wo/8),y=Math.sin(b*Wo/8);s([w*.21,1.07,y*.21],[w*.57,1.71,y*.57],.071,.008,rt,"metal")}n(0,1.44,0,1.06)}function h(){a(0,0,.13,"lantern"),s([0,0,0],[0,2.36,0],.154,.094,ht),s([0,1.64,0],[.6,2.25,0],.056,.051,Be,"metal"),e(.35,2.29,0,1.14,.125,.13,zt,"timber"),e(.4,2.39,0,1.14,.094,.16,me,"powder",0,.034),s([.78,1.93,0],[.78,2.29,0],.026,.026,rt,"metal");for(const b of[1.29,1.77])e(.78,b,0,.46,.089,.46,Be,"metal");s([.78,1.78,0],[.78,2.03,0],.37,.062,rt,"metal",4),e(.78,1.54,0,.28,.42,.28,3154456,"glass"),i(.78,1.54,0,.55);for(const b of[.6,.96])for(const w of[-.18,.18])e(b,1.54,w,.056,.49,.056,rt,"metal")}function T(){for(const b of[-.54,.54])e(b,.124,0,.11,.17,2.44,ht,"timber"),e(b,.29,1.34,.12,.16,.56,Be,"metal",0,.037),s([b,.17,1.18],[b,.52,1.55],.082,.059,zt);for(let b=-4;b<=4;b++)e(0,.32,.241*b,1.39,.111,.213,zt,"timber");for(const b of[-.54,.41]){for(const w of[-.14,.14])a(w,b,.47,"sled");e(0,.756,b,1.05,.744,.86,ht,"timber",0,.18);for(const w of[-.3,.3])e(w,.77,b,.083,.78,.88,Be,"metal");e(.086*r,1.19,b,1,.13,.82,me,"powder",.072*r,.06)}}function k(){const b={fallen:.82,flat:1.5,upright:.13}[l.dial];if(d(0,.31+1.24*Math.cos(b),0,1.59,b),l.dial==="flat")a(0,0,1.6,"clock");else{const w=(1.24*Math.cos(b)-.41)*Math.tan(b),y=.35/Math.cos(b);if(l.dial==="fallen")for(const[S,P,$,U]of Zi(c()))a(S,P,$,U);else for(let S=-3;S<=3;S++)a(S*.365,w,y,"clock")}f(.89,.53,1.57,1,.84),f(-1.26,.43,1.02,1.04,.64)}function z(b){for(let w=0;w<b;w++){let y=0,S=0;const P=w*Wo/b;for(let $=0;$<6;$++){const U=P+o()-.5,C=y+.48*Math.cos(U),E=S+.48*Math.sin(U);s([y,.015,S],[C,.015,E],.038-.005*$,.032-.005*$,4544372,"ice",4),s([y,.018,S+.03],[C,.018,E+.03],.019,.007,Lo,"ice",4),y=C,S=E}}}return{cottage:g,banner:p,arch:v,wall:m,brazier:x,lantern:h,sled:T,belfry:M,dial:k,cracks:z}}const Ue=6832175,Ke=9856325,kt=12749379,Lt=6185848,ao=9276567,qo=3421505,rf=9385798,cf=Math.PI*2;function lf(e,t,a){const{box:s,put:o,strut:n,solid:i,rng:l}=e;function c(){for(const r of[-1,1])for(const u of[-1,1]){const d=r*1.56,g=u*1.56;i(d,g,.65,"tower");for(let p=0;p<3;p++)s(d,.2+p*.4,g,1.17-p*.09,.391,1.17-p*.09,p===1?Lt:ao,"stone",0,.046);n([d,1.15,g],[r*1.21,4,u*1.21],.28,.225,Ue,"timber",8);for(const p of[1.3,1.5,3.55])s(r*(1.7-p*.12),p,u*(1.7-p*.12),.55,.093,.55,kt,"metal");t.drift(d,g,1.01,.91,.46)}for(const r of[-1,1]){for(const u of[-1,1])n([r*1.51,1.21,u*1.5],[r*1.23,3.8,-u*1.22],.125,.125,Ke),n([r*1.45,2.5,u*1.41],[r*2.01,3.86,u*1.98],.154,.14,Ue);for(let u=-2;u<=2;u++)i(1.4*r,.54*u,.27,"cross brace");s(r*1.4,.7,0,.14,.26,2.1,Ke,"timber",0,.02),s(r*1.96,4.75,0,.17,1.2,4.08,Ue,"timber"),s(r*1.96,5.32,0,.32,.21,4.23,me,"powder",0,.066);for(let u=-1;u<=1;u++)s(r*1.89,5.4,u*1.86,.187,2.48,.187,Ue,"timber"),s(u*1.86,5.4,r*1.89,.187,2.48,.187,Ue,"timber")}for(const[r,u,d,g,p]of[[3.83,4.46,.22,Ue,"timber"],[4.02,4.63,.12,Ke,"timber"],[4.12,4.57,.08,kt,"metal"],[6.43,4.69,.21,Ue,"timber"]])s(0,r,0,u,d,u,g,p);for(let r=0;r<12;r++){const u=(r-5.5)*.31;s(u,4.68,1.93,.298,1.03,.13,r%3?Ue:Ke,"timber"),s(u,5.76,-1.49,.306,1.12,.11,qo,"glass"),r%3===0&&s(u,5.76,-1.35,.07,1.12,.063,Ue,"timber")}s(0,5.18,1.93,4.18,.18,.27,Ke,"timber"),s(0,5.3,1.93,4.31,.14,.37,me,"powder",0,.053),a.banner(.98,5.23,2.11);for(const r of[-1.4,-.58])n([r,0,2.63],[r,4.4,2.18],.077,.065,Ke),i(r,2.56,.1,"ladder");for(let r=0;r<12;r++)s(-.99,.18+r*.35,2.63-r*.036,.88,.083,.14,Ke,"timber");for(let r=0;r<3;r++){const u=3.73-r*1.08,d=6.5+r*.67;for(const[g,p,m]of[[0,Lt,"stone"],[.13,me,"powder"]])o(new ye(u-1.38,u,.83,4),p,0,d+.415+g,0,m,0,Math.PI/4)}t.icicles(-2.31,6.57,2.56,27,.177,1.13),n([0,8.38,0],[0,10.31,0],.128,.047,kt,"metal"),o(new Oe(.204).scale(.71,1.6,.71),kt,0,10.32,0,"metal");for(let r=0;r<12;r++){const u=9.63+.11*Math.sin(r*.61);for(const d of[-1,1])s(.1+r*.16,u+d*(.14+r*.008),0,.17,.38-r*.025,.07,rf,"cloth")}}function f(){for(const r of[-1,1]){const u=r*2.36;for(let d=0;d<5;d++){const g=r*(2.04+d*.71);i(r*(2.3+d*.575),0,.68,"rampart");const p=d%2===0?5:4;for(let m=0;m<p;m++)s(g,.25+m*.51,0,.696,.495,1.08,(d+m)%3?ao:Lt,"stone",0,.044);s(g,p*.51+.055,0,.73,.18,1.25,me,"powder",r*t.lee*.037,.058),d%2===0&&t.icicles(g-.26,p*.51,.6,4,.12)}for(let d=0;d<9;d++){const g=d===0||d===7?1.5:1.29;s(u,.242+d*.49,0,g,.478,1.56,d%3?Lt:ao,"stone",0,.059)}s(u,4.47,0,1.6,.17,1.91,me,"powder",0,.08);for(const d of[.69,3.1,4.16])s(u,d,0,1.37,.095,1.65,kt,"metal");a.banner(u,3.93,.89),t.drift(r*3.96,.65,1.59,1.13,.84);for(let d=0;d<5;d++){const g=r*(3.05+d*.47);n([g,0,.65],[g,1.71+l()*.33,1.34],.154,.018,Ke),i(g,.92,.25,"stake")}n([r*2.9,.72,.93],[r*5.22,.72,.93],.085,.086,Ue)}s(0,3.84,0,4.31,.58,1.32,Ue,"timber"),s(0,4.19,0,4.38,.21,1.46,me,"powder",0,.086);for(let r=-4;r<=4;r++){const u=.36*r;n([u,2.57,0],[u,3.64,0],.057,.069,qo,"metal"),n([u,2.32,0],[u,2.74,0],.001,.125,qo,"metal",4),o(new Oe(.059),kt,u,2.9,.12,"metal")}for(const r of[2.9,3.29])s(0,r,0,3.62,.093,.18,qo,"metal");o(new Ie(.45,.058,6,20),kt,0,3.81,.72,"metal"),o(new Oe(.32).scale(.68,1.6,.45),kt,0,3.81,.75,"metal")}return{tower:c,fort:f}}function ff(e,t){const{box:a,put:s,strut:o,solid:n,rng:i}=e;function l(){for(let c=-3;c<=3;c++){const f=c===-2?7:c<0?4:2+Math.floor(i()*2);n(c*.92,-1.55,.56,"inn");for(let r=0;r<f;r++)a(c*.92,.221+r*.442,-1.55,.89,.436,.79,r%2?Lt:ao,"stone",0,.056);a(c*.92,f*.442+.054,-1.55,.93,.15,.86,me,"powder",.04,.061)}for(let c=0;c<10;c++)a(1.73,.031,-1+c*.29,2.63,.064,.264,Ke,"timber");for(const c of[-2.78,-.49])a(c,1.41,1.45,.26,2.83,.25,Ue,"timber"),n(c,1.45,.2,"inn"),o([c,2.6,1.45],[c+.14,3.24,1.46],.111,.012,Ke);for(const c of[-1.6,-.08,1.43])o([-3.2,2.53,c],[-1.59,4.26,c],.163,.15,Ue),o([-1.59,4.26,c],[-.49,2.68,c],.13,.17,Ke),o([-2.93,2.63,c],[-.27,2.63,c],.096,.13,Ue);for(let c=0;c<7;c++){const f=-1.43+.47*c;if(a(-2.47,3.48,f,2.62,.154,.45,Ue,"timber",.81),a(-2.55,3.66,f,2.59,.21,.5,me,"powder",.81,.05),!(c===3||c===5)){a(1.48,.89,f,3.22,.17,.439,Ue,"timber",-.46),a(1.56,1.02,f,3.19,.21,.467,me,"powder",-.46,.05);for(let r=0;r<3;r++)n(r<2?.55+1.1*r:2.49,f,r<2?.6:.54,r<2?"roof":"eave")}}a(1.45,.89,1.69,3.44,.24,.21,Ke,"timber",-.46),a(.95,.42,-.03,1.9,.84,3.8,Lt,"stone",0,.06),a(-1.69,.22,1.45,2.45,.46,.6,Lt,"stone",0,.052);for(let c=0;c<4;c++)n(-2.62+c*.63,1.45,.41,"sill");for(let c=0;c<9;c++){const f=c*cf/9;s(new Ee(.235),ao,-1.58+.52*Math.cos(f),.45,1.53+.36*Math.sin(f),"stone")}e.fire(-1.58,.67,1.58,.74);for(let c=0;c<24;c++){const f=i()*6-3,r=1.94+i()*.74;s(new Ee(.058+i()*.17),c%2?ao:Lt,f,.041,r,"stone")}t.drift(2.7,.84,1.47,1.51,.69),t.drift(-2.99,-.1,1.06,1.94,.83),t.icicles(-3.32,2.61,1.65,5,.11)}return{inn:l}}const Vt=8277044,Yt=5320745,Ut=3685195,Zt=12618315;function uf(e,t){const{strut:a,solid:s,box:o,put:n,rng:i}=e;function l(){for(const f of[-1,1]){for(const r of[-.58,.58])n(new ye(.25,.25,.14,12),Ut,f*.64,.39,r,"metal",0,0,Math.PI/2),n(new Ie(.19,.037,5,12),Zt,f*.725,.39,r,"metal",0,Math.PI/2);o(.78*f,1.03,0,.129,.89,1.81,Yt,"timber",-f*.186),o(0,1.03,f*.858,1.48,.89,.13,Vt,"timber");for(const r of[-.58,.58]){o(r,1.03,f*.94,.138,.91,.07,Ut,"metal");for(const u of[.79,1.31])n(new Oe(.054),Zt,r,u,f*.984,"metal")}for(const r of[.62,1.46])o(0,r,f*.88,1.86,.09,.17,Ut,"metal");o(f*.86,1.46,0,.159,.09,1.84,Ut,"metal");for(const r of[-1,1])s(.4*r,.5*f,.55,"ore cart")}o(0,.59,0,1.45,.145,1.85,Vt,"timber");for(let f=0;f<24;f++){const r=i()*1.32-.66,u=i()*1.42-.71;n(new Ee(.17+i()*.16),f%4?4542833:8698586,r,1.53-.23*Math.abs(r*u),u,"stone")}for(let f=0;f<5;f++){const r=i()-.5;a([r,1.38,.2],[r*1.43,1.8+i()*.54,.27],.186,.004,Lo,"ice",5)}}function c(f=!1){for(const r of[-1,1]){for(let u=0;u<3;u++){const d=r*(2.94+u*1.36),g=4.02+i()*1.49-u*.39,p=u===0?-.28:-.97;a([d,-.4,p],[d+r*.43,g,p-.29],1.61,1.04,u%2?4675189:5858939,"stone",7),n(new Ee(1).scale(1.44,.59,1.34),me,d+r*.43,g,p-.29,"powder"),s(d,p,1.49,"mine"),t.drift(d,.22,1.54,1.41,1.15)}for(const u of[-2.22,-1,.21,1.44]){const d=1.81*r;o(d,1.71,u,.37,3.58,.38,Vt,"timber",r*.072,.024);for(const g of[.37,.61,2.62,3.04])o(r*(1.94-g*.072),g,u,.41,.119,.436,Ut,"metal",r*.072);a([d,2.29,u],[r*.91,3.41,u],.125,.144,Yt),s(d,u,.344,"mine post")}o(r*.64,.098,2.28,.107,.092,8.69,Ut,"metal"),o(r*.64,.15,2.28,.127,.016,8.69,10659501,"metal")}for(const r of[-2.22,-1,.21,1.44])o(0,3.51,r,4.63,.38,.41,Yt,"timber",0,.023);for(let r=-2;r<=2;r++){const u=4.47+i()*.95;n(new Ee(1).scale(1.36,1.16,2.21),4674934,r*1.04,u-.18,-.59,"stone"),n(new Ee(1).scale(1.41,.45,2.15),me,r*1.04,u+.77,-.59,"powder")}o(0,1.78,.34,3.65,3.65,.27,66056,"tunnel"),o(0,.025,.95,3.4,.051,1.16,1053990,"tunnel");for(let r=-2;r<=2;r++)s(r*.75,.34,.416,"end of track");for(const r of[-1,1])o(r*1.37,1.42,.69,.19,2.9,.195,Yt,"timber",r*.08),a([r*1.39,1.98,.73],[r*.71,2.94,.73],.118,.121,Vt),o(r*1.67,1.77,1.76,.063,.67,.05,Zt,"metal");o(0,2.96,.71,2.94,.21,.21,Yt,"timber");for(const r of[-1,1])a([r*.54,2.66,2.08],[-r*.54,3.57,2.08],.061,.061,Vt),a([-r*.91,3.28,2.08],[-r*.54,3.57,2.08],.027,.117,Zt,"metal"),a([-r*.54,3.57,2.08],[-r*.11,3.83,2.08],.117,.013,Zt,"metal");o(0,3.84,1.5,4.88,.31,1.02,me,"powder",0,.122),t.icicles(-2.1,3.84,1.93,26,.164,1.53),o(0,3.51,1.82,1.32,.71,.11,Ut,"metal",0,.054);for(let r=0;r<18;r++){const u=-1.85+r*.488;o(0,.03,u,2.04,.073,.225,r%2?Vt:Yt,"timber");for(const d of[-1,1])o(d*.82,.076,u,.083,.039,.078,Zt,"metal")}if(f){for(const r of[-1,1])o(0,1.59,1.71+r*.1,4.24,.29,.168,Vt,"timber",r*.65);for(const r of[-1.2,-.6,0,.6,1.2])s(r,1.71,.32,"barricade")}t.drift(1.56,2.38,1.47,1.46,.86),t.drift(-2,1.92,1.58,1.12,.58)}return{mine:c,railCart:l}}const df=9276567,Ho=6185848,Pa=8554903,vo=3421505,Kt=9856325,Jt=6832175,Fa=5320745,$a=12749379,mf=7929820,pf=4542833,Ra=Math.PI*2;function hf(e,t){const{box:a,put:s,strut:o,solid:n,rng:i}=e,{snow:l,ice:c,drift:f,icicles:r}=t,u=b=>{for(const[w,y,S,P]of Ki[b])n(w,y,S,P)};function d(){u("hourglass");const b=-1.2;a(0,.18,b,1.2,.36,1.2,Ho,"stone",0,.05),a(0,.62,b,.8,.56,.8,Pa,"stone",0,.05),a(0,.93,b,1,.1,1,$a,"metal");for(const w of[-1,1])s(new ye(w>0?.02:.34,w>0?.34:.02,.62,10),mf,0,1.64+w*.33,b,"signal"),a(0,1.64+w*.68,b,.86,.08,.86,$a,"metal",0,.02);for(const[w,y]of[[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]])o([w,.98,b+y],[w,2.3,b+y],.035,.035,vo,"metal");a(0,2.42,b,.98,.14,.98,l,"powder",0,.05),f(.8,b+.6,.9,.7,.4)}function g(){u("woodpile");for(let b=0;b<3;b++)for(let w=0;w<4;w++){const y=(w-1.5)*.3,S=.16+b*.27,P=w%3?1.2:.95;o([-P,S,y],[P,S,y+(i()-.5)*.1],.15,.14,w%2?Jt:Kt,"timber",7)}for(const b of[-1.15,1.15])a(b,.45,0,.12,.9,.75,Fa,"timber");a(.1,.98,0,2.5,.16,1.25,l,"powder",.03,.07),r(-1.1,.92,.55,8,.28,.5)}function p(){u("leanTo");for(const b of[-1,1])o([b*1.35,0,-.9],[b*1.35,2.1,-.9],.11,.09,Jt),o([b*1.35,0,.9],[b*1.35,1.2,.9],.08,.07,Kt);for(let b=0;b<7;b++)a(-1.35+b*.45,1.66,0,.42,.07,2.2,b%2?Kt:Jt,"timber",0,0);s(new Re(3.1,.2,2.4),l,0,1.82,0,"powder",-.42),f(0,-1.5,1.6,.8,.5)}function m(){u("headframe");for(const[b,w]of[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]])a(b,.4,w,.9,.8,.9,Pa,"stone",0,.05),o([b,.4,w],[b*.45,6.6,w*.45],.2,.15,Jt,"timber",6);for(const b of[2.4,4.6]){const w=1-(b-.4)/6.2*.55;for(const y of[-1,1])a(0,b,y*1.7*w,3.4*w,.16,.16,Kt,"timber"),a(y*1.7*w,b,0,.16,.16,3.4*w,Kt,"timber")}a(0,6.7,0,1.9,.22,1.9,Fa,"timber"),a(0,6.9,0,2.1,.2,2.1,l,"powder",0,.08),s(new Ie(.7,.07,6,24),$a,0,7.6,0,"metal");for(let b=0;b<8;b++){const w=Ra*b/8;o([0,7.6,0],[.7*Math.cos(w),7.6+.7*Math.sin(w),0],.03,.03,vo,"metal")}o([0,7.6,0],[0,1.3,0],.02,.02,vo,"metal"),a(0,1.15,0,.36,.3,.36,vo,"metal"),a(0,.05,0,2.2,.1,2.2,329484,"tunnel"),r(-.9,6.6,.96,10,.19,.8)}function v(){u("spoil");const b=w=>1.45-.35*w;s(new ye(1.1,1.45,1,12),4147811,0,.5,0,"stone");for(let w=0;w<14;w++){const y=i()*Ra,S=.15+i()*.8,P=b(S)-.05;s(new Ee(.12+i()*.16),w%3?pf:8698586,P*Math.cos(y),S,P*Math.sin(y),"stone")}s(new Ee(1).scale(1.15,.35,1.05),l,.05,1.1,-.05,"powder")}function M(){u("crates");for(const[b,w]of[[-.42,.86],[.42,.7]]){a(b,w/2,0,.8,w,.8,b<0?Kt:Jt,"timber",0,.03);for(const y of[-1,1])a(b+y*.36,w/2,.41,.06,w,.04,vo,"metal");a(b,w+.06,0,.86,.13,.86,l,"powder",0,.05)}}function x(){u("log"),o([-1.7,.33,0],[1.7,.31,.05],.34,.3,Jt,"timber",9),s(new Fs(1,10,5,0,Ra,0,Math.PI/2).scale(1.6,.14,.26),l,0,.52,0,"powder"),o([.4,.5,0],[.78,.66,.3],.07,.02,Fa)}function h(b,w,y){const S=b+.4,P=Math.max(1,Math.round(S/.9)),$=S/P,U=y?.38:.44,C=y?3:w+1;for(let E=0;E<P;E++){const O=-S/2+$*(E+.5),L=y?C:Math.max(2,C-(i()<.3?1+Math.floor(i()*2):0));for(let W=0;W<L;W++)a(O+(i()-.5)*.06,.2+W*U,0,$*.98,U*.98,.88,(E+W)%3?df:Ho,"stone",(i()-.5)*.03,.05);a(O,L*U+.12,0,$,.22,1,l,"powder",0,.08),!y&&E%2===0&&r(O-.3,L*U+.02,.47,3,.2,.7)}f(b*.3,.8,Math.min(2,b*.3),.8,.5)}function T(b){a(0,.45,0,.6,.9,.48,b%2?Ho:Pa,"stone",(i()-.5)*.18,.06),a(0,.94,0,.64,.1,.54,l,"powder",0,.04),b%3===0&&a(0,.8,0,.9,.12,.14,Ho,"stone"),s(new Ee(1).scale(.5,.12,.9),l,0,.02,.6,"powder")}function k(b){const w=Math.min(.9,Math.max(.3,b*1.05));s(new ye(b*.98,b*1.1,w,9),i()<.5?4675700:3752789,0,w/2,0,"stone"),s(new Ee(b*.8).scale(1.05,.15,1),l,b*.05,w-.05,0,"powder")}function z(b,w){for(let y=-b;y<=b;y+=.9)for(let S=-w/2+.6;S<=w/2-.5;S+=1.2){const P=.45+i()*.25;s(new Ee(P).scale(1.3,.12,1),i()<.5?6989758:9422556,S+(i()-.5)*.3,.02,y,"ice")}for(const y of[-1,1])for(let S=-b;S<=b;S+=1.6)o([y*(w/2+.2),0,S],[y*(w/2+.25),.3+i()*.4,S+.2],.12,.02,c,"ice",5)}return{hourglass:d,woodpile:g,leanTo:p,headframe:m,spoil:v,crates:M,log:x,masonry:h,grave:T,boulder:k,ford:z}}function vf(e){const t=Q1(e),a=sf(e,t);return{w:t,town:a,cr:J1(e,t),d:lf(e,t,a),r:ff(e,t),wk:uf(e,t),x:of(e,t),p:hf(e,t)}}const gf={cottage:e=>e.town.cottage(),arch:e=>e.town.arch(),belfry:e=>e.town.belfry(),dial:e=>e.town.dial(),wall:e=>e.town.wall(),brazier:e=>e.town.brazier(),lantern:e=>e.town.lantern(),sled:e=>e.town.sled(),bridge:e=>e.cr.bridge(),tower:e=>e.d.tower(),fort:e=>e.d.fort(),inn:e=>e.r.inn(),mine:(e,[t])=>e.wk.mine(t),railCart:e=>e.wk.railCart(),lift:e=>e.x.lift(),frostDial:e=>e.x.frostDial(),pine:(e,[t])=>e.w.pine(t),cliff:(e,[t,a])=>e.w.cliff(t,a),drift:(e,[t,a,s])=>e.w.drift(0,0,t,a,s),hourglass:e=>e.p.hourglass(),woodpile:e=>e.p.woodpile(),leanTo:e=>e.p.leanTo(),headframe:e=>e.p.headframe(),spoil:e=>e.p.spoil(),crates:e=>e.p.crates(),log:e=>e.p.log()},xs=e=>Ge.amp/Ge.period*Math.cos((e+Ge.shift)/Ge.period),vt=e=>e.toFixed(3),xf=`
float riverC=${vt(Ge.base)}+${vt(Ge.amp)}*sin((p.x+${vt(Ge.shift)})/${vt(Ge.period)});
float riverSlope=${vt(Ge.amp/Ge.period)}*cos((p.x+${vt(Ge.shift)})/${vt(Ge.period)});
float riverDist=abs(p.y-riverC)*inversesqrt(1.+riverSlope*riverSlope)+(.5-drift)*.58+(tuft-.5)*.22;
float frozen=1.-smoothstep(${vt(Ge.half-.4)},${vt(Ge.half+.12)},riverDist);
float strata=texture2D(shade,p*vec2(.032,.17)+flurry*.046).r;
vec3 water=mix(vec3(.008,.042,.086),vec3(.049,.28,.37),strata*strata);
float seam=1.-smoothstep(.002,.021,abs(strata+tuft*.04-.515));
water+=vec3(.075,.18,.21)*seam+.14*vec3(.32,.75,.86)*pow(max(riverDist,0.)*.24,4.);
diffuseColor.rgb=mix(diffuseColor.rgb,water,frozen);
groundR=mix(groundR,.46+.2*strata,frozen);
glitter*=1.-frozen;
det.rg=mix(det.rg,vec2(.5)+.07*(vec2(strata,texture2D(shade,p*vec2(.09,.31)+.2).r)-.5),frozen);
`;function bf(e,t){const a=e.ground.material,s=a.onBeforeCompile,o={shale:.35,packed:.78,fresh:1.53}[t];a.customProgramCacheKey=()=>"hour-raid-surface-"+t,a.onBeforeCompile=n=>{s(n),n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",D0(o,xf))},a.needsUpdate=!0}function wf(){const e=[],t=a=>En.some(s=>Math.abs(a-s.x)<(s.kind==="ford"?4.2:2.6));for(let a=-126;a<=126;a+=1){const s=Ji(a);if(Us(a,s)>3||t(a))continue;const o=-Math.atan(xs(a)),n=Math.hypot(1,xs(a));e.push([a,s,({at:i,put:l,strut:c,rng:f},{w:r})=>{for(const u of[-1,1])if(i(a,s+u*(3.39+f()*.34)*n,o),l(new Ee(1).scale(.96,.18+f()*.34,.82),5011614,0,-.05,0,"ice"),r.drift(f()*.5-.25,u*(.14+f()*.3),1.45+f()*.5,.95+f()*.3,.24+f()*.3),a%3===0)for(let d=0;d<4;d++){const g=f()-.5;c([g,0,-u*.36],[g+.21,.3+f()*.38,-u*.74],.24,.014,d%2?7588328:4431557,"ice",5)}for(let u=0;u<3;u++){i(a,s+(f()*5-2.5)*n,o);const d=.17+f()*.61;l(new Ee(d).scale(1.42,.146,.78),u%2?6989758:3897756,0,.012,0,"ice")}}])}for(const a of En)a.kind==="ford"&&e.push([a.x,a.z,({at:s},{p:o})=>(s(a.x,a.z,-a.rot),o.ford(a.len,a.lane*2))]);return e}const no=e=>Math.max(0,Math.min(1,e)),yf=e=>(e=no(e),e*e*(3-2*e)),Mf=(e,t)=>.34*Math.sin(.95*e+.72*t)+.22*Math.cos(1.65*t-.85*e),zf=(e,t)=>.5+.26*Math.sin(e*.27+t*.19)+.17*Math.sin(t*.43-e*.23+1.4),Sf=(e,t)=>Us(e,t)+2;function Br(e,t){const a=Mf(e,t),s=zf(e,t),o=no((-(js(e,t)+a*1.1+.8*(s-.5))+.3)*.9)*no(.74+.34*s),n=.25*(1-o)*no(s+a*.3);return[Math.max(0,1-o-n),n,o,0]}const Vr=(e,t)=>no((js(e,t)+1.6)/1.5);function kf(e,t,a){const s=a/t,o=i=>Math.floor(i/s+t/2),n=i=>(i+.5-t/2)*s;for(const[i,l,c,f,r]of ec){const u=r+.6,d=r>1?.42:.3,g=c-i,p=f-l,m=g*g+p*p||1;for(let v=o(Math.min(l,f)-u);v<=o(Math.max(l,f)+u);v++)for(let M=o(Math.min(i,c)-u);M<=o(Math.max(i,c)+u);M++){if(M<0||v<0||M>=t||v>=t)continue;const x=n(M),h=n(v),T=no(((x-i)*g+(h-l)*p)/m),k=Math.hypot(x-i-T*g,h-l-T*p);if(k>=u)continue;const z=4*(M+v*t);e[z+1]=Math.max(e[z+1],Math.round(255*d*yf((u-.2-k)/1.1))),e[z+2]=Math.max(e[z+2],Math.round(255*d*(1-k/u)))}}}function Cf(e,t){const a=new Uint8Array(e*e*4),s=new Uint8Array(a.length),o=n=>((n+.5)/e-.5)*t;for(let n=0;n<e;n++)for(let i=0;i<e;i++){const l=o(i),c=o(n),f=4*(i+n*e),r=Br(l,c);for(let u=0;u<4;u++)a[f+u]=Math.round(255*r[u]);s[f]=Math.round(255*Vr(l,c)),s[f+3]=Math.round(255*Mn(l,c,Sf(l,c)))}return kf(s,e,t),{colour:a,masks:s}}const Tf={field:Br,rim:Vr,woodland:{raster:Cf},cx:0,cz:0,size:Qi,n:1280},Lf={drift:"curl",dial:"fallen",surface:"packed",flakes:3600,wind:6,deckScale:.2},Df={dial:"needles",tunnel:"needles"};function Af({canvas:e,biomeId:t="ice",pixelRatio:a,tier:s}={}){return Sn({canvas:e,groundMap:Tf,biomeId:t,pixelRatio:a,tier:s})}function _f(e,t,a){const{pine:s,batches:{trunks:o,crowns:n}}=yn(()=>[0,0,0,0],[],()=>0,60421);for(const{x:i,z:l,h:c}of a)s(new Q(i,0,l),c);o.mount("Buried Hour / fir trunks",e,t,!1,!0,!0,"bark"),n.mount("Buried Hour / fir boughs",e,t,!0,!0,!0,"leaf")}function Pf(){const e=[];for(const a of sc){const s=gf[a.piece];if(!s)throw new Error(`buried-hour: no builder for ${a.piece}`);e.push([a.x,a.z,(o,n)=>(o.at(a.x,a.z,a.yaw,a.size),s(n,a.args))])}for(const[a,s,o,n,i,l]of rc){const c=Math.hypot(o-a,n-s),f=(a+o)/2,r=(s+n)/2;e.push([f,r,(u,d)=>(u.at(f,r,Math.atan2(-(n-s),o-a)),d.p.masonry(c,i,l==="low"))])}let t=0;for(const a of Ns)if(a.kind==="grave"){const s=t++;e.push([a.x,a.z,(o,n)=>(o.at(a.x,a.z,0),n.p.grave(s))])}else a.kind==="boulder"&&e.push([a.x,a.z,(s,o)=>(s.at(a.x,a.z,a.x*1.7+a.z),o.p.boulder(a.r))]);return e.push(...wf(),...Ff()),e}function Ff(){return ic.filter(e=>!e.front).map(({x:e,z:t,yaw:a,args:s})=>[e,t,(o,n)=>(o.at(e,t,a),n.w.cliff(...s))])}function $f(e,t){const a=dn([]),{cart:s}=fn(a),{tripodFire:o,torch:n}=xn(a);for(const i of Ns)i.kind==="cart"?s(i.x,i.z,i.yaw):i.kind==="torch"?n(i.x,i.z,i.yaw,.74):i.kind==="hearth"&&o(i.x,i.z,.3,1.15);return a.mount(e,t),{fires:a.fires,contacts:a.contacts}}function N2(e,{biomeId:t,chests:a=[],actorContacts:s=0,settings:o={}}={}){const{scene:n,shared:i}=e;t&&e.setBiome(t);const l={...Lf,...o},c=new io;c.name="The Buried Hour",n.add(c);const f=Y1(e,c,{...l,merge:Df,firs:!0}),r=vf(f);for(const[,,C]of Pf())C(f,r);f.mount(),_f(c,i,f.firs);const u=[...f.fires],d=f.circles,g=$f(c,i);u.push(...g.fires),bf(e,l.surface);const p=ef(c,e.uni.ambientTime,l.flakes,l.wind,e.uni.hero);af(c,tc.map(([C,E])=>[C,E]),e.uni.ambientTime);const m={...i,mistAlpha:{value:.32}};for(const C of["fireCore","fireEdge","fireBody","emberHi","emberLo","fireAir","cinderCol"])m[C]={value:new Q(...vn.vesper.u[C])};const[v,M,x,h]=oc;zn(c,u,m,{bounds:[v-10,M-10,x+10,h+10],floor:()=>0,mist:"woodland",spores:0,beams:ac.filter(C=>["vault","sanctum","rift"].includes(C.kind)).map(C=>[C.cx-2.4,C.cz-1.2])});const T=mn(c,i,a),k=[...d,...T.obstacles],z=[...nc.map(([C,E,O])=>({x:C,z:E,r:O})),...g.contacts,...T.contacts],b=Array.from({length:s},()=>({x:0,y:0,z:0,hp:0,progress:1})),w=Cn(c,z,b),y=kn(c,[...u,...f.lamps],6,e,16749376);let S=!0;function P(C,E,O){O&&(y.update(E,C,{x:O.x,y:O.y??0,z:O.z},S),S=!1),T.update(C,E)}function $(C){b.forEach((E,O)=>{const L=C[O];L?Object.assign(E,{x:L.x,y:L.y??0,z:L.z,hp:L.hp??1,progress:L.progress??0}):Object.assign(E,{hp:0,progress:1})}),b.length&&w()}function U(){T.dispose(),y.dispose(),c.traverse(C=>{C.geometry?.dispose();for(const E of[C.material,C.customDepthMaterial].flat())E&&E.dispose()}),c.removeFromParent()}return{root:c,update:P,setWeather:p,snapLights:()=>S=!0,syncChests:hn,getChestLidStates:pn,updateActorContacts:$,fireLights:u,activeFireLights:y.active,obstacles:k,dispose:U}}const Qt=(...e)=>new Q(...e),Ur=e=>new et(e),{PI:Po,sin:fa,cos:yo,abs:Rf,max:jr,min:ua,sqrt:Nr,atan2:If,hypot:Ef}=Math,Ln=2*Po,Gr=(e,t=0,a=1)=>jr(t,ua(a,e)),Or=(e,t,a)=>e+(t-e)*a;let ea=371;const Bf=(e=371)=>ea=e;function Wr(e=0,t=1){return ea=Math.imul(1664525,ea)+1013904223>>>0,Or(e,t,ea/4294967296)}const Vf=e=>e[Math.floor(Wr(0,e.length))],qr={lighting:!0,ink:!0,warnings:!0},Uf=Ko==="buried_hour"?Af:Ko==="vesper_ruins"||Ko==="vesper_hollows"?q1:C1,Se=Bs?Ii(Uf({canvas:document.querySelector("canvas"),biomeId:Bi})):null,ut=Se?.scene??new va,je=Se?.camera??new $s(-10,10,6,-6,.1,100),De=Se?.renderer??new ys({canvas:document.querySelector("canvas"),powerPreference:"high-performance"});Se||(De.shadowMap.enabled=!0,De.shadowMap.autoUpdate=!1,De.shadowMap.needsUpdate=!0,De.shadowMap.type=As,De.setClearColor(ce.clear));const Hr={value:0},ba={value:1},Xr={value:We.dof?1:0},Yr=new Q(...ce.sun.at).sub(new Q(-4,0,3));let Ce,ta,Qa,oa;Se||(Ce=new _s(ce.sun.color,ce.sun.intensity),ta=new Ps(ce.sky.top,ce.sky.ground,ce.sky.intensity),Ce.position.set(...ce.sun.at),Ce.target.position.set(-4,0,3),Ce.castShadow=!0,Object.assign(Ce.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:.5,far:64}),Ce.shadow.mapSize.set(2048,2048),Ce.shadow.bias=-28e-5,Ce.shadow.normalBias=.025,Ce.shadow.radius=3,Qa=new Fi([]),Qa.layers.enableAll(),wt&&(Ce.layers.enableAll(),ta.layers.enableAll(),Ce.shadow.camera.far=80,Ce.shadow.normalBias=ze?.018:.012,Ce.shadow.bias=ze?-18e-5:-12e-5),oa=new $i(16777215,0),wt&&oa.layers.enableAll(),ut.add(ta,Ce,Ce.target,oa));const jf=Yr.clone().normalize(),wa=0,Nf=yo(wa),Gf=fa(wa);let Zr=.64;const Kr={y:null};function Of(e,t,a,s,o,n=wa){Zr=o,Kr.y=t;const i=xe.frame?s*xe.frame.w/xe.frame.h:s*innerWidth/innerHeight;Object.assign(je,{top:s/2,bottom:-s/2,left:-i/2,right:i/2}),je.position.set(e+fa(n)*yo(o)*40,t+fa(o)*40,a+yo(n)*yo(o)*40),je.lookAt(e,t,a),je.updateProjectionMatrix()}const so=Se?null:new Do(1,1,{samples:2,depthTexture:new Mo(1,1)}),en=Se?null:new va,Wf=Se?null:new $s(-1,1,1,-1,0,1),qf=()=>r0(xe),ro=We.name!=="phone"&&(de.map==="lava"||de.map==="lava_dungeon"),Hf=Se?null:`
uniform sampler2D source, depth;
uniform vec2 px;
uniform float mist,fx,focusBlur;
uniform vec3 fog,fogLow,fogHigh,gamma,tint,warm;
uniform vec4 grade;
uniform vec2 stepUV;
uniform float worldPixel;
${Nl}
 ${wt?jl:""}
 ${ro?Cc:""}
vec3 postColor(vec2 U, float coverage){
float d=texture2D(depth,U).x*99.9+.1;
vec4 worldSample=texture2D(source,U);
vec3 col=${ro?"coverage>0. ? worldSample.rgb : shimmer(U,worldSample,d)":"worldSample.rgb"};
float blur=mist*focusBlur*smoothstep(4.,13.,abs(d-40.));
col=sharpenWorld(U,col,worldSample.a,coverage,blur);
if(blur>0.025){
vec3 acc=vec3(0.);
for(int i=0;i<8;i++){
float a=float(i)*2.4;
acc+=texture2D(source,U+vec2(sin(a),cos(a))*px*sqrt(float(i)*1.5+1.)*blur*1.8).rgb;
}
col=mix(col,acc/8.,blur);
}
${wt?`#ifndef NO_CONTACT
  if(fx>.5) col*=1.-(1.-contactShade(U,d))*(${ze?"1.62+.36*contrast":"1.+.32*contrast"});
  #endif`:""}
  ${ze?`if(fx>.5){

vec2 inkOff=stepUV*clamp(worldPixel*44.,.95,1.45);
float dL=texture2D(depth,U-vec2(inkOff.x,0.)).x*99.9+.1;
float dR=texture2D(depth,U+vec2(inkOff.x,0.)).x*99.9+.1;
float dT=texture2D(depth,U+vec2(0.,inkOff.y)).x*99.9+.1;
float dB=texture2D(depth,U-vec2(0.,inkOff.y)).x*99.9+.1;
float nearer=max(max(dL-d,dR-d),max(dT-d,dB-d));
float dJump=max(max(abs(dL-d),abs(dR-d)),max(abs(dT-d),abs(dB-d)));
float silInk=smoothstep(.16,.54,nearer)*.86+smoothstep(.24,.72,dJump)*.18;
float lap=abs(dL+dR-2.*d)+abs(dT+dB-2.*d);
float creaseInk=smoothstep(.045,.18,lap)*.52;
float colLuma=dot(col,vec3(.25,.62,.13));
float fireProtect=1.-.64*smoothstep(.76,1.32,colLuma);
float inkAmt=clamp(max(silInk,creaseInk)*fireProtect,0.,.84);
col=mix(col,vec3(.011,.014,.024),inkAmt);
}`:""}
float farFog=smoothstep(fog.x,fog.y,d);
vec3 haze=mix(fogLow,fogHigh,smoothstep(.6,1.,U.y));
col=mix(col,haze,farFog*mist*fog.z);
vec2 v=U-.5;
${Je?`

float veil=smoothstep(.075,.39,dot(v,v))*smoothstep(33.,45.,d);
float dim=1.-smoothstep(.08,.44,dot(col,vec3(.25,.62,.13)));
col=mix(col,fogHigh,veil*dim*.47*mist);`:""}
if(fx>.5 && grade.w>0.){
vec3 bloom=vec3(0.);
for(int i=0;i<8;i++){
float a=float(i)*2.4;
vec3 c=texture2D(source,U+vec2(cos(a),sin(a))*px*(1.8+float(i)*2.35)).rgb;
bloom+=c*smoothstep(${ze?".56,1.02,dot(c,vec3(.34,.52,.14))":".64,.99,dot(c,vec3(.25,.61,.14))"});
}
col+=bloom*(grade.w*2.);
}
col=pow(col*grade.x,gamma);

float luma=dot(col,vec3(.23,.68,.09));
col=mix(col,vec3(luma),mist*grade.y);
col*=1.-grade.z*dot(v,v)*mist;
col*=mix(vec3(1.),tint,mist);
col+=mist*warm*pow(max(0.,U.y-.48*U.x),6.);
vec4 o=sRGBTransferOETF(vec4(col,1.));

vec3 c=o.rgb;
${ze?`float dlum=dot(c,vec3(.24,.65,.11));
vec3 shadowCrush=mix(${Te?"vec3(.08,.11,.18)":"vec3(.018,.022,.038)"},c,smoothstep(.015,.15,dlum));
  o.rgb=mix(c,shadowCrush,fx*${Te?".08":".38"});
  o.rgb+=fx*(contrast*.22+${Te?".04":".08"})*o.rgb*(1.-o.rgb)*(o.rgb-.44);`:"o.rgb+=fx*contrast*.22*c*(1.-c)*(c-.46);"}
o.rgb+=fx*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*${ze?".003":".014"};
  return o.rgb;
 }`,ot=Se?null:new Nt({defines:We.contact?{}:{NO_CONTACT:1},uniforms:{source:{value:so.texture},heatTime:Hr,heatScale:{value:0},heatToWorld:{value:new at},depth:{value:so.depthTexture},mist:ba,focusBlur:Xr,contrast:Es,fx:{value:1},detailGain:{value:0},stepUV:{value:new _e},worldPixel:{value:1},px:{value:new _e},fog:{value:new Q(ce.fog.near,ce.fog.far,ce.fog.amount)},fogLow:{value:new Q(...ce.fog.low)},fogHigh:{value:new Q(...ce.fog.high)},gamma:{value:new Q(...ce.grade.gamma)},tint:{value:new Q(...ce.grade.tint)},warm:{value:new Q(...ce.grade.warm).multiplyScalar(ce.grade.warmAmount)},grade:{value:new $e(ce.grade.exposure,ce.grade.desat,ce.grade.vignette,ce.grade.bloom)}},vertexShader:"varying vec2 U; void main(){U=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
varying vec2 U;
${ar}
 ${Hf}
void main(){
gl_FragColor=vec4(postColor(U,0.),1.);
}`}),Xf=ot?.uniforms;en&&en.add(new Ye(new Pt(2,2),ot));function Yf(e){if(Se)return Rn(e),void Se.applyTone({contrast:e});El(ot),Rn(e),ot.uniforms.fog.value.z=ce.fog.amount,ut.traverse(t=>{t.material?.map===ii&&t.material.color.setHex(ce.shade).multiplyScalar(1-.42*e);const a=t.geometry?.userData.contrastRanges;if(!a)return;const s=t.geometry.attributes.color;for(const{start:o,count:n,tint:i}of a){const l=ln(i(e));for(let c=o;c<o+n;c++)s.setXYZ(c,l.r,l.g,l.b);s.addUpdateRange(o*3,n*3)}s.needsUpdate=!0})}const xe={quality:1,ratio:1,width:0,height:0,paused:!1},ya={calls:0,triangles:0},Zf=2560*1440*1.02;function Jr(){const e=xe.frame?.w??innerWidth,t=xe.frame?.h??innerHeight;if(xe.ratio=ua(devicePixelRatio||1,We.ratio,Nr(Zf/(e*t)),Se?1.5:1/0)*xe.quality,Se?(Se.feedback.detailGain.value=nr(xe.quality),Se.resize(e,t,xe.ratio)):De.setSize(Math.round(e*xe.ratio),Math.round(t*xe.ratio),!1),xe.width=De.domElement.width,xe.height=De.domElement.height,Se)return;ya.samples=so.samples,so.setSize(xe.width,xe.height),s0(xe.width,xe.height),ot.uniforms.stepUV.value.set(1/xe.width,1/xe.height),ot.uniforms.px.value.set(1/e,1/t).multiplyScalar(t/800);const a=ua(wt?We.shadow:xe.height>=1400?4096:2048,De.capabilities.maxTextureSize);Ce.shadow.mapSize.x!==a&&(Ce.shadow.mapSize.set(a,a),Ce.shadow.map?.dispose(),Ce.shadow.map=null,De.shadowMap.needsUpdate=!0)}Jr();let Kf=0,bs=1e9,ws=1e9;function Qr(){if(Se)return;ot.uniforms.worldPixel.value=(je.top-je.bottom)/xe.height;const e=qr.lighting;Ce.intensity=e?ce.sun.intensity:0,De.shadowMap.enabled=e&&Ei,Xl(),ta.intensity=e?ce.sky.intensity:0,oa.intensity=e?0:Po,ba.value=+e,cn.value=+e,ot.uniforms.fx.value=+e,ot.uniforms.detailGain.value=e?nr(xe.quality):0,ot.uniforms.heatScale.value=ro&&e&&!xe.paused&&!Xs?.matches?Gr(1.8*xe.height/1080,1.5,1.8):0;const t=wt&&De.shadowMap.enabled,a=Math.abs(je.position.x-bs)+Math.abs(je.position.z-ws)>.14,s=t&&(Kf++%2===0||a||De.shadowMap.needsUpdate);s&&(ya.sunSpan=o0(Ce,je,Yr,Kr.y),bs=je.position.x,ws=je.position.z),ut.updateMatrixWorld(),ut.matrixWorldAutoUpdate=!1,s&&(De.shadowMap.needsUpdate=!0,De.render(ut,Qa)),gr(De,ut,je,so,e),ro&&ot.uniforms.heatToWorld.value.multiplyMatrices(je.matrixWorld,je.projectionMatrixInverse)}function ei(){if(Se)return Se.draw(Se.uni.time.value);Qr(),ut.matrixWorldAutoUpdate=!0,De.render(en,Wf)}function Jf(e=ut,t=0,a=0,s=0){const o=new io;return e.add(o),o.position.set(t,a,s),o}const Ia=new Map;function Dn(e){if(e.isMaterial)return e;const t=ft.on?ft.map?"w"+ft.map+":"+e:"w"+e:e;return Ia.has(t)||Ia.set(t,new Rs({color:ft.on?ln(e,!1,ft.map):e,flatShading:!0})),Ia.get(t)}const Qf=e=>new ga({color:ft.on?ln(e,!0,ft.map):e}),ti={kind:"ground"};function co(e,t,a,s=0,o=0,n=0){const i=new Ye(t,Dn(a));return wt&&!i.material.isMeshBasicMaterial&&t0(i.material,{gobo:i.material===At}),i.userData.kind=ti.kind,i.userData.pigment=a.isMaterial?a.color?.getHex():a,i.position.set(s,o,n),i.castShadow=i.receiveShadow=!i.material.isMeshBasicMaterial,e.add(i),i}const e2=new Re,t2=new Ee(1),o2=new Oe(1),a2=new gt(1,1);function lo(e,t,a,s,o,n,i,l,c){let f=co(e,t,a,s,o,n);return f.scale.set(i,l,c),f}const n2=(e,...t)=>lo(e,e2,...t),s2=(e,...t)=>lo(e,t2,...t),r2=(e,...t)=>lo(e,o2,...t),i2=(e,...t)=>lo(e,a2,...t),Ea=new Map;function oi(e,t,a,s,o,n,i,l=n,c=10){const f=c+":"+l/n;return Ea.has(f)||Ea.set(f,new ye(1,l/n,1,c)),lo(e,Ea.get(f),t,a,s,o,n,i,n)}function c2(e,t,a,s,o,n=o,i=7){let l=Qt(...s).sub(Qt(...a)),c=oi(e,t,...Qt(...a).lerp(Qt(...s),.5).toArray(),n,l.length(),o,i);return c.quaternion.setFromUnitVectors(Qt(0,1,0),l.normalize()),c}function l2(e,t,a,s,o,n,i,l=Ln,c=64){return co(e,new Ie(n,i,6,c,l),t,a,s,o)}function f2(e,t,a,s,o,n,i,l=Ln){let c=co(e,new Pi(n-i,n,80,1,0,l),t,a,s,o);return c.rotation.x=-Po/2,c}const lt=[],ai={value:ce.pools};function u2(e,t,a,s,o=1,n=null){return lt.push({at:new $e(e,t,a,s),strength:o,room:n}),lt.length-1}const At=new Rs({vertexColors:!0,flatShading:!0}),tn=!wt||!!ce.lampPools;let it,Xo;At.onBeforeCompile=e=>{const t=tn||de.map==="ice"?lt.length:0,a=t&&lt.some(s=>s.room);a&&it===void 0&&(it=Ec(lt),it&&(Xo=new da(it.data,it.cols*it.slots,it.rows),Xo.needsUpdate=!0,At.addEventListener("dispose",()=>Xo.dispose()))),it&&(e.uniforms.lampTiles={value:Xo}),a&&(e.uniforms.lampRoom={value:lt.map(s=>new $e(...s.room??[-100,-100,100,100]))}),e.uniforms.air=ba,e.uniforms.deep={value:new $e(...ce.cliff.color,ce.cliff.amount)},e.uniforms.lampAt={value:lt.map(s=>s.at)},e.uniforms.lampPower={value:lt.map(s=>s.strength)},e.uniforms.lampTint={value:new Q(...ce.lampLight)},e.uniforms.lampGain=ai,At.userData.lampPower=e.uniforms.lampPower,e.vertexShader=`varying float level; varying vec3 place;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
place=(modelMatrix*vec4(transformed,1.)).xyz;level=place.y;`),e.fragmentShader=`varying float level; varying vec3 place; uniform float air,lampGain; uniform vec4 deep; uniform vec3 lampTint;
`+(a?`uniform vec4 lampRoom[${t}];
`:"")+(it?`uniform sampler2D lampTiles;
`:"")+(t?`uniform vec4 lampAt[${t}]; uniform float lampPower[${t}];
`:"")+e.fragmentShader.replace("#include <opaque_fragment>",(t?`
float lampSum=0.;
${Bc(it,t)}
vec3 d=place-lampAt[i].xyz;
float r2=dot(d,d)/(lampAt[i].w*lampAt[i].w);
${a?`
if(r2>3.6) continue;

vec2 outside=max(lampRoom[i].xy-place.xz,place.xz-lampRoom[i].zw);
float visible=1.-smoothstep(.06,.38,max(outside.x,outside.y));
lampSum+=lampPower[i]*visible*exp(-2.2*r2);`:"lampSum+=lampPower[i]*exp(-2.2*r2);"}
}
float inkLamp=${tn?"lampSum*lampGain*air":"0."};
outgoingLight+=diffuseColor.rgb*lampTint*inkLamp;`:"float inkLamp=0., lampSum=0.;")+`
 // Roll off the brightest sunlit facets.
 ${wt&&!Te?"float peak=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b); if(peak>.68) outgoingLight*=(1.-.32*exp(-3.125*(peak-.68)))/peak;":""}
 ${(de.map==="lava_dungeon"||de.map==="ice_dungeon")&&ze?`float chasmDepth=1.-smoothstep(-3.2,.72,level);
vec3 chasmN=inverseTransformDirection(normal,viewMatrix);
float cliffSide=1.-max(0.,chasmN.y);
float lavaPulse=.88+.12*sin(place.x*1.15-place.z*.85);
outgoingLight*=mix(1.,${Te?".76":".34"},air*chasmDepth*${Te?".45":".78"});
outgoingLight+=deep.rgb*air*deep.a*pow(chasmDepth,1.3)*(.26+1.05*cliffSide)*lavaPulse;`:zo&&de.map==="dungeon"?"if (level < .8 && air > 0.) outgoingLight=mix(outgoingLight,deep.rgb,air*deep.a*cliffFog(place,viewMatrix[1].z,weatherTime));":"outgoingLight=mix(outgoingLight,deep.rgb,air*deep.a*(1.-smoothstep(-3.,.8,level)));"}
 #include <opaque_fragment>`)};zo&&Ul(At,!1);function d2(e,t){lt[e].strength=t,tn&&At.userData.lampPower&&(At.userData.lampPower.value[e]=t)}const ni=new ga({vertexColors:!0});ro&&Tc(ni);const An=[],si=globalThis.location?.hash==="#test";function m2(e){e.updateWorldMatrix(!0,!0);const t=e.matrixWorld.clone().invert(),a=new at,s=[[],[]],o=[],n=[],i=new Map;let l=0;return e.traverse(c=>{if(!c.isMesh)return;si&&An.push({geometry:c.geometry,matrix:c.matrixWorld.clone(),kind:c.userData.kind,color:c.material.color.getHex()});const f=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();f.applyMatrix4(a.multiplyMatrices(t,c.matrixWorld));const r=f.attributes.position,u=[];for(let g=0;g<r.count;g++)u.push(...c.material.color.toArray());f.setAttribute("color",new Ne(u,3));const d=!!c.material.isMeshBasicMaterial;if(ro&&d){const g=new Uint8Array(r.count);c.userData.molten&&g.fill(1),f.setAttribute("magma",new bt(g,1))}if(zo&&!c.material.isMeshBasicMaterial&&cl(f,c.userData.groundBlend,Dn,c.geometry.index),f.deleteAttribute("uv"),!d){zo&&(il(f,c.userData.pigment,!1,!1,c.geometry.type==="RingGeometry"),(de.map==="ice"||de.map==="ice_dungeon")&&Dc(f,c.userData.kind),de.map==="dungeon"&&Rc(f,c,e),qc(n,i,e,c,f,l,a));const g=c.userData.contrastTint;g&&o.push({start:l,count:r.count,tint:g}),l+=r.count}s[+d].push(f)}),e.clear(),s.forEach((c,f)=>{if(!c.length)return;const r=rn(c);!f&&o.length&&(r.userData.contrastRanges=o),!f&&n.kit2&&tl(n,r),co(e,f?r:fl(r),f?ni:At)}),e}function ri(e){let t=document.createElement("canvas");t.width=t.height=128;let a=t.getContext("2d"),s=a.createRadialGradient(64,64,0,64,64,64);for(const[o,n]of e)s.addColorStop(o,"rgba(255,255,255,"+n+")");return a.fillStyle=s,a.fillRect(0,0,128,128),new _o(t)}const p2=ri([[0,1],[.18,.55],[.45,.14],[1,0]]),ii=ri([[0,1],[.42,.78],[.75,.21],[1,0]]);function h2(e,t,a,s,o,n,i=.6){const l=new Ai(new _i({map:p2,color:t,opacity:i*(ft.on?ce.glow:1),transparent:!0,blending:an,depthWrite:!1}));return l.scale.setScalar(n),e.add(l),l.position.set(a,s,o),l}function v2(e,t,a,s,o,n=o,i=.58){let l=co(e,new Pt(o,n),new ga({map:ii,color:Ur(ce.shade).multiplyScalar(1-.42*ce.contrast),opacity:i,transparent:!0,depthWrite:!1}),t,a,s);return l.rotation.x=-Po/2,l.castShadow=!1,l}si&&(globalThis.three={scene:ut,camera:je,renderer:De,draw:ei,view:xe,stats:ya,solids:An,T:li,worldFx:c0,gobo:Yl});const G2=Object.freeze(Object.defineProperty({__proto__:null,C:Ur,PI:Po,TAU:Ln,V:Qt,WORLD_FX_LAYER:Xa,abs:Rf,applyContrast:Yf,atan2:If,bake:m2,box:n2,bright:Qf,camera:je,clamp:Gr,cos:yo,cyl:oi,draw:ei,drawWorld:Qr,drawWorldFx:gr,focus:Of,focusBlur:Xr,gem:r2,glow:h2,group:Jf,hoop:l2,hypot:Ef,isVesper:Bs,lightOn:cn,look:ce,material:Dn,max:jr,mesh:co,min:ua,mist:ba,mix:Or,orb:i2,pick:Vf,get pitch(){return Zr},pool:u2,poolLight:ai,poolPower:d2,pools:lt,postUniforms:Xf,rand:Wr,registerWorldFx:n0,renderer:De,reseed:Bf,resize:Jr,ring:f2,rock:s2,scene:ut,sceneDepthTex:So,settings:qr,shadow:v2,shape:lo,sin:fa,solids:An,sqrt:Nr,stage:ti,stats:ya,stick:c2,sunDir:jf,sx:Nf,sz:Gf,target:so,time:Hr,toning:ft,vesperWorld:Se,view:xe,warmWorldFx:qf,yaw:wa},Symbol.toStringTag,{value:"Module"}));export{I2 as A,ya as B,p1 as C,E2 as D,ut as E,Lr as F,oi as G,c1 as H,Qf as I,Dn as J,u2 as K,h2 as L,m2 as M,Of as N,ei as O,Po as P,l2 as Q,If as R,F2 as S,Ln as T,Nr as U,Qt as V,R2 as W,V2 as X,$2 as Y,Xa as Z,G2 as _,Gr as a,je as b,yo as c,co as d,Jf as e,n2 as f,r2 as g,c2 as h,il as i,Ul as j,i2 as k,s2 as l,Or as m,U2 as n,fl as o,j2 as p,N2 as q,Xs as r,fa as s,Ef as t,Jr as u,xe as v,B2 as w,De as x,Se as y,qr as z};

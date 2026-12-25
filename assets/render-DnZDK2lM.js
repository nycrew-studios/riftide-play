import{m as Uo,d as Eo,f as Vo,n as Zn,s as Wo,l as No,i as Oo,j as Hn,k as zs,h as Ss,o as Ls,q as ta,r as $s,u as Cs,w as As,x as Ps}from"./ruins-B7Xy8BUl.js";import{S as Go,W as Ds,T as Fs}from"./three.module-ThdhuBBd.js";import{ar as Gt,V as B,cY as jo,q as _s,U as Ts,a8 as Rs,e4 as ea,ab as oa,a9 as Is,a as De,W as na,v as aa,dt as Fe,C as St,em as qo,B as io,F as bt,M as de,bE as yt,cW as Z,dq as Ue,c as Zt,cC as sa,f as Bs,az as co,ft as jt,e_ as Us,dd as Es,ew as ht,b as oo,eK as Vs,bG as Ws,d6 as it,dA as Ns,dz as Os,S as Yo,A as ra,eB as Gs,dS as js,f7 as qs,bL as Ko,O as ia,eY as ca,fd as Ys,fe as Ks,eh as la,eX as Xs,bS as Js,d3 as Qs,dr as Zs,n as Hs,c9 as t0}from"./three.core-ChG_Aowe.js";import{m as Je}from"./BufferGeometryUtils-BEGqQ8ax.js";import{a as _e,c as fa,l as U,h as gt,o as V,g as J,f as tt,j as ua,k as Xo,t as $t,b as e0,m as pn,s as mn,n as Jo,i as da,p as o0,q as Rt,v as n0}from"./vesper-bridge-BmrThYby.js";import{tier as vt}from"./tier-C_519-c-.js";import{b as a0,c as s0,A as r0,e as i0,i as c0,P as l0,f as f0}from"./light-probes-sh-D5N5g80Z.js";import{a as u0,n as d0}from"./picture-US2XMS-A.js";import{R as Le}from"./RoundedBoxGeometry-CVQe7_gd.js";import{z as $o,A as no,o as h0,B as ha,C as pa,H as p0,D as m0,E as g0,F as x0,G as b0,m as Qe,N as v0,I as w0,J as y0,R as dt,K as M0,L as ma,M as gn,O as k0,P as ga,Q as z0,S as S0,T as L0,U as $0,V as C0,W as A0,X as P0,Y as D0,Z as xa,_ as F0}from"./layout-D7-i_ESG.js";import{s as Qo}from"./supplies-Bf-FPkoc.js";import{s as ba,F as _t,b as lo,c as xn,w as _0,e as T0}from"./kit-DacIlVKA.js";import{buildForestCampChests as Zo,getForestCampChestLidStates as Ho,syncForestCampChests as tn}from"./chests-B38x_niH.js";import{B as va}from"./biomes-CzvKR0kF.js";import{f as R0}from"./forms-CYmUmsxZ.js";import{h as I0}from"./light-chunk-Cbsg_-s5.js";const B0=new Set(["wall","pillar","gate","door","cell","banner","crate","barrel","chest","rubble","boulder","new:rock","new:landmark","new:grass","bridge-curb"]);function U0(t,e){const o=e==="snow-drift"?128:B0.has(e)?64:0;if(!o)return;const a=t.attributes.edgeD.array;for(let s=3;s<a.length;s+=4)a[s]|=o}function E0(t,e=!1){const o=e?"chip.x":"texture2D(brush,place.xz*vec2(.31,.44)+place.y*.23).r",a=`varying float snowCap;
`;t.vertexShader=a+t.vertexShader.replace("bool across=code>=32.;","snowCap=floor(code/64.); code-=64.*snowCap; bool across=code>=32.;"),t.fragmentShader=a+t.fragmentShader.replace("#include <opaque_fragment>",`
if(snowCap>.5 && abs(paintUV.z-5.)>.1){
vec3 snowNormal=inverseTransformDirection(normal,viewMatrix);
float top=snowNormal.y;
float dune=${o};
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
#include <opaque_fragment>`)}const V0={value:0},W0={value:new B},N0={value:0},O0=`
float windPhase(vec2 p, float t) { return dot(p, vec2(.56,.19)) - 1.8*t; }
float gust(vec2 p, float t) {
float wave = windPhase(p,t);
return .62*sin(wave) + .38*sin(1.83*wave + .46*p.y + .61*t);
}
float windDrift(vec2 p, float t) {
float wave = windPhase(p,t);
return .344*cos(wave) + .142*cos(1.83*wave + .46*p.y + .61*t);
}`;function G0(t,e,o){const a=t.attributes.position,s=new Int8Array(a.count);if(e.userData.flagstone)s.fill(-127);else if(e.userData.damp)s.fill(-16-Math.round(44*e.userData.damp));else if(e.userData.blade){const i=e.parent.matrixWorld.elements[13]-o.matrixWorld.elements[13];for(let f=0;f<s.length;f++)s[f]=Math.round(127*Math.min(1,Math.max(0,(a.getY(f)-i-.025)*2)))}t.setAttribute("weather",new Gt(s,1,!0))}function j0(t,e){t.uniforms.weatherTime=V0,t.uniforms.visitor=W0,t.uniforms.moving=N0;const o=`varying float surfaceWeight; uniform float weatherTime, moving;
`;t.vertexShader=o+O0+`
attribute float weather;
uniform vec3 visitor;
`+t.vertexShader.replace("#include <begin_vertex>",`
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
`),t.fragmentShader=o+`

float cliffFog(vec3 point, float vertical, float clockTime) {
float below = clamp(.8 - point.y, 0., 6.);
float drift = .17 * sin(dot(point.xz,vec2(.34,.18)) - .37*clockTime);
float opticalDepth = .19 * (exp2(.98*below)-1.) * (1.+drift) / max(.35,abs(vertical));
return 1.-exp(-opticalDepth);
}
`+t.fragmentShader.replace("#include <opaque_fragment>",`
if (surfaceWeight > 0.) {

float through = max(0.,-dot(N,L));
outgoingLight += surfaceWeight*vec3(.045,.22,.085)*(.52+.48*through);
}

if (surfaceWeight < -.1 && surfaceWeight > -.5) {
float damp = (-surfaceWeight * 127. - 16.) / 44.;
float shelter = 1. - smoothstep(.16,.9,bevel.w);
float patchiness = abs(fract(dot(place, vec3(.19,.17,-.26))) - .5) * 2.;
${e?"":"patchiness += .17*sin(dot(place,vec3(4.7,2.2,5.1))) + .35*(chip.r-.5);"}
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
${e?"":"ring += .45*(1.-smoothstep(.002,.009,abs(radius+.031-.23*phase)));"}
ring *= moving * smoothstep(.01,.08,phase)*(1.-smoothstep(.16,.52,phase));
vec3 gleam = mix(vec3(.125,.235,.30),vec3(.61,.33,.092),clamp(inkLamp,0.,1.));
float glimmer = smoothstep(.37,.84,daub.g + .1*sin(place.z*13.+weatherTime*1.6));
outgoingLight *= mix(vec3(1.),vec3(.56,.68,.77),wet);
outgoingLight += pool*gleam*(.125 + .27*glimmer + .69*ring);
outgoingLight += gleam*.22*(1.-smoothstep(.002,.011,abs(depth-.012)));
}
#include <opaque_fragment>
`)}const ye=2;function q0(t){if(t.length<12||t.length>255)return null;const e=t.map(({at:n,room:u})=>{const l=n.w*Math.sqrt(3.6)+.001,[p,h,m,b]=u??[-1/0,-1/0,1/0,1/0];return[Math.floor(Math.max(n.x-l,p-.381)/ye),Math.floor(Math.max(n.z-l,h-.381)/ye),Math.floor(Math.min(n.x+l,m+.381)/ye),Math.floor(Math.min(n.z+l,b+.381)/ye)]}),o=Math.min(...e.map(n=>n[0])),a=Math.min(...e.map(n=>n[1])),s=Math.max(...e.map(n=>n[2]))-o+1,i=Math.max(...e.map(n=>n[3]))-a+1;if(!(s>0&&i>0&&s<=128&&i<=128))return null;const f=new Uint8Array(s*i),d=n=>e.forEach(([u,l,p,h],m)=>{for(let b=l;b<=h;b++)for(let y=u;y<=p;y++)n((b-a)*s+y-o,m)});d(n=>f[n]++);const r=Math.ceil(Math.max(...f)/4);if(!r||r>3||r*4>=t.length)return null;const c=new Uint8Array(f.length*r*4);return f.fill(0),d((n,u)=>{c[n*r*4+f[n]++]=u+1}),{left:o,bottom:a,cols:s,rows:i,slots:r,data:c,step:ye}}function Y0(t,e){return t?`
    ivec2 tile = ivec2(floor(place.xz / ${t.step}.0)) - ivec2(${t.left},${t.bottom});
    tile = clamp(tile,ivec2(0),ivec2(${t.cols-1},${t.rows-1}));
    ivec4 ids = ivec4(0);
    for(int slot=0;slot<${t.slots*4};slot++){
      if((slot & 3)==0)
        ids = ivec4(texelFetch(lampTiles,ivec2(tile.x*${t.slots}+slot/4,tile.y),0)*255.+.5);
      int i = ids[slot & 3]-1;
      if(i<0) break;`:`for(int i=0;i<${e};i++){`}const wa=.48,K0=.38,X0=.42,J0=64,Q0=new Set(["wall","door","gate","cell","alcove"]),Z0=new Set(["stairs","modular-stairs","bridge","bridge-curb"]),H0=new Set(["pillar","barrel","crate","brazier","lantern","lamp","chest","seam","rubble","banner","prop","bones","chains","grass","frost-shrine","slag-crucible"]),Ce=t=>Math.max(0,Math.min(1,t)),tr=Math.round(255*X0);function er(t,e,o,a,s,i,f){let d=a;for(;!d.userData.pieceKind&&d!==o&&d.parent;)d=d.parent;d.userData.pieceKind?t.kit2=!0:d=a;let r=e.get(d);r===void 0&&(r=e.size,e.set(d,r));const c=d.userData.pieceKind??a.userData.kind??"ground",n=a.userData.kind==="snow-drift"?"snow":a.userData.blade?"blade":a.userData.aoRole,u={kind:c,pieceId:r,aoRole:n,start:i,count:s.attributes.position.count,box:null,run:null};if(n==="tread"||n==="scuff"){const l=(f??a.matrixWorld).elements;u.run={x:l[8],z:l[10],center:l[8]*l[12]+l[10]*l[14]}}t.push(u)}function or(t,e,o){let a=1/0,s=1/0,i=1/0,f=-1/0,d=-1/0,r=-1/0;for(let c=e*3;c<o*3;c+=3){const n=t[c],u=t[c+1],l=t[c+2];a=Math.min(a,n),s=Math.min(s,u),i=Math.min(i,l),f=Math.max(f,n),d=Math.max(d,u),r=Math.max(r,l)}return{x0:a,y0:s,z0:i,x1:f,y1:d,z1:r}}const ya=(t,e)=>t<<16|e&65535;function Ve(t,e,o,a=!1){const s=e.wall?wa:K0,i=(o.x1-o.x0)/2,f=(o.z1-o.z0)/2,d={piece:e,radius:s,x:o.x0+i,z:o.z0+f,hx:i,hz:f,bevel:Math.min(i,f,a?1/0:e.wall?.04:.12)};for(let r=Math.floor((o.x0-s)/2);r<=Math.floor((o.x1+s)/2);r++)for(let c=Math.floor((o.z0-s)/2);c<=Math.floor((o.z1+s)/2);c++){const n=ya(r,c);t.has(n)||t.set(n,[]),t.get(n).push(d)}}function nr(t,e){const o=[],a=new Map;for(const s of t){const{kind:i,pieceId:f,aoRole:d}=s;let r=o[f];if(r||(r=o[f]={kind:i,wall:Q0.has(i),prop:H0.has(i),stair:Z0.has(i),x0:1/0,y0:1/0,z0:1/0,x1:-1/0,y1:-1/0,z1:-1/0,base:null,feet:[],nearby:[]}),d==="snow"||r.stair)continue;if(i==="edge"){for(let n=s.start*3+1,u=(s.start+s.count)*3;n<u;n+=3)r.y0=Math.min(r.y0,e[n]),r.y1=Math.max(r.y1,e[n]);continue}const c=or(e,s.start,s.start+s.count);if(s.box=c,r.x0=Math.min(r.x0,c.x0),r.y0=Math.min(r.y0,c.y0),r.z0=Math.min(r.z0,c.z0),r.x1=Math.max(r.x1,c.x1),r.y1=Math.max(r.y1,c.y1),r.z1=Math.max(r.z1,c.z1),d==="plinth"&&(r.base=c),(d==="pier"||r.wall&&i!=="wall")&&r.feet.push(c),r.prop&&d!=="blade"&&c.y1-c.y0>=.09){const n=r.base;(!n||c.y0<n.y0-.07||c.y0<=n.y0+.07&&bn(c)>bn(n))&&(r.base=c)}}for(const s of o)if(s.kind==="wall"){Ve(a,s,s.base??s);for(const i of s.feet)Ve(a,s,i,!0)}else if(s.wall)for(const i of s.feet)i.y0<=s.y0+.12&&i.y1>s.y0+.14&&Ve(a,s,i);else s.base&&s.kind!=="grass"&&Ve(a,s,s.base,s.kind!=="chest"&&s.kind!=="crate");for(const s of o)if(!(s.stair||s.kind==="edge"||s.kind==="ground"||!a.size))for(let i=Math.floor(s.x0/2);i<=Math.floor(s.x1/2);i++)for(let f=Math.floor(s.z0/2);f<=Math.floor(s.z1/2);f++){const d=a.get(ya(i,f));if(d)for(const r of d)r.piece===s||!Ma(s,r)||s.nearby.includes(r)||s.wall&&r.piece.wall&&vn(s)===vn(r.piece)||s.nearby.push(r)}return o}const bn=t=>(t.x1-t.x0)*(t.z1-t.z0),vn=t=>t.x1-t.x0>t.z1-t.z0;function Ma(t,e){return t.x1>=e.x-e.hx-e.radius&&t.x0<=e.x+e.hx+e.radius&&t.z1>=e.z-e.hz-e.radius&&t.z0<=e.z+e.hz+e.radius&&t.y1+.13>=e.piece.y0&&t.y0+.04<e.piece.y1}function ar(t,e,o,a,s,i,f,d){let r=0,c=0;for(let u=0;u<t.length;u++){const l=t[u],p=l.piece;if(p.y0>o+.13||p.y1<=o+.04)continue;const h=l.x-e,m=l.z-a;if(i<.5&&h*s+m*f<=.05)continue;const b=Math.abs(h)-l.hx,y=Math.abs(m)-l.hz;if(b>=l.radius||y>=l.radius)continue;const v=Math.max(0,b+l.bevel),M=Math.max(0,y+l.bevel),S=Ce(1-(Math.sqrt(v*v+M*M)-l.bevel)/l.radius),k=S*S*(3-2*S)*(p.wall?.81:.74);b>y?r=Math.max(r,k):c=Math.max(c,k)}const n=Math.max(r,c)+.18*Math.min(r,c);return d-Math.max(0,d-108)*n}function sr(t,e,o,a,s,i){const f=1/Math.max(.1,i.y1-i.y0);for(let d=a;d<s;d++){const r=d*3+1,c=o[r],n=i.y1-e[r],u=n*f;if(c<-.2)t[d]=133;else if(c>.5)t[d]=248-66*u;else{const l=Math.max(0,1-Math.abs(n-.19)/.18);t[d]=225-81*l-68*u}}}function rr(t,e,o,a,s,i){let f=1/0,d=-1/0;for(let n=a*3+1;n<s*3;n+=3)f=Math.min(f,e[n]),d=Math.max(d,e[n]);const r=(f+d)/2,c=i.run;for(let n=a;n<s;n++){const u=n*3,l=o[u+1];if(l>.45){const p=c&&e[u]*c.x+e[u+2]*c.z>c.center;t[n]=p?i.aoRole==="scuff"?191:163:249}else l<-.45?t[n]=142:t[n]=e[u+1]<r?tr:232}}function ir(t,e,o,a,s,i,f){const d=Ce(1-(o-t.y0)/wa),r=i<.35?Ce(1-Math.abs(t.y1-o-.29)/.19):0;let c=246-115*d*d-46*r;if(i<-.25&&(c=Math.min(c,124)),t.kind==="cell"||t.kind==="alcove"){const n=s*(t.x0+t.x1-2*e)+f*(t.z0+t.z1-2*a);c-=Math.max(0,c-123)*Ce(n)*(.7-.17*(o-t.y0))}return c}function cr(t,e,o){const a=Ce(1-(e-t.y0)/.3),s=o<-.2?147:o<.55?225:247;return s-(s-121)*a*a}function lr(t,e,o){e.attributes.normal||e.computeVertexNormals();const a=e.attributes.position.array,s=e.attributes.normal.array,i=new Uint8Array(e.attributes.position.count),f=nr(t,a),d=[];for(const r of t){const c=f[r.pieceId],n=r.start,u=n+r.count;if(r.aoRole==="snow")for(let l=n;l<u;l++)i[l]=s[l*3+1]<-.15?165:246;else if(c.kind==="edge")sr(i,a,s,n,u,c);else if(c.stair)rr(i,a,s,n,u,r);else{d.length&&(d.length=0);for(const l of c.nearby)Ma(r.box,l)&&d.push(l);if(!d.length&&(r.aoRole==="slab"||r.aoRole==="seal"||r.aoRole==="bed")){i.fill(r.aoRole==="bed"?146:250,n,u);continue}for(let l=n;l<u;l++){const p=l*3,h=a[p],m=a[p+1],b=a[p+2],y=s[p+1];let v;c.wall?v=ir(c,h,m,b,s[p],y,s[p+2]):c.prop?v=cr(c,m,y):r.aoRole==="bed"||!r.aoRole&&c.y1-m>.0045?v=146:v=250,d.length&&y>-.5&&(v=ar(d,h,m,b,s[p],y,s[p+2],v)),i[l]=Math.max(J0,Math.round(v))}}}return i}function fr(t,e){return e.setAttribute("pigment",new Gt(lr(t,e),1,!0)),e.userData.baked=!0,e.userData.proceduralAO=!0,e}const ka=new Set([5517384,8800564,9918520,7487542,11365448,9129015,6304058,9721144,7815734,9064248,9983810,3875353,9064768,3880274,8933447,2760742,8738111]),za=new Set([15053704,15058614,15841676,16763537,14917240,16774091]),wn=new Set([9425908,11066610,9682908,10997222,8696531,11126236,14218495,8308991,13033712,11126492,14546687,6921411,2974864,5807048]),Sa=new Set([10114100,12087356,14522451,11623221,16757831,16767623,4416635,3227732,11452609,4411747,12418371,2902627]),yn={leather:0,steel:1,wood:2,skin:3,cloth:4,ice:5,brass:6,bone:7},ur=new Set([12354888,15842919,12620358,12950352,12618308,11565628,13867592,15315039,16767623,16757831,11623221,12418371,8014374,14522451,10114100,12087356]),dr=new Set([5584705,3417913,2300715,7622724,8738111,11764053,9593929,10055755,6962476,9524536,10182711,2759972,2760999,1971740,5714746,7423029,9983810,8477778,9529680,8472370]),hr=new Set([15259306,14666663,11576467,15983293]),pr=new Set([9425908,11066610,15004667,2266516,3778987,9682908,10997222]);function mr(t,e,o){return o&&o in yn?yn[o]:ur.has(t)?6:pr.has(t)?5:e||Sa.has(t)?1:hr.has(t)?7:dr.has(t)?0:ka.has(t)?2:za.has(t)?3:4}const qt=[new B,new B,new B],Mn=new B,kn=new B,It=new B;function gr(t,e,o=!1,a=!1,s=!1,i=null,f=!1){const d=t.attributes.position,r=new Uint8Array(d.count*4);if(s){r.fill(255);const b=!o&&wn.has(e)?5:6;for(let y=3;y<r.length;y+=4)r[y]=b;t.setAttribute("edgeD",new Gt(r,4,!0));return}const c=fa&&o,n=c?mr(e,a,i):a||Sa.has(e)?1:ka.has(e)?2:za.has(e)?3:wn.has(e)?5:o||e===3108723||e===14207392?4:0;n===2&&t.computeBoundingBox();const u=n===2?t.boundingBox.getSize(new B):null,l=new Map,p=new Map,h=[],m=o?2:8;for(let b=0;b<d.count;b+=3){for(let C=0;C<3;C++){const g=qt[C].fromBufferAttribute(d,b+C),x=Math.imul(Math.round(g.x*1e5),73856093)^Math.imul(Math.round(g.y*1e5),19349663)^Math.imul(Math.round(g.z*1e5),83492791);l.has(x)||l.set(x,l.size),h[C]=l.get(x)}Mn.subVectors(qt[1],qt[0]),kn.subVectors(qt[2],qt[0]),It.crossVectors(Mn,kn);const y=It.length();It.normalize();const v=Math.abs(It.x),M=Math.abs(It.y),S=Math.abs(It.z),k=M>Math.max(v,S)?0:v>S?1:2;if(f){for(let C=0;C<3;C++){const g=(b+C)*4;r[g]=r[g+1]=r[g+2]=255,r[g+3]=n+8*k}continue}for(let C=0;C<3;C++){const g=(C+1)%3,x=(C+2)%3,w=Math.min(h[g],h[x])*d.count+Math.max(h[g],h[x]),z=p.get(w),$=b*4+C,D=c?n===4||n===3?.62:n===0||n===7?.8:.9:n===4||n===3?.59:.912;if(z&&It.dot(z.normal)>D)for(let L=0;L<12;L+=4)r[$+L]=r[z.offset+L]=255;else{const L=y/(qt[g].distanceTo(qt[x])||1);r[$+4*C]=Math.min(255,Math.round(255*Math.sqrt(L/m))),z||p.set(w,{offset:$,normal:It.clone()})}const P=u&&(k===0?u.x>u.z:k===1?u.z>u.y:u.x>u.y);r[(b+C)*4+3]=n+8*k+(P?32:0)}}t.setAttribute("edgeD",new Gt(r,4,!0))}function xr(t,e,o,a=null){const s=t.attributes.position.count,i=new Float32Array(s*4);if(e&&e.weights&&(e.rgb||e.color!=null)){const f=e.rgb??(o?o(e.color).color.toArray():[e.color.r,e.color.g,e.color.b]),d=e.weights,r=a&&a.count===s&&d.length!==s;for(let c=0;c<s;c++){const n=r?a.getX(c):c,u=n<d.length?d[n]:0,l=c*4;i[l]=f[0],i[l+1]=f[1],i[l+2]=f[2],i[l+3]=u}}t.setAttribute("aBlend",new Gt(i,4))}const br={};function vr(t,e=!1){if(!_e)return t;if(t.userData.proceduralAO&&t.attributes.pigment)return t.userData.baked=!0,t;const{array:o,count:a}=t.attributes.position;let s=e?1:0;const i=Math.max(1,Math.floor(o.length/256));for(let c=0;c<o.length;c+=i)s=Math.imul(s^Math.round(o[c]*1e3),16777619);const f=(e?"a":"s")+a+"-"+(s>>>0);t.userData.bake=f;const d=new Uint8Array(a),r=br[f];if(t.userData.baked=!!r,r){const c=atob(r);for(let n=0;n<a;n++)d[n]=c.charCodeAt(n)}else d.fill(255);return t.setAttribute("pigment",new Gt(d,1,!0)),t}const wr=`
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
`,yr=`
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
`,La=128,Mr=.36,kr=[.48,.86],zr=.42,zn=.88,Sr=[.72,.94,1],Sn=.5,Lr=[.14,.66,.78],$r=3,Cr=.35,Ar=.34,Ze=t=>t<0?0:t>1?1:t,po=(t,e,o)=>{const a=Ze((o-t)/(e-t));return a*a*(3-2*a)},ee=(t,e,o)=>t+(e-t)*o;function Pr(t,e,o,a){const i=(((Math.imul(o+17,374761393)^Math.imul(a+31,668265263))>>>0&255)/255-.5)*.018,f=Math.sin(t*11.5+e*4.2)*.032,d=Math.cos(t*23-e*15.5)*.018;return f+d+i}function Dr(t=La){const e=new Uint8Array(t*t*4),o=[.16,.34,.52],a=[.44,.76,.94],s=[.8,.94,.99];for(let f=0;f<t;f++){const d=(f+.5)/t*2-1;for(let r=0;r<t;r++){const c=(r+.5)/t*2-1,n=Pr(c,d,r,f),u=d*.78-c*.48+n,l=po(-.04,.05,u),p=po(.32,.41,u),h=Math.hypot((c+.36)*1.15,(d-.46)*1.55),m=po(.34,.18,h+n*.6),b=Math.max(p,m);let y=ee(o[0],a[0],l),v=ee(o[1],a[1],l),M=ee(o[2],a[2],l);y=ee(y,s[0],b),v=ee(v,s[1],b),M=ee(M,s[2],b);const S=(f*t+r)*4;e[S]=Math.round(Ze(y)*255),e[S+1]=Math.round(Ze(v)*255),e[S+2]=Math.round(Ze(M)*255),e[S+3]=255}}const i=new jo(e,t,t,_s,Ts);return i.wrapS=i.wrapT=Rs,i.minFilter=ea,i.magFilter=oa,i.generateMipmaps=!0,i.needsUpdate=!0,i}let Fr=null;function _r(){return Fr??=Dr(La)}const Tr={value:1},Rr={value:new URLSearchParams(globalThis.location?.search).get("sss")==="0"?0:1};function $a(t){const e=Math.max(1,t?.exposure??1),o=Math.max(1,...t?.tint??[1,1,1]),a=Math.min(1,...t?.gamma??[1,1,1]),s=(t?.bloom??0)*4,i=(t?.warmAmount??0)*.5,f=Math.min(zn-.1,.78),d=Math.pow(Math.max(.1,f-i)/o,1/a),r=Math.max(.45,Math.min(.95,d/e-s));return{lumaCap:Math.min(r,zn*.94/e),peakCap:r}}const Ir=`
vec2 folds=abs(fract(vec2(dot(shardUV,vec2(.79,.38)),dot(shardUV,vec2(-.41,1.13))))-.5);
float fault=folds.x+.43*folds.y-.35;
float branch=abs(folds.y-.21+.57*fault);
float vein=max(1.-smoothstep(.006,.065,abs(fault)),
(1.-smoothstep(.0,.047,branch))*(1.-smoothstep(.02,.23,abs(fault))));
float facet=smoothstep(-.04,.04,fault)*(.5+.5*smoothstep(.17,.25,folds.y));
vec3 throughIce=mix(vec3(.07,.32,.29),vec3(.49,.91,.88),facet);
throughIce=mix(throughIce,vec3(.95,1.,1.),vein);
float scatter=min(1.,.22+.65*wrapSide+.75*backTrans+.34*facet+.56*vein);`;function Br({ink:t=!1,grade:e}={}){const[o,a,s]=Lr,i=t?"*(1.-clamp(creaseDark,0.,.8))":"",f=(1+Sn).toFixed(2),d=`
float sssNdl=dot(N,L);
float sssWrapL=clamp((sssNdl+${Sn.toFixed(2)})/${f},0.,1.);
float wrapSide=clamp(sssWrapL-max(sssNdl,0.),0.,1.);
float edgeDist=min(bevel.x,min(bevel.y,bevel.z));
float thinEdge=1.-smoothstep(0.,.38,edgeDist);
float thickness=.35+.65*thinEdge;
float backDot=clamp(dot(V,-normalize(L+N*${Cr.toFixed(2)})),0.,1.);
float backTrans=backDot>1e-4?pow(backDot,${$r.toFixed(2)}):0.;
vec2 shardUV=paintUV.xy*vec2(2.65,1.72);
${Ir}
vec3 innerIce=outgoingLight*throughIce+vec3(${o.toFixed(2)},${a.toFixed(2)},${s.toFixed(2)})*scatter*${Ar.toFixed(2)};
outgoingLight=mix(outgoingLight,innerIce,thickness*(.45+.55*ao)${i});`;if(!e)return`
        if(iceSss>.5&&up<.97){${d}
        }`;const{lumaCap:r,peakCap:c}=$a(e);return`
      if(ice&&iceLight>.5&&iceSss>.5&&up<.97){${d}
float iceLum=dot(outgoingLight,vec3(.22,.70,.08));
float icePeak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float iceScale=min(1.,min(${r.toFixed(4)}/max(iceLum,1e-4),${c.toFixed(4)}/max(icePeak,1e-4)));
outgoingLight*=iceScale;
}`}function Ln({ink:t=!1,grade:e}={}){const[o,a]=kr,[s,i,f]=Sr,{lumaCap:d,peakCap:r}=$a(e),c=t?"*(1.-clamp(creaseDark,0.,.8))":"";return`
if(ice&&iceLight>.5&&(iceGloss>.5||iceSss>.5)){
if(iceGloss>.5){
vec3 nView=normalize((viewMatrix*vec4(N,0.)).xyz);
vec3 mc=texture2D(iceMatcap,clamp(nView.xy*.5+.5,.01,.99)).rgb;
float fStep=smoothstep(${o.toFixed(2)},${a.toFixed(2)},1.-clamp(dot(N,V),0.,1.));
float iceVis=(.45+.55*ao)*(.40+.60*lit)${c};
outgoingLight=mix(outgoingLight,mc,${Mr.toFixed(2)}*iceVis);
outgoingLight+=vec3(${s.toFixed(2)},${i.toFixed(2)},${f.toFixed(2)})*fStep*${zr.toFixed(2)}*(.45+.55*ao)*(.55+.45*lit)${c};
        }${Br({ink:t})}
float iceLum=dot(outgoingLight,vec3(.22,.70,.08));
float icePeak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float iceScale=min(1.,min(${d.toFixed(4)}/max(iceLum,1e-4),${r.toFixed(4)}/max(icePeak,1e-4)));
outgoingLight*=iceScale;
}`}const Ur={value:pn==="a"?0:pn==="c"?2:1},$n=.1,Er=.45,Vr=gt?`
if(tag<.5 && N.y>.52){
float worn=smoothstep(.32,.67,daub.r+.24*(chip.r-.5));
float polish=smoothstep(.48,.69,daub.g+.16*(chip.g-.5))*worn;
vec3 tint=mix(vec3(${gt.stone}),vec3(1.),fireLift);
base*=mix(.76,1.21,worn)*tint;
base+=polish*ao*mix(vec3(${gt.shade}),vec3(${gt.glint})*.11,fireLift);
      }`:"",Wr=V.map==="ice_dungeon"?`
vec3 rime=base*coverRatio+vec3(.032,.073,.094)*ao*(.5+chip.r);
base=mix(base,min(rime,vec3(.23,.35,.45)),hBlend);
base+=vec3(.034,.063,.074)*lip*ao;`:V.map==="lava_dungeon"?`
float heat=smoothstep(.46,.70,vBlend.a+drift+.8*(daub.r-.5));
base=mix(base,base*coverRatio*.78,hBlend);
base+=vec3(.56,.081,.008)*heat*slabEdge*slabEdge*hBlend*(.35+.9*chip.r);
base+=vec3(.032,.021,.016)*lip*ao;`:`
vec3 damp=base*mix(vec3(1.),coverRatio,.72);
float moss=smoothstep(.95,1.32,coverRatio.g/max(.1,coverRatio.r));
damp+=mix(vec3(.013,.008,.004),vec3(.011,.039,.018),moss)*ao*(.6+chip.r);
base=mix(base,damp,hBlend)+vec3(.016,.024,.008)*lip*ao;`,Cn=`
if(vBlend.a>0.004){
float joint=min(bevel.x,min(bevel.y,bevel.z));


vec2 gust=abs(fract(mat2(.46,-.32,.26,.81)*paintUV.xy+daub.rb*.24)-.5);
float drift=dot(gust-vec2(.30),vec2(.60,.38));
float slabEdge=1.-smoothstep(0.,.11+.11*vBlend.a,joint);
float relief=.5+1.65*(daub.r-.5)+.62*(chip.r-.5);
float heightMask=mix(relief,slabEdge,${Er.toFixed(2)})+drift;
float hBlend=smoothstep(1.-vBlend.a-${$n.toFixed(2)},1.-vBlend.a+${$n.toFixed(2)},heightMask);
float lip=4.*hBlend*(1.-hBlend)*smoothstep(.36,.63,daub.g);
vec3 coverRatio=clamp(vBlend.rgb/max(diffuseColor.rgb,vec3(.04)),vec3(.25),vec3(2.5));
${Wr}
      }`;function Nr(){const e=new Float32Array(262144);let o=764;function a(){return o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296}const s=(d,r)=>(d&511)+512*(r&511);for(const[d,r,c]of[[380,42,.18],[1650,17,.15],[4900,7,.113],[18e3,2,.093]])for(let n=0;n<d;n++){const u=a()*512|0,l=a()*512|0,p=(a()-.5)*c,h=r*(.45+.55*a()),m=a()*.67-.52;for(let b=-Math.ceil(h);b<h;b++){const y=h*(.28-.18*Math.abs(b/h));for(let v=-Math.floor(y);v<=y;v++){const M=s(u+b,l+v+Math.round(b*m));e[M]=e[M]*.87+p*(1-.54*Math.abs(v/y))}}}const i=new Uint8ClampedArray(512*512*4);for(let d=0;d<e.length;d++){const r=d%512,c=d>>9;i.set([128+e[d]*505,128+488*(e[s(r+1,c)]-e[d]),128+488*(e[s(r,c+1)]-e[d]),255*a()],d*4)}const f=new jo(new Uint8Array(i.buffer),512,512);return f.wrapS=f.wrapT=Is,f.minFilter=ea,f.magFilter=oa,f.generateMipmaps=!0,f.needsUpdate=!0,f}let Or;function Gr(){return V.map==="dungeon"?`
outgoingLight+=diffuseColor.rgb*vec3(.074,.104,.151)*ao*(1.-.52*contrast)
+vec3(.004,.006,.011)*up*(1.-.48*contrast);`:V.map==="lava"?`

vec3 fill=vec3(.072,.073,.089)*(.46+.54*up)*ao*(1.-smoothstep(.055,.245,lum));
float ash=1.-contrast/1.5;
outgoingLight+=fill*mix(vec3(.06,.025,.18),vec3(1.),ash*ash);
outgoingLight+=contrast*diffuseColor.rgb*vec3(.06,.036,.082)*ao;`:`

outgoingLight+=contrast*vec3(.006,.009,.017)*ao*(1.-smoothstep(.0,.11,lum));`}function jr(){const t=V.map==="dungeon",e=V.map==="lava_dungeon"||V.map==="ice_dungeon";return`
vec3 shIrr=evalProbeSH(N)*uProbeOn;
vec3 shUnder=shIrr*fresnel*max(0.,-N.y)*(.32+.36*ao);
${t?"outgoingLight=outgoingLight*1.47+diffuseColor.rgb*(vec3(.04,.045,.055)+shIrr*.90)+vec3(.012,.022,.042)*up*uProbeOn+shUnder;":e?`outgoingLight=outgoingLight*${tt?"1.16":"1.46"}+diffuseColor.rgb*(${tt?"vec3(.03,.035,.04)":"vec3(.04,.045,.055)"}+shIrr*.90)+vec3(.010,.016,.028)*up*uProbeOn+shUnder;`:"outgoingLight+=diffuseColor.rgb*shIrr*.75+shUnder*.6;"}
outgoingLight+=evalPracticalLights(vWorldPos,N,V,diffuseColor.rgb);
{
float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float over=max(0.,peak-.86);
if(over>0.) outgoingLight*=1.-over*over/((over+.28)*peak);
}`}const An=`
float top=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float over=max(0.,top-.76);
outgoingLight*=1.-min(1.,contrast)*over*over/((over+.24)*max(.76,top));`,Ca=`
#ifdef LIVE_CONTRAST
uniform float contrast;
#else
const float contrast=${U.contrast.toFixed(6)};
#endif
`,$e=new Set;function qr(t){if($e.size){$e.add(t);for(const e of $e)e.defines={...e.defines,LIVE_CONTRAST:1},e.needsUpdate=!0;$e.clear()}}function Yr(){const t=V.map==="dungeon",e=V.map==="lava_dungeon",o=V.map==="ice_dungeon";return`
float tag=paintUV.z;
bool leather=tag<.5,steel=abs(tag-1.)<.1,wood=abs(tag-2.)<.1,skin=abs(tag-3.)<.1;
bool cloth=abs(tag-4.)<.1,ice=abs(tag-5.)<.1,brass=abs(tag-6.)<.1,bone=tag>6.5;
float optA=1.-clamp(charStyle,0.,1.);
float optB=1.-abs(charStyle-1.);
float optC=clamp(charStyle-1.,0.,1.);
vec3 N=inverseTransformDirection(normal,viewMatrix);
vec3 V=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
vec3 L=normalize(${J?tt?"vec3(-23.,25.,8.)":"vec3(-20.,24.,9.)":"vec3(-17.,35.,11.)"});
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
float grain=${J?"(daub.x-.5)*1.15+(chip.x-.5)*.22":"(daub.x-.5)*1.47+(chip.x-.5)*.73+(chip.a-.5)*.12"};
float bumpScale=(optA*.11+optB*.18+optC*.14)*${J?".52":"1."};
vec2 bump=(daub.gb-.5)*bumpScale+(chip.gb-.5)*(bumpScale*${J?".25":".56"});
if(skin) bump*=.24;
else if(ice||brass||steel) bump*=.62;
N=normalize(N+vec3(bump.x,bump.y,-bump.x));
float matDye=skin?.12:(steel||brass)?.40:ice?.34:(cloth||leather||wood)?.66:.46;
float dye=matDye*(optA*.72+optB*1.08+optC*.88);
base*=1.+dye*(grain*.90+dot(N,L)*.14);
vec3 warmChip=brass?vec3(.13,.09,.025):leather?vec3(.12,.068,.026):vec3(.10,.058,.021);
vec3 coolChip=ice?vec3(.025,.06,.095):vec3(.020,.034,.058);
base+=dye*(warmChip*max(grain,0.)+coolChip*max(-grain,0.))*(.42+lum);

float aoFloor=${J?"(optA*.18+optB*.12+optC*.08)":"(optA*.30+optB*.20+optC*.11)"}-(optA*.04+optB*.035+optC*.025)*contrast;
float ao=mix(aoFloor,1.,smoothstep(.03,.94,bevel.w));
vec3 aoTint=mix(${J?"vec3(.52,.62,.86)":"vec3(.72,.80,1.)"},vec3(1.),ao);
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
${J?`

float actorShadow=1.-smoothstep(.06,.48,dot(reflectedLight.directDiffuse,vec3(.25,.62,.13)));
if(!skin){
float seamInk=cut*(.55+.45*actorShadow)*(1.-.55*sunFace*up)*((steel||brass)?.46:.38);
base=mix(base,vec3(.020,.024,.038),clamp(seamInk,0.,.66));
}`:""}
vec3 specAndEdge=lit*ao*(edge*band+rim+glint)*.84;
vec3 shIrr=evalProbeSH(N)*uProbeOn;
vec3 shUnder=shIrr*pow(1.-clamp(dot(N,V),0.,1.),3.2)*max(0.,-N.y)*(.36+.42*ao);
${J&&(e||o)?`

float tightRim=pow(1.-clamp(dot(N,V),0.,1.),3.6);
vec3 coolRim=vec3(.56,.82,1.)*tightRim*(.32+.68*up)*(ice?.56:steel?.34:.22);
vec3 frostPop=ice?vec3(.16,.44,.60)*(.42+.58*fresnel):vec3(0.);
outgoingLight=base*${tt?".92":"1.28"}+diffuseColor.rgb*(${tt?"vec3(.025,.035,.05)":"vec3(.035,.042,.058)"}+shIrr*.85)+vec3(.010,.018,.034)*up*uProbeOn+specAndEdge*.96+coolRim+shUnder+frostPop;`:t?"outgoingLight=base*1.36+diffuseColor.rgb*(vec3(.035,.045,.060)+shIrr*.90)+vec3(.012,.022,.042)*up*uProbeOn+specAndEdge*.92+shUnder;":"outgoingLight=base+diffuseColor.rgb*shIrr*.65+specAndEdge+shUnder*.5;"}
      ${V.map==="lava"?"outgoingLight+=vec3(.14,.21,.34)*fresnel*(.35+.65*up)*(optB*.45+optC*.75);":""}
outgoingLight+=evalPracticalLights(vWorldPos,N,V,diffuseColor.rgb);
{
float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float over=max(0.,peak-.86);
if(over>0.) outgoingLight*=1.-over*over/((over+.28)*peak);
}
#include <opaque_fragment>`}function Kr(){const t=V.map==="dungeon",e=V.map==="lava_dungeon",o=V.map==="ice_dungeon";return`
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
${t?"outgoingLight=base*1.58+diffuseColor.rgb*(vec3(.04,.045,.055)+shIrr)+vec3(.012,.020,.038)*up*uProbeOn+extra*lit*.85+shUnder;":e||o?`outgoingLight=base*${tt?"1.16":"1.46"}+diffuseColor.rgb*(${tt?"vec3(.03,.035,.04)":"vec3(.04,.045,.055)"}+shIrr)+vec3(.010,.016,.028)*up*uProbeOn+extra*lit*.85+shUnder;`:"outgoingLight=base+diffuseColor.rgb*shIrr*.80+extra*lit+shUnder*.85;"}
      ${V.map==="lava"?"outgoingLight+=vec3(.14,.21,.34)*smoothstep(.55,.8,fresnel)*(.35+.65*up)*.5;":""}
outgoingLight+=evalPracticalLights(vWorldPos,N,V,diffuseColor.rgb);
{
float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
float over=max(0.,peak-.86);
if(over>0.) outgoingLight*=1.-over*over/((over+.28)*peak);
}
#include <opaque_fragment>`}function Xr(t,e){$e.add(t);const o=t.onBeforeCompile,a=!!(e&&fa),s=a&&e0,i=!e&&V.map==="dungeon",f=i&&vt.name!=="phone",d=f?"stoneDaub":"texture2D",r=i?"base*=stoneVisibility(N,L,daub);":"",c=()=>!!globalThis.__GILT_ICE_GLOSS__||!!globalThis.document?.body?.hasAttribute("data-ice-studio"),n=()=>!e&&(V.map==="ice"||V.map==="ice_dungeon"||$t.map==="ice"||c()),u=V.map==="lava"?"vec3(.21,.31,.02)":"vec3(.19,.14,.045)";e&&!t.userData.actorLighting&&a0(t,s0()),t.customProgramCacheKey=()=>"brush/"+e+"/"+V.map+(s?"/v3":a?"/v2":"")+(J?"/ink":"")+(tt?"/day":"")+(e?"/pl"+r0:"")+(n()?"/icegloss":""),t.onBeforeCompile=function(l,p){const h=n();if(e||o.call(t,l,p),l.uniforms.contrast=ua,l.uniforms.brush={value:Or??=Nr()},a&&(l.uniforms.charStyle=Ur),e){const b=this?.userData?.actorLighting??t.userData.actorLighting;l.uniforms.uProbeSH=b.uProbeSH,l.uniforms.uProbeOn=b.uProbeOn,i0(l.uniforms,b)}h&&(l.uniforms.iceMatcap={value:_r()},l.uniforms.iceLight=Xo,l.uniforms.iceGloss=Tr,l.uniforms.iceSss=Rr);const m=`varying vec4 bevel; varying vec3 paintUV;${e?"":" varying vec4 vBlend;"}
`;l.vertexShader=`attribute vec4 edgeD; attribute float pigment;${e?"":" attribute vec4 aBlend;"}
`+m+l.vertexShader.replace("#include <begin_vertex>",`
#include <begin_vertex>
bevel=vec4(edgeD.xyz*edgeD.xyz*${e?"2.":"8."},pigment);
      ${e?"":"vBlend=aBlend;"}
float code=floor(edgeD.w*255.+.5);
bool across=code>=32.;
if(across)code-=32.;
vec2 planar=code<8.?position.xz:code<16.?position.zy:position.xy;
float kind=mod(code,8.);
if(kind==2.)planar=(across?planar.yx:planar)*vec2(2.65,.61);
paintUV=vec3(planar*${e?"2.4":".84"},kind);
      `),e&&(l.vertexShader=c0(l.vertexShader)),s&&(l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 trueNormal=normal;
normal=normalize(mix(normal,normalize((viewMatrix*vec4(-.25,1.,.16,0.)).xyz),.78));`)),l.fragmentShader=m+(e?l0+f0:"")+(i?yr:"")+(f?wr:"")+`uniform sampler2D brush; ${a?"uniform float charStyle; ":""}${h?"uniform sampler2D iceMatcap; uniform float iceLight,iceGloss,iceSss; ":""}${Ca}
`+l.fragmentShader.replace("#include <opaque_fragment>",s?Kr():a?Yr():J&&!e?`
float tag=paintUV.z;
bool steel=abs(tag-1.)<.1,wood=abs(tag-2.)<.1,skin=abs(tag-3.)<.1;
bool cloth=abs(tag-4.)<.1,ice=abs(tag-5.)<.1,inlay=tag>5.5;
vec3 N=inverseTransformDirection(normal,viewMatrix);
vec3 V=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
vec3 L=normalize(${tt?"vec3(-23.,25.,8.)":"vec3(-20.,24.,9.)"});
float up=N.y*.5+.5;
float sunFace=clamp(dot(N,L),0.,1.);

outgoingLight+=contrast*(${tt?".32":".10"}*reflectedLight.directDiffuse-reflectedLight.indirectDiffuse*${tt?"vec3(.16,.10,.01)":"vec3(.24,.22,.08)"});
float directLum=dot(reflectedLight.directDiffuse,vec3(.25,.62,.13));

float sunRatio=directLum/max(.12,sunFace);
float inCastShadow=smoothstep(.08,.28,sunFace)*(1.-smoothstep(.08,.48,sunRatio));
float fireLift=clamp(inkLamp*.95,0.,1.);
float shadowMask=clamp(max(1.-smoothstep(.02,.45,directLum*1.3),inCastShadow),0.,1.)*(1.-fireLift*.85);
float lum=dot(outgoingLight,vec3(.22,.70,.08));
vec3 base=mix(outgoingLight,vec3(lum),max(0.,.08-.06*contrast));
if(steel) base/=1.+.32*lum;

vec3 shTint=${tt?"vec3(.25,.35,.58)":"vec3(.18,.22,.34)"};
vec3 litTint=${tt?"vec3(1.16,1.11,1.01)":"vec3(1.)"};
      base*=mix(litTint,shTint,shadowMask);
      // Extra crisp deepening specifically inside cast shadow cores on floors & stairs.
      base*=1.-inCastShadow*(1.-fireLift*.85)*${tt?".22":".18"};

vec4 daub=${d}(brush,paintUV.xy*.85);
      ${r}
vec4 chip=texture2D(brush,paintUV.xy*2.1+vec2(.24));
float grain=(daub.x-.5)*1.12+(chip.x-.5)*.22;
vec2 bump=(daub.gb-.5)*.085+(chip.gb-.5)*.022;
N=normalize(N+vec3(bump.x,bump.y,-bump.x));
float dye=.42*(inlay?.28:1.);
base*=1.+dye*(grain*.90+dot(N,L)*.14);

base+=dye*(vec3(.075,.044,.018)*max(grain,0.)+vec3(.014,.024,.042)*max(-grain,0.))*(.28+lum);

float ao=inlay?1.:mix(.08-.02*contrast,1.,pow(smoothstep(.03,.94,bevel.w),1.36));
base*=mix(${tt?"vec3(.30,.40,.62)":"vec3(.24,.30,.46)"},vec3(1.),ao)*ao;
base*=.80+.28*up;

vec2 hUV=paintUV.xy*2.5;
float rotA=hUV.x*.78+hUV.y*.62+(daub.x-.5)*.32;
float fw=fwidth(rotA);
float hatchAA=1.-smoothstep(.26,.72,fw);
float lineA=smoothstep(.76,.92,abs(sin(rotA*3.14159)))*hatchAA;
float vertShadow=shadowMask*(1.-smoothstep(.45,.82,up));
base*=1.-lineA*vertShadow*(inlay?.0:.14);
${Cn}
      ${Vr}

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
vec3 glint=mix(vec3(.88,.93,1.),${gt?`vec3(${gt.glint})`:"vec3(1.,.74,.38)"},clamp(inkLamp*1.1,0.,1.))*shine*(steel?.76:wood?.08:ice?.22:.024);
vec3 rim=vec3(.44,.64,.88)*fresnel*(steel?.38:cloth?.16:ice?.24:.055);
float hiW=.019*(steel?.8:1.)*(1.-.15*contrast);
float hiFoot=max(hiW,min(.10,fwidth(dist)));
float hiCut=(1.-smoothstep(0.,hiFoot,dist))*hiW/hiFoot;
float wear=.64+.52*grain;
vec3 edge=mix(vec3(.56,.70,.88),${gt?`vec3(${gt.glint})`:"vec3(1.,.76,.42)"},clamp(inkLamp*1.3+(1.-up)*.2,0.,1.));
float band=hiCut*wear*(steel?.42:wood?.088:cloth?.06:.14)*(.28+.72*up)*(.25+.75*sunFace);
outgoingLight=base+lit*ao*(edge*band+rim+glint)*.84;

outgoingLight+=${gt?`vec3(${gt.shade})`:"vec3(.018,.024,.038)"}*(.45+.55*up)*ao*(1.-smoothstep(.02,.20,lum));
      ${gt?`

outgoingLight+=lampTint*ao*(.025+.07*up)*inkLamp/(1.+inkLamp);`:""}
      ${h?Ln({ink:!0,grade:U.grade}):""}
      ${An}
      #include <opaque_fragment>`:`
float tag=paintUV.z;
bool steel=abs(tag-1.)<.1,wood=abs(tag-2.)<.1,skin=abs(tag-3.)<.1;
bool cloth=abs(tag-4.)<.1,ice=abs(tag-5.)<.1,inlay=tag>5.5;
vec3 N=inverseTransformDirection(normal,viewMatrix);
vec3 V=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
vec3 L=normalize(vec3(-17.,35.,11.));
float up=N.y*.5+.5;

${e?"":`outgoingLight+=contrast*(.09*reflectedLight.directDiffuse-
reflectedLight.indirectDiffuse*${u});`}
float lum=dot(outgoingLight,vec3(.22,.70,.08));
vec3 base=mix(outgoingLight,vec3(lum),skin?.04:max(0.,.105-.095*contrast));
if(steel) base/=1.+.36*lum;
vec4 daub=${d}(brush,paintUV.xy);
      ${r}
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
${e?"":Cn}
float fresnel=pow(1.-clamp(dot(N,V),0.,1.),3.);
float shine=pow(max(0.,dot(N,normalize(L+V))),steel?42.+18.*contrast:wood?19.:9.);
float lit=clamp(lum*4.+.31,.28,1.);
vec3 glint=vec3(1.,.88,.69)*shine*(steel?.78:wood?.081:ice?.21:.018);
vec3 rim=vec3(.48,.72,.91)*fresnel*(steel?.4:cloth?.16:ice?.26:.053);

float dist=min(bevel.x,min(bevel.y,bevel.z));
float width=${e?".008":".026"}*(steel?.8:1.)*(1.-.19*contrast);
float footprint=max(width,min(.12,fwidth(dist)));
float cut=(1.-smoothstep(0.,footprint,dist))*width/footprint;
float wear=.675+.56*grain;
vec3 edge=mix(vec3(.50,.73,1.),vec3(1.,.88,.62),up);
float band=cut*wear*(steel?.42:skin?.004:cloth?.066:wood?.074:.132);
outgoingLight=base+lit*ao*(edge*band*(.45+.64*up)+rim+glint)*.84;
${e?jr():Gr()}
      ${h?Ln({ink:!1,grade:U.grade}):""}
      ${e?"":An}
      #include <opaque_fragment>`),!e&&(V.map==="ice"||V.map==="ice_dungeon")&&E0(l,vt.name==="phone"),i&&j0(l,vt.name==="phone")}}const Jr=`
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
`,Qr=.65,Zr=.24,Co=8,en=V.map==="dungeon",Aa={value:new B(.4104,0,.9119)},Pa={value:new B(-.6732,.6746,.3029)},Da={value:Qr},Fa={value:Zr},ao={value:0},Ao={value:0},_a={value:Array.from({length:Co},()=>new De(0,0,0,0))},Hr=new B(-20,24,9).normalize();let ti=!1;function ei(){ao.value=0}function oi(t){ei()}function ni(){return{mapEnabled:en,configured:ti,active:ao.value>0,strength:ao.value,pitch:Da.value,barFill:Fa.value,count:Ao.value,sunDir:Hr.toArray(),u:Aa.value.toArray(),v:Pa.value.toArray(),apertures:_a.value.slice(0,Ao.value).map(t=>t.toArray())}}const Ta={value:40},ai=`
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


float radius=clamp(gap/max(1.,count)*79.5*${J?".0020":".007"}/40.*wide,texel.x*${J?"1.05":"1.12"},${J?".00105":".003"}*wide);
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
${J?"shadow=smoothstep(.16,.84,shadow);":""}
  }
`,si=en?`
varying vec3 vSunWorldPos;
uniform vec3 goboU;
uniform vec3 goboV;
uniform float goboPitch;
uniform float goboBarFill;
uniform float goboStrength;
uniform int goboCount;
uniform vec4 goboApertures[${Co}];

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
for ( int i = 0; i < ${Co}; i++ ) {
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
`:"",Ra=Go.shadowmap_pars_fragment.replace(/(#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \))[^]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`$1
`+ai+`
`).replace("float getShadow(",`uniform float sunSpan;
	float getShadow(`),ri=si+Ra,Ia=/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap\[ i \][^?]*?\)) : 1\.0;/,ii=Go.lights_fragment_begin.replace(Ia,"directLight.color *= ( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) ? $1 : 1.0;"),ci=Go.lights_fragment_begin.replace(Ia,"{ float sunGobo = getSunGobo( vSunWorldPos ); directLight.color *= ( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) ? ( $1 * sunGobo ) : 1.0; }"),Pn=new WeakSet;function li(t,{gobo:e=!1}={}){if(Pn.has(t))return;Pn.add(t);const o=!!(e&&en),a=t.customProgramCacheKey();t.customProgramCacheKey=()=>a+"/soft-sun"+(J?"-ink":"")+(o?"-gobo":"");const s=t.onBeforeCompile;t.onBeforeCompile=function(i,f){s.call(this,i,f),i.uniforms.sunSpan=Ta,o&&(i.uniforms.goboU=Aa,i.uniforms.goboV=Pa,i.uniforms.goboPitch=Da,i.uniforms.goboBarFill=Fa,i.uniforms.goboStrength=ao,i.uniforms.goboCount=Ao,i.uniforms.goboApertures=_a,i.vertexShader=`varying vec3 vSunWorldPos;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 sunGoboWp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
sunGoboWp = instanceMatrix * sunGoboWp;
#endif
vSunWorldPos = ( modelMatrix * sunGoboWp ).xyz;`)),i.fragmentShader=i.fragmentShader.replace("#include <shadowmap_pars_fragment>",o?ri:Ra).replace("#include <lights_fragment_begin>",o?ci:ii)}}const We=new B,mo=new B,Ne=new B,Me=new B,ke=new B,go=new B,Dn=new B,xo=new B,oe=new B(0,1,0);function fi(t,e,o,a=null,{below:s=2,above:i=3,most:f=40,margin:d=1}={}){e.updateMatrixWorld();const r=e.matrixWorld.elements;go.set(r[0],r[1],r[2]),Dn.set(r[4],r[5],r[6]),ke.set(-r[8],-r[9],-r[10]),xo.set(r[12],r[13],r[14]),Ne.copy(o).normalize(),oe.crossVectors(Ne,go),oe.lengthSq()<1e-8&&oe.set(0,1,0),oe.normalize(),t.shadow.camera.up.copy(oe),We.crossVectors(oe,Ne).normalize(),mo.crossVectors(Ne,We);const c=a??xo.y+ke.y*40;let n=1/0,u=-1/0,l=1/0,p=-1/0;for(const S of[e.left,e.right])for(const k of[e.bottom,e.top])for(const C of[c-s,c+i]){Me.copy(xo).addScaledVector(go,S/e.zoom).addScaledVector(Dn,k/e.zoom),Math.abs(ke.y)>1e-4&&Me.addScaledVector(ke,(C-Me.y)/ke.y);const g=Me.dot(We),x=Me.dot(mo);n=Math.min(n,g),u=Math.max(u,g),l=Math.min(l,x),p=Math.max(p,x)}const h=Math.min(f,Math.ceil((Math.max(u-n,p-l)+2*d)/2)*2),m=h/t.shadow.mapSize.x,b=Math.round((n+u)/2/m)*m,y=Math.round((l+p)/2/m)*m;t.target.position.set(0,0,0).addScaledVector(We,b).addScaledVector(mo,y),t.position.copy(t.target.position).add(o);const v=h/2,M=t.shadow.camera;return M.right!==v&&(Object.assign(M,{left:-v,right:v,top:v,bottom:-v}),M.updateProjectionMatrix()),Ta.value=h,h}const Po=3,Te={value:null},Re=new Set;let xt=null;function ui(t){return t?t.isObject3D?{object:t}:t:null}function Ba(t,e){if(vt.name==="phone")return null;const o=Math.max(1,t|0),a=Math.max(1,e|0);return xt?(xt.width!==o||xt.height!==a)&&xt.setSize(o,a):xt=new na(o,a,{samples:0,depthBuffer:!0,stencilBuffer:!1,depthTexture:new aa(o,a)}),Te.value=xt.depthTexture,xt}function di(t){const e=ui(t);return e?(Re.add(e),()=>Re.delete(e)):()=>{}}function Ua(){for(const t of Re){if(typeof t.isActive=="function"){if(t.isActive())return!0;continue}const e=t.object;if(!(!e||!e.visible||!e.parent)&&!(e.geometry?.isInstancedBufferGeometry&&e.geometry.instanceCount<=0))return!0}return!1}function hi(t,e){const o=Math.max(1,t|0),a=Math.max(1,e|0);xt&&vt.name!=="phone"&&(xt.width!==o||xt.height!==a)&&xt.setSize(o,a);for(const s of Re)s.onResize?.(o,a)}function pi(t){return vt.name==="phone"||!Ua()?!1:!!Ba(t?.width||1,t?.height||1)}function mi(t,e,o,a){const s=Ba(o,a);if(!s)return!1;let i=t.properties.get(s);i.__webglFramebuffer||(t.setRenderTarget(s),i=t.properties.get(s)),t.setRenderTarget(null);const f=t.properties.get(e),d=Array.isArray(f.__webglFramebuffer)?f.__webglFramebuffer[0]:f.__webglFramebuffer,r=i.__webglFramebuffer;if(!d||!r)return Te.value=null,!1;const c=t.getContext(),n=c.isEnabled(c.SCISSOR_TEST);return n&&c.disable(c.SCISSOR_TEST),c.bindFramebuffer(c.READ_FRAMEBUFFER,d),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,r),c.blitFramebuffer(0,0,o,a,0,0,o,a,c.DEPTH_BUFFER_BIT,c.NEAREST),c.bindFramebuffer(c.READ_FRAMEBUFFER,null),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),n&&c.enable(c.SCISSOR_TEST),Te.value=s.depthTexture,!0}function Ea(t,e,o,a,s){const i=!!s&&Ua(),f=o.layers.mask;if(o.layers.set(0),i&&vt.name==="phone"){Te.value=null,o.layers.enable(Po),t.setRenderTarget(a),t.render(e,o),o.layers.mask=f,t.setRenderTarget(null);return}if(t.setRenderTarget(a),t.render(e,o),i){mi(t,a,a.width,a.height),t.setRenderTarget(a);const d=t.autoClear;t.autoClear=!1,o.layers.set(Po),t.render(e,o),t.autoClear=d}o.layers.mask=f,t.setRenderTarget(null)}function gi(){return{registered:Re.size,depthCopyAllocated:!!xt}}const Ie=[{id:"watch",name:"South Camp",x:0,z:24,r:10.8,guards:[["guard",.4,-3.4,18.8],["guard",1.5,3.6,19.2],["cultist",1.1,.4,16.8]]},{id:"lumber",name:"West Camp",x:-25,z:3,r:9.8,guards:[["guard",.5,-27.2,-.8],["guard",1.6,-21.8,.2],["cultist",1.2,-25.4,-2.8]]},{id:"crossroads",name:"Crossroads",x:0,z:0,r:10.6,stonePad:5.4,guards:[["guard",.4,-3.6,-2.6],["guard",1.5,3.8,-2.4],["cultist",1,0,-4.6]]},{id:"outpost",name:"East Outpost",x:25,z:2,r:10.2,guards:[["guard",.4,22.5,-1.8],["guard",1.4,27.6,-1.2],["cultist",1.1,25,-3.8]]},{id:"stronghold",name:"North Camp",x:0,z:-24,r:11.4,stonePad:6.4,guards:[["guard",.3,-4.2,-26.8],["guard",1.2,4.2,-26.6],["guard",1.9,0,-28],["cultist",.9,-2.2,-29.8],["cultist",1.6,2.4,-29.8]]}],xi=$o.map(({width:t,pts:e})=>({width:t,sections:e.slice(1).map(([o,a],s)=>{const[i,f]=e[s],d=o-i,r=a-f;return{ax:i,az:f,dx:d,dz:r,inv:1/(d*d+r*r)}})}));function on(t,e){let o=1/0;for(const a of Ie)o=Math.min(o,Math.sqrt((t-a.x)**2+(e-a.z)**2)-a.r);return o}function Va(t,e){let o=1/0;for(const{width:a,sections:s}of xi){let i=1/0;for(const{ax:f,az:d,dx:r,dz:c,inv:n}of s){const u=t-f,l=e-d,p=Math.max(0,Math.min(1,(u*r+l*c)*n));i=Math.min(i,(u-r*p)**2+(l-c*p)**2)}o=Math.min(o,Math.sqrt(i)-a)}return o}function Qt(t,e){return Math.min(on(t,e),Va(t,e))}function nn(t,e){let o=1/0;for(const a of Ie)a.stonePad&&(o=Math.min(o,Math.hypot(t-a.x,e-a.z)-a.stonePad));return o}function bi({base:t,put:e,stone:o,contact:a}){const s=ba(4491),i=Math.PI*2,f=[9673116,11843757,7830914,10001569,8749175];function d(r,c,n,u,l){t(r,c,u);const p=Math.floor(s()*f.length);for(let h=0;h<l;h++){const m=h?n*(.19+.41*s()):n,b=h?(h%2?-1:1)*(.9+.94*h)*n:0,y=h?(s()-.5)*(2.1+.55*h)*n:0,v=new Fe(m,m>.16?1:0),M=v.attributes.position;for(let S=0;S<M.count;S++){const k=M.getX(S),C=M.getY(S),g=M.getZ(S);M.setY(S,C+.21*m*Math.sin(11*k+g*27+r))}v.scale(.98+.34*s(),.33+.3*s(),.65+.45*s()),v.computeVertexNormals(),e(v,f[(p+h%2)%f.length],b,m*.094,y,o,.43*(s()-.5),s()*i,.46*(s()-.5),.14,2),m>.053&&a(b,y,m*.78)}}for(let r=0;r<850;r++){const c=(s()-.5)*76,n=(s()-.5)*76,u=Qt(c,n);u>1.82||u<-2.58||nn(c,n)<-.1||no.covers(c,n)||d(c,n,.051+s()**2*.185,s()*i,2+Math.floor(4*s()))}for(const[r,c,n,u]of[[-4.64,22.78,.24,.63],[-5.39,23.18,.1,.51],[-6.53,26.56,.21,-.3],[-3.02,28.19,.08,1.3],[-1.67,25.06,.09,-.9],[4.46,21.47,.19,-.39],[5.62,23.87,.12,-1.24],[7.66,25.69,.28,-.44],[7.81,29.49,.19,.63],[1.73,27.83,.13,-1.2],[2.33,29.86,.154,1.12],[2.21,29.24,.08,.66],[-2.24,22.83,.086,.33],[-.37,26.35,.074,.27],[-16.48,21.32,.19,-.6],[-23.96,5.74,.144,-.39],[-26.88,4.03,.115,.2],[23.6,4.51,.136,.41],[-4.24,3.82,.19,.92],[4.97,3.59,.21,-.65],[6.1,-20.77,.18,-.63],[4.56,22.66,.15,-.38],[4.91,22.14,.088,.52],[5.97,24.85,.093,-.21],[-5.58,24.39,.174,-.4],[-6.26,24.71,.072,.84],[7.61,27.27,.097,-.87]])d(r,c,n,u,5)}const Fn=Math.PI*2;function vi(t,e,o,a){const{pine:s,roots:i,rand:f,range:d,grass:r,fern:c,tuft:n,pick:u,shrubs:l,batches:p}=t,h=[[-7.98,29.45,9.8],[10.04,28.05,8.85],[-8.4,17,8.6],[8.65,16.09,8.9],[-33.77,9.3,9.9],[-18,9,8.6],[17.2,7.1,9.3],[33.55,8.4,9.9],[-8.63,6.91,9.4],[8.7,7.89,9.7],[-8.89,-17,9.3],[9.45,-17,9.8]],m=(v,M,S)=>!e.some(k=>Math.hypot(v-k.x,M-k.z)<k.r+S),b=(v,M,S)=>new B(v.x+Math.cos(M)*S,0,v.z+Math.sin(M)*S);function y(v,M){const S=f()*Fn;for(let C=0;C<14;C++){const g=b(v,S+C*2.4,d(.46,1.44)*M);r(g,d(.12,.43)),C%5===1&&c(g,d(.31,.66))}const k=b(v,S,M*.7);n(p.thickets,k.setY(.31),.66,u(l),19)}for(const[v,M,S]of h){if(!m(v,M,.7)||Va(v,M)<.74)continue;const k=new B(v,0,M);s(k,S,0,!0),i(k,2.63),y(k,1.21),e.push({x:v,z:M,r:S*.049})}for(const[v,M]of o)Qt(v,M)<3.5&&i(new B(v,0,M),d(1.45,2.55));for(let v=0;v<850;v++){const M=d(-38,38),S=d(-38,38),k=Qt(M,S);if(k<.43||k>2.6||!m(M,S,.85))continue;const C=new B(M,0,S);if(f()<.43&&m(M,S,1.46)){const g=d(3.8,7.4);s(C,g),e.push({x:M,z:S,r:g*.049})}y(C,.82)}for(const{x:v,z:M,r:S}of a){if(on(v,M)<-5.46)continue;const k=f()*Fn,C=new B(v,0,M);for(let g=0;g<11;g++){const x=b(C,k+d(-1.6,1.6),S*d(.75,1.4)+d(.04,.34));r(x,d(.12,.38)),g===0&&f()<.36&&c(x,d(.26,.58))}}for(const[v,M,S]of[[-5.76,23.69,.49],[-6.28,24.32,.31],[-5.24,21.77,.52],[4.8,22.19,.44],[5.92,24.26,.33],[8.08,26.43,.43]]){const k=new B(v,0,M);for(let C=0;C<13;C++){const g=f();r(b(k,C*2.4,.52*g),S*(1-.65*g))}}}const Wa=t=>Math.max(0,Math.min(1,t));function Do(t){return t=Wa(t),t*t*(3-2*t)}function an(t,e,o){const a=o+.58*Math.sin(.91*t+.48*e)+.4*Math.cos(e*.57-t*.45);return Do((a+3.12)/6.42)}function wi(t,e,o){const a=o/e,s=f=>(f+.5-e/2)*a,i=f=>Math.floor(f/a+e/2);for(const f of $o){const{width:d}=f,r=f===$o[0]?[[2.65,34.3],[1.06,29.25],...f.pts]:f.pts;for(let c=0;c<r.length-1;c++){let h=function(y,v){const M=(l[y]-n[y])*.5,S=(p[y]-u[y])*.5,k=l[y]-u[y];return u[y]+v*(M+v*(3*k-S-2*M+v*(M+S-2*k)))};const n=r[Math.max(0,c-1)],u=r[c],l=r[c+1],p=r[Math.min(r.length-1,c+2)];let[m,b]=u;for(let y=1;y<=8;y++){const v=h(0,y/8),M=h(1,y/8),S=v-m,k=M-b,C=S*S+k*k,g=i(Math.min(m,v)-d),x=i(Math.max(m,v)+d),w=i(Math.min(b,M)-d),z=i(Math.max(b,M)+d);for(let $=w;$<=z;$++)for(let D=g;D<=x;D++){const P=s(D),L=s($),_=Wa(((P-m)*S+(L-b)*k)/C),F=Math.hypot(P-m-_*S,L-b-_*k),A=4*(D+$*e),R=(.48+.52*Do((on(P,L)+9)/6))*Do((d-.32-F)/1.9);t[A+1]=Math.max(t[A+1],Math.round(255*R)),F<d&&(t[A+2]=Math.max(t[A+2],Math.round(255*(1-F/3.2))))}m=v,b=M}}}}const Jt=t=>Math.max(0,Math.min(1,t)),yi=(t,e)=>.34*Math.sin(.95*t+.72*e)+.22*Math.cos(1.65*e-.85*t)+.09*Math.sin(4.1*t+3.7*e),Mi=(t,e)=>.5+.26*Math.sin(t*.27+e*.19)+.17*Math.sin(e*.43-t*.23+1.4)+.07*Math.sin(t*1.1+e*.85);function Ae(t,e,o=Qt(t,e)){const a=yi(t,e),s=Mi(t,e),i=nn(t,e)+a*1.22+.84*(s-.5),f=o+a*.95,d=Jt((-i+.4)*.95)*Jt(.72+.35*s),r=Jt((-f+1.1)*.42)*Jt(.76+.32*s+a*.12),c=Jt(r)*(1-d),n=Math.max(0,1-d-c),u=n*Jt(.18+.48*Math.cos(e*.85+t*.52)+a*.55+.22*Math.sin(t*1.9-e));return[Math.max(0,n-u),c,d,u]}const Na=(t,e)=>Jt((nn(t,e)+1.8)/1.6);function ki(t,e){const o=new Uint8Array(t*t*4),a=new Uint8Array(o.length),s=i=>((i+.5)/t-.5)*e;for(let i=0;i<t;i++)for(let f=0;f<t;f++){const d=s(f),r=s(i),c=h0(d,r),n=4*(f+i*t),u=Ae(d,r,c);for(let l=0;l<4;l++)o[n+l]=Math.round(255*u[l]);a[n]=Math.round(255*Na(d,r)),a[n+3]=Math.round(255*an(d,r,c))}return wi(a,t,e),{colour:o,masks:a}}const zi={field:Ae,rim:Na,woodland:{raster:ki},cx:0,cz:0,size:112,setts:.9,n:1024};function Oa(t,e,o=(a,s)=>a==="tree"?.8:s){if(!e?.list.length)return t;const a=Object.values(t.batches),s=()=>{},i=l=>(...p)=>{for(const m of a)m.put=s;const h=l(...p);for(const m of a)delete m.put;return h},f=(l,p)=>{const h=t[l],m=i(h);return(...b)=>(p(...b)?m:h)(...b)},d=l=>p=>e.covers(p.x,p.z,l),r=d(-.42),c=d(o("tree",0)),{litter:n}=t.batches,u=n.tri.bind(n);return n.tri=(l,...p)=>e.covers(l.x,l.z,-.5)||u(l,...p),{...t,plant:f("plant",(l,p)=>e.covers(l,p,o("tree",0))),pine:f("pine",c),roots:f("roots",c),slab:f("slab",(l,p)=>e.covers(l.x,l.z,o("boulder",p*.88))),tuft:f("tuft",(l,p)=>e.covers(p.x,p.z,.2)),grass:f("grass",r),fern:f("fern",r),blooms:f("blooms",r),mushrooms:f("mushrooms",r)}}const rt=B,Mt=Math.PI*2;function Si(t,e,o){const a=Oa(Uo(Ae,e,()=>0,77419),no,pa),{rand:s,range:i,pick:f,shrubs:d,batches:{thickets:r,litter:c},plant:n,pine:u,tuft:l,slab:p,fern:h,grass:m,blooms:b,mushrooms:y}=a,[v,M,S,k]=ha,C=[],g=e.slice();for(let P=v-12;P<=S+12;P+=2.65)for(let L=M-12;L<=k+12;L+=2.65){const _=P+i(-.95,.95),F=L+i(-.95,.95);if(Qt(_,F)<1.55||C.some(([I,N])=>Math.hypot(I-_,N-F)<2.65)||e.some(I=>Math.hypot(I.x-_,I.z-F)<I.r+1.15))continue;const T=Math.max(v-_,_-S,M-F,F-k,0);if(s()>(T>0?.86:.74))continue;const R=i(5.4,10.2)+Math.min(T,6)*.25,q=s()<.18?"birch":s()<.14?"dead":"pine";C.push([_,F]),n(_,F,R,q)}const x=S-v,w=k-M;function z(P,L){const _=2*(x+w)+Mt*L;P=(P%_+_)%_;const F=[x,L*Mt/4,w,L*Mt/4,x,L*Mt/4,w,L*Mt/4],A=(T,R)=>{if(T===0)return new rt(v+R,0,M-L);if(T===1){const I=-Math.PI/2+R/L;return new rt(S+L*Math.cos(I),0,M+L*Math.sin(I))}if(T===2)return new rt(S+L,0,M+R);if(T===3){const I=R/L;return new rt(S+L*Math.cos(I),0,k+L*Math.sin(I))}if(T===4)return new rt(S-R,0,k+L);if(T===5){const I=Math.PI/2+R/L;return new rt(v+L*Math.cos(I),0,k+L*Math.sin(I))}if(T===6)return new rt(v-L,0,k-R);const q=Math.PI+R/L;return new rt(v+L*Math.cos(q),0,M+L*Math.sin(q))};for(let T=0;T<8;T++){if(P<=F[T])return A(T,P);P-=F[T]}return A(0,0)}for(const[P,L,_,F,A]of[[13.5,2.1,[2,2.8],[1.9,5],[5.5,10.5]],[18.5,2.9,[3.4,5.6],[4.2,7.2],[6.5,11.5]]]){const T=2*(x+w)+Mt*P;for(let R=0;R<T;R+=L){const q=z(R+i(0,L*.4),P+i(-.8,.8)),I=i(F[0],F[1]);p(q,i(_[0],_[1]),I,!0),u(q.clone().setY(I*.77),i(A[0],A[1]),1)}}for(let P=0;P<320;P++){const L=i(23,38),_=2*(x+w)+Mt*L;u(z(s()*_,L),i(9.5,22),2)}const $=e.slice();for(let P=0;P<420;P++){const L=new rt(i(v-6,S+6),0,i(M-6,k+6));if(Qt(L.x,L.z)<.7)continue;const F=i(.24,.86);if(!$.some(A=>Math.hypot(A.x-L.x,A.z-L.z)<A.r+.35)){if(s()<.48){const A=F*i(.58,1.25);p(L,F,A),e.push({x:L.x,z:L.z,r:F*.88,y:0});for(let T=0;T<3;T++)p(L.clone().add(new rt(Math.cos(T*2.4),0,Math.sin(T*2.4)).multiplyScalar(F)),F*i(.2,.45),A*i(.2,.55))}else for(let A=0;A<3;A++)l(r,L.clone().add(new rt(Math.cos(A*2.4)*F*.42,F*.52,Math.sin(A*2.4)*F*.42)),F*i(.68,1.08),f(d),21);for(let A=0;A<8;A++){const T=s()*Mt,R=F*i(.8,1.45);m(L.clone().add(new rt(Math.cos(T)*R,0,Math.sin(T)*R)),i(.15,.4))}}}for(let P=0;P<8200;P++){const L=i(v-8,S+8),_=i(M-8,k+8);if(Qt(L,_)<-1.8)continue;const[A,T,,R]=Ae(L,_);if(s()>A+R*.85+T*.1)continue;const q=new rt(L,0,_),I=i(.16,.48);for(let N=0;N<4;N++){const Q=N*2.4,K=s()*.42;m(q.clone().add(new rt(Math.cos(Q)*K,0,Math.sin(Q)*K)),I*i(.65,1.25))}s()<.11?h(q,i(.32,.72)):s()<.15?b(q):s()<.045&&y(q)}for(let P=0;P<2e3;P++){const L=i(v-6,S+6),_=i(M-6,k+6),[,F,,A]=Ae(L,_);if(s()>.26+A-F*.16)continue;const T=f([10117682,6305309,7751468,9663818,7566667]);for(let R=0;R<10;R++){const q=s()*Mt,I=s()**2*1.4,N=s()*Mt,Q=new rt(L+Math.cos(N)*I,.016+s()*.01,_+Math.sin(N)*I),K=i(.012,.041),ot=(nt,ut,O=0)=>Q.clone().add(new rt(Math.cos(q+nt)*ut,O,Math.sin(q+nt)*ut)),Y=ot(-1.57,K,.016),X=ot(1.57,K);c.tri(Y,X,ot(0,K*1.75),new St(T),new St(T),new St(T).multiplyScalar(1.25),new rt(0,1,0)),c.tri(Y,X,ot(0,-K*1.32,.01),new St(T),new St(T),new St(T).multiplyScalar(.7),new rt(0,1,0))}}vi(a,e,C,g),a.mount(t,o);const D=C[0]??[10,24];return{tree:{x:D[0],z:D[1],h:8.5}}}const Ga={roofFadeSec:.25,cutawayM:.6,leave:.45,near:.3,nearDoor:-5.5},E={base:0,roof:1,front:2,back:3,left:4,right:5,inner:6},ja=7,Li=["front","back","left","right"];function $i(t,e=Ga){const o=new Float32Array(ja).fill(1),a={front:!1,back:!1,left:!1,right:!1},[s,i]=t.half;let f=!1;function d(r,c,n){const[u,l]=t.local(c.x,c.z),p=Math.max(Math.abs(u)-s,Math.abs(l)-i);f=t.roomAt(c.x,c.z)>=0||f&&p<e.leave;const[h,m]=t.local(n.x,n.z),b={front:m-i,back:-m-i,left:-h-s,right:h-s},y=r>0?r/e.roofFadeSec:1,v=(M,S)=>{const k=S?0:1;o[M]+=Math.max(-y,Math.min(y,k-o[M]))};for(const M of Li){const S=M===t.door.side?e.nearDoor:e.near;a[M]=b[M]>S-(a[M]?.3:0),v(E[M],f&&a[M])}return v(E.roof,f),v(E.inner,f),f}return{shown:o,step:d,get inside(){return f}}}function bo(t,e,o,a,s){const i=new qo({vertexColors:!0,...e});t.patch(i,!0,!1,!1,o);const f=i.onBeforeCompile,d=i.customProgramCacheKey();return i.customProgramCacheKey=()=>`house:${d}`,i.onBeforeCompile=(r,c)=>{f(r,c),r.uniforms.shown={value:a},r.uniforms.windowGlow={value:new St(s)},r.vertexShader=`attribute float part;varying float vPart;
${r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPart=part;`)}`,r.fragmentShader=`uniform float shown[${ja}];uniform vec3 windowGlow;varying float vPart;
${r.fragmentShader.replace("#include <clipping_planes_fragment>",`
#include <clipping_planes_fragment>
float lit=step(7.5,vPart);
float left=shown[int(vPart-8.*lit+.5)];
if(left<.999&&fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))))>=left)discard;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=lit*windowGlow;`)}`},i}const{PI:Ci,atan:Ai,atan2:Pi,ceil:qa,cos:_n,hypot:Ya,max:me,min:Tt,round:Ht,sin:Fo,sqrt:Di}=Math,G=Ga.cutawayM,at=p0.wallH,vo=2.12,Fi=.52,_i=.42;function Ti(t,e,o){const{put:a,wood:s,stone:i}=t,f=(u,l)=>u+(l-u)*e(),d=u=>u[Math.floor(e()*u.length)];function r(u,l,p=!1){const h=[s.length,i.length];l();for(const[m,b]of[s,i].entries())for(const y of b.slice(h[m]))y.attributes.part||y.setAttribute("part",new bt(new Float32Array(y.attributes.position.count).fill(u+(p?8:0)),1))}function c(u){const l=[s.length,i.length];u(),o.wood.push(...s.splice(l[0])),o.stone.push(...i.splice(l[1]))}return{...t,rng:e,range:f,pick:d,as:r,flat:c,box:(u,l,p,h,m,b,y,v,M=0,S=0,k=0,C=0)=>a(new yt(b,y,v),l,p,h,m,u,k,M,C,.24,S)}}function Ri([t,e,o,a,s]){const i=Ya(o-t,a-e),f=(o-t)/i,d=(a-e)/i,r=s==="back"||s==="right"?-1:1;return{side:s,len:i,turn:Pi(-(a-e),o-t),at:(c,n=0)=>[t+f*c-d*n*r,e+d*c+f*n*r]}}const Ii={logs(t,e,o,a){const s=at/8;for(let i=0;i<8;i++){const f=(i+.5)*s;t.as(f<G?E.base:E[o.side],()=>{const[d,r]=a.map((p,h)=>(p?0:.3+.1*t.rng())*(h?1:-1)),c=o.at(d),n=o.at(o.len+r),u=.185+.018*t.rng(),l=i%2?1:.9;t.pole(c[0],f,c[1],n[0],f+t.range(-.012,.012),n[1],u*l,u*(1.9-l),i%3?e.timber:e.dark,7,t.wood,_t.Bark)})}},blocks(t,e,o,a){const i=at/6,f=a.map(c=>c?0:o.side==="front"||o.side==="back"?.28:-.28),d=-f[0],r=o.len+f[1];for(const[c,n,u]of[[E.base,0,G],[E[o.side],G,at]])t.as(c,()=>{const[l,p]=o.at((d+r)/2);t.box(t.stone,e.base,l,(n+u)/2,p,r-d-.05,u-n-.02,.44,o.turn)});for(let c=0;c<6;c++)for(let n=d;n<r-.05;){const u=Tt(r-n,c%2&&n===d?.45:t.range(.72,1.12)),l=r-n-u<.3?r-n:u,[p,h]=o.at(n+l/2);for(const[m,b]of c*i<G-.01&&(c+1)*i>G+.01?[[c*i,G],[G,(c+1)*i]]:[[c*i,(c+1)*i]])t.as(b<=G+.01?E.base:E[o.side],()=>t.box(t.stone,t.rng()<.3?e.base:e.stone,p,(m+b)/2,h,l-.028,b-m-.024,.53+t.range(-.025,.035),o.turn));n+=l}if(!(!e.pilasters||o.side==="inner"))for(let c=qa(o.len/2.2),n=0;n<=c;n++){const[u,l]=o.at(me(.2,Tt(o.len-.2,o.len*n/c)),.3);t.as(E.base,()=>(t.box(t.stone,e.base,u,.12,l,.56,.24,.36,o.turn),t.box(t.stone,e.stone,u,(G+.24)/2,l,.4,G-.24,.26,o.turn))),t.as(E[o.side],()=>{t.box(t.stone,e.stone,u,(G+at-.2)/2,l,.4,at-G-.2,.26,o.turn),t.box(t.stone,e.base,u,at-.1,l,.54,.2,.34,o.turn)})}},planks(t,e,o){Tn(t,e,o,.28),t.as(E.base,()=>Rn(t,e,o,.28,G)),t.as(E[o.side],()=>{Rn(t,e,o,G,at),In(t,e,o,[.78,2.26])}),Bn(t,e,o,1.9,.2)},frame(t,e,o){Tn(t,e,o,G),t.as(E[o.side],()=>{const[a,s]=o.at(o.len/2);t.box(t.stone,e.clay,a,(G+at)/2,s,o.len,at-G,.24,o.turn,1),In(t,e,o,[G+.09,1.5,at-.1])}),Bn(t,e,o,1.45,.19,G)}};function Tn(t,e,o,a){t.as(E.base,()=>{for(let s=me(1,Ht(a/.3)),i=0;i<s;i++)for(let f=-.2;f<o.len+.15;){const d=Tt(o.len+.2-f,t.range(.42,.8)),[r,c]=o.at(f+d/2);t.box(t.stone,t.rng()<.4?e.base:e.stone,r,(i+.5)*a/s,c,d-.03,a/s-.02,.5+t.range(-.04,.05),o.turn+t.range(-.02,.02)),f+=d}})}function Rn(t,e,o,a,s){for(let i=Ht(o.len/.27),f=0;f<i;f++){const[d,r]=o.at((f+.5)*o.len/i);t.box(t.wood,t.rng()<.25?e.dark:e.timber,d,(a+s)/2,r,o.len/i-.02,s-a,.2+t.range(-.02,.03),o.turn)}}function In(t,e,o,a){for(const s of a){const[i,f]=o.at(o.len/2);t.box(t.wood,e.dark,i,s,f,o.len+.1,.17,.34,o.turn)}if(!(o.len<1.6))for(const s of[0,1]){const[i,f]=o.at(s?o.len-.72:.72);t.box(t.wood,e.dark,i,1.52,f,.13,1.5,.29,o.turn,0,0,s?-.62:.62)}}function Bn(t,e,o,a,s,i=0){for(let f=me(1,Ht(o.len/a)),d=0;d<=f;d++){const[r,c]=o.at(o.len*d/f);i<G&&t.as(E.base,()=>t.box(t.wood,e.dark,r,G/2,c,s,G,.36,o.turn)),t.as(E[o.side],()=>t.box(t.wood,e.dark,r,(G+at)/2,c,s,at-G,.36,o.turn))}}function Un(t,e,o,a,s){const i=a==="front"||a==="back",f=i?0:Ci/2,d=e.wall==="blocks"?t.stone:t.wood,r=e.wall==="blocks"?e.stone:e.dark,c=n=>i?[o[0]+n,o[1]]:[o[0],o[1]+n];for(const n of[-1,1]){const[u,l]=c(n*(s/2+.11));t.as(E.base,()=>t.box(d,r,u,G/2,l,.22,G,.62,f)),t.as(E[a],()=>t.box(d,r,u,(G+vo)/2,l,.22,vo-G,.62,f))}t.as(a==="inner"?E.inner:E.roof,()=>{const[n,u]=c(0);t.box(d,r,n,vo+.14,u,s+.72,.28,.58,f)}),t.as(E.base,()=>{const[n,u]=c(0);t.box(t.stone,e.base,n,.002,u,s,.03,.62,f,1)})}function Ka(t){const e=t.props.filter(s=>s.kind==="hearth").map(s=>s.u),o=Xa(t);return[...t.areas.map(([s,,i])=>[s+.95,i-.95].find(f=>[...e,o].every(d=>Math.abs(f-d)>1.5))).filter(s=>s!==void 0),...e]}const Xa=t=>-t.half[0]+.9;function Bi(t,e,o,a){const s=o.side==="back"?Ka(a):[];if(o.side==="inner"||o.len<2.6)return;const i=e.slits?.2:.62,f=e.slits?.9:.66,d={logs:.4,blocks:.58,planks:.28,frame:.3}[e.wall];for(let r=o.len>6?2:1,c=0;c<r;c++){const n=o.len*(c+.5)/r+(e.slits?.55:0),u=1.55;s.some(l=>Math.abs(l-o.at(n)[0])<1.05)||(t.as(E[o.side],()=>{const[l,p]=o.at(n);t.box(t.wood,789002,l,u,p,i,f,d,o.turn)},!0),t.as(E[o.side],()=>{const[l,p]=o.at(n);for(const h of[-1,1]){const[m,b]=o.at(n+h*(i/2+.04)),[y,v]=o.at(n+h*(i/2+.24),d/2+.05);t.box(t.wood,e.dark,m,u,b,.09,f+.16,d+.1,o.turn),t.box(t.wood,e.dark,l,u+h*(f/2+.04),p,i+.2,.09,d+.1,o.turn),e.slits||t.box(t.wood,e.timber,y,u,v,.3,f+.1,.06,o.turn)}e.slits||(t.box(t.wood,e.dark,l,u,p,.05,f,d+.05,o.turn),t.box(t.wood,e.dark,l,u,p,i,.05,d+.05,o.turn))}))}}function Ui(t,e,[o,a]){t.flat(()=>{const s=e.floor==="flags",i=s?.95:.32;for(let f=Ht(2*a/i),d=0;d<f;d++)for(let r=-o;r<o-.05;){const c=Tt(o-r,s?t.range(.8,1.3):t.range(1.5,2.9)),n=-a+(d+.5)*2*a/f;s?t.box(t.stone,t.rng()<.35?e.base:e.stone,r+c/2,-.012,n,c-.03,.04,2*a/f-.03,0,1):t.box(t.wood,t.pick(e.boards??[11109987,10123351,11636073]),r+c/2,-.012,n,c-.02,.04,2*a/f-.018,0,_t.Hearth),r+=c}t.box(t.stone,1907226,0,-.024,0,2*o,.04,2*a,0,1)})}function Ei(t,e,[o,a]){const{pitch:s,rise:i}=e,f=Ai(s),d=a+Tt(Fi,.36/s),r=o+_i,c=at+s*a,n=h=>c-s*h,u=Ya(d,d*s),l=e.roof==="slab"?t.stone:t.wood,p=(h,m,b)=>[n(m)+h*_n(f),b*(m+h*Fo(f))];return t.as(E.roof,()=>{for(const h of[-1,1]){const[m,b]=p(.02,d/2,h);t.box(t.wood,e.dark,0,m,b,2*r-.06,.07,u,0,0,h*f);const y=qa(u/i);for(let v=0;v<y;v++){const M=(v+.5)*u/y,S=M*_n(f),k={shingle:.27,thatch:.24,slab:.92}[e.roof],C={shingle:.05,thatch:.15,slab:.08}[e.roof];for(let g=Ht(2*r/k),x=0;x<g;x++){const w=u/y*(e.roof==="thatch"?1.45+.25*t.rng():1.28)+t.range(-.05,.07),[z,$]=p(.075+C/2+.02*t.rng(),S+t.range(-.02,.03),h),D=-r+(x+.5+(v%2?.22:-.22))*2*r/g;t.box(l,t.pick(e.cover),me(-r,Tt(r,D)),z,$,2*r/g-.016,C,w,t.range(-.02,.02),e.roof==="thatch"?_t.Rope:0,h*(f-.06))}}for(let v=Ht(2*r/.95),M=0;M<=v;M++){const S=-r+.08+M*(2*r-.16)/v,k=p(-.09,a-.1,h),C=p(-.09,d+.1,h);t.pole(S,k[0],k[1],S,C[0],C[1],.06,.05,e.dark,5)}for(const v of[-1,1]){const[M,S]=p(.05,d/2,h);t.box(t.wood,e.dark,v*r,M,S,.09,.26,u+.1,0,0,h*f)}}l===t.stone?t.box(t.stone,e.base,0,c+.13,0,2*r,.2,.42):t.pole(-r-.12,c+.14,0,r+.12,c+.14,0,.13,.12,e.roof==="thatch"?e.cover[2]:e.dark,7);for(const h of[-1,1])Vi(t,e,h*o,a,c)}),{ridge:c,slope:u,a:f,run:d,long:r,y:n}}function Vi(t,e,o,a,s){const i=f=>(s-f)/e.pitch;if(e.wall==="logs")for(let f=at+.15;i(f+.1)>.25;f+=.3)t.pole(o,f,-i(f+.1),o,f,i(f+.1),.17,.16,e.timber,7,t.wood,_t.Bark);else{const f=e.wall==="planks";for(let d=16,r=0;r<d;r++){const c=-a+(r+.5)*2*a/d,n=s-e.pitch*(Math.abs(c)+a/d)-at;n>.04&&t.box(f?t.wood:t.stone,f?e.timber:e.clay??e.stone,o,at+n/2,c,.2,n,2*a/d-(f?.02:0),0,f?0:1)}t.box(f||e.clay?t.wood:t.stone,f||e.clay?e.dark:e.base,o,at+.02,0,.42,.18,2*a+.4),e.clay&&t.box(t.wood,e.dark,o,(at+s)/2,0,.3,s-at-.2,.17)}e.slits||t.box(t.wood,e.dark,o,at+.62,0,.34,.5,.5)}function Wi(t,e,o,a){const s=[],i=[],f=Ht(o.long*2.4),d=9,r=a()*9;for(const u of[-1,1]){const l=s.length/3;for(let p=0;p<=d;p++)for(let h=0;h<=f;h++){const m=-o.long-.06+h*(2*o.long+.12)/f,b=p/d,y=.5+.28*Fo(m*1.3+r+u)+.2*Fo(m*3.1+b*4+r*2),v=Tt(b*1.09,1.03)*o.run+(p===d?-.1:.05*y),M=Tt(1,Tt(h,f-h)*.55+.12),S=e.snow*(.7+.5*y)*Di(me(0,1-me(0,b-.72)**2*9))*M;s.push(m,o.y(v)+.12+(p===d?-.16:S),u*v)}for(let p=0;p<d;p++)for(let h=0;h<f;h++){const m=l+p*(f+1)+h,b=m+f+1;i.push(...u>0?[m,b,m+1,m+1,b,b+1]:[m,m+1,b,m+1,b+1,b])}}const c=new io;c.setAttribute("position",new bt(s,3)),c.setIndex(i),c.computeVertexNormals();const n=s.length/3;return c.setAttribute("color",new bt(new Float32Array(n*3).fill(.82),3)),c.setAttribute("part",new bt(new Float32Array(n).fill(E.roof),1)),c.applyMatrix4(new de().makeRotationY(t.yaw).setPosition(t.x,0,t.z)),c}function Ni(t,e,o){const{half:[a,s],door:i,inner:f,lines:d}=o;Ui(t,e,[a,s]);for(const c of d){const n=Ri(c),u=(l,p)=>Math.abs(Math.abs(l)-a)<1e-6&&Math.abs(Math.abs(p)-s)<1e-6;Ii[e.wall](t,e,n,[!u(c[0],c[1]),!u(c[2],c[3])]),Bi(t,e,n,o)}const r={front:[i.at,s],back:[i.at,-s],left:[-a,i.at],right:[a,i.at]}[i.side];return Un(t,e,r,i.side,i.width),f&&Un(t,e,[f.x,f.at],"inner",f.width),Ei(t,e,[a,s])}const{PI:Oi,cos:En,sin:Vn,abs:Gi}=Math;function ji(t,e,o,a,s){const{box:i,as:f,pole:d,stone:r,wood:c}=t,n=a.u,u=-o.half[1]+.3,l=u+.36,p=e.fire==="forge"?1.5:1.24;return f(E.base,()=>{for(const h of[-1,1])i(r,e.base,n+h*(p/2-.13),.3,l,.26,.6,.72);i(r,e.base,n,.05,l+.2,p+.3,.1,1.1),i(r,1511951,n,.32,u+.06,p-.4,.56,.1,0,1);for(let h=0;h<4;h++){const m=h*1.7+.4;d(n+.3*En(m),.13,l+.12+.13*Vn(m),n-.3*En(m),.2+.03*h,l+.12-.13*Vn(m),.055,.045,e.dark,6,c,_t.Fuel)}}),f(E.back,()=>{i(r,e.stone,n,.82,l+.04,p+.08,.34,.82),i(c,e.dark,n,1.04,l+.1,p+.3,.1,.92);for(let h=0;h<4;h++)i(r,h%2?e.base:e.stone,n+t.range(-.02,.02),1.26+h*.33,u+.28-h*.02,p-.1-h*.12,.32,.62-h*.04);if(e.fire!=="forge")for(let h=0;h<4;h++)i(h%2?r:c,t.pick(e.cover),n-.42+h*.26,1.17,l+.2,.1,.13+.05*(h%3),.1,h,1)}),f(E.roof,()=>{const h=s.y(Gi(u+.2))-.3,m=s.ridge+.62,b=5;for(let y=0;y<b;y++)i(r,y%2?e.stone:e.base,n,h+(y+.5)*(m-h)/b,u+.2,p*.62+t.range(-.03,.03),(m-h)/b-.015,.62);i(r,e.base,n,m+.06,u+.2,p*.62+.2,.13,.8),i(r,1051917,n,m+.13,u+.2,p*.62-.2,.02,.4,0,1)}),e.fire==="forge"&&qi(t,e,n+1.05,l+.05),{u:n,v:l+.12,y:.12}}function qi(t,e,o,a){t.as(E.base,()=>{t.pole(o,0,a-.18,o,.34,a-.18,.15,.13,e.dark,8),t.box(t.stone,3881796,o,.42,a-.18,.4,.14,.18,0,1)}),t.as(E.back,()=>{t.box(t.wood,e.dark,o+.5,1.5,a-.3,1,.08,.06);for(let s=0;s<4;s++)t.pole(o+.14+s*.24,1.46,a-.26,o+.14+s*.24,1,a-.26,.018,.018,e.timber,5),t.box(t.stone,5592415,o+.14+s*.24,.98,a-.26,.13,.11,.08,0,1)})}function Yi(t,e,o){return t.as(E.base,()=>{for(const[a,s,i]of[[.55,.07,.14],[.42,.2,.12],[.3,.42,.34]])t.put(new Z(a*.94,a,i,8),e.stone,o.u,s,o.v,t.stone,0,Oi/8,0,.3);t.put(new Z(.5,.3,.24,10,1,!0),e.base,o.u,.7,o.v,t.stone,0,0,0,.3),t.put(new Z(.42,.34,.06,10),1774866,o.u,.7,o.v,t.stone,0,0,0,0,1)}),{u:o.u,v:o.v,y:.78}}function Ki(t,e,o){const{box:a,as:s,pole:i,wood:f,stone:d}=t,r=o.u>0?1:-1;return s(E.base,()=>{for(let c=0;c<3;c++)a(f,c%2?e.dark:e.timber,o.u,.78,o.v-.23+c*.23,1.02,.07,.22,0,_t.Hearth);for(const c of[-1,1])for(const n of[-1,1])i(o.u+c*.42,0,o.v+n*.25,o.u+c*.38,.76,o.v+n*.22,.045,.04,e.dark,6);t.put(new Z(.05,.085,.24,8),8215109,o.u-r*.3,.93,o.v+.08,d,0,0,0,.2,1),t.put(new Z(.12,.06,.07,9),9206371,o.u+.06,.85,o.v-.1,d,0,0,0,.2,1),t.put(new Fe(.1,1).scale(1.3,.7,.9),10712902,o.u+r*.3,.86,o.v+.12,d,0,.5,0,0,1),t.put(new Z(.03,.035,.16,6),13220760,o.u+r*.12,.89,o.v+.16,d,0,0,0,0,1)}),s(E.base,()=>a(f,2102280,o.u+r*.12,1,o.v+.16,.025,.06,.025),!0),{u:o.u+r*.12,v:o.v+.16,y:1.02}}function Xi(t,e,o){const{box:a,as:s,flat:i,pole:f,wood:d,stone:r}=t,[,c]=o.half,n=-c+.3;i(()=>{for(const[l,[p,,h]]of o.areas.entries()){const m=(p+h)/2,b=1.05,y=1.5;a(d,l?e.dark:e.rug,m,0,.35,y*2,.022,b*2-.3,.05*(l?-1:1),_t.Rope),a(d,l?e.rug:e.timber,m,.001,.35,y*2-.5,.025,b*2-.8,.05*(l?-1:1),_t.Rope)}}),s(E.base,()=>{const l=Xa(o)-.28;for(let p=0;p<3;p++)for(let h=0;h<4-p;h++)f(l+(h+p/2)*.17,.085+p*.145,n+.02,l+(h+p/2)*.17,.085+p*.145,n+.3,.08,.078,h%2?e.timber:e.dark,7,d,_t.Bark)});const u=o.props.filter(l=>l.kind==="hearth").map(l=>l.u);for(const l of Ka(o).filter(p=>!u.includes(p)))s(E.back,()=>{for(const p of[1.18,1.68]){a(d,e.dark,l,p,n+.13,1.2,.05,.26);for(let h=0;h<5;h++){const m=.12+.05*(h*7%3),b=t.pick([8215109,9206371,5200458,e.cover[0]]);h%2?t.put(new Z(.045,.065,m,7),b,l-.46+h*.23,p+.03+m/2,n+.13,r,0,0,0,.2,1):a(r,b,l-.46+h*.23,p+.03+m/2,n+.13,.12,m,.13,.2*h,1)}}})}function Ji(t,e,o,a){const s=[];for(const i of o.props)if(i.kind==="hearth")s.push(e.fire==="bowl"?{...Yi(t,e,i),open:!0}:{...ji(t,e,o,i,a),open:!1});else if(i.kind==="table")s.push({...Ki(t,e,i),candle:!0});else throw new Error(`No model for ${i.kind} in ${o.id}`);return Xi(t,e,o),s}function sn(t,e,o,a,{biomeId:s="vesper",glow:i=null}={}){const{shared:f}=t,d=[],r=[],c=[],n={wood:[],stone:[]},u=new St(i??va[s].brazier).multiplyScalar(1.15);for(const[l,p]of o.list.entries()){const h=R0(p,s),m=ba(4127+l*811),b=lo([]);b.base(p.x,p.z,p.yaw);const y=Ti(b,m,n),v=Ni(y,h,p);for(const w of Ji(y,h,p,v)){const[z,$]=p.world(w.u,w.v),D=p.world(w.u*.9,w.candle?w.v*.5:Math.min(w.v+1.5,-.2)),P=w.candle?p.areas.length>1?.8:0:1.05;a.push({x:z,y:w.y,z:$,size:w.candle?.09:w.open?.62:.35,power:P,hearth:!w.open&&!w.candle,lamp:[D[0],1.8,D[1]]})}const M=$i(p),S=new Ue;S.name=`House ${p.id}`;const k=(w,z)=>{const $=new Zt(w,z);$.name=`${S.name} ${h.id}`,$.castShadow=$.receiveShadow=!0,f.register($),S.add($)},{normalMap:C}=xn(f,"timber");k(Je(b.wood),bo(f,{normalMap:C},"timber",M.shown,u)),k(Je(b.stone),bo(f,{roughness:.85},"stone",M.shown,u)),h.snow&&k(Wi(p,h,v,m),bo(f,{roughness:.86},"powder",M.shown,u)),e.add(S),d.push({house:p,form:h,cut:M,group:S}),r.push(...p.circles.map(([w,z,$])=>({x:w,z,r:$*1.25,y:0})));const[g,x]=p.half;for(let w=-g;w<=g;w+=1.2)for(let z=-x;z<=x+1;z+=1.2){const[$,D]=p.world(w,z);c.push({x:$,z:D,r:1,y:0})}}for(const[l,p]of[["timber",n.wood],["stone",n.stone]]){if(!p.length)continue;const h=new Zt(Je(p),xn(f,l));h.name=`House floors ${l}`,h.receiveShadow=!0,f.register(h),e.add(h)}return{models:d,contacts:r,ground:c,update(l,p,h){for(const m of d)m.cut.step(l,p,h)}}}const ne=Math.PI;function Qi(t,e,o){const a=lo(e),{rng:s,wood:i,stone:f,metal:d,timber:r,darkWood:c,palePlank:n,rockCol:u,darkRock:l,iron:p,bronze:h,base:m,obs:b,put:y,pole:v,fires:M,contact:S,contacts:k,lash:C}=a,{tripodFire:g,torch:x}=Oo(a),{awning:w,banner:z}=Hn(a);function $(I,N,Q,K){m(I,N,Q);const ot=.24,Y=K*ot;for(let X=0;X<K;X++){const nt=-Y*.5+(X+.5)*ot,ut=1.72+s()*.52+.14*Math.sin(X*.7),O=.068+s()*.024,At=(s()-.5)*.12,te=(s()-.5)*.14;v(nt,-.06,0,nt+At,ut-.28,te,O,O*.9,X%3===0?c:r,6),v(nt+At,ut-.28,te,nt+At*1.15,ut+.06,te*1.15,O*.9,.006,n,5),X%4===1&&b(nt,0,.42)}for(const X of[.58,1.32])v(-Y*.52,X,.1,Y*.52,X+(s()-.5)*.08,.1,.052,.048,c,6);for(const X of[-1,1]){const nt=X*Y*.52;v(nt,-.08,.06,nt,2.38,.06,.11,.092,c,7);for(const ut of[.58,1.32])C(nt,ut,.06,.122,3);v(nt+X*.23,0,-.46,nt,1.31,.06,.058,.046,r)}}const{cart:D}=Qo(a);function P(I,N,Q,K=!0){m(I,N,Q);for(const ot of[-1,1]){const Y=ot*2.1;b(Y,0,.68),y(new Le(1.28,.34,1.28,1,.04),l,Y,.17,0,f,0,0,0,.25,0);for(let O=0;O<6;O++)y(new Le(.88,.42,.9,1,.04),O%2?l:u,Y,.56+O*.42,0,f,0,(s()-.5)*.04,0,.22,0);y(new Le(1.18,.22,1.18,1,.03),u,Y,3.04,0,f,0,0,0,.3,0),y(new Z(.03,.46,1.05,4),l,Y,3.66,0,f,0,ne/4,0,.2,0);const X=1.02,nt=10,ut=(O,At)=>new oo(ot*(1.62+At)*(Math.cos(O*X)-Math.cos(X))/(1-Math.cos(X)),3.14+(2.41+At)*Math.sin(O*X)/Math.sin(X));for(let O=0;O<nt;O++){const At=(O+.017)/nt,te=(O+.983)/nt,Ms=new Us([ut(At,.06),ut(te,.06),ut(te,.62),ut(At,.62)]),ks=new Es(Ms,{depth:.84,bevelSegments:1,bevelSize:.012,bevelThickness:.01});y(ks,O%3?u:l,0,0,-.42,f,0,0,0,.32);const dn=ut(O/nt,.12),hn=ut((O+1)/nt,.12);v(dn.x,dn.y,.423,hn.x,hn.y,.423,.033,.033,10056782,5,d,1)}for(const O of[.39,2.82])y(new Le(1.04,.134,1.073,1,.032),u,Y,O,0,f),y(new yt(1.058,.034,1.081),10320205,Y,O,0,d,0,0,0,.63,1);if(v(0,5.63,.25,.26*ot,5.06,.25,.029,.029,h,5,d,1),v(.26*ot,5.06,.25,0,4.68,.25,.029,.018,h,5,d,1),K){const O=Y+ot*.78;v(O-.55,2.94,.36,O+.55,2.94,.36,.03,.03,h,6,d,1),z(O)}}y(new ht(.4).scale(.87,1.48,1.52),h,0,5.91,0,d,0,0,0,.63,1),y(new ht(.14).scale(.86,1.58,1),8564922,0,5.06,.25,d,0,0,0,.67,2)}function L(I,N){m(I,N,0),b(0,0,.46),y(new Z(.42,.5,.22,8),l,0,.11,0,f,0,0,0,.25,0),y(new Z(.14,.22,.85,8),p,0,.64,0,d,0,0,0,.4,0),y(new Z(.46,.18,.4,8),p,0,1.24,0,d,0,0,0,.45,0),y(new jt(.45,.04,5,12),h,0,1.44,0,d,ne/2,0,0,.6,1),y(new Z(.287,.34,.16,8),p,0,.286,0,d);for(const[Q,K]of[[.355,.271],[.978,.199],[1.119,.24]])y(new jt(K,.032,4,8),h,0,Q,0,d,ne/2,0,0,.43,1);for(let Q=0;Q<8;Q++){const K=Q*ne/4,ot=Math.sin(K),Y=Math.cos(K);v(.19*ot,1.04,.19*Y,.456*ot,1.44,.456*Y,.049,.039,h,5,d,1),v(.456*ot,1.44,.456*Y,.498*ot,Q%2?1.61:1.76,.498*Y,.046,.004,p,5,d)}M.push({x:I,y:1.46,z:N,size:1,power:1.1})}const _={fire:g,awning:w,palisade:$,torch:x,cart:D,arch:P,brazier:L};for(const[I,...N]of g0)_[I](...N);bi(a),a.mount(t,o);const F=document.createElement("canvas");F.width=F.height=512;const A=F.getContext("2d");A.translate(256,256);const T=(I,N)=>{A.lineWidth=N,A.beginPath(),A.arc(0,0,I,0,7),A.stroke()};A.strokeStyle="#342d29";for(const I of[64,178,224,240])T(I,5);A.strokeStyle="#bd9b62";for(const I of[64,178,224,240])T(I,2);A.lineJoin="round";for(let I=0;I<32;I++){const N=I%8===0,Q=I%4===0;A.beginPath(),A.moveTo(0,185),A.lineTo(0,Q?214:195),A.lineWidth=Q?4:2,A.stroke(),Q&&(A.beginPath(),A.moveTo(0,N?36:67),A.lineTo(N?22:13,112),A.lineTo(0,N?179:143),A.lineTo(N?-22:-13,112),A.closePath(),A.lineWidth=N?4:2,A.stroke()),A.rotate(ne/16)}A.globalCompositeOperation="destination-out";for(let I=0;I<1800;I++)A.globalAlpha=s(),A.fillRect(s()*512-256,s()*512-256,s()*18,s()*14);const R=new sa(F);R.colorSpace=Bs;const q=new Zt(new co(8.8,8.8),new qo({map:R,transparent:!0,opacity:.73,depthWrite:!1,roughness:.7}));return q.position.set(Ie[2].x,.011,Ie[2].z),q.rotation.x=-ne/2,q.receiveShadow=!0,q.renderOrder=-3,t.add(q),{fires:M,contacts:k}}const Zi=[[3.75,16.2],[-3,11.87],[1.3,-13.5],[-19.49,17.85],[16.21,19.6],[-17.67,-19.31],[15.02,-20.76],[-13.1,3.38],[12.39,-.91]];function Hi({canvas:t,biomeId:e="vesper",pixelRatio:o,tier:a}={}){return Eo({canvas:t,groundMap:zi,biomeId:e,pixelRatio:o,tier:a})}function sl(t,{biomeId:e,chests:o=[],caches:a=[],well:s=null,actorContacts:i=0}={}){const{scene:f,shared:d}=t;d.woodland||console.warn("buildForestCamp: create the world with CAMP_GROUND (createForestCampWorld)"),e&&t.setBiome(e);const r=new Ue;r.name="Forest Camp",f.add(r);const c=[],n=Qi(r,c,d),u=n.fires,l=m0(),p=l.length,{tree:h}=Si(r,l,d);c.push(...l.slice(p).filter(_=>!no.covers(_.x,_.z,pa("tree",_.r))));const m=sn(t,r,no,u,{biomeId:e}),b=[...c,...n.contacts,...m.contacts],[y,v,M,S]=ha;Vo(r,u,d,{bounds:[y-8,v-8,M+8,S+8],floor:()=>0,mist:"woodland",spores:850,beams:[...Ie.map(_=>[_.x-2.4,_.z-1.2]),...Zi]});const k=Zo(r,d,o,e,a,s);c.push(...k.obstacles),t.cinema&&t.setTurf(Zn(t,{obstacles:[...c,...m.ground]})),b.push(...k.contacts);const C=Array.from({length:i},()=>({x:0,y:0,z:0,hp:0,progress:1})),g=Wo(r,b,C),x=No(r,u,6,t);let w=!0;function z(_,F,A){A&&(x.update(F,_,{x:A.x,y:A.y??0,z:A.z},w),w=!1),k.update(_,F)}function $(){w=!0}function D(_){C.forEach((F,A)=>{const T=_[A];T?Object.assign(F,{x:T.x,y:T.y??0,z:T.z,hp:T.hp??1,progress:T.progress??0}):Object.assign(F,{hp:0,progress:1})}),C.length&&g()}const P=new Set([d.foliage.atlas,...Object.values(d.foliage.bark)]);function L(){k.dispose(),x.dispose(),r.traverse(_=>{_.geometry?.dispose();for(const F of[_.material,_.customDepthMaterial].flat())if(F){for(const A of[F.map,F.normalMap,F.roughnessMap])A&&!P.has(A)&&A.dispose();F.dispose()}}),r.removeFromParent()}return{root:r,update:z,houses:m,snapLights:$,syncChests:tn,getChestLidStates:Ho,updateActorContacts:D,fireLights:u,activeFireLights:x.active,obstacles:c,tree:h,dispose:L}}const ge=Qe==="vesper_hollows"?x0:b0,Wt=t=>Math.max(0,Math.min(1,t)),Wn=t=>(t=Wt(t),t*t*(3-2*t)),tc=(t,e)=>.34*Math.sin(.95*t+.72*e)+.22*Math.cos(1.65*e-.85*t)+.09*Math.sin(4.1*t+3.7*e),ec=(t,e)=>.5+.26*Math.sin(t*.27+e*.19)+.17*Math.sin(e*.43-t*.23+1.4)+.07*Math.sin(t*1.1+e*.85),{openEdge:Ja,stoneEdge:rn,overgrown:oc,trails:nc,GROUND_SIZE:Nn}=ge;function so(t,e,o=Ja(t,e)){const a=tc(t,e),s=ec(t,e),i=rn(t,e)+a*1.1+.8*(s-.5),f=o+a*.95,d=oc(t,e)?.55+.3*s:0,r=Wt((-i+.3)*.9)*Wt(.74+.34*s),n=Wt((-f+1.1)*.42)*(1-r)*Wt(1-d+a*.2),u=Math.max(0,1-r-n),l=u*Wt(.2+.46*Math.cos(e*.85+t*.52)+a*.55+.22*Math.sin(t*1.9-e));return[Math.max(0,u-l),n,r,l]}const Qa=(t,e)=>Wt((rn(t,e)+1.6)/1.5);function ac(t,e,o){const a=o/e,s=d=>(d+.5-e/2)*a,i=d=>Math.floor(d/a+e/2),f=1.5;for(const[d,r,c,n]of nc){const u=c-d,l=n-r,p=u*u+l*l||1;for(let h=i(Math.min(r,n)-f);h<=i(Math.max(r,n)+f);h++)for(let m=i(Math.min(d,c)-f);m<=i(Math.max(d,c)+f);m++){if(m<0||h<0||m>=e||h>=e)continue;const b=s(m),y=s(h),v=Wt(((b-d)*u+(y-r)*l)/p),M=Math.hypot(b-d-v*u,y-r-v*l);if(M>=f)continue;const S=4*(m+h*e),k=.35*Wn(rn(b,y)/1.2);t[S+1]=Math.max(t[S+1],Math.round(255*k*Wn((f-.2-M)/1.1))),t[S+2]=Math.max(t[S+2],Math.round(255*k*(1-M/f)))}}}function sc(t,e){const o=new Uint8Array(t*t*4),a=new Uint8Array(o.length),s=i=>((i+.5)/t-.5)*e;for(let i=0;i<t;i++)for(let f=0;f<t;f++){const d=s(f),r=s(i),c=Ja(d,r),n=4*(f+i*t),u=so(d,r,c);for(let l=0;l<4;l++)o[n+l]=Math.round(255*u[l]);a[n]=Math.round(255*Qa(d,r)),a[n+3]=Math.round(255*an(d,r,c))}return ac(a,t,e),{colour:o,masks:a}}const rc={field:so,rim:Qa,woodland:{raster:sc},cx:0,cz:0,size:Nn,setts:1,n:Nn>200?1280:1024},{bounds:ic,decor:cc,clearance:lc,outside:On,rim:Oe}=ge,ze=B;function fc(t,e,o){const a=Oa(Uo(so,e,()=>0,51713),ge.structures),{rand:s,range:i,plant:f,pine:d,slab:r,grass:c,fern:n,blooms:u,mushrooms:l}=a,[p,h,m,b]=ic,y=[];for(const k of cc)if(k.kind==="tree")f(k.x,k.z,i(6.4,9.6),s()<.2?"birch":s()<.12?"dead":"pine"),y.push([k.x,k.z]);else if(k.kind==="boulder"){const C=new ze(k.x,0,k.z),g=Math.min(.9,Math.max(.3,k.r*1.05));r(C,k.r,g);for(let x=0;x<3;x++)r(C.clone().add(new ze(Math.cos(x*2.4),0,Math.sin(x*2.4)).multiplyScalar(k.r)),k.r*i(.2,.42),g*i(.2,.5))}for(let k=p-12;k<=m+12;k+=2.7)for(let C=h-12;C<=b+12;C+=2.7){const g=k+i(-.95,.95),x=C+i(-.95,.95),w=On(g,x);w<2.2||w>14||s()>.8||y.some(([z,$])=>Math.hypot(z-g,$-x)<2.6)||(y.push([g,x]),f(g,x,i(6.2,11)+Math.min(w,8)*.22,s()<.16?"birch":s()<.1?"dead":"pine"))}const v=(k,C)=>{const[g,x]=Oe.point(k,C);return new ze(g,0,x)};for(const[k,C,g,x,w]of[[15.5,2.3,[2,2.8],[1.9,5],[5.5,10.5]],[20.5,3.1,[3.4,5.6],[4.2,7.2],[6.5,11.5]]]){const z=Oe.length(k);for(let $=0;$<z;$+=C){const D=v($+i(0,C*.4),k+i(-.8,.8)),P=i(x[0],x[1]);r(D,i(g[0],g[1]),P,!0),d(D.clone().setY(P*.77),i(w[0],w[1]),1)}}const M=Math.round(380*Oe.length(32)/681);for(let k=0;k<M;k++){const C=i(25,40);d(v(s()*Oe.length(C),C),i(9.5,22),2)}const S=Math.round(9e3*(m-p+16)*(b-h+16)/18496);for(let k=0;k<S;k++){const C=i(p-8,m+8),g=i(h-8,b+8),[x,w,z,$]=so(C,g);if(s()>x+$*.8+w*.08+z*.02||On(C,g)<.6&&lc(C,g)<.25)continue;const D=new ze(C,0,g),P=i(.16,.46);for(let L=0;L<4;L++){const _=L*2.4,F=s()*.42;c(D.clone().add(new ze(Math.cos(_)*F,0,Math.sin(_)*F)),P*i(.65,1.25))}s()<.1?n(D,i(.32,.7)):s()<.12?u(D):s()<.04&&l(D)}return a.mount(t,o),{tree:{x:y[0]?.[0]??0,z:y[0]?.[1]??0,h:8.5}}}const{bounds:uc,walls:dc,arches:hc,sigils:pc,decor:Za,modules:mc,rim:Gn}=ge,gc={wall:1,low:0,curtain:2};function xc(t,e,o){const a=zs(t,e,o,60213),{rng:s,colours:{stone:i,grey:f,dark:d},sets:r}=a;for(const[u,l,p,h,m,b]of dc){const y=Math.hypot(p-u,h-l),v=Math.max(1,Math.round(y));a.wall((u+p)/2,(l+h)/2,Math.atan2(-(h-l),p-u),v,m+(gc[b]??0))}for(const[u,l,p]of hc)a.arch(u,l,p,0,1,!1);let c=0;for(const u of Za)if(u.kind==="pillar"){a.base(u.x,u.z,u.yaw),a.obstacle(0,.5),a.block(0,.08,0,1.12,.16,1.12,d),a.block(0,.23,0,.94,.14,.94,f);const l=s()<.34,p=l?2+Math.floor(s()*3):7;for(let h=0;h<p;h++)a.shaft(a.jit(.015),.5+.42*h,a.jit(.015),.33,.35,.41,h%3?i:f,10,r.masonry);if(!l)a.block(0,3.42,0,.84,.18,.84,f),a.block(0,3.58,0,1.02,.16,1.02,i);else for(let h=0;h<3;h++)a.rubble(a.jit(1.3),a.jit(1.3),.12+s()*.16);a.base(0,0)}else if(u.kind==="brazier")a.brazier(u.x,u.z);else if(u.kind==="grave")a.grave(u.x,u.z,c%4,c++,0,c%3===0);else if(u.kind==="rubble")for(let l=0;l<6;l++)a.rubble(u.x+a.jit(1.4),u.z+a.jit(1.4),.1+s()*.22);const n=Gn.length(0);for(let u=0,l=Math.round(n/4);u<l;u++){const[p,h]=Gn.point(s()*n,0),m=1.4+s()*1.4,b=Math.hypot(p,h)||1;a.rubble(p*(1-m/b),h*(1-m/b),.08+s()*.18)}return a.mount(),Ss(t,pc.map(([u,l,p])=>[u,l,p,0])),a.fires}function bc(t,e,o){const a=lo(e),{cart:s}=Qo(a),{tripodFire:i,torch:f}=Oo(a),{awning:d}=Hn(a);let r=0;for(const c of Za)c.kind==="cart"?s(c.x,c.z,c.yaw):c.kind==="torch"?f(c.x,c.z,c.yaw,.74):c.kind==="hearth"?i(c.x,c.z,.3,1.15):c.kind==="awning"&&d(c.x,c.z,c.yaw,c.w,c.d,r++%2===0);return a.mount(t,o),{fires:a.fires,contacts:a.contacts}}function vc({canvas:t,biomeId:e="vesper",pixelRatio:o,tier:a}={}){return Eo({canvas:t,groundMap:rc,biomeId:e,pixelRatio:o,tier:a})}function rl(t,{biomeId:e,chests:o=[],caches:a=[],well:s=null,actorContacts:i=0}={}){const{scene:f,shared:d}=t;e&&t.setBiome(e);const r=new Ue;r.name=ge.id==="vesper_hollows"?"Vesper Hollows":"Vesper Ruins",f.add(r);const c=[],n=bc(r,c,d),u=[...n.fires,...xc(r,c,d)],{tree:l}=fc(r,c,d),p=sn(t,r,ge.structures??v0,u,{biomeId:e}),h=[...c,...n.contacts,...p.contacts],[m,b,y,v]=uc;Vo(r,u,d,{bounds:[m-10,b-10,y+10,v+10],floor:()=>0,mist:"woodland",spores:1100,beams:mc.filter(D=>D.kind!=="spawn"&&D.kind!=="cache").map(D=>[D.cx-2.4,D.cz-1.2])});const M=Zo(r,d,o,e,a,s);c.push(...M.obstacles),t.cinema&&t.setTurf(Zn(t,{obstacles:[...c,...p.ground]})),h.push(...M.contacts);const S=Array.from({length:i},()=>({x:0,y:0,z:0,hp:0,progress:1})),k=Wo(r,h,S),C=No(r,u,6,t);let g=!0;function x(D,P,L){L&&(C.update(P,D,{x:L.x,y:L.y??0,z:L.z},g),g=!1),M.update(D,P)}function w(D){S.forEach((P,L)=>{const _=D[L];_?Object.assign(P,{x:_.x,y:_.y??0,z:_.z,hp:_.hp??1,progress:_.progress??0}):Object.assign(P,{hp:0,progress:1})}),S.length&&k()}const z=new Set([d.foliage.atlas,...Object.values(d.foliage.bark)]);function $(){M.dispose(),C.dispose(),r.traverse(D=>{D.geometry?.dispose();for(const P of[D.material,D.customDepthMaterial].flat())if(P){for(const L of[P.map,P.normalMap,P.roughnessMap])L&&!z.has(L)&&L.dispose();P.dispose()}}),r.removeFromParent()}return{root:r,update:x,houses:p,snapLights:()=>g=!0,syncChests:tn,getChestLidStates:Ho,updateActorContacts:w,fireLights:u,activeFireLights:C.active,obstacles:c,tree:l,dispose:$}}function wc(t,e=.3){const o=t.length/3,a=new Float32Array(t.length),s=new Float32Array(o),i=new Float32Array(o);for(let n=0;n<t.length;n+=9){const u=t[n+3]-t[n],l=t[n+4]-t[n+1],p=t[n+5]-t[n+2],h=t[n+6]-t[n],m=t[n+7]-t[n+1],b=t[n+8]-t[n+2],y=l*b-p*m,v=p*h-u*b,M=u*m-l*h,S=Math.sqrt(y*y+v*v+M*M)||1,k=n/3;s[k]=y,s[k+1]=v,s[k+2]=M,i[k]=y/S,i[k+1]=v/S,i[k+2]=M/S}let f=1024;for(;f<o*1.5;)f*=2;const d=new Int32Array(f).fill(-1),r=new Int32Array(o),c=new Int32Array(o);for(let n=0,u=0;n<o;n++,u+=3){let l=Math.imul(Math.round(t[u]*400),73856093)^Math.imul(Math.round(t[u+1]*400),19349663)^Math.imul(Math.round(t[u+2]*400),83492791);l=Math.imul(l^l>>>15,739982445),l=(l^l>>>13)&f-1,c[n]=l,r[n]=d[l],d[l]=n}for(let n=0,u=0;n<o;n++,u+=3){const l=n-n%3,p=t[u],h=t[u+1],m=t[u+2],b=i[l],y=i[l+1],v=i[l+2];let M=0,S=0,k=0;for(let g=d[c[n]];g>=0;g=r[g]){const x=g*3,w=g-g%3;Math.abs(t[x]-p)+Math.abs(t[x+1]-h)+Math.abs(t[x+2]-m)>.006||i[w]*b+i[w+1]*y+i[w+2]*v<e||(M+=s[w],S+=s[w+1],k+=s[w+2])}const C=Math.sqrt(M*M+S*S+k*k);a[u]=C>0?M/C:b,a[u+1]=C>0?S/C:y,a[u+2]=C>0?k/C:v}return a}const jn=(t,e,o,a,s)=>e.map((i,f)=>i+.5*s*(o[f]-t[f]+s*(2*t[f]-5*i+4*o[f]-a[f]+s*(3*(i-o[f])+a[f]-t[f]))));function yc(t,e,o=!0){const a=t[0].length,s=o?2*a:a,i=[],d=[t[0].map(([n,u,l])=>[e[0]+(n-e[0])*1.3,Math.min(u,0)-.05,e[1]+(l-e[1])*1.3]),...t],r=[];for(let n=0;n<d.length-1;n++)for(const u of[0,.5])r.push(d[n].map((l,p)=>u?jn(d[Math.max(0,n-1)][p],l,d[n+1][p],d[Math.min(d.length-1,n+2)][p],u):l));r.push(d.at(-1));const c=o?r.map(n=>n.flatMap((u,l)=>[u,jn(n[(l+a-1)%a],u,n[(l+1)%a],n[(l+2)%a],.5)])):r;for(let n=1;n<c.length;n++){const u=c[n-1],l=c[n];for(let p=0;p<s;p++){const h=(p+1)%s;i.push(...u[p],...l[p],...u[h]),n<c.length-1&&i.push(...l[p],...l[h],...u[h])}}return i}function _o(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296}function Mc(t,e,o){const a=_o(713),s=_o(61),i=[],f=[],d=[],r=[],c=new Map,n=new de,u=new de,l=new de,p=new B,h=new St;let m=1;function b(w,z,$=0,D=1){m=D,n.makeRotationY($).scale(new B(D,D,D)).setPosition(w,0,z)}function y(w,z,$,D){const P=new B(w,0,z).applyMatrix4(n);i.push({x:P.x,z:P.z,r:$*m,kind:D})}function v(w,z,$,D){const P=new B(w,z,$).applyMatrix4(n);f.push({x:P.x,y:P.y,z:P.z,size:.71*m,power:D,clear:.66*m})}function M(w,z,$,D){const P=new B(w,z,$).applyMatrix4(n);d.push({x:P.x,y:P.y-.4,z:P.z,size:.5*m,power:D})}function S(w){const z=new B().applyMatrix4(n);r.push({x:z.x,z:z.z,h:w*m})}function k(w,z,$,D,P,L="stone",_=0,F=0,A=0){u.makeRotationFromEuler(new Ws(_,F,A,"YXZ")).setPosition($,D,P),l.multiplyMatrices(n,u);const T=o.merge?.[L]??L;c.has(T)||c.set(T,{points:[],colors:[],aux:[]});const{points:R,colors:q,aux:I}=c.get(T),N=w.attributes.position;h.set(z);let Q=1;for(let K=0,ot=w.index?.count??N.count;K<ot;K++){if(K%3===0){const X=.88+.22*s();Q=T==="powder"?1:X}p.fromBufferAttribute(N,w.index?w.index.getX(K):K).applyMatrix4(l),R.push(p.x,p.y,p.z);const Y=Q*(.72+.28*Math.min(1,Math.max(0,p.y*1.7)));q.push(h.r*Y,h.g*Y,h.b*Y),I.push(.22+.25*s(),L==="metal"?1:0,0)}w.dispose()}function C(w,z,$,D,P,L,_,F,A=0,T=0){const R=T?new Le(D,P,L,1,T):new yt(D,P,L);k(R,_,w,z,$,F,0,0,A)}function g(w,z,$,D,P,L="timber",_=7){const F=new B(...w),A=new B(...z),T=A.clone().sub(F),R=new Z(D,$,T.length(),_);R.applyQuaternion(new Vs().setFromUnitVectors(new B(0,1,0),T.normalize())),F.lerp(A,.5),k(R,P,F.x,F.y,F.z,L)}function x(){for(const[w,{points:z,colors:$,aux:D}]of c){const P=new io;P.setAttribute("position",new bt(z,3)),P.setAttribute("color",new bt($,3)),P.setAttribute("aux",new bt(D,3)),w==="powder"?P.setAttribute("normal",new Gt(wc(z),3)):P.computeVertexNormals();const L=w==="glass"||w==="signal",_=new qo({vertexColors:!0,roughness:w==="ice"?.31:.86});if(L&&(_.emissive.set(w==="signal"?3342291:o.blue?4639487:16742177),_.emissiveIntensity=3.8),w==="timber"||w==="cloth"){const T=[];for(let R=0;R<z.length;R+=3)T.push(z[R]+z[R+2]*.4,z[R+1]+z[R+2]*.57);P.setAttribute("uv",new bt(T,2)),_.normalMap=w==="timber"?_0():T0()}const F=w==="cloth"?"canvas":["metal","stone","timber","powder","ice"].includes(w)?w:"";t.patch(_,!0,!1,!1,F);const A=new Zt(P,_);A.name="Buried Hour / "+w,A.castShadow=A.receiveShadow=!L,e.add(A),t.register(A)}c.clear()}return{at:b,put:k,box:C,strut:g,solid:y,fire:v,fires:f,lamp:M,lamps:d,fir:S,firs:r,circles:i,rng:a,mount:x,options:o,size:()=>m}}const ue={z:-23.5,spans:[0,12.5]};function kc(t,e){const o=Math.abs(e-ue.z)/4.52;return o>=1||!ue.spans.some(a=>Math.abs(t-a)<1.85)?0:.43*(1-o*o)}const Ge=3753046,qn=13933136,zc=7830928,Yn=7883577;function Sc(t,e){const{snow:o,ice:a}=e,{box:s,put:i,strut:f,solid:d,at:r,rng:c,lamp:n}=t,u=h=>kc(0,ue.z+h)*(t.options.deckScale??1);function l(){for(let h=-13;h<=13;h++){const m=h*.33,b=u(m);s(0,b-.094,m,3.74+c()*.14,.19,.324,h%3?Yn:9789253,"timber",0,.015);for(const y of[-1,1]){const v=.49+c()*.65+(y===1?e.lee*.25:0);s(y*(1.86-v*.5),b+.023,m,v,.09,.337,o,"powder",y*.044,.026),h%2===0&&s(y*1.29,b+.018,m,.074,.032,.077,Ge,"metal")}h%6===0&&s(0,b+.019,m,2.83,.036,.078,qn,"metal")}for(const h of[-1,1]){const m=1.83*h;for(let b=-10;b<=10;b++)d(m,b*.4,.21,"bridge");for(const b of[-4.08,-2.04,0,2.04,4.08]){const y=Math.abs(b)>4,v=u(b)+(y?1.88:1.14);s(m,v/2-.05,b,.33,v+.1,.33,Yn,"timber",0,.022);for(const M of[.1,.36])s(m,v-M,b,.408,.09,.408,qn,"metal",0,.015);if(y){s(m,.31,b,.58,.62,.58,zc,"stone",0,.057),s(m,v+.21,b,.32,.46,.32,Ge,"glass"),h*b>0&&n(m,v+.21,b,.5);for(const M of[-.18,.18])for(const S of[-.18,.18])s(m+M,v+.21,b+S,.055,.5,.055,Ge,"metal");f([m,v+.42,b],[m,v+.79,b],.409,.053,Ge,"metal",4),f([m,v+.51,b],[m,v+.84,b],.37,.026,o,"powder",4)}else s(m,v+.045,b,.44,.13,.44,o,"powder",0,.056);if(!(b>4)){s(m,(u(b)+u(b+2.04))/2+.68,b+1.02,.14,.26,2.04,6898997,"timber",0,.012);for(const M of[1.05]){const S=k=>[m,u(b+2.04*k)+M-.65*k*(1-k),b+2.04*k];for(let k=0;k<6;k++){const C=S(k/6),g=S((k+1)/6);f(C,g,.064,.064,6898997),M>1&&(f([C[0],C[1]+.043,C[2]],[g[0],g[1]+.043,g[2]],.055,.055,o,"powder"),f([m,C[1]-.13-c()*.31,C[2]],C,.005,.048,a,"ice",5))}}}}}}function p(){for(let h=-23;h<=23;h++)if(!ue.spans.some(m=>Math.abs(m-h)<2.56)){for(const m of[-1,1]){const b=ue.z+m*(3.39+c()*.34);if(r(h,b),i(new it(1).scale(.96,.18+c()*.34,.82),5011614,0,-.05,0,"ice"),e.drift(0,m*.2,.97,.85,.33+c()*.29),h%3===0)for(let y=0;y<4;y++){const v=c()-.5;f([v,0,-m*.36],[v+.21,.45+c()*.94,-m*.74],.24,.014,y%2?7588328:4431557,"ice",5)}}for(let m=0;m<3;m++){r(h,ue.z+c()*5-2.5);const b=.17+c()*.61;i(new it(b).scale(1.42,.146,.78),m%2?6989758:3897756,0,.012,0,"ice")}}}return{bridge:l,channelIce:p}}const W=14347260,Be=9686254,Kn=Math.PI*2;function Lc({put:t,strut:e,solid:o,rng:a,options:s,fir:i,size:f=()=>1}){const d=s.uniform?0:1;function r(l,p,h,m,b){const y=s.drift??"curl",[v,M,S]={curl:[1,1,.46],ripple:[.4,1.28,.22],bank:[1.6,.79,.66]}[y],k=b*v;if(k>.92){const z=Math.min(.89,.85*Math.sqrt(1-.76/k)),$=l+h*M*d*S*(z-.48),D=h*M*z,P=m*z;if(D>1.3*P)for(const L of[-1,0,1]){const _=L?.85*P:P;o($+L*(D-_),p,_,"drift")}else if(P>1.3*D)for(const L of[-1,0,1]){const _=L?.85*D:D;o($,p+L*(P-_),_,"drift")}else o($,p,.5*(D+P),"drift")}const C=k>.92?b*v:Math.min(b*v,.6),g=[];for(const[z,$]of[[1,.05],[.8,.24],[.52,.64],[.23,.91],[0,1]]){const D=[];for(let P=0;P<13;P++){const L=Kn*P/13,_=z*(.89+a()*.2);D.push([h*M*(_*Math.cos(L)+d*S*(z-.48)),C*($+_*.13*Math.sin(L*3))-.027,_*m*Math.sin(L)])}g.push(D)}const x=new io,w=f()*Math.max(h*M,m)>2;x.setAttribute("position",new bt(yc(g,[h*M*d*S*.52,0],w),3)),t(x,W,l,0,p,"powder")}function c(l,p,h,m,b,y=1){for(let v=0;v<m;v++){const M=l+v*b,S=y*(.17+.6*a());e([M+.045,p-S,h],[M,p,h],.005,.105*S,Be,"ice",5)}}function n(l){const p=.19*l,h=l*.235,m=.92/(l*.65+.2);if(o(p*.25*m,0,.044*l-.025*l*m,"pine"),s.firs){i(l),r(.35,0,h,h*.84,.45);return}e([0,-.2,0],[p*.25,l*.65,0],.044*l,.019*l,5389622),e([p*.25,l*.65,0],[p,l,0],.021*l,.006*l,6309686);for(let b=0;b<6;b++){const y=b/6,v=h*(1-y*.83),M=p*y**2,S=l*(.35+.119*b);for(let k=0;k<8;k++){const C=k*Kn/8+b*1.61+a()*.18,g=Math.cos(C),x=Math.sin(C),w=v*(.78+.35*a()),z=l*(.104+.045*a())*(1-.66*y),$=[M+w*g+.1*v,S-z,w*x];e([M,S,0],$,.31*v,.018,k%3?2177346:3558481,"needles",5);for(const P of[-1,1]){const L=[$[0]-w*(.14*g+P*.18*x),$[1]+z*.08,$[2]-w*(.14*x-P*.18*g)];e([M+w*.25*g,S-.24*z,w*.25*x],L,.18*v,.003,2376011,"needles",5)}const D=v*(.18+d*g*.07);e([M+.035,S+.17*v,0],[$[0],$[1]+D*.42,$[2]],D+v*.1,.025,k%3?13098218:11389154,"powder",5)}}e([p*.76,l*.91,0],[p+.12,l*1.04,0],.24,.012,W,"powder"),r(.35,0,h,h*.84,.45)}function u(l,p){for(let h=-2;h<=2;h++){const m=l*(.69+a()*.36),b=h*1.36;if(o(b,0,.96,"cliff"),e([b,-.7,0],[b+.34,m,-.3],1.17,.87,h%2?4675700:3752789,"stone",6),r(b,-.18,1.42,1.17,.63),t(new it(1).scale(1.13,.56,1.04),W,b+.3,m,-.3,"powder"),p){for(let y=0;y<5;y++){const v=b+y*.27-.54;e([v,0,1.25],[v-.14,m*(.66+.32*a()),.71],.42,.18,[5611718,7056077,11723765][y%3],"ice",5)}c(b-.5,m*.77,1.22,8,.16,3)}}if(p)for(let h=-2.5;h<=2.5;h++)o(h*1.14,.62,.88,"falls")}return{drift:r,icicles:c,pine:n,cliff:u,lee:d,snow:W,ice:Be}}function $c(t,e,o,a,s){const i=new Ns().copy(new co(1,1)),f=_o(383),d=Float32Array.from({length:Math.max(o,9800)*4},()=>f());i.setAttribute("seed",new Os(d,4)),i.instanceCount=o;const r=new Yo({uniforms:{clock:e,hero:s,wind:{value:a},offset:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
void main(){gl_FragColor=vec4(.8,1.,1.3,alpha*max(0.,1.-dot(tex,tex)));}`}),c=new Zt(i,r);return c.frustumCulled=!1,c.renderOrder=9,t.add(c),(n,u)=>{r.uniforms.offset.value+=e.value*(r.uniforms.wind.value-u),r.uniforms.wind.value=u,i.instanceCount=Math.min(d.length/4,n)}}const pt=14918742,je=10315064,ae=3487814,Cc=6503728,Yt=9723973,wo=8554903,Pt=7929820,To=Math.PI*2;function Ac(t,e){const{box:o,strut:a,put:s,solid:i}=t;function f(n,u,l,p,h,m,b="metal",y=0,v=0){s(new jt(p,h,6,40),m,n,u,l,b,y,v)}function d(n,u,l){for(const p of[-1,1]){o(0,n+p*l*.9,u,l*1.56,l*.12,l*.23,pt,"metal"),a([0,n,u],[0,n+p*.81*l,u],.025,.56*l,Pt,"signal",4);for(const h of[-1,1])a([0,n,u+.04],[h*.69*l,n+p*.87*l,u+.04],.052,.052,je,"metal")}}function r(){for(const n of[-1,1]){const u=n*2.43;for(const l of[-1.2,1.2]){i(u,l,.58,"lift pier"),o(u,.52,l,1.04,1.09,1.04,wo,"stone",0,.066),o(u,3.31,l,.51,5.68,.56,Cc,"timber",0,.035);for(const p of[1.16,1.49,4.04,5.39,5.87])o(u,p,l,.61,.149,.66,pt,"metal",0,.019);a([u,4.53,l],[n*1.34,5.78,l],.132,.16,Yt)}for(const l of[-1,1])a([u,1.33,1.2*l],[u,5.37,-1.2*l],.133,.14,Yt);o(u,6.17,0,.78,.24,3.41,W,"powder",0,.062);for(const l of[-.44,0,.44])i(u,l,.22,"lift brace");o(u,.72,0,.16,.3,1.4,Yt,"timber",0,.02),a([n*1.42,3.3,0],[n*1.42,6.27,0],.047,.047,ae,"metal"),f(n*1.42,6.27,0,.5,.102,je,"metal",0,Math.PI/2),a([n*1.42,6.77,0],[n*1.42,12,-16],.047,.047,ae,"metal"),o(n*1.42,.92,0,.11,1.47,2.65,Yt,"timber");for(const l of[-1.27,1.27]){o(n*1.41,1.78,l,.142,3.6,.158,ae,"metal");for(const p of[.31,1.53,3.09])o(n*1.41,p,l,.19,.153,.21,pt,"metal")}for(const l of[.28,1.52])o(n*1.42,l,0,.16,.14,2.83,pt,"metal");o(n*1.42,1.66,0,.21,.118,2.69,W,"powder");for(let l=0;l<7;l++)i(n*1.41,-1.14+.38*l,.2,"lift cage");e.drift(u,1.36,1.29,1.04,.78)}for(const n of[-1.2,1.2])o(0,5.85,n,5.88,.52,.52,Yt,"timber"),o(0,6.21,n,6.03,.25,.72,W,"powder",0,.109);e.icicles(-2.87,6.21,1.48,30,.19,1.55);for(let n=-5;n<=5;n++)o(n*.254,.026,0,.24,.066,2.76,Yt,"timber"),o(n*.254,1.72,-1.31,.087,3.24,.119,ae,"metal");for(let n=-3;n<=3;n++)i(n*.44,-1.32,.24,"cage back");o(0,3.42,0,3.43,.31,3.06,ae,"metal",0,.042),o(0,3.64,0,3.49,.168,3.11,W,"powder",0,.08),o(0,3.44,1.55,2.94,.079,.06,Pt,"signal");for(let n=0;n<16;n++){const u=To*n/16,l=Math.cos(u),p=Math.sin(u);a([l*.27,5.37+p*.27,1.88],[l*1.27,5.37+p*1.27,1.88],.078,.062,je,"metal"),o(l*1.37,5.37+p*1.37,1.88,.21,.18,.29,pt,"metal",u)}for(const n of[.42,1.17,1.31])f(0,5.37,1.91,n,.085,pt);f(0,5.37,2.01,.94,.038,Pt,"signal"),s(new Z(.76,.76,.126,24),ae,0,5.37,2,"metal",Math.PI/2),d(5.37,2.13,.642);for(const n of[1.43,1.79,2.15]){o(0,.042,n,2.86,.071,.312,Yt,"timber");for(const u of[-1,1])o(u*1.27,.089,n,.17,.038,.274,Pt,"signal")}}function c(){for(let n=0;n<24;n++){const u=To*n/24,l=Math.sin(u),p=Math.cos(u);s(new yt(.66,.144,.55),n%2?wo:5529464,l*2.68,.024,p*2.68,"stone",0,u),s(new yt(.07,.035,n%3?.24:.47),n%3?pt:Pt,l*2.64,.112,p*2.64,n%3?"metal":"signal",0,u)}for(const n of[1.72,2.27,3.04])f(0,.06,0,n,.031,n===2.27?Pt:pt,n===2.27?"signal":"metal",Math.PI/2);for(const n of[-1,1]){for(const u of[-1,1]){const l=n*2.17,p=u*1.55,h=u<0?4.21:1.91;i(l,p,.57,"dial spire"),o(l,.24,p,1.04,.51,1.04,wo,"stone",0,.061),a([l,.44,p],[l,h,p],.635,.337,4610169,"stone",5);for(const m of[.61,h-.18])o(l,m,p,.924,.141,.925,pt,"metal",0,.035);o(l,(h+.35)*.5,p+.48,.079,h-.87,.09,Pt,"signal"),a([l,h-.08,p],[l+n*.22,h+1.31,p],.52,.01,Be,"ice",5),e.drift(l,p,1.04,.81,.53)}for(let u=0;u<6;u++){const l=n*(.28+u*.51);s(new ht(.23).scale(.79,1.88,.77),u%2?Pt:pt,Math.sin(l)*1.89,3.49+Math.cos(l)*1.89,0,u%2?"signal":"metal",0,0,-l)}}f(0,3.49,0,1.89,.076,je),f(0,3.49,0,1.54,.044,Pt,"signal"),f(0,3.49,0,1.72,.061,pt,"metal",.93,.54),f(0,3.49,0,1.72,.061,pt,"metal",-.93,-.54),d(3.49,.22,1.06)}return{lift:r,frostDial:c}}function Pc(t,e,o){const a=[],s=[];for(const[d,r]of e)for(let c=0;c<54;c++){const n=To*c/54,u=.5+c%9*.16;a.push(d+u*Math.cos(n),c*.447%4.8,r+u*Math.sin(n)),s.push(.21,1,.81)}const i=new io;i.setAttribute("position",new bt(a,3)),i.setAttribute("color",new bt(s,3));const f=new Yo({uniforms:{clock:o,pxScale:u0},transparent:!0,depthWrite:!1,vertexColors:!0,blending:ra,vertexShader:`
uniform float clock,pxScale;
varying vec3 tint;
void main(){
vec3 p=position;
p.y=mod(p.y+clock*.54,4.8);
p.x+=.18*sin(1.73*p.y+position.x);
tint=color*sin(p.y*.6545);
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
gl_PointSize=clamp(95./gl_Position.w,1.,10.)*pxScale;
}`,fragmentShader:`
varying vec3 tint;
void main(){
float d=length(gl_PointCoord-.5)*2.;
gl_FragColor=vec4(tint*(1.-smoothstep(0.,1.,d)),.84);
}`});t.add(new Gs(i,f))}const ct=12616514,Bt=16762218,kt=3619143,Ut=7620152,Dt=5781034,Et=6908025,se=9606049,Dc=9969979,qe=2*Math.PI;function Fc({box:t,put:e,solid:o,strut:a,rng:s,fire:i,lamp:f,options:d,size:r},{drift:c,lee:n,icicles:u}){function l(g,x,w,z,$){const D=Math.sin($),P=Math.cos($);function L(_,F,A,T,R,q=0,I="metal"){e(_.scale(z,z,z),F,g+z*A,x+z*(T*P+R*D),w+z*(R*P-T*D),I,-$,0,q)}L(new Z(1,1,.32,24).rotateX(Math.PI/2),kt,0,0,0),L(new Z(.89,.89,.047,24).rotateX(Math.PI/2),1974835,0,0,.17,0,"dial");for(const[_,F]of[[1,.077],[.875,.018],[.55,.019],[.48,.012],[.18,.018]])L(new jt(_,F,6,36),_===1?ct:Bt,0,0,.21);for(let _=0;_<24;_++){const F=qe*_/24,A=Math.cos(F),T=Math.sin(F);L(new yt(.115,.16,.17),ct,A*1.05,T*1.05,0,F),_%2?L(new ht(.04),Bt,A*.78,T*.78,.23):(L(new yt(.2,.048,.024),Bt,A*.715,T*.715,.23,F),L(new ht(.076).scale(1.48,.75,.5),Bt,A*.59,T*.59,.23,F),L(new yt(.275,.024,.016),ct,A*.325,T*.325,.21,F))}for(const[_,F]of[[145,.59],[30,.82]]){const A=_*Math.PI/180;L(new yt(F,.067,.05),16765063,F*.5*Math.cos(A),F*.5*Math.sin(A),.285,A,"dial"),L(new ht(.089).scale(1.46,.79,.55),Bt,F*Math.cos(A),F*Math.sin(A),.285,A)}L(new ht(.12),Bt,0,0,.33)}function p(){for(const x of[-1.1,0,1.1])for(const w of[-1.4,0,1.4])o(w,x,.87,"cottage");t(0,.99,0,4.34,2.08,3.7,se,"stone",0,.06);for(let x=0;x<11;x++)t(0,2+x*.2,0,4.37-x*.39,.19,3.65,x%2?Ut:Dt,"timber");for(let x=-2;x<=2;x++)t(x,.91,1.875,.14,2.25,.14,Dt,"timber");for(const x of[-1,1]){const w=x*1.25,z=-x*.81;t(w,2.72,0,3.77,.21,4.51,Dt,"timber",z);for(let $=0;$<8;$++)t(w,2.84,-1.96+$*.56,3.8,.14,.53,$%2?Et:kt,"stone",z);t(w,3.136+n*x*.105,-.03,3.88,.38+n*x*.16,4.58,W,"powder",z,.13);for(let $=0;$<7;$++){const D=x*(.38+$*.304);e(new Fe(1,1).scale(.46,.112,.41),W,D,4.71-Math.abs(D)*1.04+.19*n*x,2.12,"powder",0,0,z)}t(w,2.69,2.32,3.98,.21,.21,Ut,"timber",z,.03),t(w,2.75,2.44,3.86,.029,.03,ct,"metal",z);for(const $ of[-.7,0,.7])u(w+$,2.67-$*x,2.34,3,.076,.7);t(x*2.56,1.64,0,.2,.26,4.72,Dt,"timber"),t(x*2.55,1.83,0,.39,.22+x*n*.1,4.64,W,"powder",0,.1),c(x*2.17,.1,1.52,2.97,1.2+x*n*.43),c(x*1.33,2,1.73,1.16,1.02+x*n*.37)}t(0,2.04,1.93,4.47,.2,.22,Ut,"timber"),t(0,1.93,1.99,1.21,1.65,.15,kt,"timber");for(const x of[-.3,0,.3])for(let w=0;w<3;w++)t(x,1.58+.37*w,2.08,.236,.294,.063,4334853,"glass");f(0,2.05,2.95,.7),t(0,1.29,2.06,1.48,.18,.4,Dt,"timber"),l(0,3.05,1.89,.459,0),t(-1,3.65,-.75,.66,2.19,.63,Et,"stone",0,.05);for(const x of[4.44,4.75])t(-1,x,-.75,.82,.12,.82,se,"stone",0,.035);t(-1,4.88,-.75,.89,.2,.89,W,"powder",0,.08),c(.1,2.36,1.66,1.25,.66)}function h(g,x,w){a([g-.67,x,w],[g+.67,x,w],.049,.049,ct,"metal");for(let z=0;z<11;z++){const $=z*.086-.43,D=1.95-Math.abs($)*1.48-s()*.19,P=.072*Math.sin(z*1.54);t(g+$+.09,x-D*.5,w+P,.104,D,.074,z%2?Dc:8394797,"cloth",.11),(z===0||z===10)&&t(g+$+.09,x-D*.5,w+P+.04,.04,D,.04,ct,"metal",.11)}for(const z of[-1,1])for(const $ of[-1,1])a([g+.08,x-.74+$*.37,w+.125],[g+.08+z*.22,x-.74,w+.125],.024,.024,Bt,"metal")}function m(){for(let g=-1;g<=1;g++){o(g*.93,0,.54,"wall");for(let x=0;x<3;x++)t(g*.93,.19+x*.4,0,.91,.396,.9,x%2?Et:se,"stone",s()*.04,.053)}t(0,1.26,0,2.92,.17,1.04,Et,"stone",0,.04),t(.12*n,1.44,0,3,.27,1.12,W,"powder",n*.047,.12),c(.9,.4,1.54,.85,.54),u(-1,1.39,.55,9,.12,.77)}function b(){for(const g of[-1,1]){const x=2.67*g;o(x,0,.71,"gate");for(let z=0;z<8;z++){const $=[1.41,1.18,1.12,1.12,1.12,1.12,1.19,1.44][z];t(x,.21+z*.44,0,$,.433,$,z%3?Et:se,"stone",0,.055)}for(const z of[.55,2.91,3.5])t(x,z,0,1.28,.083,1.28,ct,"metal");a([x,3.53,0],[x,5.01,0],.72,.025,Et,"stone",4),a([x,3.84,0],[x,5.13,0],.653,.01,W,"powder",4);const w=z=>[g*2.66*(1-z*z),3.51+1.53*z,0];for(let z=0;z<8;z++){const $=w(z/8),D=w((z+1)/8);a($,D,.55,.54,z%2?Et:se,"stone",8),a([$[0],$[1]-.21,.52],[D[0],D[1]-.21,.52],.056,.052,ct,"metal"),z>2&&(a([$[0],$[1]+.4,0],[D[0],D[1]+.4,0],.29,.24,W,"powder"),u($[0],$[1]-.31,.33,3,.111,1.3))}h(x,3.38,.72),c(x,.52,1.27,1.25,.82)}e(new ht(.47).scale(1,1.65,1.29),ct,0,5.1,.1,"metal")}function y(){for(const x of[-1,1]){o(x*1.6,0,.55,"bell"),t(x*1.6,.53,0,.84,1.17,.82,se,"stone",0,.045),t(x*1.6,2.28,0,.42,3.56,.47,Dt,"timber"),t(x*1.02,3.46,0,1.74,.21,.3,Ut,"timber",x*-.71);for(const w of[1.34,1.58,3.9])t(x*1.6,w,0,.51,.116,.53,ct,"metal")}t(0,4.14,0,4.42,.34,.63,Ut,"timber",-.056),t(0,4.37,0,4.52,.27,.74,W,"powder",-.056,.106),u(-1.97,4.23,.34,21,.2),a([0,4,0],[.32,3.47,0],.099,.082,kt,"metal");const g=[[.04,1.3],[.31,1.27],[.46,1.14],[.55,.44],[.7,.13],[.85,.04],[.85,-.06],[.73,-.04],[.47,.42],[.35,1]];e(new js(g.map(x=>new oo(...x)),16),ct,0,2.17,0,"metal",0,0,-.23),a([0,2.61,0],[-.09,1.88,0],.041,.105,kt,"metal"),e(new Fe(.168),Bt,-.09,1.86,0,"metal")}function v(){o(0,0,.235,"brazier"),a([0,0,0],[0,.43,0],.5,.38,Et,"stone",8),a([0,.38,0],[0,1.33,0],.29,.17,kt,"metal"),a([0,1.08,0],[0,1.44,0],.19,.5,ct,"metal",10);for(let g=0;g<8;g++){const x=Math.cos(g*qe/8),w=Math.sin(g*qe/8);a([x*.21,1.07,w*.21],[x*.57,1.71,w*.57],.071,.008,kt,"metal")}i(0,1.44,0,1.06)}function M(){o(0,0,.13,"lantern"),a([0,0,0],[0,2.36,0],.154,.094,Dt),a([0,1.64,0],[.6,2.25,0],.056,.051,ct,"metal"),t(.35,2.29,0,1.14,.125,.13,Ut,"timber"),t(.4,2.39,0,1.14,.094,.16,W,"powder",0,.034),a([.78,1.93,0],[.78,2.29,0],.026,.026,kt,"metal");for(const g of[1.29,1.77])t(.78,g,0,.46,.089,.46,ct,"metal");a([.78,1.78,0],[.78,2.03,0],.37,.062,kt,"metal",4),t(.78,1.54,0,.28,.42,.28,3154456,"glass"),f(.78,1.54,0,.55);for(const g of[.6,.96])for(const x of[-.18,.18])t(g,1.54,x,.056,.49,.056,kt,"metal")}function S(){for(const g of[-.54,.54])t(g,.124,0,.11,.17,2.44,Dt,"timber"),t(g,.29,1.34,.12,.16,.56,ct,"metal",0,.037),a([g,.17,1.18],[g,.52,1.55],.082,.059,Ut);for(let g=-4;g<=4;g++)t(0,.32,.241*g,1.39,.111,.213,Ut,"timber");for(const g of[-.54,.41]){for(const x of[-.14,.14])o(x,g,.47,"sled");t(0,.756,g,1.05,.744,.86,Dt,"timber",0,.18);for(const x of[-.3,.3])t(x,.77,g,.083,.78,.88,ct,"metal");t(.086*n,1.19,g,1,.13,.82,W,"powder",.072*n,.06)}}function k(){const g={fallen:.82,flat:1.5,upright:.13}[d.dial];if(l(0,.31+1.24*Math.cos(g),0,1.59,g),d.dial==="flat")o(0,0,1.6,"clock");else{const x=(1.24*Math.cos(g)-.41)*Math.tan(g),w=.35/Math.cos(g);if(d.dial==="fallen")for(const[z,$,D,P]of w0(r()))o(z,$,D,P);else for(let z=-3;z<=3;z++)o(z*.365,x,w,"clock")}c(.89,.53,1.57,1,.84),c(-1.26,.43,1.02,1.04,.64)}function C(g){for(let x=0;x<g;x++){let w=0,z=0;const $=x*qe/g;for(let D=0;D<6;D++){const P=$+s()-.5,L=w+.48*Math.cos(P),_=z+.48*Math.sin(P);a([w,.015,z],[L,.015,_],.038-.005*D,.032-.005*D,4544372,"ice",4),a([w,.018,z+.03],[L,.018,_+.03],.019,.007,Be,"ice",4),w=L,z=_}}}return{cottage:p,banner:h,arch:b,wall:m,brazier:v,lantern:M,sled:S,belfry:y,dial:k,cracks:C}}const lt=6832175,mt=9856325,Vt=12749379,Nt=6185848,he=9276567,Ye=3421505,_c=9385798,Tc=Math.PI*2;function Rc(t,e,o){const{box:a,put:s,strut:i,solid:f,rng:d}=t;function r(){for(const n of[-1,1])for(const u of[-1,1]){const l=n*1.56,p=u*1.56;f(l,p,.65,"tower");for(let h=0;h<3;h++)a(l,.2+h*.4,p,1.17-h*.09,.391,1.17-h*.09,h===1?Nt:he,"stone",0,.046);i([l,1.15,p],[n*1.21,4,u*1.21],.28,.225,lt,"timber",8);for(const h of[1.3,1.5,3.55])a(n*(1.7-h*.12),h,u*(1.7-h*.12),.55,.093,.55,Vt,"metal");e.drift(l,p,1.01,.91,.46)}for(const n of[-1,1]){for(const u of[-1,1])i([n*1.51,1.21,u*1.5],[n*1.23,3.8,-u*1.22],.125,.125,mt),i([n*1.45,2.5,u*1.41],[n*2.01,3.86,u*1.98],.154,.14,lt);for(let u=-2;u<=2;u++)f(1.4*n,.54*u,.27,"cross brace");a(n*1.4,.7,0,.14,.26,2.1,mt,"timber",0,.02),a(n*1.96,4.75,0,.17,1.2,4.08,lt,"timber"),a(n*1.96,5.32,0,.32,.21,4.23,W,"powder",0,.066);for(let u=-1;u<=1;u++)a(n*1.89,5.4,u*1.86,.187,2.48,.187,lt,"timber"),a(u*1.86,5.4,n*1.89,.187,2.48,.187,lt,"timber")}for(const[n,u,l,p,h]of[[3.83,4.46,.22,lt,"timber"],[4.02,4.63,.12,mt,"timber"],[4.12,4.57,.08,Vt,"metal"],[6.43,4.69,.21,lt,"timber"]])a(0,n,0,u,l,u,p,h);for(let n=0;n<12;n++){const u=(n-5.5)*.31;a(u,4.68,1.93,.298,1.03,.13,n%3?lt:mt,"timber"),a(u,5.76,-1.49,.306,1.12,.11,Ye,"glass"),n%3===0&&a(u,5.76,-1.35,.07,1.12,.063,lt,"timber")}a(0,5.18,1.93,4.18,.18,.27,mt,"timber"),a(0,5.3,1.93,4.31,.14,.37,W,"powder",0,.053),o.banner(.98,5.23,2.11);for(const n of[-1.4,-.58])i([n,0,2.63],[n,4.4,2.18],.077,.065,mt),f(n,2.56,.1,"ladder");for(let n=0;n<12;n++)a(-.99,.18+n*.35,2.63-n*.036,.88,.083,.14,mt,"timber");for(let n=0;n<3;n++){const u=3.73-n*1.08,l=6.5+n*.67;for(const[p,h,m]of[[0,Nt,"stone"],[.13,W,"powder"]])s(new Z(u-1.38,u,.83,4),h,0,l+.415+p,0,m,0,Math.PI/4)}e.icicles(-2.31,6.57,2.56,27,.177,1.13),i([0,8.38,0],[0,10.31,0],.128,.047,Vt,"metal"),s(new ht(.204).scale(.71,1.6,.71),Vt,0,10.32,0,"metal");for(let n=0;n<12;n++){const u=9.63+.11*Math.sin(n*.61);for(const l of[-1,1])a(.1+n*.16,u+l*(.14+n*.008),0,.17,.38-n*.025,.07,_c,"cloth")}}function c(){for(const n of[-1,1]){const u=n*2.36;for(let l=0;l<5;l++){const p=n*(2.04+l*.71);f(n*(2.3+l*.575),0,.68,"rampart");const h=l%2===0?5:4;for(let m=0;m<h;m++)a(p,.25+m*.51,0,.696,.495,1.08,(l+m)%3?he:Nt,"stone",0,.044);a(p,h*.51+.055,0,.73,.18,1.25,W,"powder",n*e.lee*.037,.058),l%2===0&&e.icicles(p-.26,h*.51,.6,4,.12)}for(let l=0;l<9;l++){const p=l===0||l===7?1.5:1.29;a(u,.242+l*.49,0,p,.478,1.56,l%3?Nt:he,"stone",0,.059)}a(u,4.47,0,1.6,.17,1.91,W,"powder",0,.08);for(const l of[.69,3.1,4.16])a(u,l,0,1.37,.095,1.65,Vt,"metal");o.banner(u,3.93,.89),e.drift(n*3.96,.65,1.59,1.13,.84);for(let l=0;l<5;l++){const p=n*(3.05+l*.47);i([p,0,.65],[p,1.71+d()*.33,1.34],.154,.018,mt),f(p,.92,.25,"stake")}i([n*2.9,.72,.93],[n*5.22,.72,.93],.085,.086,lt)}a(0,3.84,0,4.31,.58,1.32,lt,"timber"),a(0,4.19,0,4.38,.21,1.46,W,"powder",0,.086);for(let n=-4;n<=4;n++){const u=.36*n;i([u,2.57,0],[u,3.64,0],.057,.069,Ye,"metal"),i([u,2.32,0],[u,2.74,0],.001,.125,Ye,"metal",4),s(new ht(.059),Vt,u,2.9,.12,"metal")}for(const n of[2.9,3.29])a(0,n,0,3.62,.093,.18,Ye,"metal");s(new jt(.45,.058,6,20),Vt,0,3.81,.72,"metal"),s(new ht(.32).scale(.68,1.6,.45),Vt,0,3.81,.75,"metal")}return{tower:r,fort:c}}function Ic(t,e){const{box:o,put:a,strut:s,solid:i,rng:f}=t;function d(){for(let r=-3;r<=3;r++){const c=r===-2?7:r<0?4:2+Math.floor(f()*2);i(r*.92,-1.55,.56,"inn");for(let n=0;n<c;n++)o(r*.92,.221+n*.442,-1.55,.89,.436,.79,n%2?Nt:he,"stone",0,.056);o(r*.92,c*.442+.054,-1.55,.93,.15,.86,W,"powder",.04,.061)}for(let r=0;r<10;r++)o(1.73,.031,-1+r*.29,2.63,.064,.264,mt,"timber");for(const r of[-2.78,-.49])o(r,1.41,1.45,.26,2.83,.25,lt,"timber"),i(r,1.45,.2,"inn"),s([r,2.6,1.45],[r+.14,3.24,1.46],.111,.012,mt);for(const r of[-1.6,-.08,1.43])s([-3.2,2.53,r],[-1.59,4.26,r],.163,.15,lt),s([-1.59,4.26,r],[-.49,2.68,r],.13,.17,mt),s([-2.93,2.63,r],[-.27,2.63,r],.096,.13,lt);for(let r=0;r<7;r++){const c=-1.43+.47*r;if(o(-2.47,3.48,c,2.62,.154,.45,lt,"timber",.81),o(-2.55,3.66,c,2.59,.21,.5,W,"powder",.81,.05),!(r===3||r===5)){o(1.48,.89,c,3.22,.17,.439,lt,"timber",-.46),o(1.56,1.02,c,3.19,.21,.467,W,"powder",-.46,.05);for(let n=0;n<3;n++)i(n<2?.55+1.1*n:2.49,c,n<2?.6:.54,n<2?"roof":"eave")}}o(1.45,.89,1.69,3.44,.24,.21,mt,"timber",-.46),o(.95,.42,-.03,1.9,.84,3.8,Nt,"stone",0,.06),o(-1.69,.22,1.45,2.45,.46,.6,Nt,"stone",0,.052);for(let r=0;r<4;r++)i(-2.62+r*.63,1.45,.41,"sill");for(let r=0;r<9;r++){const c=r*Tc/9;a(new it(.235),he,-1.58+.52*Math.cos(c),.45,1.53+.36*Math.sin(c),"stone")}t.fire(-1.58,.67,1.58,.74);for(let r=0;r<24;r++){const c=f()*6-3,n=1.94+f()*.74;a(new it(.058+f()*.17),r%2?he:Nt,c,.041,n,"stone")}e.drift(2.7,.84,1.47,1.51,.69),e.drift(-2.99,-.1,1.06,1.94,.83),e.icicles(-3.32,2.61,1.65,5,.11)}return{inn:d}}const Kt=8277044,re=5320745,Xt=3685195,ie=12618315;function Bc(t,e){const{strut:o,solid:a,box:s,put:i,rng:f}=t;function d(){for(const c of[-1,1]){for(const n of[-.58,.58])i(new Z(.25,.25,.14,12),Xt,c*.64,.39,n,"metal",0,0,Math.PI/2),i(new jt(.19,.037,5,12),ie,c*.725,.39,n,"metal",0,Math.PI/2);s(.78*c,1.03,0,.129,.89,1.81,re,"timber",-c*.186),s(0,1.03,c*.858,1.48,.89,.13,Kt,"timber");for(const n of[-.58,.58]){s(n,1.03,c*.94,.138,.91,.07,Xt,"metal");for(const u of[.79,1.31])i(new ht(.054),ie,n,u,c*.984,"metal")}for(const n of[.62,1.46])s(0,n,c*.88,1.86,.09,.17,Xt,"metal");s(c*.86,1.46,0,.159,.09,1.84,Xt,"metal");for(const n of[-1,1])a(.4*n,.5*c,.55,"ore cart")}s(0,.59,0,1.45,.145,1.85,Kt,"timber");for(let c=0;c<24;c++){const n=f()*1.32-.66,u=f()*1.42-.71;i(new it(.17+f()*.16),c%4?4542833:8698586,n,1.53-.23*Math.abs(n*u),u,"stone")}for(let c=0;c<5;c++){const n=f()-.5;o([n,1.38,.2],[n*1.43,1.8+f()*.54,.27],.186,.004,Be,"ice",5)}}function r(c=!1){for(const n of[-1,1]){for(let u=0;u<3;u++){const l=n*(2.94+u*1.36),p=4.02+f()*1.49-u*.39,h=u===0?-.28:-.97;o([l,-.4,h],[l+n*.43,p,h-.29],1.61,1.04,u%2?4675189:5858939,"stone",7),i(new it(1).scale(1.44,.59,1.34),W,l+n*.43,p,h-.29,"powder"),a(l,h,1.49,"mine"),e.drift(l,.22,1.54,1.41,1.15)}for(const u of[-2.22,-1,.21,1.44]){const l=1.81*n;s(l,1.71,u,.37,3.58,.38,Kt,"timber",n*.072,.024);for(const p of[.37,.61,2.62,3.04])s(n*(1.94-p*.072),p,u,.41,.119,.436,Xt,"metal",n*.072);o([l,2.29,u],[n*.91,3.41,u],.125,.144,re),a(l,u,.344,"mine post")}s(n*.64,.098,2.28,.107,.092,8.69,Xt,"metal"),s(n*.64,.15,2.28,.127,.016,8.69,10659501,"metal")}for(const n of[-2.22,-1,.21,1.44])s(0,3.51,n,4.63,.38,.41,re,"timber",0,.023);for(let n=-2;n<=2;n++){const u=4.47+f()*.95;i(new it(1).scale(1.36,1.16,2.21),4674934,n*1.04,u-.18,-.59,"stone"),i(new it(1).scale(1.41,.45,2.15),W,n*1.04,u+.77,-.59,"powder")}s(0,1.78,.34,3.65,3.65,.27,66056,"tunnel"),s(0,.025,.95,3.4,.051,1.16,1053990,"tunnel");for(let n=-2;n<=2;n++)a(n*.75,.34,.416,"end of track");for(const n of[-1,1])s(n*1.37,1.42,.69,.19,2.9,.195,re,"timber",n*.08),o([n*1.39,1.98,.73],[n*.71,2.94,.73],.118,.121,Kt),s(n*1.67,1.77,1.76,.063,.67,.05,ie,"metal");s(0,2.96,.71,2.94,.21,.21,re,"timber");for(const n of[-1,1])o([n*.54,2.66,2.08],[-n*.54,3.57,2.08],.061,.061,Kt),o([-n*.91,3.28,2.08],[-n*.54,3.57,2.08],.027,.117,ie,"metal"),o([-n*.54,3.57,2.08],[-n*.11,3.83,2.08],.117,.013,ie,"metal");s(0,3.84,1.5,4.88,.31,1.02,W,"powder",0,.122),e.icicles(-2.1,3.84,1.93,26,.164,1.53),s(0,3.51,1.82,1.32,.71,.11,Xt,"metal",0,.054);for(let n=0;n<18;n++){const u=-1.85+n*.488;s(0,.03,u,2.04,.073,.225,n%2?Kt:re,"timber");for(const l of[-1,1])s(l*.82,.076,u,.083,.039,.078,ie,"metal")}if(c){for(const n of[-1,1])s(0,1.59,1.71+n*.1,4.24,.29,.168,Kt,"timber",n*.65);for(const n of[-1.2,-.6,0,.6,1.2])a(n,1.71,.32,"barricade")}e.drift(1.56,2.38,1.47,1.46,.86),e.drift(-2,1.92,1.58,1.12,.58)}return{mine:r,railCart:d}}const Uc=9276567,Ke=6185848,yo=8554903,Se=3421505,ce=9856325,le=6832175,Mo=5320745,ko=12749379,Ec=7929820,Vc=4542833,zo=Math.PI*2;function Wc(t,e){const{box:o,put:a,strut:s,solid:i,rng:f}=t,{snow:d,ice:r,drift:c,icicles:n}=e,u=g=>{for(const[x,w,z,$]of y0[g])i(x,w,z,$)};function l(){u("hourglass");const g=-1.2;o(0,.18,g,1.2,.36,1.2,Ke,"stone",0,.05),o(0,.62,g,.8,.56,.8,yo,"stone",0,.05),o(0,.93,g,1,.1,1,ko,"metal");for(const x of[-1,1])a(new Z(x>0?.02:.34,x>0?.34:.02,.62,10),Ec,0,1.64+x*.33,g,"signal"),o(0,1.64+x*.68,g,.86,.08,.86,ko,"metal",0,.02);for(const[x,w]of[[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]])s([x,.98,g+w],[x,2.3,g+w],.035,.035,Se,"metal");o(0,2.42,g,.98,.14,.98,d,"powder",0,.05),c(.8,g+.6,.9,.7,.4)}function p(){u("woodpile");for(let g=0;g<3;g++)for(let x=0;x<4;x++){const w=(x-1.5)*.3,z=.16+g*.27,$=x%3?1.2:.95;s([-$,z,w],[$,z,w+(f()-.5)*.1],.15,.14,x%2?le:ce,"timber",7)}for(const g of[-1.15,1.15])o(g,.45,0,.12,.9,.75,Mo,"timber");o(.1,.98,0,2.5,.16,1.25,d,"powder",.03,.07),n(-1.1,.92,.55,8,.28,.5)}function h(){u("leanTo");for(const g of[-1,1])s([g*1.35,0,-.9],[g*1.35,2.1,-.9],.11,.09,le),s([g*1.35,0,.9],[g*1.35,1.2,.9],.08,.07,ce);for(let g=0;g<7;g++)o(-1.35+g*.45,1.66,0,.42,.07,2.2,g%2?ce:le,"timber",0,0);a(new yt(3.1,.2,2.4),d,0,1.82,0,"powder",-.42),c(0,-1.5,1.6,.8,.5)}function m(){u("headframe");for(const[g,x]of[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]])o(g,.4,x,.9,.8,.9,yo,"stone",0,.05),s([g,.4,x],[g*.45,6.6,x*.45],.2,.15,le,"timber",6);for(const g of[2.4,4.6]){const x=1-(g-.4)/6.2*.55;for(const w of[-1,1])o(0,g,w*1.7*x,3.4*x,.16,.16,ce,"timber"),o(w*1.7*x,g,0,.16,.16,3.4*x,ce,"timber")}o(0,6.7,0,1.9,.22,1.9,Mo,"timber"),o(0,6.9,0,2.1,.2,2.1,d,"powder",0,.08),a(new jt(.7,.07,6,24),ko,0,7.6,0,"metal");for(let g=0;g<8;g++){const x=zo*g/8;s([0,7.6,0],[.7*Math.cos(x),7.6+.7*Math.sin(x),0],.03,.03,Se,"metal")}s([0,7.6,0],[0,1.3,0],.02,.02,Se,"metal"),o(0,1.15,0,.36,.3,.36,Se,"metal"),o(0,.05,0,2.2,.1,2.2,329484,"tunnel"),n(-.9,6.6,.96,10,.19,.8)}function b(){u("spoil");const g=x=>1.45-.35*x;a(new Z(1.1,1.45,1,12),4147811,0,.5,0,"stone");for(let x=0;x<14;x++){const w=f()*zo,z=.15+f()*.8,$=g(z)-.05;a(new it(.12+f()*.16),x%3?Vc:8698586,$*Math.cos(w),z,$*Math.sin(w),"stone")}a(new it(1).scale(1.15,.35,1.05),d,.05,1.1,-.05,"powder")}function y(){u("crates");for(const[g,x]of[[-.42,.86],[.42,.7]]){o(g,x/2,0,.8,x,.8,g<0?ce:le,"timber",0,.03);for(const w of[-1,1])o(g+w*.36,x/2,.41,.06,x,.04,Se,"metal");o(g,x+.06,0,.86,.13,.86,d,"powder",0,.05)}}function v(){u("log"),s([-1.7,.33,0],[1.7,.31,.05],.34,.3,le,"timber",9),a(new qs(1,10,5,0,zo,0,Math.PI/2).scale(1.6,.14,.26),d,0,.52,0,"powder"),s([.4,.5,0],[.78,.66,.3],.07,.02,Mo)}function M(g,x,w){const z=g+.4,$=Math.max(1,Math.round(z/.9)),D=z/$,P=w?.38:.44,L=w?3:x+1;for(let _=0;_<$;_++){const F=-z/2+D*(_+.5),A=w?L:Math.max(2,L-(f()<.3?1+Math.floor(f()*2):0));for(let T=0;T<A;T++)o(F+(f()-.5)*.06,.2+T*P,0,D*.98,P*.98,.88,(_+T)%3?Uc:Ke,"stone",(f()-.5)*.03,.05);o(F,A*P+.12,0,D,.22,1,d,"powder",0,.08),!w&&_%2===0&&n(F-.3,A*P+.02,.47,3,.2,.7)}c(g*.3,.8,Math.min(2,g*.3),.8,.5)}function S(g){o(0,.45,0,.6,.9,.48,g%2?Ke:yo,"stone",(f()-.5)*.18,.06),o(0,.94,0,.64,.1,.54,d,"powder",0,.04),g%3===0&&o(0,.8,0,.9,.12,.14,Ke,"stone"),a(new it(1).scale(.5,.12,.9),d,0,.02,.6,"powder")}function k(g){const x=Math.min(.9,Math.max(.3,g*1.05));a(new Z(g*.98,g*1.1,x,9),f()<.5?4675700:3752789,0,x/2,0,"stone"),a(new it(g*.8).scale(1.05,.15,1),d,g*.05,x-.05,0,"powder")}function C(g,x){for(let w=-g;w<=g;w+=.9)for(let z=-x/2+.6;z<=x/2-.5;z+=1.2){const $=.45+f()*.25;a(new it($).scale(1.3,.12,1),f()<.5?6989758:9422556,z+(f()-.5)*.3,.02,w,"ice")}for(const w of[-1,1])for(let z=-g;z<=g;z+=1.6)s([w*(x/2+.2),0,z],[w*(x/2+.25),.3+f()*.4,z+.2],.12,.02,r,"ice",5)}return{hourglass:l,woodpile:p,leanTo:h,headframe:m,spoil:b,crates:y,log:v,masonry:M,grave:S,boulder:k,ford:C}}function Nc(t){const e=Lc(t),o=Fc(t,e);return{w:e,town:o,cr:Sc(t,e),d:Rc(t,e,o),r:Ic(t,e),wk:Bc(t,e),x:Ac(t,e),p:Wc(t,e)}}const Oc={cottage:t=>t.town.cottage(),arch:t=>t.town.arch(),belfry:t=>t.town.belfry(),dial:t=>t.town.dial(),wall:t=>t.town.wall(),brazier:t=>t.town.brazier(),lantern:t=>t.town.lantern(),sled:t=>t.town.sled(),bridge:t=>t.cr.bridge(),tower:t=>t.d.tower(),fort:t=>t.d.fort(),inn:t=>t.r.inn(),mine:(t,[e])=>t.wk.mine(e),railCart:t=>t.wk.railCart(),lift:t=>t.x.lift(),frostDial:t=>t.x.frostDial(),pine:(t,[e])=>t.w.pine(e),cliff:(t,[e,o])=>t.w.cliff(e,o),drift:(t,[e,o,a])=>t.w.drift(0,0,e,o,a),hourglass:t=>t.p.hourglass(),woodpile:t=>t.p.woodpile(),leanTo:t=>t.p.leanTo(),headframe:t=>t.p.headframe(),spoil:t=>t.p.spoil(),crates:t=>t.p.crates(),log:t=>t.p.log()},Xn=t=>dt.amp/dt.period*Math.cos((t+dt.shift)/dt.period),Ft=t=>t.toFixed(3),Gc=`
float riverC=${Ft(dt.base)}+${Ft(dt.amp)}*sin((p.x+${Ft(dt.shift)})/${Ft(dt.period)});
float riverSlope=${Ft(dt.amp/dt.period)}*cos((p.x+${Ft(dt.shift)})/${Ft(dt.period)});
float riverDist=abs(p.y-riverC)*inversesqrt(1.+riverSlope*riverSlope)+(.5-drift)*.58+(tuft-.5)*.22;
float frozen=1.-smoothstep(${Ft(dt.half-.4)},${Ft(dt.half+.12)},riverDist);
float strata=texture2D(shade,p*vec2(.032,.17)+flurry*.046).r;
vec3 water=mix(vec3(.008,.042,.086),vec3(.049,.28,.37),strata*strata);
float seam=1.-smoothstep(.002,.021,abs(strata+tuft*.04-.515));
water+=vec3(.075,.18,.21)*seam+.14*vec3(.32,.75,.86)*pow(max(riverDist,0.)*.24,4.);
diffuseColor.rgb=mix(diffuseColor.rgb,water,frozen);
groundR=mix(groundR,.46+.2*strata,frozen);
glitter*=1.-frozen;
det.rg=mix(det.rg,vec2(.5)+.07*(vec2(strata,texture2D(shade,p*vec2(.09,.31)+.2).r)-.5),frozen);
`;function jc(t,e){const o=t.ground.material,a=o.onBeforeCompile,s={shale:.35,packed:.78,fresh:1.53}[e];o.customProgramCacheKey=()=>"hour-raid-surface-"+e,o.onBeforeCompile=i=>{a(i),i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",Ls(s,Gc))},o.needsUpdate=!0}function qc(){const t=[],e=o=>gn.some(a=>Math.abs(o-a.x)<(a.kind==="ford"?4.2:2.6));for(let o=-126;o<=126;o+=1){const a=M0(o);if(ma(o,a)>3||e(o))continue;const s=-Math.atan(Xn(o)),i=Math.hypot(1,Xn(o));t.push([o,a,({at:f,put:d,strut:r,rng:c},{w:n})=>{for(const u of[-1,1])if(f(o,a+u*(3.39+c()*.34)*i,s),d(new it(1).scale(.96,.18+c()*.34,.82),5011614,0,-.05,0,"ice"),n.drift(c()*.5-.25,u*(.14+c()*.3),1.45+c()*.5,.95+c()*.3,.24+c()*.3),o%3===0)for(let l=0;l<4;l++){const p=c()-.5;r([p,0,-u*.36],[p+.21,.3+c()*.38,-u*.74],.24,.014,l%2?7588328:4431557,"ice",5)}for(let u=0;u<3;u++){f(o,a+(c()*5-2.5)*i,s);const l=.17+c()*.61;d(new it(l).scale(1.42,.146,.78),u%2?6989758:3897756,0,.012,0,"ice")}}])}for(const o of gn)o.kind==="ford"&&t.push([o.x,o.z,({at:a},{p:s})=>(a(o.x,o.z,-o.rot),s.ford(o.len,o.lane*2))]);return t}const pe=t=>Math.max(0,Math.min(1,t)),Yc=t=>(t=pe(t),t*t*(3-2*t)),Kc=(t,e)=>.34*Math.sin(.95*t+.72*e)+.22*Math.cos(1.65*e-.85*t),Xc=(t,e)=>.5+.26*Math.sin(t*.27+e*.19)+.17*Math.sin(e*.43-t*.23+1.4),Jc=(t,e)=>ma(t,e)+2;function Ha(t,e){const o=Kc(t,e),a=Xc(t,e),s=pe((-(ga(t,e)+o*1.1+.8*(a-.5))+.3)*.9)*pe(.74+.34*a),i=.25*(1-s)*pe(a+o*.3);return[Math.max(0,1-s-i),i,s,0]}const ts=(t,e)=>pe((ga(t,e)+1.6)/1.5);function Qc(t,e,o){const a=o/e,s=f=>Math.floor(f/a+e/2),i=f=>(f+.5-e/2)*a;for(const[f,d,r,c,n]of z0){const u=n+.6,l=n>1?.42:.3,p=r-f,h=c-d,m=p*p+h*h||1;for(let b=s(Math.min(d,c)-u);b<=s(Math.max(d,c)+u);b++)for(let y=s(Math.min(f,r)-u);y<=s(Math.max(f,r)+u);y++){if(y<0||b<0||y>=e||b>=e)continue;const v=i(y),M=i(b),S=pe(((v-f)*p+(M-d)*h)/m),k=Math.hypot(v-f-S*p,M-d-S*h);if(k>=u)continue;const C=4*(y+b*e);t[C+1]=Math.max(t[C+1],Math.round(255*l*Yc((u-.2-k)/1.1))),t[C+2]=Math.max(t[C+2],Math.round(255*l*(1-k/u)))}}}function Zc(t,e){const o=new Uint8Array(t*t*4),a=new Uint8Array(o.length),s=i=>((i+.5)/t-.5)*e;for(let i=0;i<t;i++)for(let f=0;f<t;f++){const d=s(f),r=s(i),c=4*(f+i*t),n=Ha(d,r);for(let u=0;u<4;u++)o[c+u]=Math.round(255*n[u]);a[c]=Math.round(255*ts(d,r)),a[c+3]=Math.round(255*an(d,r,Jc(d,r)))}return Qc(a,t,e),{colour:o,masks:a}}const Hc={field:Ha,rim:ts,woodland:{raster:Zc},cx:0,cz:0,size:k0,n:1280},t1={drift:"curl",dial:"fallen",surface:"packed",flakes:3600,wind:6,deckScale:.2},e1={dial:"needles",tunnel:"needles"};function o1({canvas:t,biomeId:e="ice",pixelRatio:o,tier:a}={}){return Eo({canvas:t,groundMap:Hc,biomeId:e,pixelRatio:o,tier:a})}function n1(t,e,o){const{pine:a,batches:{trunks:s,crowns:i}}=Uo(()=>[0,0,0,0],[],()=>0,60421);for(const{x:f,z:d,h:r}of o)a(new B(f,0,d),r);s.mount("Buried Hour / fir trunks",t,e,!1,!0,!0,"bark"),i.mount("Buried Hour / fir boughs",t,e,!0,!0,!0,"leaf")}function a1(){const t=[];for(const o of P0){const a=Oc[o.piece];if(!a)throw new Error(`buried-hour: no builder for ${o.piece}`);t.push([o.x,o.z,(s,i)=>(s.at(o.x,o.z,o.yaw,o.size),a(i,o.args))])}for(const[o,a,s,i,f,d]of D0){const r=Math.hypot(s-o,i-a),c=(o+s)/2,n=(a+i)/2;t.push([c,n,(u,l)=>(u.at(c,n,Math.atan2(-(i-a),s-o)),l.p.masonry(r,f,d==="low"))])}let e=0;for(const o of xa)if(o.kind==="grave"){const a=e++;t.push([o.x,o.z,(s,i)=>(s.at(o.x,o.z,0),i.p.grave(a))])}else o.kind==="boulder"&&t.push([o.x,o.z,(a,s)=>(a.at(o.x,o.z,o.x*1.7+o.z),s.p.boulder(o.r))]);return t.push(...qc(),...s1()),t}function s1(){return F0.filter(t=>!t.front).map(({x:t,z:e,yaw:o,args:a})=>[t,e,(s,i)=>(s.at(t,e,o),i.w.cliff(...a))])}function r1(t,e){const o=lo([]),{cart:a}=Qo(o),{tripodFire:s,torch:i}=Oo(o);for(const f of xa)f.kind==="cart"?a(f.x,f.z,f.yaw):f.kind==="torch"?i(f.x,f.z,f.yaw,.74):f.kind==="hearth"&&s(f.x,f.z,.3,1.15);return o.mount(t,e),{fires:o.fires,contacts:o.contacts}}function il(t,{biomeId:e,chests:o=[],caches:a=[],actorContacts:s=0,settings:i={}}={}){const{scene:f,shared:d}=t;e&&t.setBiome(e);const r={...t1,...i},c=new Ue;c.name="The Buried Hour",f.add(c);const n=Mc(t,c,{...r,merge:e1,firs:!0}),u=Nc(n);for(const[,,F]of a1())F(n,u);n.mount(),n1(c,d,n.firs);const l=[...n.fires],p=n.circles,h=r1(c,d);l.push(...h.fires);const m=sn(t,c,S0,l,{biomeId:e,glow:16749376});jc(t,r.surface);const b=$c(c,t.uni.ambientTime,r.flakes,r.wind,t.uni.hero);Pc(c,L0.map(([F,A])=>[F,A]),t.uni.ambientTime);const y={...d,mistAlpha:{value:.32}};for(const F of["fireCore","fireEdge","fireBody","emberHi","emberLo","fireAir","cinderCol"])y[F]={value:new B(...va.vesper.u[F])};const[v,M,S,k]=$0;Vo(c,l,y,{bounds:[v-10,M-10,S+10,k+10],floor:()=>0,mist:"woodland",spores:0,beams:C0.filter(F=>["vault","sanctum","rift"].includes(F.kind)).map(F=>[F.cx-2.4,F.cz-1.2])});const C=Zo(c,d,o,e,a),g=[...p,...C.obstacles],x=[...A0.map(([F,A,T])=>({x:F,z:A,r:T})),...h.contacts,...C.contacts],w=Array.from({length:s},()=>({x:0,y:0,z:0,hp:0,progress:1})),z=Wo(c,x,w),$=No(c,[...l,...n.lamps],6,t,16749376);let D=!0;function P(F,A,T){T&&($.update(A,F,{x:T.x,y:T.y??0,z:T.z},D),D=!1),C.update(F,A)}function L(F){w.forEach((A,T)=>{const R=F[T];R?Object.assign(A,{x:R.x,y:R.y??0,z:R.z,hp:R.hp??1,progress:R.progress??0}):Object.assign(A,{hp:0,progress:1})}),w.length&&z()}function _(){C.dispose(),$.dispose(),c.traverse(F=>{F.geometry?.dispose();for(const A of[F.material,F.customDepthMaterial].flat())A&&A.dispose()}),c.removeFromParent()}return{root:c,update:P,houses:m,setWeather:b,snapLights:()=>D=!0,syncChests:tn,getChestLidStates:Ho,updateActorContacts:L,fireLights:l,activeFireLights:$.active,obstacles:g,dispose:_}}const fe=(...t)=>new B(...t),es=t=>new St(t),{PI:Ee,sin:ro,cos:Pe,abs:i1,max:os,min:cn,sqrt:c1,atan2:l1,hypot:f1}=Math,ln=2*Ee,ns=(t,e=0,o=1)=>os(e,cn(o,t)),as=(t,e,o)=>t+(e-t)*o;let He=371;const u1=(t=371)=>He=t;function ss(t=0,e=1){return He=Math.imul(1664525,He)+1013904223>>>0,as(t,e,He/4294967296)}const d1=t=>t[Math.floor(ss(0,t.length))],rs={lighting:!0,ink:!0,warnings:!0},h1=Qe==="buried_hour"?o1:Qe==="vesper_ruins"||Qe==="vesper_hollows"?vc:Hi,et=da?I0(h1({canvas:document.querySelector("canvas"),biomeId:n0})):null,Ct=et?.scene??new ca,ft=et?.camera??new ia(-10,10,6,-6,.1,100),st=et?.renderer??new Ds({canvas:document.querySelector("canvas"),powerPreference:"high-performance"});et||(st.shadowMap.enabled=!0,st.shadowMap.autoUpdate=!1,st.shadowMap.needsUpdate=!0,st.shadowMap.type=Js,st.setClearColor(U.clear));const is={value:0},fo={value:1},cs={value:vt.dof?1:0},ls=new B(...U.sun.at).sub(new B(-4,0,3));let H,to,Ro,eo;et||(H=new Qs(U.sun.color,U.sun.intensity),to=new Zs(U.sky.top,U.sky.ground,U.sky.intensity),H.position.set(...U.sun.at),H.target.position.set(-4,0,3),H.castShadow=!0,Object.assign(H.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:.5,far:64}),H.shadow.mapSize.set(2048,2048),H.shadow.bias=-28e-5,H.shadow.normalBias=.025,H.shadow.radius=3,Ro=new Hs([]),Ro.layers.enableAll(),Rt&&(H.layers.enableAll(),to.layers.enableAll(),H.shadow.camera.far=80,H.shadow.normalBias=J?.018:.012,H.shadow.bias=J?-18e-5:-12e-5),eo=new t0(16777215,0),Rt&&eo.layers.enableAll(),Ct.add(to,H,H.target,eo));const p1=ls.clone().normalize(),uo=0,m1=Pe(uo),g1=ro(uo);let fs=.64;const us={y:null};function x1(t,e,o,a,s,i=uo){fs=s,us.y=e;const f=j.frame?a*j.frame.w/j.frame.h:a*innerWidth/innerHeight;Object.assign(ft,{top:a/2,bottom:-a/2,left:-f/2,right:f/2}),ft.position.set(t+ro(i)*Pe(s)*40,e+ro(s)*40,o+Pe(i)*Pe(s)*40),ft.lookAt(t,e,o),ft.updateProjectionMatrix()}const xe=et?null:new na(1,1,{samples:2,depthTexture:new aa(1,1)}),Io=et?null:new ca,b1=et?null:new ia(-1,1,1,-1,0,1),v1=()=>pi(j),be=vt.name!=="phone"&&(V.map==="lava"||V.map==="lava_dungeon"),w1=et?null:`
uniform sampler2D source, depth;
uniform vec2 px;
uniform float mist,fx,focusBlur;
uniform vec3 fog,fogLow,fogHigh,gamma,tint,warm;
uniform vec4 grade;
uniform vec2 stepUV;
uniform float worldPixel;
${Cs}
 ${Rt?Jr:""}
 ${be?As:""}
vec3 postColor(vec2 U, float coverage){
float d=texture2D(depth,U).x*99.9+.1;
vec4 worldSample=texture2D(source,U);
vec3 col=${be?"coverage>0. ? worldSample.rgb : shimmer(U,worldSample,d)":"worldSample.rgb"};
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
${Rt?`#ifndef NO_CONTACT
  if(fx>.5) col*=1.-(1.-contactShade(U,d))*(${J?"1.62+.36*contrast":"1.+.32*contrast"});
  #endif`:""}
  ${J?`if(fx>.5){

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
${gt?`

float veil=smoothstep(.075,.39,dot(v,v))*smoothstep(33.,45.,d);
float dim=1.-smoothstep(.08,.44,dot(col,vec3(.25,.62,.13)));
col=mix(col,fogHigh,veil*dim*.47*mist);`:""}
if(fx>.5 && grade.w>0.){
vec3 bloom=vec3(0.);
for(int i=0;i<8;i++){
float a=float(i)*2.4;
vec3 c=texture2D(source,U+vec2(cos(a),sin(a))*px*(1.8+float(i)*2.35)).rgb;
bloom+=c*smoothstep(${J?".56,1.02,dot(c,vec3(.34,.52,.14))":".64,.99,dot(c,vec3(.25,.61,.14))"});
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
${J?`float dlum=dot(c,vec3(.24,.65,.11));
vec3 shadowCrush=mix(${tt?"vec3(.08,.11,.18)":"vec3(.018,.022,.038)"},c,smoothstep(.015,.15,dlum));
  o.rgb=mix(c,shadowCrush,fx*${tt?".08":".38"});
  o.rgb+=fx*(contrast*.22+${tt?".04":".08"})*o.rgb*(1.-o.rgb)*(o.rgb-.44);`:"o.rgb+=fx*contrast*.22*c*(1.-c)*(c-.46);"}
o.rgb+=fx*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*${J?".003":".014"};
  return o.rgb;
 }`,wt=et?null:new Yo({defines:vt.contact?{}:{NO_CONTACT:1},uniforms:{source:{value:xe.texture},heatTime:is,heatScale:{value:0},heatToWorld:{value:new de},depth:{value:xe.depthTexture},mist:fo,focusBlur:cs,contrast:ua,fx:{value:1},detailGain:{value:0},stepUV:{value:new oo},worldPixel:{value:1},px:{value:new oo},fog:{value:new B(U.fog.near,U.fog.far,U.fog.amount)},fogLow:{value:new B(...U.fog.low)},fogHigh:{value:new B(...U.fog.high)},gamma:{value:new B(...U.grade.gamma)},tint:{value:new B(...U.grade.tint)},warm:{value:new B(...U.grade.warm).multiplyScalar(U.grade.warmAmount)},grade:{value:new De(U.grade.exposure,U.grade.desat,U.grade.vignette,U.grade.bloom)}},vertexShader:"varying vec2 U; void main(){U=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
varying vec2 U;
${Ca}
 ${w1}
void main(){
gl_FragColor=vec4(postColor(U,0.),1.);
}`}),y1=wt?.uniforms;Io&&Io.add(new Zt(new co(2,2),wt));function M1(t){if(et)return mn(t),void et.applyTone({contrast:t});qr(wt),mn(t),wt.uniforms.fog.value.z=U.fog.amount,Ct.traverse(e=>{e.material?.map===ys&&e.material.color.setHex(U.shade).multiplyScalar(1-.42*t);const o=e.geometry?.userData.contrastRanges;if(!o)return;const a=e.geometry.attributes.color;for(const{start:s,count:i,tint:f}of o){const d=Jo(f(t));for(let r=s;r<s+i;r++)a.setXYZ(r,d.r,d.g,d.b);a.addUpdateRange(s*3,i*3)}a.needsUpdate=!0})}const j={quality:1,ratio:1,width:0,height:0,paused:!1},ho={calls:0,triangles:0};function ds(){const t=j.frame?.w??innerWidth,e=j.frame?.h??innerHeight;if(j.ratio=d0(t,e,devicePixelRatio,vt)*j.quality,et?(et.feedback.detailGain.value=ta(j.quality),et.resize(t,e,j.ratio)):st.setSize(Math.round(t*j.ratio),Math.round(e*j.ratio),!1),j.width=st.domElement.width,j.height=st.domElement.height,et)return;ho.samples=xe.samples,xe.setSize(j.width,j.height),hi(j.width,j.height),wt.uniforms.stepUV.value.set(1/j.width,1/j.height),wt.uniforms.px.value.set(1/t,1/e).multiplyScalar(e/800);const o=cn(Rt?vt.shadow:j.height>=1400?4096:2048,st.capabilities.maxTextureSize);H.shadow.mapSize.x!==o&&(H.shadow.mapSize.set(o,o),H.shadow.map?.dispose(),H.shadow.map=null,st.shadowMap.needsUpdate=!0)}ds();let k1=0,Jn=1e9,Qn=1e9;function hs(){if(et)return;wt.uniforms.worldPixel.value=(ft.top-ft.bottom)/j.height;const t=rs.lighting;H.intensity=t?U.sun.intensity:0,st.shadowMap.enabled=t&&o0,oi(),to.intensity=t?U.sky.intensity:0,eo.intensity=t?0:Ee,fo.value=+t,Xo.value=+t,wt.uniforms.fx.value=+t,wt.uniforms.detailGain.value=t?ta(j.quality):0,wt.uniforms.heatScale.value=be&&t&&!j.paused&&!$s?.matches?ns(1.8*j.height/1080,1.5,1.8):0;const e=Rt&&st.shadowMap.enabled,o=Math.abs(ft.position.x-Jn)+Math.abs(ft.position.z-Qn)>.14,a=e&&(k1++%2===0||o||st.shadowMap.needsUpdate);a&&(ho.sunSpan=fi(H,ft,ls,us.y),Jn=ft.position.x,Qn=ft.position.z),Ct.updateMatrixWorld(),Ct.matrixWorldAutoUpdate=!1,a&&(st.shadowMap.needsUpdate=!0,st.render(Ct,Ro)),Ea(st,Ct,ft,xe,t),be&&wt.uniforms.heatToWorld.value.multiplyMatrices(ft.matrixWorld,ft.projectionMatrixInverse)}function ps(){if(et)return et.draw(et.uni.time.value);hs(),Ct.matrixWorldAutoUpdate=!0,st.render(Io,b1)}function z1(t=Ct,e=0,o=0,a=0){const s=new Ue;return t.add(s),s.position.set(e,o,a),s}const So=new Map;function fn(t){if(t.isMaterial)return t;const e=$t.on?$t.map?"w"+$t.map+":"+t:"w"+t:t;return So.has(e)||So.set(e,new la({color:$t.on?Jo(t,!1,$t.map):t,flatShading:!0})),So.get(e)}const S1=t=>new Ko({color:$t.on?Jo(t,!0,$t.map):t}),ms={kind:"ground"};function ve(t,e,o,a=0,s=0,i=0){const f=new Zt(e,fn(o));return Rt&&!f.material.isMeshBasicMaterial&&li(f.material,{gobo:f.material===Ot}),f.userData.kind=ms.kind,f.userData.pigment=o.isMaterial?o.color?.getHex():o,f.position.set(a,s,i),f.castShadow=f.receiveShadow=!f.material.isMeshBasicMaterial,t.add(f),f}const L1=new yt,$1=new it(1),C1=new ht(1),A1=new Fe(1,1);function we(t,e,o,a,s,i,f,d,r){let c=ve(t,e,o,a,s,i);return c.scale.set(f,d,r),c}const P1=(t,...e)=>we(t,L1,...e),D1=(t,...e)=>we(t,$1,...e),F1=(t,...e)=>we(t,C1,...e),_1=(t,...e)=>we(t,A1,...e),Lo=new Map;function gs(t,e,o,a,s,i,f,d=i,r=10){const c=r+":"+d/i;return Lo.has(c)||Lo.set(c,new Z(1,d/i,1,r)),we(t,Lo.get(c),e,o,a,s,i,f,i)}function T1(t,e,o,a,s,i=s,f=7){let d=fe(...a).sub(fe(...o)),r=gs(t,e,...fe(...o).lerp(fe(...a),.5).toArray(),i,d.length(),s,f);return r.quaternion.setFromUnitVectors(fe(0,1,0),d.normalize()),r}function R1(t,e,o,a,s,i,f,d=ln,r=64){return ve(t,new jt(i,f,6,r,d),e,o,a,s)}function I1(t,e,o,a,s,i,f,d=ln){let r=ve(t,new Xs(i-f,i,80,1,0,d),e,o,a,s);return r.rotation.x=-Ee/2,r}const Lt=[],xs={value:U.pools};function B1(t,e,o,a,s=1,i=null){return Lt.push({at:new De(t,e,o,a),strength:s,room:i}),Lt.length-1}const Ot=new la({vertexColors:!0,flatShading:!0}),Bo=!Rt||!!U.lampPools;let zt,Xe;Ot.onBeforeCompile=t=>{const e=Bo||V.map==="ice"?Lt.length:0,o=e&&Lt.some(a=>a.room);o&&zt===void 0&&(zt=q0(Lt),zt&&(Xe=new jo(zt.data,zt.cols*zt.slots,zt.rows),Xe.needsUpdate=!0,Ot.addEventListener("dispose",()=>Xe.dispose()))),zt&&(t.uniforms.lampTiles={value:Xe}),o&&(t.uniforms.lampRoom={value:Lt.map(a=>new De(...a.room??[-100,-100,100,100]))}),t.uniforms.air=fo,t.uniforms.deep={value:new De(...U.cliff.color,U.cliff.amount)},t.uniforms.lampAt={value:Lt.map(a=>a.at)},t.uniforms.lampPower={value:Lt.map(a=>a.strength)},t.uniforms.lampTint={value:new B(...U.lampLight)},t.uniforms.lampGain=xs,Ot.userData.lampPower=t.uniforms.lampPower,t.vertexShader=`varying float level; varying vec3 place;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
place=(modelMatrix*vec4(transformed,1.)).xyz;level=place.y;`),t.fragmentShader=`varying float level; varying vec3 place; uniform float air,lampGain; uniform vec4 deep; uniform vec3 lampTint;
`+(o?`uniform vec4 lampRoom[${e}];
`:"")+(zt?`uniform sampler2D lampTiles;
`:"")+(e?`uniform vec4 lampAt[${e}]; uniform float lampPower[${e}];
`:"")+t.fragmentShader.replace("#include <opaque_fragment>",(e?`
float lampSum=0.;
${Y0(zt,e)}
vec3 d=place-lampAt[i].xyz;
float r2=dot(d,d)/(lampAt[i].w*lampAt[i].w);
${o?`
if(r2>3.6) continue;

vec2 outside=max(lampRoom[i].xy-place.xz,place.xz-lampRoom[i].zw);
float visible=1.-smoothstep(.06,.38,max(outside.x,outside.y));
lampSum+=lampPower[i]*visible*exp(-2.2*r2);`:"lampSum+=lampPower[i]*exp(-2.2*r2);"}
}
float inkLamp=${Bo?"lampSum*lampGain*air":"0."};
outgoingLight+=diffuseColor.rgb*lampTint*inkLamp;`:"float inkLamp=0., lampSum=0.;")+`
 // Roll off the brightest sunlit facets.
 ${Rt&&!tt?"float peak=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b); if(peak>.68) outgoingLight*=(1.-.32*exp(-3.125*(peak-.68)))/peak;":""}
 ${(V.map==="lava_dungeon"||V.map==="ice_dungeon")&&J?`float chasmDepth=1.-smoothstep(-3.2,.72,level);
vec3 chasmN=inverseTransformDirection(normal,viewMatrix);
float cliffSide=1.-max(0.,chasmN.y);
float lavaPulse=.88+.12*sin(place.x*1.15-place.z*.85);
outgoingLight*=mix(1.,${tt?".76":".34"},air*chasmDepth*${tt?".45":".78"});
outgoingLight+=deep.rgb*air*deep.a*pow(chasmDepth,1.3)*(.26+1.05*cliffSide)*lavaPulse;`:_e&&V.map==="dungeon"?"if (level < .8 && air > 0.) outgoingLight=mix(outgoingLight,deep.rgb,air*deep.a*cliffFog(place,viewMatrix[1].z,weatherTime));":"outgoingLight=mix(outgoingLight,deep.rgb,air*deep.a*(1.-smoothstep(-3.,.8,level)));"}
 #include <opaque_fragment>`)};_e&&Xr(Ot,!1);function U1(t,e){Lt[t].strength=e,Bo&&Ot.userData.lampPower&&(Ot.userData.lampPower.value[t]=e)}const bs=new Ko({vertexColors:!0});be&&Ps(bs);const un=[],vs=globalThis.location?.hash==="#test";function E1(t){t.updateWorldMatrix(!0,!0);const e=t.matrixWorld.clone().invert(),o=new de,a=[[],[]],s=[],i=[],f=new Map;let d=0;return t.traverse(r=>{if(!r.isMesh)return;vs&&un.push({geometry:r.geometry,matrix:r.matrixWorld.clone(),kind:r.userData.kind,color:r.material.color.getHex()});const c=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();c.applyMatrix4(o.multiplyMatrices(e,r.matrixWorld));const n=c.attributes.position,u=[];for(let p=0;p<n.count;p++)u.push(...r.material.color.toArray());c.setAttribute("color",new bt(u,3));const l=!!r.material.isMeshBasicMaterial;if(be&&l){const p=new Uint8Array(n.count);r.userData.molten&&p.fill(1),c.setAttribute("magma",new Gt(p,1))}if(_e&&!r.material.isMeshBasicMaterial&&xr(c,r.userData.groundBlend,fn,r.geometry.index),c.deleteAttribute("uv"),!l){_e&&(gr(c,r.userData.pigment,!1,!1,r.geometry.type==="RingGeometry"),(V.map==="ice"||V.map==="ice_dungeon")&&U0(c,r.userData.kind),V.map==="dungeon"&&G0(c,r,t),er(i,f,t,r,c,d,o));const p=r.userData.contrastTint;p&&s.push({start:d,count:n.count,tint:p}),d+=n.count}a[+l].push(c)}),t.clear(),a.forEach((r,c)=>{if(!r.length)return;const n=Je(r);!c&&s.length&&(n.userData.contrastRanges=s),!c&&i.kit2&&fr(i,n),ve(t,c?n:vr(n),c?bs:Ot)}),t}function ws(t){let e=document.createElement("canvas");e.width=e.height=128;let o=e.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);for(const[s,i]of t)a.addColorStop(s,"rgba(255,255,255,"+i+")");return o.fillStyle=a,o.fillRect(0,0,128,128),new sa(e)}const V1=ws([[0,1],[.18,.55],[.45,.14],[1,0]]),ys=ws([[0,1],[.42,.78],[.75,.21],[1,0]]);function W1(t,e,o,a,s,i,f=.6){const d=new Ys(new Ks({map:V1,color:e,opacity:f*($t.on?U.glow:1),transparent:!0,blending:ra,depthWrite:!1}));return d.scale.setScalar(i),t.add(d),d.position.set(o,a,s),d}function N1(t,e,o,a,s,i=s,f=.58){let d=ve(t,new co(s,i),new Ko({map:ys,color:es(U.shade).multiplyScalar(1-.42*U.contrast),opacity:f,transparent:!0,depthWrite:!1}),e,o,a);return d.rotation.x=-Ee/2,d.castShadow=!1,d}vs&&(globalThis.three={scene:Ct,camera:ft,renderer:st,draw:ps,view:j,stats:ho,solids:un,T:Fs,worldFx:gi,gobo:ni});const cl=Object.freeze(Object.defineProperty({__proto__:null,C:es,PI:Ee,TAU:ln,V:fe,WORLD_FX_LAYER:Po,abs:i1,applyContrast:M1,atan2:l1,bake:E1,box:P1,bright:S1,camera:ft,clamp:ns,cos:Pe,cyl:gs,draw:ps,drawWorld:hs,drawWorldFx:Ea,focus:x1,focusBlur:cs,gem:F1,glow:W1,group:z1,hoop:R1,hypot:f1,isVesper:da,lightOn:Xo,look:U,material:fn,max:os,mesh:ve,min:cn,mist:fo,mix:as,orb:_1,pick:d1,get pitch(){return fs},pool:B1,poolLight:xs,poolPower:U1,pools:Lt,postUniforms:y1,rand:ss,registerWorldFx:di,renderer:st,reseed:u1,resize:ds,ring:I1,rock:D1,scene:Ct,sceneDepthTex:Te,settings:rs,shadow:N1,shape:we,sin:ro,solids:un,sqrt:c1,stage:ms,stats:ho,stick:T1,sunDir:p1,sx:m1,sz:g1,target:xe,time:is,toning:$t,vesperWorld:et,view:j,warmWorldFx:v1,yaw:uo},Symbol.toStringTag,{value:"Module"}));export{gs as A,S1 as B,fn as C,B1 as D,W1 as E,E1 as F,x1 as G,ps as H,R1 as I,l1 as J,c1 as K,cl as L,Ee as P,ln as T,fe as V,Po as W,ns as a,T1 as b,Pe as c,ft as d,ve as e,F1 as f,z1 as g,P1 as h,gr as i,Xr as j,vr as k,sl as l,as as m,rl as n,_1 as o,il as p,f1 as q,D1 as r,ro as s,ds as t,st as u,j as v,et as w,rs as x,ho as y,Ct as z};

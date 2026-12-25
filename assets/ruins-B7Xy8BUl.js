import{R as ct}from"./RoundedBoxGeometry-CVQe7_gd.js";import{F as Ke,s as $e,a as ht,C as gt,S as ao,g as jo,G as Vo,f as qo,h as No,t as Bo,d as Et}from"./kit-DacIlVKA.js";import{cW as Ge,ft as Ie,dt as Je,b as Se,dS as zt,V as se,cE as ro,fz as so,B as no,F as qe,ef as St,C as pt,dG as Oo,em as et,D as He,c as je,f as Gt,dH as Tt,dA as It,dz as Ct,S as dt,A as Uo,br as $o,a as De,g as io,M as Xe,ar as Ho,d8 as lo,ao as co,ap as fo,cv as jt,az as vt,fJ as Ot,a9 as kt,ab as uo,L as Wo,W as Vt,N as Ut,H as qt,eY as mo,cA as Xo,eQ as Yo,bP as Zo,dB as Jo,cY as Ko,v as _t,dq as po,ez as vo,P as Qo,dg as ea,d3 as ta,dr as oa,as as aa,bS as ra,bW as sa,cC as Nt,dC as na,bL as ia,eu as la,bE as Be,e_ as xt,dd as bt,ew as ca,f7 as fa,ex as da}from"./three.core-ChG_Aowe.js";import{W as ua,P as ma}from"./three.module-ThdhuBBd.js";import{b as pa,B as va,F as $t,c as ha,f as ga,l as xa,m as ba,d as wa}from"./light-chunk-Cbsg_-s5.js";import{F as Dt}from"./Pass-BqArCsxH.js";import{s as ut,f as Pt,o as ya,a as Ma,b as za,c as Sa,D as ho,C as go,d as xo,N as Ta,F as ot,e as bo}from"./cinema-passes-xT2BEUSP.js";import{a as Ca,s as ka}from"./send-rows-CTWo7PHI.js";import{H as At,q as _a}from"./camera-cover-BIFtYYq2.js";import{vesperTierSettings as Ft,tier as wo,cinemaTier as Ht}from"./tier-C_519-c-.js";import{p as yo,a as at}from"./picture-US2XMS-A.js";import{c as Rt,B as Mo,a as We}from"./biomes-CzvKR0kF.js";import{m as zo}from"./BufferGeometryUtils-BEGqQ8ax.js";const Da=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),Yr=`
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
}`;function Zr(o){o.onBeforeCompile=r=>{r.vertexShader=`attribute float magma; varying float hot;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hot=magma;`),r.fragmentShader=`varying float hot;
`+r.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=mix(1.,.25,hot);`)}}function Jr(o){return .42*Math.min(1,Math.max(0,(1-o)*2))}const So=`
vec3 boundedDetail(vec3 color, vec3 n, vec3 s, vec3 e, vec3 w, float gain) {
vec3 lo = min(color, min(min(n, s), min(e, w)));
vec3 hi = max(color, max(max(n, s), max(e, w)));
vec3 span = hi - lo;
float strength = gain * (1. - smoothstep(.10, .32, max(span.r, max(span.g, span.b))));
vec3 delta = strength * (color - .25 * (n + s + e + w));
return clamp(color + clamp(delta, -.018, .018), lo, hi);
}`,Kr=`
 ${So}
uniform float detailGain;
vec3 sharpenWorld(vec2 uv,vec3 color,float alpha,float coverage,float blur){

if(detailGain<=0. || coverage>0. || blur>.025 || alpha<.999) return color;
vec2 dx=vec2(stepUV.x,0.), dy=vec2(0.,stepUV.y);
vec4 n=texture2D(source,uv+dy), s=texture2D(source,uv-dy);
vec4 e=texture2D(source,uv+dx), w=texture2D(source,uv-dx);
if(min(min(n.a,s.a),min(w.a,e.a))<.999) return color;
return boundedDetail(color, n.rgb, s.rgb, e.rgb, w.rgb, detailGain);
}`,To=`
 ${So}
uniform float detailGain;
vec3 sharpenScene(sampler2D sourceTex, vec2 uv, vec2 texel, vec3 color) {
if (detailGain <= 0.) return color;
vec2 dx = vec2(texel.x, 0.), dy = vec2(0., texel.y);
vec3 n = texture2D(sourceTex, uv + dy).rgb, s = texture2D(sourceTex, uv - dy).rgb;
vec3 e = texture2D(sourceTex, uv + dx).rgb, w = texture2D(sourceTex, uv - dx).rgb;
vec3 hi = max(color, max(max(n, s), max(e, w)));
if (max(hi.r, max(hi.g, hi.b)) >= 1.) return color;
return boundedDetail(color, n, s, e, w, detailGain);
}`,Fe=Math.PI,rt=2*Fe;function Qr(o){const{base:r,obs:s,pole:c,put:e,lash:t,fires:a,wood:n,stone:i,metal:l,timber:D,darkWood:f,iron:_,bronze:N}=o,T=$e(34186);function x(){const C=[[.003,.47],[.16,.49],[.245,.56],[.282,.68],[.25,.785],[.225,.812],[.24,.85],[.21,.85],[.19,.794],[.214,.68],[.001,.63]].map(([p,E])=>new Se(p,E));e(new zt(C,16),2564908,0,0,0,l,0,0,0,.035);for(const[p,E]of[[.838,.237],[.573,.249]])e(new Ie(E,.017,5,16),_,0,p,0,l,Fe/2,0,0,.36);e(new Ge(.206,.206,.014,16),2299673,0,.744,0,l,0,0,0,0,2);for(const p of[-1,1])e(new Ie(.054,.016,5,9),_,p*.266,.768,0,l,Fe/2,0,0,.53),e(new Je(.033),N,p*.254,.728,.078,l,0,0,0,.63,1);e(new Ie(.279,.014,5,16,Fe).scale(1,1.46,1),_,0,.77,0,l,0,0,0,.44);for(let p=0;p<9;p++){const E=new Ie(.03,.009,4,8).scale(1,1.74,1);e(E,_,0,1.218+p*.075,0,l,0,p*Fe/2+.27,0,.58)}}function I(C,p,E=0,R=1.15){r(C,p,E),s(0,0,.82);for(let P=0;P<4;P++){const U=P*Fe/2,H=Math.cos(U),M=-Math.sin(U),W=.91*Math.sin(U)+H*.116,Y=.91*Math.cos(U)+M*.116;e(new ct(1.79,.066,.193,1,.012),P%2?7690305:f,W,.023+P*.001,Y,n,0,U+(T()-.5)*.018,0,0,Ke.Hearth);for(const K of[-1,1])e(new Ge(.024,.021,.014,6),_,W+K*.8*H,.059,Y+K*.8*M,l)}e(new Je(1,1).scale(.76,.078,.74),3419953,0,-.006,0,i,0,0,0,0,2);for(let P=0;P<15;P++){const U=(P+.28*T())*rt/15,H=.58+.052*T(),M=.129+T()*.062,W=new Je(M,1),Y=W.attributes.position;for(let fe=0;fe<Y.count;fe++){const J=Y.getX(fe),ee=Y.getY(fe),q=Y.getZ(fe),B=1+.11*Math.cos(22*J+7*ee)*Math.sin(18*q-8*J);Y.setXYZ(fe,J*B*1.04,ee*B*.73,q*B*.85)}const K=Math.cos(U)*H,ue=Math.sin(U)*H;e(W,P%3?9998731:7696235,K,.044,ue,i,T()*.35,Fe/2-U,.22,.18,2),e(new Je(.029+T()*.04),8682353,K*1.23,.022,ue*1.23,i,0,U,.5,.09,2)}for(let P=0;P<6;P++){const U=P*rt/6,H=Math.cos(U),M=Math.sin(U);c(H*.474,.113,M*.474,-.195*M,.17+P%2*.084,.195*H,.059,.045,f,7,n,Ke.Fuel)}for(let P=0;P<3;P++){const U=P*rt/3+.22,H=Math.cos(U),M=Math.sin(U),W=2.18+.19*T(),Y=.901*(1-W/1.877);c(H*.901,-.024,M*.901,H*Y,W,M*Y,.063,.042,f,8,n,Ke.Scorched),c(H*Y,W,M*Y,H*Y-.023,W+.064,M*Y,.042,.012,D,5)}t(0,1.871,0,.082,5),x(),a.push({x:C,y:.071,z:p,size:1,power:R,hearth:!0})}function k(C,p,E=0,R=.72){r(C,p,E),s(0,0,.22),c(0,-.05,0,0,1.81,0,.073,.051,f,7),t(0,.23,0,.078,3),t(0,1.48,0,.065,4);for(let P=0;P<3;P++){const U=P*rt/3;c(.252*Math.cos(U),0,.252*Math.sin(U),0,.54,0,.036,.029,D,5)}t(0,.476,0,.086,2),e(new Ge(.11,.069,.32,8),3682874,0,1.763,0,l);for(let P=0;P<6;P++){const U=Math.cos(P*Fe/3),H=Math.sin(P*Fe/3);c(.07*U,1.63,.07*H,.154*U,2.038,.154*H,.019,.008,_,4,l)}for(const[P,U]of[[1.642,.08],[1.813,.12],[1.941,.139]])e(new Ie(U,.018,4,10),N,0,P,0,l,Fe/2,0,0,.45,1);a.push({x:C,y:1.915,z:p,size:.5,power:R})}return{tripodFire:I,torch:k}}const Le=Math.PI;function st(o,r,s){const c=[],e=[],t=[];for(let n=0;n<=r;n++)for(let i=0;i<=o;i++){const l=i/o,[D,f,_,N]=s(l,n);if(c.push(D,f,_),e.push(l,N),i<o&&n<r){const T=n*(o+1)+i,x=T+o+1;t.push(T,T+1,x,x,T+1,x+1)}}const a=new no;return a.setAttribute("position",new qe(c,3)),a.setAttribute("uv",new qe(e,2)),a.setIndex(t),a.computeVertexNormals(),a}function es(o){const{base:r,obs:s,pole:c,put:e,wood:t,tarp:a,cord:n,lash:i,timber:l,darkWood:D,palePlank:f,canvasWarm:_,canvasCol:N}=o;function T(I,k,C,p=4.6,E=3,R=!1){r(I,k,C);const P=2.52,U=1.91,H=p*.5,M=E*.5,W=I*.81+k*.47;for(const q of[-1,1]){for(const B of[-1,1]){const O=q*H,y=B*M,b=B>0?P:U;s(O,y,.22),c(O,-.05,y,O,b+.28,y,.095,.067,l,8),c(O,b+.28,y,O-.02*q,b+.36,y,.067,.036,f),i(O,b+.09,y,.087,4),i(O,.37,y,.103);const A=O+q*.44,d=y+B*.54;c(A,-.04,d,A+.062*q,.36,d+.074*B,.044,.034,f);const u=new se(O+q*.29,b*.52,y+B*.34),v=new ro([new se(O+.05*q,b+.11,y+.05*B),u,new se(A+.036*q,.2,d+.044*B)]);e(new so(v,5,.016,5),n,0,0,0,t,0,0,0,0,Ke.Rope),i(A+.036*q,.2,d+.044*B,.044,2)}c(q*H,P+.03,M+.24,q*H,U-.05,-M-.24,.059,.055,l,7),c(q*H,P-.7,M,q*(H-.59),P,M,.043,.038,D),i(q*H,P-.59,M,.093,2)}c(-H-.3,P,M,H+.3,P,M,.069,.058,l,7),c(-H-.26,U,-M,H+.26,U,-M,.059,.055,D,7);const Y=14,K=st(40,Y+4,(q,B)=>{const O=St.clamp((B-2)/Y,0,1),y=Math.abs(B-2-Y*O)/2,b=Math.sin(q*Le),A=Math.sin(O*Le),d=O<.5?1:-1,u=Math.min(q,1-q),v=Math.min(O,1-O),h=Math.sin(28*q+.28*Math.sin(O*5)+W)*.023,w=.048*Math.sin(38*u-16*v)*Math.exp(-4.8*u-4*v),g=(h+w+.012*Math.sin(61*q+2*O+W))*(.42+.58*A),m=b*A*.215+.067*A*(1-b),S=.5-.5*Math.cos(10*Le*q+.47*Math.sin(19*q+W)),V=Math.sin(47*q+W)**12*.073,z=y**2.2*(.2+.1*S+.118*Math.sin(q*7+W)+.04*b-V),F=P+(U-P)*O+.116-m+g-z,j=M-O*E+d*(.156*Math.sin(y*2)+y*g*1.6);return[(q-.5)*(p-.018)+.03*A*Math.cos(q*Le),F,j,.07+.86*O-d*y*.07]});e(K,R?_:N,0,0,0,a);const ue=Math.sin(C)<0?1:-1,fe=st(13,7,(q,B)=>{const O=B/7,y=ue*(H-(.04+q*(1.42-.54*Math.sin(O*Le)))),b=U-.04-O*(1.4-.25*q+.036*Math.cos(q*12)),A=-M+.05+.065*Math.sin(q*31+O)+.08*Math.sin(O*Le);return[y,b,A,O]});e(fe,R?7754813:4741218,0,0,0,a,0,0,0,0,ht.Flap);const J=p*(R?.71:.38),ee=st(42,9,(q,B)=>{const O=B/9,y=.106*Math.sin(q*27+W)**14+.042*Math.sin(q*58)**8,b=(R?.49+1.2*Math.sin(q*2.1):1.65-.93*q)+.069*Math.sin(22*q)-y,A=R?.44*(1-q):-.37*q,d=ue*(-H+.103+J*q+O*A+.04*Math.sin(Le*O)*Math.cos(q*17+W)),u=P-.045-O*b,v=M-.1-(.026+.055*O)*Math.sin(34*q-O*2.61+W)-.031*Math.sin(64*q+O)-.173*Math.sin(O*Le)*Math.sin(q*5.6+.4);return[d,u,v,O]});e(ee,R?8020563:5793130,0,0,0,a,0,0,0,0,ht.Flap);for(let q=0;q<=4;q++){const B=ue*(-H+.1+J*q/4);e(new Ie(.097,.012,4,9),n,B,P-.033,M-.024,t,0,Le/2,.12,0,Ke.Rope)}}function x(I){const k=st(12,8,(C,p)=>{const E=p/8,R=1.53-.41*Math.abs(C-.5)-.16*Math.abs(Math.sin(C*9+I))**14;return[I+(C-.5)*.78+E*E*.092,2.92-R*E,.38+.04*Math.sin(C*16)+.09*E*Math.sin(C*8+E+I),E]});e(k,9708600,0,0,0,a,0,0,0,0,ht.Banner)}return{awning:T,banner:x}}const Ce=se,Ee=pt,he=Math.PI*2,Me=new Ce(0,1,0),Te=(o,r,s=0)=>new Ce(r*Math.cos(o),s,r*Math.sin(o)),ne=(o,r,s,c=0)=>Te(r,s,c).add(o),le=(o,r)=>o.clone().multiplyScalar(r);class Oe{pages=[];page=new Float32Array(0);cursor=0;tag=0;put(r,s,c,e){this.cursor===this.page.length&&(this.page=new Float32Array(12*16384),this.pages.push(this.page),this.cursor=0);const t=this.page,a=this.cursor;t[a]=r.x,t[a+1]=r.y,t[a+2]=r.z,t[a+3]=s.x,t[a+4]=s.y,t[a+5]=s.z,t[a+6]=c.r,t[a+7]=c.g,t[a+8]=c.b,t[a+9]=e[0],t[a+10]=e[1],t[a+11]=this.tag,this.cursor+=12}tri(r,s,c,e,t=e,a=e,n,i=n,l=n,D=ao,f=D,_=D){const N=s.clone().sub(r).cross(c.clone().sub(r)).normalize();this.put(r,n??N,e,D),n&&N.dot(n)<0?(this.put(c,l,a,_),this.put(s,i,t,f)):(this.put(s,i??N,t,f),this.put(c,l??N,a,_))}card(r,s,c=!1){const e=r[0].p.length,t=(a,n)=>jo(s,c?1-a/(e-1):a/(e-1),n);for(let a=0;a<r.length-1;a++){const n=r[a],i=r[a+1];for(let l=0;l<e-1;l++)this.tri(n.p[l],n.p[l+1],i.p[l+1],n.c[l],n.c[l+1],i.c[l+1],n.n[l],n.n[l+1],i.n[l+1],t(l,n.v),t(l+1,n.v),t(l+1,i.v)),this.tri(n.p[l],i.p[l+1],i.p[l],n.c[l],i.c[l+1],i.c[l],n.n[l],i.n[l+1],i.n[l],t(l,n.v),t(l+1,i.v),t(l,i.v))}}mount(r,s,c,e,t,a,n=""){const i=new no,l=new Float32Array((this.pages.length-1)*this.page.length+this.cursor);this.pages.forEach((I,k)=>l.set(I===this.page?I.subarray(0,this.cursor):I,k*I.length)),this.pages.length=0,this.page=new Float32Array(0),this.cursor=0;const D=new Oo(l,12),f=(I,k,C)=>i.setAttribute(I,new Tt(D,k,C));f("position",3,0),f("normal",3,3),f("color",3,6),n&&(f("uv",2,9),f("tag",1,11));const{atlas:_,bark:N}=c.foliage,T=new et(n==="leaf"?{vertexColors:!0,roughness:.86,side:He,map:_,alphaTest:.5,alphaToCoverage:!0}:n==="bark"?{vertexColors:!0,roughness:1,side:He,map:N.map,normalMap:N.normalMap,roughnessMap:N.roughnessMap}:{vertexColors:!0,roughness:.91,side:He});c.patch(T,t,e,!1,n);const x=new je(i,T);x.name=r,x.castShadow=a,x.receiveShadow=a||!t,c.register(x),s.add(x)}}function ts(o,r,s=()=>0,c=210453){function e(){return c=Math.imul(1664525,c)+1013904223>>>0,c/4294967296}const t=(y,b)=>y+e()*(b-y),a=y=>new Ee(y[Math.floor(e()*y.length)]),n=new Oe,i=new Oe,l=new Oe,D=new Oe,f=new Oe,_=new Oe,N=new Oe,T=[2974551,3167841,2708821,3563099,2709323],x=[6259790,5077344,7637320,5668966,4681814],I=new Ee(6771527),k=Vo.slice(0,4),C=(y,b)=>{const A=o(y,b),d=[0,1,2].map(u=>k.reduce((v,h,w)=>v+h[u]*A[w],0)/255);return new Ee().setRGB(d[0],d[1],d[2],Gt).multiplyScalar(.78)},p={pine:1.85,leaf:1.1,fern:1.32,bark:1.55},E=.85;function R(y,b,A,d,u,v,h=5,w=0){const g=A.clone().sub(b).normalize(),m=new Ce(0,0,1).cross(g);m.lengthSq()<.005&&m.copy(Me).cross(g),m.normalize();const S=g.clone().cross(m),V=t(0,he),z=b.distanceTo(A),F=(d-u)/Math.max(z,.001),j=Q=>m.clone().multiplyScalar(Math.cos(V+Q*he/h)).addScaledVector(S,Math.sin(V+Q*he/h)),G=y===n,L=Math.max(1,Math.round(he*d/E)),X=b.y/(E*1.6),ae=X+z/(E*1.6),Z=(Q,ce)=>G?[Q/h*L,ce?ae:X]:ao,te=le(v,t(.86,1.12)*(G&&!w?p.bark:1)),oe=le(te,b.y<.3?.58:.86);y.tag=w;for(let Q=0;Q<h;Q++){const ce=j(Q),ve=j(Q+1),ye=ce.clone().addScaledVector(g,F).normalize(),xe=ve.clone().addScaledVector(g,F).normalize(),ge=b.clone().addScaledVector(ce,d),Pe=b.clone().addScaledVector(ve,d);if(u>0){const _e=A.clone().addScaledVector(ce,u),Re=A.clone().addScaledVector(ve,u);y.tri(ge,Pe,_e,oe,oe,te,ye,xe,ye,Z(Q,0),Z(Q+1,0),Z(Q,1)),y.tri(_e,Pe,Re,te,oe,te,ye,xe,xe,Z(Q,1),Z(Q+1,0),Z(Q+1,1))}else{const _e=ye.clone().add(xe).normalize();y.tri(ge,Pe,A,oe,oe,te,ye,xe,_e,Z(Q,0),Z(Q+1,0),Z(Q+.5,1))}}y.tag=0}function P(y,b,A,d){const u=new Ce(y.x-b.x,0,y.z-b.z);return u.lengthSq()<.0025&&u.copy(Te(A,1)),u.normalize().multiplyScalar(.82).addScaledVector(Me,d).normalize()}function U(y,b,A,d,u,v,h,w){const g=le(h,t(.72,1.3)*p.pine),m=le(g,t(1.12,1.45)).lerp(new Ee(7843207),.06+.061*w),S=le(g,.42),V=[b.clone().addScaledVector(Te(d,1),-u*.06),ne(b,d,u*.5,-v*.38),ne(b,d,u,-v)],z=Te(d+Math.PI/2,1),F=u*t(.4,.5);for(const j of[-.5,.5]){const G=z.clone().multiplyScalar(Math.cos(j)).addScaledVector(Me,Math.sin(j)),L=V.map((X,ae)=>{const Z=[X.clone().addScaledVector(G,-F),X.clone().addScaledVector(G,F)],te=.85-.25*ae,oe=[S,g,m][ae];return{p:Z,n:Z.map(Q=>P(Q,A,d,te)),c:[oe,oe],v:ae/2}});y.card(L,gt.pine,e()<.5)}}function H(y,b,A=0,d=!1){const u=A?_:n,v=A?_:i,h=le(I,t(.48,.85)),w=a(T),g=b*t(.18,.253)*(d?1.35:1),m=Te(e()*he,b*t(.015,.079)),S=G=>y.clone().addScaledVector(Me,b*G).addScaledVector(m,G);if(R(u,S(-.02),S(.93),b*.039,0,h,A?5:9),!A)for(let G=0;G<8;G++){const L=G*2.4;R(u,S(t(.04,.11)),ne(y,L,b*t(.06,.136),-.05),b*t(.012,.029),.017,h),R(u,S(.12+G*.063),ne(S(.095+G*.064),L,b*.131),b*.012,0,h,4)}const V=A===2?4:A?7:10;if(A===2){for(let G=0;G<V;G++){const L=G/(V-1),X=.36+L*.64,ae=Math.round(8-L*4),Z=e()*he,te=le(w,(.54+L*.65)*t(.8,1.13));for(let oe=0;oe<ae;oe++){const Q=Z+(oe+e()*.26)*he/ae,ce=S(X+t(-.02,.025)),ve=g*(1-.75*L)*t(.77,1.2),ye=b*(t(.14,.206)-L*.044),xe=ze=>ne(ce,Q+he/ae*ze,ve*(1-.39*Math.abs(ze))*t(.78,1.15),-ye*t(.81,1.11)),ge=le(te,t(.69,1.38)),Pe=le(ge,t(1.18,1.8)).lerp(new Ee(7843207),.06+.061*L),_e=Te(Q,.75,1).normalize(),Re=le(ge,.39),$=xe(-.8),re=xe(.8),be=xe(0);v.tri(ce,$,be,Re,ge,Pe,_e),v.tri(ce,be,re,Re,Pe,ge,_e)}}return}const z=le(w,.42),F=7,j=d?.49:.34;for(let G=0;G<F;G++){const L=G*he/F,X=(G+1)*he/F,ae=ne(S(j-.04),L,g*.5),Z=ne(S(j-.04),X,g*.5),te=S(.97);v.tri(ae,Z,te,le(z,.6),le(z,.6),z,P(ae,y,L,.7),P(Z,y,X,.7),Me)}v.tag=1;for(let G=0;G<V;G++){const L=G/(V-1),X=j+L*(.98-j),ae=Math.round((A?7:11)-L*4),Z=e()*he,te=le(w,(.54+L*.65)*t(.8,1.13));for(let oe=0;oe<ae;oe++){const Q=Z+(oe+e()*.3)*he/ae,ce=S(X+t(-.02,.025)),ve=g*(1-.72*L)*t(d?.68:.8,d?1.32:1.2);U(v,ce,S(X),Q,ve*1.12,b*(t(.12,.19)-L*.04),te,L)}}v.tag=0}function M(y,b,A,d,u){const v=V=>V.clone().sub(b).multiply(new Ce(1,1.55,1)).normalize(),h=b.clone().addScaledVector(Me,A*.42),w=b.clone().addScaledVector(Me,-A*.32),g=le(d,.34);let m=ne(b,0,A*.52);for(let V=1;V<=7;V++){const z=ne(b,V*he/7,A*t(.44,.58),A*t(-.08,.1));y.tri(h,z,m,g,le(g,.7),le(g,.7),Me,v(z),v(m)),y.tri(w,z,m,le(g,.4),le(g,.6),le(g,.6),Me.clone().negate(),v(z),v(m)),m=z}y.tag=1;const S=Math.round(u*.5);for(let V=0;V<S;V++){const z=.95-1.4*(V+.5)/S,F=Math.sqrt(Math.max(0,1-z*z)),j=V*2.4+t(-.3,.3),G=b.clone().add(new Ce(Math.cos(j)*F*A*.6,z*A*.5,Math.sin(j)*F*A*.6)),L=v(G),X=Math.abs(L.y)>.92?new Ce(1,0,0):Me.clone().cross(L).normalize(),ae=L.clone().cross(X),Z=le(d,t(.78,1.18)*(1+z*.55)*p.leaf),te=A*t(.7,.95);for(let oe=0;oe<2;oe++){const Q=t(0,he)+oe*Math.PI/2,ce=t(.35,.75),ve=X.clone().multiplyScalar(Math.cos(Q)).addScaledVector(ae,Math.sin(Q)),ye=L.clone().cross(ve).multiplyScalar(Math.cos(ce)).addScaledVector(L,Math.sin(ce)),xe=[0,1].map(ge=>{const Pe=G.clone().addScaledVector(ye,te*(ge-.42)),_e=[Pe.clone().addScaledVector(ve,-te*.5),Pe.clone().addScaledVector(ve,te*.5)],Re=le(Z,ge?1.12:.62);return{p:_e,n:_e.map(v),c:[Re,Re],v:ge}});y.card(xe,gt.leaf,e()<.5)}}y.tag=0}function W(y,b,A){const d=A?new Ee(12895403):new Ee(6443077),u=b*(A?.027:.045),v=A?1:0;let h=y;for(let g=0;g<7;g++)R(n,ne(y,g,.025,b*.096),ne(y,g,u*t(2,4),-.07),u*.66,0,I);const w=e()*he;for(let g=0;g<6;g++){const m=u*(1-g*.15),S=ne(h,w,t(.01,.045)*b,b/6),V=ne(S,e()*he,b*(A?.028:.073));if(R(n,h,V,m,m-u*.134,d,8,v),g>0)for(let z=0;z<(A?2:1);z++){const F=g*2.4+z*3.4,j=ne(h,F,b*t(.08,.17),b*t(.02,.1)),G=ne(j,F+.4,b*.058,b*t(.09,.21));R(n,h,j,m*.64,m*.43,d,5,v),R(n,j,G,m*.43,0,I);const L=ne(j,F-.9,b*.082,b*.066);R(n,j,L,m*.26,m*.17,I),R(n,L,ne(L,F-.54,b*.069,b*.095),m*.17,0,I),R(n,j.clone().lerp(G,.68),ne(G,F+1.3,b*.055,-b*.03),m*.16,0,I),A&&g>1&&M(i,G,b*t(.123,.21),a([10459469,9149268,6455376,11252830]),39)}h=V}}function Y(y,b,A,d=!1){const u=d?_:f,v=a([5592421,5462376,4737625,6055018,6842485]),h=v.clone().lerp(a(x),t(.08,.68)),w=d?6:7,g=e()*he,m=Te(e()*he,b*.21),S=[];for(let z=0;z<w;z++)S.push(Te(g+z*he/w,b*t(.83,1.14),A*t(.8,1.11)));const V=y.clone().addScaledVector(Me,A).add(m);for(let z=0;z<w;z++){const F=S[z],j=S[(z+1)%w],G=ge=>y.clone().add(new Ce(ge.x,-A*.3,ge.z)),L=ge=>y.clone().addScaledVector(ge,.89).addScaledVector(m,.75),X=ge=>V.clone().addScaledVector(new Ce(ge.x,ge.y-A,ge.z),.57),ae=G(F),Z=G(j),te=L(F),oe=L(j),Q=X(F),ce=X(j),ve=le(v,t(.51,1.13)),ye=le(ve,.35),xe=le(h,t(.73,1.24));u.tri(ae,Z,te,ye,ye,ve),u.tri(te,Z,oe,ve,ye,ve),u.tri(te,oe,Q,ve,ve,xe),u.tri(Q,oe,ce,xe,ve,xe),u.tri(Q,ce,V,xe,xe,h)}}function K(y,b){const A=a([7709261,5870438,8494676,5936212]),d=C(y.x,y.z);l.tag=1;for(let u=0;u<7;u++){const v=u*2.4+e()*.31,h=b*t(.6,1.25),w=z=>ne(y,v,h*z,b*(1.3*z-z*z*.98)),g=le(A,t(.75,1.2)*p.fern),m=Te(v+Math.PI/2,1),S=b*t(.26,.32),V=[0,.25,.5,.75,1].map(z=>{const F=w(z),j=-b*(.03+.07*z),G=[F.clone().addScaledVector(m,-S).add(new Ce(0,j,0)),F.clone().add(new Ce(0,b*.02,0)),F.clone().addScaledVector(m,S).add(new Ce(0,j,0))],L=[-1,0,1].map(ae=>Te(v,.38,1).addScaledVector(m,ae*.38).normalize()),X=z?le(g,.62+.75*z):d.clone().lerp(le(g,.5),.45);return{p:G,n:L,c:[X,X,X],v:z}});l.card(V,gt.fern,e()<.5)}l.tag=0}function ue(y,b){const A=a([5601340,5076806,7640148,10131018,6522445,5735784]),d=C(y.x,y.z);l.tag=.8;for(let u=0;u<6;u++){const v=e()*he,h=ne(y,v,b*e()*.59),w=b*t(.43,1.12),g=w*t(.1,.81),m=b*t(.05,.1),S=Te(v+Math.PI/2,1),V=ce=>ne(h,v,g*ce*ce,w*(1.12*ce-.12*ce*ce)),z=V(.5),F=V(1),j=d.clone().lerp(A,.2),G=le(A,t(.62,.9)).lerp(d,.25),L=le(A,t(.88,2.26)),X=h.clone().addScaledVector(S,-m),ae=h.clone().addScaledVector(S,m),Z=z.clone().addScaledVector(S,-m*.62),te=z.clone().addScaledVector(S,m*.62),oe=Te(v,.3,1).normalize(),Q=Te(v,.48,1).normalize();l.tri(X,ae,te,j,j,G,Me,Me,oe),l.tri(X,te,Z,j,G,G,Me,oe,oe),l.tri(Z,te,F,G,G,L,oe,oe,Q)}l.tag=0}function fe(y){const b=a([12827391,12366079,9863379,14864281]);for(let A=0;A<6;A++){const d=A*2.4,u=ne(y,d,t(.03,.21),t(.15,.52));l.tri(y,ne(y,d+.85,.025),u,new Ee(7902043),void 0,void 0,Me);for(let v=0;v<4;v++){const h=v*he/4;l.tri(u,ne(u,h-.53,.056,.044),ne(u,h+.53,.056,.049),le(b,.52),le(b,1.73),le(b,1.37),Me)}}}function J(y){const b=a([14118453,12539445,12944969]);for(let A=0;A<4;A++){const d=t(.075,.19),u=ne(y,A*2.4,e()*.23),v=ne(u,A,.029,d);R(D,u,v,d*.21,d*.14,new Ee(14072721),4),R(D,v,v.clone().addScaledVector(Me,d*.51),d*.68,0,b,7)}}const ee={x:6,z:8,h:9.4};function q(y,b,A,d="pine"){d!=="pine"?A=Math.min(7.1,A):(y!==ee.x||b!==ee.z)&&(A=Math.min(8.82,A));const u=new Ce(y,s(y,b),b);r.push({x:y,z:b,r:A*.049}),d==="pine"?H(u,A):W(u,A,d==="birch");for(let v=0;v<13;v++)ue(ne(u,e()*he,t(.32,1.29)),t(.19,.53));K(ne(u,e()*he,.59),.57),e()<.5&&J(ne(u,e()*he,.54))}function B(y,b){const A=le(I,.91);for(let d=0;d<6;d++){const u=d*2.4+e()*.45,v=b*t(.56,1.05),h=ne(y,u,.097,.54),w=ne(y,u,.32*v,.12),g=ne(w,u+t(-.64,.64),v*.38,-.069),m=ne(g,u+t(-.82,.82),v*.38,-.079);R(n,h,w,.19,.124,A,6),R(n,w,g,.13,.074,A,6),R(n,g,m,.075,.016,A,5),d%2&&R(n,g,ne(g,u+1.05,v*.29,-.078),.054,0,A,5)}}function O(y,b){n.mount("Rooted trunks",y,b,!1,!0,!0,"bark"),i.mount("Forest crowns",y,b,!0,!0,!0,"leaf"),l.mount("Understory",y,b,!0,!1,!1,"leaf"),N.mount("Thickets",y,b,!0,!0,!0,"leaf"),D.mount("Leaf litter",y,b,!1,!1,!1),f.mount("Mossy outcrops",y,b,!1,!0,!0),_.mount("Outer ridges",y,b,!1,!0,!1,"leaf")}return{rand:e,range:t,pick:a,shrubs:x,tree:ee,batches:{trunks:n,crowns:i,low:l,litter:D,crags:f,back:_,thickets:N},plant:q,pine:H,roots:B,hardwood:W,tuft:M,slab:Y,fern:K,grass:ue,blooms:fe,mushrooms:J,mount:O}}function os(o,r,s,c){const e=$e(7984),t=r.map(_=>[_.x,_.y,_.z,_.size,e()*97]),a=[];t.forEach((_,N)=>{if(!r[N].hearth){a.push(_);return}const[T,x,I,,k]=_;a.push([T,x,I,.48,k]);for(let C=0;C<6;C++){const p=C*Math.PI/3+k;a.push([T+Math.cos(p)*.247,x+.038,I+Math.sin(p)*.247,.22+.11*(C%3),k+C*7.3])}});const n=[],i=[];for(const[_,N,T,x]of t)for(let I=0;I<(x<.3?2:x<1?7:19);I++)n.push([_,N,T,x,e()*94]);if(c){const[_,N,T,x]=c.bounds,I=(k,C)=>[_+k*(T-_),N+C*(x-N)];for(let k=0;k<c.spores;k++){const[C,p]=I(e(),e()),E=e()*3.6;n.push([C,c.floor(C,p)+E+.42,p,-1-E,e()*93])}if(c.mist==="woodland"){const k=.5*Math.max(T-_,x-N)+24;for(const C of[.18,.71])i.push([(_+T)/2,C,(N+x)/2,k,C])}else for(let k=0;k<c.mist;k++){const[C,p]=I(e(),e());i.push([C,c.floor(C,p)+.15+e()*.52,p,2.1+e()*3.7,e()*52])}}else{for(let _=0;_<310;_++){const N=(e()-.5)*32,T=e()*3.6,x=(e()-.5)*32;n.push([N,T+.42,x,-1-T,e()*93])}for(let _=0;_<46;_++){const N=_*2.4,T=6.3+e()*12.7;i.push([Math.cos(N)*T,.15+e()*.52,Math.sin(N)*T,2.1+e()*3.7,e()*52])}}const l=$e(3119);for(const[_,N,T,x]of t){if(x<.4)continue;const I=x<.6?5:10;for(let k=0;k<I;k++)i.push([_,N,T,-x,(k+l()*.36)/I])}function D(_,N,T,x,I,k){const C=new It;C.setAttribute("position",new qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),C.setIndex([0,1,2,2,3,0]),C.setAttribute("origin",new Ct(new Float32Array(T.flatMap(P=>P.slice(0,3))),3)),C.setAttribute("sizeSeed",new Ct(new Float32Array(T.flatMap(P=>P.slice(3))),2)),C.instanceCount=T.length;const p=`
uniform float time,ambientTime,mistFlat,moteRise;
varying vec2 p;
varying float seed;
varying float sc;
varying float fade;
varying vec3 world;
varying float base;
varying float fire;
`,E=new dt({transparent:!0,depthWrite:!1,side:He,forceSinglePass:!0,blending:x?Uo:$o,uniforms:{time:s.time,ambientTime:s.ambientTime,moteRise:s.moteRise,shade:s.shade,airRange:s.airRange,rimTex:s.rimTex,splatXf:s.splatXf,veilMul:s.veilMul,haze:s.haze,mistFlat:{value:c?1:0},mistCol:s.mistCol,mistAlpha:s.mistAlpha,beamAdd:s.beamAdd,beamGain:s.beamGain,fireEdge:s.fireEdge,fireBody:s.fireBody,fireCore:s.fireCore,emberLo:s.emberLo,emberHi:s.emberHi,fireAir:s.fireAir,cinderCol:s.cinderCol,sporeA:s.sporeA,sporeB:s.sporeB},vertexShader:p+`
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
${I}
vec4 mv=modelViewMatrix*vec4(world,1.);
mv.xy+=screenOffset;
gl_Position=projectionMatrix*mv;
}
`,fragmentShader:p+`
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
void paint(){${k}}
void main(){
paint();


float falloff=1.-smoothstep(airRange.x,airRange.y,1./gl_FragCoord.w);
gl_FragColor.a*=falloff*falloff;
}
`}),R=new je(C,E);R.name=_,R.renderOrder=N,R.frustumCulled=!1,o.add(R)}D("Hollow mist",2,i,!1,`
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
`);const f=[];for(const[_,N]of c?c.beams:[[-4.8,-2.4],[2.7,-6.3],[8,2],[-7,8],[4.8,7.6]])for(let T=0;T<5;T++){const x=_+e()*2.3,I=N+e()*.84;f.push([x,(c?c.floor(x,I):0)+.06,I,.15+e()*.87,e()*42])}D("Moonbeams",2,f,!0,`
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
`),D("Hot coals",3,t,!1,`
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
`),D("Flame tongues",4,a,!1,`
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
`),D("Firelight in the air",5,t,!0,`
    world.y+=.42*sc;
    screenOffset=p*1.56*sc;
    fade=.86+.07*sin(seed+time*6.)+.11*sin(time*12.5+seed*3.);
  `,`
float r=length(p);
float radiance=(.49*exp(-r*5.8)+.079*exp(-r*r*5.1))*(1.-smoothstep(.64,1.,r));
gl_FragColor=vec4(fireAir,radiance*fade);
`),D("Cinders and spores",6,n,!0,`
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
`)}function Pa(o){const r=o.getAttribute("position"),s=new se,c=new Map,e=[],t=new Uint32Array(r.count/3);for(let a=0;a<r.count;a+=3){const n=Math.floor(r.getX(a)/6),i=Math.floor(r.getZ(a)/6),l=n+65536*i;let D=c.get(l);D===void 0&&(D=e.length,c.set(l,D),e.push({box:new jt,count:0,indices:new Uint32Array(0),visible:!1})),t[a/3]=D;const f=e[D];f.count+=3;for(let _=0;_<3;_++)f.box.expandByPoint(s.fromBufferAttribute(r,a+_))}for(const a of e)a.box.expandByScalar(.32),a.indices=new Uint32Array(a.count),a.count=0;for(let a=0;a<r.count;a+=3){const n=e[t[a/3]];n.indices[n.count++]=a,n.indices[n.count++]=a+1,n.indices[n.count++]=a+2}return e}function Aa(o){if(o.length<32)return null;const r=24,s=new Map;for(const c of o){const{min:e,max:t}=c.box,a=Math.floor((e.x+t.x)/(2*r)),n=Math.floor((e.z+t.z)/(2*r)),i=a+65536*n;let l=s.get(i);l||(l={box:new jt,tiles:[],active:!1},s.set(i,l)),l.box.union(c.box),l.tiles.push(c)}return s.size*2>=o.length?null:[...s.values()]}function Co(o,r,s){let c=!1;for(const e of o){const t=r!==null&&r.intersectsBox(e.box)||s!==null&&s.intersectsBox(e.box);t!==e.visible&&(c=!0),e.visible=t}return c}function Fa(o,r,s){let c=!1;for(const e of o){const t=r.intersectsBox(e.box),a=s!==null&&s.intersectsBox(e.box);!t&&!a&&!e.active||(e.active=t||a,Co(e.tiles,t?r:null,a?s:null)&&(c=!0))}return c}function Ra(){const o=[],r=new io,s=new Xe;function c(t){const a=t.geometry;if(a.index||a.attributes.position.count<12e3)return;const n=Pa(a),i=new Ho(new Uint32Array(a.attributes.position.count),1);return i.setUsage(lo),a.setIndex(i),a.setDrawRange(0,0),o.push({mesh:t,tiles:n,index:i,groups:Aa(n)}),n}function e(t,a,n){r.setFromProjectionMatrix(s.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),r.planes[4].constant-=Math.max(0,t.far-n);const i=a.castShadow&&a.shadow.autoUpdate!==!1;i&&a.shadow.updateMatrices(a);const l=i?a.shadow.getFrustum():null;for(const{mesh:D,tiles:f,index:_,groups:N}of o){const T=D.castShadow?l:null;if(!(N?Fa(N,r,T):Co(f,r,T)))continue;let I=0;for(const k of f)k.visible&&(_.array.set(k.indices,I),I+=k.indices.length);D.geometry.setDrawRange(0,I),I&&(_.clearUpdateRanges(),_.addUpdateRange(0,I),_.needsUpdate=!0)}}return{register:c,select:e}}const Wt=new De;function as(o,r,s=1){const c=o.projectionMatrix;Wt.set(r.x,r.y+1,r.z,1).applyMatrix4(o.matrixWorldInverse).applyMatrix4(c);const{x:e,y:t,z:a,w:n}=Wt,i=2*s;return Math.abs(a)<=n&&Math.abs(e)<=n+Math.min(.25*n,i*c.elements[0])&&Math.abs(t)<=n+Math.min(.25*n,i*c.elements[5])}function La(o){const s=new WeakMap,c=()=>{const e=new co({depthPacking:fo}),t=e.userData.body={value:1};return e.onBeforeCompile=a=>{a.uniforms.hero=o,a.uniforms.body=t,a.uniforms.shadowEnd={value:14.5},a.vertexShader=`uniform vec3 hero; uniform float shadowEnd; varying float fade;
`+a.vertexShader.replace("#include <project_vertex>",`
#include <project_vertex>
float d = distance(modelMatrix[3].xz, hero.xz);
fade = smoothstep(shadowEnd - 2.5, shadowEnd, d);
`),a.fragmentShader=`varying float fade; uniform float body;
`+a.fragmentShader.replace("#include <alphatest_fragment>",`
#include <alphatest_fragment>
float threshold = fract(52.982 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711, .005837))));
if (threshold < fade || threshold >= body) discard;
`)},e};return(e,t=null,a=1)=>{let n=s.get(e);n||s.set(e,n=c()),n.userData.body.value=a,e.customDepthMaterial=n,e.castShadow=!t||(t.x-o.value.x)**2+(t.z-o.value.z)**2<14.5**2}}function ko(o,r){return o.replace("#include <begin_vertex>",`
#include <begin_vertex>
vec3 p = transformed;
float sway = min(1., p.y*.16 + .08) * smoothstep(0., .35, p.y);
${r?`

float freeHem = clamp(2.6 * (sin(aux.x*3.14159) + sin(aux.y*3.14159)), 0., .58);
sway *= aux.z > 2.5 ? 0. : aux.z > .5 ? aux.y : freeHem;`:""}
float wave = sin(p.x*1.5 + p.z*.75 + ambientTime*1.15) + .32*sin(ambientTime*2.1 - p.z*2.1);
transformed += vec3(1., .07, .44) * sway * .136 * windMul * wave;
`)}function Ea(o,r,s){const c=new co({depthPacking:fo});return c.customProgramCacheKey=()=>s?"wind-canvas":"wind",c.onBeforeCompile=e=>{Object.assign(e.uniforms,{ambientTime:o,windMul:r}),e.vertexShader=`uniform float ambientTime, windMul;
`+(s?`attribute vec3 aux;
`:"")+ko(e.vertexShader,s)},c}const Ga=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")??null;function Ia(o){let r=null;return{paused:!1,advance(s){r!==null&&!this.paused&&!Ga?.matches&&(o.value+=Math.max(0,s-r)),r=s}}}const _o=`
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
`,ja="outgoingLight+=vec3(2.2,2.7,3.4)*glitter*band;",Va=o=>_o+o.replace("#include <color_fragment>",`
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
normal=normalize(normal+mat3(viewMatrix)*vec3(dent.x,0.,dent.y)*.8);`),qa=o=>`uniform sampler2D shade;
`+o.replace("#include <color_fragment>",`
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
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.1,.3,.42)*(.25+1.4*thin)*(1.-rime);`),rs=(o,r="")=>`
#include <color_fragment>
float flurry=texture2D(shade,p*vec2(.034,.21)+drift*.08).r;
float scud=smoothstep(.24,.82,flurry*.72+.12*tuft+.2*det.a);
float bed=smoothstep(1.55,5.6,abs(p.y+.19*p.x)+(hue-.5)*3.);

float trod=smoothstep(.02,.34,worn),pack=(.72+.24*bed)*(1.-.24*trod)*(1.-.3*paved);

float ripple=.05+.16*smoothstep(.5,.66,texture2D(shade,p*.021+.71).r),crest=snowRise(p,ripple);
vec2 climb=vec2(snowRise(p+vec2(.2,0.),ripple),snowRise(p+vec2(0.,.2),ripple))-crest;
vec2 lean=clamp(climb*-4.4,-.4,.4)*(1.-.6*trod);
vec3 frostCol=mix(vec3(.25,.335,.46),vec3(.6,.705,.84),clamp(scud*.2+bed*.54+.42*(crest-.31),0.,1.));
diffuseColor.rgb=mix(diffuseColor.rgb,frostCol*${o},pack);
det.rg=mix(det.rg,vec2(.5)+.5*lean,pack*.9);
groundR=mix(groundR,.74,pack);
glitter=crystals(wPos,26.)*pack;
${r}`,nt=38,Xt=6.5,Yt=130,Na=`
attribute vec4 seed;uniform float ambientTime,ground;uniform vec2 middle;uniform vec4 fall;
varying vec2 q;varying float lit,mark;
void main(){
float t=ambientTime,turns=seed.y+t*fall.x*(.7+.6*seed.z)/${Xt.toFixed(1)},age=fract(turns);

float down=min(age*1.25,1.),land=smoothstep(.97,1.,down),free=1.-land;
vec2 base=fract(seed.xw+floor(turns)*vec2(.7549,.5698))*${nt.toFixed(1)};
base+=vec2(sin(down*(9.+7.*seed.z)+seed.x*40.),cos(down*(7.+6.*seed.x)+seed.z*40.))*fall.y+vec2(1.9,.8)*down;
vec2 at=middle+mod(base-middle+${(nt/2).toFixed(1)},${nt.toFixed(1)})-${(nt/2).toFixed(1)};
float a=seed.w*6.28+down*(11.+9.*seed.x),b=seed.x*6.28+down*(17.+15.*seed.z);
vec3 n=normalize(mix(vec3(sin(b),cos(b)*.8,sin(a*.7)),vec3(.12*sin(b),1.,.12*cos(a)),land));
vec3 u=normalize(cross(n,vec3(cos(a),.01,sin(a)))),v=cross(n,u);
float size=fall.z*(.6+.8*seed.z)*smoothstep(0.,.04,age)*(1.-smoothstep(.94,1.,age))*step(fract(seed.w*7.),fall.w);
vec3 root=vec3(at.x,ground+.03+${Xt.toFixed(1)}*(1.-down),at.y);

size*=smoothstep(6.,12.,distance(root,cameraPosition));
q=position.xy;mark=fract(seed.z*7.3+floor(turns)*.37);
lit=.3+.7*abs(dot(n,vec3(-.478,.765,-.43)));
gl_Position=projectionMatrix*viewMatrix*vec4(root+(u*q.x+v*q.y)*size,1.);
}`,Ba=`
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
}`;function Oa(o,r){const s=new vt(2,2),c=new It,e=$e(4411);c.setIndex(s.index),c.setAttribute("position",s.attributes.position),c.setAttribute("seed",new Ct(Float32Array.from({length:Yt*4},e),4)),c.instanceCount=Yt;const t=new dt({vertexShader:Na,fragmentShader:Ba,side:He,toneMapped:!1,uniforms:{ambientTime:r.ambientTime,ground:{value:0},middle:{value:new Se},fall:{value:new De},low:{value:new se},high:{value:new se},hot:{value:new se}}}),a=new je(c,t);return a.name="Falling leaves",a.frustumCulled=a.visible=!1,o.add(a),{mesh:a,update(n,i,l){if(a.visible=!!l,!l)return;const D=t.uniforms;D.middle.value.set(n.x,n.z),D.ground.value=i,D.fall.value.set(l.speed,l.sway,l.size,l.share),D.low.value.fromArray(l.low),D.high.value.fromArray(l.high),D.hot.value.fromArray(l.hot??[0,0,0])},dispose(){a.removeFromParent(),c.dispose(),s.dispose(),t.dispose()}}}const Ua=`
uniform sampler2D shade;
uniform float normStr,roughBias,frost,soot;
uniform vec3 timberTint,clothTint,mossDark,mossLight,emberLo,emberHi;
`,$a=`
vec2 uvCraft=vNormalMapUv;
vec4 stock=texture2D(normalMap,uvCraft);
float grain=stock.b*2.;
vec2 bump=(stock.rg*2.-1.)*normStr;
vec2 locale=wPos.xz+vec2(.36,-.7)*wPos.y;
float stain=texture2D(shade,locale*.39).r;
float snow=frost*smoothstep(.47,.84,normalize(wNrm).y+.64*(stain-.5)+.29*(grain-1.));
float craftRough=stock.a;
`,Ha=`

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
`,Wa=`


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
`,Xa=`
#include <lights_physical_pars_fragment>
vec3 throughCloth=vec3(0.);
vec3 transmit(IncidentLight light,vec3 n){
float back=saturate(.24-.76*dot(n,light.direction));
return light.color*back*back;
}
#undef RE_Direct
#define RE_Direct(l,p,n,v,c,m,r) RE_Direct_Physical(l,p,n,v,c,m,r);throughCloth+=transmit(l,n)
`;function Ya(o,r){let s=Ua+o.replace("#include <color_fragment>",`#include <color_fragment>
`+$a+(r?Wa:Ha)).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(craftRough+roughBias,.12,1.);").replace("#include <normal_fragment_maps>","normal=normalize(tbn*vec3(bump,1.));");return r||(s=s.replace("#include <emissivemap_fragment>",`
#include <emissivemap_fragment>
float coal=fuel*smoothstep(.38,.69,stain+.42*(1.-grain));
float pulse=.5+.5*sin(time*2.61+uvCraft.y*63.);
totalEmissiveRadiance+=coal*mix(emberLo,emberHi,.37*pulse*coal);`)),r&&(s=s.replace("#include <lights_physical_pars_fragment>",Xa).replace("#include <opaque_fragment>",`
outgoingLight+=throughCloth*diffuseColor.rgb*(.2+.23*flap)*(1.-.77*snow);
#include <opaque_fragment>`)),s}const Qe=[3.1,4.3,5.3,2.9,3.9],Do=[.05,.05,.05,.036,.062],Za=`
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
`,Ja=`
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

`,Ka=`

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

`,Qa=`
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

float L=${Qe[2].toFixed(2)};
if(id2.z<.3&&(y1-y0)*L>.8){
float m=mix(y0,y1,.42+.16*id2.x);
if(uv.y<m)y1=m;else{y0=m;id=id.zxy;id2=rnd(vec2(pick,row+20),64.,521.);id2.z=.9;}
}
half_=.5*vec2(x1-x0,y1-y0)*L;
at=(vec2(x,uv.y)-vec2(x0+x1,y0+y1)*.5)*L;
}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}

void flags(vec2 uv,out vec3 c,out float h,out float r){
float L=${Qe[2].toFixed(2)};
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

`,er=`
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

`,tr=`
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

`,or=[[Ja,"turf"],[Ka,"earth"],[Qa,"flags"],[er,"leaves"],[tr,"setts"]].map(([o,r])=>`${Za}${o}
#define paint ${r}
`),Zt=o=>`float[5](${o.map(r=>r.toFixed(5)).join(",")})`,ar=_o+`
uniform highp sampler2DArray colorsTex,packedTex;
uniform sampler2D splat,rimTex;
uniform float cookie,gndContrast,normStr,roughBias,frost,soot,wet,setts,relief;
uniform vec3 gndGrass,gndDirt,gndStone,gndLeaf,splatXf,soilTint;
const float TILES[5]=${Zt(Qe.map(o=>1/o))};
const float DEEP[5]=${Zt(Do)};
vec2 groundX,groundY,groundJump;


vec3 spot(int l,vec2 q){return vec3(q*TILES[l]+(l==2||l==4?vec2(0.):groundJump),float(l));}
vec4 bump(int l,vec2 q){return textureGrad(packedTex,spot(l,q),groundX*TILES[l],groundY*TILES[l]);}
`,rr=`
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
`,sr=`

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
`,nr=`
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
`,ir=`
float sheen=max(reflectedLight.directSpecular.r,max(reflectedLight.directSpecular.g,reflectedLight.directSpecular.b)),above=max(sheen-.22,0.);
reflectedLight.directSpecular*=(min(sheen,.22)+above/(1.+above*3.4))/max(sheen,1e-4)*(1.-.8*pool);
`,lr=`
#include <lights_fragment_end>
reflectedLight.directSpecular/=1.+pool*1.4*dot(reflectedLight.directSpecular,vec3(.3333));
`,cr=o=>ar+o.replace("#include <map_fragment>",rr+sr).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(mix(groundR,.2,pool*shine)+roughBias,.08,1.);").replace("#include <normal_fragment_maps>",`
vec2 slope=(det.rg*2.-1.)*normStr;
slope+=pool*.05*(vec2(texture2D(shade,wPos.xz*.7+ambientTime*.021).r,texture2D(shade,wPos.xz*.7-ambientTime*.017+.4).r)-.5);
normal=normalize(mat3(viewMatrix)*vec3(slope.x,sqrt(max(1.-dot(slope,slope),.05)),slope.y));`).replace("#include <emissivemap_fragment>",nr).replace(pa,ir).replace("#include <lights_fragment_end>",lr),it=Qe.length,fr=o=>new Dt(new Yo({glslVersion:Zo,depthTest:!1,depthWrite:!1,uniforms:{part:{value:0}},vertexShader:"in vec3 position;in vec2 uv;out vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;precision highp int;
in vec2 coord;out vec4 result;uniform float part;
${o}
void main(){vec3 c;float h,r;paint(coord,c,h,r);result=part>.5?vec4(r,0.,0.,1.):vec4(c,h);}`}));function dr(o,r=1024){const s={depthBuffer:!1,generateMipmaps:!0,minFilter:Wo,magFilter:uo,wrapS:kt,wrapT:kt,anisotropy:Math.min(8,o.capabilities.getMaxAnisotropy())},c=new Ot(r,r,it,s),e=new Ot(r,r,it,s);c.texture.name="Ground colours",e.texture.name="Ground relief";function t(){const[a,n]=[0,1].map(()=>new Vt(r,r,{type:qt,depthBuffer:!1,magFilter:Ut,minFilter:Ut})),i={raw:{value:a.texture},finish:{value:n.texture},texel:{value:1/r},metres:{value:0}},l=`uniform sampler2D raw,finish;uniform float texel,metres;float H(vec2 o){return texture2D(raw,fract(coord+o*texel)).a;}
`,D=ut(i,`${l}void main(){
vec4 s=texture2D(raw,coord);
float shade=0.;
for(int k=0;k<24;k++){
float t=float(k)*2.39996,r=(1.5+float(k)*float(k)*.085)*${(r/1024).toFixed(3)};
shade+=max(H(vec2(cos(t),sin(t))*r)-s.a,0.);
}
gl_FragColor=vec4(s.rgb,exp(-shade*.3));
}`),f=ut(i,`${l}void main(){
vec2 slope=vec2(H(vec2(-1,0))-H(vec2(1,0)),H(vec2(0,-1))-H(vec2(0,1)))*metres;
gl_FragColor=vec4(slope/sqrt(1.+dot(slope,slope))*.5+.5,texture2D(finish,coord).r,H(vec2(0.)));
}`),_=or.map(fr),N=o.getRenderTarget(),T=o.autoClear;o.autoClear=!1,o.setRenderTarget(a);const x=new mo,I=new Xo;for(const k of _)x.add(new je(D._mesh?.geometry,k.material));o.compile(x,I);for(let k=0;k<it;k++){i.metres.value=Do[k]*r/(2*Qe[k]);for(const[C,p]of[a,n].entries())_[k].material.uniforms.part.value=C,o.setRenderTarget(p),_[k].render(o);for(const[C,p]of[[c,D],[e,f]])C.texture.generateMipmaps=k===0||k===it-1,o.setRenderTarget(C,k),p.render(o)}o.setRenderTarget(N),o.autoClear=T,a.dispose(),n.dispose();for(const k of[..._,f,D])Pt(k)}return t(),o.domElement.addEventListener?.("webglcontextrestored",t),{colours:c.texture,packed:e.texture,dispose(){o.domElement.removeEventListener?.("webglcontextrestored",t),c.dispose(),e.dispose()}}}const Ve={step:.31,blades:11,tile:6,tall:[.16,.5],rise:1.5,fall:.03},Po=64,we=160,Ze=Po/we;function ur(o){const r=[],s=[],c=[],e=[0,.36,.72,1];for(let a=0;a<Ve.blades;a++){const n=a/Ve.blades*Math.PI*2+o()*.9,i=.03+.2*Math.sqrt(o()),l=Math.cos(n)*i,D=Math.sin(n)*i,f=n+(o()-.5)*1.9,_=.1+.34*o(),N=.55+.45*o(),T=.027+.017*o(),x=Math.cos(f),I=Math.sin(f),k=r.length/3;e.forEach((p,E)=>{const R=_*p*p,P=N*(p-.16*_*p*p),U=T*(1-p**1.7)*(.75+.6*p);for(const H of E===e.length-1?[0]:[-1,1])r.push(l+x*R-I*U*H,P,D+I*R+x*U*H),s.push(x*_,p,I*_)});for(let p=0;p<e.length-2;p++){const E=k+p*2;c.push(E,E+1,E+2,E+2,E+1,E+3)}const C=k+(e.length-2)*2;c.push(C,C+1,C+2)}const t=new It;return t.setAttribute("position",new qe(r,3)),t.setAttribute("normal",new qe(s.map((a,n)=>n%3===1?1:0),3)),t.setAttribute("blade",new qe(s,3)),t.setIndex(c),t}const mr=`
attribute vec3 blade;attribute vec4 root;attribute vec2 kind;
uniform sampler2D shade,pressed;varying vec3 vTurf;`,pr=`
float turn=root.w*6.28318,tc=cos(turn),ts=sin(turn),v=blade.y;
vec3 lean=vec3(tc*blade.x-ts*blade.z,0.,ts*blade.x+tc*blade.z);
vec3 transformed=vec3(tc*position.x-ts*position.z,position.y*root.z,ts*position.x+tc*position.z);
transformed.xz*=.72+.7*fract(root.w*7.3);

float gust=smoothstep(.42,.74,texture2D(shade,root.xy*.0173-vec2(.031,.013)*ambientTime).r);
float tremble=sin(ambientTime*(2.3+1.4*root.w)+root.w*40.+root.x*.9);
vec2 bend=vec2(.92,.4)*(.05+.5*gust+(.035+.07*gust)*tremble)*windMul*2.4;

vec4 foot=texture2D(pressed,root.xy*${(1/Po).toFixed(8)});
vec2 away=foot.xy*2.-1.;float weight=foot.z;
bend=mix(bend,away*1.45,weight);
transformed.xz+=bend*v*v*root.z*.9;
transformed.y*=1.-min(dot(bend,bend)*.3,.45)*v-weight*.38*v;
transformed.xz+=root.xy;
objectNormal=normalize(vec3(lean.x*1.5+bend.x*.35,1.,lean.z*1.5+bend.y*.35));
vTurf=vec3(v,kind.x,kind.y*(.9+.25*gust*v));`,vr=`
float hue=texture2D(shade,wPos.xz*.017-vec2(.13,.47)).r,drift=texture2D(shade,wPos.xz*.023+vec2(.61,.29)).r;
vec3 young=mix(vec3(.048,.135,.03),vec3(.115,.18,.04),smoothstep(.3,.7,hue)),old=vec3(.2,.15,.06);
vec3 stem=mix(young,old,vTurf.y)*gndGrass;
stem=mix(stem,vec3(dot(stem,vec3(.27,.64,.09))),floraDesat*.7)*mix(vec3(1.),floraTint,.6);


diffuseColor.rgb=stem*vTurf.z*mix(.16,1.5,pow(clamp(vTurf.x,0.,1.),1.25))*(.75+.5*drift);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.32,.42),frost*smoothstep(.35,1.,vTurf.x+.4*(drift-.5))*.75);
diffuseColor.rgb*=1.-soot*.5*(1.-vTurf.x);`;function ss(o,{obstacles:r=[],cover:s=1}={}){const{cx:c,cz:e,size:t,n:a}=o.groundMap,n=o.uni.splat.value.image.data,i=$e(90217),l=new Map,D=(J,ee)=>Math.floor(J/4)+4096*Math.floor(ee/4);for(const J of r)for(let ee=-1;ee<=1;ee++)for(let q=-1;q<=1;q++){const B=D(J.x+ee*4,J.z+q*4);l.has(B)||l.set(B,new Set),l.get(B).add(J)}const f=new Map,_=t/2,N=Math.floor(t/Ve.step);let T=0;for(let J=0;J<N;J++)for(let ee=0;ee<N;ee++){const q=i(),B=i(),O=i(),y=i(),b=i(),A=(ee+q)/N,d=(J+B)/N,u=4*(Math.min(a-1,Math.floor(A*a))+a*Math.min(a-1,Math.floor(d*a))),v=n[u]/255,h=n[u+3]/255,w=v+.62*h;if(w*s<.16+.5*O)continue;const g=c-_+A*t,m=e-_+d*t;let S=!0;for(const G of l.get(D(g,m))??[])(G.x-g)**2+(G.z-m)**2<Math.max(0,G.r-.04)**2&&(S=!1);if(!S)continue;const[V,z]=Ve.tall,F=(V+(z-V)*w**2*(.45+.55*y))*(y>.96?1.25:1),j=Math.floor(g/Ve.tile)+4096*Math.floor(m/Ve.tile);f.has(j)||f.set(j,[]),f.get(j).push(g,m,F,b,Math.min(1,h*.85+(O>.9?.5:0)),.78+.44*y),T++}const x=[...f.values()].map(J=>{const ee=Float32Array.from(J),q=new jt;for(let B=0;B<ee.length;B+=6)q.expandByPoint(new se(ee[B],0,ee[B+1]));return q.expandByVector(new se(.6,.6,.6)),{data:ee,box:q,visible:!1}}),I=ur(i),k=new Jo(new Float32Array(Math.max(1,T)*6),6);k.setUsage(lo),I.setAttribute("root",new Tt(k,4,0)),I.setAttribute("kind",new Tt(k,2,4)),I.instanceCount=0;const C=new Uint8Array(we*we*4).fill(128),p=new Float32Array(we*we*3),E=new Float32Array(we*we*3),R=new Uint8Array(we);for(let J=0;J<C.length;J+=4)C[J+2]=0;const P=new Ko(C,we,we);P.wrapS=P.wrapT=kt,P.minFilter=P.magFilter=uo,P.needsUpdate=!0;let U=!1;function H(J,ee,q=.62,B=1,O=0,y=0){const b=Math.ceil(q/Ze),A=Math.floor(J/Ze),d=Math.floor(ee/Ze);for(let u=d-b;u<=d+b;u++)for(let v=A-b;v<=A+b;v++){const h=(v+.5)*Ze-J,w=(u+.5)*Ze-ee,g=Math.hypot(h,w);if(g>=q)continue;const m=Math.min(1,B*(1-(g/q)**2)*1.25),S=3*((v%we+we)%we+we*((u%we+we)%we));if(m<E[S+2])continue;const V=O||y,z=Math.max(g,.08);E[S]=V?O:h/z,E[S+1]=V?y:w/z,E[S+2]=m,U=!0}}function M(J){const ee=Math.exp(-J/Ve.rise),q=1-Math.exp(-J/Ve.fall);U=!1,R.fill(0);for(let B=0,O=0;B<p.length;B+=3,O+=4)if(E[B+2]!==0){R[O/4/we|0]=1,p[B+2]===0&&(p[B]=E[B],p[B+1]=E[B+1]);for(let y=0;y<3;y++)p[B+y]+=(E[B+y]-p[B+y])*q;E[B+2]*=ee,E[B+2]<.02&&(E[B+2]=p[B+2]=0),C[O]=Math.round(127.5+127.5*p[B]),C[O+1]=Math.round(127.5+127.5*p[B+1]),C[O+2]=Math.round(255*p[B+2]),U=!0}for(const[B,O]of Ca(R))ka(o.renderer,P,B,O)}const W=new et({roughness:.78,side:He});o.uni.pressed.value=P,o.patch(W,!1,!1,!1,"turf");const Y=new je(I,W);Y.name="Turf",Y.receiveShadow=!0,Y.frustumCulled=!1,o.scene.add(Y);const K=new io,ue=new Xe;function fe(J,ee,q){if(U&&M(ee),!Y.visible)return;K.setFromProjectionMatrix(ue.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse)),K.planes[4].constant-=Math.max(0,J.far-q);let B=!1;for(const y of x){const b=K.intersectsBox(y.box);b!==y.visible&&(B=!0),y.visible=b}if(!B)return;let O=0;for(const y of x)y.visible&&(k.array.set(y.data,O),O+=y.data.length);I.instanceCount=O/6,k.clearUpdateRanges(),k.addUpdateRange(0,O),k.needsUpdate=!0}return{mesh:Y,total:T,press:H,update:fe,dispose(){Y.removeFromParent(),I.dispose(),W.dispose(),P.dispose()}}}const Ao=`
uniform vec4 shadeAt[2], shadeColor[2];
vec3 combatShades(vec3 rgb, float alpha, vec2 at) {
for (int i = 0; i < 2; i++) {
if (shadeColor[i].a <= 0.) continue;
vec4 circle = shadeAt[i];
float t = clamp((distance(at, circle.xy) - circle.z) / (circle.w - circle.z), 0., 1.);
rgb = mix(rgb, shadeColor[i].rgb * alpha, shadeColor[i].a * t);
}
return rgb;
}`,Jt=.4,Fo=`
uniform vec4 heatLens;
vec2 bendLens(vec2 uv){
if(heatLens.w<=0.)return uv;
vec2 wide=vec2(texel.y/texel.x,1.),q=(uv-heatLens.xy)*wide;
float s=length(q)/heatLens.z;

float front=exp(-pow((s-.92)*4.6,2.)),inside=1.-smoothstep(.1,1.,s);
float heat=sin(q.y*150.-heatLens.w*34.+3.*sin(q.x*46.))*inside;
return uv-(q/max(length(q),.0001)*front*.021+vec2(heat*.0032,0.))/wide*heatLens.w;
}`,ke={x:0,y:0,z:0,radius:0,amount:0};function ns(){ke.amount=0}function is(o,r,s,c,e,t=1){if(Da?.matches||c<0||c>=Jt)return;const a=c/Jt,n=t*(1-a)**2;n<=ke.amount||(ke.x=o,ke.y=r,ke.z=s,ke.radius=e*(.25+.95*Math.sqrt(a)),ke.amount=n)}const lt=o=>o.toFixed(2);function Kt(o,{full:r,mist:s,feedback:c,uniforms:e,edgeMistGLSL:t},a){const n=()=>r.depthTexture??=new _t(Math.max(1,r.width),Math.max(1,r.height)),i={depthTex:{value:n()},clipNF:{value:new Se(.22,512)},ray:{value:new Se(1,1)},invViewProj:{value:new Xe},eye:{value:new se}},l=new Vt(1,1,{type:qt,depthBuffer:!1}),D=ya(i),f=Ma(i,a),_=za(),N=Sa(),T={...s,...i,src:{value:r.texture},aoTex:{value:D.texture},airTex:{value:f.texture},half2:{value:new Se},airTexel:{value:f.texel},heroZ:{value:16},aoCol:{value:new se(.1,.12,.2)},parts:{value:new se(1,1,1)}},x=ut(T,`
    ${ho}
uniform sampler2D src,aoTex,airTex,mistTex;
uniform vec2 half2,airTexel,mistTexel;uniform vec4 mistCol;uniform vec3 aoCol,parts;uniform float heroZ;
${t}
    ${go}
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
float dz=z-heroZ,near=smoothstep(${lt(ot.near[0])},${lt(ot.near[1])},-dz);
gl_FragColor=vec4(c,(near>0.?-near:smoothstep(${lt(ot.far[0])},${lt(ot.far[1])},dz))*parts.z);
    }`),I={...e,...c,src:{value:l.texture},glow:{value:_.texture},softTex:{value:N.texture},ambientTime:a.ambientTime,toneLow:{value:new se(1,1,1)},toneHigh:{value:new se(1,1,1)},vignetteCol:{value:new se(0,0,0)}},k=ut(I,`
uniform sampler2D src,glow,softTex;uniform vec2 texel;uniform float pxScale;
uniform float grey,bloomGain,vignette,saturation,contrast,ambientTime;uniform vec3 toneLow,toneHigh,vignetteCol;
${Ta}${To}${Ao}${Fo}
void main(){
vec2 uv=bendLens(coord);
vec4 s=texture2D(src,uv),soft=texture2D(softTex,uv);
vec3 c=sharpenScene(src,uv,texel*pxScale,s.rgb);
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
float n=ign(floor(gl_FragCoord.xy/pxScale)+.5+vec2(5.588*seed,-3.217*seed))-.5;
gl_FragColor.rgb+=n*mix(.016,.005,smoothstep(0.,.6,dot(gl_FragColor.rgb,vec3(.333))));
}`),C=new se,p={texture:l.texture,get depthTexture(){return r.depthTexture},get width(){return l.width},get height(){return l.height}};function E(R,P){const U=yo(P);l.setSize(R,P),D.resize(R,P),f.resize(R,P),_.resize(R,P,U),N.resize(R,P,U),T.half2.value.set(1/Math.max(1,R>>1),1/Math.max(1,P>>1))}return{parts:T.parts.value,air:f.uniforms,targets:{lit:l},resize:E,passes:[D,f,_,N].flatMap(R=>R.passes).concat(x),last:k,sleep:()=>E(1,1),wake(){T.depthTex.value=i.depthTex.value=n()},setLook(R){const P=f.uniforms;P.airSky.value.fromArray(R.airSky),P.airMoon.value.fromArray(R.airMoon),P.airShape.value.set(R.density,R.height,P.airShape.value.z,R.lampGlow),T.aoCol.value.fromArray(R.occlusion),I.toneLow.value.fromArray(R.shadows),I.toneHigh.value.fromArray(R.lights),I.vignetteCol.value.fromArray(R.corners)},render(R,P,U,H,M=null){const W=Math.tan(R.fov*Math.PI/360)/R.zoom;i.clipNF.value.set(R.near,R.far),i.ray.value.set(W*R.aspect,W),i.invViewProj.value.multiplyMatrices(R.matrixWorld,R.projectionMatrixInverse),i.eye.value.setFromMatrixPosition(R.matrixWorld),T.heroZ.value=P?-C.copy(P).applyMatrix4(R.matrixWorldInverse).z:16;const{x:Y,y:K,z:ue}=T.parts.value;D.render(o),K>0&&f.render(o,P,U),o.setRenderTarget(l),x.render(o);const fe=M?.(p)??l;I.src.value=fe.texture,_.render(o,fe,H),ue>0&&N.render(o,fe),o.setRenderTarget(null),k.render(o),xo()},dispose(){l.dispose();for(const R of[D,f,_,N])R.dispose();Pt(x),Pt(k)}}}const Ae={gap:[3.5,8],reach:56,strength:.8,lift:1.6,grain:3.2,crown:6},wt=`
float edgeMist(vec2 uv){
if(mistCol.a<=0.)return 0.;
float m=texture2D(mistTex,uv).r*.2;
for(int i=0;i<8;i++){
float a=float(i)*.7854+.39;
m+=texture2D(mistTex,uv+vec2(cos(a),sin(a))*mistTexel*(i<4?1.6:3.)).r*.1;
}
return m;
}`;function hr(o,r,s,c,e,t,a=null){const n=Ft(wo),i=e===void 0?n.samples:e;let l=t===void 0?n.edgeMist:!!t;const D=(h=!1)=>new Vt(1,1,{type:qt,depthBuffer:h}),f=D(!0),_=D(),N=D(),T=D();f.samples=Math.max(0,Math.min(4,i|0));let x=null,I=null,k=null,C=null;const p={src:{value:f.texture},pixel:{value:new Se},cut:{value:0},glow:{value:T.texture},grey:{value:0},bloomGain:{value:.56},vignette:{value:.46},saturation:{value:1.045},contrast:{value:1}},E={depthTex:{value:null},clipNF:{value:new Se(.22,512)},mistCol:{value:new De},mistGap:{value:new Se(...Ae.gap)},mistReach:{value:Ae.reach},heroCut:{value:new De(-1e4,-1e4,0,1)},fullTexel:{value:new Se},invProj:{value:new Xe},camWorld:{value:new Xe},grain:{value:Ae.grain},mistTex:{value:null},mistTexel:{value:new Se}},R=()=>new Dt(new dt({uniforms:E,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;
${ho}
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
}`})),P=()=>x.setSize(Math.max(1,f.width/at.value>>2),Math.max(1,f.height/at.value>>2));function U(){f.depthTexture||(f.depthTexture=new _t(Math.max(1,f.width),Math.max(1,f.height))),E.depthTex.value=f.depthTexture,x||(x=D(),P()),E.mistTex.value=x.texture,E.mistTexel.value.set(1/x.width,1/x.height),I||(I=R())}function H(){E.mistCol.value.w=0,E.depthTex.value=null,E.mistTex.value=null,x&&(x.dispose(),x=null),f.depthTexture&&!k&&(f.depthTexture.dispose(),f.depthTexture=null)}l&&U();let M=null;function W(){!M||f.depthTexture||(f.dispose(),f.depthTexture=new _t(Math.max(1,f.width),Math.max(1,f.height)))}function Y(h){M=h,W(),!(M||l||k||!f.depthTexture)&&(f.dispose(),f.depthTexture.dispose(),f.depthTexture=null)}const K={shadeAt:{value:[new De,new De]},shadeColor:{value:[new De(0,0,0,0),new De(0,0,0,0)]},detailGain:{value:0},texel:{value:new Se},pxScale:at,heatLens:{value:new De(0,0,1,0)}},ue=(h,w="")=>new Dt(new dt({uniforms:p,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord; uniform sampler2D src,glow; uniform vec2 pixel;uniform float cut,grey,bloomGain,vignette,saturation,contrast;
${w}
void main(){vec2 uv=coord;vec2 d=pixel; ${h} }`})),fe=ue(`
vec3 c=(texture2D(src,uv+d).rgb+texture2D(src,uv-d).rgb+texture2D(src,uv+vec2(-d.x,d.y)).rgb+texture2D(src,uv+vec2(d.x,-d.y)).rgb)*.25;


c=cleanHDR(c);
float peak=max(max(c.r,c.g),c.b);
float knee=max(cut*.42,.0001);
float soft=clamp(peak-cut+knee,0.,2.*knee);
float energy=min(5.4,max(soft*soft/(4.*knee),peak-cut));
gl_FragColor=vec4(c*(energy/max(peak,1.e-5)),1.);
`,go),J=ue(`
uv=bendLens(uv);
vec3 c=sharpenScene(src,uv,texel*pxScale,texture2D(src,uv).rgb);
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
`,`uniform vec2 texel;uniform float pxScale;
${Fo}
 ${To}
 ${Ao}
uniform sampler2D mistTex;uniform vec2 mistTexel;uniform vec4 mistCol;
${wt}`);J.material.uniforms={...p,...K,...E},C=k=a?Kt(o,{full:f,mist:E,feedback:K,uniforms:p,edgeMistGLSL:wt},a):null;const ee=new se,q=new se,B=new se,O=new se,y=new se,b=new se;function A(h,w,g,m=0){p.src.value=h.texture,p.pixel.value.set(g/h.width,g/h.height),p.cut.value=m,o.setRenderTarget(w),(w?fe:J).render(o)}function d(h,w,g=k?a:null){const m=Math.max(0,Math.min(4,h|0)),S=!!w,V=f.samples!==m,z=l!==S;!V&&!z&&!(!!k!=!!g)||(k&&!g&&(k.sleep(),k=null),f.dispose(),f.samples=m,z&&(l=S,l?U():H()),W(),g&&!k&&(a=g,k=C??=Kt(o,{full:f,mist:E,feedback:K,uniforms:p,edgeMistGLSL:wt},a),k.wake(),k.resize(f.width,f.height)))}function u(h){d(h,l)}function v(h){d(f.samples,h)}return{feedback:K,mist:E,target:f,get edgeMistEnabled(){return l},get fogTarget(){return x},get cinema(){return k},setTier:d,prepare(h){const w=o.getRenderTarget(),g=(m,S)=>{o.setRenderTarget(S),o.compile(new je(m._mesh.geometry,m.material),h)};g(fe,_),g(J,null),I&&g(I,_),C?.passes.forEach(m=>g(m,_)),C&&g(C.last,null),o.setRenderTarget(w)},setSight:Y,setSamples:u,setEdgeMist:v,resize(h,w){at.value=yo(w),[f,_,N,T].forEach((g,m)=>g.setSize(h>>m,w>>m)),K.texel.value.set(1/h,1/w),E.fullTexel.value.set(1/h,1/w),x&&(P(),E.mistTexel.value.set(1/x.width,1/x.height)),k?.resize(h,w)},dispose(){C?.dispose(),C=k=null,[f,_,N,T].forEach(h=>h.dispose()),H(),I?.material.dispose(),I?.dispose(),I=null,fe.dispose(),J.dispose(),fe.material.dispose(),J.material.dispose()},render(h,w,g=null,m=null,S=0){const V=l&&Ae.strength>0;if(V){if(g){const F=Ae.lift;E.mistCol.value.set(g.r*F,g.g*F,g.b*F,Ae.strength)}if(E.clipNF.value.set(w.near,w.far),E.grain.value=Ae.grain,E.mistGap.value.set(...Ae.gap),E.invProj.value.copy(w.projectionMatrixInverse),E.camWorld.value.copy(w.matrixWorld),E.mistReach.value=Ae.reach*f.height/720,m){const F=te=>[(te.x*.5+.5)*f.width,(te.y*.5+.5)*f.height];b.subVectors(w.position,m);const j=Math.min(Ae.crown,Math.max(0,b.length()-6));b.normalize().multiplyScalar(j).add(m);const[G,L]=F(B.copy(b).project(w));y.setFromMatrixColumn(w.matrixWorld,0);const[X,ae]=F(O.copy(b).addScaledVector(y,At.outer).project(w)),Z=Math.hypot(X-G,ae-L);E.heroCut.value.set(G,L,Z,Z*1.3)}}else E.mistCol.value.w=0;if(K.heatLens.value.w=0,ke.amount>0){ee.set(ke.x,ke.y,ke.z),q.setFromMatrixColumn(w.matrixWorld,1).multiplyScalar(ke.radius).add(ee).project(w),ee.project(w);const F=Math.hypot((q.x-ee.x)*w.aspect,q.y-ee.y)*.5;ee.z<1&&F>.001&&K.heatLens.value.set(ee.x*.5+.5,ee.y*.5+.5,F,ke.amount)}p.grey.value=s.grey,p.bloomGain.value=r.bloomGain,p.vignette.value=r.vignette,p.saturation.value=r.saturation,p.contrast.value=c.contrast,o.setRenderTarget(f),o.render(h,w);const z=k?f:M?.render(f,w,g)??f;if(V&&x&&I&&(o.setRenderTarget(x),I.render(o),k||M?.mist(x)),k){k.render(w,m,S,r.bloomCut,M&&(F=>M.render(F,w,g)));return}xo(),A(z,_,.5,r.bloomCut),A(_,N,1.25),A(N,T,1.6),A(z,null,11)}}}const Ro=o=>o<0?0:o>1?1:o,Lo=o=>o*o*(3-2*o),gr=.042,xr=o=>Lo(Ro(o/gr)),ls=o=>o.age-(o.late??0),br={power:.26,rise:.06,fall:.3};function cs(o=br){let r=0,s=NaN;return(c,e)=>{const t=e-s;return s=e,t>=0&&t<.25?r=Ro(r+(c?t/o.rise:-t/o.fall)):r=0,Lo(r)}}const Eo=24,Go=Array.from({length:Eo},()=>({x:0,y:0,z:0,r:0,g:0,b:0,power:0,range:0,score:0}));let mt=0,Io=1;const fs=(o=1)=>{Io=o};function ds(o,r,s,c,e,t,a,n=6,i=1/0){a*=Io*xr(i),!(mt>=Eo||!(a>.05)||!Number.isFinite(o+r+s+a))&&Object.assign(Go[mt++],{x:o,y:r,z:s,r:c,g:e,b:t,power:a,range:n})}function wr(o,r){const s=new po;s.name="Ability lights";const c=Array.from({length:r},()=>{const t=new vo(16777215,0,6,2);return s.add(t),t});o.add(s);const e=[];return{lights:c,apply(t){e.length=0;for(let a=0;a<mt;a++){const n=Go[a];n.score=n.power/(1+.02*t.distanceToSquared(yr.set(n.x,n.y,n.z))),e.push(n),bo(n.x,n.y,n.z,n.range*.62,n.r,n.g,n.b,n.power/30)}e.sort((a,n)=>n.score-a.score),c.forEach((a,n)=>{const i=e[n];if(!i){a.intensity=0;return}a.position.set(i.x,i.y,i.z),a.color.setRGB(i.r,i.g,i.b),a.intensity=i.power,a.distance=i.range}),mt=0},dispose(){s.removeFromParent();for(const t of c)t.dispose()}}}const yr=new se,Mr=`
uniform sampler2D stoneAlb,stoneDet,ironDet,shade;uniform float normStr,roughBias;uniform vec3 mossDark,mossLight;
vec3 triWeights(vec3 n){vec3 b=pow(abs(n),vec3(5.));return b/(b.x+b.y+b.z);}
vec3 triNormal(vec3 n,vec3 b,vec2 tx,vec2 ty,vec2 tz){
vec3 s=vec3(n.x<0.?-1.:1.,n.y<0.?-1.:1.,n.z<0.?-1.:1.);
vec3 nx=vec3(tx+n.zy,abs(n.x)*s.x),ny=vec3(ty+n.xz,abs(n.y)*s.y),nz=vec3(tz+n.xy,abs(n.z)*s.z);
return normalize(nx.zyx*b.x+ny.xzy*b.y+nz.xyz*b.z);
}
`,zr=`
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
`,Sr=`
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
`,Lt={grey:0,bright:0},Tr=19.8,yt=.91,Cr=.85,kr={moonIntensity:1.5,hemiIntensity:.36,envIntensity:.26,brazierIntensity:62,fogFar:43,veilStrength:.36,rampMix:1,rampShadowCool:1,worldFresnel:1,actorRim:1,canopyShade:1,windSway:.32,groundContrast:1,normalStrength:1,roughnessBias:0,bloomGain:.56,bloomCut:.8,vignette:.46,saturation:1.045,exposure:1.03,fov:40,pitch:38},pe={...kr},_r=.4;function Dr(o){{const{moonIntensity:r,hemiIntensity:s}=We().tune;pe.moonIntensity=+(r*(1+Lt.bright*.47)).toFixed(2),pe.hemiIntensity=+(s+Lt.bright*.46).toFixed(2)}}function Qt(o){Rt.id=o,Object.assign(pe,Mo[o].tune),Dr()}function Pr(){const o={};for(const[r,s]of Object.entries(We().u))o[r]={value:typeof s=="number"?s:new se(...s)};return o}function Ar(o,r){const s=Mo[r],c=Et(256),e=c.createLinearGradient(0,0,0,256);e.addColorStop(0,s.sky[0]),e.addColorStop(.4,s.sky[1]),e.addColorStop(.53,s.sky[2]),e.addColorStop(1,s.sky[3]),c.fillStyle=e,c.fillRect(0,0,256,256),c.fillStyle=s.disc,c.fillRect(112,30,42,35);const t=new Nt(c.canvas);t.colorSpace=Gt;const a=new ma(o),n=a.fromEquirectangular(t).texture;return a.dispose(),t.dispose(),n}function eo(o,r,s=null){return r>0?(o.castShadow=o.shadow.autoUpdate=!0,(o.shadow.mapSize.x!==r||o.shadow.mapSize.y!==r)&&(o.shadow.mapSize.set(r,r),o.shadow.map?.dispose(),o.shadow.map=null),s&&(s.shadowMap.needsUpdate=!0),32/r):(o.shadow.autoUpdate=o.shadow.needsUpdate=!1,o.shadow.matrix.set(0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,1),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null),32/2048)}function Fr(o,r){const s=new ua({canvas:o??document.querySelector("canvas"),powerPreference:"high-performance"});return s.shadowMap.enabled=!0,s.shadowMap.type=r?aa:ra,s.toneMapping=sa,s}function*Rr(o){return{maps:yield*Bo(o),foliage:yield*No()}}function us({canvas:o,groundMap:r,biomeId:s="vesper",pixelRatio:c,tier:e=wo,bodies:t=!0,renderer:a=null,painted:n=null}){s&&Qt(s);let i=Ft(e),l=Ht(e);const D=!!r.woodland,f=a??Fr(o,D),_={exposure:1,contrast:1};f.toneMappingExposure=pe.exposure,f.info.autoReset=!1;const N=new mo,T=new Qo(pe.fov,1,.22,512),x={};let I=null;const k=()=>{I!==Rt.id&&(I=Rt.id,N.environment=x[I]??=Ar(f,I),N.background.set(We().background))};N.environmentIntensity=pe.envIntensity,N.background=new pt;const C=N.fog=new ea(3622763,21,43),p=new ta(11521535,2),E=new oa(9545215,5719389,.53);k(),p.position.set(-10,16,-9),p.shadow.radius=1.7,Object.assign(p.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:50}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.024,p.shadow.bias=-2e-4;let R=eo(p,i.moonShadow,f);N.add(p,p.target,E);const{maps:P,foliage:U}=n??qo(Rr(r)),H=dr(f,l.ground),M={time:{value:0},ambientTime:{value:0},airRange:{value:new Se},hero:{value:new se},ramp:{value:1},cookie:{value:1},haze:{value:C.color},occlude:{value:1},rampCool:{value:1},fresMul:{value:1},actorRim:{value:1},veilMul:{value:.36},veilOrigin:{value:0},gndContrast:{value:1},normStr:{value:1},roughBias:{value:0},windMul:{value:.32},splat:{value:P.splat},splatXf:{value:new se(r.cx,r.cz,1/r.size)},rimTex:{value:P.rim},colorsTex:{value:H.colours},packedTex:{value:H.packed},shade:{value:P.shade},setts:{value:r.setts??0},relief:{value:+l.relief},leafGlow:{value:.95},stoneAlb:{value:P.stoneAlb},stoneDet:{value:P.stoneDet},ironDet:{value:P.ironDet},fireMap:{value:l.fireShadows?null:ha()},fireFx:{value:+l.fireShadows},fireAt:{value:Array.from({length:$t},()=>new De)},bodyAt:{value:Array.from({length:va},()=>new De)},bodyCount:{value:0},heroGlow:{value:new De},pressed:{value:null},...Pr()},W=()=>{for(const[$,re]of Object.entries(We().u)){const be=M[$];typeof re=="number"?be.value=re:be.value.fromArray(re)}},Y=new WeakMap,K=$=>xa(t)+$.replace("#include <shadowmap_pars_fragment>",ba).replace("#include <lights_fragment_begin>",wa("wPos",t));function ue($,re=!1,be=!1,ze=!1,me=""){const Ye=me==="leaf"||me==="bark",tt=me==="timber"||me==="canvas",Ne=tt||me==="stone"||me==="metal";be&&Y.set($,Ea(M.ambientTime,M.windMul,me==="canvas")),$.customProgramCacheKey=()=>[re,be,ze,me].join(":"),$.onBeforeCompile=ie=>{Object.assign(ie.uniforms,M);const Bt=`varying vec3 wPos; uniform float time,ambientTime,occlude,windMul; uniform vec3 hero;
`+(Ye?`varying float vTag;
`:"")+(Ne?`varying vec3 wNrm; varying vec3 vAux;
`:"");ie.vertexShader=Bt+(Ye?`attribute float tag;
`:"")+(Ne?`attribute vec3 aux;
`:"")+ie.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    ${Ye?"vTag=tag;":""}
wPos=(vec4(mvPosition.xyz,0.) * viewMatrix).xyz+cameraPosition;
${Ne?"wNrm=normalize(mat3(modelMatrix)*objectNormal);vAux=aux;":""}
   `),be&&(ie.vertexShader=ko(ie.vertexShader,me==="canvas")),me==="turf"&&(ie.vertexShader=mr+ie.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal;"+pr).replace("#include <begin_vertex>","")),ie.fragmentShader=K(ie.fragmentShader),ie.fragmentShader=Bt+`uniform float ramp,rampCool,fresMul,actorRim,veilMul,veilOrigin;uniform vec3 haze,rampCoolCol,rampWarmCol,fresCol,actorRimCol;
`+ie.fragmentShader,re&&(ie.fragmentShader=ie.fragmentShader.replace("#include <clipping_planes_fragment>",`
#include <clipping_planes_fragment>
vec3 ray=normalize(cameraPosition-hero);
float along=dot(ray,wPos-hero);
float side=length(cross(ray,wPos-hero));
float keep=smoothstep(${At.inner.toFixed(2)},${At.outer.toFixed(2)},side);


float torn=sin(wPos.x*3.1+1.7*sin(wPos.z*2.3+wPos.y*1.9))*sin(wPos.y*3.4+wPos.z*2.7+1.3*sin(wPos.x*2.1));
float dither=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));


float blocked=smoothstep(.05,1.2,along)*smoothstep(-.1,.55,wPos.y-hero.y);
if(occlude>.5 && .5+.32*torn+.1*(dither-.5)>mix(1.,keep,blocked))discard;`)),ze&&(ie.fragmentShader=cr(ie.fragmentShader)),me==="leaf"&&(ie.fragmentShader=`uniform float leafGlow,floraDesat,frost,soot;uniform vec3 floraTint,leafGlowCol;uniform sampler2D shade;
`+ie.fragmentShader.replace("#include <color_fragment>",`
#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.27,.64,.09))),floraDesat)*floraTint;
${D?`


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
#define RE_Direct(l,p,n,v,c,m,r) RE_Direct_Physical(l,p,n,v,c,m,r);leafLight+=leafTransmit(l,n,v)`)),me==="turf"&&(ie.fragmentShader=`varying vec3 vTurf;uniform sampler2D shade;uniform vec3 gndGrass,floraTint;uniform float floraDesat,frost,soot;
`+ie.fragmentShader.replace("#include <color_fragment>",vr).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;nonPerturbedNormal=normal;`)),me==="bark"&&(ie.fragmentShader=`uniform float soot,frost,normStr,roughBias;uniform vec3 mossDark,mossLight;uniform sampler2D shade;
`+ie.fragmentShader.replace("#include <map_fragment>",`
vec4 bk=texture2D(map,vMapUv);
float peel=clamp(bk.a*2.,0.,1.),lent=clamp(bk.a*2.-1.,0.,1.);
vec3 birch=mix(mix(vec3(1.),vec3(.66,.44,.3),peel),vec3(.08,.07,.07),lent);
diffuseColor.rgb*=mix(bk.rgb,birch,vTag);
${D?`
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
normal=normalize(tbn*mapN);`)),me==="powder"&&(ie.fragmentShader=Va(ie.fragmentShader)),me==="ice"&&(ie.fragmentShader=qa(ie.fragmentShader)),tt?ie.fragmentShader=Ya(ie.fragmentShader,me==="canvas"):Ne&&(ie.fragmentShader=Mr+ie.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(me==="stone"?zr:Sr)).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(propRough+roughBias,.06,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=propMetal;").replace("#include <normal_fragment_maps>","normal=normalize(mat3(viewMatrix)*wn);")),ie.fragmentShader=ie.fragmentShader.replace("#include <opaque_fragment>",`
float facing=clamp(dot(normal,normalize(vViewPosition)),-1.,1.);
float fres=pow(max(1.-${me==="leaf"?"abs(facing)":"max(0.,facing)"},0.),3.);
float key=dot(totalDiffuse,vec3(.27,.64,.09))/(.022+dot(diffuseColor.rgb,vec3(.27,.64,.09)));
float band=smoothstep(.18,.52,key);
vec3 coolTint=mix(vec3(1.),rampCoolCol,rampCool);
vec3 paint=outgoingLight*mix(coolTint,rampWarmCol,band);
paint=mix(paint,paint/(1.+paint*.32),smoothstep(.5,1.,key)*.6);
outgoingLight=mix(outgoingLight,paint,ramp)+fresCol*fres*(.43+band*.57)*fresMul;
${me==="leaf"?"outgoingLight+=leafLight*diffuseColor.rgb*leafGlowCol*vTag*leafGlow;":ze||me==="powder"?ja:""}
float veil=(1.-smoothstep(.0,4.,wPos.y))*smoothstep(17.,36.,vViewPosition.z);
${D?`

float low=1.-smoothstep(.32,6.5,wPos.y);
veil=(.2+.8*low)*smoothstep(2.,18.8,vViewPosition.z-veilOrigin);`:""}
outgoingLight=mix(outgoingLight,haze,veil*veilMul);
#include <opaque_fragment>`)}}const fe=new et;ue(fe,!1,!1,!0);const J=1280,ee=new vt(2*J,2*J,3,3),q=ee.attributes.position;for(let $=0;$<q.count;$++)Math.abs(q.getX($))<J&&q.setX($,120*Math.sign(q.getX($))),Math.abs(q.getY($))<J&&q.setY($,120*Math.sign(q.getY($)));const B=new je(ee,fe);B.rotation.x=-Math.PI/2,B.receiveShadow=!0,N.add(B),B.name="Terrain",B.renderOrder=_r;const O=new se(10,-16,9).normalize(),y=new se().crossVectors(O,new se(0,1,0)).normalize(),b=new se().crossVectors(y,O),A=Math.hypot(10,16,9),d=new se;function u($){const re=Math.round($.dot(y)/R)*R,be=Math.round($.dot(b)/R)*R,ze=$.dot(O);d.copy(y).multiplyScalar(re).addScaledVector(b,be).addScaledVector(O,ze),p.target.position.copy(d),p.position.copy(d).addScaledVector(O,-A),p.target.updateMatrixWorld(),p.updateMatrixWorld()}const{register:v,select:h}=Ra(),w=l.fireShadows?ga(f,M,$t):null,g=wr(N,l.abilityLights);function m($){$.castShadow&&!Array.isArray($.material)&&($.customDepthMaterial=Y.get($.material));const re=v($);$.castShadow&&!$.material.alphaTest&&w?.add($.geometry,re)}const S={...M,patch:ue,foliage:U,ground:B,shadowFollow:u,register:m,actorShadow:La(M.hero),woodland:D},V={moonLight:p,shade:M.shade,ambientTime:M.ambientTime},z=hr(f,pe,Lt,_,i.samples,i.edgeMist,l.finish?V:null);function F($){const re=Ft($);return re.name===i.name&&re.samples===i.samples&&re.moonShadow===i.moonShadow&&re.edgeMist===i.edgeMist||(i=re,l=Ht($),R=eo(p,i.moonShadow,f),M.fireFx.value=w&&l.fireShadows?1:0,M.relief.value=+l.relief,L&&(L.mesh.visible=l.grass),z.setTier(i.samples,i.edgeMist,l.finish?V:null)),i}const j=Ia(M.ambientTime),G=_a(f.getContext());let L=null,X=0;const ae=D&&l.finish?Oa(N,M):null;function Z($){j.advance($),M.time.value=$,M.ramp.value=pe.rampMix,M.cookie.value=pe.canopyShade,M.rampCool.value=pe.rampShadowCool,M.fresMul.value=pe.worldFresnel,M.actorRim.value=pe.actorRim,M.veilMul.value=pe.veilStrength,M.gndContrast.value=pe.groundContrast,M.normStr.value=pe.normalStrength,M.roughBias.value=pe.roughnessBias,M.windMul.value=pe.windSway;const re=We();W(),k(),p.color.set(re.moon),p.intensity=pe.moonIntensity,E.color.set(re.hemiSky),E.groundColor.set(re.hemiGround),E.intensity=pe.hemiIntensity,N.environmentIntensity=pe.envIntensity,C.color.set(re.fog),C.far=pe.fogFar,C.near=Math.max(4,pe.fogFar-22),M.airRange.value.set(C.near,C.far),M.heroGlow.value.set(M.hero.value.x,M.hero.value.y,M.hero.value.z,re.cinema.heroGlow),g.apply(M.hero.value),M.fireFx.value&&w.update(),f.toneMappingExposure=pe.exposure*_.exposure,h(T,p,C.far),ae?.update(oe,M.hero.value.y-yt,re.cinema.leaves),L?.update(T,Math.max(0,Math.min(.1,$-X)),C.far),X=$,f.info.reset(),z.cinema?.setLook(re.cinema),z.render(N,T,C.color,M.hero.value,M.hero.value.y-yt),G.frame()}function te($=o?.clientWidth||innerWidth,re=o?.clientHeight||innerHeight,be=c??Math.min(globalThis.devicePixelRatio||1,1.5)){const ze=Math.max(1,Math.round($*be)),me=Math.max(1,Math.round(re*be));f.setSize(ze,me,!1),z.resize(ze,me),T.aspect=ze/me,T.updateProjectionMatrix()}te();const oe=new se,Q=new se,ce=new se;let ve=!1;function ye({targetX:$=0,targetY:re=0,targetZ:be=0,pitchDeg:ze=pe.pitch,yawDeg:me=0,fovDeg:Ye=pe.fov,dist:tt=Tr,shakeX:Ne=0,shakeY:ie=0}={}){oe.set($,re,be),ve=!0,T.fov=Ye,T.position.setFromSphericalCoords(tt,Math.PI/2-St.degToRad(ze),St.degToRad(me)).add(oe),T.lookAt(oe),(Ne||ie)&&(T.updateMatrix(),Q.setFromMatrixColumn(T.matrix,0),ce.setFromMatrixColumn(T.matrix,1),T.position.addScaledVector(Q,Ne).addScaledVector(ce,ie)),T.updateProjectionMatrix(),T.updateMatrixWorld()}function xe($){M.hero.value.set($.x,($.y??0)+yt,$.z)}function ge($=0,re=0,be=null,ze=null){be&&xe(be),M.veilOrigin.value=-Q.copy(M.hero.value).applyMatrix4(T.matrixWorldInverse).z,u(ve?oe:M.hero.value),ze?.($,re),Z(re)}function Pe({exposure:$,contrast:re}={}){Number.isFinite($)&&(_.exposure=$),Number.isFinite(re)&&(_.contrast=1+(re-Cr)*.6)}const _e=()=>({calls:f.info.render.calls,triangles:f.info.render.triangles});function Re(){N.traverse($=>{$.geometry?.dispose();for(const re of[$.material,$.customDepthMaterial].flat())re?.dispose()});for(const $ of[...Object.values(P),U.atlas,...Object.values(U.bark),...Object.values(x)])$?.dispose?.();w?.dispose(),M.fireMap.value?.dispose(),g.dispose(),H.dispose(),L?.dispose(),ae?.dispose(),z.dispose(),f.dispose()}return{renderer:f,camera:T,scene:N,shared:S,feedback:z.feedback,hdrTarget:z.target,get cinema(){return z.cinema},edgeMist:Ae,uni:M,ambient:j,moon:p,hemi:E,fog:C,ground:B,patch:ue,draw:Z,shadowFollow:u,register:m,focus:oe,groundMap:r,prepareLevels:()=>z.prepare(T),fireShade:w,flashes:g,get turf(){return L},setTurf($){L=$,L&&(L.mesh.visible=l.grass)},setBiome:Qt,setTier:F,setSight:z.setSight,getTier:()=>i,applyTone:Pe,resize:te,updateCamera:ye,setHero:xe,renderFrame:ge,getStats:_e,dispose:Re}}const to=34,Lr=10.5;function ms(o,r,s=6,c=null,e=null){const t=r.filter(x=>x.power),a=new po;a.name="Fire lights",c?(c.scene.add(a),c.scene.children.unshift(c.scene.children.pop())):o.add(a);const n=Array.from({length:s},()=>{const x=new vo(16741929,0,Lr,2);return a.add(x),{light:x,fire:-1,weight:0}}),i=t.map((x,I)=>I),l=new Float32Array(t.length),D=(x,I)=>24+2.1*Math.sin(x*12+I*7)+1.67*Math.cos(x*22+I*3)+.87*Math.cos(x*37+I),f=new pt;function _(x,I,k,C=!1){t.forEach((M,W)=>l[W]=(M.x-k.x)**2+(M.z-k.z)**2+((M.y-k.y)*1.5)**2),i.sort((M,W)=>l[M]-l[W]);const p=new Set(i.slice(0,s)),E=C?1:Math.min(1,I*3.2);for(const M of n){const W=M.fire>=0&&p.has(M.fire);M.weight=C?Number(W):Math.max(0,Math.min(1,M.weight+(W?E:-E)))}const R=new Set(n.map(M=>M.fire));for(const M of i.slice(0,s)){if(R.has(M))continue;const W=n.find(Y=>Y.weight===0&&!p.has(Y.fire));if(!W)break;W.fire=M,R.add(M),C&&(W.weight=1)}const P=pe.brazierIntensity/24,U=e??We().brazier;let H=0;for(const{light:M,fire:W,weight:Y}of n){if(W<0){M.intensity=0,c?.fireShade?.seat(H++,null);continue}const K=t[W],ue=W;K.lamp?M.position.set(...K.lamp):M.position.set(K.x,K.y+(K.hearth?.24:.4),K.z),c?.fireShade?.seat(H++,M.position,K.lamp?.2:K.hearth?.8:K.clear??.16+.42*K.size),M.color.set(U),M.intensity=Y*K.power*P*(K.hearth&&!K.lamp?.68:1)*D(x,ue)}f.set(U);for(const M of i){const W=Math.sqrt(l[M]);if(W>to)break;const Y=t[M],K=Math.sqrt(Y.power);bo(Y.x,Y.y+(Y.hearth?.5:.42),Y.z,5.4*K,f.r,f.g,f.b,K*D(x,M)/24*Math.min(1,(to-W)/6))}}function N(){return n.filter(x=>x.fire>=0&&x.light.intensity>0).map(({light:x})=>({x:x.position.x,y:x.position.y,z:x.position.z,color:x.color.clone(),intensity:x.intensity}))}function T(){a.removeFromParent();for(const{light:x}of n)x.dispose()}return{update:_,count:t.length,lights:n.map(x=>x.light),active:N,dispose:T}}const de=(o,r)=>new Se(o,r);function ft(o,r,s,c){const e=Math.sin(Math.round(o*997)*.1271+Math.round(r*991)*.3117+Math.round(s*983)*.0747+c*19.31)*43758.5453;return e-Math.floor(e)}function Ue(o,r,s){const c=o.attributes.position;for(let e=0;e<c.count;e++){const t=c.getX(e),a=c.getY(e),n=c.getZ(e);c.setXYZ(e,t+(ft(t,a,n,s)-.5)*r,a+(ft(a,n,t,s)-.5)*r*.6,n+(ft(n,t,a,s)-.5)*r)}return o}function oo(o,r,s,c){const e=o.attributes.position;for(let t=0;t<e.count;t++){const a=e.getX(t),n=e.getY(t),i=e.getZ(t);if(n<r*.5-.075)continue;const l=.5+.32*Math.sin(a*7.3+c*3.1)+.18*Math.sin(a*17.9-c)+.22*(ft(a,0,i,c)-.5);e.setY(t,n-s*Math.max(0,Math.min(1,l))*(.75+.25*(n-(r*.5-.075))/.075))}return o.computeVertexNormals(),o}function Er(o,r,s,c,e=20){const t=[];for(let a=0;a<=e;a++){const n=Math.PI*a/e,i=Math.cos(n),l=Math.sin(n),D=s.map(([_,N,T])=>{const x=_*i+N*l;return x+Math.sqrt(Math.max(0,T*T-(_*_+N*N-x*x)))}),f=c?Math.max(...D):Math.min(...D);t.push(de(Math.max(-o/2,Math.min(o/2,i*f)),r+l*f))}return t}function Mt(o,r,s,c=0){const e=o===0?.866*r:o===1?.48*r:.5*r,t=s-e,a=o===0?[[-r/2,0,r],[r/2,0,r]]:o===1?[[-r*.25,0,r*.25],[r*.25,0,r*.25],[0,r*.22,r*.26]]:[[0,0,r/2]];return[de(-r/2,c),de(r/2,c),...Er(r,t,a,o===1).map(i=>i.setY(i.y+c))]}function ps(o,r,s,c=9381){const e=$e(c),t=Math.PI,a=[],n=11909825,i=9147291,l=7765384,D=3420732,f=15050845,_=12159566,N=16768430,T=[],x=[],I=[],k=new la,C=d=>(e()-.5)*2*d;function p(d,u,v,h,w,g=T,m={}){d.index&&(d=d.toNonIndexed());const S=d.attributes.normal,V=m.wear??0,z=[];for(let L=0;L<S.count;L++){const X=Math.abs(S.getX(L)),ae=Math.abs(S.getY(L)),Z=Math.abs(S.getZ(L)),te=V==="box"?Math.min(1,(1-Math.max(X,ae,Z))*3.4):V==="extrude"?Z>.12&&Z<.97?1:0:V;z.push(te,m.tag??(g!==x?0:u===f||u===_?1:u===N?2:0),k.position.y)}d.setAttribute("aux",new qe(z,3)),d.rotateX(m.rx??0),d.rotateZ(m.rz??0),d.rotateY(m.ry??0),d.translate(v,h,w),k.updateMatrix(),d.applyMatrix4(k.matrix);const F=d.attributes.position,j=new pt(u).multiplyScalar(.76+e()*.39),G=[];for(let L=0;L<F.count;L++){const X=g===I?.48+.52*Math.min(1,Math.max(0,F.getY(L))*1.5):1;G.push(j.r*X,j.g*X,j.b*X)}d.setAttribute("color",new qe(G,3)),g.push(d)}function E(d,u,v,h,w,g,m=n,S=0,V=0){const z=new ct(h,w,g,1,Math.min(.047,h*.1,w*.15));p(V?Ue(z,V,e()*99):z,m,d,u,v,T,{ry:S,wear:"box"})}function R(d,u,v,h,w,g,m=D,S=8,V=x){p(new Ge(h,w,g,S),m,d,u,v,V)}function P(d,u,v,h,w,g,m=D,S=0){p(new Be(h,w,g),m,d,u,v,x,{rz:S})}function U(d,u,v,h,w,g=f,m={},S=14){p(new Ie(h,w,4,S),g,d,u,v,x,{rx:t/2,...m})}function H(d,u,v=0,h=0,w=1){k.position.set(d,h,u),k.rotation.y=v,k.scale.setScalar(w)}function M(d,u,v=0){k.updateMatrix();const h=new se(d,0,v).applyMatrix4(k.matrix);r.push({x:h.x,z:h.z,r:u*k.scale.x,y:k.position.y})}function W(d,u,v){if(e()<.55){const h=Ue(new Je(v,0).toNonIndexed().scale(1,.55+e()*.3,.7+e()*.5),v*.45,e()*99);h.computeVertexNormals(),p(h,e()<.5?i:n,d,v*.3,u,T,{ry:e()*t,wear:.28})}else{const h=v*(1.6+e()),w=v*(.8+e()*.4);p(Ue(new ct(h,w,v*(1.1+e()*.5),1,.03),v*.25,e()*99),i,d,w*.42,u,T,{ry:e()*t,rz:C(.25),rx:C(.2),wear:"box"})}}function Y(d,u){const v=Math.round(d/.23);for(let h=0;h<v;h++){const w=-d/2+.115+h*.23,g=h%5===0,m=.81+e()*.06+.11*Math.cos(w*3)+(g?.1:0);if(g){p(new Be(.05,m,.05),D,w,u+m/2,0,x),R(w,u+m+.035,0,.045,.045,.05,f,8),p(new fa(.05,8,5),f,w,u+m+.1,0,x),R(w,u+m+.21,0,0,.025,.12,D,4);continue}R(w,u+m/2,0,.016,.02,m,D,6),R(w,u+m-.02,0,.034,.034,.04,f,8),p(new Ge(0,.052,.17,4).scale(1,1,.42),D,w,u+m+.08,0,x,{wear:.5});for(const S of[-1,1])p(new Ge(0,.015,.09,4),D,w+S*.04,u+m+.02,0,x,{rz:S*.75,wear:.5})}for(const h of[.19,.56])P(0,u+h,0,d,.05,.044);for(let h=0;h<v-1;h+=2)U(-d/2+.23+h*.23,u+.375,0,.09,.009,D,{rx:0},12)}function K(d,u,v,h,w=0,g=n){const m=new xt([de(-.44,0),de(.44,0),de(.44,.055),de(.37,.085),de(0,.15),de(-.37,.085),de(-.44,.055)]),S=new bt(m,{depth:v,bevelSegments:1,bevelSize:.012,bevelThickness:.014}).translate(0,0,-v/2);p(Ue(S,.008,e()*99),g,d,u,w,T,{ry:-t/2+C(.03),rz:h,wear:"extrude"})}const ue=.33,fe=.22;function J(d,u,v,h,w,g=!1,m=0){H(d,u,v,m);const S=[];for(let V=0;V<h;V++){const z=V-h/2+.5;M(z,.44),S.push(g?w:Math.max(1,w-Math.floor(e()*2+(V===0?1:0)))),E(z+C(.01),.065,C(.015),1,.13,.98,l,C(.012),.01),E(z,.175,0,.995,.09,.84,i,0,.006)}for(let V=0;V<w;V++){let z=-h/2+(V%2?.32+e()*.2:0);const F=h/2,j=fe+ue*(V+.5);for(;z<F-.05;){const G=Math.min(F-z,.55+e()*.65),L=z+G/2,X=Math.max(0,Math.min(h-1,Math.floor(L+h/2))),ae=S[X];if(z+=G,V>=ae)continue;const Z=V===ae-1&&!g,te=ue-.012+C(.012),oe=Z&&e()<.55;if(Z&&!oe&&e()<.18)continue;const Q=Ue(new ct(G-.014,te,.7+C(.03),oe?2:1,.045),.016,e()*99);oe&&oo(Q,te,.08+e()*.16,e()*9),p(Q,e()<.35?i:n,L,j,C(.018),T,{ry:C(.025),rz:C(.012),wear:"box"})}}for(let V=0;V<h;V++){const z=V-h/2+.5,F=S[V],j=fe+ue*F;if(g?E(z,j+.065,0,1.01,.13,.86,i,0,.006):(V<h-1&&S[V+1]===F?e()<.8:e()<.55)&&K(z,j,.97,C(.03)),!g||e()<.3)for(let G=e()*2.6;G>1;G--){const L=e()<.5?-1:1;W(z+C(.45),L*(.5+e()*.45),.07+e()*.1)}if(!g&&F<w&&e()<.35){const G=e()<.5?-1:1;K(z+C(.3),-.02,.45+e()*.3,G*(.25+e()*.3),G*(.62+e()*.2))}}g&&Y(h,fe+w*ue+.13)}function ee(d,u,v,h=0,w=1,g=!0){H(d,u,v,h,w);for(const m of[-1,1]){const S=m*2.05;M(S,.68),E(S,.17,0,1.34,.34,1.37,i),E(S,.43,0,1.16,.2,1.18);for(let F=0;F<6;F++)E(S,.744+.424*F,0,.91,.417,.94,F%3===0?i:n);for(const F of[-.33,.33])R(S+F,1.79,.49,.126,.147,2.6,n,8,T);for(const[F,j]of[[.69,1.08],[2.92,1.11],[3.13,1.26],[3.45,.75]])E(S,F,0,j,.17,j);R(S,3.97,0,.03,.5,1.14,i,4,T),R(S,4.62,0,0,.11,.42,f,4);const V=(F,j)=>new Se(m*(1-F)*(1.57+.53*F+j),3.17+1.99*F+.62*F*F+j*F);for(const[F,j,G]of[[0,.12,.99],[.13,.51,.8],[.64,.1,1.02]])for(let L=0;L<9;L++){const X=(L+.012)/9,ae=(L+.994)/9,Z=new xt([V(X,F),V(ae,F),V(ae,F+j),V(X,F+j)]),te=new bt(Z,{depth:G,bevelSegments:1,bevelSize:.014,bevelThickness:.012});p(te,L%3===1?i:n,0,0,-G*.5,T,{wear:"extrude"})}const z=S+m*.84;P(z,2.99,.34,1.27,.048,.06,f);for(let F=0;F<14;F++){const j=(F-6.5)*.062,G=1.54-.75*Math.abs(j)-.32*e()**4;p(new Be(.064,G,.035),F===0||F===13?f:11932457,z+j,2.97-G*.5,.38+.04*Math.sin(F*1.2),I)}for(const F of[-1,1])P(z+F*.095,2.59,.46,.035,.38,.023,f,F*.56),P(z+F*.095,2.29,.46,.035,.38,.023,f,-F*.56);P(z,2.35,.46,.038,.92,.026,f)}if(p(new ca(.44).scale(.78,1.57,1.53),f,0,5.94,0,x),g)for(let m=-5;m<=5;m++){const S=3.2-Math.abs(m)*.21;R(m*.29,S*.5+.54,-2.25,.038,.046,S,D),R(m*.29,S+.66,-2.25,0,.11,.36,f,4)}if(g)for(const m of[1,2.06])P(0,m,-2.25,3.1,.1,.08);H(0,0)}function q(d,u,v,h=0){R(d,h+v*.5,u,.046,.056,v,N),a.push({x:d,z:u,y:h+v,size:.184})}function B(d,u,v,h,w=0,g=!0){H(d,u,e()*.82-.41,w),M(0,.34),E(0,.06,0,.84,.12,.52,l,C(.03),.012),E(0,.17,0,.7,.1,.41,i,C(.03),.008);const m={rx:C(.07),rz:C(.06)},S=.92+e()*.18,V=.22,z=(j,G,L=T,X="extrude")=>p(j,G,0,V,0,L,{...m,wear:X}),F=(j,G,L,X=[])=>{const ae=new xt(j);return X.forEach(Z=>ae.holes.push(new da(Z))),new bt(ae,{depth:G,bevelSegments:1,bevelSize:L,bevelThickness:L}).translate(0,L,-G/2)};if(v===3){z(F([de(-.24,0),de(.24,0),de(.2,.2),de(-.2,.2)],.26,.02),i);const j=.13*S,G=.29*S,L=.68*S,X=1.02*S;z(F([de(-j/2,.2),de(j/2,.2),de(j/2,L-j/2),de(G,L-j/2),de(G,L+j/2),de(j/2,L+j/2),de(j/2,X),de(-j/2,X),de(-j/2,L+j/2),de(-G,L+j/2),de(-G,L-j/2),de(-j/2,L-j/2)],.12,.016),n);for(const[ae,Z,te,oe]of[[0,X,0,1],[G,L,1,0],[-G,L,-1,0]])for(const Q of[-1,0,1]){const ce=.046*S,ve=ae+te*(Q?0:.035)+oe*Q*.05,ye=Z+oe*(Q?0:.035)-te*Q*.05;z(new Ge(ce,ce,.13,10).rotateX(t/2).translate(ve,ye+.016,0),n,T,.3)}z(new Ie(.17*S,.022,5,20).translate(0,L+.016,0),i,T,.3)}else{const j=(v===1?.64:v===0?.56:.6)*S,G=(v===0?1.1:.98)*S,L=.15;z(F(Mt(v,j,G),L,.022),n);const X=v===2?0:v,ae=F(Mt(v,j-.07,G-.07,.035),.024,.008,[Mt(X,j-.2,G-.2-(v===2?.1:0),.1).reverse()]);z(ae.translate(0,0,L/2+.032),n);const Z=h%2?_:D,te=G*.55;z(new Be(.05,.34*S,.03).translate(0,te,L/2+.03),Z,x,0),z(new Be(.2*S,.05,.03).translate(0,te+.06*S,L/2+.03),Z,x,0),v===2&&e()<.7&&(z(new Be(.06,.36,.06).translate(0,G+.18,0),D,x,0),z(new Be(.24,.06,.06).translate(0,G+.24,0),D,x,0))}H(0,0),g&&(q(d+.26,u+.4,.21,w),q(d+.4,u+.36,.34,w))}const O=[[.05,1.16],[.13,1.2],[.25,1.28],[.37,1.38],[.46,1.49],[.51,1.56],[.475,1.565],[.43,1.5],[.34,1.41],[.22,1.33],[0,1.3]].map(([d,u])=>de(d,u)),y=[[0,.5],[.15,.5],[.16,.54],[.1,.58],[.075,.68],[.12,.76],[.125,.8],[.075,.86],[.06,1.02],[.1,1.08],[.11,1.13],[.05,1.17],[0,1.17]].map(([d,u])=>de(d,u));function b(d,u,v=0,h=1){H(d,u,0,v),M(0,.42);for(const[m,S,V]of[[.52,.05,.1],[.44,.15,.1],[.35,.26,.12]])p(Ue(new Ge(m,m+.02,V,8),.008,e()*9),S===.05?l:i,0,S,0,T,{ry:t/8,wear:.35});p(new Ge(.2,.25,.2,8),n,0,.42,0,T,{ry:t/8,wear:.2}),p(new zt(y,8),D,0,0,0,x,{ry:t/8});for(const m of[.55,.8,1.1])U(0,m,0,m===.8?.125:.1,.018,f);const w=new zt(O,32),g=w.attributes.position;for(let m=0;m<g.count;m++){const S=g.getY(m),V=Math.max(0,Math.min(1,(S-1.42)/.14));g.setY(m,S+V*(.075*Math.sqrt(Math.abs(Math.cos(4*Math.atan2(g.getX(m),g.getZ(m)))))-.03))}w.computeVertexNormals(),p(w,D,0,0,0,x),U(0,1.38,0,.37,.02,f),U(0,1.2,0,.14,.022,f);for(let m=0;m<4;m++){const S=m*t/2+t/4,V=new se(Math.sin(S),0,Math.cos(S)),z=(j,G)=>V.clone().multiplyScalar(j).setY(G),F=new ro([z(.07,.92),z(.17,.94),z(.25,1.03),z(.22,1.15),z(.3,1.27),z(.4,1.4)]);p(new so(F,12,.017,4),D,0,0,0,x,{wear:.25}),p(new Ie(.045,.013,4,8,t*1.5).rotateY(S-t/2).translate(...z(.21,.97).toArray()),f,0,0,0,x,{wear:.3})}for(let m=0;m<8;m++){const S=m*t/4;R(Math.sin(S)*.49,1.69,Math.cos(S)*.49,0,.024,.19,D,4)}H(0,0),a.push({x:d,z:u,y:v+1.54,size:1,power:h})}function A(){const d={stone:T,metal:x,"":I};for(const[u,v]of Object.entries(d)){if(!v.length)continue;const h=zo(v),w=new et({vertexColors:!0,roughness:v===x?.43:.85,metalness:v===x?.53:0});s.patch(w,!0,v===I,!1,u);const g=new je(h,w);g.castShadow=g.receiveShadow=!0,g.name="Ruins "+(u||"cloth"),s.register(g),o.add(g),v.length=0}}return{rng:e,jit:C,pi:t,fires:a,colours:{stone:n,grey:i,dark:l,iron:D,gold:f,bronze:_,wax:N},sets:{masonry:T,metal:x,cloth:I},put:p,block:E,shaft:R,bar:P,ring:U,base:H,obstacle:M,rubble:W,fence:Y,coping:K,wall:J,arch:ee,candle:q,grave:B,brazier:b,mount:A,chisel:Ue,breakTop:oo}}function vs(o,r){const s=Et(1024);s.translate(512,512);const c=(i,l=2)=>{s.lineWidth=l,s.beginPath(),s.arc(0,0,i,0,7),s.stroke()};s.strokeStyle="#342d29";for(const i of[108,124,338,424,477,491])c(i,7);s.strokeStyle="#bd9b62";for(const i of[108,124,338,424,477,491])c(i,2.8);for(let i=0;i<32;i++)s.rotate(Math.PI/16),s.beginPath(),s.moveTo(0,432),s.lineTo(-10,451),s.lineTo(0,469),s.lineTo(10,451),s.closePath(),s.stroke(),i%4===0&&(s.beginPath(),s.moveTo(0,413),s.lineTo(-65,208),s.lineTo(0,129),s.lineTo(65,208),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(0,391),s.lineTo(0,175),s.stroke());const e=$e(762);s.globalCompositeOperation="destination-out";for(let i=0;i<4e3;i++)s.globalAlpha=e(),s.fillRect(e()*1024-512,e()*1024-512,e()*26,e()*19);const t=new Nt(s.canvas);t.colorSpace=Gt;const a=zo(r.map(([i,l,D,f=0])=>new vt(D,D).rotateX(-Math.PI/2).translate(i,f+.009,l))),n=new je(a,new et({map:t,transparent:!0,opacity:.69,depthWrite:!1,roughness:.62}));n.receiveShadow=!0,n.renderOrder=-3,n.name="Sigils",o.add(n)}function hs(o,r,s){const c=Et(128),e=c.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(1,0,7,.91)"),e.addColorStop(.3,"rgba(1,0,7,.64)"),e.addColorStop(1,"rgba(1,0,7,0)"),c.fillStyle=e,c.fillRect(0,0,128,128);const t=new na(new vt(1,1).rotateX(-Math.PI/2),new ia({map:new Nt(c.canvas),transparent:!0,depthWrite:!1}),r.length+s.length);t.frustumCulled=!1,t.renderOrder=-2,o.add(t);function a(n,i,l,D,f=D,_=0){t.setMatrixAt(n,new Xe().makeScale(D,1,f).setPosition(i,_+.013,l))}return r.forEach(({x:n,z:i,r:l,y:D},f)=>a(f,n,i,5*l,5*l,D)),()=>{s.forEach((n,i)=>a(r.length+i,n.x,n.z,n.hp?1.72:Math.max(0,1.5-1.9*n.progress),1.29,n.y)),t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(r.length*16,s.length*16),t.instanceMatrix.needsUpdate=!0}}export{ns as A,ls as B,Tr as C,br as H,Ao as a,as as b,cs as c,us as d,Ar as e,os as f,dr as g,vs as h,Qr as i,es as j,ps as k,ms as l,ts as m,ss as n,rs as o,Rr as p,Jr as q,Da as r,hs as s,fs as t,Kr as u,Fr as v,Yr as w,Zr as x,is as y,ds as z};

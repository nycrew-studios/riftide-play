import{m as Vo,s as se,c as le,b as Xo,W as oa,X as Ie,Y as qa,r as _n,Z as Yn,P as kt,T as We,A as xt,a as ht,y as an,z as Ia}from"./render-C5YUwGql.js";import"./world-B5BbWAY5.js";import{D as Pa,s as No,o as Ua,q as na,r as Oa,n as _a,t as Ea,S as La}from"./swing-BtTEA_FY.js";import{tier as En}from"./tier-D6xYN3Cd.js";import"./three.module-ThdhuBBd.js";import{v as Zt,i as rn}from"./raidRuntime-C16RfdP_.js";import{a4 as W,e as lo,ab as Yo,aZ as Va,af as ye,a_ as Na,a$ as cn,b0 as ze,b1 as It,b2 as sa,b3 as Da,g as Fn,b as Te,a9 as Ha}from"./localBackend-DbO0OSEz.js";import{V as _,eK as me,bG as jt,cY as Ga,a9 as Wa,ab as ja,L as Xa,dA as fo,F as ro,dB as uo,d8 as Ce,dH as lt,S as be,_ as ho,a5 as qt,J as Ln,bs as xo,D as tt,c as gt,B as Bo,dG as Ya,ar as ut,az as Xt,a6 as aa,ew as ia,cW as Do,cM as Ba,bE as Za,A as ra,ez as Ka,dz as ca,dC as la,M as da,l as Qa,f4 as Ja,f2 as e0,eY as t0}from"./three.core-ChG_Aowe.js";import{S as pa,b as ma,w as fa,P as vt,c as o0}from"./side-look-B9NofuRH.js";import{m as Tn}from"./impact-squash-CXn4Ttyv.js";import{a as ua}from"./biomes-CzvKR0kF.js";import{m as ha}from"./BufferGeometryUtils-BEGqQ8ax.js";import"./encounter-D5AWbm-w.js";const I=(e,t)=>{const c=se(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)},Ke=new _,Ge=new me,Qe=new _,Bn=new jt,$n=new _(0,1,0),Rt=new _,Zn=new me;function n0(e,t,c,n){const d=1-.9*(e.launchWeight??0),p=e.c??0,a=e.y??W(e.x,e.z)+.82,i=e.dx??0,l=e.dy??0,r=e.dz??1;Rt.set(i,l,r).normalize(),Ge.setFromUnitVectors($n,Rt),Bn.set(0,t*11+e.seed*5,0),Zn.setFromEuler(Bn),Ge.multiply(Zn),Ke.set(e.x,a,e.z).addScaledVector(Rt,-.82*d),Qe.set(.72,1.06,.72).multiplyScalar(d*(1+.3*p)),n(c.icicles,Ke,Ge,Qe,.98,.55,.9,0),Rt.set(-i,-l,-r).normalize(),Ge.setFromUnitVectors($n,Rt),Ke.set(e.x-i*.52*d,a-l*.52*d,e.z-r*.52*d),Qe.set(.36*(1+.3*p),1.35*d*(1+.8*p),.36*(1+.3*p)),n(c.flames,Ke,Ge,Qe,.85,1,e.seed,1);for(let m=0;m<6;m++){const x=(e.t*8+I(e.seed,m))%1,u=(.35+x*1.45)*d,v=se(t*14+m*2.1)*.16*x,o=le(t*12+m*1.7)*.14*x;Ke.set(e.x-i*u+v,a-l*u+o,e.z-r*u+v*.5),Ge.identity();const h=(.14+.1*I(e.seed,m+10))*(1-x*.55);Qe.set(h,h*2,h),n(c.flames,Ke,Ge,Qe,(1-x)*.92,1,e.seed+m,1)}for(let m=0;m<2;m++){const x=(.55+m*.55)*d;Ke.set(e.x-i*x,a-l*x,e.z-r*x),Ge.identity();const u=.34+.18*m;Qe.set(u,u,u),n(c.puffs,Ke,Ge,Qe,.28-.1*m,.55,I(e.seed,m+950),0,.52,.9,1)}}function s0(e,t,c){const n=e.y??W(e.x,e.z)+.95,d=e.dx??0,p=e.dy??0,a=e.dz??1;Rt.set(-d,-p,-a).normalize(),Ge.setFromUnitVectors($n,Rt),Ke.set(e.x,n,e.z);const i=Vo(1.12,(e.shaft??0)/1.08,e.launchWeight??0);Qe.set(1.12,i,1.12),c(t.arrows,Ke,Ge,Qe,1,1,e.seed,0)}const{sin:Ho,cos:xa,PI:va,min:ga,max:Rn,exp:a0,hypot:ya,sqrt:wa}=Math,qe=2*va,ce=e=>ga(1,Rn(0,e)),N=(e,t,c)=>e+(t-e)*c,he=e=>(e=ce(e),e*e*(3-2*e)),ct=e=>1-(1-ce(e))**3;function Dt(e,t,c,n,d,{cone:p,count:a,speed:i,life:l,seed:r,floor:m=-1/0,width:x=.028,gravity:u=8,drag:v=2.6,length:o=.055}){const h=t.age;for(let s=0;s<a;s++){const y=l*(.45+.55*I(r,s+11));if(h>=y)continue;const f=h/y,g=I(r,s+23)*qe,w=2*I(r,s+37)-1,z=wa(Rn(0,1-w*w));let b=c+p*z*xa(g),k=n+p*w*.8,R=d+p*z*Ho(g);const S=i*(.35+.75*I(r,s+51))/Rn(.2,ya(b,k,R));b*=S,k*=S,R*=S;const T=a0(-v*h),E=(1-T)/v,A=t.x+b*E,M=t.z+R*E;let F=t.y+k*E-.5*u*h*h,q=k*T-u*h;F<m+.03&&(F=m+.03,q=0);const $=b*T*o,O=q*o,U=R*T*o;e.spark(A-$,F-O,M-U,$,O,U,x*(1-.5*f),1-f*f,1-.55*f)}}function za(e,t,c,n,{r:d,count:p,rate:a,rise:i,time:l,seed:r,alpha:m,inner:x=0,size:u=.026}){for(let v=0;v<p;v++){const o=(l*a*(.7+.6*I(r,v+3))+I(r,v+5))%1,h=I(r,v+7)*qe+o*1.4*(v%2?1:-1),s=d*wa(N(x*x,1,I(r,v+9))),y=i*o*(.6+.6*I(r,v+13)),f=.12*Ho(l*6+v*2.4)*o;e.spark(t+xa(h)*s+f,c+.05+y,n+Ho(h)*s,f*.4,.1+.05*o,.02,u,m*Ho(va*ga(1,o*1.1))**.6,1-.5*o)}}function Ht(e,t,c,n){const d=ya(e,c)||1,p=c/d,a=-e/d;return n[0]=t*a,n[1]=c*p-e*a,n[2]=-t*p,n}const{sin:ie,cos:Ae,PI:ln,min:Pt,max:i0,sqrt:Kn,hypot:r0,exp:c0}=Math,go=new _,Qn=new _,ke=new _,Jn=new _(0,1,0),yo=new me,es=new _,Kt=new _,wo=[0,0,0];function l0({bird:e,fire:t,ground:c,ribbon:n,lights:d,density:p,still:a,pools:i,push:l}){function r(s,y,f){const g=y.charge,{x:w,y:z,z:b}=y.position,k=ie(s.aim),R=Ae(s.aim),S=W(s.x,s.z),T=k*.46,E=.89,A=R*.46;Ht(T,E,A,wo),e.add(w,z+.12,b,T,E,A,...wo,N(.35,.92,g),N(.12,1.05,g),N(1,.2,g),N(.72,0,he(g*1.3)),g,.5,s.id??0),t.glow(w,z,b,.5+.9*g,.6*g,.7),t.glint(w,z+.1,b,.6*g,g*g,0);const M=Math.round(26*p);for(let F=0;F<M;F++){const q=(g*1.5+I(3,F))%1,$=F*2.4+q*5,O=N(1.15,.22,q);t.spark(s.x+Ae($)*O,S+.1+2.3*q,s.z+ie($)*O,-ie($)*.16,.2,Ae($)*.16,.024,g*ie(ln*q),.5+.5*q)}c.pool(s.x,S,s.z,2.4,.7*g,.6),d.add(w,z+.3,b,34*g,7)}function m(s){const y=ce(s.age/s.life),f=s.y??W(s.x,s.z);c.sigil(s.x,f,s.z,s.r,y,1,s.seed,0);const g=Math.round(24*p);for(let w=0;w<g;w++){const z=(s.age*1.9+I(s.seed,w))%1,b=w*qe/g+y;I(s.seed,w+50)>.25+y||t.spark(s.x+Ae(b)*s.r*.98,f+.05+z*N(.3,1.3,y),s.z+ie(b)*s.r*.98,-ie(b)*.05,.14,Ae(b)*.05,.024,(1-z)*he(y*4),1-.5*z)}d.add(s.x,f+.9,s.z,3+17*y*y,5.5)}function x(s,y,f,g){const w=ln/2+y*qe/3;return g.x=s.x+ie(w)*Zt.r*.6,g.z=s.z+Ae(w)*Zt.r*.6,g.y=W(g.x,g.z),g.a=w,Math.abs(g.y-f)<=1.15}const u={x:0,y:0,z:0,a:0};function v(s,y,f){const g=ce((s.t+f)/Zt.flight),w=s.y??W(s.x,s.z),z=y&&Number.isFinite(s.fx)&&Number.isFinite(s.fz);if(!z&&g<.5)return;const b=z?Math.atan2(s.x-s.fx,s.z-s.fz):0,k=ie(b),R=Ae(b),S=z?s.fx+k*.42:s.x-.01*k,T=z?s.fz+R*.42:s.z-.01*R,E=z?W(S,T)+1.6:w+1.6;for(let X=-1;X<=1;X++){if(!x(s,X,w,u))continue;const H=ie(u.a-b)*1.5,J=3.1+.5*Ae(u.a-b),G=4*g*(1-g),ee=4-8*g,V=S+(u.x-S)*g+R*H*G,Q=T+(u.z-T)*g-k*H*G,B=E+(u.y-E)*g+J*G,te=u.x-S+R*H*ee,Me=u.y-E+J*ee,j=u.z-T-k*H*ee;ke.set(-te,-Me,-j).normalize(),yo.setFromUnitVectors(Jn,ke),go.set(V,B,Q),l(i.arrows,go,yo,Qn.setScalar(1.3),1,1,s.seed+X,0);const je=Pt(g,.34),ve=g-je,ot=4*ve*(1-ve);n.stroke(V,B,Q,V-te*je/2,B-Me*je/2,Q-j*je/2,S+(u.x-S)*ve+R*H*ot,E+(u.y-E)*ve+J*ot,T+(u.z-T)*ve-k*H*ot,.15,.95);for(let oe=0;oe<3;oe++){const fe=.85-.2*oe;t.flame(V+ke.x*oe*.32,B+ke.y*oe*.32,Q+ke.z*oe*.32,ke.x*fe,ke.y*fe,ke.z*fe,.22-.04*oe,.95-.25*oe,s.seed+X+oe,1-.2*oe)}}const A=3.5,M=S+(s.x-S)*g,F=T+(s.z-T)*g,q=E+(w+.3-E)*g+A*4*g*(1-g);let $=s.x-S,O=w+.3-E+A*(4-8*g),U=s.z-T;const C=r0($,O,U)||1;$/=C,O/=C,U/=C,Ht($+k*.02,O,U+R*.02,wo);const P=g<.5?N(.35,1.1,he(g/.42)):N(1.1,.16,he((g-.58)/.36)),L=N(.95,1.95,he(g*1.3));e.add(M,q,F,$+k*.02,O,U+R*.02,...wo,L,P,a()?.15:N(-.5,.75,.5+.5*ie(g*13-1)),0,1,1.05,s.seed);const D=Math.round(11*N(.6,1,p));for(let X=D-1;X>=0;X--){const H=X/D,J=.5+H*2.6*Pt(1,g*3),G=1.2*(1-.4*H),ee=.25*ie(X*2.4+g*9)*H;t.flame(M-$*J+R*ee,q-O*J,F-U*J-k*ee,-$*G,-O*G,-U*G,.46*(1-.5*H),.85*(1-H),s.seed+X*.4,1-.5*H,H)}t.glow(M,q,F,1.9,.5,.7);const Y=he((g-.35)/.65);c.pool(s.x,w,s.z,Zt.r*1.6,.9*Y,.8),d.add(M,i0(q-.3,w+.8),F,N(28,64,Y),9)}function o(s){const y=s.r??Zt.r,f=ce(s.age/s.life),g=s.y??W(s.x,s.z),w=s.seed,z=ct(f*1.25);c.shock(s.x,g,s.z,y*1.75,f,1,w);const b=Math.round(12*p);for(let M=0;M<b;M++){const F=ce((f-.08)/.92),q=M*qe/b+I(w,M)*.7,$=y*(.35+.75*ct(F))*(.7+.4*I(w,M+5));F>0&&t.smoke(s.x+Ae(q)*$,g+.35+1.7*F*I(w,M+8),s.z+ie(q)*$,.55+.75*F,.62*(1-F)*Pt(1,F*7),w+M,F,.9)}const k=p===1?9:6;for(let M=0;M<k;M++){const F=M*qe/k+.5*I(w,M+20),q=y*.8*z*(.75+.35*I(w,M+30)),$=s.x+Ae(F)*q,O=s.z+ie(F)*q,U=W($,O);Math.abs(U-g)>1.05||t.blast($,U+.34+.5*f,O,(.42+.62*z)*(.8+.4*I(w,M+40)),1-f*f,w+M*1.7,Pt(1,f*1.04+.06*I(w,M)))}const R=Math.round(14*N(.6,1,p)),S=ie(ln*Pt(1,.12+f*1.02))**.7;for(let M=0;M<R;M++){const F=M*qe/R+I(w,M+60),q=y*.34*Kn(I(w,M+70))*(1+.8*z),$=(1.7+2*I(w,M+80))*S;t.flame(s.x+Ae(F)*q,g-.05,s.z+ie(F)*q,Ae(F)*.35,$,ie(F)*.35,(.52+.32*I(w,M+90))*(1-.4*f),(1-f**3)*.95,w+M*.9,1,f*.8)}t.blast(s.x,g+.75+.5*f,s.z,y*(.5+.52*z),1-f**2,w+5,Pt(1,f*1.35)),es.setFromMatrixColumn(Xo.matrixWorld,1),Kt.setFromMatrixColumn(Xo.matrixWorld,2);const T=ct(f*1.15),E=he((f-.4)/.6),A=a()?.1:N(-.62,.42,he(f*3.2))-.55*he((f-.34)/.4);ke.copy(es).multiplyScalar(.96).addScaledVector(Kt,.1).normalize(),e.add(s.x,g+.45+1.35*T,s.z,ke.x,ke.y,ke.z,Kt.x,Kt.y,Kt.z,y*N(.72,1.16,ct(f*2.4)),N(.3,1.34,ct(f*3)),A,E,1,.82,w),t.glow(s.x,g+1.5+T,s.z,y*1.9,.4*(1-f)**1.2,.3),Dt(t,{x:s.x,y:g+.3,z:s.z,age:s.age},0,1.15,0,{cone:1.1,count:Math.round(74*p),speed:11,life:s.life,seed:w,floor:g,width:.038,gravity:10}),f<.3&&t.glint(s.x,g+.7,s.z,y*1.8*(1-f/.3),1-f/.3,.3),d.add(s.x,g+1.5,s.z,105*(1-f)**1.7,12),oa(s.x,g+.4,s.z,s.age,y*1.7)}function h(s,y){const f=s.y??W(s.x,s.z),g=ce((s.life-s.t)/.42),w=he((s.t-.22)/.4),z=ce(s.t/s.life);c.embers(s.x,f,s.z,s.r,z,g,s.seed,0);for(let S=-1;S<=1;S++)x(s,S,f,u)&&(ke.set((s.x-u.x)*-.12,1,(s.z-u.z)*-.12+.1),a()||(ke.x+=.13*c0(-s.t*12)*ie(72*s.t)),yo.setFromUnitVectors(Jn,ke.normalize()),go.set(u.x,u.y-.07,u.z),l(i.arrows,go,yo,Qn.setScalar(1.15),g,ce(1-s.t),s.seed+S,0),t.flame(u.x,u.y+.02,u.z,0,.85*w,0,.3,g*.9,s.seed+S,.95));const b=p===1?26:15;for(let S=0;S<b;S++){const T=S*qe/b+.12*I(s.seed,S),E=s.r*(.9-.1*I(s.seed,S+5)),A=s.x+ie(T)*E,M=s.z+Ae(T)*E,F=W(A,M);if(Math.abs(F-f)>1.05)continue;const q=(.5+1.05*I(s.seed,S+10)**1.6)*w*N(1.1,.66,z);t.flame(A,F-.03,M,-ie(T)*.1,q,-Ae(T)*.1,.27+.17*I(s.seed,S+15),g*.88,s.seed+S*.61,.84-.3*z)}const k=p===1?9:4;for(let S=0;S<k;S++){const T=S*2.4+s.seed,E=s.r*.62*Kn((S+.5)/k),A=s.x+ie(T)*E,M=s.z+Ae(T)*E,F=W(A,M);Math.abs(F-f)<1.05&&t.flame(A,F-.02,M,0,.36*w*(1.2-.5*z),0,.26,g*.7,s.seed+S+40,.85-.3*z)}za(t,s.x,f,s.z,{r:s.r*.95,count:Math.round(30*p),rate:.75,rise:2.3,time:y,seed:s.seed,alpha:g*w});const R=a()?1:1+.1*ie(y*17)+.07*ie(y*29+1);d.add(s.x,f+1.1,s.z,30*g*N(1,.5,z)*R,7.5)}return{charge:r,sight:m,dive:v,impact:o,field:h}}const nt=128,d0=(e,t,c)=>{const n=Math.sin(e*127.1+t*311.7+c*74.7)*43758.5453;return n-Math.floor(n)},ts=e=>e*e*(3-2*e);function dn(e,t,c,n){const d=e*c,p=t*c,a=Math.floor(d),i=Math.floor(p),l=ts(d-a),r=ts(p-i),m=(x,u)=>d0((a+x)%c,(i+u)%c,n);return(m(0,0)*(1-l)+m(1,0)*l)*(1-r)+(m(0,1)*(1-l)+m(1,1)*l)*r}let Be;function Jo(){if(Be)return Be;const e=new Uint8Array(nt*nt*4);for(let t=0;t<nt;t++)for(let c=0;c<nt;c++){const n=c/nt,d=t/nt,p=(t*nt+c)*4;let a=0,i=0,l=0,r=.54,m=0;for(let u=0;u<4;u++){const v=4<<u;a+=r*dn(n,d,v,1+u),i+=r*dn(n,d,v,11+u),l+=r*(1-Math.abs(2*dn(n,d,v,21+u)-1)),m+=r,r*=.5}const x=u=>255*Math.min(1,Math.max(0,(u/m-.5)*1.75+.5));e[p]=x(a),e[p+1]=x(i),e[p+2]=255*(l/m)**3,e[p+3]=255}return Be=new Ga(e,nt,nt),Be.wrapS=Be.wrapT=Wa,Be.magFilter=ja,Be.minFilter=Xa,Be.generateMipmaps=!0,Be.needsUpdate=!0,Be}const en=`
uniform sampler2D fireTex;
uniform float uTime;
vec3 fireRamp(float h) {
vec3 c = mix(vec3(.07,.002,.005), vec3(.62,.020,.008), smoothstep(0., .28, h));
c = mix(c, vec3(1.35,.145,.006), smoothstep(.22, .52, h));
c = mix(c, vec3(2.0,.56,.022), smoothstep(.50, .76, h));
c = mix(c, vec3(2.7,1.35,.20), smoothstep(.74, .92, h));
return mix(c, vec3(4.2,3.1,1.5), smoothstep(.92, 1.02, h));
}`,p0=0,m0=1,f0=2,u0=3,h0=4,x0=5,zo=12;function v0(e,t,c){const n=new fo;n.setIndex([0,1,2,2,1,3]),n.setAttribute("position",new ro([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const d=new uo(new Float32Array(c*zo),zo);d.setUsage(Ce);for(const[r,m]of["iPos","iAxis","iMeta"].entries())n.setAttribute(m,new lt(d,4,r*4));const p=new be({uniforms:{uTime:t,fireTex:{value:Jo()}},transparent:!0,depthWrite:!1,side:tt,forceSinglePass:!0,blending:xo,blendEquation:Ln,blendSrc:qt,blendDst:ho,vertexShader:`
attribute vec4 iPos, iAxis, iMeta;
varying vec2 vUv; varying vec4 vMeta; varying vec2 vFade;
void main() {
vUv = position.xy; vMeta = iMeta;
vec4 p = viewMatrix * vec4(iPos.xyz, 1.);
float len = length(iAxis.xyz);
vFade = vec2(iPos.w, len / max(.001, iAxis.w));
if (len > .0001) {
vec3 a = (viewMatrix * vec4(iAxis.xyz, 0.)).xyz;
vec2 side = vec2(-a.y, a.x) * inversesqrt(max(.000001, dot(a.xy, a.xy)));
p.xyz += a * (position.y * .5 + .5);
p.xy += side * position.x * iAxis.w;
} else {
float q = iMeta.x == 5. ? iMeta.y : iMeta.y * 6.2831 + (iMeta.z - .5) * .7;
p.xy += mat2(cos(q), sin(q), -sin(q), cos(q)) * position.xy * iAxis.w;
}
gl_Position = projectionMatrix * p;
}`,fragmentShader:`
varying vec2 vUv; varying vec4 vMeta; varying vec2 vFade;
${en}
void main() {
float mode = floor(vMeta.x + .5), seed = vMeta.y, age = vMeta.z, heat = vMeta.w, a = vFade.x;
vec2 p = clamp(vUv, -1., 1.);
vec3 c = vec3(0.); float cover = 0.;
if (mode == 0.) {

float y = p.y * .5 + .5;
float tall = clamp(vFade.y * .5, .6, 2.4);
vec2 q = vec2(p.x * .30 + seed * 3.71, y * .30 * tall - uTime * .86 + seed);
vec4 n = texture2D(fireTex, q);
float n2 = texture2D(fireTex, vec2(q.x * 2.3 + n.g * .10, y * .52 * tall - uTime * 1.55)).g;
float x = p.x + (n.g - .5) * 1.25 * y + .16 * sin(uTime * 9. + seed * 5. + y * 5.) * y * y;
float w = pow(max(0., 1. - y), .50) * (.60 + .40 * smoothstep(0., .25, y));
float body = w - abs(x) - (n.r * .55 + n2 * .70) * (.10 + 1.05 * y) * (1. + age * .8);
float mask = smoothstep(0., .11, body) * smoothstep(0., .16, y);
float h = clamp(body * 1.55 + .30 - y * .16, 0., 1.) * mix(.60, 1.04, heat);
c = fireRamp(h) * mask * a;
cover = mask * a * .72;
} else if (mode == 1.) {
float d = dot(p, p);
float g = max(0., exp(-d * 4.2) - .015) * a;
c = mix(vec3(.60,.060,.006), vec3(.95,.24,.022), heat) * g;
} else if (mode == 2.) {
float y = p.y * .5 + .5;
float core = 1. - abs(p.x) / max(.03, pow(max(y, 0.), .55) * sqrt(max(0., 1. - y * y)));
float m = smoothstep(0., .7, core);
c = fireRamp(mix(.42, 1., heat) * (.55 + .45 * y)) * m * a * 1.25;
} else if (mode == 3.) {
float r = length(p);
vec2 q = p * .19 + seed * 5.3;
float n = texture2D(fireTex, q + vec2(0., -age * .16)).r;
float n2 = texture2D(fireTex, q * 2.3 + age * .11).g;
float m = smoothstep(0., .5, 1. - r - (n * .62 + n2 * .28) * (.42 + .8 * age));
vec3 s = mix(vec3(.030,.021,.024), vec3(.085,.050,.044), n2);
s += vec3(1.35,.20,.025) * heat * smoothstep(.45, .9, n) * (1. - age);
cover = m * a;
c = s * cover;
} else if (mode == 4.) {

float r = length(p);
vec2 q = p * .24 + seed * 7.1;
vec4 n = texture2D(fireTex, q - p * age * .11);
float n2 = texture2D(fireTex, q * 2.4 + n.gr * .16 + age * .09).r;
float f = n.r * .60 + n2 * .40;
float body = 1. - r - f * (.44 + .30 * age);
float hole = smoothstep(.52, 1., age) * 1.15;
float m = smoothstep(0., .16, body) * smoothstep(hole - .20, hole + .06, f + .16);

float seam = smoothstep(.30, .85, f);
float h = clamp((body * .62 + .30 + seam * .52 - .12 * n2) * (1.20 - age * 1.02), 0., 1.) * mix(.65, 1.03, heat);
h *= .86 + .22 * smoothstep(-.8, .7, p.y);
c = fireRamp(h) * m * a;
cover = m * a * mix(.96, .70, age);
} else {
float g = .012 / (abs(p.x) + .012) * smoothstep(1., 0., abs(p.y) * 7. + abs(p.x))
+ .012 / (abs(p.y) + .012) * smoothstep(1., 0., abs(p.x) * 7. + abs(p.y));
g = g * 1.6 + 1.6 * exp(-dot(p, p) * 40.);
c = vec3(2.6,1.15,.22) * g * a;
}
if (max(c.r, cover) < .003) discard;
gl_FragColor = vec4(c, cover);
}`}),a=new gt(n,p);a.frustumCulled=a.visible=!1,a.renderOrder=6,e.add(a);let i=0;function l(r,m,x,u,v,o,h,s,y,f,g,w){if(i>=c||!(y>.01)||!(s>.002))return;const z=d.array;let b=i++*zo;z[b++]=m,z[b++]=x,z[b++]=u,z[b++]=y,z[b++]=v,z[b++]=o,z[b++]=h,z[b++]=s,z[b++]=r,z[b++]=f%97,z[b++]=g,z[b]=w}return{flame:(r,m,x,u,v,o,h,s,y,f=1,g=0)=>l(p0,r,m,x,u,v,o,h,s,y,g,f),glow:(r,m,x,u,v,o=0)=>l(m0,r,m,x,0,0,0,u,v,0,.5,o),spark:(r,m,x,u,v,o,h,s,y=1)=>l(f0,r,m,x,u,v,o,h,s,0,0,y),smoke:(r,m,x,u,v,o,h,s=0)=>l(u0,r,m,x,0,0,0,u,v,o,h,s),blast:(r,m,x,u,v,o,h,s=1)=>l(h0,r,m,x,0,0,0,u,v,o,h,s),glint:(r,m,x,u,v,o=0)=>l(x0,r,m,x,0,0,0,u,v,o,0,1),flush(){return n.instanceCount=i,a.visible=i>0,i&&(d.clearUpdateRanges(),d.addUpdateRange(0,i*zo),d.needsUpdate=!0),i=0,n.instanceCount}}}function g0(e){const t=Array.from({length:e},()=>({power:0,x:0,y:0,z:0,reach:7}));return{add(c,n,d,p,a=7){if(!(p>.05))return;let i=t[0];for(const l of t)l.power<i.power&&(i=l);p<=i.power||(i.power=p,i.reach=a,i.x=c,i.y=n,i.z=d)},flush(){let c=0;for(const n of t)n.power&&(c++,Ie(n.x,n.y,n.z,1,.195,.025,n.power,n.reach),n.power=0);return c}}}const{sin:Ut,cos:bo,hypot:y0,PI:os}=Math,ns=[0,0,0];function w0({bird:e,fire:t,ground:c,ribbon:n,lights:d,density:p,still:a}){function i(r,m,x){const u=ce(1-r.dash/Pa),o=y0(r.vx,r.vz)>.1?Math.atan2(r.vx,r.vz):r.yaw,h=Ut(o),s=bo(o),y=he((u-.1)/.58);Ht(h,0,s,ns),e.add(r.x-h*.34,m+.46,r.z-s*.34,h,.02,s,...ns,N(1.05,1.42,y),N(.05,1.12,y),a()?.25:N(1.22,-.18,he((u-.15)/.75)),N(.55,0,he(u/.22)),.8,-N(.4,1.1,u),r.id??0);for(let g=-1;g<=1;g+=2){const w=g*N(.35,1.62,y),z=2.6*u;if(z<.15)continue;const b=a()?0:.7*Ut(os*u);n.stroke(r.x+s*w,m+.62+b*.5,r.z-h*w,r.x+s*w*.9-h*z*.5,m+.75+b,r.z-h*w*.9-s*z*.5,r.x+s*w*.35-h*z,m+.35,r.z-h*w*.35-s*z,.1,.9*Ut(os*ce(u*1.1)))}const f=Math.round(16*p);for(let g=0;g<f;g++){const w=(x*4+I(7,g))%1,z=(I(9,g)-.5)*2.5*y,b=w*1.6;t.spark(r.x+s*z-h*b,m+.3+I(5,g)*.8+.3*w,r.z-h*z-s*b,h*.24,.02,s*.24,.028,1-w,1-.4*w)}t.glow(r.x,m+.6,r.z,1.6,.42,.4),c.pool(r.x,m,r.z,2.6,.8,.5),d.add(r.x,m+1.1,r.z,40,7.5)}function l(r){const m=ce(r.age/r.life),x=W(r.x,r.z),u=r.dx??0,v=r.dz??1,o=ct(m);c.shock(r.x,x,r.z,1.6,m,.85,r.seed);for(let h=0;h<Math.round(6*p);h++){const s=h*qe/6;t.smoke(r.x+bo(s)*.7*o-u*.4*o,x+.2+.7*m,r.z+Ut(s)*.7*o-v*.4*o,.35+.5*m,.45*(1-m),r.seed+h,m,.6)}for(let h=0;h<5;h++){const s=(h-2)*.48,y=-u*bo(s)+v*Ut(s),f=-v*bo(s)-u*Ut(s),g=(1.1-.15*Math.abs(h-2))*(.3+.9*o);t.flame(r.x,x+.1,r.z,y*g,.55*(1-m)+.12,f*g,.32*(1-m),(1-m)**.8,r.seed+h,1,m)}t.blast(r.x-u*.3*o,x+.4,r.z-v*.3*o,.4+.42*o,(1-m)**.8,r.seed,ce(m*1.3)),Dt(t,{x:r.x,y:x+.3,z:r.z,age:r.age},-u,.6,-v,{cone:.7,count:Math.round(28*p),speed:7.5,life:r.life,seed:r.seed,floor:x})}return{wear:i,takeoff:l}}const ss=0,z0=1,as=2,b0=3,is=5200,rs=27e3,Mo=13,M0=1.16,A0=.045;function k0(e,t){const c=new Bo,n=new Ya(new Float32Array(is*Mo),Mo);n.setUsage(Ce),c.setAttribute("position",new lt(n,3,0)),c.setAttribute("local",new lt(n,3,3)),c.setAttribute("state",new lt(n,4,6)),c.setAttribute("extra",new lt(n,3,10));const d=new ut(new Uint16Array(rs),1);d.setUsage(Ce),c.setIndex(d);const p=new be({uniforms:{uTime:t,fireTex:{value:Jo()}},transparent:!0,depthWrite:!1,side:tt,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:xo,blendEquation:Ln,blendSrc:qt,blendDst:ho,vertexShader:`
attribute vec3 local, extra; attribute vec4 state;
varying vec3 vLocal, vExtra; varying vec4 vState;
void main() {
vLocal = local; vState = state; vExtra = extra;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,fragmentShader:`
varying vec3 vLocal, vExtra; varying vec4 vState;
${en}
const float TAU = 6.2831853;
float line(float d, float w) { float a = fwidth(d) * .9; return 1. - smoothstep(w, w + a + .004, abs(d)); }

float vanes(float r, float a, float count, float lo, float hi, float lean) {
float t = clamp((r - lo) / (hi - lo), 0., 1.);
float q = abs(fract((a + lean * t * t) / TAU * count) - .5) * 2.;
float w = sin(3.1416 * pow(t, .72)) * .80;
float vane = smoothstep(w + .10, w - .10, q);
float quill = 1. - smoothstep(.05, .20, q);
return vane * (.38 + .62 * quill) * step(lo, r) * step(r, hi);
}

float crest(vec2 p, float turn) {
float r = length(p), a = atan(p.y, p.x) + turn;
float three = vanes(r, a, 3., .12, .60, .85) + .8 * vanes(r, a + .52, 3., .10, .43, -.75);
return three;
}
void main() {
float mode = floor(vState.x + .5), age = clamp(vState.y, 0., 1.), alpha = vState.z * vLocal.z, seed = vState.w;
vec2 p = vLocal.xy;
float r = length(p), a = atan(p.y, p.x), heat = vExtra.y;
vec2 world = p * vExtra.x;
vec4 n = texture2D(fireTex, world * .17 + seed);
float n2 = texture2D(fireTex, world * .39 + n.rg * .12 - vec2(0., uTime * .10)).r;
vec3 c = vec3(0.); float cover = 0.;
if (mode == 0.) {

float in0 = smoothstep(0., .16, age);
float flick = .72 + .55 * n2;
float edge = line(r - .985, .013);
float halo = exp(-abs(r - .985) * 15.) * step(r, 1.12);
float close = mix(1.02, .06, age * age * (3. - 2. * age));
float clock = exp(-abs(r - close) * 24.) * step(r, .985);
float feathers = vanes(r, a - age * 1.5 + vExtra.z, 18., .66, .95, .22) * smoothstep(close - .06, close + .16, r);
float crown = crest(p, age * 2.3 + vExtra.z) * smoothstep(.10, .62, age);
float fill = (1. - smoothstep(.0, 1., r)) * age * age;
c = fireRamp(.86) * edge + vec3(.70,.060,.005) * halo * .62;
c += fireRamp(.50 * flick + .12) * feathers * .85;
c += fireRamp(.68) * clock * .50;
c += fireRamp(.42 + .36 * age) * crown * flick * .95;
c += vec3(.62,.05,.004) * fill * (.4 + .7 * n2);
float body = clamp(max(max(edge, feathers), crown), 0., 1.);
cover = (1. - smoothstep(.97, 1.02, r)) * .52 + body * .30;
c *= in0; cover *= in0;
} else if (mode == 1.) {

float front = 1. - pow(1. - age, 2.6);
float w = (n.r - .5) * .16 + (n2 - .5) * .10;
float d = r - front * .94 + w * (1. - age * .4);
float crestLine = exp(-abs(d) * mix(17., 34., age));
float tail = smoothstep(-.52 * (1. - age * .55), 0., d) * step(d, .02);
float fade = pow(1. - age, 1.25);
c = fireRamp(.90 - .36 * age) * crestLine * fade;
c += fireRamp(clamp(.62 * tail * (.42 + n2) - .22 * age, 0., .9)) * tail * fade * .85;
c += vec3(1.3,.30,.02) * exp(-r * r * 7.) * pow(1. - age, 5.);
cover = tail * fade * .25;
} else if (mode == 2.) {

float cool = clamp(age * 1.12 + r * .20, 0., .999);
float edge = line(r - .985 + (n.r - .5) * .025, .012);
float ash = 1. - smoothstep(.72, 1.05, r + (n.r - .5) * .30);
float veins = smoothstep(.30, .95, n2 * .62 + texture2D(fireTex, world * .30 + vec2(uTime * .035, seed)).b * .75);
float feathers = vanes(r, a + vExtra.z, 18., .66, .95, .22);
float crown = crest(p, vExtra.z);
float mark = max(feathers, crown);
float glow = pow(1. - cool, 1.25);
float beat = .84 + .16 * sin(uTime * 7. + r * 5.);
c = fireRamp(clamp(.22 + veins * (.70 * glow + .10) , 0., .82)) * veins * ash * (.22 + 1.05 * glow);
c += fireRamp(.34 + .42 * glow) * mark * (.12 + .80 * glow) * (.40 + .8 * n2) * beat;
c += fireRamp(.62 + .15 * n2) * edge * (.60 + .3 * glow);
c += vec3(.70,.075,.006) * exp(-abs(r - .97) * 13.) * (.32 + .30 * glow);
c += vec3(1.5,.32,.03) * pow(max(0., 1. - age * 9.), 2.) * exp(-r * r * 3.);
cover = ash * mix(.80, .62, n2);
} else {
float g = pow(max(0., 1. - r), 2.2);
c = mix(vec3(.26,.045,.006), vec3(.48,.13,.018), heat) * g;
}
gl_FragColor = vec4(c * alpha, cover * alpha);
if (alpha <= .004 || max(gl_FragColor.r, gl_FragColor.a) < .003) discard;
}`}),a=new gt(c,p);a.frustumCulled=a.visible=!1,a.renderOrder=1,e.add(a);let i=0,l=0,r=0;function m(x,u,v,o,h,s,y,f,g,w=1,z=0){const b=s+1;if(!(f>.01)||!(h>.02)||i+b*b>is||l+s*s*6>rs)return;const k=n.array,R=d.array,S=x===ss||x===as?M0:1;let T=i*Mo;for(let E=0;E<b;E++)for(let A=0;A<b;A++){const M=(A/s*2-1)*S,F=(E/s*2-1)*S,q=u+M*h,$=o+F*h,O=W(q,$),U=Math.abs(O-v)<1.05;if(k[T++]=q,k[T++]=(U?O:v)+A0,k[T++]=$,k[T++]=M,k[T++]=F,k[T++]=U?1:0,k[T++]=x,k[T++]=y,k[T++]=f,k[T++]=g%13,k[T++]=h,k[T++]=w,k[T++]=z,A&&E){const C=i+E*b+A;R[l++]=C-b-1,R[l++]=C-1,R[l++]=C-b,R[l++]=C-b,R[l++]=C-1,R[l++]=C}}i+=b*b,r++}return{sigil:(x,u,v,o,h,s,y,f)=>m(ss,x,u,v,o,14,h,s,y,1,f),shock:(x,u,v,o,h,s,y)=>m(z0,x,u,v,o,14,h,s,y),embers:(x,u,v,o,h,s,y,f)=>m(as,x,u,v,o,14,h,s,y,1,f),pool:(x,u,v,o,h,s=0)=>m(b0,x,u,v,o,8,0,h,0,s),flush(){const x=r;return c.setDrawRange(0,l),a.visible=l>0,l&&(n.clearUpdateRanges(),n.addUpdateRange(0,i*Mo),n.needsUpdate=!0,d.clearUpdateRanges(),d.addUpdateRange(0,l),d.needsUpdate=!0),i=l=r=0,x}}}const{sin:Ot,cos:pn,PI:Qt,pow:_t,sqrt:S0,max:cs}=Math,at=(e,t,c)=>e+(t-e)*c,ls=[[.07,.035,.17],[.36,.075,.06],[.68,.06,.25],[.98,.03,.16]];function mn(e){const t=Math.min(2,Math.floor(e*3)),c=e*3-t;return[0,1,2].map(n=>at(ls[t][n],ls[t+1][n],c))}function F0(){const e=[],t=[],c=[],n=[];let d=0;function p(r,m,x,u,v,{side:o=1,lift:h=0,bend:s=.16,rise:y=0,steps:f=7,blunt:g=0}={}){const w=(Ot(++d*91.7)*43758.5453%1+1)%1,z=e.length/3;for(let b=0;b<=f;b++){const k=b/f,R=m-s*k*k,S=r[0]+pn(R)*x*k,T=r[2]+Ot(R)*x*k,E=r[1]+h*x*k+y*x*k*k,A=u*_t(k+.03,.42)*(g?S0(cs(0,1-_t(k,7))):_t(cs(0,1-_t(k,2.6)),.72));for(let M=-1;M<=1;M++)e.push(o*(S-Ot(R)*A*M),E+(M?0:.22*A),T+pn(R)*A*M),t.push(k,M,v,w),c.push(o*r[0],r[1],r[2]);if(b)for(let M=0;M<2;M++){const F=z+(b-1)*3+M;n.push(F,F+1,F+3,F+3,F+1,F+4)}}}const a=[[-.4,0,.012,.012],[-.3,0,.055,.045],[-.14,0,.105,.09],[.03,.01,.135,.12],[.17,.03,.125,.115],[.29,.07,.083,.083],[.38,.115,.062,.066],[.46,.135,.066,.066],[.53,.13,.05,.05],[.58,.118,.024,.026],[.69,.075,.003,.003]],i=10;a.forEach(([r,m,x,u],v)=>{for(let o=0;o<=i;o++){const h=o*2*Qt/i;if(e.push(Ot(h)*x,m+pn(h)*u,r),t.push(1-v/(a.length-1),2*o/i-1,0,.5),c.push(0,m,r),v&&o){const s=v*(i+1)+o;n.push(s-i-2,s-1,s-i-1,s-i-1,s-1,s)}}});for(const r of[1,-1]){for(let m=0;m<10;m++){const x=m/9,u=mn(at(.66,.99,x));p(u,at(-1.34,.2,_t(x,.86)),.57+.34*Ot(Qt*at(.16,.8,x)),.064,1,{side:r,bend:.3,rise:.07,steps:9})}for(let m=0;m<10;m++){const x=m/9;p(mn(at(.02,.66,x)),at(-1.74,-1.36,x),at(.44,.6,x),.066,1,{side:r,bend:.1,blunt:1})}for(const[m,x,u,v]of[[1,13,.36,.058],[2,13,.22,.05],[3,14,.12,.036]])for(let o=0;o<x;o++){const h=(o+m%2*.4)/x,s=mn(at(.01,.985,h));s[1]+=.014+.017*m,s[2]+=.012*m,p(s,at(-1.72,-.38,_t(h,1.7)),u*(.88+.3*Ot(Qt*h)),v,2,{side:r,bend:.12,blunt:1,steps:5})}}for(const[r,m,x]of[[.54,.78,.05],[-.54,.78,.05],[.34,1.18,.058],[-.34,1.18,.058],[.15,1.62,.062],[-.15,1.62,.062],[0,1.98,.072]])p([r*.08,.005,-.27],-Qt/2+r,m,x,3,{bend:r*.75,steps:15});for(const[r,m]of[[.4,.2],[-.4,.2],[.17,.28],[-.17,.28],[0,.34]])p([r*.06,.185,.45],-Qt/2+r,m,.022,4,{lift:.62,bend:r,rise:-.2,steps:6});const l=new fo;return l.setAttribute("position",new ro(e,3)),l.setAttribute("feather",new ro(t,4)),l.setAttribute("hinge",new ro(c,3)),l.setIndex(n),l}const ds=24,Ao=16;function T0(e,t){const c=F0(),n=new uo(new Float32Array(ds*Ao),Ao);n.setUsage(Ce);for(const[r,m]of["iPos","iFwd","iUp","iPose"].entries())c.setAttribute(m,new lt(n,4,r*4));const d=new be({uniforms:{uTime:t,fireTex:{value:Jo()}},side:tt,vertexShader:`
attribute vec4 feather, iPos, iFwd, iUp, iPose;
attribute vec3 hinge;
uniform float uTime;
varying vec4 vFeather, vPose; varying vec3 vView; varying vec2 vHeat;
vec3 fold(vec3 p, float side, float reach) {

float shut = 1. - iPose.x;
float sweep = shut * mix(.62, 1.34, smoothstep(.1, 1.1, reach));
vec2 q = vec2(abs(p.x) - .07, p.z - .17);
q = mat2(cos(sweep), -sin(sweep), sin(sweep), cos(sweep)) * q;
q.x *= 1. - .30 * shut;

float beat = iPose.y * (.52 + .52 * smoothstep(.0, 1.25, reach));
float x = q.x;
return vec3(side * (.07 + x * cos(beat)), p.y + x * sin(beat), .17 + q.y);
}
void main() {
vec3 p = position;
float layer = feather.z, seed = iFwd.w;
if (layer > .5 && layer < 2.5) {
float side = sign(p.x);
p = mix(hinge, p, mix(.74, 1., iPose.x));
p = fold(p, side, abs(position.x));
p.y += .022 * sin(uTime * 19. + feather.w * 40. + seed) * feather.x * feather.x;
} else if (layer > 2.5 && layer < 3.5) {
float back = max(0., -.27 - p.z);
p.z = -.27 - back * abs(iPose.w);
p.x *= mix(.45, 1., iPose.x);
float wave = uTime * 10. - back * 3.6 + feather.w * 6. + seed;
p.x += sin(wave) * .13 * back;
p.y += cos(wave * .83) * .10 * back;
}
vec3 f = normalize(iFwd.xyz);
vec3 r = normalize(cross(iUp.xyz, f));
vec3 u = cross(f, r);
vec4 v = viewMatrix * vec4(iPos.xyz + iPos.w * (r * p.x + u * p.y + f * p.z), 1.);
vFeather = feather; vPose = iPose; vView = v.xyz;
vHeat = vec2(iUp.w, seed);
gl_Position = projectionMatrix * v;

if (iPose.w < 0. && (layer < .5 || layer > 3.5)) gl_Position = vec4(0., 0., 2., 1.);
}`,fragmentShader:`
varying vec4 vFeather, vPose; varying vec3 vView; varying vec2 vHeat;
${en}
void main() {

float t = clamp(vFeather.x, 0., 1.), x = min(1., abs(vFeather.y)), layer = floor(vFeather.z + .5), id = vFeather.w;
float burn = vPose.z;

vec2 q = vec2(vFeather.y * .16 + id * 7.3, t * .42 - uTime * .62 + vHeat.y);
vec4 n = texture2D(fireTex, q);
float n2 = texture2D(fireTex, q * 2.3 + n.rg * .22).r;
float f = n.r * .58 + n2 * .42;
float tip = layer == 0. ? 0. : smoothstep(.50, 1.04, t);
float side = layer == 0. ? 0. : smoothstep(.55, 1.05, x) * (.25 + .75 * t);

float left = 1.02 - tip * .60 - side * .34 - burn * (1.26 + .25 * t) + (f - .5) * .82;
if (burn > .001) left = min(left, 1.08 - burn * 1.32 + (n2 - .5) * .85 + (1. - t) * .14);
if (left < .20) discard;
float rim = 1. - smoothstep(.20, .36, left);
vec3 normal = cross(dFdx(vView), dFdy(vView));
float facing = abs(normal.z) / max(1e-9, length(normal));
float quill = 1. - smoothstep(.03, .15 + .10 * (1. - t), x);
vec3 c;
if (layer == 0.) {

float scale = fract(t * 13. + abs(fract(vFeather.y * 5.) - .5) * 1.1);
float h = .48 + .20 * facing - .30 * smoothstep(.50, 1., scale) + .24 * (f - .5) + .10 * vHeat.x;
h += .34 * smoothstep(.30, .02, t);
c = fireRamp(clamp(h, 0., .97));
} else {
float barb = .5 + .5 * sin((t * 46. - x * 9.) + id * 6.);
float base = layer == 1. ? mix(.78, .24, smoothstep(.05, .90, t))
: layer == 2. ? mix(.20, .60, smoothstep(.30, .95, t))
: layer == 3. ? mix(.76, .34, t) : mix(.90, .5, t);
float h = base + (f - .46) * .42 - .15 * x - .055 * barb * x + .09 * vHeat.x;

h -= .34 * smoothstep(.60, .94, x) * (1. - tip);
h *= mix(.80, 1.06, facing);
c = fireRamp(clamp(h, .05, .95));
c += vec3(1.7,.82,.20) * quill * pow(1. - t, .7) * (layer == 2. ? .16 : .62);

if (layer == 3.) {
float eye = length(vec2((t - .84) * 7., x * .9));
c += vec3(2.6,1.2,.25) * (1. - smoothstep(.12, .42, eye));
}
}
c = mix(c, vec3(3.0,.80,.05), rim * (.40 + .60 * step(.01, burn)));
gl_FragColor = vec4(c * mix(.84, 1.18, vHeat.x), 1.);
}`}),p=new gt(c,d);p.frustumCulled=p.visible=!1,p.renderOrder=2,e.add(p);let a=0;function i(r,m,x,u,v,o,h,s,y,f,g,w,z,b,k,R){if(a>=ds||!(f>.02)||!(z<.99))return;const S=n.array;let T=a++*Ao;S[T++]=r,S[T++]=m,S[T++]=x,S[T++]=f,S[T++]=u,S[T++]=v,S[T++]=o,S[T++]=R%17,S[T++]=h,S[T++]=s,S[T++]=y,S[T++]=b,S[T++]=g,S[T++]=w,S[T++]=z,S[T]=k}function l(){return c.instanceCount=a,p.visible=a>0,a&&(n.clearUpdateRanges(),n.addUpdateRange(0,a*Ao),n.needsUpdate=!0),a=0,c.instanceCount}return{add:i,flush:l}}function $0(e,t){const n=new fo,d=[],p=[];for(let u=0;u<=20;u++){d.push(u/20,-1,0,u/20,1,0);const v=2*u;u&&p.push(v-2,v-1,v,v,v-1,v+1)}n.setIndex(p),n.setAttribute("position",new ro(d,3));const a=new uo(new Float32Array(1152),12);a.setUsage(Ce);for(const[u,v]of["rootPoint","bendPoint","endPoint"].entries())n.setAttribute(v,new lt(a,4,u*4));const i=new be({uniforms:{uTime:t,fireTex:{value:Jo()}},transparent:!0,depthWrite:!1,side:tt,forceSinglePass:!0,blending:xo,blendEquation:Ln,blendSrc:qt,blendDst:ho,vertexShader:`
attribute vec4 rootPoint, bendPoint, endPoint;
varying vec4 vStroke;
void main() {
float t = position.x;
vec3 a = mix(rootPoint.xyz, bendPoint.xyz, t);
vec3 b = mix(bendPoint.xyz, endPoint.xyz, t);
vec4 p = viewMatrix * vec4(mix(a, b, t), 1.);
vec2 d = (viewMatrix * vec4(b - a, 0.)).xy;
vec2 normal = vec2(-d.y, d.x) * inversesqrt(max(.000001, dot(d,d)));
float taper = smoothstep(0., .10, t) * (1. - .55 * t) * 1.7;
p.xy += normal * (position.y * rootPoint.w * taper);
vStroke = vec4(position.xy, bendPoint.w, endPoint.w);
gl_Position = projectionMatrix * p;
}`,fragmentShader:`
varying vec4 vStroke;
${en}
void main() {
float t = clamp(vStroke.x, 0., 1.), seed = vStroke.w;
vec4 n = texture2D(fireTex, vec2(vStroke.y * .10 + seed, t * .85 - uTime * 1.6));
float x = abs(vStroke.y + (n.g - .5) * .9 * t);

float body = 1. - x - n.r * (.18 + .95 * t);
float mask = smoothstep(0., .22, body) * (1. - smoothstep(.72, 1., t));
float h = clamp(body * 1.5 + .42 - .52 * t, 0., 1.);
float core = (1. - smoothstep(.0, .22, x)) * (1. - t);
vec3 c = fireRamp(h) * mask + vec3(2.2,.95,.18) * core * .5;
float a = vStroke.z;
gl_FragColor = vec4(c * a, mask * a * .35);
}`}),l=new gt(n,i);l.frustumCulled=l.visible=!1,l.renderOrder=5,e.add(l);let r=0;function m(u,v,o,h,s,y,f,g,w,z,b){if(r>=96||!(b>.01)||!(z>.001))return;const k=a.array,R=r*.37;let S=r++*12;k[S++]=u,k[S++]=v,k[S++]=o,k[S++]=z,k[S++]=h,k[S++]=s,k[S++]=y,k[S++]=b,k[S++]=f,k[S++]=g,k[S++]=w,k[S]=R}function x(){return n.instanceCount=r,l.visible=r>0,r&&(a.clearUpdateRanges(),a.addUpdateRange(0,r*12),a.needsUpdate=!0),r=0,n.instanceCount}return{stroke:m,flush:x}}const{sin:re,cos:Se,min:ko,max:ps,sqrt:R0,hypot:C0,floor:ms}=Math,Et=[0,0,0];function q0({bird:e,fire:t,ground:c,ribbon:n,lights:d,density:p,still:a}){function i(o,h,s){const y=h.charge,f=o.draw||0,{x:g,y:w,z}=h.position,b=o.aimPitch??0,k=re(o.aim)*Se(b),R=re(b),S=Se(o.aim)*Se(b),T=f>=1,E=a()?.5:.5+.5*re(s*13),A=o.id??0,M=he((f-.1)/.62);if(M>.02){const F=N(.42,.98,he(f)),q=T&&!a()?.018*re(s*47):0,$=.16*F;Ht(k,R,S,Et),e.add(g+k*$+S*q,w+R*$+.03,z+S*$-k*q,k,R,S,...Et,F,N(.1,1.02,he((f-.16)/.8)),N(.95,.3,he(f))+(a()?0:.07*re(s*6)),N(.66,0,M),T?.55+.45*E:.35*f,N(.25,.72,f),A)}if(t.glow(g,w,z,N(.35,1.25,f)*y,.55*y,.55+.45*f),!a()){const F=Math.round((10+22*f)*p);for(let q=0;q<F;q++){const $=(s*(1.25+.5*I(A,q))+I(A,q+40))%1,O=I(A,q+80)*qe+$*2.6,U=(1-$)**1.4*N(.7,1.65,f),C=(I(A,q+120)-.35)*1.5*(1-$),P=Se(O)*U,L=re(O)*U,D=.1+.12*(1-$);t.spark(g+P,w+C,z+L,-P*D-L*.08,-C*D,-L*D+P*.08,.022,y*re(Math.PI*$),.6+.4*$)}}T&&t.glint(g+k*.12,w+R*.12,z+S*.12,.52+.16*E,.75+.25*E,0),c.pool(o.x+k*.8,W(o.x,o.z),o.z+S*.8,N(1.2,2.7,f),.55*y*N(.4,1,f),f),d.add(g+k*.3,w+.35,z+S*.3,y*N(5,30,f)*(T?.9+.2*E:1),6.5)}function l(o,h){const{x:s,z:y,dx:f,dz:g}=o,w=o.dy||0,z=o.y??W(s,y)+.95,b=o.c||0,k=1-(o.launchWeight||0),R=o.dist??5,S=o.seed,T=N(.46,1.42,he(b))*N(.68,1,k),E=a()?.16:.16+.42*re(o.t*25+1.2)*b;Ht(f,w,g,Et);const A=.52*T;e.add(s-f*A,z-w*A+.02,y-g*A,f,w,g,...Et,T,N(.34,1.03,b),E,N(.3,0,b),N(.4,1,b),N(.55,1.15,b)*N(.5,1,ce(R/2.5)),S);const M=Math.round(N(6,15,b)*N(.6,1,p)),F=ko(R,N(1.5,3.9,b));for(let U=M-1;U>=0;U--){const C=U/M,P=.25+C*F;if(P>R+.3)continue;const L=a()?0:re(h*17-C*7+U*2.1)*.2*C*(.4+b),D=s-f*P+g*L,Y=y-g*P-f*L,X=N(.55,1.15,b)*(1-.45*C);t.flame(D,z-w*P+.05*C,Y,-f*X,-w*X+.16*C,-g*X,N(.17,.4,b)*(1-.55*C),(1-C)**.8*.9,S+U*.37,1-.55*C,C)}for(let U=-1;U<=1;U++){const C=U*N(.16,1.05,b),P=ko(R,N(1.7,U?3.7:5.2,b));if(P<.1)continue;const L=a()?0:.16*b*re(h*15+U*2);n.stroke(s-f*A+g*C,z+L*.4+.08*Math.abs(U),y-g*A-f*C,s-f*(A+P*.45)+g*(C*.95+L),z-w*P*.45+.06,y-g*(A+P*.45)-f*(C*.95+L),s-f*(A+P)+g*C*.45,z-w*P,y-g*(A+P)-f*C*.45,(U?.05:.11)*N(.6,1.15,b),.9)}const q=b>.5?.17:.3,$=o.speed??rn.speed;for(let U=ps(0,ms(R/q)-22),C=ms(R/q);U<=C;U++){if(p<1&&U%2)continue;const P=(R-U*q)/$,L=P/(.2+.14*I(S,U));if(L>=1)continue;const D=R-U*q,Y=I(S,U+30)*qe,X=(.1+.75*b*I(S,U+60))*(.4+L);t.spark(s-f*D+Se(Y)*X*g,z-w*D+re(Y)*X*.55-.5*L*L,y-g*D-Se(Y)*X*f,-f*.16,-.05,-g*.16,.026,1-L,1-.5*L)}t.glow(s,z,y,N(.55,1.5,b),.5,.5+.5*b),b>=1&&t.glint(s+f*.1,z+w*.1,y+g*.1,.55,.75,.4);const O=W(s,y);c.pool(s-f*.5,O,y-g*.5,N(1.2,2.8,b),N(.35,.85,b)*ce(1.6-(z-O)*.4),b),d.add(s-f*.3,z+.4,y-g*.3,N(9,46,b),7.5)}function r(o){const h=ce(o.age/o.life),s=(1-h)**1.5,y=o.y??W(o.x,o.z)+.95,f=o.dy??0;t.blast(o.x+o.dx*.3*h,y,o.z+o.dz*.3*h,.3+.42*R0(h),s,o.seed,h),t.glint(o.x,y,o.z,.75*(1-h),s,.4);for(let g=-1;g<=1;g+=2){const w=g*.62,z=o.dx*Se(w)+o.dz*re(w),b=o.dz*Se(w)-o.dx*re(w),k=.45+.7*ct(h);t.flame(o.x,y,o.z,z*k,f+.1,b*k,.17*(1-h),s,o.seed+g,1,h)}Dt(t,{x:o.x,y,z:o.z,age:o.age},o.dx,f+.1,o.dz,{cone:.55,count:Math.round(16*p),speed:8,life:o.life,seed:o.seed}),d.add(o.x,y+.3,o.z,30*s,6)}function m(o){const h=o.force??rn.damage,s=ce((h-.6)/1.6),y=h>rn.draw.top.damage+.01,f=ce(o.age/o.life),g=W(o.x,o.z),w=o.y!=null&&o.y>g+.3?o.y:g+.88,z=C0(o.dx||0,o.dz||0),b=z?o.dx/z:0,k=z?o.dz/z:1,R=o.seed,S=N(.55,1.28,s)*(y?1.25:1),T=ct(f);if(s>.35&&p===1)for(let A=0;A<4;A++){const M=A*qe/4+R;t.smoke(o.x+(Se(M)*.5+b*.6)*T*S,w+.15+.7*f,o.z+(re(M)*.5+k*.6)*T*S,S*(.45+.5*f),.55*(1-f),R+A,f,.7)}c.shock(o.x,g,o.z,N(.8,1.75,s)*(y?1.25:1),f,N(.55,1,s),R);const E=Math.round(N(3,8,s));for(let A=0;A<E;A++){const M=(A/ps(1,E-1)-.5)*1.7,F=b*Se(M)+k*re(M),q=k*Se(M)-b*re(M),$=S*(1.25-.5*Math.abs(M))*(.35+.95*T);t.flame(o.x+F*.25*T,w,o.z+q*.25*T,F*$,.25+.35*I(R,A),q*$,.3*S*(1-f),(1-f)**.7,R+A,1,f)}if(t.blast(o.x+b*.35*T,w+.05,o.z+k*.35*T,S*(.55+.62*T),1-f*f,R,f),s>.5&&t.blast(o.x+b*.95*T,w+.1,o.z+k*.95*T,S*(.3+.62*T),1-f,R+3,ko(1,f*1.1)),y)for(let A=0;A<6;A++){const M=A*qe/6+R,F=(1.7+.9*I(R,A+4))*re(Math.PI*ko(1,.15+f*.85));t.flame(o.x+Se(M)*.38*T,g,o.z+re(M)*.38*T,Se(M)*.3,F,re(M)*.3,.34*(1-.5*f),1-f*f,R+9+A,1,f)}if(s>.5){const A=1.42*(1+.3*T)*(y?1.18:1),M=.85*f;Ht(b,.5,k,Et),e.add(o.x+b*(.25+1.15*T),w+.15+M,o.z+k*(.25+1.15*T),b*.88,.47,k*.88,...Et,A,1.08,a()?.2:N(-.55,.75,he(f*1.6)),.1+.88*f**.8,1,1,R)}Dt(t,{x:o.x,y:w,z:o.z,age:o.age},b,.35,k,{cone:N(.8,1.05,s),count:Math.round(N(12,46,s)*p),speed:N(5,11.5,s),life:o.life,seed:R,floor:g,width:.034}),t.glint(o.x,w,o.z,S*1.5*(1-f),(1-f)**2,.3),t.glow(o.x,w,o.z,S*2,.7*(1-f)**2,.7),d.add(o.x,w+.55,o.z,N(16,84,s)*(y?1.3:1)*(1-f)**1.6,9),s>.5&&oa(o.x,w,o.z,o.age,1.9,y?.75:.5)}function x(o){const h=ce(o.age/o.life),s=W(o.x,o.z),y=o.y??s+.9;t.smoke(o.x,y+.35*h,o.z,.28+.36*h,.45*(1-h),o.seed,h,.5),t.blast(o.x,y,o.z,.26+.34*ct(h),1-h,o.seed,h),Dt(t,{x:o.x,y,z:o.z,age:o.age},-(o.dx||0)*.6,.5,-(o.dz||0)*.6,{cone:.8,count:Math.round(14*p),speed:4.5,life:o.life,seed:o.seed,floor:s}),d.add(o.x,y,o.z,16*(1-h)**2,5)}function u(o,h){const s=o.burn,y=ce((s.left??1)/.35)*ce((s.age??1)/.12);if(y<=.01)return;const f=W(o.x,o.z),g=s.damage>.3?1.2:1,w=o.id??0,z=Math.round(8*N(.6,1,p));for(let b=0;b<z;b++){const k=b*qe/z+w,R=f+.15+.95*I(w,b),S=(.5+.42*I(w,b+9))*g;t.flame(o.x+Se(k)*.24,R,o.z+re(k)*.24,Se(k)*.06,S,re(k)*.06,.26*g,y*.85,w+b*.7,.78)}za(t,o.x,f+.4,o.z,{r:.35,count:Math.round(9*p),rate:1.2,rise:1.6,time:h,seed:w,alpha:y}),t.glow(o.x,f+.8,o.z,1.1,.32*y,.2),c.pool(o.x,f,o.z,1.5,.5*y,.2),d.add(o.x,f+1.2,o.z,10*y*(a()?1:.9+.15*re(h*21+w)),4.5)}function v(o){const h=ce(o.age/o.life),s=W(o.x,o.z);t.blast(o.x,s+.85+.3*h,o.z,.3+.26*h,.85*(1-h),o.seed,h,.8),Dt(t,{x:o.x,y:s+.9,z:o.z,age:o.age},0,1,0,{cone:.7,count:Math.round(9*p),speed:3.2,life:o.life,seed:o.seed,floor:s,gravity:4})}return{charge:i,arrow:l,flare:r,hit:m,fizzle:x,burning:u,burnTick:v}}function I0(e,t,c,n){const d=En.name==="desktop",p={bird:T0(e,t),fire:v0(e,t,d?1400:620),ground:k0(e,t),ribbon:$0(e,t),lights:g0(2),density:d?1:.5,still:()=>!!_n?.matches,pools:c,push:n},a=q0(p),i=l0(p),l=w0(p);function r(){qa()}function m(o,h,s){const y=h.rig?.cue;o.down||y?.kind!=="arrow"||(o.dash>0?l.wear(o,h.root.position.y,s):y.charge>0&&(y.special?i:a).charge(o,y,s))}function x(o){if(o.type==="sight")i.sight(o);else if(o.type==="blaze")i.impact(o);else if(o.type==="flare")a.flare(o);else if(o.type==="fizzle")a.fizzle(o);else if(o.type==="cinder")l.takeoff(o);else if(o.type==="hit"&&o.kind==="fire")a.hit(o);else if(o.type==="hit"&&o.kind==="burn")a.burnTick(o);else return o.type==="hit"&&o.kind==="blaze";return!0}function u(o,h,s,y){o.kind==="arrow"?a.arrow(o,h):o.kind==="rain"?i.dive(o,s,y):o.kind==="field"&&i.field(o,h)}function v(o){return o.phoenix=p.bird.flush(),o.fire=p.fire.flush(),o.ground=p.ground.flush(),o.plumes=p.ribbon.flush(),o.fireLights=p.lights.flush(),(o.phoenix>0)+(o.fire>0)+(o.ground>0)+(o.plumes>0)}return{begin:r,pose:m,effect:x,shot:u,burning:a.burning,flush:v}}const P0=56,U0=5,He={ring:1,lance:2},O0=ma+`
attribute vec4 place;
attribute vec4 turn;
attribute vec4 fan;
attribute vec4 span;
attribute vec3 look;
void main(){
float x=position.x,v=position.y,at=mix(span.x,span.y,x);
vec3 p;float along,across;
if(look.y>1.5){

float wide=fan.x*pow(max(x,0.),.75)*(1.-smoothstep(.72,1.,x)*.94);
p=vec3((v-.5)*2.*wide,look.z*sin(3.14159*x),at*fan.y);
along=at*fan.y;across=(v-.5)*2.*wide;
}else{

if(look.y<.5)at-=(1.-v)*(1.-v)*.17*x*(span.y-span.x);
float a=fan.z+fan.w*at,fat=look.y>.5?1.:smoothstep(0.,.66,x)*(1.-.5*smoothstep(.9,1.,x));
float inner=mix(fan.y*.985,fan.x,fat),r=mix(inner,fan.y,v);
p=vec3(sin(a)*r,look.z*(v-1.),cos(a)*r);
along=a*fan.y;across=r;
}
p+=2.*cross(turn.xyz,cross(turn.xyz,p)+turn.w*p);
q=vec2(x,v);run=vec3(along,across,place.w);wear=vec4(span.z,span.w,look.x,look.y);
gl_Position=projectionMatrix*viewMatrix*vec4(p+place.xyz,1.);
}`,Vn={transparent:!0,depthWrite:!1,side:tt,forceSinglePass:!0,toneMapped:!1,blending:xo,blendSrc:qt,blendDst:ho,blendSrcAlpha:aa,blendDstAlpha:qt},_0=new jt(0,0,0,"YXZ"),Jt=new me;function ba(e,t=48){const c=new Xt(1,1,P0,U0).translate(.5,.5,0),n=new fo;n.setIndex(c.index),n.setAttribute("position",c.attributes.position);const d=new uo(new Float32Array(t*19),19).setUsage(Ce);[["place",4,0],["turn",4,4],["fan",4,8],["span",4,12],["look",3,16]].forEach(([i,l,r])=>n.setAttribute(i,new lt(d,l,r))),n.instanceCount=0;const p=new gt(n,new be({...Vn,vertexShader:O0,fragmentShader:pa}));p.name="Weapon strokes",p.frustumCulled=p.visible=!1,p.renderOrder=3,e.add(p);let a=0;return{mesh:p,push({x:i,y:l,z:r,yaw:m=0,pitch:x=0,roll:u=0,inner:v,outer:o,from:h=0,sweep:s=0,tail:y=0,head:f=1,dry:g=0,power:w=1,palette:z=0,shape:b=0,lift:k=0,seed:R=0}){a>=t||g>=1||w<=.002||f<=y||!Number.isFinite(i+l+r+m+v+o+y+f+g+w+R)||(Jt.setFromEuler(_0.set(x,m,u)),d.array.set([i,l,r,R,Jt.x,Jt.y,Jt.z,Jt.w,v,o,h,s,y,f,g,w,z,b,k],19*a++))},flush(){const i=a;return n.instanceCount=i,p.visible=i>0,i&&(d.clearUpdateRanges(),d.addUpdateRange(0,i*19),d.needsUpdate=!0),a=0,i},dispose(){p.removeFromParent(),n.dispose(),c.dispose(),p.material.dispose()}}}const ge=(e,t,c)=>Ua((c-e)/(t-e)),fn=e=>1-(1-na(e))**2.4,So=[.19,.19,.33],ao=4,Go=3,Wo=12,E0=6*(16*ao*Go+Wo*2);function L0(e,t,c,n=ba(e)){const d=new gt(new Bo,new be({...Vn,vertexShader:`${ma}attribute vec2 along;attribute vec3 stretch;attribute vec4 worn;
void main(){q=along;run=stretch;wear=worn;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:pa}));d.name="Sundering Cleave",d.visible=d.frustumCulled=!1,d.renderOrder=12,e.add(d);const p=new WeakMap,a=new _,i=new _,l=new _,r=new _,m=new _,x=new _,u=[];let v=null,o=0,h=1,s=0,y=0;function f(A){if(v&&v.position.count>=A)return;d.geometry.dispose();const M=F=>new ut(new Float32Array(A*F),F).setUsage(Ce);v={position:M(3),along:M(2),stretch:M(3),worn:M(4)},d.geometry=new Bo;for(const[F,q]of Object.entries(v))d.geometry.setAttribute(F,q)}function g(A,M,F,q,$,O,U,C){v.position.setXYZ(o,A.x,A.y,A.z),v.along.setXY(o,M,F),v.stretch.setXYZ(o,q,$,O),v.worn.setXYZW(o++,U,C,y,0)}function w(A,M,F){if(M<=.01)return;A.base(a),A.tip(i),l.subVectors(i,a).cross(r.subVectors(t.position,a)).normalize();const q=($,O,U)=>$.lerpVectors(a,i,.04+.98*O).addScaledVector(l,U*.075*Math.sin(Math.PI*Math.min(1,O*.93+.07))**.6);for(const $ of[-1,1])for(let O=0;O<Wo;O++){const U=(L,D)=>g(q(m,L,D?$:$*.22),.45+.5*L,D?.4:.93,L*1.3,D?.1:0,F,.16,M*.85),C=O/Wo,P=(O+1)/Wo;U(C,1),U(C,0),U(P,1),U(P,1),U(C,0),U(P,0)}}const z=Array.from({length:16*ao+1},()=>new Float32Array(7));function b(A,M,F){const q=A.length;if(q<3||M<=.01)return;const $=(q-1)*ao;let O=0;for(let C=0;C<=$;C++){const P=Math.min(q-2,Math.floor(C/ao)),L=C/ao-P,D=z[C],Y=A[Math.max(0,P-1)],X=A[P],H=A[P+1],J=A[Math.min(q-1,P+2)];for(let G=0;G<6;G++)D[G]=.5*(2*X[G]+(H[G]-Y[G])*L+(2*Y[G]-5*X[G]+4*H[G]-J[G])*L*L+(3*X[G]-Y[G]-3*H[G]+J[G])*L*L*L);C&&(O+=Math.hypot(D[3]-z[C-1][3],D[4]-z[C-1][4],D[5]-z[C-1][5])),D[6]=O}const U=(C,P,L)=>C.set(P[0]+(P[3]-P[0])*L,P[1]+(P[4]-P[1])*L,P[2]+(P[5]-P[2])*L);for(let C=0;C<$;C++)for(let P=0;P<Go;P++){const L=z[C],D=z[C+1],Y=1-C/$,X=1-(C+1)/$,H=P/Go,J=(P+1)/Go,G=(ee,V,Q)=>g(U(x,ee,.3+.72*Q),V,Q,-ee[6],Q*.9,F,.2+.3*(1-V),M);G(L,Y,H),G(D,X,H),G(L,Y,J),G(L,Y,J),G(D,X,H),G(D,X,J)}}function k(A,M,F,q,$,O,U){const C=A.sightAlpha??1;h=Tn()*C;let P=p.get(M);if(P||p.set(M,P={}),$<=0||P.t<0||P.id!==F||P.frame!==s-1||$<P.t||O<P.time||O-P.time>.25){P.frame===s-1&&(P.id!==F||$<P.t)&&R(P);const{reach:L,arc:D}=A.rookCut??lo[F];Object.assign(P,{x:A.x,z:A.z,yaw:A.aim??A.yaw,seed:O*7.13%1,reach:L,arc:D})}Object.assign(P,{frame:s,time:O,t:$,id:F,rate:U,shown:C,palette:y}),w(M,ge(0,.045,q)*(1-ge(.01,.12,$))*h,P.seed),M.trail.length&&b(M.trail,.8*M.trail.fade*h,P.seed),T(P)}function R(A){A.t>0&&u.push({...A})}function S(A){for(let M=u.length-1;M>=0;M--){const F=u[M],q=A-F.time;F.time=A,F.t+=q*F.rate,h=Tn()*F.shown,q>=0&&q<.25&&F.t<So[F.id]?T(F):u.splice(M,1)}}function T({x:A,z:M,yaw:F,seed:q,reach:$,arc:O,id:U,t:C,palette:P}){const L=c(A,M),D=(V,Q)=>[A+Math.sin(F+V)*Q,M+Math.cos(F+V)*Q],Y=ge(-.045,-.02,C)*h;if(U!==2){const V=U?-1:1,Q=C<0?.5+C/.074:.5+.5*fn(C/.06),B=.04+.96*ge(.012,So[U]-.004,C),te={x:A,y:L+(U?1.12:1.02),z:M,yaw:F,roll:-.2,pitch:.03,from:-V*O,sweep:2*V*O,lift:.05,seed:q};n.push({palette:P,...te,inner:$*.5,outer:$,tail:.72*ge(.03,.17,C),head:Q,dry:B,power:Y}),n.push({palette:P,...te,y:te.y-.12,inner:$*.7,outer:$*.88,tail:.12+.6*ge(.01,.15,C),head:Q*.94,dry:.22+.78*B,power:Y*.7,seed:q+3.1});const[Me,j]=D(V*O*(2*Q-1),$*.7);Ie(Me,L+1,j,1,.13,.07,15*Y*(1-ge(.02,.15,C)),5);return}const X=C<0?na(1+C/.085)**1.6*.86:.86+.14*fn(C/.03);n.push({palette:P,x:A+Math.sin(F)*.3,y:L+.98,z:M+Math.cos(F)*.3,yaw:F,roll:1.3,inner:$*.5,outer:$*.82,from:1.5,sweep:-2,tail:.12+.75*ge(-.035,.1,C),head:X,dry:.02+.98*ge(.01,.17,C),power:ge(-.045,-.008,C)*h,lift:.06,seed:q});const H=ge(-.004,.092,C);if(H<=0)return;const J=ge(.06,So[2]-.01,C);for(const V of[-1,1]){const Q={x:A,y:L+.2,z:M,yaw:F,from:0,sweep:V*O,head:H,seed:q+V};n.push({palette:P,...Q,inner:$*.55,outer:$,tail:.6*ge(.12,.3,C),dry:.02+.98*J,power:h,lift:.14}),n.push({palette:P,...Q,y:L+.08,inner:$*.3,outer:$*.74,tail:.5*ge(.08,.26,C),head:H*.9,dry:.3+.7*J,power:.6*h,seed:q+5*V})}n.push({palette:P,x:A,y:L+.14,z:M,yaw:F,shape:He.lance,inner:.3,outer:$*1.04,tail:.1+.7*ge(.05,.26,C),head:.3+.7*fn(C/.05),dry:.9*ge(.04,.28,C),power:h,lift:.04,seed:q+9});const[G,ee]=D(0,$*.62);Ie(G,L+.7,ee,1,.16,.07,40*h*(1-ge(.02,.26,C)),7,C)}function E(A,M,F,q){if(!(A.cast>0)||A.dash>0||A.down||A.unseen||!No(A,M)||!M.rig?.trail)return!1;const $=A.combo??0;if($<0||$>2)return!1;const O=A.span||lo[$].time,U=Yo[$].time/O,C=(O-A.cast)*U,P=C-Yo[$].hit;return C<=0||P>=So[$]?!1:(f(q),y=fa(A.id),k(A,M.rig,$,C,P,F,U),!0)}return function(M,F,q){o=0,s++;for(const $ of M){const O=$&&F($.id);if(!O||E($,O,q,M.length*E0))continue;const U=O.rig&&p.get(O.rig);U?.frame===s-1&&O.root.visible&&!$.unseen&&!$.extracted&&R(U)}if(S(q),d.visible=o>0,!o)return 0;d.geometry.setDrawRange(0,o);for(const $ of Object.values(v))$.clearUpdateRanges(),$.addUpdateRange(0,o*$.itemSize),$.needsUpdate=!0;return 1}}function V0(){return{uTime:{value:0},uRiftArcHz:{value:15},uAir:{value:new _(.2,.35,.6)}}}function N0(){const e=[],t=new Do(.014,.145,.88,6,3,!1);t.translate(0,.44,0);const c=t.attributes.position;for(let a=0;a<c.count;a++){const i=c.getX(a),l=c.getY(a),r=c.getZ(a),m=l/.88,x=m>.25&&m<.72?1.12:1,u=m>.72?1-(m-.72)*1.45:1,v=1+.12*Math.sin(Math.atan2(r,i)*3+.6);c.setXYZ(a,i*x*u*v,l,r*x*u*v)}e.push(t.toNonIndexed());const n=new Do(.01,.085,.46,5,1,!1);n.translate(0,.23,0),n.rotateZ(.26),n.rotateY(.8),n.translate(.06,-.02,.03),e.push(n.toNonIndexed());const d=new Do(.008,.07,.36,5,1,!1);d.translate(0,.18,0),d.rotateZ(-.3),d.rotateY(-1.9),d.translate(-.05,-.02,-.04),e.push(d.toNonIndexed());const p=ha(e,!1);for(const a of e)a.dispose();return p.computeVertexNormals(),p}function D0(){const e=[];function t(a,i,l,r){const m=a.index?a.toNonIndexed():a,x=m.attributes.position.count,u=new Float32Array(x*3);for(let v=0;v<x;v++)u[v*3]=i,u[v*3+1]=l,u[v*3+2]=r;return m.setAttribute("color",new ut(u,3)),m}const c=new Do(.017,.019,.92,6,1);c.translate(0,.6,0),e.push(t(c,1,0,0));const n=new Ba(.034,.18,4,1);n.rotateX(Math.PI),n.translate(0,.09,0),e.push(t(n,0,0,1));const d=new ia(.026,0);d.scale(1,1.35,1),d.translate(0,.17,0),e.push(t(d,0,0,1));for(let a=0;a<3;a++){const i=new Za(.008,.21,.056),l=i.attributes.position;for(let r=0;r<l.count;r++){const m=l.getZ(r)>0,x=l.getY(r)>0;l.setY(r,m?x?1.07:.964:x?1.01:.8)}i.translate(0,0,.038),i.rotateY(a*Math.PI*2/3),e.push(t(i,0,1,0))}const p=ha(e,!1);for(const a of e)a.dispose();return p.computeVertexNormals(),p}function H0(){const e=new ia(.11,0),t=e.attributes.position;for(let n=0;n<t.count;n++){const d=t.getX(n),p=t.getY(n),a=t.getZ(n),i=.7+.5*Math.abs(Math.sin(d*19.3+p*31.7+a*13.1));t.setXYZ(n,d*i*.62+p*.18,p*(p>0?2.1:1.15),a*i*.34)}const c=e.toNonIndexed();return e.dispose(),c.computeVertexNormals(),c}function G0(){const e=new Xt(1,1,8,16);e.translate(0,.5,0);const t=e.attributes.position;for(let c=0;c<t.count;c++){const n=t.getX(c),d=t.getY(c),p=n*2,a=.24*Math.max(0,1-p*p*.72);t.setXYZ(c,n,d,a)}return e.computeVertexNormals(),e}function W0(e){return new be({uniforms:{...e},vertexShader:`
attribute vec4 aMeta;
varying vec2 vUv;
varying vec4 vMeta;
void main() {
vUv = uv;
vMeta = aMeta;
mat4 m = modelMatrix * instanceMatrix;
gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0);
}
`,fragmentShader:`
uniform float uTime;
uniform float uRiftArcHz;
varying vec2 vUv;
varying vec4 vMeta;

float hash11(float p) {
p = fract(p * 0.1031);
p *= p + 33.33;
p *= p + p;
return fract(p);
}


float jagged1D(float y, float freq, float seed) {
float t = y * freq;
float i = floor(t);
float f = fract(t);
float a = hash11(i + seed * 19.19) * 2.0 - 1.0;
float b = hash11(i + 1.0 + seed * 19.19) * 2.0 - 1.0;
return mix(a, b, f);
}

void main() {
if (vMeta.x <= 0.01) discard;

float intensity = vMeta.x;
float modeCode = vMeta.y;
float seed = vMeta.z;
float progress = vMeta.w;

float hz = max(1.0, uRiftArcHz);
float snapT = floor(uTime * hz) / hz;
float slowFactor = hz <= 3.5 ? 0.25 : 1.0;
float seedSnap = seed + snapT * 7.31;


float y = (vUv.y - 0.08) / 0.84;
float x = (vUv.x - 0.5) * 2.0;

float yClamped = clamp(y, 0.0, 1.0);
float verticalMask = smoothstep(-0.04, 0.03, y) * smoothstep(1.04, 0.97, y);

float spindle = pow(sin(yClamped * 3.14159265), 0.72) * verticalMask;


float zigMacro = jagged1D(yClamped, 5.0, seed * 1.3 + snapT * 1.7) * 0.16;
float zigMid   = jagged1D(yClamped, 13.0, seedSnap * 1.9 + 3.1) * 0.085;
float zigMicro = jagged1D(yClamped, 29.0, seedSnap * 3.7 + 9.4) * 0.038;
float centerX = (zigMacro + zigMid + zigMicro) * (0.35 + 0.65 * spindle);

float relX = x - centerX;
float sideSign = relX >= 0.0 ? 1.0 : -1.0;


float tooth = jagged1D(yClamped, 17.0, seedSnap * 2.3 + sideSign * 11.7) * 0.12
+ jagged1D(yClamped, 37.0, seedSnap * 4.1 + sideSign * 23.3) * 0.055;

float baseHalfW = modeCode < 0.5 ? 0.14 : (modeCode < 1.5 ? 0.24 : 0.44);
float halfW = max(0.0, spindle * (baseHalfW + tooth * (modeCode < 0.5 ? 0.35 : 0.75)));
float edgeDist = abs(relX) - halfW;


vec3 voidCore   = vec3(0.0275, 0.0157, 0.0784);
vec3 purpleRim  = vec3(0.6588, 0.3333, 1.0000);
vec3 lilacRim   = vec3(0.8471, 0.5882, 1.0000);
vec3 violetRim  = vec3(0.6078, 0.4196, 1.0000);
vec3 amberRim   = vec3(1.0000, 0.7216, 0.3020);
vec3 channelRim = vec3(0.9490, 0.8627, 1.0000);
vec3 whiteHot   = vec3(0.97, 0.90, 1.00);

vec3 primaryLip = purpleRim;
vec3 secondaryLip = lilacRim;
if (modeCode > 1.5 && modeCode < 2.5) {

primaryLip = mix(amberRim, purpleRim, smoothstep(0.05, 0.95, progress));
secondaryLip = mix(violetRim, lilacRim, progress * 0.45);
} else if (modeCode > 3.5 && modeCode < 4.5) {

primaryLip = mix(purpleRim, channelRim, 0.55 + 0.35 * progress);
secondaryLip = lilacRim;
} else if (modeCode > 4.5) {

primaryLip = mix(lilacRim, whiteHot, 0.72);
secondaryLip = purpleRim;
}


float coreMask = smoothstep(0.022, -0.028, edgeDist) * step(0.008, halfW);
vec2 starCell = floor(vec2(relX * 16.0, yClamped * 32.0 - uTime * 0.45 * slowFactor));
float starRnd = hash11(starCell.x * 13.7 + starCell.y * 91.3 + seed);
float starTwinkle = step(0.965, starRnd) * (0.45 + 0.55 * sin(uTime * 6.0 * slowFactor + starRnd * 40.0));
float innerVein = exp(-abs(relX - jagged1D(yClamped, 11.0, seedSnap + 5.2) * halfW * 0.55) * 34.0) * 0.22;
vec3 insideCol = voidCore + violetRim * innerVein * 0.35 + primaryLip * starTwinkle * 0.42;


float flicker = 0.82 + 0.18 * hash11(floor(yClamped * 24.0) + seedSnap * 13.7);
float sharpLip = exp(-abs(edgeDist) * 36.0) * verticalMask * flicker;
float outerLip = exp(-max(edgeDist, 0.0) * 9.5) * smoothstep(-0.08, 0.02, edgeDist) * verticalMask;
float chromaShift = smoothstep(-0.02, 0.10, abs(relX + 0.045 * sideSign) - halfW);

vec3 lipCol = mix(secondaryLip, primaryLip, 0.45 + 0.55 * (1.0 - chromaShift));
lipCol = mix(lipCol, whiteHot, clamp(sharpLip * 0.85, 0.0, 1.0));


float moteGlow = 0.0;
vec3 moteCol = primaryLip;
if (modeCode >= 1.5 && modeCode < 4.5 && edgeDist > 0.015) {
float speed = (modeCode > 3.5 ? 1.15 : 0.72) * slowFactor;
for (int i = 0; i < 6; i++) {
float fi = float(i);
float cyc = fract(hash11(fi * 7.3 + seed) - uTime * speed * (0.7 + 0.45 * hash11(fi + 3.1)));
float my = 0.14 + 0.72 * hash11(fi * 13.1 + seed * 2.1 + floor(uTime * speed * 0.35));
float mSide = mod(fi, 2.0) < 0.5 ? -1.0 : 1.0;
float mx = centerX + mSide * (halfW + 0.05 + cyc * 0.44);
float dMote = length(vec2((x - mx) * 1.15, (y - my) * 2.1));
float mDot = exp(-dMote * 26.0) * sin(cyc * 3.14159265);
moteGlow += mDot;
if (mod(fi, 3.0) < 0.5) moteCol = secondaryLip;
}
}

vec3 col = insideCol;
float coreAlpha = coreMask * (modeCode < 0.5 ? 0.55 : 0.96);
float lipAlpha = clamp((sharpLip * 1.15 + outerLip * 0.52) * intensity, 0.0, 1.0);
float moteAlpha = clamp(moteGlow * 0.85 * intensity, 0.0, 0.92);


float totalAlpha = clamp(max(coreAlpha, max(lipAlpha, moteAlpha)), 0.0, 0.98);
if (totalAlpha <= 0.015) discard;

col = mix(col, lipCol, clamp(lipAlpha * 1.25, 0.0, 1.0));
col += primaryLip * sharpLip * 0.55 * intensity;
col += moteCol * moteGlow * 0.95 * intensity;

if (modeCode > 4.5) {

col = mix(col, whiteHot, clamp(progress * 0.8, 0.0, 0.9));
}

gl_FragColor = vec4(col, totalAlpha);
}
`,transparent:!0,depthWrite:!1,depthTest:!0,side:tt})}function j0(e=512){const t=e*4,c=new Float32Array(t*3),n=new Float32Array(t*2),d=new Float32Array(t*3),p=new Float32Array(t),a=new Uint16Array(e*6);for(let u=0;u<e;u++){const v=u*4,o=v*2;n[o]=0,n[o+1]=0,n[o+2]=0,n[o+3]=1,n[o+4]=1,n[o+5]=0,n[o+6]=1,n[o+7]=1;const h=u*6;a[h]=v,a[h+1]=v+1,a[h+2]=v+2,a[h+3]=v+2,a[h+4]=v+1,a[h+5]=v+3}const i=new Bo,l=new ut(c,3),r=new ut(n,2),m=new ut(d,3),x=new ut(p,1);return l.setUsage(Ce),m.setUsage(Ce),x.setUsage(Ce),i.setAttribute("position",l),i.setAttribute("uv",r),i.setAttribute("aColor",m),i.setAttribute("aAlpha",x),i.setIndex(new ut(a,1)),i.setDrawRange(0,0),i}function X0(e){return new be({uniforms:{...e},vertexShader:`
attribute vec3 aColor;
attribute float aAlpha;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
vUv = uv;
vColor = aColor;
vAlpha = aAlpha;
gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
`,fragmentShader:`
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
if (vAlpha <= 0.01) discard;

float dist = abs(vUv.y - 0.5) * 2.0;
float core = exp(-dist * dist * 14.0);
float halo = pow(max(0.0, 1.0 - dist), 1.65);
vec3 col = mix(vColor, vec3(0.97, 0.90, 1.0), core * 0.82);
float alpha = vAlpha * clamp(core * 0.95 + halo * 0.65, 0.0, 1.0);
if (alpha <= 0.01) discard;
gl_FragColor = vec4(col, alpha);
}
`,transparent:!0,depthWrite:!1,depthTest:!0,blending:ra,side:tt})}const jo=16,Cn=96,Ne=sa.segments,Zo=4,un=jo*(2*Cn+2*Zo+(sa.desktop+2)*Ne),st=[.659,.333,1],St=[.847,.588,1],Y0=[.608,.42,1],hn=[1,.722,.302],xn=[.949,.863,1],vn=[.97,.9,1],B0=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(prefers-reduced-motion: reduce)"):null,Z0=()=>!!B0?.matches,K0=(e,t)=>((Math.round(e*3)*7+Math.round(t*3)*13)%8+8)%8,fs=new da,us=new _,hs=new me,xs=new _,vs=new jt,Pe=new Float32Array((Ne+1)*3),gs=new Float32Array((Zo+1)*3);function Q0(e,t){const c=t.channelerId??t.channeler;if(c!=null&&c>=0&&Array.isArray(e?.fighters))for(let n=0;n<e.fighters.length;n++){const d=e.fighters[n];if(d&&d.id===c&&d.hp>0)return d.unseen?null:d}return e?.p&&e.p.hp>0&&(c==null||c===0||c===e.p.id)?e.p:null}function J0(e,t){const c=new Ka(Va.purple,0,3);t.add(c);const n=G0(),d=new Float32Array(jo*4),p=new ca(d,4);p.setUsage(Ce),n.setAttribute("aMeta",p);const a=W0(e),i=new la(n,a,jo);i.frustumCulled=!1,i.instanceMatrix.setUsage(Ce),i.count=0,i.visible=!1,i.renderOrder=3,i.layers.enable(Yn),t.add(i);const l=j0(un),r=X0(e),m=new gt(l,r);m.frustumCulled=!1,m.visible=!1,m.renderOrder=4,m.layers.enable(Yn),t.add(m);const x=[l.attributes.position,l.attributes.aColor,l.attributes.aAlpha],u=l.attributes.position.array,v=l.attributes.aColor.array,o=l.attributes.aAlpha.array,h=new Map;let s=-1,y=0,f=0,g=.67,w=.74,z=1,b=0,k=0,R=1;function S(A,M,F,q,$,O,U){for(let C=0;C<M;C++){if(y>=un)return;const P=C*3,L=(C+1)*3,D=A[P],Y=A[P+1],X=A[P+2],H=A[L],J=A[L+1],G=A[L+2],ee=H-D,V=J-Y,Q=G-X;let B=V*w-Q*g,te=Q*f-ee*w,Me=ee*g-V*f;const j=Math.hypot(B,te,Me);if(j<1e-5)continue;const je=(C+.5)/M,ve=.45+.65*Math.sin(je*kt),ot=F*ve/j;B*=ot,te*=ot,Me*=ot;const oe=y*4,fe=oe*3,Z=oe*3;u[fe]=D-B,u[fe+1]=Y-te,u[fe+2]=X-Me,u[fe+3]=D+B,u[fe+4]=Y+te,u[fe+5]=X+Me,u[fe+6]=H-B,u[fe+7]=J-te,u[fe+8]=G-Me,u[fe+9]=H+B,u[fe+10]=J+te,u[fe+11]=G+Me;for(let K=0;K<4;K++){const ne=Z+K*3;v[ne]=q,v[ne+1]=$,v[ne+2]=O,o[oe+K]=U}y++}}function T(A,M,F,q,$,O,U=0){if(M<=F||y+O>un)return;let C=0,P=-1;for(let L=0;L<O;L++){const D=We*(L+1)/O,Y=se(D),X=-le(D),H=L+.5<U*O,J=H?xn:$;for(let G=0;G<4;G++){const ee=M+(G%2?F:-F),V=A.x+(G<2?C:Y)*ee,Q=A.z+(G<2?P:X)*ee,B=y*4+G;u[B*3]=V,u[B*3+1]=W(V,Q)+.08,u[B*3+2]=Q,v[B*3]=J[0],v[B*3+1]=J[1],v[B*3+2]=J[2],o[B]=H?.95:q}C=Y,P=X,y++}}function E(A,M,F,q){const $=Z0(),O=Da($);q.uRiftArcHz.value=O,c.intensity=0;let U=1/0;const C=A?.seams;if(!Array.isArray(C)||C.length===0)return i.count=0,i.visible=!1,l.setDrawRange(0,0),m.visible=!1,{riftTears:0,riftArcSegments:0,riftDraws:0,riftVisible:0,riftArcHz:O};M<s-.5&&h.clear(),s=M,F.updateMatrixWorld();const P=F.matrixWorld.elements;f=P[8],g=P[9],w=P[10];const L=Math.atan2(f,w);z=le(L),b=-se(L),k=se(L),R=le(L);const D=En.name==="phone",Y=A.t??M,X=Math.floor(M*O);let H=0;y=0;let J=0;for(let ee=0;ee<C.length;ee++){const V=C[ee];if(!V)continue;const Q=V.index??ee,B=V.state??ye.DORMANT;let te=h.get(Q),Me=1/0;if(!te)te={prevState:B,shutAt:B===ye.SHUT?-1/0:null},h.set(Q,te);else{if(B===ye.SHUT&&te.prevState!==ye.SHUT){const Z=te.prevState===ye.OPEN||te.prevState===ye.CHANNELING||te.prevState===ye.CHARGING;te.shutAt=Z?M:-1/0}else B!==ye.SHUT&&(te.shutAt=null);te.prevState=B}typeof V.shutAge=="number"?Me=V.shutAge:B===ye.SHUT&&te.shutAt!=null&&Number.isFinite(te.shutAt)&&(Me=Math.max(0,M-te.shutAt));const j=Na(V,Y,Me,D);if(!j.visible)continue;const je=W(V.x,V.z),ve=je+.34,ot=Q*3.17+1.1;if(H<jo){us.set(V.x,ve,V.z),vs.set(0,L,0),hs.setFromEuler(vs),xs.set(Math.max(.28,j.width*1.9),Math.max(.32,j.height*1.18),1),fs.compose(us,hs,xs),i.setMatrixAt(H,fs);const Z=H*4;d[Z]=j.intensity,d[Z+1]=j.modeCode,d[Z+2]=ot,d[Z+3]=j.progress,H++}if(B===ye.CHARGING||B===ye.OPEN||B===ye.CHANNELING){const Z=A.p?(V.x-A.p.x)**2+(V.z-A.p.z)**2:0;Z<U&&(U=Z,c.position.set(V.x,ve+j.height*.45,V.z),c.intensity=3*j.width*j.intensity);const K=y,ne=D?Cn/2:Cn;T(V,cn,.1,.54,st,ne,j.channelProgress),B===ye.CHARGING&&!$&&T(V,cn*j.pulseFrac,.08,.32,St,ne),J+=y-K}const oe=X*13.7+Q*41.3,fe=K0(V.x,V.z)*kt/4;if(j.mode==="dormant"&&j.arcCount>0){if(ze(oe,1)<.42){const Z=ve+.22+ze(oe,2)*.45,K=Z+.35+ze(oe,3)*.42,ne=ze(oe,4)<.5?-1:1,Le=V.x+k*.22,ue=V.z+R*.22,Xe=Le+z*ne*.26,we=ue+b*ne*.26;It(Le,Z,ue,Xe,K,we,Ne,.09,oe+5,Pe),S(Pe,Ne,.028,st[0],st[1],st[2],.82)}}else if(j.mode==="charging"){const Z=j.chargeFrac,K=Vo(hn[0],st[0],Z),ne=Vo(hn[1],st[1],Z),Le=Vo(hn[2],st[2],Z);for(let ue=0;ue<j.arcCount;ue++){const Xe=(ue+X%4)%4,we=fe+Xe*kt/2+kt/4,wt=V.x+le(we)*.64,zt=V.z+se(we)*.64,bt=je+.82,Mt=ve+j.height*(.28+.52*ze(oe,ue*7+1)),At=V.x+k*.24+z*(ze(oe,ue*7+2)-.5)*j.width*.45,Yt=V.z+R*.24+b*(ze(oe,ue*7+2)-.5)*j.width*.45;It(At,Mt,Yt,wt,bt,zt,Ne,.16,oe+ue*17.3,Pe);const Ye=ue===j.arcCount-1&&Z>.35;S(Pe,Ne,.036+.016*Z,Ye?St[0]:K,Ye?St[1]:ne,Ye?St[2]:Le,.88+.12*Z)}}else if(j.mode==="open"||j.mode==="channeling"){const Z=j.mode==="channeling";for(let K=0;K<j.arcCount;K++){const ne=oe+K*19.7,Le=K%2===0?1:-1,ue=ve+j.height*(.18+.66*ze(ne,1)),Xe=j.width*.38*Le,we=V.x+k*.24+z*Xe,wt=V.z+R*.24+b*Xe;let zt,bt,Mt;if(K<2){const Ye=fe+(K+(X&3))*kt/2+kt/4;zt=V.x+le(Ye)*.68,Mt=V.z+se(Ye)*.68,bt=je+.78}else{const Ye=.52+.55*ze(ne,2),Bt=ze(ne,3)*We;zt=V.x+le(Bt)*Ye,Mt=V.z+se(Bt)*Ye,bt=ve+j.height*(.12+.76*ze(ne,4))}It(we,ue,wt,zt,bt,Mt,Ne,.2,ne+3.1,Pe);const At=!Z&&K%2===1,Yt=Z?K%2===0?xn:st:At?St:st;if(S(Pe,Ne,Z?.048:.042,Yt[0],Yt[1],Yt[2],.94),!D&&K<2){const Bt=Pe[9],jn=Pe[10],Xn=Pe[11],$a=Bt+(ze(ne,9)-.5)*.78,Ra=jn+(ze(ne,10)-.3)*.62,Ca=Xn+(ze(ne,11)-.5)*.78;It(Bt,jn,Xn,$a,Ra,Ca,Zo,.11,ne+31.4,gs);const sn=Z?St:Y0;S(gs,Zo,.024,sn[0],sn[1],sn[2],.78)}}if(Z&&j.tetherCount>0){const K=Q0(A,V);if(K&&Math.hypot(K.x-V.x,K.z-V.z)<=cn){const Le=K.x,ue=K.z,Xe=W(Le,ue)+1.05;for(let we=0;we<j.tetherCount;we++){const wt=oe+97.1+we*23.3,zt=ve+j.height*(.34+.34*we),bt=V.x+k*.24+z*(we===0?-.22:.22),Mt=V.z+R*.24+b*(we===0?-.22:.22);It(bt,zt,Mt,Le,Xe,ue,Ne,.22,wt,Pe);const At=we===0?xn:St;S(Pe,Ne,.052,At[0],At[1],At[2],.98)}}}}else if(j.mode==="shut_flash"&&j.arcCount>0){const Z=j.progress;for(let K=0;K<j.arcCount;K++){const ne=oe+K*29.1,Le=K*kt+ze(ne,1)*1.4,ue=.72*Z,Xe=V.x+le(Le)*ue,we=V.z+se(Le)*ue,wt=ve+1.05+(ze(ne,2)-.5)*.8*Z;It(Xe,wt,we,V.x,ve+1,V.z,Ne,.14*Z,ne,Pe),S(Pe,Ne,.045*Z,vn[0],vn[1],vn[2],Z)}}}if(i.count=H,i.visible=H>0,H>0&&(i.instanceMatrix.needsUpdate=!0,p.needsUpdate=!0),l.setDrawRange(0,y*6),m.visible=y>0,y>0)for(const ee of x)ee.clearUpdateRanges(),ee.addUpdateRange(0,y*4*ee.itemSize),ee.needsUpdate=!0;const G=(H>0?1:0)+(y>0?1:0);return{riftTears:H,riftArcSegments:y-J,riftDraws:G,riftVisible:H,riftArcHz:O}}return{tearMesh:i,arcMesh:m,update:E}}const ei=new _(0,1,0),ys=new _,ws=new _,zs=new _,bs=new me;function Fo(e,t){const c=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)}function ti(e,t,c,n,d,p){if(p||e.age<0||e.age>=e.life)return;const a=e.age/e.life,i=1-a,l=e.seed??0,r=e.y??n(e.x,e.z)+.76,m=d?6:12,x=m-2,u=Number.isFinite(e.dx)&&Number.isFinite(e.dz)&&Math.hypot(e.dx,e.dz)>.001,v=u?Math.atan2(e.dz,e.dx):0;for(let o=0;o<m;++o){const h=u&&o>=x,s=(Fo(l,o)-.5)*.29,y=u?h?Math.PI+(o===x?-.56:.56):(o/(x-1)-.5)*1.98:o*2*Math.PI/m,f=v+y+s,g=Math.cos(f),w=Math.sin(f),z=(.62+.39*Fo(l,o+24))*(h?.56:1),b=.12+z*a*(1.65-.75*a),k=.34+Fo(l,o+48)*1.06,R=e.x+g*b,S=e.z+w*b,T=n(R,S)+.06,E=r+a*(k-1.03*a),A=z*(1.65-1.5*a);ys.set(R,Math.max(T,E),S),ws.set(g*A,E<=T?0:k-2.06*a,w*A).normalize(),bs.setFromUnitVectors(ei,ws);const M=(d?.2:.15)*i;zs.set(M,(.42+Fo(l,o+72)*.2)*i,M),c(t.flames,ys,bs,zs,i*.96,1,l+o,o%3?0:2)}}const oi=.46,ni=`
attribute vec4 aMeta;
varying vec2 q;varying vec4 m;
void main(){
mat4 at=modelMatrix*instanceMatrix;

vec3 axis=at[1].xyz;float tall=length(axis),wide=length(at[0].xyz);axis/=max(tall,1e-4);
vec3 root=at[3].xyz,eye=normalize(cameraPosition-root);
vec3 side=cross(axis,eye);float seen=length(side);side/=max(seen,1e-3);

vec3 along=normalize(mix(cross(eye,side),axis,smoothstep(.2,.7,seen)));
q=position.xy;m=aMeta;
gl_Position=projectionMatrix*viewMatrix*vec4(root+along*tall*position.y+side*wide*position.x,1.);
}`,si=`
uniform vec3 uAir;varying vec2 q;varying vec4 m;
float hash(float n){return fract(sin(n*127.1+11.7)*43758.5453);}
float hash2(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(hash2(i),hash2(i+vec2(1.,0.)),f.x),mix(hash2(i+vec2(0.,1.)),hash2(i+1.),f.x),f.y);}

float tongue(vec2 p,float id,float seed){
float h=hash(id+seed),turn=(id/8.*2.-1.)*m.w+(hash(id*3.1+seed)-.5)*.34;
float c=cos(turn),s=sin(turn);vec2 u=vec2(c*p.x-s*p.y,s*p.x+c*p.y);
float far=(.4+.6*h)*(1.-.3*abs(id/4.-1.))*m.x;
float x=u.y/max(far,.01);

float wide=(.035+.075*hash(id*7.7+seed))*(.45+1.5*x)*pow(max(1.-x,0.),.62)+.02*smoothstep(.12,.0,abs(x-1.02));
u.x+=(noise(vec2(u.y*7.+id*3.,seed))-.5)*.09*x;
return x<-.1?-1.:wide-abs(u.x);
}
void main(){
float seed=m.z*37.;
vec2 p=vec2(q.x,q.y+.04);
p+=(vec2(noise(p*6.+seed),noise(p*6.+seed+19.))-.5)*.07;
float d=-1.;
for(int i=0;i<9;i++)d=max(d,tongue(p,float(i),seed));

float r=length(vec2(p.x*.9,p.y-.1));
d=max(d,.17*m.x*(.8+.5*noise(p*9.+seed))-r);

for(int i=0;i<6;i++){
float id=float(i)+20.,turn=(hash(id+seed)*2.-1.)*m.w*1.1,far=(.62+.42*hash(id*2.3+seed))*m.x;
vec2 at=vec2(sin(turn),cos(turn))*far;
d=max(d,(.012+.022*hash(id*5.1+seed))*m.x-length((p-at)*vec2(1.,.72)));
}

float hole=noise(p*vec2(9.,7.)+seed*1.7)*.62+noise(p*21.+seed)*.38;
d=min(d,(hole-m.y*1.25+.24*q.y*(1.-m.y))*.2);

float soft=max(.7*length(fwidth(q)),.0015);
float a=smoothstep(-soft*.5,soft,d);
if(a<.02)discard;

float rim=1.-smoothstep(0.,.03,d),wet=noise(p*vec2(16.,11.)-seed);
vec3 col=mix(vec3(.15,.002,.008),vec3(.52,.012,.02),rim*.8+.35*smoothstep(.55,.8,wet));
col*=.55+.75*uAir;
col+=vec3(.5,.03,.02)*smoothstep(.72,.86,wet)*(1.-rim)*.35;
gl_FragColor=vec4(col,a*.96);
}`;function ai(){const e=new Xt(2,1.12);return e.translate(0,.46,0),e}const ii=e=>new be({uniforms:{...e},vertexShader:ni,fragmentShader:si,transparent:!0,depthWrite:!1,side:tt,toneMapped:!1}),ri=new _(0,1,0),eo=new _,Ms=new _,ci=new _,As=new me,ks=e=>e<0?0:e>1?1:e;function Ss({pools:e,push:t},c,n,d,p,a,i,l,r,{rise:m=.8,spread:x=.95,life:u=oi}={}){if(l<0||l>=u)return;const v=1-(1-ks(l/.09))**3,o=ks((l-.17)/(u-.17));eo.set(p,m,a).normalize(),As.setFromUnitVectors(ri,eo);const h=.16*i*(1-Math.exp(-l/.1));Ms.set(c+eo.x*h,n+eo.y*h-1.7*l*l,d+eo.z*h),t(e.splashes,Ms,As,ci.set(.95*i,1.25*i,1),.22+.78*v,o**1.3,r,x)}const Ma=`
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){
vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){return noise(p)*.54+noise(p*2.13+7.7)*.29+noise(p*4.4+3.1)*.17;}`;function li(){const e=new Xt(1,1);return e.translate(0,.5,0),e}const di=()=>new Xt(2,2),pi=`
vec3 tone(float pal,float h){
vec3 rim=pal>1.5?vec3(1.3,.04,.05):pal>.5?vec3(.05,.34,1.5):vec3(1.5,.1,.012);
vec3 body=pal>1.5?vec3(6.,1.2,.3):pal>.5?vec3(.7,3.1,6.6):vec3(6.6,1.55,.1);
vec3 core=pal>1.5?vec3(11.,7.,4.):pal>.5?vec3(5.,9.,11.):vec3(12.,7.4,2.4);
return mix(mix(rim,body,smoothstep(.06,.52,h)),core,smoothstep(.55,.96,h));
}`,yt=4,tn=8;function mi(e){return new be({uniforms:{...e},vertexShader:`
attribute vec4 aMeta;varying vec2 q;varying vec4 vMeta;varying vec2 size;
void main(){
mat4 m=modelMatrix*instanceMatrix;
vec3 axis=m[1].xyz;float tall=length(axis),wide=length(m[0].xyz);axis/=max(tall,1e-4);
vec3 root=m[3].xyz,eye=normalize(cameraPosition-root-axis*tall*.5),side=cross(axis,eye);
float seen=length(side);side/=max(seen,1e-3);
float spark=1.-smoothstep(.24,.34,wide),kind=floor(aMeta.w*.25+.01);

float w=wide*mix(.92,.3,spark);
vec3 at=root+axis*tall*(position.y-.06*spark)+side*position.x*w;
if(kind>.5)at=root+axis*tall*(position.y-.5)+side*position.x*wide;
if(kind>1.5)at=root+(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*(position.y-.5))*wide;
q=vec2(position.x*2.,position.y);vMeta=vec4(aMeta.xyz,aMeta.w-4.*kind);size=vec2(kind>.5?-kind:spark,tall);
gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
}`,fragmentShader:`
uniform float uTime;varying vec2 q;varying vec4 vMeta;varying vec2 size;${Ma}${pi}
void main(){
float t=uTime,seed=vMeta.z*13.7,h;
if(size.x<0.){

float y=q.y*2.-1.;
h=size.x<-1.5?pow(max(1.-dot(vec2(q.x,y),vec2(q.x,y)),0.),2.2):exp(-abs(q.x)*(5.+26.*abs(y)))*(1.-y*y);
if(h*vMeta.x<.004)discard;
gl_FragColor=vec4(tone(vMeta.w,h*(.4+.75*vMeta.y)),h*vMeta.x);
return;
}
if(size.x>.5){
float w=.16+.84*smoothstep(0.,.8,q.y),lead=smoothstep(0.,.78,q.y)*(1.-smoothstep(.84,1.,q.y));
h=exp(-q.x*q.x/(w*w*.11))*lead*(.78+.22*sin(t*41.+seed*5.));
float a=h*vMeta.x;if(a<.004)discard;
gl_FragColor=vec4(tone(vMeta.w,h*(.55+.5*vMeta.y))*(.35+.65*vMeta.y),a);
return;
}

vec2 p=vec2(q.x*.9+seed,q.y*1.35*max(size.y,.6)-t*2.5);
float n=fbm(p*vec2(1.5,1.7)),lick=(noise(vec2(seed,q.y*2.2-t*3.1))-.5)*.9*q.y;
float x=q.x+lick,wide=(.42+.5*sin(min(q.y*2.1,1.5708)))*pow(max(1.-q.y,0.),.62);
float d=1.-abs(x)/max(wide,.02);
d+=(n-.55)*(.55+1.1*q.y);
h=clamp(d*1.15,0.,1.)*smoothstep(0.,.1,q.y);
float a=smoothstep(.02,.32,h)*vMeta.x*(1.-smoothstep(.72,1.,q.y));
if(a<.004)discard;
gl_FragColor=vec4(tone(vMeta.w,h*(.36+.5*vMeta.y)*(1.05-.55*q.y))*.42,a);
}`,transparent:!0,depthWrite:!1,blending:ra,side:tt,toneMapped:!1})}function fi(e){return new be({uniforms:{...e},vertexShader:`
attribute vec4 aMeta;attribute vec3 aColor;varying vec2 q;varying vec4 vMeta;varying vec3 tint;varying float low;
void main(){
mat4 m=modelMatrix*instanceMatrix;
vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
float turn=aMeta.z*6.28,c=cos(turn),s=sin(turn);
q=position.xy;vMeta=aMeta;tint=aColor;
vec2 p=vec2(c*q.x-s*q.y,s*q.x+c*q.y)*vec2(length(m[0].xyz),length(m[1].xyz))*.46;
vec3 at=m[3].xyz+right*p.x+up*p.y;
low=p.y/max(length(m[1].xyz)*.46,.001);
gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
}`,fragmentShader:`
uniform float uTime;uniform vec3 uAir;varying vec2 q;varying vec4 vMeta;varying vec3 tint;varying float low;${Ma}
void main(){
float r=dot(q,q);if(r>1.)discard;
float seed=vMeta.z*19.;
vec2 p=q*1.25+seed;
float warp=noise(p*1.4-uTime*.22),n=fbm(p*1.5+warp*.9+vec2(0.,uTime*.13));
float d=smoothstep(.12,.78,(1.-r)*.72+(n-.5)*1.25);
float a=d*vMeta.x;if(a<.004)discard;

float lit=.42+.42*low+.5*(n-noise(p*1.5+vec2(.24,.34)+warp*.9));
vec3 col=tint*uAir*max(lit,.12)+tint*vMeta.y*(.5+.9*(1.-d));
gl_FragColor=vec4(col,min(a,1.));
}`,transparent:!0,depthWrite:!1,toneMapped:!1})}const co=Math.PI*2,Aa=1,on=2,Nn=new _(0,1,0),_e=new _,ft=new _,Gt=new _,dt=new me,rt={x:0,z:1},po=e=>e<0?0:e>1?1:e,$e=(e,t,c)=>{const n=po((c-e)/(t-e));return n*n*(3-2*n)},Re=(e,t)=>{const c=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)};function mo({pools:e,push:t},c,n,d,p,a,i,l,r,m,x=on){const u=l/r;if(u<0||u>=1)return;const v=(.55+.45*$e(0,.35,u))*i,o=1-u*u,h=.5*Math.sin(m*9),s=(y,f,g,w,z)=>{dt.setFromUnitVectors(Nn,ft.set(y,f,g).normalize()),t(e.flames,_e.set(c,n,d),dt,Gt.set(z*(1-.6*u)*i,w*v,1),o,1,m,x+yt)};s(-a,h,p,2.5,.26),s(-a*.4+p,.75-h,p*.4+a,1.35,.17),s(p,-.7-h,a,1.1,.14),t(e.flames,_e.set(c,n,d),dt.identity(),Gt.set(.8*v,1,1),o*.5,.15,m,x+tn)}function ui({pools:e,push:t},c,n,d,p){const a=c.age/p;if(a<0||a>=1)return;const i=c.dx||0,l=c.dz||0,r=c.sweep??0,m=c.seed??0;r?ft.set(l*r+i*.3,.28*(Re(m,1)-.4),-i*r+l*.3):ft.set(i*.62,-.78,l*.62),dt.setFromUnitVectors(Nn,ft.normalize());const x=1-(1-a)**3,u=1-a*a;for(let v=0;v<3;v++){const o=(v?1.5+.7*Re(m,v+5):2.9)*d,h=(.18+.75*x)*d*(v?.7:.5),s=v?(v-1.5)*.36*d:0;_e.set(c.x+ft.x*h,n+ft.y*h+s,c.z+ft.z*h),t(e.flames,_e,dt,Gt.set((v?.24:.42)*d*u,o*(.45+.55*x),1),1-.6*a,1-.45*a,m+v,on+yt)}}function Fs({pools:e,push:t,height:c},n,d,p,a,i){const l=n.age/n.life,r=i?0:Math.atan2(rt.x,rt.z);for(let m=0;m<p;m++){const x=i?Re(n.seed,m)*co:r+(Re(n.seed,m)-.5)*1.1,u=a*(.15+(.35+.65*Re(n.seed,m+20))*(1-(1-l)**2.6)),v=(.3+.34*Re(n.seed,m+40))*(.6+1.5*l);_e.set(n.x+Math.sin(x)*u,d+(Re(n.seed,m+60)-.4)*.5-.34*l*l,n.z+Math.cos(x)*u),!(_e.y<c(_e.x,_e.z)+.1)&&t(e.puffs,_e,dt.identity(),Gt.set(v*1.25,v,v),.72*$e(0,.08,l)*(1-$e(.2,1,l)),.05*(1-l),Re(n.seed,m+80),0,.62,.02,.03)}}const hi=[.72,1,1.12];function Ts(e,t){if(t.calm<1)return;const c=Math.min(3,Math.max(1,Math.round(e.force??1))),n=e.y??t.height(e.x,e.z)+1.05,d=e.dx||0,p=e.dz||0,a=e.kind==="magic"&&e.team===t.team?Aa:on,i=e.seed??0;Oa({kx:d,kz:p,sweep:.55*(e.sweep??0)},rt);const l=(e.slide??.15)*(1-Math.exp(-11*e.age)),r=e.x+d*l,m=e.z+p*l;if(e.type==="burst"){mo(t,e.x,n,e.z,.6,.8,1.35,e.age,.2,i,a);const x=Math.atan2(rt.x,rt.z);for(let u=0;u<3;u++){const v=x+(u?(u-1.5)*2.9:0),o=Math.sin(v),h=Math.cos(v);Ss(t,r+o*.2,n-.1,m+h*.2,o,h,u?.95:1.45,e.age-.02*u,Re(i,u+3),{rise:u?1.5:.75,life:.56})}Fs(t,e,n-.1,12,1.25,!0),Ie(e.x,n,e.z,1,.16,.08,26*(1-po(e.age/.24)),5,xt(e));return}mo(t,e.x-d*.24,n,e.z-p*.24,d,p,.5+.13*c,e.age,.13,i,a),e.kind==="steel"&&ui(t,e,n,.82+.14*c,.15),Ss(t,r+rt.x*.34,n-.02,m+rt.z*.34,rt.x,rt.z,hi[c-1]*(e.player?.8:1),e.age,Re(i,2)),Fs(t,e,n,3+c,.6+.2*c,!1),Ie(e.x,n,e.z,1,.3,.14,(9+4*c)*(1-po(e.age/.12)),4,xt(e))}const xi={mine:vt.crimson},Dn=(e,t)=>e.team==null?xi.mine:e.team===t?vt.friendly:vt.hostile;function vi(e,{strokes:t,height:c,team:n,calm:d}){const p=e.age/e.life,a=Math.atan2(e.dx,e.dz),i=1,l={x:e.x,y:c(e.x,e.z)+.95,z:e.z,yaw:a,roll:-.16,from:-i*1.047,sweep:i*2.094,lift:.06,head:.45+.55*$e(0,.16,p),palette:Dn(e,n),power:.8*d,seed:(e.seed??0)%7};t.push({...l,inner:e.r*.46,outer:e.r,tail:.7*$e(.2,.9,p),dry:.04+.96*$e(.12,.97,p)}),t.push({...l,y:l.y-.2,inner:e.r*.62,outer:e.r*.84,tail:.6*$e(.1,.8,p),dry:.28+.72*$e(.1,.9,p),seed:l.seed+4}),Ie(e.x+e.dx*e.r*.6,l.y,e.z+e.dz*e.r*.6,1,.14,.07,18*d*(1-$e(.1,.6,p)),5,xt(e))}function gi(e,{strokes:t,height:c,team:n,calm:d}){if(e.age>=.32)return;const p=1-(1-po(e.age/.12))**2,a=e.r*(.45+.55*p);t.push({x:e.x,y:c(e.x,e.z)+.06,z:e.z,shape:He.ring,inner:a*.8,outer:a,sweep:co,dry:.08+.92*$e(.1,1,e.age/.32),power:d,palette:Dn(e,n),seed:(e.seed??0)%7})}function yi(e,t){const{pools:c,push:n,strokes:d,height:p,team:a,calm:i}=t,l=e.age/e.life,r=p(e.x,e.z),m=Dn(e,a),x=m===vt.friendly;d.push({x:e.x,y:r+.07,z:e.z,shape:He.ring,inner:e.r*.6,outer:e.r,sweep:co,dry:.1+.9*$e(.05,.7,l),power:i,palette:m,seed:2});const u=e.r*(1+.55*(1-(1-l)**3));d.push({x:e.x,y:r+.12,z:e.z,shape:He.ring,inner:u*.92,outer:u,sweep:co,dry:.15+.85*$e(.05,.8,l),power:i,palette:m,seed:5}),Ie(e.x,r+.9,e.z,x?.2:1,x?.5:.14,x?1:.12,46*i*(1-$e(0,.6,l)),7,xt(e));for(let v=0;v<16;v++){const o=po((e.age-.09*Re(e.seed??0,v))/.36);if(o<=0||o>=1)continue;const h=v*2.4,s=e.r*.92*Math.sqrt((v+.4)/16);dt.setFromUnitVectors(Nn,ft.set(Math.sin(h)*.16,1,Math.cos(h)*.16).normalize());const y=(.9+1.5*Re(e.seed??0,v+20))*(1-.5*o);_e.set(e.x+Math.sin(h)*s,r+y*.5+.7*o,e.z+Math.cos(h)*s),n(c.flames,_e,dt,Gt.set(.42*(1-o),y,1),(1-o)*i,1,v,(x?Aa:on)+yt)}for(let v=0;v<12;v++){const o=(v+Re(e.seed??0,v+50))*co/12,h=e.r*(.6+.75*Math.sqrt(l)),s=(.7+.6*Re(e.seed??0,v+60))*(.6+l);_e.set(e.x+Math.sin(o)*h,r+.18+.5*l,e.z+Math.cos(o)*h),n(c.puffs,_e,dt.identity(),Gt.set(s*1.3,s*.8,s),$e(0,.08,l)*(1-$e(.2,1,l))*.55,.3*(1-l)**3,Re(e.seed??0,v+70),0,.5,.38,.4)}}const Ct=(e,t,c)=>{const n=ht((c-e)/(t-e));return n*n*(3-2*n)},ae=new _,de=new me,pe=new _,Ko=new jt,vo=new _(0,1,0),et=new _;function wi(e,t,c){if(!e.hp||e.cast<=0||e.dash>0||_n?.matches||e.heroId&&e.heroId!=="rook"||e.fired!==void 0||e.loosed!==void 0)return;const n=e.combo??0;if(n>2)return;const d=e.rookCut??lo[n],a=((e.span||d.time)-e.cast-d.hit)/(d.scale??1);if(a<-.03)return;const i=n===2,l=i?26:13,r=W(e.x,e.z),m=e.aim??e.yaw??0,x=e.sightAlpha??1,u=Math.round((e.gap??0)*100)+n*19;for(let v=0;v<l;v++){const o=(v+.5)/l,h=i?v%2?1:-1:n===1?-1:1,s=a-(i?.085*o:(o-.5)*.074)-.02*I(u,v),y=.16+.17*I(u+1,v),f=s/y;if(f<=0||f>=1)continue;const g=m+h*d.arc*(i?o:2*o-1),w=d.reach*(.8+.2*I(u+2,v)),z=(i?5.4:6.6)*(.5+.7*I(u+3,v)),b=z*y*(f-.38*f*f),k=.5*b,R=le(g)*h,S=-se(g)*h,T=se(g),E=le(g),A=i?1.6+2.6*I(u+4,v):.5+1.5*I(u+4,v),M=f*y,F=e.x+T*(w+k)+R*b,q=e.z+E*(w+k)+S*b,$=r+(i?.16:.96)+A*M-6.5*M*M;et.set(R+T*.5,(A-13*M)/z,S+E*.5).normalize(),ae.set(F,Math.max(W(F,q)+.05,$),q);const O=(.13+.09*I(u+5,v))*(1-f*.5);c(t.flames,ae,de.setFromUnitVectors(vo,et),pe.set(O,(.3+.34*I(u+6,v))*(1-f*.55),O),(1-f*f)*x,1-.5*f,u+v,2)}}function zi(e,t,c){const n=e.age,d=W(e.x,e.z),p=e.r??.95;if(n<.48){const a=n/.48;for(let i=0;i<18;i++){const l=i*We/18+I(e.seed,i+90)*.5,r=p*(.25+1.35*Math.sqrt(a))*(.65+.5*I(e.seed,i+110)),m=e.x+le(l)*r,x=e.z+se(l)*r,u=d+.14+(1.35*a-1.25*a*a)*(.7+.5*I(e.seed,i+130));et.set(le(l)*.55,.85-a*.9,se(l)*.55).normalize(),de.setFromUnitVectors(vo,et),ae.set(m,Math.max(W(m,x)+.06,u),x),pe.set(.14*(1-a*.4),(.46+.34*I(e.seed,i+150))*(1-a*.4),.14*(1-a*.4)),c(t.flames,ae,de,pe,(1-a)*.96,1,e.seed+i,i%2?2:0)}}if(n<.72){const a=n/.72;for(let i=0;i<12;i++){const l=i*We/12+I(e.seed,i+180)*.4,r=p*(.3+1.15*Math.sqrt(a)),m=e.x+le(l)*r,x=e.z+se(l)*r,u=W(m,x);if(u<d-1.2)continue;const v=(.58+.48*I(e.seed,i+200))*(.45+.95*a);ae.set(m,u+.16+.55*a,x),de.identity(),pe.set(v*1.15,v*.75,v*1.15);const o=Ct(0,.12,a)*(1-Ct(.35,1,a))*.48;c(t.puffs,ae,de,pe,o,.2*(1-a),I(e.seed,i+950),0,.46,.36,.34)}}}function bi(e,{pools:t,push:c,strokes:n,calm:d}){const p=e.scale??1,a=e.reach??2.7,i=e.dx??0,l=e.dz??1,r=e.seed??0,m=ht(e.age/e.life),x=W(e.x,e.z)+.92,u=Math.atan2(i,l),v=ht(e.age/(.1*p))**.7,o=Ct(.07*p,e.life,e.age),h=Ct(.09*p,e.life,e.age),s={x:e.x,z:e.z,yaw:u,shape:He.lance,seed:r%7,power:d};n.push({...s,y:x,inner:.3,outer:a*1.08,tail:.7*o,head:v,dry:.02+.98*h}),n.push({...s,y:x+.02,roll:1.35,inner:.24,outer:a*1.04,tail:.75*o,head:v,dry:.1+.9*h,seed:s.seed+3}),n.push({...s,y:x-.84,inner:.42,outer:a,tail:.8*o,head:v*.95,dry:.3+.7*h,power:.6*d,seed:s.seed+5});const y=a*v;Ie(e.x+i*y*.8,x,e.z+l*y*.8,1,.16,.08,26*d*(1-Ct(.1,.8,m)),6,xt(e)),mo({pools:t,push:c},e.x+i*a,x,e.z+l*a,i,l,.75*d,e.age-.08*p,.14,r);for(let f=0;f<24;f++){const g=.1*p*I(r,f),w=.14+.16*I(r,f+30),z=(e.age-g)/w;if(z<=0||z>=1)continue;const b=a*(g/(.1*p))**.7,k=(f%2?1:-1)*(.08+(.3+.9*I(r,f+60))*z),R=b+(1.1+1.6*I(r,f+90))*z*w*4,S=.4+1.5*I(r,f+120),T=e.x+i*R-l*k,E=e.z+l*R+i*k;et.set(i-l*k*.7,S*.4-1.3*z,l+i*k*.7).normalize(),ae.set(T,Math.max(W(T,E)+.05,x+(I(r,f+150)-.4)*.4+S*z*w-4*(z*w)**2),E),c(t.flames,ae,de.setFromUnitVectors(vo,et),pe.set(.15*(1-.5*z),(.4+.4*I(r,f+180))*(1-.6*z),1),1-z*z,1-.5*z,r+f,2)}for(let f=0;f<9;f++){const g=a*(.05+.85*f/9)*Math.min(1,m*2.4),w=(I(r,f+200)-.5)*.5,z=(.6+.5*I(r,f+220))*(.5+1.1*m),b=e.x+i*g-l*w,k=e.z+l*g+i*w;c(t.puffs,ae.set(b,W(b,k)+.2+.4*m,k),de.identity(),pe.set(z*1.3,z*.8,z),.5*Ct(0,.1,m)*(1-Ct(.3,1,m)),.1*(1-m),I(r,f+240),0,.5,.42,.4)}}function Mi(e,t,c){const n=ht(e.age/e.life),d=W(e.x,e.z),p=1-n;for(let a=0;a<18;a++){const i=a*We/18+I(e.seed,a)*.45,l=.22+(1.45+1.15*I(e.seed,a+20))*Math.sqrt(n),r=e.x+le(i)*l,m=e.z+se(i)*l,x=Math.max(W(r,m)+.08,d+.72+(1.4*n-1.6*n*n)*(.6+.6*I(e.seed,a+40))),u=(.58+.52*I(e.seed,a+60))*p;ae.set(r,x,m),Ko.set(n*12+a,i+n*8,n*10),de.setFromEuler(Ko),pe.set(u*.65,u*1.65,u*.65),c(t.shards,ae,de,pe,p*.96,.85,0,0,.38,.88,1)}for(let a=0;a<22;a++){const i=a*We/22+n*2.2+I(e.seed,a+80)*.3,l=.18+(1.35+.95*I(e.seed,a+100))*Math.sqrt(n);et.set(le(i+1.2)*.45,.9,se(i+1.2)*.45).normalize(),de.setFromUnitVectors(vo,et),ae.set(e.x+le(i)*l,d+.32+n*1.55+.3*I(e.seed,a+120),e.z+se(i)*l);const r=(.18+.14*I(e.seed,a+140))*p;pe.set(r,r*2.6,r),c(t.flames,ae,de,pe,p*.96,1,e.seed+a,1)}for(let a=0;a<10;a++){const i=a*We/10+n*.9,l=.25+1.35*Math.sqrt(n),r=(.52+.45*I(e.seed,a+160))*(.45+.95*n);ae.set(e.x+le(i)*l,d+.35+.65*n,e.z+se(i)*l),de.identity(),pe.set(r*1.2,r*.85,r*1.2),c(t.puffs,ae,de,pe,p*.45,.65,I(e.seed,a+950),0,.44,.88,1)}}function $s(e,t,c){const n=ht(e.age/e.life),d=1-n,p=e.y!=null?e.y:W(e.x,e.z)+.78;if(e.type==="flake"){mo({pools:t,push:c},e.x,p,e.z,e.dx||0,e.dz||1,.5,e.age,.12,e.seed,1),Ie(e.x,p,e.z,.25,.65,1,9*(1-ht(n*2)),4,xt(e));for(let r=0;r<8;r++){const m=r*We/8+I(e.seed,r)*.4,x=.14+.65*Math.sqrt(n);ae.set(e.x+le(m)*x,p+se(m)*x*.45,e.z+se(m)*x),de.identity(),pe.set(.16*d,.38*d,.16*d),c(t.flames,ae,de,pe,d*.95,1,e.seed+r,1)}return}const a=e.kind==="shatter"?1.85:e.kind==="freeze"?1.45:1;mo({pools:t,push:c},e.x,p,e.z,e.dx||0,e.dz||1,.75*a,e.age,.18,e.seed,1),Ie(e.x,p,e.z,.25,.65,1,13*a*(1-ht(n*2.2)),4.5,xt(e));const i=Math.round(12*a);for(let r=0;r<i;r++){const m=r*We/i+I(e.seed,r)*.55,x=(.18+1.35*Math.sqrt(n))*a*(.65+.5*I(e.seed,r+30)),u=e.x+le(m)*x,v=e.z+se(m)*x,o=Math.max(W(u,v)+.06,p+(1.15*n-1.45*n*n)*a+(I(e.seed,r+50)-.5)*.45),h=(.48+.46*I(e.seed,r+70))*a*.75*d;ae.set(u,o,v),Ko.set(n*14+r,m+n*9,n*11),de.setFromEuler(Ko),pe.set(h*.65,h*1.5,h*.65),c(t.shards,ae,de,pe,d*.96,.85,0,0,.4,.88,1)}const l=Math.round(10*a);for(let r=0;r<l;r++){const m=r*We/l+I(e.seed,r+100)*.6,x=(.2+1.15*Math.sqrt(n))*a;ae.set(e.x+le(m)*x,p+.25+.85*n,e.z+se(m)*x),de.identity(),pe.set(.15*d,.42*a*d,.15*d),c(t.flames,ae,de,pe,d*.95,1,e.seed+r,1)}}function Rs(e,t,c){if(e.type!=="burst")return ti(e,t,c,W,En.name==="phone",_n?.matches);const n=ht(e.age/e.life),d=1-n,p=e.y!=null?e.y:W(e.x,e.z)+.76,a=18;for(let i=0;i<a;i++){const l=i*We/a+I(e.seed,i)*.55,r=(.22+1.25*Math.sqrt(n))*(.6+.55*I(e.seed,i+25)),m=e.x+le(l)*r,x=e.z+se(l)*r,u=Math.max(W(m,x)+.06,p+(.95*n-1.35*n*n)+(I(e.seed,i+45)-.5)*.35);et.set(le(l),.35-n*.8,se(l)).normalize(),de.setFromUnitVectors(vo,et),ae.set(m,u,x),pe.set(.13*d,(.42+.28*I(e.seed,i+65))*d,.13*d),c(t.flames,ae,de,pe,d*.96,1,e.seed+i,i%3===0?0:2)}}const Hn=`
attribute vec4 aMeta;
#ifdef TINT
attribute vec3 aColor;varying vec3 tint;
#endif
#ifdef PARTS
attribute vec3 color;varying vec3 part;
#endif
varying vec3 n,at,own;varying vec4 meta;
void main(){
#ifdef TINT
tint=aColor;
#endif
#ifdef PARTS
part=color;
#endif
mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);
meta=aMeta;own=position;at=w.xyz;n=normalize(mat3(m)*normal);
gl_Position=projectionMatrix*viewMatrix*w;
}`,Gn=`
uniform float uTime;uniform vec3 uAir;
varying vec3 n,at,own;varying vec4 meta;
const vec3 MOON=vec3(-.478,.765,-.43);
float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
`,Ai=e=>new be({uniforms:{...e},vertexShader:Hn,transparent:!0,depthWrite:!0,toneMapped:!1,fragmentShader:Gn+`
void main(){
if(meta.x<=.01)discard;
vec3 N=normalize(n),V=normalize(cameraPosition-at);
float h=clamp(own.y,0.,1.),seen=max(dot(N,V),0.),rim=pow(max(1.-seen,0.),2.6);
float moon=max(dot(N,MOON),0.),shine=pow(max(dot(reflect(-MOON,N),V),0.),46.);

vec3 deep=own*vec3(9.,3.4,9.)-V*.5;
float cloud=noise(deep*1.7),crack=1.-smoothstep(0.,.05,abs(noise(deep*2.6+4.)-.5));
float frost=smoothstep(.5,1.05,N.y*.6+cloud*.6+h*.18);
vec3 col=mix(vec3(.002,.018,.085),vec3(.014,.17,.5),(.1+.6*cloud)*(.35+.85*h));
col+=vec3(.05,.33,.7)*(crack*.55+.2*(1.-h)*(1.-h))+uAir*.3*moon;
col=mix(col,vec3(.36,.6,.84)*(.1+.6*moon+uAir),frost*.7);
col+=vec3(.26,.8,1.4)*rim*.75+vec3(2.6,3.2,3.8)*shine;
col+=vec3(.4,1.5,2.9)*meta.y*(.3+.8*h+crack);
col*=mix(.4,1.,smoothstep(0.,.16,h));
gl_FragColor=vec4(col,meta.x*(.8+.2*rim));
}`}),ki=e=>new be({uniforms:{...e},vertexShader:Hn,defines:{TINT:1},transparent:!0,depthWrite:!0,toneMapped:!1,fragmentShader:"varying vec3 tint;"+Gn+`
void main(){
if(meta.x<=.01)discard;
vec3 N=normalize(n),V=normalize(cameraPosition-at);
float rim=pow(max(1.-max(dot(N,V),0.),0.),2.2),moon=max(dot(N,MOON),0.),shine=pow(max(dot(reflect(-MOON,N),V),0.),30.);
vec3 col=tint*(.1+.5*moon+uAir*.4)+tint*rim*1.5+vec3(2.6,3.2,3.8)*shine+tint*meta.y*.5;
gl_FragColor=vec4(col,meta.x);
}`}),Si=e=>new be({uniforms:{...e},vertexShader:Hn,defines:{PARTS:1},transparent:!0,depthWrite:!0,toneMapped:!1,fragmentShader:"varying vec3 part;"+Gn+`
void main(){
if(meta.x<=.01)discard;
vec3 N=normalize(n),V=normalize(cameraPosition-at);
float moon=max(dot(N,MOON),0.),shine=pow(max(dot(reflect(-MOON,N),V),0.),24.),rim=pow(max(1.-max(dot(N,V),0.),0.),3.);
float beat=.8+.2*sin(uTime*30.+meta.z*17.);
vec3 sky=uAir*(.55+.45*N.y)+vec3(.3,.34,.42)*moon;
vec3 wood=vec3(.2,.115,.06)*sky*2.4+vec3(1.3,.22,.02)*meta.y*smoothstep(.62,.1,own.y);
vec3 feather=vec3(.32,.055,.04)*sky*2.6+vec3(.5,.1,.02)*meta.y;
vec3 head=vec3(.2,.215,.24)*sky*1.5+vec3(1.1)*shine+vec3(7.,1.9,.2)*meta.y*beat;
gl_FragColor=vec4(wood*part.r+feather*part.g+head*part.b+uAir*rim*.5,meta.x);
}`}),Fi=new da;function Lt(e,t,c,{coloured:n=!1,order:d=1}={}){const p=r=>new ca(new Float32Array(c*r),r).setUsage(Ce),a=p(4),i=n?p(3):null;e.setAttribute("aMeta",a),i&&e.setAttribute("aColor",i);const l=new la(e,t,c);return l.frustumCulled=!1,l.instanceMatrix.setUsage(Ce),l.renderOrder=d,l.count=0,{mesh:l,metaAttr:a,colorAttr:i,max:c,n:0}}function Ue(e,t,c,n,d,p,a,i,l=1,r=1,m=1){const x=e.n;x>=e.max||!Number.isFinite(d+p+a+t.x+t.y+t.z+n.x+n.y+c.w)||(e.n=x+1,e.mesh.setMatrixAt(x,Fi.compose(t,c,n)),e.metaAttr.setXYZW(x,d,p,a,i),e.colorAttr?.setXYZ(x,l,r,m))}function Ti(e){const{mesh:t,n:c}=e;if(t.count=c,t.visible=c>0,!!c)for(const n of[t.instanceMatrix,e.metaAttr,e.colorAttr])n&&(n.clearUpdateRanges(),n.addUpdateRange(0,c*n.itemSize),n.needsUpdate=!0)}const Ee={circle:0,cone:1,line:2,ring:3,runes:4,frost:6,print:8},$i=.7,Ri=.05,To=15,Ci=`
attribute vec4 place;
attribute vec4 dims;
attribute vec4 look;
attribute vec3 tint;
varying vec2 p;varying vec4 size;varying vec4 kind;varying vec3 hue;
void main(){
bool print=look.x>7.5;
p=look.x>1.5&&look.x<2.5?vec2(position.x*.7,(position.y*.5+.5)*(dims.y+.9)-.3):print?position.xy*dims.x*vec2(.8,1.45*dims.y):position.xy*(dims.x*1.22+.3);
float s=sin(place.w),c=cos(place.w);
vec4 view=viewMatrix*vec4(place.x+c*p.x+s*p.y,place.y,place.z-s*p.x+c*p.y,1.);
gl_Position=projectionMatrix*view;
vec4 near=projectionMatrix*vec4(view.xyz*(1.-(print?${Ri.toFixed(2)}:${$i.toFixed(2)})/max(length(view.xyz),1.)),1.);
gl_Position.z=near.z/near.w*gl_Position.w;
size=dims;kind=look;hue=tint;
}`,qi=`
uniform float uTime;
varying vec2 p;varying vec4 size;varying vec4 kind;varying vec3 hue;
const float TAU=6.2831853;
const vec3 IVORY=vec3(3.3,2.5,1.7);
float hash(vec2 q){vec3 a=fract(vec3(q.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 q){
vec2 i=floor(q),f=fract(q);f*=f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 q){return noise(q)*.54+noise(q*2.13+7.7)*.29+noise(q*4.4+3.1)*.17;}

float veins(vec2 q){float a=abs(noise(q)-.5),b=abs(noise(q*2.3+9.)-.5);return 1.-smoothstep(0.,.075,min(a,b*1.4));}
float px;
float line(float s,float w){return 1.-smoothstep(w,w+px*1.4,abs(s));}
float inner(float s){return smoothstep(px,-px,s);}

float seg(vec2 q,vec2 a,vec2 b){vec2 d=b-a,e=q-a;return length(e-d*clamp(dot(e,d)/dot(d,d),0.,1.));}


float boot(vec2 q){
float ball=length((q-vec2(.03,.4))/vec2(.4,.62)),heel=length((q+vec2(0.,.74))/vec2(.31,.36));
return 1.-smoothstep(.62,1.12,min(ball,heel)+(noise(q*5.+size.w*7.)-.5)*.3);
}


vec4 warn(float s,float f,float along){
float t=size.z,late=smoothstep(.76,.88,t),in1=inner(s),deep=exp(min(s,0.)*2.7),on=step(.5,kind.w);
float flow=fbm(vec2(along*2.6,f*size.x*1.5-uTime*.9)),grit=noise(p*7.);
float lit=in1*(.04+.52*deep*deep*(.35+1.1*flow));
float full=in1*smoothstep(px,-px,(f-t)*size.x)*on;
float wave=in1*exp(-abs(f-t)*size.x*(f<t?3.2:16.))*on;
lit+=full*(.1+.26*flow*flow)+wave*(.45+.5*grit);
float rim=line(s+.022,.016),glow=exp(-max(s,0.)*9.)*(1.-in1)*.3;
vec3 light=hue*(lit*(1.+.8*late)+glow*(1.+late))+mix(hue*2.7,IVORY,late*.8)*rim*(.8+.3*sin(uTime*7.+along*3.)*(1.-late));
float cover=in1*(.36+.26*deep+.08*full)+rim*.7+glow*.5;
return vec4(light,cover);
}
void main(){
float d=length(p),a=atan(p.x,p.y),r=size.x,seed=size.w,gone=kind.z;px=fwidth(d);
vec4 o=vec4(0.);
if(kind.x<.5){
o=warn(d-r,d/r,a);

float q=mod(a+.7854,1.5708)-.7854;vec2 e=vec2(sin(q),cos(q))*d;
float tip=max(abs(e.x)*1.7-(e.y-r*.84)*.62,abs(e.y-r*.95)-r*.11);
o.rgb+=mix(hue*2.2,IVORY,smoothstep(.76,.88,size.z))*inner(tip)*.8;o.a=max(o.a,inner(tip)*.7);
o.rgb+=hue*exp(-d*d*40.)*.9;
}else if(kind.x<1.5){
float side=abs(a)-size.y,s=max(d-r,side>1.5708?d:d*sin(side));
o=warn(s,d/r,a);
if(kind.w<-.3||kind.w>1.3){

float k=clamp(floor(a/.6283+.5),-1.,1.)*.6283;vec2 e=vec2(sin(a-k),cos(a-k))*d;e.x=abs(e.x);
float m=seg(e,vec2(.12,.68)*r,vec2(0.,.89)*r),dark=line(m,.05*r),bright=line(m,.022*r);
o.rgb=mix(o.rgb*(1.-dark*.8),IVORY,bright);o.a=max(o.a,dark*.85);
}
}else if(kind.x<2.5){

float x=abs(p.x),y=p.y,len=size.y,t=size.z,late=smoothstep(.76,.88,t);px=fwidth(p.y)+fwidth(p.x);
float on=smoothstep(-.02,.12,y)*(1.-smoothstep(len-.5,len,y));
float dash=smoothstep(.0,.08,abs(fract(y/.3-uTime*1.6)-.5)-.2);
float fill=smoothstep(.06,-.06,y-t*len)*kind.w;
float core=1.-smoothstep(.014,.014+px,x),halo=exp(-x*11.);
o.rgb=hue*on*(core*(1.1*(1.-dash)+2.2*fill)+halo*(.16+.4*fill))+mix(hue,IVORY,late)*on*core*fill*late;
float head=max(x*1.5-(t*len-y)*.75,y-t*len);
o.rgb+=mix(hue*2.4,IVORY,late)*smoothstep(.02,-.02,head)*smoothstep(-.24,-.2,y-t*len)*on*kind.w;
o.a=on*(exp(-x*16.)*.45+core*.3);
}else if(kind.x<3.5){

float turn=a*3.+uTime*.35,gap=smoothstep(.07,.13,abs(fract(turn/TAU)-.5));
float ring,band,core=0.,soft=exp(-abs(d-r)*(d<r?8.:17.));


if(size.z>.5){
float q=mod(a+.7854+uTime*.35,1.5708)-.7854;vec2 e=vec2(sin(q),cos(q))*d;
float tip=max(abs(e.x)*1.5+(e.y-r-.2)*.8,r+.03-e.y);
ring=max(line(d-r,.03),inner(tip));band=max(line(d-r,.08),inner(tip-.03));core=line(d-r,.012);
soft+=inner(d-r)*(.35+.5*d/r);
}else{ring=line(d-r,.026)*gap;band=line(d-r,.07)*gap;}
o.rgb=hue*(ring*1.8+soft*.18)+IVORY*core*.3;o.a=max(ring*.95,band*.8)+soft*.2;
if(kind.w>.5){float g=line(d-r-.09,.008)*(.55+.45*sin(a*2.+uTime*5.));o.rgb+=IVORY*.26*g+IVORY*.02*exp(-abs(d-r-.09)*9.);o.a=max(o.a,g*.5);}
}else if(kind.x<4.5){

float beat=size.z,low=r*(.72+.05*beat),mid=(r+low)*.5,high=(r-low);
float rings=line(d-r,.016)+line(d-low,.01)*.8,soft=exp(-abs(d-r)*7.)*.24+exp(-abs(d-low)*9.)*.16;
float n=floor(r*9.),c=(a/TAU+.5+uTime*.012)*n,id=floor(c);
vec2 g=vec2((fract(c)-.5)*TAU*mid/n,(d-mid)/high*.2);
float h0=hash(vec2(id,seed)),h1=hash(vec2(id,seed+4.)),h2=hash(vec2(id,seed+9.));
float sign_=min(seg(g,vec2(0.,-.06),vec2(0.,.06)),min(seg(g,vec2(0.,mix(-.05,.05,h0)),vec2(.045*(h1>.5?1.:-1.),mix(-.06,.06,h2))),seg(g,vec2(-.04,mix(-.06,.06,h1)),vec2(.03,mix(-.06,.06,h0)))));
float glyph=line(sign_,.006)*step(.18,h1)*(.45+.55*sin(uTime*1.3+id*1.7)*.5+.3);
o.rgb=hue*(rings*1.3+soft+glyph*1.2*(1.-gone));o.a=rings*.5+soft*.6+(1.-smoothstep(r*.6,r,d))*.12+glyph*.3;

if(gone>.5){float s=fbm(p*2.6+seed);o=vec4(hue*rings*.12*s,(1.-smoothstep(r*.55,r*1.05,d+(s-.5)*.8))*.45);}
}else if(kind.x<6.5){

float front=r*size.z,n=fbm(p*2.2+seed*5.),needles=noise(vec2(a*9.+seed*3.,d*.7))*.5+noise(vec2(a*23.,d*1.4))*.3;
float e=(d-front*(.86+.3*needles))/max(front,.1),ice=1.-smoothstep(-.12,.03,e),melt=smoothstep(gone*1.1-.1,gone*1.1+.12,n);
float rib=veins(p*1.7+seed)*.7+veins(p*4.3+seed)*.35,rim=exp(-abs(e)*18.)*(1.-gone)*(1.-smoothstep(.93,1.,size.z)*.7);
ice*=melt;
o.rgb=(vec3(.008,.05,.14)*(.25+1.1*n)+vec3(.09,.36,.7)*rib*(.4+.6*n))*ice*hue+vec3(.35,1.1,1.9)*rim*ice*hue;
o.a=ice*(.42+.2*rib);
}else{

vec2 q=vec2(p.x/r,p.y/(r*size.y)),m=vec2(-.74,-.67);float s=sin(kind.w),c=cos(kind.w);
m=vec2(m.x*c-m.y*s,m.x*s+m.y*c)*.13;
float deep=boot(q),slope=boot(q+m)-boot(q-m);
o.rgb=hue*max(slope,0.)*(.7+.6*noise(q*9.+seed));
o.a=min(deep*.62+max(-slope,0.)*.7,.9);
}
o*=kind.y;o.a=min(o.a,.92);
if(o.a+o.r+o.g+o.b<.004)discard;
gl_FragColor=o;
}`;function Ii(e,t,c=260){const n=new Xt(2,2),d=new fo;d.setIndex(n.index),d.setAttribute("position",n.attributes.position);const p=new uo(new Float32Array(c*To),To).setUsage(Ce);[["place",4,0],["dims",4,4],["look",4,8],["tint",3,12]].forEach(([r,m,x])=>d.setAttribute(r,new lt(p,m,x))),d.instanceCount=0;const a=new be({uniforms:{uTime:t.uTime},vertexShader:Ci,fragmentShader:qi,transparent:!1,depthWrite:!1,side:tt,toneMapped:!1,blending:xo,blendSrc:qt,blendDst:ho,blendSrcAlpha:aa,blendDstAlpha:qt}),i=new gt(d,a);i.name="Ground marks",i.frustumCulled=i.visible=!1,i.renderOrder=.5,e.add(i);let l=0;return{mesh:i,push(r,{x:m,y:x,z:u,yaw:v=0,r:o=1,half:h=0,grow:s=1,seed:y=0,power:f=1,gone:g=0,flag:w=0,tint:z=Pi}){l>=c||f<=.003||!Number.isFinite(m+x+u+v+o+h+s+y+f+g)||p.array.set([m,x,u,v,o,h,s,y,r,f,g,w,z[0],z[1],z[2]],To*l++)},flush(){const r=l;return d.instanceCount=r,i.visible=r>0,r&&(p.clearUpdateRanges(),p.addUpdateRange(0,r*To),p.needsUpdate=!0),l=0,r},dispose(){i.removeFromParent(),d.dispose(),n.dispose(),a.dispose()}}}const Pi=[1,1,1],Wt=.05,Je=e=>e<0?0:e>1?1:e,ka=[.74,.022,.016],Sa=[.03,.24,.78],Ui=[.62,.16,1.5],Cs=[.16,.24,.42],$o=[1,1,1],Oi=Math.PI/3,_i=36,Ei=.08,qs=new WeakMap;function Li(e,t,c,n,d,p){let a=qs.get(t),i=1;if(t.warning?(a||qs.set(t,a={}),Object.assign(a,{warning:t.warning,wait:t.wait,at:c})):i=a?1-(c-a.at)/Ei:0,!(i>0&&i<=1))return;const l=a.warning,r=t.team===n,m=r?Sa:ka,x=Je(1-a.wait/l.duration),u=p?1:0,v=(r?.45:1)*Je(x*9+.25)*i;if(l.kind==="line"){const h=(l.y??d(l.x,l.z)+1.02)-1.02+Wt;e.push(Ee.line,{x:l.x,y:h,z:l.z,yaw:Math.atan2(l.dx,l.dz),r:.1,half:l.length,grow:x,flag:u,power:v,tint:m});return}const o={x:l.x,y:d(l.x,l.z)+Wt,z:l.z,r:l.r,grow:x,power:v,tint:m,seed:t.id??0};l.kind==="circle"?e.push(Ee.circle,{...o,flag:u}):e.push(Ee.cone,{...o,yaw:Math.atan2(l.dx,l.dz),half:Oi,flag:t.boss&&!r?u?1.6:-.6:u})}function Vi(e,t,c,n,d){const p=t.state??ye.DORMANT;if(p!==ye.DORMANT&&p!==ye.SHUT)return;const a=d?.5:.5+.5*Math.sin(c.clock*4.5+(t.index??0)*1.7),i={x:t.x,y:n(t.x,t.z)+Wt,z:t.z,seed:(t.index??0)+1,grow:a};p===ye.SHUT?e.push(Ee.runes,{...i,r:1.25,gone:1,tint:Cs}):c.t<(t.unlockSec??30)?e.push(Ee.runes,{...i,r:1.35,grow:0,power:.55,tint:Cs}):e.push(Ee.runes,{...i,r:1.55,power:.75+.25*a,tint:Ui})}function Ni(e,t,c){const n=(d,p=Wt)=>({x:d.x,y:(d.y??c(d.x,d.z))+p,z:d.z,seed:(d.seed??0)%9});for(const d of t.shots)d.kit==="frost"&&d.kind==="field"&&e.push(Ee.frost,{...n(d),r:d.r,grow:Je(d.t/.24),gone:1-Je((d.life-d.t)/.8),power:.75,tint:$o});for(const d of t.fx)d.type==="nova"?e.push(Ee.frost,{...n(d),r:d.r,grow:1-(1-Je(d.age/.24))**2,gone:Je((d.age-.45)/.6),tint:$o}):d.type==="gather"?e.push(Ee.frost,{...n(d),r:d.r*.5,grow:Je(d.age/d.life),gone:.35,power:Je(d.age/d.life),tint:$o}):d.type==="blink"&&e.push(Ee.frost,{...n(d),r:.95,grow:Je(d.age/.1),gone:Je(d.age/d.life),tint:$o})}function Di(e,t,c,{showFill:n=!0,calm:d=!1}={}){const p=t.p?.team??0;Ni(e,t,c);const a=t.p??{x:0,z:0};for(const l of t.seams??[])l&&Math.hypot(l.x-a.x,l.z-a.z)<_i&&Vi(e,l,t,c,d);if(t.multiHero)for(const l of t.fighters)!l.isHero||!l.hp||l.unseen||l===t.p||e.push(Ee.ring,{x:l.x,y:c(l.x,l.z)+Wt,z:l.z,r:.57,flag:l.guard>0?1:0,power:l.sightAlpha??1,grow:o0.ring&&l.team!==p?1:0,tint:l.team===p?Sa:ka});const i=t.p;i?.hp&&i.guard>0&&(t.multiHero||t.mode==="court")&&e.push(Ee.ring,{x:i.x,y:c(i.x,i.z)+Wt,z:i.z,r:.57,flag:1,power:.7,tint:[.2,.17,.12]});for(const l of t.bots??[])Li(e,l,t.clock,p,c,n)}const io=new _,qn=new _,Hi=new _,Qo=new me,Gi=new _(0,1,0),nn=e=>e<0?0:e>1?1:e,Oe=(e,t,c)=>{const n=nn((c-e)/(t-e));return n*n*(3-2*n)},De=(e,t)=>{const c=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)};function Wi(e,{pools:t,push:c,strokes:n,height:d,calm:p}){const a=nn(e.age/e.life),i=d(e.x,e.z),l=e.life>.42;for(let r=0;r<11;r++){const m=(De(e.seed,r)-.5)*2,x=(.1+1.25*De(e.seed,r+20))*Math.sqrt(a),u=(.6+.6*De(e.seed,r+40))*(.45+1.1*a);io.set(e.x-e.dx*x+e.dz*m*(.22+.4*a),i+.16+.4*a,e.z-e.dz*x-e.dx*m*(.22+.4*a)),c(t.puffs,io,Qo.identity(),qn.set(u*1.3,u*.8,u),.55*Oe(0,.1,a)*(1-Oe(.25,1,a)),.04,De(e.seed,r+60),0,.5,.43,.4)}if(l){for(let r=0;r<10;r++){const m=(De(e.seed,r+100)-.5)*.7,x=(.2+1.5*De(e.seed,r+120))*Math.sqrt(a),u=(.55+.5*De(e.seed,r+140))*(.7+.7*a);io.set(e.x+e.dx*x+e.dz*m,i+.45+1.05*De(e.seed,r+160)+.25*a,e.z+e.dz*x-e.dx*m),c(t.puffs,io,Qo.identity(),qn.set(u*1.15,u,u),.62*p*Oe(0,.06,a)*(1-Oe(.12,.8,a)),1.5*(1-a)**2,De(e.seed,r+180),0,.3,.012,.03)}n.push({x:e.x,y:i+.08,z:e.z,yaw:Math.atan2(e.dx,e.dz),shape:He.lance,inner:.34,outer:2.9,tail:.75*Oe(.15,.9,a),head:Oe(-.1,.42,a),dry:.2+.8*Oe(.1,.9,a),power:.75*p,seed:De(e.seed,5)*6}),Ie(e.x+e.dx*.5,i+.8,e.z+e.dz*.5,1,.1,.09,15*p*(1-Oe(0,.5,a)),4.5,xt(e))}}function ji(e,{strokes:t,height:c,calm:n}){const d=nn(e.age/e.life),p=c(e.x,e.z);for(let a=0;a<3;a++){const i=(a-1)*.26+(De(e.seed,a)-.5)*.12;t.push({x:e.x+e.dz*i-e.dx*1.1,y:p+.4+.42*a,z:e.z-e.dx*i-e.dz*1.1,yaw:Math.atan2(e.dx,e.dz),shape:He.lance,inner:.075,outer:1.5,tail:.6*d,head:1,dry:.12+.88*d,power:.7*n,seed:a+De(e.seed,9)*6})}}function Xi(e,{pools:t,push:c,strokes:n,height:d,calm:p}){const a=nn(e.age/e.life),i=d(e.x,e.z),l=Math.atan2(e.dx,e.dz),r=1-(1-a)**3,m={x:e.x,y:i+.95,z:e.z,palette:vt.steel,power:.9*p};n.push({...m,shape:He.ring,inner:.5+.62*r,outer:.56+.68*r,sweep:6.283,roll:.1,dry:.15+.85*Oe(.1,.95,a),seed:2});for(const u of[-.22,.24])n.push({...m,x:e.x+e.dz*u-e.dx*.9,y:m.y+u*.8,z:e.z-e.dx*u-e.dz*.9,yaw:l,shape:He.lance,inner:.022,outer:3,tail:.9*Oe(0,.7,a),head:.35+.65*Oe(0,.35,a),dry:.05+.95*Oe(.2,.9,a),power:.9*p,seed:4+u});const x=e.age/.18;if(!(x>=1))for(const[u,v,o]of[[2.3,.2,1],[1.1,.15,0]])Qo.setFromUnitVectors(Gi,Hi.set(o?-e.dz*.5:e.dx,1-.7*(1-o),o?e.dx*.5:e.dz).normalize()),c(t.flames,io.set(e.x,i+1.1,e.z),Qo,qn.set(v*(1-.7*x),u*(.5+.5*Oe(0,.4,x)),1),(1-x*x)*p,.9,e.seed??0,1+yt)}const Is=4,Yi=`
#include <common>
#include <skinning_pars_vertex>
varying vec3 n,at,own;
void main(){
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
own=position;vec4 w=modelMatrix*vec4(transformed,1.);at=w.xyz;n=normalize(mat3(modelMatrix)*objectNormal);
gl_Position=projectionMatrix*viewMatrix*w;
}`,Bi=`
uniform float age,power;varying vec3 n,at,own;
float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){

float burn=noise(own*vec3(6.,3.4,6.))*.7+noise(own*17.)*.3+.16*own.y-age*1.2;
if(burn<0.)discard;
float rim=pow(max(1.-abs(dot(normalize(n),normalize(cameraPosition-at))),0.),2.2),line=1.-smoothstep(0.,.05,burn);
vec3 light=vec3(.95,.012,.03)*(rim+.07)+vec3(1.7,.14,.05)*line*(1.-age);
gl_FragColor=vec4(light*power*(1.-age*.7),clamp(rim*.5+.3,0.,.7)*power*(1.-age));
}`;function Zi(e,t){const c=[],n=new Set;function d(p){const a=new be({...t,side:Qa,uniforms:{age:{value:1},power:{value:1}},vertexShader:Yi,fragmentShader:Bi}),i=new Ja(p.geometry,a);i.name="Afterimage",i.frustumCulled=i.matrixAutoUpdate=i.matrixWorldAutoUpdate=!1,i.renderOrder=2;const l=new e0(p.skeleton.bones,p.skeleton.boneInverses);return l.computeBoneTexture(),l.update=()=>{},i.bind(l,p.bindMatrix),e.add(i),{mesh:i,skeleton:l,geometry:p.geometry,from:-1/0,life:.3}}return{warm(p){for(;p&&c.length<Is;)c.push(d(p))},add(p,a,i,l){if(!p?.isSkinnedMesh||n.has(a))return;n.add(a),n.size>64&&n.delete(n.values().next().value);let r=c.find(m=>m.geometry===p.geometry&&i-m.from>=m.life);!r&&c.length<Is&&c.push(r=d(p)),r&&(p.skeleton.update(),r.skeleton.boneMatrices.set(p.skeleton.boneMatrices),r.skeleton.boneTexture.needsUpdate=!0,r.mesh.matrixWorld.copy(p.matrixWorld),r.mesh.bindMatrixInverse.copy(p.bindMatrixInverse),Object.assign(r,{from:i,life:l}))},update(p,a){let i=0;for(const{mesh:l,from:r,life:m}of c){const x=(p-r)/m;l.visible=x>=0&&x<1&&a>0,l.visible&&(l.material.uniforms.age.value=x,l.material.uniforms.power.value=a,i++)}return i},dispose(){for(const{mesh:p,skeleton:a}of c)p.removeFromParent(),p.material.dispose(),a.boneTexture?.dispose();c.length=0}}}const Ps=9.6,Us=1.04,Ki=1.08,Qi=1,Ji=2,Ze=new _,Fe=new _,Ro=new _,Co=new _,er=new _(0,1,0),qo=new me,gn=e=>{const t=e<0?0:e>1?1:e;return t*t*(3-2*t)};function tr(e,t,c,{pools:n,push:d,strokes:p,height:a,calm:i}){const l=_a.get(e.owner),r=l&&Math.abs(t-e.t-l.t)<.06,m=e.y??a(e.x,e.z)+1.02;Fe.set(e.dx,e.dy??0,e.dz),Ze.set(e.x,m,e.z).addScaledVector(Fe,.21);let x=Us;if(r){Ro.set(l.tip[0]-l.nock[0],l.tip[1]-l.nock[1],l.tip[2]-l.nock[2]),x=Ro.length()||Us;const s=Co.set(l.tip[0],l.tip[1],l.tip[2]).sub(Ze).addScaledVector(Fe,Ps*e.t),y=s.dot(Fe),f=1-gn(e.t/.1),g=1-gn(e.t/.45);Ze.addScaledVector(s.addScaledVector(Fe,-y),f),Ze.addScaledVector(Fe,y*g),Fe.lerpVectors(Ro.divideScalar(x),Fe,1-f).normalize()}qo.setFromUnitVectors(er,Ro.copy(Fe).negate());const u=gn(e.t/.08)*i,v=Math.min(2.6,.3+Ps*e.t),o=c?Qi:Ji;d(n.arrows,Ze,qo,Co.set(1.9,x/Ki,1.9),1,c?0:.16*u,e.owner,0);const h={x:Ze.x-Fe.x*v,y:Ze.y-Fe.y*v,z:Ze.z-Fe.z*v,yaw:Math.atan2(Fe.x,Fe.z),pitch:-Math.asin(Math.max(-1,Math.min(1,Fe.y))),shape:He.lance,outer:v,palette:c?vt.friendly:vt.hostile,seed:e.owner%7};p.push({...h,inner:.15,dry:.16,power:.85*u}),p.push({...h,inner:.05,dry:.02,power:1.5*u,tail:.35,seed:h.seed+3}),p.push({...h,y:a(h.x,h.z)+.05,pitch:0,inner:.2,dry:.3,power:.3*u,seed:h.seed+5}),d(n.flames,Ze,qo,Co.set(.2,.9,1),.75*u,.6,e.owner,o+yt),d(n.flames,Ze,qo.identity(),Co.set(.34,1,1),.26*u,0,e.owner,o+tn)}const Fa=.38,Os=.3,_s=2,or=new _(0,1,0),yn=new _,nr=new _,sr=new _,Es=new _,wn=new me,In=(e,t,c)=>{const n=Math.max(0,Math.min(1,(c-e)/(t-e)));return n*n*(3-2*n)};function ar(e){const t=Fa-e;return t<=0||t>=Os||e<=0?0:In(0,.05,t)*(1-In(.1,Os,t))}function ir(e,t,{pools:c,push:n,team:d,calm:p}){let a=0;for(const i of e){if(!i?.warning||!i.hp||i.isHero||i.team===d||i.unseen)continue;const l=ar(i.wait),r=l&&t(i.id);if(!r?.root?.visible||!r.rig?.glint)continue;const m=Fa-i.wait;r.rig.glint(yn).lerp(r.rig.base(nr),.6*(1-In(0,.14,m))),a++;const x=.35+2.4*m,u=Math.cos(x),v=Math.sin(x),o=(i.boss?1.5:1)*(.5+.5*l);for(const[h,s,y,f]of[[u,v,1.5,.17],[-v,u,.95,.13]])wn.setFromUnitVectors(or,sr.set(h,s,0)),n(c.flames,yn,wn,Es.set(f*o,y*o,1),l*p,1,i.id,_s+yt);n(c.flames,yn,wn.identity(),Es.set(.42*o,1,1),.4*l*p,.2,i.id,_s+tn)}return a}const{sin:Pn,cos:Un,min:Ta,max:rr}=Math,cr=e=>1-(1-rr(0,Ta(1,e)))**2.4;function lr(e,t){const c=e.combo??0,n=Yo[c],{reach:d,arc:p}=e.rookCut??lo[c],a=e.aim??e.yaw,i=e.span||lo[c].time,l=(i-e.cast)*n.time/i-n.hit;if(l<-.037||l>.09)return;const r=(m,x,u,v,o)=>{const h=Pn(a+m),s=Un(a+m);t(e.x+h*d*x,e.z+s*d*x,.55,o,h*u+s*v,s*u-h*v)};if(c<2){const m=c?-1:1,x=l<0?.5+l/.074:.5+.5*cr(l/.06);for(const u of[.5,.76,1])r(m*p*(2*x-1),u,.35,.94*m,.8)}else if(l>=0){const m=c===2?p*Ta(1,l/.09):0;for(const x of m?[-1,1]:[0])for(const u of[.45,.75,1.02])r(x*m,u,x?.86:1,.5*x,.95)}}function dr(e,t,{press:c}){for(const n of e)n?.cast>0&&!(n.dash>0)&&!n.unseen&&Yo[n.combo??0]&&lr(n,c);for(const n of t)if(n.type==="gale"){const d=n.age/(n.scale??1),p=n.r*Fn(Te,d)/Te.r;if(p<=0||d>Te.coil+Te.grow+.04)continue;for(let a=0;a<18;a++){const i=Pn(a*Math.PI/9+d*9),l=Un(a*Math.PI/9+d*9);c(n.x+i*p,n.z+l*p,.7,.9,i*.8-l*.6,l*.8+i*.6)}}else if(n.type==="slam"&&n.age<.06)c(n.x,n.z,n.r*1.3,1);else if(n.type==="slash"&&n.age<.12){const d=Math.atan2(n.dx,n.dz)+(2*n.age/.12-1)*Math.PI/3,p=Pn(d),a=Un(d);for(const i of[.5,.85])c(n.x+p*n.r*i,n.z+a*n.r*i,.6,.85,p*.35+a*.94,a*.35-p*.94)}}const Ls=Math.PI*2,zn=new _,Vs=new _,bn=new _,pr=new _(0,1,0),Io=new me,mr=new me,fr=new jt,{sin:$t,cos:Po}=Math,Ns=e=>e<0?0:e>1?1:e,pt=(e,t)=>{const c=$t(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)};function ur(e,t,{pools:c,push:n,height:d}){const p=Ns(e.chill/.4),a=d(e.x,e.z),i=e.frozen>0?Ns(e.frozen/.12):0,l=i?11:5;for(let r=0;r<l;r++){const m=(r+.5*pt(e.id,r))*Ls/l+e.id,x=i?.3:.36,u=i?.1+.16*pt(e.id,r+10):.4,v=i?(.8+.9*pt(e.id,r+20))*(.6+.4*i):.26+.2*pt(e.id,r+20);Vs.set(Po(m)*$t(u),Po(u),$t(m)*$t(u)),Io.setFromUnitVectors(pr,Vs).multiply(mr.setFromEuler(fr.set(0,r*2,0)));const o=i?1.25+.6*pt(e.id,r+30):.5;n(c.icicles,zn.set(e.x+Po(m)*x,a-.04,e.z+$t(m)*x),Io,bn.set(o,v*p,o),(i?.72:.9)*p,.1,.4,0)}for(let r=0;r<4;r++){const m=(t*.5+pt(e.id,r+40))%1,x=pt(e.id,r+50)*Ls+t*.8;n(c.flames,zn.set(e.x+Po(x)*.42,a+1.6-1.3*m,e.z+$t(x)*.42),Io.identity(),bn.set(.09,.14,1),p*$t(Math.PI*m)*.7,.8,r,1)}n(c.puffs,zn.set(e.x,a+.2,e.z),Io.identity(),bn.set(1.3,.6,1),p*.22,.12,pt(e.id,60),0,.55,.8,1)}function hr(e,t,c){for(const n of e)!n?.hp||n.unseen||n.chill>0&&ur(n,t,c)}const xr=Math.PI*2,Ds=1,Hs=new _,vr=new _,Gs=new _,gr=new _(0,1,0),Mn=new me;function yr(e,t,{pools:c,push:n,calm:d}){const{charge:p,flash:a,kind:i,position:l,special:r}=e;if(i!=="shard"||!p&&!a)return;const m=r?1.3:1,x=.55*p+a,{x:u,y:v,z:o}=l;n(c.flames,Hs.set(u,v,o),Mn.identity(),Gs.set((.22+.5*x)*m,1,1),Math.min(.9,.25+.6*x)*d,.1+.25*p,0,Ds+tn),Ie(u,v,o,.25,.65,1,(4*p+11*a)*m*d,4.5);const h=7,s=p?.1+.55*(1-p):.1+.5*(1-a);for(let y=0;y<h;y++){const f=y*xr/h+t*2.2,g=Math.sin(y*2.4+t*1.7)*.7,w=Math.cos(f),z=Math.sin(f);Mn.setFromUnitVectors(gr,vr.set(w,g,z).normalize()),n(c.flames,Hs.set(u+w*s,v+g*s,o+z*s),Mn,Gs.set(.075,.2+.24*x,1),(p||a)*d*.9,1,y,Ds+yt)}}const Ft=Math.PI*2,On=e=>e<0?0:e>1?1:e,to=(e,t,c)=>{const n=On((c-e)/(t-e));return n*n*(3-2*n)},wr=[{r:1,wide:.3,y:.34,pitch:.03,roll:-.03,lag:0,tail:.94,dry:0},{r:.97,wide:.09,y:.62,pitch:-.05,roll:.04,lag:.5,tail:.9,dry:.1},{r:.74,wide:.24,y:.92,pitch:.08,roll:.07,lag:.22,tail:.86,dry:.08},{r:.66,wide:.07,y:1.16,pitch:-.07,roll:.05,lag:.68,tail:.8,dry:.16},{r:.47,wide:.19,y:1.34,pitch:-.1,roll:-.11,lag:.4,tail:.78,dry:.12}],zr=48,Ws=22,Uo=new _,js=new _,Xs=new _,br=new _(0,1,0),Ys=new me,Ve=(e,t)=>{const c=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)};function Mr(e,t,c,n,d,p=1){const a=e.age/(e.scale??1),i=Fn(Te,a)/Te.r;if(i<=0)return;const l=a-Te.coil-Te.grow,r=fa(e.stickId),m=d(e.x,e.z),x=e.seed??0,u=to(-.05,.44,l),v=to(0,.05,a-Te.coil)*p,o=(e.turn??0)-Ft*Ea(a/Te.time)-1.1*On(l/.44);for(const[y,f]of wr.entries()){const g=e.r*i*f.r;t.push({palette:r,x:e.x,y:m+f.y,z:e.z,yaw:o+f.lag*Ft,pitch:f.pitch,roll:f.roll,inner:g*(1-f.wide),outer:g,from:f.tail*Ft,sweep:-f.tail*Ft,tail:.35*u,head:1,dry:f.dry+(1-f.dry)*u,power:v*(y%2?.8:1),lift:.08,seed:x+y*1.7})}t.push({palette:r,x:e.x,y:m+.07,z:e.z,shape:He.ring,inner:e.r*i*.86,outer:e.r*i,sweep:Ft,dry:.05+.95*to(-.02,.34,l),power:v*.9,seed:x+8}),Ie(e.x,m+1.5,e.z,1,.13,.06,40*v*(1-u)**1.5,e.r+4);const h=a-Te.coil;for(let y=0;y<zr;y++){const f=Te.grow*Ve(x,y+200),g=.2+.26*Ve(x,y+220),w=(h-f)/g;if(w<=0||w>=1)continue;const z=Ve(x,y+240)*Ft,b=e.r*Fn(Te,Te.coil+f)/Te.r,k=5+4.5*Ve(x,y+260),R=k*g*(w-.4*w*w),S=.7+2.6*Ve(x,y+280),T=w*g,E=Math.cos(z),A=Math.sin(z),M=e.x+E*(b+.45*R)+A*R*.8,F=e.z+A*(b+.45*R)-E*R*.8;js.set(A*.8+E*.45,(S-13*T)/k,-E*.8+A*.45).normalize(),Uo.set(M,Math.max(d(M,F)+.05,m+.3+.8*Ve(x,y+300)+S*T-6.5*T*T),F);const q=(.13+.1*Ve(x,y+320))*(1-.5*w);n(c.flames,Uo,Ys.setFromUnitVectors(br,js),Xs.set(q,(.34+.4*Ve(x,y+340))*(1-.5*w),q),1-w*w,1-.5*w,x+y,2)}const s=On(h/.85);if(!(s>=1))for(let y=0;y<Ws;y++){const f=(y+Ve(x,y+360))*Ft/Ws,g=e.r*i*(.86+.16*Ve(x,y+370))+.7*s,w=e.x+Math.cos(f)*g,z=e.z+Math.sin(f)*g,b=d(w,z);if(b<m-1.2)continue;const k=(.9+.8*Ve(x,y+400))*(.5+1.1*s);Uo.set(w,b+.2+.5*s,z),n(c.puffs,Uo,Ys.identity(),Xs.set(k*1.3,k*.8,k),to(0,.1,s)*(1-to(.25,1,s))*.6,.5*(1-s)**3,Ve(x,y+420),0,.5,.4,.37)}}const Oo=Math.PI*2,Ar=2.39996323,kr=1,oo=new _,An=new _,_o=new _,Bs=new _(0,1,0),Vt=new me,Sr=new me,Zs=new jt,{sin:it,cos:Tt}=Math,Nt=e=>e<0?0:e>1?1:e,Ks=(e,t,c)=>e+(t-e)*c,mt=(e,t,c)=>{const n=Nt((c-e)/(t-e));return n*n*(3-2*n)},xe=(e,t)=>{const c=it(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)},Fr=[{at:.16,count:8,low:.5,high:.85,wide:.78,lean:.16},{at:.32,count:12,low:.7,high:1.2,wide:.92,lean:.24},{at:.49,count:16,low:.85,high:1.5,wide:1.06,lean:.32},{at:.66,count:19,low:.95,high:1.8,wide:1.18,lean:.4},{at:.83,count:21,low:.9,high:1.75,wide:1.16,lean:.48},{at:.98,count:24,low:.7,high:1.35,wide:1.05,lean:.58}],kn=.24;function Tr(e,{pools:t,push:c,strokes:n,height:d,calm:p,press:a}){const i=e.age,l=e.r||Ha.r,r=e.y??d(e.x,e.z),m=e.seed??0,x=l*(1-(1-Nt(i/kn))**2),u=mt(.12,.6,i);a?.(e.x,e.z,x*1.1,.95);for(const[h,[s,y,f,g]]of[[1,.2,.08,0],[.86,.12,.5,.1],[.62,.1,.95,.2]].entries())n.push({x:e.x,y:r+f,z:e.z,yaw:h*2+i*.8,shape:He.ring,inner:x*s*(1-y),outer:x*s,sweep:Oo,dry:g+(1-g)*u,power:mt(0,.03,i)*p,palette:vt.frost,lift:.1*h,seed:m+h*2.3});Ie(e.x,r+1.3,e.z,.22,.62,1,46*p*mt(0,.05,i)*(1-mt(.1,.95,i)*.94),l+4);let v=0;for(const[h,s]of Fr.entries())for(let y=0;y<s.count;y++){const f=v++,g=y*Oo/s.count+h*.37+(xe(m,f)-.5)*.3,w=l*s.at*(1+(xe(m,f+100)-.5)*.16),z=e.x+Tt(g)*w,b=e.z+it(g)*w,k=d(z,b),R=i-s.at*kn-xe(m,f+200)*.035;if(R<=0||k<r-1.15)continue;const S=Ks(s.low,s.high,xe(m,f+300)**1.4),T=s.wide*(.72+.5*xe(m,f+400)),E=1-(1-Nt(R/.1))**3,A=R<.1?E*1.12:Ks(1.12,1,Nt((R-.1)/.1)),M=.52+.16*xe(m,f+500),F=Nt((R-M)/.16);if(F<1){const $=s.lean+(xe(m,f+600)-.5)*.2;An.set(Tt(g)*it($),Tt($),it(g)*it($)),Vt.setFromUnitVectors(Bs,An).multiply(Sr.setFromEuler(Zs.set(0,xe(m,f+700)*Oo,0))),c(t.icicles,oo.set(z,k-.05,b),Vt,_o.set(T*(.5+.5*E)*(1-.3*F),S*A*(1-.78*F),T*(.5+.5*E)*(1-.3*F)),1-F*F,(1-mt(0,.2,R))*.9+mt(0,.6,F)*.5,s.at,0)}const q=R-M;if(!(q<=0||q>.5))for(let $=0;$<2;$++){const O=f*2+$,U=1+2.4*xe(m,O+840),C=1.4+2.6*xe(m,O+1200),P=q/.5,L=z+Tt(g+$)*U*q,D=b+it(g+$)*U*q,Y=(.4+.6*xe(m,O+1500))*(1-P);oo.set(L,Math.max(k+.05,k+S*(.35+.4*$)+C*q-8*q*q),D),c(t.shards,oo,Vt.setFromEuler(Zs.set(q*13,g+q*9,q*11)),_o.set(Y*.6,Y*1.4,Y*.6),1-P*P,.8,0,0,.16,.6,1)}}for(let h=0;h<40;h++){const s=(i-kn*xe(m,h+1020))/(.35+.4*xe(m,h+1030));if(s<=0||s>=1)continue;const y=h*Ar,f=l*(.25+.8*Math.sqrt((h+.5)/40))+.5*s,g=e.x+Tt(y)*f,w=e.z+it(y)*f;Vt.setFromUnitVectors(Bs,An.set(Tt(y)*.45,1,it(y)*.45).normalize());const z=(.5+.8*xe(m,h+1100))*(1-.6*s);c(t.flames,oo.set(g,d(g,w)+.3+1.5*s+z*.4,w),Vt,_o.set(.16*(1-s),z,1),(1-s)*p,.8,h,kr+yt)}const o=Nt(i/.95);if(o<1)for(let h=0;h<26;h++){const s=(h+xe(m,h+920))*Oo/26,y=x*(.45+.6*xe(m,h+930))+.5*o,f=e.x+Tt(s)*y,g=e.z+it(s)*y,w=(.9+.8*xe(m,h+960))*(.5+o);c(t.puffs,oo.set(f,d(f,g)+.2+.45*o,g),Vt.identity(),_o.set(w*1.5,w*.75,w),mt(0,.1,o)*(1-mt(.3,1,o))*.5,.22*(1-o),xe(m,h+980),0,.55,.8,1)}}const $r={dirt:{tint:[2.1,.98,.54],dust:.42,print:.7,life:7,rim:[.05,.055,.06]},snow:{tint:[1.6,1.7,1.62],dust:.6,print:1,life:18,rim:[.26,.42,.66]},ash:{tint:[1,1.5,1.2],dust:.6,print:.9,life:13,rim:[.16,.07,.05]}},no=Object.freeze({max:150,puff:.62,near:17,run:2.2}),Eo=new _,Qs=new _,Js=new me,Wn=e=>e<0?0:e>1?1:e,Lo=(e,t,c)=>{const n=Wn((c-e)/(t-e));return n*n*(3-2*n)},so=(e,t)=>{const c=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)};function Rr(e,t,c,n){const d=e?.groundMap,p=e?.uni.splat.value?.image?.data;if(!d||!p)return 0;const a=(m,x)=>Math.max(0,Math.min(d.n-1,Math.floor(((m-x)/d.size+.5)*d.n))),i=4*(a(c,d.cx)+d.n*a(n,d.cz)),l=p[i]/255,r=p[i+2]/255;return t?1-.75*r:Wn(1-l*1.3-r*1.1)}function Cr(e){const t=[],c=new Map;let n=null,d=0;function p(i,l,r,m,x,u,v,o,h=0){const{frost:s,soot:y}=ua().u,f=s?"snow":y?"ash":"dirt",g=Rr(e(),s>0||y>0,i,r),w={x:i,y:l,z:r,yaw:m,side:x,power:u,scale:v,skid:h,kind:f,loose:g,born:o,seed:d%97};t.length<no.max?t.push(w):t[d%no.max]=w,d++}function a(i,l,r){const m=i.p;for(const x of i.fighters??[]){if(!(x.hp>0)||x.unseen||x.dash>0||x.down?.ph==="down"){c.delete(x.id);continue}if(Math.hypot(x.x-m.x,x.z-m.z)>no.near)continue;const u=l(x.id),v=u?.root.visible&&u.rig?.mixer?.getState()?.motion;if(!v)continue;const o=c.get(x.id);if(c.set(x.id,{phase:v.phase,moving:v.moving,speed:v.moving?v.speed:0}),!o)continue;const h=x.gx??x.vx??0,s=x.gz??x.vz??0,y=u.root.scale.y*(x.id&&!x.isHero?1.08:1);if(o.moving&&!v.moving&&o.speed>3.4){const b=u.root.rotation.y+(v.direction??0),k=u.rig.feet[0].matrixWorld.elements;p(k[12],u.root.position.y,k[14],b,1,1,y,r,1);continue}if(!v.moving||v.speed<no.run)continue;const f=b=>o.phase<b&&v.phase>=b&&v.phase-o.phase<.4,g=v.plant>=0?1-v.plant:f(.375)?0:f(.875)?1:-1;if(g<0)continue;const w=u.rig.feet[g].matrixWorld.elements,z=Math.abs(v.direction??0)>1.75?Math.PI:0;p(w[12],u.root.position.y,w[14],Math.atan2(h,s)+z,g?-1:1,Wn(v.speed/5.2),y,r)}}return{steps:t,update(i,l,r,m,{pools:x,push:u,calm:v}){const o=n===null?0:r-n;o<0||o>1?(t.length=d=0,c.clear()):o>0&&a(i,l,r),n=r;for(const h of t){const s=r-h.born,y=$r[h.kind];if(s<0||s>y.life)continue;const f=y.print*Lo(.25,.7,h.loose)*h.power;f>.02&&m.push(Ee.print,{x:h.x,y:h.y+.012,z:h.z,yaw:h.yaw+h.side*.13,r:.19*h.scale,half:1+1.7*h.skid,grow:1,seed:h.seed,power:f*(1-Lo(.55,1,s/y.life)),flag:h.yaw+h.side*.13,tint:y.rim});const g=s/(no.puff*(1+.5*h.skid));if(g>=1||v<1)continue;const w=Math.sin(h.yaw),z=Math.cos(h.yaw),b=y.dust*(.24+.76*h.loose)*h.power,k=Math.sqrt(g);for(let R=0,S=4+4*h.skid;R<S;R++){const T=so(h.seed,R),E=so(h.seed,R+11),A=(T-.5)*(.5+.4*h.skid)*(.4+k),M=(h.skid?.75:-.3)*(.25+E)*k,F=(.32+.3*E)*(.55+1.7*k)*(1+.3*h.skid);Eo.set(h.x+w*M+z*A,h.y+.05+(.08+.3*T)*k,h.z+z*M-w*A),u(x.puffs,Eo,Js,Qs.set(F*1.5,F*.85,F),b*Lo(0,.09,g)*(1-Lo(.2,1,g)),.03,so(h.seed,R+23),0,...y.tint)}if(!(h.kind!=="ash"||h.loose<.4))for(let R=0;R<2;R++){const S=so(h.seed,R+31),T=so(h.seed,R+37);Eo.set(h.x+(S-.5)*.5*k-w*.3*k*T,h.y+.05+(.35+.4*T)*k,h.z+(T-.5)*.5*k-z*.3*k*S),u(x.flames,Eo,Js,Qs.set(.035,.05+.05*S,.035),.7*(1-g),.7*(1-g),S,0)}}}}}const qr=new URLSearchParams(globalThis.location?.search??""),ea=qr.get("vfx3d")!=="0",Ir=240,Pr=140,Ur=460,Or=560,_r=320,Er=48,Lr=new Set(["frost","shatter","freeze"]),ta=new _,Vr=new me,Nr=new _,Dr=(e,t)=>{const c=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return c-Math.floor(c)},Sn=new WeakMap;function Hr(e){return e?(Sn.has(e)||Sn.set(e,e.root.getObjectByProperty("isSkinnedMesh",!0)??null),Sn.get(e)):null}class Gr{constructor(){this.initialized=!1,this.scene=new t0,this.sharedUniforms=V0(),this.pools=null,this.riftSystem=null,this.lastStats={icicles:0,arrows:0,strokes:0,marks:0,shards:0,flames:0,puffs:0,splashes:0,riftTears:0,riftArcSegments:0,riftDraws:0,riftVisible:0,riftArcHz:15,draws:0}}ensureInit(){if(this.initialized||!ea)return;this.initialized=!0;const t=this.sharedUniforms;this.pools={icicles:Lt(N0(),Ai(t),Ir),arrows:Lt(D0(),Si(t),Pr),shards:Lt(H0(),ki(t),Ur,{coloured:!0}),flames:Lt(li(),mi(t),Or,{order:4}),puffs:Lt(di(),fi(t),_r,{coloured:!0,order:2}),splashes:Lt(ai(),ii(t),Er,{order:3})};for(const c of Object.values(this.pools))this.scene.add(c.mesh);this.marks=Ii(this.scene,t),this.strokes=ba(this.scene,72),this.cleave=L0(this.scene,Xo,W,this.strokes),this.images=Zi(this.scene,Vn),this.footfalls=Cr(()=>an),this.bow=I0(this.scene,t.uTime,this.pools,Ue),this.riftSystem=J0(t,this.scene),this.fx={pools:this.pools,push:Ue,strokes:this.strokes,height:W,team:0,calm:1,press:(...c)=>an?.turf?.press(...c)}}warm(t){this.ensureInit(),this.images?.warm(t?.root.getObjectByProperty("isSkinnedMesh",!0))}dodger(t,c,n){let d=null,p=2.6;for(const i of c){const l=Math.hypot(i.x-t.x,i.z-t.z);i.hp>0&&i.dash>0&&l<p&&([d,p]=[i,l])}const a=d&&n(d.id);return a?.root.visible?Hr(a):null}effect(t,c,n,d,p){const{fx:a,pools:i}=this;if(!this.bow.effect(t))switch(t.type){case"propDust":{const l=t.age/t.life;return ta.set(t.x+t.dx*l*.35,.28+.34*l,t.z+t.dz*l*.35),Ue(i.puffs,ta,Vr.identity(),Nr.setScalar(.7+.9*l),.52*(1-l),0,Dr(t.seed??0,3),0,.58,.43,.32)}case"gale":return Mr(t,this.strokes,i,Ue,W,a.calm);case"nova":return Tr(t,a);case"impact":return gi(t,a),zi(t,i,Ue);case"slash":return vi(t,a);case"slam":return yi(t,a);case"lunge":return bi(t,a);case"dust":return Wi(t,a);case"echo":ji(t,a),a.calm===1&&this.images.add(this.dodger(t,n,d),`${t.seed}:${t.x.toFixed(2)}`,p-t.age,t.life);return;case"evade":return Xi(t,a);case"blink":return Mi(t,i,Ue);case"flake":return $s(t,i,Ue);case"burst":return Ts(t,a),Rs(t,i,Ue);case"hit":case"chip":return Lr.has(t.kind)?$s(t,i,Ue):(t.type==="hit"&&Ts(t,a),Rs(t,i,Ue))}}shot(t,c,n,d){const{pools:p}=this;t.kit==="flame"?(t.kind==="arrow"&&s0(t,p,Ue),this.bow.shot(t,c,n(t.owner),d)):t.kit==="frost"&&t.kind==="shard"&&n0(t,c,p,Ue)}update(t,c){if(!ea||(this.ensureInit(),!this.pools))return;for(const f of Object.values(this.pools))f.n=0;const n=t.clock||t.t||0,d=t.p?.team??0,p=Tn();this.sharedUniforms.uTime.value=n;const{airSky:a,airMoon:i}=ua().cinema;this.sharedUniforms.uAir.value.set(...a.map((f,g)=>1.6*f+1.5*i[g])),Object.assign(this.fx,{team:d,calm:p}),this.bow.begin(),this.footfalls.update(t,c,n,this.marks,this.fx);const l=t.multiHero?t.fighters.filter(f=>f.isHero&&f.heroId==="rook"&&!f.unseen):t.kit?[]:[t.p];for(const f of l)f&&No(f,c(f.id))&&wi(f,this.pools,Ue);for(const f of t.fighters){const g=f===t.p||f.isHero?c(f.id):null;!g?.rig?.cue||!No(f,g)||(yr(g.rig.cue,n,this.fx),this.bow.pose(f,g,n))}for(const f of t.fx)this.effect(f,t,l,c,n);an?.turf?.mesh.visible&&dr(l,t.fx,this.fx);const r=f=>{const g=t.fighters[f];return!!g&&!g.unseen&&No(g,c(f))},m=Math.min(La,t.shotLead??0);for(const f of t.shots)this.shot(f,n,r,m);const x=t.multiHero?t.fighters:t.enemies??t.bots;hr(x,n,this.fx);for(const f of x)f?.hp&&f.burn&&!f.unseen&&this.bow.burning(f,n);for(const f of t.bolts??[])f.arrow&&tr(f,t.t,(t.fighters[f.owner]?.team??0)===d,this.fx);Di(this.marks,t,W,{showFill:Ia.warnings,calm:p<1}),this.lastStats.tells=ir(x,c,this.fx);let u=this.cleave(l,c,n)+this.images.update(n,p===1?1:0)+this.bow.flush(this.lastStats);this.lastStats.strokes=this.strokes.flush(),this.lastStats.marks=this.marks.flush(),u+=(this.lastStats.strokes?1:0)+(this.lastStats.marks?1:0);for(const[f,g]of Object.entries(this.pools))Ti(g),this.lastStats[f]=g.n,g.n>0&&u++;const{riftTears:v,riftArcSegments:o,riftDraws:h,riftVisible:s,riftArcHz:y}=this.riftSystem.update(t,n,Xo,this.sharedUniforms);Object.assign(this.lastStats,{riftTears:v,riftArcSegments:o,riftDraws:h,riftVisible:s,riftArcHz:y,draws:u+h})}}const sc=new Gr;export{sc as a,ea as v};

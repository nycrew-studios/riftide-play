import{m as zn,s as ae,c as pe,d as In,W as Zs,P as Rt,T as Ze,a as St,w as Bn,x as di}from"./render-DnZDK2lM.js";import"./world-DMVhD3JX.js";import{D as pi,s as Jt,b as mi,n as ui,S as hi}from"./flight-vNBWz4Pe.js";import{y as Aa,z as re,A as xi,r as Es,B as at}from"./ruins-B7Xy8BUl.js";import{tier as Ls}from"./tier-C_519-c-.js";import"./three.module-ThdhuBBd.js";import{volley as uo,shot as Xn}from"./kit-DWh6QOIW.js";import{height as B}from"./ground-BYy1eIwb.js";import{V as C,eK as ne,bG as ro,cY as fi,a9 as vi,ab as gi,L as yi,dA as Lo,F as Fo,dB as Vo,d8 as Pe,dH as ht,S as ke,_ as No,a5 as Dt,J as Vs,bs as Do,D as rt,c as gt,B as Co,dG as wi,ar as Mt,az as co,a6 as ka,A as $a,ew as Fa,cW as bn,cM as zi,bE as bi,ez as Mi,dz as Ta,dC as Ra,M as Ia,C as Si,f4 as Ai,f2 as ki,l as $i,eY as Fi}from"./three.core-ChG_Aowe.js";import{e as Po,L as Cn,ae as Ti,r as Ca,s as Pa,b as Me,c as Ri,g as ws,j as Ii,af as Ci,J as Pi}from"./confirmWindow-26N5QjKz.js";import{c as Nn,S as qa,g as Ua,h as Ho,e as qi,P as De,i as Oa}from"./glb-motion-BukGugYk.js";import{m as zs}from"./impact-squash-CxBaqkJi.js";import{c as Ui,a as _a}from"./biomes-CzvKR0kF.js";import{bp as Oi,a3 as we,bq as _i,aX as Ei,a_ as Yn,br as Ae,bs as Ht,bt as Ea,bu as Li,ai as bs,X as qo,bv as Ms,U as Vi}from"./posesBundle-BPpn4WPx.js";import{m as La}from"./BufferGeometryUtils-BEGqQ8ax.js";import"./encounter-BXSKCwOF.js";import{a as Ni}from"./picture-US2XMS-A.js";import{z as Di}from"./fights-_NjRXwU5.js";import{n as Hi,t as Wi}from"./pose--sFic211.js";const Va=[1,1.25,.6],Gi=[1,1.3,.72],ji=[1,1.25,.62],Na=e=>Va[e?.wv??0]??1,Bi=(e,t,s)=>t-(t-e)*s,Pn=e=>ji[e.wv??0]??1;function Xi(e,t){if(t.big!==void 0)return t.big;const s=t.by===void 0?null:e.fighters?.[t.by];return t.big=s&&!(s.gale>0)&&!(s.art>0)&&t.kind!=="burn"?Gi[s.wv??0]??1:1}const q=(e,t)=>{const s=ae(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)},tt=new C,Ye=new ne,ot=new C,Ks=new ro,Ss=new C(0,1,0),_t=new C,Js=new ne;function Yi(e,t,s,o){const d=Pn(e),m=(1-.9*(e.launchWeight??0))*d,c=e.c??0,n=e.y??B(e.x,e.z)+.82,l=e.dx??0,a=e.dy??0,u=e.dz??1;_t.set(l,a,u).normalize(),Ye.setFromUnitVectors(Ss,_t),Ks.set(0,t*11+e.seed*5,0),Js.setFromEuler(Ks),Ye.multiply(Js),tt.set(e.x,n,e.z).addScaledVector(_t,-.82*m),ot.set(.72,1.06,.72).multiplyScalar(m*(1+.3*c)),o(s.icicles,tt,Ye,ot,.98,.55,.9,0),_t.set(-l,-a,-u).normalize(),Ye.setFromUnitVectors(Ss,_t),tt.set(e.x-l*.52*m,n-a*.52*m,e.z-u*.52*m),ot.set(.36*d*(1+.3*c),1.35*m*(1+.8*c),.36*d*(1+.3*c)),o(s.flames,tt,Ye,ot,.85,1,e.seed,1);for(let p=0;p<6;p++){const x=(e.t*8+q(e.seed,p))%1,v=(.35+x*1.45)*m,i=ae(t*14+p*2.1)*.16*x,h=pe(t*12+p*1.7)*.14*x;tt.set(e.x-l*v+i,n-a*v+h,e.z-u*v+i*.5),Ye.identity();const r=(.14+.1*q(e.seed,p+10))*(1-x*.55)*d;ot.set(r,r*2,r),o(s.flames,tt,Ye,ot,(1-x)*.92,1,e.seed+p,1)}for(let p=0;p<2;p++){const x=(.55+p*.55)*m;tt.set(e.x-l*x,n-a*x,e.z-u*x),Ye.identity();const v=(.34+.18*p)*d;ot.set(v,v,v),o(s.puffs,tt,Ye,ot,.28-.1*p,.55,q(e.seed,p+950),0,.52,.9,1)}}function Zi(e,t,s){const o=e.y??B(e.x,e.z)+.95,d=e.dx??0,m=e.dy??0,c=e.dz??1;_t.set(-d,-m,-c).normalize(),Ye.setFromUnitVectors(Ss,_t),tt.set(e.x,o,e.z);const n=zn(1.12,(e.shaft??0)/1.08,e.launchWeight??0),l=1.12*Pn(e);ot.set(l,n,l),s(t.arrows,tt,Ye,ot,1,1,e.seed,0)}const{sin:Mn,cos:Da,PI:Ha,min:Wa,max:As,exp:Ki,hypot:Ga,sqrt:ja}=Math,Oe=2*Ha,de=e=>Wa(1,As(0,e)),D=(e,t,s)=>e+(t-e)*s,ze=e=>(e=de(e),e*e*(3-2*e)),ut=e=>1-(1-de(e))**3;function oo(e,t,s,o,d,{cone:m,count:c,speed:n,life:l,seed:a,floor:u=-1/0,width:p=.028,gravity:x=8,drag:v=2.6,length:i=.055}){const h=t.age;for(let r=0;r<c;r++){const y=l*(.45+.55*q(a,r+11));if(h>=y)continue;const f=h/y,g=q(a,r+23)*Oe,w=2*q(a,r+37)-1,M=ja(As(0,1-w*w));let z=s+m*M*Da(g),S=o+m*w*.8,k=d+m*M*Mn(g);const A=n*(.35+.75*q(a,r+51))/As(.2,Ga(z,S,k));z*=A,S*=A,k*=A;const F=Ki(-v*h),V=(1-F)/v,I=t.x+z*V,b=t.z+k*V;let $=t.y+S*V-.5*x*h*h,R=S*F-x*h;$<u+.03&&($=u+.03,R=0);const P=z*F*i,O=R*i,E=k*F*i;e.spark(I-P,$-O,b-E,P,O,E,p*(1-.5*f),1-f*f,1-.55*f)}}function Ba(e,t,s,o,{r:d,count:m,rate:c,rise:n,time:l,seed:a,alpha:u,inner:p=0,size:x=.026}){for(let v=0;v<m;v++){const i=(l*c*(.7+.6*q(a,v+3))+q(a,v+5))%1,h=q(a,v+7)*Oe+i*1.4*(v%2?1:-1),r=d*ja(D(p*p,1,q(a,v+9))),y=n*i*(.6+.6*q(a,v+13)),f=.12*Mn(l*6+v*2.4)*i;e.spark(t+Da(h)*r+f,s+.05+y,o+Mn(h)*r,f*.4,.1+.05*i,.02,x,u*Mn(Ha*Wa(1,i*1.1))**.6,1-.5*i)}}function so(e,t,s,o){const d=Ga(e,s)||1,m=s/d,c=-e/d;return o[0]=t*c,o[1]=s*m-e*c,o[2]=-t*m,o}const{sin:ce,cos:$e,PI:Zn,min:Wt,max:Ji,sqrt:Qs,hypot:Qi,exp:er}=Math,Go=new C,e0=new C,Fe=new C,t0=new C(0,1,0),jo=new ne,o0=new C,ho=new C,Bo=[0,0,0];function tr({bird:e,fire:t,ground:s,ribbon:o,lights:d,density:m,still:c,pools:n,push:l}){function a(r,y,f){const g=y.charge,{x:w,y:M,z}=y.position,S=ce(r.aim),k=$e(r.aim),A=B(r.x,r.z),F=S*.46,V=.89,I=k*.46;so(F,V,I,Bo),e.add(w,M+.12,z,F,V,I,...Bo,D(.35,.92,g),D(.12,1.05,g),D(1,.2,g),D(.72,0,ze(g*1.3)),g,.5,r.id??0),t.glow(w,M,z,.5+.9*g,.6*g,.7),t.glint(w,M+.1,z,.6*g,g*g,0);const b=Math.round(26*m);for(let $=0;$<b;$++){const R=(g*1.5+q(3,$))%1,P=$*2.4+R*5,O=D(1.15,.22,R);t.spark(r.x+$e(P)*O,A+.1+2.3*R,r.z+ce(P)*O,-ce(P)*.16,.2,$e(P)*.16,.024,g*ce(Zn*R),.5+.5*R)}s.pool(r.x,A,r.z,2.4,.7*g,.6),d.add(w,M+.3,z,34*g,7)}function u(r){const y=de(r.age/r.life),f=r.y??B(r.x,r.z);s.sigil(r.x,f,r.z,r.r,y,1,r.seed,0);const g=Math.round(24*m);for(let w=0;w<g;w++){const M=(r.age*1.9+q(r.seed,w))%1,z=w*Oe/g+y;q(r.seed,w+50)>.25+y||t.spark(r.x+$e(z)*r.r*.98,f+.05+M*D(.3,1.3,y),r.z+ce(z)*r.r*.98,-ce(z)*.05,.14,$e(z)*.05,.024,(1-M)*ze(y*4),1-.5*M)}d.add(r.x,f+.9,r.z,3+17*y*y,5.5)}function p(r,y,f,g){const w=Zn/2+y*Oe/3;return g.x=r.x+ce(w)*uo.r*.6,g.z=r.z+$e(w)*uo.r*.6,g.y=B(g.x,g.z),g.a=w,Math.abs(g.y-f)<=1.15}const x={x:0,y:0,z:0,a:0};function v(r,y,f){const g=de((r.t+f)/uo.flight),w=r.y??B(r.x,r.z),M=y&&Number.isFinite(r.fx)&&Number.isFinite(r.fz);if(!M&&g<.5)return;const z=M?Math.atan2(r.x-r.fx,r.z-r.fz):0,S=ce(z),k=$e(z),A=M?r.fx+S*.42:r.x-.01*S,F=M?r.fz+k*.42:r.z-.01*k,V=M?B(A,F)+1.6:w+1.6;for(let j=-1;j<=1;j++){if(!p(r,j,w,x))continue;const H=ce(x.a-z)*1.5,K=3.1+.5*$e(x.a-z),ee=4*g*(1-g),X=4-8*g,_=A+(x.x-A)*g+k*H*ee,me=F+(x.z-F)*g-S*H*ee,Q=V+(x.y-V)*g+K*ee,Y=x.x-A+k*H*X,se=x.y-V+K*X,G=x.z-F-S*H*X;Fe.set(-Y,-se,-G).normalize(),jo.setFromUnitVectors(t0,Fe),Go.set(_,Q,me),l(n.arrows,Go,jo,e0.setScalar(1.3),1,1,r.seed+j,0);const _e=Wt(g,.34),ue=g-_e,Xe=4*ue*(1-ue);o.stroke(_,Q,me,_-Y*_e/2,Q-se*_e/2,me-G*_e/2,A+(x.x-A)*ue+k*H*Xe,V+(x.y-V)*ue+K*Xe,F+(x.z-F)*ue-S*H*Xe,.15,.95);for(let te=0;te<3;te++){const ge=.85-.2*te;t.flame(_+Fe.x*te*.32,Q+Fe.y*te*.32,me+Fe.z*te*.32,Fe.x*ge,Fe.y*ge,Fe.z*ge,.22-.04*te,.95-.25*te,r.seed+j+te,1-.2*te)}}const I=3.5,b=A+(r.x-A)*g,$=F+(r.z-F)*g,R=V+(w+.3-V)*g+I*4*g*(1-g);let P=r.x-A,O=w+.3-V+I*(4-8*g),E=r.z-F;const U=Qi(P,O,E)||1;P/=U,O/=U,E/=U,so(P+S*.02,O,E+k*.02,Bo);const N=g<.5?D(.35,1.1,ze(g/.42)):D(1.1,.16,ze((g-.58)/.36)),L=D(.95,1.95,ze(g*1.3));e.add(b,R,$,P+S*.02,O,E+k*.02,...Bo,L,N,c()?.15:D(-.5,.75,.5+.5*ce(g*13-1)),0,1,1.05,r.seed);const T=Math.round(11*D(.6,1,m));for(let j=T-1;j>=0;j--){const H=j/T,K=.5+H*2.6*Wt(1,g*3),ee=1.2*(1-.4*H),X=.25*ce(j*2.4+g*9)*H;t.flame(b-P*K+k*X,R-O*K,$-E*K-S*X,-P*ee,-O*ee,-E*ee,.46*(1-.5*H),.85*(1-H),r.seed+j*.4,1-.5*H,H)}t.glow(b,R,$,1.9,.5,.7);const W=ze((g-.35)/.65);s.pool(r.x,w,r.z,uo.r*1.6,.9*W,.8),d.add(b,Ji(R-.3,w+.8),$,D(28,64,W),9)}function i(r){const y=r.r??uo.r,f=de(r.age/r.life),g=r.y??B(r.x,r.z),w=r.seed,M=ut(f*1.25);s.shock(r.x,g,r.z,y*1.75,f,1,w);const z=Math.round(12*m);for(let b=0;b<z;b++){const $=de((f-.08)/.92),R=b*Oe/z+q(w,b)*.7,P=y*(.35+.75*ut($))*(.7+.4*q(w,b+5));$>0&&t.smoke(r.x+$e(R)*P,g+.35+1.7*$*q(w,b+8),r.z+ce(R)*P,.55+.75*$,.62*(1-$)*Wt(1,$*7),w+b,$,.9)}const S=m===1?9:6;for(let b=0;b<S;b++){const $=b*Oe/S+.5*q(w,b+20),R=y*.8*M*(.75+.35*q(w,b+30)),P=r.x+$e($)*R,O=r.z+ce($)*R,E=B(P,O);Math.abs(E-g)>1.05||t.blast(P,E+.34+.5*f,O,(.42+.62*M)*(.8+.4*q(w,b+40)),1-f*f,w+b*1.7,Wt(1,f*1.04+.06*q(w,b)))}const k=Math.round(14*D(.6,1,m)),A=ce(Zn*Wt(1,.12+f*1.02))**.7;for(let b=0;b<k;b++){const $=b*Oe/k+q(w,b+60),R=y*.34*Qs(q(w,b+70))*(1+.8*M),P=(1.7+2*q(w,b+80))*A;t.flame(r.x+$e($)*R,g-.05,r.z+ce($)*R,$e($)*.35,P,ce($)*.35,(.52+.32*q(w,b+90))*(1-.4*f),(1-f**3)*.95,w+b*.9,1,f*.8)}t.blast(r.x,g+.75+.5*f,r.z,y*(.5+.52*M),1-f**2,w+5,Wt(1,f*1.35)),o0.setFromMatrixColumn(In.matrixWorld,1),ho.setFromMatrixColumn(In.matrixWorld,2);const F=ut(f*1.15),V=ze((f-.4)/.6),I=c()?.1:D(-.62,.42,ze(f*3.2))-.55*ze((f-.34)/.4);Fe.copy(o0).multiplyScalar(.96).addScaledVector(ho,.1).normalize(),e.add(r.x,g+.45+1.35*F,r.z,Fe.x,Fe.y,Fe.z,ho.x,ho.y,ho.z,y*D(.72,1.16,ut(f*2.4)),D(.3,1.34,ut(f*3)),I,V,1,.82,w),t.glow(r.x,g+1.5+F,r.z,y*1.9,.4*(1-f)**1.2,.3),oo(t,{x:r.x,y:g+.3,z:r.z,age:r.age},0,1.15,0,{cone:1.1,count:Math.round(74*m),speed:11,life:r.life,seed:w,floor:g,width:.038,gravity:10}),f<.3&&t.glint(r.x,g+.7,r.z,y*1.8*(1-f/.3),1-f/.3,.3),d.add(r.x,g+1.5,r.z,105*(1-f)**1.7,12),Aa(r.x,g+.4,r.z,r.age,y*1.7)}function h(r,y){const f=r.y??B(r.x,r.z),g=de((r.life-r.t)/.42),w=ze((r.t-.22)/.4),M=de(r.t/r.life);s.embers(r.x,f,r.z,r.r,M,g,r.seed,0);for(let A=-1;A<=1;A++)p(r,A,f,x)&&(Fe.set((r.x-x.x)*-.12,1,(r.z-x.z)*-.12+.1),c()||(Fe.x+=.13*er(-r.t*12)*ce(72*r.t)),jo.setFromUnitVectors(t0,Fe.normalize()),Go.set(x.x,x.y-.07,x.z),l(n.arrows,Go,jo,e0.setScalar(1.15),g,de(1-r.t),r.seed+A,0),t.flame(x.x,x.y+.02,x.z,0,.85*w,0,.3,g*.9,r.seed+A,.95));const z=m===1?26:15;for(let A=0;A<z;A++){const F=A*Oe/z+.12*q(r.seed,A),V=r.r*(.9-.1*q(r.seed,A+5)),I=r.x+ce(F)*V,b=r.z+$e(F)*V,$=B(I,b);if(Math.abs($-f)>1.05)continue;const R=(.5+1.05*q(r.seed,A+10)**1.6)*w*D(1.1,.66,M);t.flame(I,$-.03,b,-ce(F)*.1,R,-$e(F)*.1,.27+.17*q(r.seed,A+15),g*.88,r.seed+A*.61,.84-.3*M)}const S=m===1?9:4;for(let A=0;A<S;A++){const F=A*2.4+r.seed,V=r.r*.62*Qs((A+.5)/S),I=r.x+ce(F)*V,b=r.z+$e(F)*V,$=B(I,b);Math.abs($-f)<1.05&&t.flame(I,$-.02,b,0,.36*w*(1.2-.5*M),0,.26,g*.7,r.seed+A+40,.85-.3*M)}Ba(t,r.x,f,r.z,{r:r.r*.95,count:Math.round(30*m),rate:.75,rise:2.3,time:y,seed:r.seed,alpha:g*w});const k=c()?1:1+.1*ce(y*17)+.07*ce(y*29+1);d.add(r.x,f+1.1,r.z,30*g*D(1,.5,M)*k,7.5)}return{charge:a,sight:u,dive:v,impact:i,field:h}}const ct=128,or=(e,t,s)=>{const o=Math.sin(e*127.1+t*311.7+s*74.7)*43758.5453;return o-Math.floor(o)},n0=e=>e*e*(3-2*e);function Kn(e,t,s,o){const d=e*s,m=t*s,c=Math.floor(d),n=Math.floor(m),l=n0(d-c),a=n0(m-n),u=(p,x)=>or((c+p)%s,(n+x)%s,o);return(u(0,0)*(1-l)+u(1,0)*l)*(1-a)+(u(0,1)*(1-l)+u(1,1)*l)*a}let Qe;function Dn(){if(Qe)return Qe;const e=new Uint8Array(ct*ct*4);for(let t=0;t<ct;t++)for(let s=0;s<ct;s++){const o=s/ct,d=t/ct,m=(t*ct+s)*4;let c=0,n=0,l=0,a=.54,u=0;for(let x=0;x<4;x++){const v=4<<x;c+=a*Kn(o,d,v,1+x),n+=a*Kn(o,d,v,11+x),l+=a*(1-Math.abs(2*Kn(o,d,v,21+x)-1)),u+=a,a*=.5}const p=x=>255*Math.min(1,Math.max(0,(x/u-.5)*1.75+.5));e[m]=p(c),e[m+1]=p(n),e[m+2]=255*(l/u)**3,e[m+3]=255}return Qe=new fi(e,ct,ct),Qe.wrapS=Qe.wrapT=vi,Qe.magFilter=gi,Qe.minFilter=yi,Qe.generateMipmaps=!0,Qe.needsUpdate=!0,Qe}const Hn=`
uniform sampler2D fireTex;
uniform float uTime;
vec3 fireRamp(float h) {
vec3 c = mix(vec3(.07,.002,.005), vec3(.62,.020,.008), smoothstep(0., .28, h));
c = mix(c, vec3(1.35,.145,.006), smoothstep(.22, .52, h));
c = mix(c, vec3(2.0,.56,.022), smoothstep(.50, .76, h));
c = mix(c, vec3(2.7,1.35,.20), smoothstep(.74, .92, h));
return mix(c, vec3(4.2,3.1,1.5), smoothstep(.92, 1.02, h));
}`,nr=0,sr=1,ar=2,ir=3,rr=4,cr=5,Xo=12;function lr(e,t,s){const o=new Lo;o.setIndex([0,1,2,2,1,3]),o.setAttribute("position",new Fo([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const d=new Vo(new Float32Array(s*Xo),Xo);d.setUsage(Pe);for(const[a,u]of["iPos","iAxis","iMeta"].entries())o.setAttribute(u,new ht(d,4,a*4));const m=new ke({uniforms:{uTime:t,fireTex:{value:Dn()}},transparent:!0,depthWrite:!1,side:rt,forceSinglePass:!0,blending:Do,blendEquation:Vs,blendSrc:Dt,blendDst:No,vertexShader:`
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
${Hn}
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
}`}),c=new gt(o,m);c.frustumCulled=c.visible=!1,c.renderOrder=6,e.add(c);let n=0;function l(a,u,p,x,v,i,h,r,y,f,g,w){if(n>=s||!(y>.01)||!(r>.002))return;const M=d.array;let z=n++*Xo;M[z++]=u,M[z++]=p,M[z++]=x,M[z++]=y,M[z++]=v,M[z++]=i,M[z++]=h,M[z++]=r,M[z++]=a,M[z++]=f%97,M[z++]=g,M[z]=w}return{flame:(a,u,p,x,v,i,h,r,y,f=1,g=0)=>l(nr,a,u,p,x,v,i,h,r,y,g,f),glow:(a,u,p,x,v,i=0)=>l(sr,a,u,p,0,0,0,x,v,0,.5,i),spark:(a,u,p,x,v,i,h,r,y=1)=>l(ar,a,u,p,x,v,i,h,r,0,0,y),smoke:(a,u,p,x,v,i,h,r=0)=>l(ir,a,u,p,0,0,0,x,v,i,h,r),blast:(a,u,p,x,v,i,h,r=1)=>l(rr,a,u,p,0,0,0,x,v,i,h,r),glint:(a,u,p,x,v,i=0)=>l(cr,a,u,p,0,0,0,x,v,i,0,1),flush(){return o.instanceCount=n,c.visible=n>0,n&&(d.clearUpdateRanges(),d.addUpdateRange(0,n*Xo),d.needsUpdate=!0),n=0,o.instanceCount}}}function dr(e){const t=Array.from({length:e},()=>({power:0,x:0,y:0,z:0,reach:7}));return{add(s,o,d,m,c=7){if(!(m>.05))return;let n=t[0];for(const l of t)l.power<n.power&&(n=l);m<=n.power||(n.power=m,n.reach=c,n.x=s,n.y=o,n.z=d)},flush(){let s=0;for(const o of t)o.power&&(s++,re(o.x,o.y,o.z,1,.195,.025,o.power,o.reach),o.power=0);return s}}}const{sin:Gt,cos:Yo,hypot:pr,PI:s0}=Math,a0=[0,0,0];function mr({bird:e,fire:t,ground:s,ribbon:o,lights:d,density:m,still:c}){function n(a,u,p){const x=de(1-a.dash/pi),i=pr(a.vx,a.vz)>.1?Math.atan2(a.vx,a.vz):a.yaw,h=Gt(i),r=Yo(i),y=ze((x-.1)/.58);so(h,0,r,a0),e.add(a.x-h*.34,u+.46,a.z-r*.34,h,.02,r,...a0,D(1.05,1.42,y),D(.05,1.12,y),c()?.25:D(1.22,-.18,ze((x-.15)/.75)),D(.55,0,ze(x/.22)),.8,-D(.4,1.1,x),a.id??0);for(let g=-1;g<=1;g+=2){const w=g*D(.35,1.62,y),M=2.6*x;if(M<.15)continue;const z=c()?0:.7*Gt(s0*x);o.stroke(a.x+r*w,u+.62+z*.5,a.z-h*w,a.x+r*w*.9-h*M*.5,u+.75+z,a.z-h*w*.9-r*M*.5,a.x+r*w*.35-h*M,u+.35,a.z-h*w*.35-r*M,.1,.9*Gt(s0*de(x*1.1)))}const f=Math.round(16*m);for(let g=0;g<f;g++){const w=(p*4+q(7,g))%1,M=(q(9,g)-.5)*2.5*y,z=w*1.6;t.spark(a.x+r*M-h*z,u+.3+q(5,g)*.8+.3*w,a.z-h*M-r*z,h*.24,.02,r*.24,.028,1-w,1-.4*w)}t.glow(a.x,u+.6,a.z,1.6,.42,.4),s.pool(a.x,u,a.z,2.6,.8,.5),d.add(a.x,u+1.1,a.z,40,7.5)}function l(a){const u=de(a.age/a.life),p=B(a.x,a.z),x=a.dx??0,v=a.dz??1,i=ut(u);s.shock(a.x,p,a.z,1.6,u,.85,a.seed);for(let h=0;h<Math.round(6*m);h++){const r=h*Oe/6;t.smoke(a.x+Yo(r)*.7*i-x*.4*i,p+.2+.7*u,a.z+Gt(r)*.7*i-v*.4*i,.35+.5*u,.45*(1-u),a.seed+h,u,.6)}for(let h=0;h<5;h++){const r=(h-2)*.48,y=-x*Yo(r)+v*Gt(r),f=-v*Yo(r)-x*Gt(r),g=(1.1-.15*Math.abs(h-2))*(.3+.9*i);t.flame(a.x,p+.1,a.z,y*g,.55*(1-u)+.12,f*g,.32*(1-u),(1-u)**.8,a.seed+h,1,u)}t.blast(a.x-x*.3*i,p+.4,a.z-v*.3*i,.4+.42*i,(1-u)**.8,a.seed,de(u*1.3)),oo(t,{x:a.x,y:p+.3,z:a.z,age:a.age},-x,.6,-v,{cone:.7,count:Math.round(28*m),speed:7.5,life:a.life,seed:a.seed,floor:p})}return{wear:n,takeoff:l}}const i0=0,ur=1,r0=2,hr=3,c0=5200,l0=27e3,Zo=13,xr=1.16,fr=.045;function vr(e,t){const s=new Co,o=new wi(new Float32Array(c0*Zo),Zo);o.setUsage(Pe),s.setAttribute("position",new ht(o,3,0)),s.setAttribute("local",new ht(o,3,3)),s.setAttribute("state",new ht(o,4,6)),s.setAttribute("extra",new ht(o,3,10));const d=new Mt(new Uint16Array(l0),1);d.setUsage(Pe),s.setIndex(d);const m=new ke({uniforms:{uTime:t,fireTex:{value:Dn()}},transparent:!0,depthWrite:!1,side:rt,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:Do,blendEquation:Vs,blendSrc:Dt,blendDst:No,vertexShader:`
attribute vec3 local, extra; attribute vec4 state;
varying vec3 vLocal, vExtra; varying vec4 vState;
void main() {
vLocal = local; vState = state; vExtra = extra;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,fragmentShader:`
varying vec3 vLocal, vExtra; varying vec4 vState;
${Hn}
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
}`}),c=new gt(s,m);c.frustumCulled=c.visible=!1,c.renderOrder=1,e.add(c);let n=0,l=0,a=0;function u(p,x,v,i,h,r,y,f,g,w=1,M=0){const z=r+1;if(!(f>.01)||!(h>.02)||n+z*z>c0||l+r*r*6>l0)return;const S=o.array,k=d.array,A=p===i0||p===r0?xr:1;let F=n*Zo;for(let V=0;V<z;V++)for(let I=0;I<z;I++){const b=(I/r*2-1)*A,$=(V/r*2-1)*A,R=x+b*h,P=i+$*h,O=B(R,P),E=Math.abs(O-v)<1.05;if(S[F++]=R,S[F++]=(E?O:v)+fr,S[F++]=P,S[F++]=b,S[F++]=$,S[F++]=E?1:0,S[F++]=p,S[F++]=y,S[F++]=f,S[F++]=g%13,S[F++]=h,S[F++]=w,S[F++]=M,I&&V){const U=n+V*z+I;k[l++]=U-z-1,k[l++]=U-1,k[l++]=U-z,k[l++]=U-z,k[l++]=U-1,k[l++]=U}}n+=z*z,a++}return{sigil:(p,x,v,i,h,r,y,f)=>u(i0,p,x,v,i,14,h,r,y,1,f),shock:(p,x,v,i,h,r,y)=>u(ur,p,x,v,i,14,h,r,y),embers:(p,x,v,i,h,r,y,f)=>u(r0,p,x,v,i,14,h,r,y,1,f),pool:(p,x,v,i,h,r=0)=>u(hr,p,x,v,i,8,0,h,0,r),flush(){const p=a;return s.setDrawRange(0,l),c.visible=l>0,l&&(o.clearUpdateRanges(),o.addUpdateRange(0,n*Zo),o.needsUpdate=!0,d.clearUpdateRanges(),d.addUpdateRange(0,l),d.needsUpdate=!0),n=l=a=0,p}}}const{sin:jt,cos:Jn,PI:xo,pow:Bt,sqrt:gr,max:d0}=Math,dt=(e,t,s)=>e+(t-e)*s,p0=[[.07,.035,.17],[.36,.075,.06],[.68,.06,.25],[.98,.03,.16]];function Qn(e){const t=Math.min(2,Math.floor(e*3)),s=e*3-t;return[0,1,2].map(o=>dt(p0[t][o],p0[t+1][o],s))}function yr(){const e=[],t=[],s=[],o=[];let d=0;function m(a,u,p,x,v,{side:i=1,lift:h=0,bend:r=.16,rise:y=0,steps:f=7,blunt:g=0}={}){const w=(jt(++d*91.7)*43758.5453%1+1)%1,M=e.length/3;for(let z=0;z<=f;z++){const S=z/f,k=u-r*S*S,A=a[0]+Jn(k)*p*S,F=a[2]+jt(k)*p*S,V=a[1]+h*p*S+y*p*S*S,I=x*Bt(S+.03,.42)*(g?gr(d0(0,1-Bt(S,7))):Bt(d0(0,1-Bt(S,2.6)),.72));for(let b=-1;b<=1;b++)e.push(i*(A-jt(k)*I*b),V+(b?0:.22*I),F+Jn(k)*I*b),t.push(S,b,v,w),s.push(i*a[0],a[1],a[2]);if(z)for(let b=0;b<2;b++){const $=M+(z-1)*3+b;o.push($,$+1,$+3,$+3,$+1,$+4)}}}const c=[[-.4,0,.012,.012],[-.3,0,.055,.045],[-.14,0,.105,.09],[.03,.01,.135,.12],[.17,.03,.125,.115],[.29,.07,.083,.083],[.38,.115,.062,.066],[.46,.135,.066,.066],[.53,.13,.05,.05],[.58,.118,.024,.026],[.69,.075,.003,.003]],n=10;c.forEach(([a,u,p,x],v)=>{for(let i=0;i<=n;i++){const h=i*2*xo/n;if(e.push(jt(h)*p,u+Jn(h)*x,a),t.push(1-v/(c.length-1),2*i/n-1,0,.5),s.push(0,u,a),v&&i){const r=v*(n+1)+i;o.push(r-n-2,r-1,r-n-1,r-n-1,r-1,r)}}});for(const a of[1,-1]){for(let u=0;u<10;u++){const p=u/9,x=Qn(dt(.66,.99,p));m(x,dt(-1.34,.2,Bt(p,.86)),.57+.34*jt(xo*dt(.16,.8,p)),.064,1,{side:a,bend:.3,rise:.07,steps:9})}for(let u=0;u<10;u++){const p=u/9;m(Qn(dt(.02,.66,p)),dt(-1.74,-1.36,p),dt(.44,.6,p),.066,1,{side:a,bend:.1,blunt:1})}for(const[u,p,x,v]of[[1,13,.36,.058],[2,13,.22,.05],[3,14,.12,.036]])for(let i=0;i<p;i++){const h=(i+u%2*.4)/p,r=Qn(dt(.01,.985,h));r[1]+=.014+.017*u,r[2]+=.012*u,m(r,dt(-1.72,-.38,Bt(h,1.7)),x*(.88+.3*jt(xo*h)),v,2,{side:a,bend:.12,blunt:1,steps:5})}}for(const[a,u,p]of[[.54,.78,.05],[-.54,.78,.05],[.34,1.18,.058],[-.34,1.18,.058],[.15,1.62,.062],[-.15,1.62,.062],[0,1.98,.072]])m([a*.08,.005,-.27],-xo/2+a,u,p,3,{bend:a*.75,steps:15});for(const[a,u]of[[.4,.2],[-.4,.2],[.17,.28],[-.17,.28],[0,.34]])m([a*.06,.185,.45],-xo/2+a,u,.022,4,{lift:.62,bend:a,rise:-.2,steps:6});const l=new Lo;return l.setAttribute("position",new Fo(e,3)),l.setAttribute("feather",new Fo(t,4)),l.setAttribute("hinge",new Fo(s,3)),l.setIndex(o),l}const m0=24,Ko=16;function wr(e,t){const s=yr(),o=new Vo(new Float32Array(m0*Ko),Ko);o.setUsage(Pe);for(const[a,u]of["iPos","iFwd","iUp","iPose"].entries())s.setAttribute(u,new ht(o,4,a*4));const d=new ke({uniforms:{uTime:t,fireTex:{value:Dn()}},side:rt,vertexShader:`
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
${Hn}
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
}`}),m=new gt(s,d);m.frustumCulled=m.visible=!1,m.renderOrder=2,e.add(m);let c=0;function n(a,u,p,x,v,i,h,r,y,f,g,w,M,z,S,k){if(c>=m0||!(f>.02)||!(M<.99))return;const A=o.array;let F=c++*Ko;A[F++]=a,A[F++]=u,A[F++]=p,A[F++]=f,A[F++]=x,A[F++]=v,A[F++]=i,A[F++]=k%17,A[F++]=h,A[F++]=r,A[F++]=y,A[F++]=z,A[F++]=g,A[F++]=w,A[F++]=M,A[F]=S}function l(){return s.instanceCount=c,m.visible=c>0,c&&(o.clearUpdateRanges(),o.addUpdateRange(0,c*Ko),o.needsUpdate=!0),c=0,s.instanceCount}return{add:n,flush:l}}function zr(e,t){const o=new Lo,d=[],m=[];for(let x=0;x<=20;x++){d.push(x/20,-1,0,x/20,1,0);const v=2*x;x&&m.push(v-2,v-1,v,v,v-1,v+1)}o.setIndex(m),o.setAttribute("position",new Fo(d,3));const c=new Vo(new Float32Array(1152),12);c.setUsage(Pe);for(const[x,v]of["rootPoint","bendPoint","endPoint"].entries())o.setAttribute(v,new ht(c,4,x*4));const n=new ke({uniforms:{uTime:t,fireTex:{value:Dn()}},transparent:!0,depthWrite:!1,side:rt,forceSinglePass:!0,blending:Do,blendEquation:Vs,blendSrc:Dt,blendDst:No,vertexShader:`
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
${Hn}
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
}`}),l=new gt(o,n);l.frustumCulled=l.visible=!1,l.renderOrder=5,e.add(l);let a=0;function u(x,v,i,h,r,y,f,g,w,M,z){if(a>=96||!(z>.01)||!(M>.001))return;const S=c.array,k=a*.37;let A=a++*12;S[A++]=x,S[A++]=v,S[A++]=i,S[A++]=M,S[A++]=h,S[A++]=r,S[A++]=y,S[A++]=z,S[A++]=f,S[A++]=g,S[A++]=w,S[A]=k}function p(){return o.instanceCount=a,l.visible=a>0,a&&(c.clearUpdateRanges(),c.addUpdateRange(0,a*12),c.needsUpdate=!0),a=0,o.instanceCount}return{stroke:u,flush:p}}const{sin:le,cos:Te,min:Jo,max:u0,sqrt:br,hypot:Mr,floor:h0}=Math,Xt=[0,0,0];function Sr({bird:e,fire:t,ground:s,ribbon:o,lights:d,density:m,still:c}){function n(i,h,r){const y=h.charge,f=i.draw||0,{x:g,y:w,z:M}=h.position,z=i.aimPitch??0,S=le(i.aim)*Te(z),k=le(z),A=Te(i.aim)*Te(z),F=f>=1,V=c()?.5:.5+.5*le(r*13),I=i.id??0,b=ze((f-.1)/.62);if(b>.02){const $=D(.42,.98,ze(f))*Pn(i),R=F&&!c()?.018*le(r*47):0,P=.16*$;so(S,k,A,Xt),e.add(g+S*P+A*R,w+k*P+.03,M+A*P-S*R,S,k,A,...Xt,$,D(.1,1.02,ze((f-.16)/.8)),D(.95,.3,ze(f))+(c()?0:.07*le(r*6)),D(.66,0,b),F?.55+.45*V:.35*f,D(.25,.72,f),I)}if(t.glow(g,w,M,D(.35,1.25,f)*y,.55*y,.55+.45*f),!c()){const $=Math.round((10+22*f)*m);for(let R=0;R<$;R++){const P=(r*(1.25+.5*q(I,R))+q(I,R+40))%1,O=q(I,R+80)*Oe+P*2.6,E=(1-P)**1.4*D(.7,1.65,f),U=(q(I,R+120)-.35)*1.5*(1-P),N=Te(O)*E,L=le(O)*E,T=.1+.12*(1-P);t.spark(g+N,w+U,M+L,-N*T-L*.08,-U*T,-L*T+N*.08,.022,y*le(Math.PI*P),.6+.4*P)}}F&&t.glint(g+S*.12,w+k*.12,M+A*.12,.52+.16*V,.75+.25*V,0),s.pool(i.x+S*.8,B(i.x,i.z),i.z+A*.8,D(1.2,2.7,f),.55*y*D(.4,1,f),f),d.add(g+S*.3,w+.35,M+A*.3,y*D(5,30,f)*(F?.9+.2*V:1),6.5)}function l(i,h){const{x:r,z:y,dx:f,dz:g}=i,w=i.dy||0,M=i.y??B(r,y)+.95,z=i.c||0,S=1-(i.launchWeight||0),k=i.dist??5,A=i.seed,F=Pn(i),V=D(.46,1.42,ze(z))*D(.68,1,S)*F,I=c()?.16:.16+.42*le(i.t*25+1.2)*z;so(f,w,g,Xt);const b=.52*V;e.add(r-f*b,M-w*b+.02,y-g*b,f,w,g,...Xt,V,D(.34,1.03,z),I,D(.3,0,z),D(.4,1,z),D(.55,1.15,z)*D(.5,1,de(k/2.5)),A);const $=Math.round(D(6,15,z)*D(.6,1,m)),R=Jo(k,D(1.5,3.9,z));for(let U=$-1;U>=0;U--){const N=U/$,L=.25+N*R;if(L>k+.3)continue;const T=c()?0:le(h*17-N*7+U*2.1)*.2*N*(.4+z),W=r-f*L+g*T,j=y-g*L-f*T,H=D(.55,1.15,z)*(1-.45*N);t.flame(W,M-w*L+.05*N,j,-f*H,-w*H+.16*N,-g*H,D(.17,.4,z)*F*(1-.55*N),(1-N)**.8*.9,A+U*.37,1-.55*N,N)}for(let U=-1;U<=1;U++){const N=U*D(.16,1.05,z)*F,L=Jo(k,D(1.7,U?3.7:5.2,z));if(L<.1)continue;const T=c()?0:.16*z*le(h*15+U*2);o.stroke(r-f*b+g*N,M+T*.4+.08*Math.abs(U),y-g*b-f*N,r-f*(b+L*.45)+g*(N*.95+T),M-w*L*.45+.06,y-g*(b+L*.45)-f*(N*.95+T),r-f*(b+L)+g*N*.45,M-w*L,y-g*(b+L)-f*N*.45,(U?.05:.11)*D(.6,1.15,z)*F,.9)}const P=z>.5?.17:.3,O=i.speed??Xn.speed;for(let U=u0(0,h0(k/P)-22),N=h0(k/P);U<=N;U++){if(m<1&&U%2)continue;const L=(k-U*P)/O,T=L/(.2+.14*q(A,U));if(T>=1)continue;const W=k-U*P,j=q(A,U+30)*Oe,H=(.1+.75*z*q(A,U+60))*(.4+T);t.spark(r-f*W+Te(j)*H*g,M-w*W+le(j)*H*.55-.5*T*T,y-g*W-Te(j)*H*f,-f*.16,-.05,-g*.16,.026,1-T,1-.5*T)}t.glow(r,M,y,D(.55,1.5,z),.5,.5+.5*z),z>=1&&t.glint(r+f*.1,M+w*.1,y+g*.1,.55,.75,.4);const E=B(r,y);s.pool(r-f*.5,E,y-g*.5,D(1.2,2.8,z),D(.35,.85,z)*de(1.6-(M-E)*.4),z),d.add(r-f*.3,M+.4,y-g*.3,D(9,46,z),7.5)}function a(i){const h=de(i.age/i.life),r=(1-h)**1.5,y=i.y??B(i.x,i.z)+.95,f=i.dy??0;t.blast(i.x+i.dx*.3*h,y,i.z+i.dz*.3*h,.3+.42*br(h),r,i.seed,h),t.glint(i.x,y,i.z,.75*(1-h),r,.4);for(let g=-1;g<=1;g+=2){const w=g*.62,M=i.dx*Te(w)+i.dz*le(w),z=i.dz*Te(w)-i.dx*le(w),S=.45+.7*ut(h);t.flame(i.x,y,i.z,M*S,f+.1,z*S,.17*(1-h),r,i.seed+g,1,h)}oo(t,{x:i.x,y,z:i.z,age:i.age},i.dx,f+.1,i.dz,{cone:.55,count:Math.round(16*m),speed:8,life:i.life,seed:i.seed}),d.add(i.x,y+.3,i.z,30*r,6)}function u(i){const h=i.force??Xn.damage,r=de((h-.6)/1.6),y=h>Xn.draw.top.damage+.01,f=de(i.age/i.life),g=B(i.x,i.z),w=i.y!=null&&i.y>g+.3?i.y:g+.88,M=Mr(i.dx||0,i.dz||0),z=M?i.dx/M:0,S=M?i.dz/M:1,k=i.seed,A=D(.55,1.28,r)*(y?1.25:1),F=ut(f);if(r>.35&&m===1)for(let I=0;I<4;I++){const b=I*Oe/4+k;t.smoke(i.x+(Te(b)*.5+z*.6)*F*A,w+.15+.7*f,i.z+(le(b)*.5+S*.6)*F*A,A*(.45+.5*f),.55*(1-f),k+I,f,.7)}s.shock(i.x,g,i.z,D(.8,1.75,r)*(y?1.25:1),f,D(.55,1,r),k);const V=Math.round(D(3,8,r));for(let I=0;I<V;I++){const b=(I/u0(1,V-1)-.5)*1.7,$=z*Te(b)+S*le(b),R=S*Te(b)-z*le(b),P=A*(1.25-.5*Math.abs(b))*(.35+.95*F);t.flame(i.x+$*.25*F,w,i.z+R*.25*F,$*P,.25+.35*q(k,I),R*P,.3*A*(1-f),(1-f)**.7,k+I,1,f)}if(t.blast(i.x+z*.35*F,w+.05,i.z+S*.35*F,A*(.55+.62*F),1-f*f,k,f),r>.5&&t.blast(i.x+z*.95*F,w+.1,i.z+S*.95*F,A*(.3+.62*F),1-f,k+3,Jo(1,f*1.1)),y)for(let I=0;I<6;I++){const b=I*Oe/6+k,$=(1.7+.9*q(k,I+4))*le(Math.PI*Jo(1,.15+f*.85));t.flame(i.x+Te(b)*.38*F,g,i.z+le(b)*.38*F,Te(b)*.3,$,le(b)*.3,.34*(1-.5*f),1-f*f,k+9+I,1,f)}if(r>.5){const I=1.42*(1+.3*F)*(y?1.18:1),b=.85*f;so(z,.5,S,Xt),e.add(i.x+z*(.25+1.15*F),w+.15+b,i.z+S*(.25+1.15*F),z*.88,.47,S*.88,...Xt,I,1.08,c()?.2:D(-.55,.75,ze(f*1.6)),.1+.88*f**.8,1,1,k)}oo(t,{x:i.x,y:w,z:i.z,age:i.age},z,.35,S,{cone:D(.8,1.05,r),count:Math.round(D(12,46,r)*m),speed:D(5,11.5,r),life:i.life,seed:k,floor:g,width:.034}),t.glint(i.x,w,i.z,A*1.5*(1-f),(1-f)**2,.3),t.glow(i.x,w,i.z,A*2,.7*(1-f)**2,.7),d.add(i.x,w+.55,i.z,D(16,84,r)*(y?1.3:1)*(1-f)**1.6,9),r>.5&&Aa(i.x,w,i.z,i.age,1.9,y?.75:.5)}function p(i){const h=de(i.age/i.life),r=B(i.x,i.z),y=i.y??r+.9;t.smoke(i.x,y+.35*h,i.z,.28+.36*h,.45*(1-h),i.seed,h,.5),t.blast(i.x,y,i.z,.26+.34*ut(h),1-h,i.seed,h),oo(t,{x:i.x,y,z:i.z,age:i.age},-(i.dx||0)*.6,.5,-(i.dz||0)*.6,{cone:.8,count:Math.round(14*m),speed:4.5,life:i.life,seed:i.seed,floor:r}),d.add(i.x,y,i.z,16*(1-h)**2,5)}function x(i,h){const r=i.burn,y=de((r.left??1)/.35)*de((r.age??1)/.12);if(y<=.01)return;const f=B(i.x,i.z),g=r.damage>.3?1.2:1,w=i.id??0,M=Math.round(8*D(.6,1,m));for(let z=0;z<M;z++){const S=z*Oe/M+w,k=f+.15+.95*q(w,z),A=(.5+.42*q(w,z+9))*g;t.flame(i.x+Te(S)*.24,k,i.z+le(S)*.24,Te(S)*.06,A,le(S)*.06,.26*g,y*.85,w+z*.7,.78)}Ba(t,i.x,f+.4,i.z,{r:.35,count:Math.round(9*m),rate:1.2,rise:1.6,time:h,seed:w,alpha:y}),t.glow(i.x,f+.8,i.z,1.1,.32*y,.2),s.pool(i.x,f,i.z,1.5,.5*y,.2),d.add(i.x,f+1.2,i.z,10*y*(c()?1:.9+.15*le(h*21+w)),4.5)}function v(i){const h=de(i.age/i.life),r=B(i.x,i.z);t.blast(i.x,r+.85+.3*h,i.z,.3+.26*h,.85*(1-h),i.seed,h,.8),oo(t,{x:i.x,y:r+.9,z:i.z,age:i.age},0,1,0,{cone:.7,count:Math.round(9*m),speed:3.2,life:i.life,seed:i.seed,floor:r,gravity:4})}return{charge:n,arrow:l,flare:a,hit:u,fizzle:p,burning:x,burnTick:v}}function Ar(e,t,s,o){const d=Ls.name==="desktop",m={bird:wr(e,t),fire:lr(e,t,d?1400:620),ground:vr(e,t),ribbon:zr(e,t),lights:dr(2),density:d?1:.5,still:()=>!!Es?.matches,pools:s,push:o},c=Sr(m),n=tr(m),l=mr(m);function a(){xi()}function u(i,h,r){const y=h.rig?.cue;i.down||y?.kind!=="arrow"||(i.dash>0?l.wear(i,h.root.position.y,r):y.charge>0&&(y.special?n:c).charge(i,y,r))}function p(i){if(i.type==="sight")n.sight(i);else if(i.type==="blaze")n.impact(i);else if(i.type==="flare")c.flare(i);else if(i.type==="fizzle")c.fizzle(i);else if(i.type==="cinder")l.takeoff(i);else if(i.type==="hit"&&i.kind==="fire")c.hit(i);else if(i.type==="hit"&&i.kind==="burn")c.burnTick(i);else return i.type==="hit"&&i.kind==="blaze";return!0}function x(i,h,r,y){i.kind==="arrow"?c.arrow(i,h):i.kind==="rain"?n.dive(i,r,y):i.kind==="field"&&n.field(i,h)}function v(i){return i.phoenix=m.bird.flush(),i.fire=m.fire.flush(),i.ground=m.ground.flush(),i.plumes=m.ribbon.flush(),i.fireLights=m.lights.flush(),(i.phoenix>0)+(i.fire>0)+(i.ground>0)+(i.plumes>0)}return{begin:a,pose:u,effect:p,shot:x,burning:c.burning,flush:v}}const Xa=.045,kr=.005,x0={stand:[[[-71,90,18,-159,113,19],[-75,81,32,-166,82,26],[-76,78,56,-167,75,53],[-69,81,85,-159,77,100],[-53,91,111,-135,85,149],[-31,106,126,-97,98,188],[-8,123,127,-52,113,206],[9,138,118,-10,127,206],[13,148,107,4,141,197],[11,154,97,3,155,188],[10,157,90,-1,169,180],[8,159,84,-9,181,171],[7,160,78,-17,192,160],[5,160,73,-25,200,149],[4,160,69,-28,206,140],[4,160,66,-27,211,135],[5,160,63,-23,215,130],[6,161,60,-19,219,125],[7,161,57,-14,223,120],[7,161,53,-10,226,114]],[[45,110,53,90,128,-24],[47,105,60,108,119,-5],[47,102,67,119,113,13],[46,100,73,126,108,30],[43,98,78,129,103,50],[36,95,85,127,96,78],[20,91,93,106,83,120],[2,94,96,72,83,153],[-15,101,94,34,95,171],[-28,110,87,-1,113,174],[-41,116,76,-37,121,167],[-49,120,63,-68,127,151],[-54,124,48,-92,133,130],[-56,127,32,-112,138,103],[-54,129,18,-125,142,73],[-52,131,9,-132,145,50],[-50,132,3,-134,146,34],[-48,134,0,-135,148,22],[-47,136,-2,-136,150,13],[-46,138,-3,-135,153,5]],[[-28,176,23,11,251,-10],[-62,160,39,-72,239,-6],[-79,143,67,-131,212,39],[-81,127,94,-154,181,91],[-72,112,115,-150,152,140],[-57,100,128,-129,128,176],[-42,92,136,-102,112,202],[-28,89,140,-72,104,218],[-15,89,141,-42,102,226],[-3,91,140,-14,105,229],[6,94,137,11,112,227],[14,97,135,32,119,221],[21,99,131,50,127,213],[25,101,128,61,134,205],[25,103,127,61,141,202],[24,105,126,62,147,198],[24,105,125,62,152,194],[23,106,124,63,156,189],[23,106,123,63,159,185],[22,106,121,64,162,180]]],run:[[[-71,99,-1,-158,126,-5],[-75,92,12,-165,97,0],[-71,91,36,-162,89,32],[-58,96,62,-147,89,79],[-40,107,82,-121,98,124],[-23,122,93,-86,111,157],[-7,138,95,-51,127,174],[4,152,90,-22,140,176],[11,161,83,-3,154,172],[14,168,76,3,170,167],[14,171,71,-1,187,160],[14,173,67,-9,201,150],[13,174,61,-18,213,138],[12,175,56,-27,222,124],[12,175,51,-31,227,112],[12,175,48,-32,232,104],[13,175,45,-30,235,97],[14,175,41,-28,238,92],[15,175,37,-24,241,86],[16,175,33,-20,245,80]],[[38,116,35,92,136,-36],[41,110,42,108,126,-17],[42,107,48,118,119,0],[41,104,54,123,113,17],[36,102,61,124,107,37],[28,99,68,119,100,63],[14,97,77,102,91,99],[-5,99,82,70,90,133],[-24,105,81,32,98,153],[-40,113,74,-6,112,158],[-53,118,63,-41,121,153],[-62,122,50,-69,127,141],[-67,126,36,-93,132,123],[-70,128,21,-114,136,100],[-70,130,7,-130,140,75],[-69,132,-3,-139,142,54],[-68,134,-9,-145,143,39],[-67,136,-12,-147,144,29],[-66,138,-15,-149,146,21],[-65,140,-17,-150,148,14]],[[-53,186,46,-88,264,15],[-62,174,51,-98,254,24],[-66,160,59,-105,240,42],[-62,144,71,-113,219,80],[-49,130,85,-104,190,125],[-31,118,94,-79,160,160],[-16,109,98,-52,135,178],[-5,102,98,-31,116,184],[3,96,96,-14,101,185],[11,91,92,3,90,183],[18,89,88,19,85,179],[23,88,85,31,85,175],[27,90,81,41,90,171],[29,93,78,50,99,166],[31,97,75,55,110,162],[32,101,73,59,122,157],[32,104,71,61,133,152],[32,106,69,63,142,146],[32,107,66,64,150,140],[32,107,64,66,155,133]]]},no=40,nt=3,$r=[.6,.7,.6],Fr=1.08,qn=[.1,.11,.16],Tr=[.01,.035,.045],Rr=.06,Ir=e=>!!e?.moves?.knight?.some(t=>t.name==="Chain"),Qt=(e,t,s)=>e+(t-e)*s;function ks(e,t,s,o){const d=x0.stand[t],m=x0.run[t],c=d.length-1,n=Nn((s+Xa)/kr,0,c),l=Math.min(c-1,Math.floor(n)),a=n-l,u=(p,x)=>Qt(d[p][x],m[p][x],o);for(let p=0;p<6;p++){const x=u(Math.max(0,l-1),p),v=u(l,p),i=u(l+1,p),h=u(Math.min(c,l+2),p);e[p]=(v+.5*a*(i-x+a*(2*x-5*v+4*i-h+a*(3*(v-i)+h-x))))/100}return e}const es=new Float32Array(6),f0=new Float32Array(6);function Cr(e,t,s){ks(es,e,t,0),ks(f0,e,t,1);let o=0,d=0;for(let m=0;m<3;m++){const c=f0[m+3]-es[m+3];o+=c*(s[m]-es[m+3]),d+=c*c}return d>.0025?Nn(o/d):0}const It=new Float32Array(6),Qo=Array.from({length:no+1},()=>new Float32Array(3*(nt+1)+1));function Pr({x:e,z:t,yaw:s,id:o,t:d,run:m},c,n,l){const a=Math.min(d,Tr[o]),u=Math.max(-Xa,d-Rr*(1-.5*n(0,.06,d)));if(a-u<.002)return;const p=Math.sin(s),x=Math.cos(s);let v=0;for(let r=0;r<=no;r++){const y=Qo[r];ks(It,o,Qt(u,a,r/no),m);for(let f=0;f<=nt;f++){const g=Qt($r[o],Fr,f/nt),w=Qt(It[0],It[3],g),M=Qt(It[2],It[5],g);y[3*f]=e+w*x+M*p,y[3*f+1]=Math.max(c+.03,c+Qt(It[1],It[4],g)),y[3*f+2]=t-w*p+M*x}r&&(v+=Math.hypot(...[0,1,2].map(f=>y[3*nt+f]-Qo[r-1][3*nt+f]))),y[3*nt+3]=v}const i=.04+.96*n(.015,qn[o],d),h=(r,y)=>l(Qo[r],3*y,r/no,y/nt,Qo[r][3*nt+3],i);for(let r=0;r<no;r++)for(let y=0;y<nt;y++)h(r,y),h(r+1,y),h(r,y+1),h(r,y+1),h(r+1,y),h(r+1,y+1)}const qr=[1,-1,1];function Ur({x:e,z:t,yaw:s,seed:o,reach:d,arc:m,id:c,t:n,palette:l},a,u,p){const x=c===2,v=qr[c],i=p(-.03,.05,n),h=p(.02,qn[c],n);return{palette:l,x:e,y:a+.06,z:t,yaw:s,from:-v*m,sweep:2*v*m,inner:d*(x?.72:.84),outer:d,tail:.6*p(.03,.13,n),head:i,dry:x?.2+.8*h:.4+.6*h,power:u*(x?.7:.4),lift:.02,seed:o+5}}const Or=56,_r=5,qe={ring:1,lance:2},Er=Ua+`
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
}`,Ns={transparent:!0,depthWrite:!1,side:rt,forceSinglePass:!0,toneMapped:!1,blending:Do,blendSrc:Dt,blendDst:No,blendSrcAlpha:ka,blendDstAlpha:Dt},Lr=new ro(0,0,0,"YXZ"),fo=new ne;function Ya(e,t=48){const s=new co(1,1,Or,_r).translate(.5,.5,0),o=new Lo;o.setIndex(s.index),o.setAttribute("position",s.attributes.position);const d=new Vo(new Float32Array(t*19),19).setUsage(Pe);[["place",4,0],["turn",4,4],["fan",4,8],["span",4,12],["look",3,16]].forEach(([n,l,a])=>o.setAttribute(n,new ht(d,l,a))),o.instanceCount=0;const m=new gt(o,new ke({...Ns,vertexShader:Er,fragmentShader:qa}));m.name="Weapon strokes",m.frustumCulled=m.visible=!1,m.renderOrder=3,e.add(m);let c=0;return{mesh:m,push({x:n,y:l,z:a,yaw:u=0,pitch:p=0,roll:x=0,inner:v,outer:i,from:h=0,sweep:r=0,tail:y=0,head:f=1,dry:g=0,power:w=1,palette:M=0,shape:z=0,lift:S=0,seed:k=0}){c>=t||g>=1||w<=.002||f<=y||!Number.isFinite(n+l+a+u+v+i+y+f+g+w+k)||(fo.setFromEuler(Lr.set(p,u,x)),d.array.set([n,l,a,k,fo.x,fo.y,fo.z,fo.w,v,i,h,r,y,f,g,w,M,z,S],19*c++))},flush(){const n=c;return o.instanceCount=n,m.visible=n>0,n&&(d.clearUpdateRanges(),d.addUpdateRange(0,n*19),d.needsUpdate=!0),c=0,n},dispose(){m.removeFromParent(),o.dispose(),s.dispose(),m.material.dispose()}}}const he=(e,t,s)=>qi((s-e)/(t-e)),ts=e=>1-(1-Nn(e))**2.4,en=[.19,.19,.33],Ao=4,Sn=3,An=12,v0=6*(16*Ao*Sn+An*2),g0=6*no*nt;function Vr(e,t,s,o=Ya(e)){const d=new gt(new Co,new ke({...Ns,vertexShader:`${Ua}attribute vec2 along;attribute vec3 stretch;attribute vec4 worn;
void main(){q=along;run=stretch;wear=worn;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:qa}));d.name="Sundering Cleave",d.visible=d.frustumCulled=!1,d.renderOrder=12,e.add(d);const m=new WeakMap,c=new C,n=new C,l=new C,a=new C,u=new C,p=new C,x=[];let v=null,i=0,h=1,r=0,y=0;function f(b){if(v&&v.position.count>=b)return;d.geometry.dispose();const $=R=>new Mt(new Float32Array(b*R),R).setUsage(Pe);v={position:$(3),along:$(2),stretch:$(3),worn:$(4)},d.geometry=new Co;for(const[R,P]of Object.entries(v))d.geometry.setAttribute(R,P)}f(v0);function g(b,$,R,P,O,E,U,N){v.position.setXYZ(i,b.x,b.y,b.z),v.along.setXY(i,$,R),v.stretch.setXYZ(i,P,O,E),v.worn.setXYZW(i++,U,N,y,0)}function w(b,$,R){if($<=.01)return;b.base(c),b.tip(n),l.subVectors(n,c).cross(a.subVectors(t.position,c)).normalize();const P=(O,E,U)=>O.lerpVectors(c,n,.04+.98*E).addScaledVector(l,U*.075*Math.sin(Math.PI*Math.min(1,E*.93+.07))**.6);for(const O of[-1,1])for(let E=0;E<An;E++){const U=(T,W)=>g(P(u,T,W?O:O*.22),.45+.5*T,W?.4:.93,T*1.3,W?.1:0,R,.16,$*.85),N=E/An,L=(E+1)/An;U(N,1),U(N,0),U(L,1),U(L,1),U(N,0),U(L,0)}}const M=Array.from({length:16*Ao+1},()=>new Float32Array(7));function z(b,$,R,P){const O=b.length;if(O<3||$<=.01)return;const E=(O-1)*Ao;let U=0;for(let L=0;L<=E;L++){const T=Math.min(O-2,Math.floor(L/Ao)),W=L/Ao-T,j=M[L],H=b[Math.max(0,T-1)],K=b[T],ee=b[T+1],X=b[Math.min(O-1,T+2)];for(let _=0;_<6;_++)j[_]=.5*(2*K[_]+(ee[_]-H[_])*W+(2*H[_]-5*K[_]+4*ee[_]-X[_])*W*W+(3*K[_]-H[_]-3*ee[_]+X[_])*W*W*W);L&&(U+=Math.hypot(j[3]-M[L-1][3],j[4]-M[L-1][4],j[5]-M[L-1][5])),j[6]=U}const N=(L,T,W)=>L.set(T[0]+(T[3]-T[0])*W,T[1]+(T[4]-T[1])*W,T[2]+(T[5]-T[2])*W);for(let L=0;L<E;L++)for(let T=0;T<Sn;T++){const W=M[L],j=M[L+1],H=1-L/E,K=1-(L+1)/E,ee=T/Sn,X=(T+1)/Sn,_=(me,Q,Y)=>g(N(p,me,1.02-.72*P*(1-Y)),Q,Y,-me[6],Y*.9,R,.2+.3*(1-Q),$);_(W,H,ee),_(j,K,ee),_(W,H,X),_(W,H,X),_(j,K,ee),_(j,K,X)}}function S(b,$,R,P,O,E,U,N){const L=b.sightAlpha??1;h=zs()*L;let T=m.get($);if(T||m.set($,T={}),O<=0||T.t<0||T.id!==R||T.frame!==r-1||O<T.t||E<T.time||E-T.time>.25){T.frame===r-1&&(T.id!==R||O<T.t)&&k(T);const{reach:W,arc:j}=b.rookCut??Po[R];Object.assign(T,{x:b.x,z:b.z,yaw:b.aim??b.yaw,seed:E*7.13%1,reach:W,arc:j,wide:Na(b)})}if(Object.assign(T,{frame:r,time:E,t:O,id:R,rate:U,shown:L,palette:y,own:N}),N&&(O<=0||T.run===void 0||T.cut!==T.seed)){$.tip(n);const W=n.x-b.x,j=n.z-b.z,H=Math.sin(T.yaw),K=Math.cos(T.yaw);T.run=Cr(R,O,[W*K-j*H,n.y-s(b.x,b.z),W*H+j*K]),T.cut=T.seed}w($,he(0,.045,P)*(1-he(.01,.12,O))*h,T.seed),$.trail.length&&!N&&z($.trail,.8*$.trail.fade*h,T.seed,T.wide),F(T)}function k(b){b.t>0&&x.push({...b})}function A(b){for(let $=x.length-1;$>=0;$--){const R=x[$],P=b-R.time;R.time=b,R.t+=P*R.rate,h=zs()*R.shown,P>=0&&P<.25&&R.t<en[R.id]?F(R):x.splice($,1)}}function F(b){if(b.own)return V(b);const{x:$,z:R,yaw:P,seed:O,reach:E,arc:U,wide:N,id:L,t:T,palette:W}=b,j=(se,G)=>({inner:E*Bi(se,G,N),outer:E*G}),H=s($,R),K=(se,G)=>[$+Math.sin(P+se)*G,R+Math.cos(P+se)*G],ee=he(-.045,-.02,T)*h;if(L!==2){const se=L?-1:1,G=T<0?.5+T/.074:.5+.5*ts(T/.06),_e=.04+.96*he(.012,en[L]-.004,T),ue={x:$,y:H+(L?1.12:1.02),z:R,yaw:P,roll:-.2,pitch:.03,from:-se*U,sweep:2*se*U,lift:.05,seed:O};o.push({palette:W,...ue,...j(.5,1),tail:.72*he(.03,.17,T),head:G,dry:_e,power:ee}),o.push({palette:W,...ue,y:ue.y-.12,...j(.7,.88),tail:.12+.6*he(.01,.15,T),head:G*.94,dry:.22+.78*_e,power:ee*.7,seed:O+3.1});const[Xe,te]=K(se*U*(2*G-1),E*.7);re(Xe,H+1,te,1,.13,.07,15*ee*(1-he(.02,.15,T)),5);return}const X=T<0?Nn(1+T/.085)**1.6*.86:.86+.14*ts(T/.03);o.push({palette:W,x:$+Math.sin(P)*.3,y:H+.98,z:R+Math.cos(P)*.3,yaw:P,roll:1.3,...j(.5,.82),from:1.5,sweep:-2,tail:.12+.75*he(-.035,.1,T),head:X,dry:.02+.98*he(.01,.17,T),power:he(-.045,-.008,T)*h,lift:.06,seed:O});const _=he(-.004,.092,T);if(_<=0)return;const me=he(.06,en[2]-.01,T);for(const se of[-1,1]){const G={x:$,y:H+.2,z:R,yaw:P,from:0,sweep:se*U,head:_,seed:O+se};o.push({palette:W,...G,...j(.55,1),tail:.6*he(.12,.3,T),dry:.02+.98*me,power:h,lift:.14}),o.push({palette:W,...G,y:H+.08,...j(.3,.74),tail:.5*he(.08,.26,T),head:_*.9,dry:.3+.7*me,power:.6*h,seed:O+5*se})}o.push({palette:W,x:$,y:H+.14,z:R,yaw:P,shape:qe.lance,inner:.3*N,outer:E*1.04,tail:.1+.7*he(.05,.26,T),head:.3+.7*ts(T/.05),dry:.9*he(.04,.28,T),power:h,lift:.04,seed:O+9});const[Q,Y]=K(0,E*.62);re(Q,H+.7,Y,1,.16,.07,40*h*(1-he(.02,.26,T)),7,T)}function V(b){const{x:$,z:R,seed:P,id:O,t:E}=b,U=s($,R),N=O===2,L=he(-.045,-.02,E)*h;if(E>=qn[O]||L<=0||i+g0>v.position.count)return;const T=y;y=b.palette,Pr(b,U,he,(W,j,H,K,ee,X)=>g(u.fromArray(W,j),H,K,ee,K*.9,P,X,L)),y=T,o.push(Ur(b,U,L,he)),re(u.x,Math.max(U+.4,u.y),u.z,1,.13,.07,(N?32:15)*L*(1-he(.02,qn[O],E)),N?7:5)}function I(b,$,R,P){if(!(b.cast>0)||b.dash>0||b.down||b.unseen||!Jt(b,$)||!$.rig?.trail)return!1;const O=b.combo??0;if(O<0||O>2)return!1;const E=b.span||Po[O].time,U=Cn[O].time/E,N=(E-b.cast)*U,L=N-Cn[O].hit;return N<=0||L>=en[O]?!1:(f(P),y=Ho(b.id),S(b,$.rig,O,N,L,R,U,Ir($.figure)),!0)}return function($,R,P){i=0,r++;const O=$.length*v0+x.length*g0;for(const E of $){const U=E&&R(E.id);if(!U||I(E,U,P,O))continue;const N=U.rig&&m.get(U.rig);N?.frame===r-1&&U.root.visible&&!E.unseen&&!E.extracted&&k(N)}if(A(P),d.visible=i>0,!i)return 0;d.geometry.setDrawRange(0,i);for(const E of Object.values(v))E.clearUpdateRanges(),E.addUpdateRange(0,i*E.itemSize),E.needsUpdate=!0;return 1}}const Za=`
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){
vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){return noise(p)*.54+noise(p*2.13+7.7)*.29+noise(p*4.4+3.1)*.17;}`;function Nr(){const e=new co(1,1);return e.translate(0,.5,0),e}const Dr=()=>new co(2,2),Hr=`
vec3 tone(float pal,float h){
vec3 rim=pal>1.5?vec3(1.3,.04,.05):pal>.5?vec3(.05,.34,1.5):vec3(1.5,.1,.012);
vec3 body=pal>1.5?vec3(6.,1.2,.3):pal>.5?vec3(.7,3.1,6.6):vec3(6.6,1.55,.1);
vec3 core=pal>1.5?vec3(11.,7.,4.):pal>.5?vec3(5.,9.,11.):vec3(12.,7.4,2.4);
return mix(mix(rim,body,smoothstep(.06,.52,h)),core,smoothstep(.55,.96,h));
}`,Ue=4,lo=8;function Wr(e){return new ke({uniforms:{...e},vertexShader:`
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
uniform float uTime;varying vec2 q;varying vec4 vMeta;varying vec2 size;${Za}${Hr}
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
}`,transparent:!0,depthWrite:!1,blending:$a,side:rt,toneMapped:!1})}function Gr(e){return new ke({uniforms:{...e},vertexShader:`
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
uniform float uTime;uniform vec3 uAir;varying vec2 q;varying vec4 vMeta;varying vec3 tint;varying float low;${Za}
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
}`,transparent:!0,depthWrite:!1,toneMapped:!1})}const Un=Math.PI*2,jr=1,{sin:ao,cos:To,min:Br,max:Xr}=Math,os=new C,y0=new C,ns=new C,w0=new C(0,1,0),tn=new ne,Yr=new ne,$s=e=>e<0?0:e>1?1:e,Ct=(e,t,s)=>{const o=$s((s-e)/(t-e));return o*o*(3-2*o)},st=(e,t)=>{const s=ao(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)};function*Zr(e,t){if(e.shape==="disc")for(let s=0;s<9;s++){const o=s/9*Un+st(t,s),d=s?e.r*(.45+.42*st(t,s+20)):0;yield[e.x+d*ao(o),e.z+d*To(o),o,.012*s,s?.75:1.25]}else if(e.shape==="lane"){const s=ao(e.yaw),o=To(e.yaw),d=Math.ceil(e.r*1.9);for(let m=0;m<d;m++){const c=.9+(e.r-1.1)*(m+.5)/d,n=(m%2?1:-1)*e.half*(.25+.55*st(t,m));yield[e.x+s*c+o*n,e.z+o*c-s*n,e.yaw+(m%2?.9:-.9),c*.011,.72+.3*st(t,m+40)]}}else if(e.shape==="ring")for(const[s,o]of[.1,.36,.64,.92].entries()){const d=e.inner+(e.r-e.inner)*o,m=Math.round(d*3.2);for(let c=0;c<m;c++){const n=(c+st(t,c+60*s)*.6)/m*Un+s;yield[e.x+d*ao(n),e.z+d*To(n),n,.02+.13*o,.8+.6*o*st(t,c+300)]}}}function Kr(e,{pools:t,push:s,strokes:o,height:d,calm:m,press:c}){const n=e.age,l=(e.seed??0)%97,a=Ct(.1,.5,n),u=d(e.x,e.z);let p=0;for(const[h,r,y,f,g]of Zr(e,l)){const w=p++,M=n-f;if(M<=0)continue;const z=d(h,r),S=.3+.14*st(l,w+500),k=$s((M-S)/.18);if(k<1){const V=1-(1-$s(M/.08))**3,I=(.7+.55*st(l,w+700))*g,b=.62*g*(.5+.5*V);y0.set(ao(y)*.34,1,To(y)*.34).normalize(),tn.setFromUnitVectors(w0,y0).multiply(Yr.setFromAxisAngle(w0,st(l,w+800)*Un)),s(t.icicles,os.set(h,z-.05,r),tn,ns.set(b*(1-.3*k),I*V*(1-.8*k),b*(1-.3*k)),1-k*k,(1-Ct(0,.18,M))*.9+k*.4,.5,0)}const A=M/.42;A<1&&w%2===0&&s(t.flames,os.set(h,z+.35+1.3*A,r),tn.identity(),ns.set(.13*(1-A),.8*(1-.5*A),1),(1-A)*m,.8,w,jr+Ue);const F=M/.8;F<1&&w%3===0&&s(t.puffs,os.set(h,z+.15+.5*F,r),tn.identity(),ns.setScalar(.8+.9*F),Ct(0,.1,F)*(1-Ct(.3,1,F))*.42,.2*(1-F),st(l,w+900),0,.6,.82,1)}const x=Ct(0,.03,n)*m*(1-a),v={x:e.x,y:u+.08,z:e.z,shape:qe.ring,sweep:Un,dry:a,power:x,palette:De.frost,seed:l};if(e.shape==="disc"&&o.push({...v,yaw:n,inner:e.r*.82,outer:e.r}),e.shape==="ring")for(const[h,r]of[e.inner*1.12,e.r].entries())o.push({...v,yaw:h*2+n*.6,inner:r*(h?.93:.86),outer:r});const i=e.shape==="lane"?Br(4,e.r/2):0;re(e.x+i*ao(e.yaw??0),u+1.2,e.z+i*To(e.yaw??0),.22,.62,1,(e.shape==="ring"?44:13)*m*Ct(0,.03,n)*(1-Ct(.05,.5,n)),Xr(4,e.r+2)),c?.(e.x,e.z,e.shape==="lane"?1:e.r,.9)}function Jr(){return{uTime:{value:0},uRiftArcHz:{value:15},uAir:{value:new C(.2,.35,.6)}}}function Qr(){const e=[],t=new bn(.014,.145,.88,6,3,!1);t.translate(0,.44,0);const s=t.attributes.position;for(let c=0;c<s.count;c++){const n=s.getX(c),l=s.getY(c),a=s.getZ(c),u=l/.88,p=u>.25&&u<.72?1.12:1,x=u>.72?1-(u-.72)*1.45:1,v=1+.12*Math.sin(Math.atan2(a,n)*3+.6);s.setXYZ(c,n*p*x*v,l,a*p*x*v)}e.push(t.toNonIndexed());const o=new bn(.01,.085,.46,5,1,!1);o.translate(0,.23,0),o.rotateZ(.26),o.rotateY(.8),o.translate(.06,-.02,.03),e.push(o.toNonIndexed());const d=new bn(.008,.07,.36,5,1,!1);d.translate(0,.18,0),d.rotateZ(-.3),d.rotateY(-1.9),d.translate(-.05,-.02,-.04),e.push(d.toNonIndexed());const m=La(e,!1);for(const c of e)c.dispose();return m.computeVertexNormals(),m}function e1(){const e=[];function t(c,n,l,a){const u=c.index?c.toNonIndexed():c,p=u.attributes.position.count,x=new Float32Array(p*3);for(let v=0;v<p;v++)x[v*3]=n,x[v*3+1]=l,x[v*3+2]=a;return u.setAttribute("color",new Mt(x,3)),u}const s=new bn(.017,.019,.92,6,1);s.translate(0,.6,0),e.push(t(s,1,0,0));const o=new zi(.034,.18,4,1);o.rotateX(Math.PI),o.translate(0,.09,0),e.push(t(o,0,0,1));const d=new Fa(.026,0);d.scale(1,1.35,1),d.translate(0,.17,0),e.push(t(d,0,0,1));for(let c=0;c<3;c++){const n=new bi(.008,.21,.056),l=n.attributes.position;for(let a=0;a<l.count;a++){const u=l.getZ(a)>0,p=l.getY(a)>0;l.setY(a,u?p?1.07:.964:p?1.01:.8)}n.translate(0,0,.038),n.rotateY(c*Math.PI*2/3),e.push(t(n,0,1,0))}const m=La(e,!1);for(const c of e)c.dispose();return m.computeVertexNormals(),m}function t1(){const e=new Fa(.11,0),t=e.attributes.position;for(let o=0;o<t.count;o++){const d=t.getX(o),m=t.getY(o),c=t.getZ(o),n=.7+.5*Math.abs(Math.sin(d*19.3+m*31.7+c*13.1));t.setXYZ(o,d*n*.62+m*.18,m*(m>0?2.1:1.15),c*n*.34)}const s=e.toNonIndexed();return e.dispose(),s.computeVertexNormals(),s}function o1(){const e=new co(1,1,8,16);e.translate(0,.5,0);const t=e.attributes.position;for(let s=0;s<t.count;s++){const o=t.getX(s),d=t.getY(s),m=o*2,c=.24*Math.max(0,1-m*m*.72);t.setXYZ(s,o,d,c)}return e.computeVertexNormals(),e}function n1(e){return new ke({uniforms:{...e},vertexShader:`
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
`,transparent:!0,depthWrite:!1,depthTest:!0,side:rt})}function s1(e=512){const t=e*4,s=new Float32Array(t*3),o=new Float32Array(t*2),d=new Float32Array(t*3),m=new Float32Array(t),c=new Uint16Array(e*6);for(let x=0;x<e;x++){const v=x*4,i=v*2;o[i]=0,o[i+1]=0,o[i+2]=0,o[i+3]=1,o[i+4]=1,o[i+5]=0,o[i+6]=1,o[i+7]=1;const h=x*6;c[h]=v,c[h+1]=v+1,c[h+2]=v+2,c[h+3]=v+2,c[h+4]=v+1,c[h+5]=v+3}const n=new Co,l=new Mt(s,3),a=new Mt(o,2),u=new Mt(d,3),p=new Mt(m,1);return l.setUsage(Pe),u.setUsage(Pe),p.setUsage(Pe),n.setAttribute("position",l),n.setAttribute("uv",a),n.setAttribute("aColor",u),n.setAttribute("aAlpha",p),n.setIndex(new Mt(c,1)),n.setDrawRange(0,0),n}function a1(e){return new ke({uniforms:{...e},vertexShader:`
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
`,transparent:!0,depthWrite:!1,depthTest:!0,blending:$a,side:rt})}const kn=16,ko=96,i1=12,Ge=Ea.segments,On=4,ss=kn*(3*ko+2*On+(Ea.desktop+2)*Ge),lt=[.659,.333,1],yt=[.847,.588,1],r1=[.608,.42,1],as=[1,.722,.302],on=[.949,.863,1],is=[.97,.9,1],c1=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(prefers-reduced-motion: reduce)"):null,l1=()=>!!c1?.matches,d1=(e,t)=>((Math.round(e*3)*7+Math.round(t*3)*13)%8+8)%8,z0=new Ia,b0=new C,M0=new ne,S0=new C,A0=new ro,Ee=new Float32Array((Ge+1)*3),k0=new Float32Array((On+1)*3);function p1(e,t){const s=t.channelerId??t.channeler;if(s!=null&&s>=0&&Array.isArray(e?.fighters))for(let o=0;o<e.fighters.length;o++){const d=e.fighters[o];if(d&&d.id===s&&d.hp>0)return d.unseen?null:d}return e?.p&&e.p.hp>0&&(s==null||s===0||s===e.p.id)?e.p:null}function m1(e,t){const s=new Mi(Oi.purple,0,3);t.add(s);const o=o1(),d=new Float32Array(kn*4),m=new Ta(d,4);m.setUsage(Pe),o.setAttribute("aMeta",m);const c=n1(e),n=new Ra(o,c,kn);n.frustumCulled=!1,n.instanceMatrix.setUsage(Pe),n.count=0,n.visible=!1,n.renderOrder=3,n.layers.enable(Zs),t.add(n);const l=s1(ss),a=a1(e),u=new gt(l,a);u.frustumCulled=!1,u.visible=!1,u.renderOrder=4,u.layers.enable(Zs),t.add(u);const p=[l.attributes.position,l.attributes.aColor,l.attributes.aAlpha],x=l.attributes.position.array,v=l.attributes.aColor.array,i=l.attributes.aAlpha.array,h=new Map;let r=-1,y=0,f=0,g=.67,w=.74,M=1,z=0,S=0,k=1;function A(I,b,$,R,P,O,E){for(let U=0;U<b;U++){if(y>=ss)return;const N=U*3,L=(U+1)*3,T=I[N],W=I[N+1],j=I[N+2],H=I[L],K=I[L+1],ee=I[L+2],X=H-T,_=K-W,me=ee-j;let Q=_*w-me*g,Y=me*f-X*w,se=X*g-_*f;const G=Math.hypot(Q,Y,se);if(G<1e-5)continue;const _e=(U+.5)/b,ue=.45+.65*Math.sin(_e*Rt),Xe=$*ue/G;Q*=Xe,Y*=Xe,se*=Xe;const te=y*4,ge=te*3,Z=te*3;x[ge]=T-Q,x[ge+1]=W-Y,x[ge+2]=j-se,x[ge+3]=T+Q,x[ge+4]=W+Y,x[ge+5]=j+se,x[ge+6]=H-Q,x[ge+7]=K-Y,x[ge+8]=ee-se,x[ge+9]=H+Q,x[ge+10]=K+Y,x[ge+11]=ee+se;for(let J=0;J<4;J++){const oe=Z+J*3;v[oe]=R,v[oe+1]=P,v[oe+2]=O,i[te+J]=E}y++}}function F(I,b,$,R,P,O,E=0,U=0){if(b<=$||y+O>ss)return;let N=0,L=-1;for(let T=0;T<O;T++){const W=Ze*(T+1)/O,j=ae(W),H=-pe(W),K=T+.5<E*O;if(U&&!K&&(T+.5)*U/O%1>.6){N=j,L=H;continue}const ee=K?on:P;for(let X=0;X<4;X++){const _=b+(X%2?$:-$),me=I.x+(X<2?N:j)*_,Q=I.z+(X<2?L:H)*_,Y=y*4+X;x[Y*3]=me,x[Y*3+1]=B(me,Q)+.08,x[Y*3+2]=Q,v[Y*3]=ee[0],v[Y*3+1]=ee[1],v[Y*3+2]=ee[2],i[Y]=K?.95:R}N=j,L=H,y++}}function V(I,b,$,R){const P=l1(),O=Li(P);R.uRiftArcHz.value=O,s.intensity=0;let E=1/0;const U=I?.seams;if(!Array.isArray(U)||U.length===0)return n.count=0,n.visible=!1,l.setDrawRange(0,0),u.visible=!1,{riftTears:0,riftArcSegments:0,riftDraws:0,riftVisible:0,riftArcHz:O};b<r-.5&&h.clear(),r=b,$.updateMatrixWorld();const N=$.matrixWorld.elements;f=N[8],g=N[9],w=N[10];const L=Math.atan2(f,w);M=pe(L),z=-ae(L),S=ae(L),k=pe(L);const T=Ls.name==="phone",W=I.t??b,j=Math.floor(b*O);let H=0;y=0;let K=0;for(let X=0;X<U.length;X++){const _=U[X];if(!_)continue;const me=_.index??X,Q=_.state??we.DORMANT;let Y=h.get(me),se=1/0;if(!Y)Y={prevState:Q,shutAt:Q===we.SHUT?-1/0:null},h.set(me,Y);else{if(Q===we.SHUT&&Y.prevState!==we.SHUT){const Z=Y.prevState===we.OPEN||Y.prevState===we.CHANNELING||Y.prevState===we.CHARGING;Y.shutAt=Z?b:-1/0}else Q!==we.SHUT&&(Y.shutAt=null);Y.prevState=Q}typeof _.shutAge=="number"?se=_.shutAge:Q===we.SHUT&&Y.shutAt!=null&&Number.isFinite(Y.shutAt)&&(se=Math.max(0,b-Y.shutAt));const G=_i(_,W,se,T);if(!G.visible)continue;const _e=B(_.x,_.z),ue=_e+.34,Xe=me*3.17+1.1;if(H<kn){b0.set(_.x,ue,_.z),A0.set(0,L,0),M0.setFromEuler(A0),S0.set(Math.max(.28,G.width*1.9),Math.max(.32,G.height*1.18),1),z0.compose(b0,M0,S0),n.setMatrixAt(H,z0);const Z=H*4;d[Z]=G.intensity,d[Z+1]=G.modeCode,d[Z+2]=Xe,d[Z+3]=G.progress,H++}if(Q!==we.SHUT&&(Q!==we.DORMANT||W>=(_.unlockSec??30))){const Z=Ti(_,I.p),J=y,oe=T?ko/2:ko;F(_,Ei,Z?.14:.11,Z?.95:.62,Z?on:yt,oe,G.channelProgress,i1),K+=y-J}if(Q===we.CHARGING||Q===we.OPEN||Q===we.CHANNELING){const Z=I.p?(_.x-I.p.x)**2+(_.z-I.p.z)**2:0;Z<E&&(E=Z,s.position.set(_.x,ue+G.height*.45,_.z),s.intensity=3*G.width*G.intensity);const J=y,oe=T?ko/2:ko;F(_,Yn,.1,.54,lt,oe,G.channelProgress),Q===we.CHARGING&&!P&&F(_,Yn*G.pulseFrac,.08,.32,yt,oe),K+=y-J}const te=j*13.7+me*41.3,ge=d1(_.x,_.z)*Rt/4;if(G.mode==="dormant"&&G.arcCount>0){if(Ae(te,1)<.42){const Z=ue+.22+Ae(te,2)*.45,J=Z+.35+Ae(te,3)*.42,oe=Ae(te,4)<.5?-1:1,He=_.x+S*.22,ye=_.z+k*.22,Ke=He+M*oe*.26,Se=ye+z*oe*.26;Ht(He,Z,ye,Ke,J,Se,Ge,.09,te+5,Ee),A(Ee,Ge,.028,lt[0],lt[1],lt[2],.82)}}else if(G.mode==="charging"){const Z=G.chargeFrac,J=zn(as[0],lt[0],Z),oe=zn(as[1],lt[1],Z),He=zn(as[2],lt[2],Z);for(let ye=0;ye<G.arcCount;ye++){const Ke=(ye+j%4)%4,Se=ge+Ke*Rt/2+Rt/4,At=_.x+pe(Se)*.64,kt=_.z+ae(Se)*.64,$t=_e+.82,Ft=ue+G.height*(.28+.52*Ae(te,ye*7+1)),Tt=_.x+S*.24+M*(Ae(te,ye*7+2)-.5)*G.width*.45,po=_.z+k*.24+z*(Ae(te,ye*7+2)-.5)*G.width*.45;Ht(Tt,Ft,po,At,$t,kt,Ge,.16,te+ye*17.3,Ee);const Je=ye===G.arcCount-1&&Z>.35;A(Ee,Ge,.036+.016*Z,Je?yt[0]:J,Je?yt[1]:oe,Je?yt[2]:He,.88+.12*Z)}}else if(G.mode==="open"||G.mode==="channeling"){const Z=G.mode==="channeling";for(let J=0;J<G.arcCount;J++){const oe=te+J*19.7,He=J%2===0?1:-1,ye=ue+G.height*(.18+.66*Ae(oe,1)),Ke=G.width*.38*He,Se=_.x+S*.24+M*Ke,At=_.z+k*.24+z*Ke;let kt,$t,Ft;if(J<2){const Je=ge+(J+(j&3))*Rt/2+Rt/4;kt=_.x+pe(Je)*.68,Ft=_.z+ae(Je)*.68,$t=_e+.78}else{const Je=.52+.55*Ae(oe,2),mo=Ae(oe,3)*Ze;kt=_.x+pe(mo)*Je,Ft=_.z+ae(mo)*Je,$t=ue+G.height*(.12+.76*Ae(oe,4))}Ht(Se,ye,At,kt,$t,Ft,Ge,.2,oe+3.1,Ee);const Tt=!Z&&J%2===1,po=Z?J%2===0?on:lt:Tt?yt:lt;if(A(Ee,Ge,Z?.048:.042,po[0],po[1],po[2],.94),!T&&J<2){const mo=Ee[9],Xs=Ee[10],Ys=Ee[11],ri=mo+(Ae(oe,9)-.5)*.78,ci=Xs+(Ae(oe,10)-.3)*.62,li=Ys+(Ae(oe,11)-.5)*.78;Ht(mo,Xs,Ys,ri,ci,li,On,.11,oe+31.4,k0);const jn=Z?yt:r1;A(k0,On,.024,jn[0],jn[1],jn[2],.78)}}if(Z&&G.tetherCount>0){const J=p1(I,_);if(J&&Math.hypot(J.x-_.x,J.z-_.z)<=Yn){const He=J.x,ye=J.z,Ke=B(He,ye)+1.05;for(let Se=0;Se<G.tetherCount;Se++){const At=te+97.1+Se*23.3,kt=ue+G.height*(.34+.34*Se),$t=_.x+S*.24+M*(Se===0?-.22:.22),Ft=_.z+k*.24+z*(Se===0?-.22:.22);Ht($t,kt,Ft,He,Ke,ye,Ge,.22,At,Ee);const Tt=Se===0?on:yt;A(Ee,Ge,.052,Tt[0],Tt[1],Tt[2],.98)}}}}else if(G.mode==="shut_flash"&&G.arcCount>0){const Z=G.progress;for(let J=0;J<G.arcCount;J++){const oe=te+J*29.1,He=J*Rt+Ae(oe,1)*1.4,ye=.72*Z,Ke=_.x+pe(He)*ye,Se=_.z+ae(He)*ye,At=ue+1.05+(Ae(oe,2)-.5)*.8*Z;Ht(Ke,At,Se,_.x,ue+1,_.z,Ge,.14*Z,oe,Ee),A(Ee,Ge,.045*Z,is[0],is[1],is[2],Z)}}}if(n.count=H,n.visible=H>0,H>0&&(n.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0),l.setDrawRange(0,y*6),u.visible=y>0,y>0)for(const X of p)X.clearUpdateRanges(),X.addUpdateRange(0,y*4*X.itemSize),X.needsUpdate=!0;const ee=(H>0?1:0)+(y>0?1:0);return{riftTears:H,riftArcSegments:y-K,riftDraws:ee,riftVisible:H,riftArcHz:O}}return{tearMesh:n,arcMesh:u,update:V}}const u1=new C(0,1,0),$0=new C,F0=new C,T0=new C,R0=new ne;function nn(e,t){const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)}function h1(e,t,s,o,d,m){if(m||e.age<0||e.age>=e.life)return;const c=e.age/e.life,n=1-c,l=e.seed??0,a=e.y??o(e.x,e.z)+.76,u=e.big??1,p=d?6:12,x=p-2,v=Number.isFinite(e.dx)&&Number.isFinite(e.dz)&&Math.hypot(e.dx,e.dz)>.001,i=v?Math.atan2(e.dz,e.dx):0;for(let h=0;h<p;++h){const r=v&&h>=x,y=(nn(l,h)-.5)*.29,f=v?r?Math.PI+(h===x?-.56:.56):(h/(x-1)-.5)*1.98:h*2*Math.PI/p,g=i+f+y,w=Math.cos(g),M=Math.sin(g),z=(.62+.39*nn(l,h+24))*(r?.56:1),S=.12+z*c*(1.65-.75*c),k=.34+nn(l,h+48)*1.06,A=e.x+w*S,F=e.z+M*S,V=o(A,F)+.06,I=a+c*(k-1.03*c),b=z*(1.65-1.5*c);$0.set(A,Math.max(V,I),F),F0.set(w*b,I<=V?0:k-2.06*c,M*b).normalize(),R0.setFromUnitVectors(u1,F0);const $=(d?.2:.15)*n*u;T0.set($,(.42+nn(l,h+72)*.2)*n*u,$),s(t.flames,$0,R0,T0,n*.96,1,l+h,h%3?0:2)}}const x1=.46,f1=`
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
}`,v1=`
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
}`;function g1(){const e=new co(2,1.12);return e.translate(0,.46,0),e}const y1=e=>new ke({uniforms:{...e},vertexShader:f1,fragmentShader:v1,transparent:!0,depthWrite:!1,side:rt,toneMapped:!1}),w1=new C(0,1,0),vo=new C,I0=new C,z1=new C,C0=new ne,P0=e=>e<0?0:e>1?1:e;function q0({pools:e,push:t},s,o,d,m,c,n,l,a,{rise:u=.8,spread:p=.95,life:x=x1}={}){if(l<0||l>=x)return;const v=1-(1-P0(l/.09))**3,i=P0((l-.17)/(x-.17));vo.set(m,u,c).normalize(),C0.setFromUnitVectors(w1,vo);const h=.16*n*(1-Math.exp(-l/.1));I0.set(s+vo.x*h,o+vo.y*h-1.7*l*l,d+vo.z*h),t(e.splashes,I0,C0,z1.set(.95*n,1.25*n,1),.22+.78*v,i**1.3,a,p)}const Ro=Math.PI*2,Ka=1,Wn=2,Ds=new C(0,1,0),Ne=new C,bt=new C,io=new C,vt=new ne,mt={x:0,z:1},Uo=e=>e<0?0:e>1?1:e,Ie=(e,t,s)=>{const o=Uo((s-e)/(t-e));return o*o*(3-2*o)},Ce=(e,t)=>{const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)};function Oo({pools:e,push:t},s,o,d,m,c,n,l,a,u,p=Wn){const x=l/a;if(x<0||x>=1)return;const v=(.55+.45*Ie(0,.35,x))*n,i=1-x*x,h=.5*Math.sin(u*9),r=(y,f,g,w,M)=>{vt.setFromUnitVectors(Ds,bt.set(y,f,g).normalize()),t(e.flames,Ne.set(s,o,d),vt,io.set(M*(1-.6*x)*n,w*v,1),i,1,u,p+Ue)};r(-c,h,m,2.5,.26),r(-c*.4+m,.75-h,m*.4+c,1.35,.17),r(m,-.7-h,c,1.1,.14),t(e.flames,Ne.set(s,o,d),vt.identity(),io.set(.8*v,1,1),i*.5,.15,u,p+lo)}function b1({pools:e,push:t},s,o,d,m){const c=s.age/m;if(c<0||c>=1)return;const n=s.dx||0,l=s.dz||0,a=s.sweep??0,u=s.seed??0;a?bt.set(l*a+n*.3,.28*(Ce(u,1)-.4),-n*a+l*.3):bt.set(n*.62,-.78,l*.62),vt.setFromUnitVectors(Ds,bt.normalize());const p=1-(1-c)**3,x=1-c*c;for(let v=0;v<3;v++){const i=(v?1.5+.7*Ce(u,v+5):2.9)*d,h=(.18+.75*p)*d*(v?.7:.5),r=v?(v-1.5)*.36*d:0;Ne.set(s.x+bt.x*h,o+bt.y*h+r,s.z+bt.z*h),t(e.flames,Ne,vt,io.set((v?.24:.42)*d*x,i*(.45+.55*p),1),1-.6*c,1-.45*c,u+v,Wn+Ue)}}function U0({pools:e,push:t,height:s},o,d,m,c,n){const l=o.age/o.life,a=n?0:Math.atan2(mt.x,mt.z);for(let u=0;u<m;u++){const p=n?Ce(o.seed,u)*Ro:a+(Ce(o.seed,u)-.5)*1.1,x=c*(.15+(.35+.65*Ce(o.seed,u+20))*(1-(1-l)**2.6)),v=(.3+.34*Ce(o.seed,u+40))*(.6+1.5*l);Ne.set(o.x+Math.sin(p)*x,d+(Ce(o.seed,u+60)-.4)*.5-.34*l*l,o.z+Math.cos(p)*x),!(Ne.y<s(Ne.x,Ne.z)+.1)&&t(e.puffs,Ne,vt.identity(),io.set(v*1.25,v,v),.72*Ie(0,.08,l)*(1-Ie(.2,1,l)),.05*(1-l),Ce(o.seed,u+80),0,.62,.02,.03)}}const M1=[.72,1,1.12];function O0(e,t){if(t.calm<1)return;const s=Math.min(3,Math.max(1,Math.round(e.force??1))),o=e.y??t.height(e.x,e.z)+1.05,d=e.dx||0,m=e.dz||0,c=e.kind==="magic"&&e.team===t.team?Ka:Wn,n=e.seed??0,l=e.big??1;mi({kx:d,kz:m,sweep:.55*(e.sweep??0)},mt);const a=(e.slide??.15)*(1-Math.exp(-11*e.age)),u=e.x+d*a,p=e.z+m*a;if(e.type==="burst"){Oo(t,e.x,o,e.z,.6,.8,1.35,e.age,.2,n,c);const x=Math.atan2(mt.x,mt.z);for(let v=0;v<3;v++){const i=x+(v?(v-1.5)*2.9:0),h=Math.sin(i),r=Math.cos(i);q0(t,u+h*.2,o-.1,p+r*.2,h,r,v?.95:1.45,e.age-.02*v,Ce(n,v+3),{rise:v?1.5:.75,life:.56})}U0(t,e,o-.1,12,1.25,!0),re(e.x,o,e.z,1,.16,.08,26*(1-Uo(e.age/.24)),5,at(e));return}Oo(t,e.x-d*.24,o,e.z-m*.24,d,m,(.5+.13*s)*l,e.age,.13,n,c),e.kind==="steel"&&b1(t,e,o,(.82+.14*s)*l,.15),q0(t,u+mt.x*.34,o-.02,p+mt.z*.34,mt.x,mt.z,M1[s-1]*(e.player?.8:1)*l,e.age,Ce(n,2)),U0(t,e,o,3+s,.6+.2*s,!1),re(e.x,o,e.z,1,.3,.14,(9+4*s)*l*(1-Uo(e.age/.12)),4,at(e))}const S1={mine:De.crimson},Hs=(e,t)=>e.team==null?S1.mine:e.team===t?De.friendly:De.hostile;function A1(e,{strokes:t,height:s,team:o,calm:d}){const m=e.age/e.life,c=Math.atan2(e.dx,e.dz),n=1,l={x:e.x,y:s(e.x,e.z)+.95,z:e.z,yaw:c,roll:-.16,from:-n*1.047,sweep:n*2.094,lift:.06,head:.45+.55*Ie(0,.16,m),palette:Hs(e,o),power:.8*d,seed:(e.seed??0)%7};t.push({...l,inner:e.r*.46,outer:e.r,tail:.7*Ie(.2,.9,m),dry:.04+.96*Ie(.12,.97,m)}),t.push({...l,y:l.y-.2,inner:e.r*.62,outer:e.r*.84,tail:.6*Ie(.1,.8,m),dry:.28+.72*Ie(.1,.9,m),seed:l.seed+4}),re(e.x+e.dx*e.r*.6,l.y,e.z+e.dz*e.r*.6,1,.14,.07,18*d*(1-Ie(.1,.6,m)),5,at(e))}function k1(e,{strokes:t,height:s,team:o,calm:d}){if(e.age>=.32)return;const m=1-(1-Uo(e.age/.12))**2,c=e.r*(.45+.55*m);t.push({x:e.x,y:s(e.x,e.z)+.06,z:e.z,shape:qe.ring,inner:c*.8,outer:c,sweep:Ro,dry:.08+.92*Ie(.1,1,e.age/.32),power:d,palette:Hs(e,o),seed:(e.seed??0)%7})}function $1(e,t){const{pools:s,push:o,strokes:d,height:m,team:c,calm:n}=t,l=e.age/e.life,a=m(e.x,e.z),u=Hs(e,c),p=u===De.friendly;d.push({x:e.x,y:a+.07,z:e.z,shape:qe.ring,inner:e.r*.6,outer:e.r,sweep:Ro,dry:.1+.9*Ie(.05,.7,l),power:n,palette:u,seed:2});const x=e.r*(1+.55*(1-(1-l)**3));d.push({x:e.x,y:a+.12,z:e.z,shape:qe.ring,inner:x*.92,outer:x,sweep:Ro,dry:.15+.85*Ie(.05,.8,l),power:n,palette:u,seed:5}),re(e.x,a+.9,e.z,p?.2:1,p?.5:.14,p?1:.12,46*n*(1-Ie(0,.6,l)),7,at(e));for(let v=0;v<16;v++){const i=Uo((e.age-.09*Ce(e.seed??0,v))/.36);if(i<=0||i>=1)continue;const h=v*2.4,r=e.r*.92*Math.sqrt((v+.4)/16);vt.setFromUnitVectors(Ds,bt.set(Math.sin(h)*.16,1,Math.cos(h)*.16).normalize());const y=(.9+1.5*Ce(e.seed??0,v+20))*(1-.5*i);Ne.set(e.x+Math.sin(h)*r,a+y*.5+.7*i,e.z+Math.cos(h)*r),o(s.flames,Ne,vt,io.set(.42*(1-i),y,1),(1-i)*n,1,v,(p?Ka:Wn)+Ue)}for(let v=0;v<12;v++){const i=(v+Ce(e.seed??0,v+50))*Ro/12,h=e.r*(.6+.75*Math.sqrt(l)),r=(.7+.6*Ce(e.seed??0,v+60))*(.6+l);Ne.set(e.x+Math.sin(i)*h,a+.18+.5*l,e.z+Math.cos(i)*h),o(s.puffs,Ne,vt.identity(),io.set(r*1.3,r*.8,r),Ie(0,.08,l)*(1-Ie(.2,1,l))*.55,.3*(1-l)**3,Ce(e.seed??0,v+70),0,.5,.38,.4)}}const Et=(e,t,s)=>{const o=St((s-e)/(t-e));return o*o*(3-2*o)},ie=new C,xe=new ne,fe=new C,_n=new ro,Wo=new C(0,1,0),it=new C;function F1(e,t,s){if(!e.hp||e.cast<=0||e.dash>0||Es?.matches||e.heroId&&e.heroId!=="rook"||e.fired!==void 0||e.loosed!==void 0)return;const o=e.combo??0;if(o>2)return;const d=e.rookCut??Po[o],c=((e.span||d.time)-e.cast-d.hit)/(d.scale??1);if(c<-.03)return;const n=o===2,l=Math.round((n?26:13)*Na(e)),a=B(e.x,e.z),u=e.aim??e.yaw??0,p=e.sightAlpha??1,x=Math.round((e.gap??0)*100)+o*19;for(let v=0;v<l;v++){const i=(v+.5)/l,h=n?v%2?1:-1:o===1?-1:1,r=c-(n?.085*i:(i-.5)*.074)-.02*q(x,v),y=.16+.17*q(x+1,v),f=r/y;if(f<=0||f>=1)continue;const g=u+h*d.arc*(n?i:2*i-1),w=d.reach*(.8+.2*q(x+2,v)),M=(n?5.4:6.6)*(.5+.7*q(x+3,v)),z=M*y*(f-.38*f*f),S=.5*z,k=pe(g)*h,A=-ae(g)*h,F=ae(g),V=pe(g),I=n?1.6+2.6*q(x+4,v):.5+1.5*q(x+4,v),b=f*y,$=e.x+F*(w+S)+k*z,R=e.z+V*(w+S)+A*z,P=a+(n?.16:.96)+I*b-6.5*b*b;it.set(k+F*.5,(I-13*b)/M,A+V*.5).normalize(),ie.set($,Math.max(B($,R)+.05,P),R);const O=(.13+.09*q(x+5,v))*(1-f*.5);s(t.flames,ie,xe.setFromUnitVectors(Wo,it),fe.set(O,(.3+.34*q(x+6,v))*(1-f*.55),O),(1-f*f)*p,1-.5*f,x+v,2)}}function T1(e,t,s){const o=e.age,d=B(e.x,e.z),m=e.r??.95;if(o<.48){const c=o/.48;for(let n=0;n<18;n++){const l=n*Ze/18+q(e.seed,n+90)*.5,a=m*(.25+1.35*Math.sqrt(c))*(.65+.5*q(e.seed,n+110)),u=e.x+pe(l)*a,p=e.z+ae(l)*a,x=d+.14+(1.35*c-1.25*c*c)*(.7+.5*q(e.seed,n+130));it.set(pe(l)*.55,.85-c*.9,ae(l)*.55).normalize(),xe.setFromUnitVectors(Wo,it),ie.set(u,Math.max(B(u,p)+.06,x),p),fe.set(.14*(1-c*.4),(.46+.34*q(e.seed,n+150))*(1-c*.4),.14*(1-c*.4)),s(t.flames,ie,xe,fe,(1-c)*.96,1,e.seed+n,n%2?2:0)}}if(o<.72){const c=o/.72;for(let n=0;n<12;n++){const l=n*Ze/12+q(e.seed,n+180)*.4,a=m*(.3+1.15*Math.sqrt(c)),u=e.x+pe(l)*a,p=e.z+ae(l)*a,x=B(u,p);if(x<d-1.2)continue;const v=(.58+.48*q(e.seed,n+200))*(.45+.95*c);ie.set(u,x+.16+.55*c,p),xe.identity(),fe.set(v*1.15,v*.75,v*1.15);const i=Et(0,.12,c)*(1-Et(.35,1,c))*.48;s(t.puffs,ie,xe,fe,i,.2*(1-c),q(e.seed,n+950),0,.46,.36,.34)}}}function R1(e,{pools:t,push:s,strokes:o,calm:d}){const m=e.scale??1,c=e.reach??2.7,n=e.dx??0,l=e.dz??1,a=e.seed??0,u=St(e.age/e.life),p=B(e.x,e.z)+.92,x=Math.atan2(n,l),v=St(e.age/(.1*m))**.7,i=Et(.07*m,e.life,e.age),h=Et(.09*m,e.life,e.age),r={x:e.x,z:e.z,yaw:x,shape:qe.lance,seed:a%7,power:d},y=Va[e.wv??0];o.push({...r,y:p,inner:.3*y,outer:c*1.08,tail:.7*i,head:v,dry:.02+.98*h}),o.push({...r,y:p+.02,roll:1.35,inner:.24*y,outer:c*1.04,tail:.75*i,head:v,dry:.1+.9*h,seed:r.seed+3}),o.push({...r,y:p-.84,inner:.42*y,outer:c,tail:.8*i,head:v*.95,dry:.3+.7*h,power:.6*d,seed:r.seed+5});const f=c*v;re(e.x+n*f*.8,p,e.z+l*f*.8,1,.16,.08,26*d*(1-Et(.1,.8,u)),6,at(e)),Oo({pools:t,push:s},e.x+n*c,p,e.z+l*c,n,l,.75*d,e.age-.08*m,.14,a);for(let g=0;g<24;g++){const w=.1*m*q(a,g),M=.14+.16*q(a,g+30),z=(e.age-w)/M;if(z<=0||z>=1)continue;const S=c*(w/(.1*m))**.7,k=(g%2?1:-1)*(.08+(.3+.9*q(a,g+60))*z),A=S+(1.1+1.6*q(a,g+90))*z*M*4,F=.4+1.5*q(a,g+120),V=e.x+n*A-l*k,I=e.z+l*A+n*k;it.set(n-l*k*.7,F*.4-1.3*z,l+n*k*.7).normalize(),ie.set(V,Math.max(B(V,I)+.05,p+(q(a,g+150)-.4)*.4+F*z*M-4*(z*M)**2),I),s(t.flames,ie,xe.setFromUnitVectors(Wo,it),fe.set(.15*(1-.5*z),(.4+.4*q(a,g+180))*(1-.6*z),1),1-z*z,1-.5*z,a+g,2)}for(let g=0;g<9;g++){const w=c*(.05+.85*g/9)*Math.min(1,u*2.4),M=(q(a,g+200)-.5)*.5,z=(.6+.5*q(a,g+220))*(.5+1.1*u),S=e.x+n*w-l*M,k=e.z+l*w+n*M;s(t.puffs,ie.set(S,B(S,k)+.2+.4*u,k),xe.identity(),fe.set(z*1.3,z*.8,z),.5*Et(0,.1,u)*(1-Et(.3,1,u)),.1*(1-u),q(a,g+240),0,.5,.42,.4)}}function I1(e,t,s){const o=St(e.age/e.life),d=B(e.x,e.z),m=1-o;for(let c=0;c<18;c++){const n=c*Ze/18+q(e.seed,c)*.45,l=.22+(1.45+1.15*q(e.seed,c+20))*Math.sqrt(o),a=e.x+pe(n)*l,u=e.z+ae(n)*l,p=Math.max(B(a,u)+.08,d+.72+(1.4*o-1.6*o*o)*(.6+.6*q(e.seed,c+40))),x=(.58+.52*q(e.seed,c+60))*m;ie.set(a,p,u),_n.set(o*12+c,n+o*8,o*10),xe.setFromEuler(_n),fe.set(x*.65,x*1.65,x*.65),s(t.shards,ie,xe,fe,m*.96,.85,0,0,.38,.88,1)}for(let c=0;c<22;c++){const n=c*Ze/22+o*2.2+q(e.seed,c+80)*.3,l=.18+(1.35+.95*q(e.seed,c+100))*Math.sqrt(o);it.set(pe(n+1.2)*.45,.9,ae(n+1.2)*.45).normalize(),xe.setFromUnitVectors(Wo,it),ie.set(e.x+pe(n)*l,d+.32+o*1.55+.3*q(e.seed,c+120),e.z+ae(n)*l);const a=(.18+.14*q(e.seed,c+140))*m;fe.set(a,a*2.6,a),s(t.flames,ie,xe,fe,m*.96,1,e.seed+c,1)}for(let c=0;c<10;c++){const n=c*Ze/10+o*.9,l=.25+1.35*Math.sqrt(o),a=(.52+.45*q(e.seed,c+160))*(.45+.95*o);ie.set(e.x+pe(n)*l,d+.35+.65*o,e.z+ae(n)*l),xe.identity(),fe.set(a*1.2,a*.85,a*1.2),s(t.puffs,ie,xe,fe,m*.45,.65,q(e.seed,c+950),0,.44,.88,1)}}function _0(e,t,s){const o=St(e.age/e.life),d=1-o,m=e.y!=null?e.y:B(e.x,e.z)+.78;if(e.type==="flake"){Oo({pools:t,push:s},e.x,m,e.z,e.dx||0,e.dz||1,.5,e.age,.12,e.seed,1),re(e.x,m,e.z,.25,.65,1,9*(1-St(o*2)),4,at(e));for(let a=0;a<8;a++){const u=a*Ze/8+q(e.seed,a)*.4,p=.14+.65*Math.sqrt(o);ie.set(e.x+pe(u)*p,m+ae(u)*p*.45,e.z+ae(u)*p),xe.identity(),fe.set(.16*d,.38*d,.16*d),s(t.flames,ie,xe,fe,d*.95,1,e.seed+a,1)}return}const c=(e.kind==="shatter"?1.85:e.kind==="freeze"?1.45:1)*(e.big??1);Oo({pools:t,push:s},e.x,m,e.z,e.dx||0,e.dz||1,.75*c,e.age,.18,e.seed,1),re(e.x,m,e.z,.25,.65,1,13*c*(1-St(o*2.2)),4.5,at(e));const n=Math.round(12*c);for(let a=0;a<n;a++){const u=a*Ze/n+q(e.seed,a)*.55,p=(.18+1.35*Math.sqrt(o))*c*(.65+.5*q(e.seed,a+30)),x=e.x+pe(u)*p,v=e.z+ae(u)*p,i=Math.max(B(x,v)+.06,m+(1.15*o-1.45*o*o)*c+(q(e.seed,a+50)-.5)*.45),h=(.48+.46*q(e.seed,a+70))*c*.75*d;ie.set(x,i,v),_n.set(o*14+a,u+o*9,o*11),xe.setFromEuler(_n),fe.set(h*.65,h*1.5,h*.65),s(t.shards,ie,xe,fe,d*.96,.85,0,0,.4,.88,1)}const l=Math.round(10*c);for(let a=0;a<l;a++){const u=a*Ze/l+q(e.seed,a+100)*.6,p=(.2+1.15*Math.sqrt(o))*c;ie.set(e.x+pe(u)*p,m+.25+.85*o,e.z+ae(u)*p),xe.identity(),fe.set(.15*d,.42*c*d,.15*d),s(t.flames,ie,xe,fe,d*.95,1,e.seed+a,1)}}function E0(e,t,s){if(e.type!=="burst")return h1(e,t,s,B,Ls.name==="phone",Es?.matches);const o=St(e.age/e.life),d=1-o,m=e.y!=null?e.y:B(e.x,e.z)+.76,c=18;for(let n=0;n<c;n++){const l=n*Ze/c+q(e.seed,n)*.55,a=(.22+1.25*Math.sqrt(o))*(.6+.55*q(e.seed,n+25)),u=e.x+pe(l)*a,p=e.z+ae(l)*a,x=Math.max(B(u,p)+.06,m+(.95*o-1.35*o*o)+(q(e.seed,n+45)-.5)*.35);it.set(pe(l),.35-o*.8,ae(l)).normalize(),xe.setFromUnitVectors(Wo,it),ie.set(u,x,p),fe.set(.13*d,(.42+.28*q(e.seed,n+65))*d,.13*d),s(t.flames,ie,xe,fe,d*.96,1,e.seed+n,n%3===0?0:2)}}const Ws=`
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
}`,Gs=`
uniform float uTime;uniform vec3 uAir;
varying vec3 n,at,own;varying vec4 meta;
const vec3 MOON=vec3(-.478,.765,-.43);
float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
`,C1=e=>new ke({uniforms:{...e},vertexShader:Ws,transparent:!0,depthWrite:!0,toneMapped:!1,fragmentShader:Gs+`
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
}`}),P1=e=>new ke({uniforms:{...e},vertexShader:Ws,defines:{TINT:1},transparent:!0,depthWrite:!0,toneMapped:!1,fragmentShader:"varying vec3 tint;"+Gs+`
void main(){
if(meta.x<=.01)discard;
vec3 N=normalize(n),V=normalize(cameraPosition-at);
float rim=pow(max(1.-max(dot(N,V),0.),0.),2.2),moon=max(dot(N,MOON),0.),shine=pow(max(dot(reflect(-MOON,N),V),0.),30.);
vec3 col=tint*(.1+.5*moon+uAir*.4)+tint*rim*1.5+vec3(2.6,3.2,3.8)*shine+tint*meta.y*.5;
gl_FragColor=vec4(col,meta.x);
}`}),q1=e=>new ke({uniforms:{...e},vertexShader:Ws,defines:{PARTS:1},transparent:!0,depthWrite:!0,toneMapped:!1,fragmentShader:"varying vec3 part;"+Gs+`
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
}`}),U1=new Ia;function Yt(e,t,s,{coloured:o=!1,order:d=1}={}){const m=a=>new Ta(new Float32Array(s*a),a).setUsage(Pe),c=m(4),n=o?m(3):null;e.setAttribute("aMeta",c),n&&e.setAttribute("aColor",n);const l=new Ra(e,t,s);return l.frustumCulled=!1,l.instanceMatrix.setUsage(Pe),l.renderOrder=d,l.count=0,{mesh:l,metaAttr:c,colorAttr:n,max:s,n:0}}function Le(e,t,s,o,d,m,c,n,l=1,a=1,u=1){const p=e.n;p>=e.max||!Number.isFinite(d+m+c+t.x+t.y+t.z+o.x+o.y+s.w)||(e.n=p+1,e.mesh.setMatrixAt(p,U1.compose(t,s,o)),e.metaAttr.setXYZW(p,d,m,c,n),e.colorAttr?.setXYZ(p,l,a,u))}function O1(e){const{mesh:t,n:s}=e;if(t.count=s,t.visible=s>0,!!s)for(const o of[t.instanceMatrix,e.metaAttr,e.colorAttr])o&&(o.clearUpdateRanges(),o.addUpdateRange(0,s*o.itemSize),o.needsUpdate=!0)}const _1={outer:{px:3,colour:"#FFF1E0"},inner:{px:2,colour:"#1A0508"},first:.3},E1=1.15,L0=(e,t=1)=>`vec3(${new Si(e).toArray().map(s=>(s*t).toFixed(4)).join(",")})`,{outer:V0,inner:N0,first:L1}=_1,V1=`
const float FIRST=${L1.toFixed(2)};

float strip(float u,float a,float b){return clamp(u-a+.5,0.,1.)*clamp(b-u+.5,0.,1.);}
vec4 edge(vec4 o,float s){
float u=-s/max(length(vec2(dFdx(s),dFdy(s))),1e-5),w=${V0.px.toFixed(1)}*pxScale;
float light=strip(u,0.,w),dark=strip(u,w,w+${N0.px.toFixed(1)}*pxScale);
o=mix(o,vec4(${L0(N0.colour)},1.),dark);
return mix(o,vec4(${L0(V0.colour,E1)},1.),light);
 }`,ve={circle:0,cone:1,line:2,ring:3,runes:4,lane:5,frost:6,belt:7,print:8},N1=.7,D1=.05,sn=15,H1=`
attribute vec4 place;
attribute vec4 dims;
attribute vec4 look;
attribute vec3 tint;
varying vec2 p;varying vec4 size;varying vec4 kind;varying vec3 hue;
void main(){
bool print=look.x>7.5;
p=look.x>4.5&&look.x<5.5?vec2(position.x*(dims.x+.4),(position.y*.5+.5)*(dims.y+.9)-.4):look.x>1.5&&look.x<2.5?vec2(position.x*.7,(position.y*.5+.5)*(dims.y+.9)-.3):print?position.xy*dims.x*vec2(.8,1.45*dims.y):position.xy*(dims.x*1.22+.3);
float s=sin(place.w),c=cos(place.w);
vec4 view=viewMatrix*vec4(place.x+c*p.x+s*p.y,place.y,place.z-s*p.x+c*p.y,1.);
gl_Position=projectionMatrix*view;
vec4 near=projectionMatrix*vec4(view.xyz*(1.-(print?${D1.toFixed(2)}:${N1.toFixed(2)})/max(length(view.xyz),1.)),1.);
gl_Position.z=near.z/near.w*gl_Position.w;
size=dims;kind=look;hue=tint;
}`,W1=`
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
float px;uniform float pxScale;

float line(float s,float w){w+=.7*px*pxScale;return 1.-smoothstep(w-.7*px,w+.7*px,abs(s));}
float inner(float s){return smoothstep(px,-px,s);}

float seg(vec2 q,vec2 a,vec2 b){vec2 d=b-a,e=q-a;return length(e-d*clamp(dot(e,d)/dot(d,d),0.,1.));}


float boot(vec2 q){
float ball=length((q-vec2(.03,.4))/vec2(.4,.62)),heel=length((q+vec2(0.,.74))/vec2(.31,.36));
return 1.-smoothstep(.62,1.12,min(ball,heel)+(noise(q*5.+size.w*7.)-.5)*.3);
}

${V1}

vec4 warn(float s,float f,float along){
float t=size.z,late=smoothstep(.76,.88,t),in1=inner(s),deep=exp(min(s,0.)*2.7),on=step(.5,kind.w),early=min(1.,t*9.+FIRST);
float flow=fbm(vec2(along*2.6,f*size.x*1.5-uTime*.9)),grit=noise(p*7.);
float lit=in1*(.04+.52*deep*deep*(.35+1.1*flow))*early+in1*on*FIRST*.85;
float full=in1*smoothstep(px,-px,(f-t)*size.x)*on;
float wave=in1*exp(-abs(f-t)*size.x*(f<t?3.2:16.))*on;
lit+=full*(.1+.26*flow*flow)+wave*(.45+.5*grit);

lit=min(lit,.9);
float glow=exp(-max(s,0.)*9.)*(1.-in1)*.3*early;
vec3 light=hue*(lit*(1.+.3*late)+glow);
float cover=in1*max(FIRST*on,(.36+.26*deep+.08*full)*early)+glow*.5;
return vec4(light,cover);
}
void main(){
float d=length(p),a=atan(p.x,p.y),r=size.x,seed=size.w,gone=kind.z,most=.92;px=fwidth(d);
vec4 o=vec4(0.);
if(kind.x<.5){
o=warn(d-r,d/r,a);

float q=mod(a+.7854,1.5708)-.7854;vec2 e=vec2(sin(q),cos(q))*d;
float tip=max(abs(e.x)*1.7-(e.y-r*.84)*.62,abs(e.y-r*.95)-r*.11);
o.rgb+=mix(hue*2.2,IVORY,smoothstep(.76,.88,size.z)*.6)*inner(tip)*.7;o.a=max(o.a,inner(tip)*.7);
o.rgb+=hue*exp(-d*d*40.)*.9;
o=edge(o,d-r);most=1.;
}else if(kind.x<1.5){
float side=abs(a)-size.y,s=max(d-r,side>1.5708?d:d*sin(side));
o=warn(s,d/r,a);
if(kind.w<-.3||kind.w>1.3){

float k=clamp(floor(a/.6283+.5),-1.,1.)*.6283;vec2 e=vec2(sin(a-k),cos(a-k))*d;e.x=abs(e.x);
float m=seg(e,vec2(.12,.68)*r,vec2(0.,.89)*r),dark=line(m,.05*r),bright=line(m,.022*r);
o.rgb=mix(o.rgb*(1.-dark*.8),IVORY,bright);o.a=max(o.a,dark*.85);
}
o=edge(o,s);most=1.;
}else if(kind.x<2.5){

float x=abs(p.x),y=p.y,len=size.y,t=size.z,late=smoothstep(.76,.88,t);px=fwidth(p.y)+fwidth(p.x);
float on=smoothstep(-.02,.12,y)*(1.-smoothstep(len-.5,len,y));
float dash=smoothstep(.0,.08,abs(fract(y/.3-uTime*1.6)-.5)-.2);
float fill=smoothstep(.06,-.06,y-t*len)*kind.w;
float mid=.014+.5*px*pxScale,core=1.-smoothstep(mid-.5*px,mid+.5*px,x),halo=exp(-x*11.);
o.rgb=hue*on*(core*(1.1*(1.-dash)+1.5*fill)+halo*(.16+.2*fill)*(1.-.5*late))+IVORY*.2*on*core*fill*late;
float head=max(x*1.5-(t*len-y)*.75,y-t*len);
o.rgb+=mix(hue*1.6,IVORY,late*.35)*smoothstep(.02,-.02,head)*smoothstep(-.24,-.2,y-t*len)*on*kind.w;
o.a=on*(exp(-x*16.)*.45+core*.3);
o=edge(o,max(x-max(r,7.*pxScale*fwidth(p.x)),max(y-len,-y)));most=1.;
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
}else if(kind.x<5.5){

float len=size.y,s=max(abs(p.x)-r,max(p.y-len,-p.y));px=fwidth(p.y)+fwidth(p.x);
o=warn(s,p.y/len,p.x);
float m=seg(vec2(abs(p.x),mod(p.y,2.4)-1.2),vec2(.56*r,-.2),vec2(0.,.2)),in1=inner(s+.12);
o.rgb=mix(o.rgb*(1.-line(m,.07)*.7*in1),IVORY,line(m,.022)*in1*.85);
o=edge(o,s);most=1.;
}else if(kind.x>6.5&&kind.x<7.5){

float s=max(d-r,size.y-d);
o=warn(s,(d-size.y)/(r-size.y),a);
o=edge(o,s);most=1.;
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
o*=kind.y;o.a=min(o.a,most);
if(o.a+o.r+o.g+o.b<.004)discard;
gl_FragColor=o;
}`;function G1(e,t,s=260){const o=new co(2,2),d=new Lo;d.setIndex(o.index),d.setAttribute("position",o.attributes.position);const m=new Vo(new Float32Array(s*sn),sn).setUsage(Pe);[["place",4,0],["dims",4,4],["look",4,8],["tint",3,12]].forEach(([a,u,p])=>d.setAttribute(a,new ht(m,u,p))),d.instanceCount=0;const c=new ke({uniforms:{uTime:t.uTime,pxScale:Ni},vertexShader:H1,fragmentShader:W1,transparent:!1,depthWrite:!1,side:rt,toneMapped:!1,blending:Do,blendSrc:Dt,blendDst:No,blendSrcAlpha:ka,blendDstAlpha:Dt}),n=new gt(d,c);n.name="Ground marks",n.frustumCulled=n.visible=!1,n.renderOrder=.5,e.add(n);let l=0;return{mesh:n,push(a,{x:u,y:p,z:x,yaw:v=0,r:i=1,half:h=0,grow:r=1,seed:y=0,power:f=1,gone:g=0,flag:w=0,tint:M=j1}){l>=s||f<=.003||!Number.isFinite(u+p+x+v+i+h+r+y+f+g)||m.array.set([u,p,x,v,i,h,r,y,a,f,g,w,M[0],M[1],M[2]],sn*l++)},flush(){const a=l;return d.instanceCount=a,n.visible=a>0,a&&(m.clearUpdateRanges(),m.addUpdateRange(0,a*sn),m.needsUpdate=!0),l=0,a},dispose(){n.removeFromParent(),d.dispose(),o.dispose(),c.dispose()}}}const j1=[1,1,1],D0=.05,H0=new WeakMap;function B1(e,t,s,o,{fill:d,ally:m,tint:c,out:n}){let l=H0.get(t);if(t.warning?.kind==="boss")l||H0.set(t,l={}),Object.assign(l,{w:t.warning,wait:t.wait,at:s});else if(!l||t.warning)return!1;const a=s-l.at,{w:u}=l;if(!(a>=0&&a<=n))return!1;const p=u.duration-l.wait+a,x=o(u.x,u.z)+D0,v=t.id??0;for(const i of Di(u)){const h=(1-a/n)*Math.min(1,1-(p-i.at)/n);if(p<i.from||!(h>0))continue;const r={x:i.x,y:i.shape==="disc"?o(i.x,i.z)+D0:x,z:i.z,r:i.r,grow:Math.min(1,(p-i.from)/(i.at-i.from)),seed:v,tint:c,power:(m?.45:1)*h,flag:d?1:0};i.shape==="disc"?e.push(ve.circle,r):i.shape==="cone"?e.push(ve.cone,{...r,yaw:i.yaw,half:i.half,flag:m?r.flag:d?1.6:-.6}):i.shape==="lane"?e.push(ve.lane,{...r,r:i.half,half:i.r,yaw:i.yaw}):e.push(ve.belt,{...r,half:i.inner})}return!0}const xt=.05,Be=e=>e<0?0:e>1?1:e,Fs=[.74,.022,.016],_o=[.03,.24,.78],X1=[1,.027,.188],Ts=()=>Ui.id==="lava"?X1:Fs,Y1=[.62,.16,1.5],W0=[.16,.24,.42],an=[1,1,1],Z1=[1.5,.85,.12],K1=Math.PI/3,J1=36,Rs=.08,G0=new WeakMap;function Q1(e,t,s,o,d,m){if(B1(e,t,s,d,{fill:m,ally:t.team===o,tint:t.team===o?_o:Ts(),out:Rs}))return;let c=G0.get(t),n=1;if(t.warning?(c||G0.set(t,c={}),Object.assign(c,{warning:t.warning,wait:t.wait,at:s})):n=c?1-(s-c.at)/Rs:0,!(n>0&&n<=1))return;const l=c.warning,a=t.team===o,u=a?_o:Ts(),p=Be(1-c.wait/l.duration),x=m?1:0,v=(a?.45:1)*n;if(l.kind==="line"){const h=(l.y??d(l.x,l.z)+1.02)-1.02+xt;e.push(ve.line,{x:l.x,y:h,z:l.z,yaw:Math.atan2(l.dx,l.dz),r:.1,half:l.length,grow:p,flag:x,power:v,tint:u});return}const i={x:l.x,y:d(l.x,l.z)+xt,z:l.z,r:l.r,grow:p,power:v,tint:u,seed:t.id??0};l.kind==="circle"?e.push(ve.circle,{...i,flag:x}):e.push(ve.cone,{...i,yaw:Math.atan2(l.dx,l.dz),half:K1,flag:t.boss&&!a?x?1.6:-.6:x})}function ec(e,t,s,o,d,m){const c=Ca(t)*Be(1-Pa(t)*(t.scale??1)/Rs);if(!(c>0)||t.stopped>Me.coil*(t.scale??1))return;const n=s?.team===o,l=Ri(t);e.push(ve.circle,{x:t.x,y:d(t.x,t.z)+xt,z:t.z,r:t.r,grow:l,flag:m?1:0,power:(n?.45:1)*c,tint:n&&Oa.waves?_o:Ts(),seed:t.stickId??0})}function tc(e,t,s,o,d){const m=t.state??we.DORMANT;if(m!==we.DORMANT&&m!==we.SHUT)return;const c=d?.5:.5+.5*Math.sin(s.clock*4.5+(t.index??0)*1.7),n={x:t.x,y:o(t.x,t.z)+xt,z:t.z,seed:(t.index??0)+1,grow:c};m===we.SHUT?e.push(ve.runes,{...n,r:1.25,gone:1,tint:W0}):s.t<(t.unlockSec??30)?e.push(ve.runes,{...n,r:1.35,grow:0,power:.55,tint:W0}):e.push(ve.runes,{...n,r:1.55,power:.75+.25*c,tint:Y1})}function oc(e,t,s){const o=(d,m=xt)=>({x:d.x,y:(d.y??s(d.x,d.z))+m,z:d.z,seed:(d.seed??0)%9});for(const d of t.shots)d.kit==="frost"&&d.kind==="field"&&e.push(ve.frost,{...o(d),r:d.r,grow:Be(d.t/.24),gone:1-Be((d.life-d.t)/.8),power:.75,tint:an});for(const d of t.fx)d.type==="nova"?e.push(ve.frost,{...o(d),r:d.r,grow:1-(1-Be(d.age/.24))**2,gone:Be((d.age-.45)/.6),tint:an}):d.type==="gather"?e.push(ve.frost,{...o(d),r:d.r*.5,grow:Be(d.age/d.life),gone:.35,power:Be(d.age/d.life),tint:an}):d.type==="blink"&&e.push(ve.frost,{...o(d),r:.95,grow:Be(d.age/.1),gone:Be(d.age/d.life),tint:an})}function nc(e,t,s,{showFill:o=!0,calm:d=!1}={}){const m=t.p?.team??0;oc(e,t,s);const c=t.eye??t.p??{x:0,z:0};for(const a of t.seams??[])a&&Math.hypot(a.x-c.x,a.z-c.z)<J1&&tc(e,a,t,s,d);const n=t.lessonMark;if(n&&e.push(ve.runes,{x:n.x,y:s(n.x,n.z)+xt*1.5,z:n.z,r:2,grow:d?.5:.5+.5*Math.sin(t.clock*3),power:.9,tint:Z1}),t.multiHero)for(const a of t.fighters)!a.isHero||!a.hp||a.unseen||a===t.p||e.push(ve.ring,{x:a.x,y:s(a.x,a.z)+xt,z:a.z,r:.57,flag:a.guard>0?1:0,power:a.sightAlpha??1,grow:Oa.ring&&a.team!==m?1:0,tint:a.team===m?_o:Fs});const l=t.p;l?.hp&&l.guard>0&&(t.multiHero||t.mode==="court")&&e.push(ve.ring,{x:l.x,y:s(l.x,l.z)+xt,z:l.z,r:.57,flag:1,power:.7,tint:[.2,.17,.12]});for(const a of t.fx)if(a.type==="fall_mark"){const u=a.team===m,p=Be(a.age/a.life);e.push(ve.circle,{x:a.x,y:s(a.x,a.z)+xt,z:a.z,r:a.r,grow:p,flag:o?1:0,power:(u?.4:1)*Be(p*9+.25),tint:u?_o:Fs,seed:a.by??0})}for(const a of t.fx)a.type==="gale"&&ec(e,a,t.fighters?.[a.stickId],m,s,o);for(const a of t.bots??[])Q1(e,a,t.clock,m,s,o)}const $o=new C,Is=new C,sc=new C,En=new ne,ac=new C(0,1,0),Gn=e=>e<0?0:e>1?1:e,Ve=(e,t,s)=>{const o=Gn((s-e)/(t-e));return o*o*(3-2*o)},je=(e,t)=>{const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)};function ic(e,{pools:t,push:s,strokes:o,height:d,calm:m}){const c=Gn(e.age/e.life),n=d(e.x,e.z),l=e.life>.42;for(let a=0;a<11;a++){const u=(je(e.seed,a)-.5)*2,p=(.1+1.25*je(e.seed,a+20))*Math.sqrt(c),x=(.6+.6*je(e.seed,a+40))*(.45+1.1*c);$o.set(e.x-e.dx*p+e.dz*u*(.22+.4*c),n+.16+.4*c,e.z-e.dz*p-e.dx*u*(.22+.4*c)),s(t.puffs,$o,En.identity(),Is.set(x*1.3,x*.8,x),.55*Ve(0,.1,c)*(1-Ve(.25,1,c)),.04,je(e.seed,a+60),0,.5,.43,.4)}if(l){for(let a=0;a<10;a++){const u=(je(e.seed,a+100)-.5)*.7,p=(.2+1.5*je(e.seed,a+120))*Math.sqrt(c),x=(.55+.5*je(e.seed,a+140))*(.7+.7*c);$o.set(e.x+e.dx*p+e.dz*u,n+.45+1.05*je(e.seed,a+160)+.25*c,e.z+e.dz*p-e.dx*u),s(t.puffs,$o,En.identity(),Is.set(x*1.15,x,x),.62*m*Ve(0,.06,c)*(1-Ve(.12,.8,c)),1.5*(1-c)**2,je(e.seed,a+180),0,.3,.012,.03)}o.push({x:e.x,y:n+.08,z:e.z,yaw:Math.atan2(e.dx,e.dz),shape:qe.lance,inner:.34,outer:2.9,tail:.75*Ve(.15,.9,c),head:Ve(-.1,.42,c),dry:.2+.8*Ve(.1,.9,c),power:.75*m,seed:je(e.seed,5)*6}),re(e.x+e.dx*.5,n+.8,e.z+e.dz*.5,1,.1,.09,15*m*(1-Ve(0,.5,c)),4.5,at(e))}}function rc(e,{strokes:t,height:s,calm:o}){const d=Gn(e.age/e.life),m=s(e.x,e.z);for(let c=0;c<3;c++){const n=(c-1)*.26+(je(e.seed,c)-.5)*.12;t.push({x:e.x+e.dz*n-e.dx*1.1,y:m+.4+.42*c,z:e.z-e.dx*n-e.dz*1.1,yaw:Math.atan2(e.dx,e.dz),shape:qe.lance,inner:.075,outer:1.5,tail:.6*d,head:1,dry:.12+.88*d,power:.7*o,seed:c+je(e.seed,9)*6})}}function cc(e,{pools:t,push:s,strokes:o,height:d,calm:m}){const c=Gn(e.age/e.life),n=d(e.x,e.z),l=Math.atan2(e.dx,e.dz),a=1-(1-c)**3,u={x:e.x,y:n+.95,z:e.z,palette:De.steel,power:.9*m};o.push({...u,shape:qe.ring,inner:.5+.62*a,outer:.56+.68*a,sweep:6.283,roll:.1,dry:.15+.85*Ve(.1,.95,c),seed:2});for(const x of[-.22,.24])o.push({...u,x:e.x+e.dz*x-e.dx*.9,y:u.y+x*.8,z:e.z-e.dx*x-e.dz*.9,yaw:l,shape:qe.lance,inner:.022,outer:3,tail:.9*Ve(0,.7,c),head:.35+.65*Ve(0,.35,c),dry:.05+.95*Ve(.2,.9,c),power:.9*m,seed:4+x});const p=e.age/.18;if(!(p>=1))for(const[x,v,i]of[[2.3,.2,1],[1.1,.15,0]])En.setFromUnitVectors(ac,sc.set(i?-e.dz*.5:e.dx,1-.7*(1-i),i?e.dx*.5:e.dz).normalize()),s(t.flames,$o.set(e.x,n+1.1,e.z),En,Is.set(v*(1-.7*p),x*(.5+.5*Ve(0,.4,p)),1),(1-p*p)*m,.9,e.seed??0,1+Ue)}const j0=4,lc=`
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
}`,dc=`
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
}`,B0=e=>e.parent?.children.find(t=>t.userData.actorCloth),X0=["position","normal"];function pc(e,t){const s=[],o=new Set,d=n=>new ke({...t,side:$i,uniforms:n,vertexShader:lc,fragmentShader:dc});function m(n,l){const a=new Co;for(const p of X0)a.setAttribute(p,n.geometry.attributes[p].clone());a.setIndex(n.geometry.index.clone());const u=new gt(a,d(l));return u.name="Afterimage-cloth",u.frustumCulled=u.matrixAutoUpdate=u.matrixWorldAutoUpdate=!1,u.renderOrder=2,u.visible=!1,e.add(u),u}function c(n){const l=d({age:{value:1},power:{value:1}}),a=new Ai(n.geometry,l);a.name="Afterimage",a.frustumCulled=a.matrixAutoUpdate=a.matrixWorldAutoUpdate=!1,a.renderOrder=2;const u=new ki(n.skeleton.bones,n.skeleton.boneInverses);u.computeBoneTexture(),u.update=()=>{},a.bind(u,n.bindMatrix),e.add(a);const p=B0(n);return{mesh:a,skeleton:u,cloth:p&&m(p,l.uniforms),geometry:n.geometry,from:-1/0,life:.3}}return{warm(n){for(;n&&s.length<j0;)s.push(c(n))},add(n,l,a,u){if(!n?.isSkinnedMesh||o.has(l))return;o.add(l),o.size>64&&o.delete(o.values().next().value);let p=s.find(v=>v.geometry===n.geometry&&a-v.from>=v.life);if(!p&&s.length<j0&&s.push(p=c(n)),!p)return;n.skeleton.update(),p.skeleton.boneMatrices.set(n.skeleton.boneMatrices),p.skeleton.boneTexture.needsUpdate=!0,p.mesh.matrixWorld.copy(n.matrixWorld),p.mesh.bindMatrixInverse.copy(n.bindMatrixInverse);const x=p.cloth&&B0(n);if(x){for(const v of X0){const i=p.cloth.geometry.attributes[v];i.array.set(x.geometry.attributes[v].array),i.needsUpdate=!0}p.cloth.matrixWorld.copy(x.matrixWorld)}Object.assign(p,{from:a,life:u})},update(n,l){let a=0;for(const{mesh:u,cloth:p,from:x,life:v}of s){const i=(n-x)/v;u.visible=i>=0&&i<1&&l>0,p&&(p.visible=u.visible),u.visible&&(u.material.uniforms.age.value=i,u.material.uniforms.power.value=l,a++)}return a},dispose(){for(const{mesh:n,skeleton:l,cloth:a}of s)a?.removeFromParent(),a?.geometry.dispose(),a?.material.dispose(),n.removeFromParent(),n.material.dispose(),l.boneTexture?.dispose();s.length=0}}}const Y0=9.6,Z0=1.04,mc=1.08,uc=1,hc=2,et=new C,Re=new C,rn=new C,cn=new C,xc=new C(0,1,0),ln=new ne,rs=e=>{const t=e<0?0:e>1?1:e;return t*t*(3-2*t)};function fc(e,t,s,{pools:o,push:d,strokes:m,height:c,calm:n}){const l=ui.get(e.owner),a=l&&Math.abs(t-e.t-l.t)<.06,u=e.y??c(e.x,e.z)+1.02;Re.set(e.dx,e.dy??0,e.dz),et.set(e.x,u,e.z).addScaledVector(Re,.21);let p=Z0;if(a){rn.set(l.tip[0]-l.nock[0],l.tip[1]-l.nock[1],l.tip[2]-l.nock[2]),p=rn.length()||Z0;const r=cn.set(l.tip[0],l.tip[1],l.tip[2]).sub(et).addScaledVector(Re,Y0*e.t),y=r.dot(Re),f=1-rs(e.t/.1),g=1-rs(e.t/.45);et.addScaledVector(r.addScaledVector(Re,-y),f),et.addScaledVector(Re,y*g),Re.lerpVectors(rn.divideScalar(p),Re,1-f).normalize()}ln.setFromUnitVectors(xc,rn.copy(Re).negate());const x=rs(e.t/.08)*n,v=Math.min(2.6,.3+Y0*e.t),i=s?uc:hc;d(o.arrows,et,ln,cn.set(1.9,p/mc,1.9),1,s?0:.16*x,e.owner,0);const h={x:et.x-Re.x*v,y:et.y-Re.y*v,z:et.z-Re.z*v,yaw:Math.atan2(Re.x,Re.z),pitch:-Math.asin(Math.max(-1,Math.min(1,Re.y))),shape:qe.lance,outer:v,palette:s?De.friendly:De.hostile,seed:e.owner%7};m.push({...h,inner:.15,dry:.16,power:.85*x}),m.push({...h,inner:.05,dry:.02,power:1.5*x,tail:.35,seed:h.seed+3}),m.push({...h,y:c(h.x,h.z)+.05,pitch:0,inner:.2,dry:.3,power:.3*x,seed:h.seed+5}),d(o.flames,et,ln,cn.set(.2,.9,1),.75*x,.6,e.owner,i+Ue),d(o.flames,et,ln.identity(),cn.set(.34,1,1),.26*x,0,e.owner,i+lo)}const js=Math.PI*2,vc=1,Ja=new C,gc=new C,Qa=new C,yc=new C(0,1,0),Cs=new ne,Eo=e=>e<0?0:e>1?1:e,$n=(e,t,s)=>{const o=Eo((s-e)/(t-e));return o*o*(3-2*o)},Vt=(e,t)=>{const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)};function Ln(e,{strokes:t,height:s,calm:o},d,m,c,n){const l=e.r*(.3+.7*(1-(1-Eo(e.age/d))**2));t.push({x:e.x,y:s(e.x,e.z)+m,z:e.z,shape:qe.ring,inner:l*(1-c),outer:l,sweep:js,dry:.05+.95*$n(d*.7,e.life,e.age),power:o,palette:n,seed:(e.seed??0)%7})}function wc(e,t){const{pools:s,push:o,height:d,calm:m,team:c}=t,n=Eo(e.age/e.life),l=e.seed??0,a=e.team===c?De.frost:De.hostile;Ln(e,t,.1,.12,.24,a),Ln(e,t,.1,.85,.16,a),re(e.x,d(e.x,e.z)+.8,e.z,.25,.65,1,12*m*(1-n),4,at(e));for(let u=0;u<12;u++){const p=(u+.6*Vt(l,u))*js/12,x=e.r*(.2+.8*Math.sqrt(n))*(.75+.25*Vt(l,u+20)),v=e.x+Math.sin(p)*x,i=e.z+Math.cos(p)*x,h=(.34+.3*Vt(l,u+40))*(1-n);Cs.setFromUnitVectors(yc,gc.set(Math.sin(p),.55-.9*n,Math.cos(p)).normalize()),o(s.flames,Ja.set(v,Math.max(d(v,i)+.06,d(e.x,e.z)+.7+.5*n-1.1*n*n),i),Cs,Qa.set(.14*(1-n),h,1),(1-n*n)*m,1,l+u,vc+Ue)}}function zc(e,t){const{pools:s,push:o,height:d,calm:m,team:c}=t,n=Eo(e.age/e.life),l=e.seed??0,a=e.team===void 0||e.team===c?De.friendly:De.hostile;Ln(e,t,.18,.1,.12,a),Ln(e,t,.24,.7,.07,a),re(e.x,d(e.x,e.z)+1,e.z,.7,.8,1,24*m*(1-$n(0,.7,n)),e.r+2,at(e));const u=e.r*(1-(1-Eo(e.age/.24))**2);for(let p=0;p<14;p++){const x=(p+Vt(l,p))*js/14,v=u*(.8+.2*Vt(l,p+20)),i=e.x+Math.sin(x)*v,h=e.z+Math.cos(x)*v,r=(.45+.4*Vt(l,p+40))*(.6+n);o(s.puffs,Ja.set(i,d(i,h)+.16+.35*n,h),Cs.identity(),Qa.set(r*1.3,r*.7,r),.45*$n(0,.1,n)*(1-$n(.4,1,n)),.2*(1-n),Vt(l,p+60),0,.56,.52,.5)}}const ei=.38,K0=.3,J0=2,bc=new C(0,1,0),cs=new C,Mc=new C,Sc=new C,Q0=new C,ls=new ne,Ps=(e,t,s)=>{const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)};function Ac(e){const t=ei-e;return t<=0||t>=K0||e<=0?0:Ps(0,.05,t)*(1-Ps(.1,K0,t))}function kc(e,t,{pools:s,push:o,team:d,calm:m}){let c=0;for(const n of e){if(!n?.warning||!n.hp||n.isHero||n.team===d||n.unseen)continue;const l=Hi(n),a=Ac(l),u=a&&t(n.id);if(!u?.root?.visible||!u.rig?.glint)continue;const p=ei-l;u.rig.glint(cs).lerp(u.rig.base(Mc),.6*(1-Ps(0,.14,p))),c++;const x=.35+2.4*p,v=Math.cos(x),i=Math.sin(x),h=(n.boss?1.5:1)*(.5+.5*a);for(const[r,y,f,g]of[[v,i,1.5,.17],[-i,v,.95,.13]])ls.setFromUnitVectors(bc,Sc.set(r,y,0)),o(s.flames,cs,ls,Q0.set(g*h,f*h,1),a*m,1,n.id,J0+Ue);o(s.flames,cs,ls.identity(),Q0.set(.42*h,1,1),.4*a*m,.2,n.id,J0+lo)}return c}const{sin:Fn,cos:Tn,min:ti,max:oi}=Math,$c=e=>1-(1-oi(0,ti(1,e)))**2.4;function Fc(e,t){const s=e.combo??0,o=Cn[s],{reach:d,arc:m}=e.rookCut??Po[s],c=e.aim??e.yaw,n=e.span||Po[s].time,l=(n-e.cast)*o.time/n-o.hit;if(l<-.037||l>.09)return;const a=(u,p,x,v,i)=>{const h=Fn(c+u),r=Tn(c+u);t(e.x+h*d*p,e.z+r*d*p,.55,i,h*x+r*v,r*x-h*v)};if(s<2){const u=s?-1:1;for(const p of[l-1/240,l]){const x=oi(0,p<0?.5+p/.074:.5+.5*$c(p/.06));for(const v of[.5,.76,1])a(u*m*(2*x-1),v,.35,.94*u,.8)}}else if(l>=0){const u=s===2?m*ti(1,l/.09):0;for(const p of u?[-1,1]:[0])for(const x of[.45,.75,1.02])a(p*u,x,p?.86:1,.5*p,.95)}}function Tc(e,t,{press:s}){for(const o of e)o?.cast>0&&!(o.dash>0)&&!o.unseen&&Cn[o.combo??0]&&Fc(o,s);for(const o of t)if(o.type==="gale"){if(o.stopped!=null)continue;const d=o.age/(o.scale??1),m=o.r*ws(Me,d)/Me.r;if(m<=0||d>Me.coil+Me.grow+.04)continue;for(let c=0;c<18;c++){const n=Fn(c*Math.PI/9+d*9),l=Tn(c*Math.PI/9+d*9);s(o.x+n*m,o.z+l*m,.7,.9,n*.8-l*.6,l*.8+n*.6)}}else if(o.type==="storm"){const d=bs(o.age);if(d<=0||d>=qo.storm.turns||o.stopped!=null)continue;const m=Fn(o.turn-2*Math.PI*d),c=Tn(o.turn-2*Math.PI*d);for(const n of[.45,.72,.98])s(o.x+m*o.r*n,o.z+c*o.r*n,.6,.8,m*.35-c*.9,c*.35+m*.9)}else if(o.type==="crescent"&&o.age<o.range/qo.crescent.speed){const d=Ms(o.age,o.range);for(const m of[-.75,0,.75])s(o.x+o.dx*d+o.dz*m,o.z+o.dz*d-o.dx*m,.6,.9,o.dx*.8+o.dz*m*.7,o.dz*.8-o.dx*m*.7)}else if(o.type==="fall"&&o.age<.06)s(o.x,o.z,o.r*1.2,1);else if(o.type==="slam"&&o.age<.06)s(o.x,o.z,o.r*1.3,1);else if(o.type==="slash"&&o.age<.12){const d=Math.atan2(o.dx,o.dz)+(2*o.age/.12-1)*Math.PI/3,m=Fn(d),c=Tn(d);for(const n of[.5,.85])s(o.x+m*o.r*n,o.z+c*o.r*n,.6,.85,m*.35+c*.94,c*.35-m*.94)}}const ea=Math.PI*2,ds=new C,ta=new C,ps=new C,Rc=new C(0,1,0),dn=new ne,Ic=new ne,Cc=new ro,{sin:Ot,cos:pn}=Math,oa=e=>e<0?0:e>1?1:e,wt=(e,t)=>{const s=Ot(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)};function Pc(e,t,{pools:s,push:o,height:d}){const m=oa(e.chill/.4),c=d(e.x,e.z),n=e.frozen>0?oa(e.frozen/.12):0,l=n?11:5;for(let a=0;a<l;a++){const u=(a+.5*wt(e.id,a))*ea/l+e.id,p=n?.3:.36,x=n?.1+.16*wt(e.id,a+10):.4,v=n?(.8+.9*wt(e.id,a+20))*(.6+.4*n):.26+.2*wt(e.id,a+20);ta.set(pn(u)*Ot(x),pn(x),Ot(u)*Ot(x)),dn.setFromUnitVectors(Rc,ta).multiply(Ic.setFromEuler(Cc.set(0,a*2,0)));const i=n?1.25+.6*wt(e.id,a+30):.5;o(s.icicles,ds.set(e.x+pn(u)*p,c-.04,e.z+Ot(u)*p),dn,ps.set(i,v*m,i),(n?.72:.9)*m,.1,.4,0)}for(let a=0;a<4;a++){const u=(t*.5+wt(e.id,a+40))%1,p=wt(e.id,a+50)*ea+t*.8;o(s.flames,ds.set(e.x+pn(p)*.42,c+1.6-1.3*u,e.z+Ot(p)*.42),dn.identity(),ps.set(.09,.14,1),m*Ot(Math.PI*u)*.7,.8,a,1)}o(s.puffs,ds.set(e.x,c+.2,e.z),dn.identity(),ps.set(1.3,.6,1),m*.22,.12,wt(e.id,60),0,.55,.8,1)}function qc(e,t,s){for(const o of e)!o?.hp||o.unseen||o.chill>0&&Pc(o,t,s)}const Uc=Math.PI*2,na=1,sa=new C,Oc=new C,aa=new C,_c=new C(0,1,0),ms=new ne;function Ec(e,t,{pools:s,push:o,calm:d}){const{charge:m,flash:c,kind:n,position:l,special:a}=e;if(n!=="shard"||!m&&!c)return;const u=a?1.3:1,p=.55*m+c,{x,y:v,z:i}=l;o(s.flames,sa.set(x,v,i),ms.identity(),aa.set((.22+.5*p)*u,1,1),Math.min(.9,.25+.6*p)*d,.1+.25*m,0,na+lo),re(x,v,i,.25,.65,1,(4*m+11*c)*u*d,4.5);const h=7,r=m?.1+.55*(1-m):.1+.5*(1-c);for(let y=0;y<h;y++){const f=y*Uc/h+t*2.2,g=Math.sin(y*2.4+t*1.7)*.7,w=Math.cos(f),M=Math.sin(f);ms.setFromUnitVectors(_c,Oc.set(w,g,M).normalize()),o(s.flames,sa.set(x+w*r,v+g*r,i+M*r),ms,aa.set(.075,.2+.24*p,1),(m||c)*d*.9,1,y,na+Ue)}}const Pt=Math.PI*2,qs=e=>e<0?0:e>1?1:e,go=(e,t,s)=>{const o=qs((s-e)/(t-e));return o*o*(3-2*o)},Lc=[{r:1,wide:.3,y:.34,pitch:.03,roll:-.03,lag:0,tail:.94,dry:0},{r:.97,wide:.09,y:.62,pitch:-.05,roll:.04,lag:.5,tail:.9,dry:.1},{r:.74,wide:.24,y:.92,pitch:.08,roll:.07,lag:.22,tail:.86,dry:.08},{r:.66,wide:.07,y:1.16,pitch:-.07,roll:.05,lag:.68,tail:.8,dry:.16},{r:.47,wide:.19,y:1.34,pitch:-.1,roll:-.11,lag:.4,tail:.78,dry:.12}],Vc=48,ia=22,mn=new C,ra=new C,ca=new C,Nc=new C(0,1,0),la=new ne,We=(e,t)=>{const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)};function Dc(e,t,s,o,d,m=1){const c=Pa(e)+Me.coil,n=ws(Me,c)/Me.r;if(n<=0)return;m*=Ca(e);const l=c-Me.coil-Me.grow,a=Ho(e.stickId),u=d(e.x,e.z),p=e.seed??0,x=go(-.05,.44,l),v=go(0,.05,c-Me.coil)*m,i=(e.turn??0)-Pt*Wi(c/Me.time)-1.1*qs(l/.44);for(const[y,f]of Lc.entries()){const g=e.r*n*f.r;t.push({palette:a,x:e.x,y:u+f.y,z:e.z,yaw:i+f.lag*Pt,pitch:f.pitch,roll:f.roll,inner:g*(1-f.wide),outer:g,from:f.tail*Pt,sweep:-f.tail*Pt,tail:.35*x,head:1,dry:f.dry+(1-f.dry)*x,power:v*(y%2?.8:1),lift:.08,seed:p+y*1.7})}t.push({palette:a,x:e.x,y:u+.07,z:e.z,shape:qe.ring,inner:e.r*n*.86,outer:e.r*n,sweep:Pt,dry:.05+.95*go(-.02,.34,l),power:v*.9,seed:p+8}),re(e.x,u+1.5,e.z,1,.13,.06,40*v*(1-x)**1.5,e.r+4);const h=c-Me.coil;for(let y=0;y<Vc;y++){const f=Me.grow*We(p,y+200),g=.2+.26*We(p,y+220),w=(h-f)/g;if(w<=0||w>=1)continue;const M=We(p,y+240)*Pt,z=e.r*ws(Me,Me.coil+f)/Me.r,S=5+4.5*We(p,y+260),k=S*g*(w-.4*w*w),A=.7+2.6*We(p,y+280),F=w*g,V=Math.cos(M),I=Math.sin(M),b=e.x+V*(z+.45*k)+I*k*.8,$=e.z+I*(z+.45*k)-V*k*.8;ra.set(I*.8+V*.45,(A-13*F)/S,-V*.8+I*.45).normalize(),mn.set(b,Math.max(d(b,$)+.05,u+.3+.8*We(p,y+300)+A*F-6.5*F*F),$);const R=(.13+.1*We(p,y+320))*(1-.5*w);o(s.flames,mn,la.setFromUnitVectors(Nc,ra),ca.set(R,(.34+.4*We(p,y+340))*(1-.5*w),R),1-w*w,1-.5*w,p+y,2)}const r=qs(h/.85);if(!(r>=1))for(let y=0;y<ia;y++){const f=(y+We(p,y+360))*Pt/ia,g=e.r*n*(.86+.16*We(p,y+370))+.7*r,w=e.x+Math.cos(f)*g,M=e.z+Math.sin(f)*g,z=d(w,M);if(z<u-1.2)continue;const S=(.9+.8*We(p,y+400))*(.5+1.1*r);mn.set(w,z+.2+.5*r,M),o(s.puffs,mn,la.identity(),ca.set(S*1.3,S*.8,S),go(0,.1,r)*(1-go(.25,1,r))*.6,.5*(1-r)**3,We(p,y+420),0,.5,.4,.37)}}const Zt=Math.PI*2,us=.24,da=14,pa=new C,Hc=new C,Wc=new ne,ni=e=>e<0?0:e>1?1:e,yo=(e,t,s)=>{const o=ni((s-e)/(t-e));return o*o*(3-2*o)},hs=(e,t)=>{const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)},Gc=[{r:1,wide:.24,y:.98,pitch:.05,roll:-.06,lag:0,tail:.6,power:1},{r:.77,wide:.42,y:1.08,pitch:-.03,roll:.05,lag:.01,tail:.34,power:.55}];function jc(e,t){const s=qo.storm,o=s.wind+s.turn*s.turns;return e.stopped==null&&e.age<o&&e.age>.06&&t&&t.art!==Vi.storm&&(e.stopped=e.age),e.age-(e.stopped??o)}function Bc(e,t,{strokes:s,pools:o,push:d,height:m,calm:c}){const n=qo.storm,l=jc(e,t),a=e.stopped??e.age,u=bs(a);if(u<=0||l>=us)return;const p=yo(0,us,l),x=yo(0,.35,u),v=yo(1.9,2.3,u),i=Ho(e.stickId),h=m(e.x,e.z),r=e.seed??0,y=e.turn-Zt*u-.7*ni(l/us),f=c*x*(.82+.18*v);for(const[S,k]of Gc.entries()){const A=k.tail*Zt*Math.min(1,u/k.tail)*(1-.45*p),F=e.r*k.r*(.9+.1*x);s.push({palette:i,x:e.x,y:h+k.y,z:e.z,yaw:y+k.lag*Zt,pitch:k.pitch,roll:k.roll,inner:F*(1-k.wide*(1+.35*v)),outer:F,from:A,sweep:-A,tail:.4*p,head:1,dry:.04+.96*p,power:f*k.power,lift:.1,seed:r+3*S})}if(s.push({palette:i,x:e.x,y:h+.07,z:e.z,yaw:y,inner:e.r*.955,outer:e.r,from:.3*Zt,sweep:-.3*Zt,dry:.3+.7*p,power:.45*f,seed:r+9}),re(e.x,h+1.1,e.z,1,.14,.07,13*f*(1-p),e.r+2.5),c<1)return;const g=t?.vx??0,w=t?.vz??0,M=.55,z=n.wind;for(let S=0;S<da;S++){const k=z+S/da*n.turn*n.turns,A=(e.age-k)/M;if(A<=0||A>=1||k>a)continue;const F=e.age-k,V=e.turn-Zt*bs(k)+.6,I=.9+1.1*hs(r,S)+.5*A,b=e.x-g*F+Math.sin(V)*I,$=e.z-w*F+Math.cos(V)*I,R=(.5+.4*hs(r,S+30))*(.6+.9*A);pa.set(b,m(b,$)+.12+.22*A,$),d(o.puffs,pa,Wc.identity(),Hc.set(R*1.4,R*.7,R),.42*yo(0,.15,A)*(1-yo(.3,1,A)),.15*(1-A),hs(r,S+60),0,.5,.42,.37)}}const ma=Math.PI*2,Xc=Math.PI/2,Yc=2,Lt=new C,si=new C,Zc=new C,Kc=new C(0,1,0),Us=new ne,Vn=e=>e<0?0:e>1?1:e,ft=(e,t,s)=>{const o=Vn((s-e)/(t-e));return o*o*(3-2*o)},Nt=(e,t)=>{const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)};function ai(e,t,s,o,d,m,c){if(d<0||d>=m)return;const n=d/m;e.push({x:t.x,y:s,z:t.z,yaw:o,roll:Xc,tail:.75*ft(.25,1,n),head:.35+.65*(1-(1-Vn(n/.3))**2),dry:.03+.97*ft(.25,1,n),...c})}function Jc(e,{strokes:t,pools:s,push:o,height:d,calm:m}){const c=qo.crescent,n=Math.atan2(e.dx,e.dz),l=Ho(e.stickId),a=e.seed??0;ai(t,e,d(e.x,e.z)+1,n,e.age,.26,{palette:l,inner:1.15,outer:1.95,from:-.75,sweep:2.5,power:.85*m,lift:.08,seed:a});const u=Ms(e.age,e.range),p=ft(0,.3,e.age-e.range/c.speed),x=m*ft(0,.05,e.age)*(1-.6*p);if(p>=1)return;const v=1.3,i=Math.asin(e.half/v)*(.7+.3*ft(0,.12,e.age));for(const[f,g]of[0,.42].entries()){const w=u-v-g,M=e.x+e.dx*w,z=e.z+e.dz*w,S=d(e.x+e.dx*u,e.z+e.dz*u)+.82-.14*f;for(const k of[-1,1])t.push({palette:l,x:M,y:S,z,yaw:n,pitch:-.1,roll:.3,inner:v*(f?.86:.66),outer:v,from:k*i,sweep:-k*i,dry:(f?.3:.03)+(f?.7:.97)*p,power:x*(f?.4:1),lift:.12,seed:a+2*f+k})}const h=e.x+e.dx*u,r=e.z+e.dz*u,y=d(h,r);if(re(h,y+.8,r,1,.14,.07,14*x*(1-p),3.6),!(m<1)){Us.setFromUnitVectors(Kc,Zc.set(e.dx,.12,e.dz).normalize());for(let f=0;f<12;f++){const g=(f+Nt(a,f))/12*e.range/c.speed,w=(e.age-g)/.26;if(w<=0||w>=1)continue;const M=Ms(g,e.range)-.3+.9*w,z=(Nt(a,f+20)-.5)*2*e.half;Lt.set(e.x+e.dx*M+e.dz*z,0,e.z+e.dz*M-e.dx*z),Lt.y=d(Lt.x,Lt.z)+.3+.7*Nt(a,f+40)-.25*w*w,o(s.flames,Lt,Us,si.set(.09*(1-w),.5*(1-.5*w),1),1-w,1,a+f,Yc+Ue)}}}function Qc(e,{strokes:t,pools:s,push:o,height:d,calm:m}){const c=Math.atan2(e.dx,e.dz),n=Ho(e.stickId),l=e.seed??0,a=d(e.x,e.z);if(ai(t,e,a+.75,c,e.age,.34,{palette:n,inner:1.2,outer:2.3,from:2.2,sweep:-2.35,power:m,lift:.06,seed:l}),e.age<.42){const p=e.age/.42,x=e.r*(.35+.65*(1-(1-Vn(e.age/.14))**2));t.push({palette:n,x:e.x,y:a+.07,z:e.z,shape:qe.ring,inner:x*.84,outer:x,sweep:ma,dry:.06+.94*ft(.15,1,p),power:.9*m,seed:l+4})}re(e.x+e.dx*.8,a+.7,e.z+e.dz*.8,1,.16,.08,34*m*(1-ft(0,.28,e.age)),e.r+3);const u=e.age/.75;if(!(u>=1))for(let p=0;p<16;p++){const x=(p+Nt(l,p))*ma/16,v=e.r*(.4+.6*Math.sqrt(Vn(e.age/.3)))*(.85+.25*Nt(l,p+20)),i=e.x+Math.sin(x)*v,h=e.z+Math.cos(x)*v,r=(.6+.6*Nt(l,p+40))*(.6+u);Lt.set(i,d(i,h)+.15+.4*u,h),o(s.puffs,Lt,Us.identity(),si.set(r*1.35,r*.75,r),.55*ft(0,.08,u)*(1-ft(.25,1,u)),.25*(1-u)**3,Nt(l,p+60),0,.5,.42,.37)}}const xs=2,ua=new C(0,1,0),un=new C,hn=new C,qt=new C,xn=new C,fs=new C,wo=new ne,ha=(e,t,s)=>{const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)};function el(e,t,{pools:s,push:o,calm:d}){const m=e.rookGale??Ii;if(!Ci(e,m)||e.dash>0||!t?.tip)return!1;const c=m.time-e.gale,n=c/m.coil,l=ha(0,.05,c)*(.45+.55*n);t.base(un),t.tip(hn),xn.subVectors(hn,un);const a=xn.length();wo.setFromUnitVectors(ua,xn.normalize()),o(s.flames,qt.lerpVectors(un,hn,.5),wo,fs.set(.12+.1*n,a*1.25,1),.85*l*d,1,e.id,xs+Ue),qt.lerpVectors(un,hn,.25+.75*ha(0,.7,n));const u=.35+2.4*c,p=Math.cos(u),x=Math.sin(u),v=.5+.5*l;for(const[i,h,r,y]of[[p,x,1.5,.17],[-x,p,.95,.13]])wo.setFromUnitVectors(ua,xn.set(i,h,0)),o(s.flames,qt,wo,fs.set(y*v,r*v,1),l*d,1,e.id,xs+Ue);return o(s.flames,qt,wo.identity(),fs.set(.42*v,1,1),.4*l*d,.2,e.id,xs+lo),re(qt.x,qt.y,qt.z,1,.16,.08,9*l*d,4),!0}const Os=2,xa=[[0,-.1,-.7],[0,-.1,.75]],ii=new C(0,1,0),fn=new C,zo=new C,eo=new C,Rn=new C,_s=new C,Io=new ne;function tl(e,t,s,{pools:o,push:d,calm:m}){if(!e.ready||!t?.tip)return!1;t.bow?(t.bow.localToWorld(fn.fromArray(xa[0])),t.bow.localToWorld(zo.fromArray(xa[1]))):(t.base(fn),t.tip(zo)),Rn.subVectors(zo,fn);const c=Rn.length();Io.setFromUnitVectors(ii,Rn.normalize());const n=m<1?.9:.9+.2*Math.sin(s*9);return d(o.flames,eo.lerpVectors(fn,zo,.5),Io,_s.set(.5,c*1.25,1),n,.9,e.id,Os+Ue),d(o.flames,zo,Io.identity(),_s.set(.24,1,1),.5*n,.2,e.id,Os+lo),!0}function ol(e,{pools:t,push:s,height:o,calm:d}){const m=1-e.age/e.life,c=e.y??o(e.x,e.z)+1.05;eo.set(e.x-(e.dx||0)*.24,c,e.z-(e.dz||0)*.24);for(let n=0;n<4;n++){const l=.4+n*Math.PI/4+(e.seed??0);Io.setFromUnitVectors(ii,Rn.set(Math.cos(l),Math.sin(l),0)),s(t.flames,eo,Io,_s.set(.16*m,(n%2?1.3:2.1)*(.6+.4*m),1),m*d,1,n,Os+Ue)}return re(eo.x,eo.y,eo.z,1,.62,.24,16*m*d,5),!0}const vn=Math.PI*2,nl=2.39996323,sl=1,bo=new C,vs=new C,gn=new C,fa=new C(0,1,0),Kt=new ne,al=new ne,va=new ro,{sin:pt,cos:Ut}=Math,to=e=>e<0?0:e>1?1:e,ga=(e,t,s)=>e+(t-e)*s,zt=(e,t,s)=>{const o=to((s-e)/(t-e));return o*o*(3-2*o)},be=(e,t)=>{const s=pt(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)},il=[{at:.16,count:8,low:.5,high:.85,wide:.78,lean:.16},{at:.32,count:12,low:.7,high:1.2,wide:.92,lean:.24},{at:.49,count:16,low:.85,high:1.5,wide:1.06,lean:.32},{at:.66,count:19,low:.95,high:1.8,wide:1.18,lean:.4},{at:.83,count:21,low:.9,high:1.75,wide:1.16,lean:.48},{at:.98,count:24,low:.7,high:1.35,wide:1.05,lean:.58}],gs=.24;function rl(e,{pools:t,push:s,strokes:o,height:d,calm:m,press:c}){const n=e.age,l=e.r||Pi.r,a=e.y??d(e.x,e.z),u=e.seed??0,p=l*(1-(1-to(n/gs))**2),x=zt(.12,.6,n);c?.(e.x,e.z,p*1.1,.95);for(const[h,[r,y,f,g]]of[[1,.2,.08,0],[.86,.12,.5,.1],[.62,.1,.95,.2]].entries())o.push({x:e.x,y:a+f,z:e.z,yaw:h*2+n*.8,shape:qe.ring,inner:p*r*(1-y),outer:p*r,sweep:vn,dry:g+(1-g)*x,power:zt(0,.03,n)*m,palette:De.frost,lift:.1*h,seed:u+h*2.3});re(e.x,a+1.3,e.z,.22,.62,1,46*m*zt(0,.05,n)*(1-zt(.1,.95,n)*.94),l+4);let v=0;for(const[h,r]of il.entries())for(let y=0;y<r.count;y++){const f=v++,g=y*vn/r.count+h*.37+(be(u,f)-.5)*.3,w=l*r.at*(1+(be(u,f+100)-.5)*.16),M=e.x+Ut(g)*w,z=e.z+pt(g)*w,S=d(M,z),k=n-r.at*gs-be(u,f+200)*.035;if(k<=0||S<a-1.15)continue;const A=ga(r.low,r.high,be(u,f+300)**1.4),F=r.wide*(.72+.5*be(u,f+400)),V=1-(1-to(k/.1))**3,I=k<.1?V*1.12:ga(1.12,1,to((k-.1)/.1)),b=.52+.16*be(u,f+500),$=to((k-b)/.16);if($<1){const P=r.lean+(be(u,f+600)-.5)*.2;vs.set(Ut(g)*pt(P),Ut(P),pt(g)*pt(P)),Kt.setFromUnitVectors(fa,vs).multiply(al.setFromEuler(va.set(0,be(u,f+700)*vn,0))),s(t.icicles,bo.set(M,S-.05,z),Kt,gn.set(F*(.5+.5*V)*(1-.3*$),A*I*(1-.78*$),F*(.5+.5*V)*(1-.3*$)),1-$*$,(1-zt(0,.2,k))*.9+zt(0,.6,$)*.5,r.at,0)}const R=k-b;if(!(R<=0||R>.5))for(let P=0;P<2;P++){const O=f*2+P,E=1+2.4*be(u,O+840),U=1.4+2.6*be(u,O+1200),N=R/.5,L=M+Ut(g+P)*E*R,T=z+pt(g+P)*E*R,W=(.4+.6*be(u,O+1500))*(1-N);bo.set(L,Math.max(S+.05,S+A*(.35+.4*P)+U*R-8*R*R),T),s(t.shards,bo,Kt.setFromEuler(va.set(R*13,g+R*9,R*11)),gn.set(W*.6,W*1.4,W*.6),1-N*N,.8,0,0,.16,.6,1)}}for(let h=0;h<40;h++){const r=(n-gs*be(u,h+1020))/(.35+.4*be(u,h+1030));if(r<=0||r>=1)continue;const y=h*nl,f=l*(.25+.8*Math.sqrt((h+.5)/40))+.5*r,g=e.x+Ut(y)*f,w=e.z+pt(y)*f;Kt.setFromUnitVectors(fa,vs.set(Ut(y)*.45,1,pt(y)*.45).normalize());const M=(.5+.8*be(u,h+1100))*(1-.6*r);s(t.flames,bo.set(g,d(g,w)+.3+1.5*r+M*.4,w),Kt,gn.set(.16*(1-r),M,1),(1-r)*m,.8,h,sl+Ue)}const i=to(n/.95);if(i<1)for(let h=0;h<26;h++){const r=(h+be(u,h+920))*vn/26,y=p*(.45+.6*be(u,h+930))+.5*i,f=e.x+Ut(r)*y,g=e.z+pt(r)*y,w=(.9+.8*be(u,h+960))*(.5+i);s(t.puffs,bo.set(f,d(f,g)+.2+.45*i,g),Kt.identity(),gn.set(w*1.5,w*.75,w),zt(0,.1,i)*(1-zt(.3,1,i))*.5,.22*(1-i),be(u,h+980),0,.55,.8,1)}}const cl={dirt:{tint:[2.1,.98,.54],dust:.42,print:.7,life:7,rim:[.05,.055,.06]},snow:{tint:[1.6,1.7,1.62],dust:.6,print:1,life:18,rim:[.26,.42,.66]},ash:{tint:[1,1.5,1.2],dust:.6,print:.9,life:13,rim:[.16,.07,.05]}},Mo=Object.freeze({max:150,puff:.62,near:17,run:2.2}),yn=new C,ya=new C,wa=new ne,Bs=e=>e<0?0:e>1?1:e,wn=(e,t,s)=>{const o=Bs((s-e)/(t-e));return o*o*(3-2*o)},So=(e,t)=>{const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)};function ll(e,t,s,o){const d=e?.groundMap,m=e?.uni.splat.value?.image?.data;if(!d||!m)return 0;const c=(u,p)=>Math.max(0,Math.min(d.n-1,Math.floor(((u-p)/d.size+.5)*d.n))),n=4*(c(s,d.cx)+d.n*c(o,d.cz)),l=m[n]/255,a=m[n+2]/255;return t?1-.75*a:Bs(1-l*1.3-a*1.1)}function dl(e){const t=[],s=new Map;let o=null,d=0;function m(n,l,a,u,p,x,v,i,h=0){const{frost:r,soot:y}=_a().u,f=r?"snow":y?"ash":"dirt",g=ll(e(),r>0||y>0,n,a),w={x:n,y:l,z:a,yaw:u,side:p,power:x,scale:v,skid:h,kind:f,loose:g,born:i,seed:d%97};t.length<Mo.max?t.push(w):t[d%Mo.max]=w,d++}function c(n,l,a){const u=n.p;for(const p of n.fighters??[]){if(!(p.hp>0)||p.unseen||p.dash>0||p.down?.ph==="down"){s.delete(p.id);continue}if(Math.hypot(p.x-u.x,p.z-u.z)>Mo.near)continue;const x=l(p.id),v=x?.root.visible&&x.rig?.mixer?.getState()?.motion;if(!v)continue;const i=s.get(p.id);if(s.set(p.id,{phase:v.phase,moving:v.moving,speed:v.moving?v.speed:0}),!i)continue;const h=p.gx??p.vx??0,r=p.gz??p.vz??0,y=x.root.scale.y*(p.id&&!p.isHero?1.08:1);if(i.moving&&!v.moving&&i.speed>3.4){const z=x.root.rotation.y+(v.direction??0),S=x.rig.feet[0].matrixWorld.elements;m(S[12],x.root.position.y,S[14],z,1,1,y,a,1);continue}if(!v.moving||v.speed<Mo.run)continue;const f=z=>i.phase<z&&v.phase>=z&&v.phase-i.phase<.4,g=v.plant>=0?1-v.plant:f(.375)?0:f(.875)?1:-1;if(g<0)continue;const w=x.rig.feet[g].matrixWorld.elements,M=Math.abs(v.direction??0)>1.75?Math.PI:0;m(w[12],x.root.position.y,w[14],Math.atan2(h,r)+M,g?-1:1,Bs(v.speed/5.2),y,a)}}return{steps:t,update(n,l,a,u,{pools:p,push:x,calm:v}){const i=o===null?0:a-o;i<0||i>1?(t.length=d=0,s.clear()):i>0&&c(n,l,a),o=a;for(const h of t){const r=a-h.born,y=cl[h.kind];if(r<0||r>y.life)continue;const f=y.print*wn(.25,.7,h.loose)*h.power;f>.02&&u.push(ve.print,{x:h.x,y:h.y+.012,z:h.z,yaw:h.yaw+h.side*.13,r:.19*h.scale,half:1+1.7*h.skid,grow:1,seed:h.seed,power:f*(1-wn(.55,1,r/y.life)),flag:h.yaw+h.side*.13,tint:y.rim});const g=r/(Mo.puff*(1+.5*h.skid));if(g>=1||v<1)continue;const w=Math.sin(h.yaw),M=Math.cos(h.yaw),z=y.dust*(.24+.76*h.loose)*h.power,S=Math.sqrt(g);for(let k=0,A=4+4*h.skid;k<A;k++){const F=So(h.seed,k),V=So(h.seed,k+11),I=(F-.5)*(.5+.4*h.skid)*(.4+S),b=(h.skid?.75:-.3)*(.25+V)*S,$=(.32+.3*V)*(.55+1.7*S)*(1+.3*h.skid);yn.set(h.x+w*b+M*I,h.y+.05+(.08+.3*F)*S,h.z+M*b-w*I),x(p.puffs,yn,wa,ya.set($*1.5,$*.85,$),z*wn(0,.09,g)*(1-wn(.2,1,g)),.03,So(h.seed,k+23),0,...y.tint)}if(!(h.kind!=="ash"||h.loose<.4))for(let k=0;k<2;k++){const A=So(h.seed,k+31),F=So(h.seed,k+37);yn.set(h.x+(A-.5)*.5*S-w*.3*S*F,h.y+.05+(.35+.4*F)*S,h.z+(F-.5)*.5*S-M*.3*S*A),x(p.flames,yn,wa,ya.set(.035,.05+.05*A,.035),.7*(1-g),.7*(1-g),A,0)}}}}}const pl=20,ml=[.5,.95,1.15],za=.3,ba=.12;function ul(e,t,s,o){if(!e)return 0;let d=0;for(const m of e.points){const c=1-(m.age+Math.max(0,t-e.at))/pl;if(c<=0)continue;const n=Math.sin(m.yaw),l=Math.cos(m.yaw);for(const a of[-1,1]){const u=m.x+a*(n*za+l*ba),p=m.z+a*(l*za-n*ba),x=m.yaw+a*.13;s.push(ve.print,{x:u,y:o(u,p)+.016,z:p,yaw:x,r:.2,half:1,grow:1,seed:d%97,power:.25+.6*c,flag:x,tint:ml}),d++}}return d}const hl=[.58,.43,.32],xl=new URLSearchParams(globalThis.location?.search??""),Ma=xl.get("vfx3d")!=="0",fl=240,vl=140,gl=460,yl=560,wl=320,zl=48,bl=new Set(["frost","shatter","freeze"]),Sa=new C,Ml=new ne,Sl=new C,Al=(e,t)=>{const s=Math.sin(e*127.1+t*311.7+1.3)*43758.5453;return s-Math.floor(s)},ys=new WeakMap;function kl(e){return e?(ys.has(e)||ys.set(e,e.root.getObjectByProperty("isSkinnedMesh",!0)??null),ys.get(e)):null}class $l{constructor(){this.initialized=!1,this.scene=new Fi,this.sharedUniforms=Jr(),this.pools=null,this.riftSystem=null,this.lastStats={icicles:0,arrows:0,strokes:0,marks:0,shards:0,flames:0,puffs:0,splashes:0,riftTears:0,riftArcSegments:0,riftDraws:0,riftVisible:0,riftArcHz:15,draws:0}}ensureInit(){if(this.initialized||!Ma)return;this.initialized=!0;const t=this.sharedUniforms;this.pools={icicles:Yt(Qr(),C1(t),fl),arrows:Yt(e1(),q1(t),vl),shards:Yt(t1(),P1(t),gl,{coloured:!0}),flames:Yt(Nr(),Wr(t),yl,{order:4}),puffs:Yt(Dr(),Gr(t),wl,{coloured:!0,order:2}),splashes:Yt(g1(),y1(t),zl,{order:3})};for(const s of Object.values(this.pools))this.scene.add(s.mesh);this.marks=G1(this.scene,t),this.strokes=Ya(this.scene,72),this.cleave=Vr(this.scene,In,B,this.strokes),this.images=pc(this.scene,Ns),this.footfalls=dl(()=>Bn),this.bow=Ar(this.scene,t.uTime,this.pools,Le),this.riftSystem=m1(t,this.scene),this.fx={pools:this.pools,push:Le,strokes:this.strokes,height:B,team:0,calm:1,press:(...s)=>Bn?.turf?.press(...s)}}warm(t){this.ensureInit(),this.images?.warm(t?.root.getObjectByProperty("isSkinnedMesh",!0))}dodger(t,s,o){let d=null,m=2.6;for(const n of s){const l=Math.hypot(n.x-t.x,n.z-t.z);n.hp>0&&n.dash>0&&l<m&&([d,m]=[n,l])}const c=d&&o(d.id);return c?.root.visible?kl(c):null}effect(t,s,o,d,m){const{fx:c,pools:n}=this;if(!this.bow.effect(t))switch(t.type){case"propDust":{const l=t.age/t.life;return Sa.set(t.x+t.dx*l*.35,.28+.34*l,t.z+t.dz*l*.35),Le(n.puffs,Sa,Ml.identity(),Sl.setScalar(.7+.9*l),.52*(1-l),0,Al(t.seed??0,3),0,...t.c??hl)}case"gale":return Dc(t,this.strokes,n,Le,B,c.calm);case"storm":return Bc(t,s.fighters[t.stickId]??s.p,c);case"crescent":return Jc(t,c);case"fall":return Qc(t,c);case"nova":return rl(t,c);case"frostblast":return wc(t,c);case"ward_burst":return zc(t,c);case"boss_blow":return Kr(t,c);case"impact":return k1(t,c),T1(t,n,Le);case"slash":return A1(t,c);case"slam":return $1(t,c);case"lunge":return R1(t,c);case"dust":return ic(t,c);case"echo":rc(t,c),c.calm===1&&this.images.add(this.dodger(t,o,d),`${t.seed}:${t.x.toFixed(2)}`,m-t.age,t.life);return;case"evade":return cc(t,c);case"blink":return I1(t,n,Le);case"flake":return _0(t,n,Le);case"burst":return O0(t,c),E0(t,n,Le);case"bonus_hit":return ol(t,c);case"hit":case"chip":return t.type==="hit"&&Xi(s,t),bl.has(t.kind)?_0(t,n,Le):(t.type==="hit"&&O0(t,c),E0(t,n,Le))}}shot(t,s,o,d){const{pools:m}=this;t.kit==="flame"?(t.kind==="arrow"&&Zi(t,m,Le),this.bow.shot(t,s,o(t.owner),d)):t.kit==="frost"&&t.kind==="shard"&&Yi(t,s,m,Le)}update(t,s){if(!Ma||(this.ensureInit(),!this.pools))return;for(const f of Object.values(this.pools))f.n=0;const o=t.clock||t.t||0,d=t.p?.team??0,m=zs();this.sharedUniforms.uTime.value=o;const{airSky:c,airMoon:n}=_a().cinema;this.sharedUniforms.uAir.value.set(...c.map((f,g)=>1.6*f+1.5*n[g])),Object.assign(this.fx,{team:d,calm:m}),this.bow.begin(),this.footfalls.update(t,s,o,this.marks,this.fx),ul(t.tracks,t.t,this.marks,this.fx.height);const l=t.multiHero?t.fighters.filter(f=>f.isHero&&f.heroId==="rook"&&!f.unseen):t.kit?[]:[t.p];for(const f of l)f&&Jt(f,s(f.id))&&F1(f,this.pools,Le);for(const f of l)f?.gale>0&&Jt(f,s(f.id))&&el(f,s(f.id).rig,this.fx);for(const f of t.fighters){const g=f===t.p||f.isHero?s(f.id):null;f.ready&&g&&!f.unseen&&Jt(f,g)&&tl(f,g.rig,o,this.fx),!(!g?.rig?.cue||!Jt(f,g))&&(Ec(g.rig.cue,o,this.fx),this.bow.pose(f,g,o))}for(const f of t.fx)this.effect(f,t,l,s,o);Bn?.turf?.mesh.visible&&Tc(l,t.fx,this.fx);const a=f=>{const g=t.fighters[f];return!!g&&!g.unseen&&Jt(g,s(f))},u=Math.min(hi,t.shotLead??0);for(const f of t.shots)this.shot(f,o,a,u);const p=t.multiHero?t.fighters:t.enemies??t.bots;qc(p,o,this.fx);for(const f of p)f?.hp&&f.burn&&!f.unseen&&this.bow.burning(f,o);for(const f of t.bolts??[])f.arrow&&fc(f,t.t,(t.fighters[f.owner]?.team??0)===d,this.fx);nc(this.marks,t,B,{showFill:di.warnings,calm:m<1}),this.lastStats.tells=kc(p,s,this.fx);let x=this.cleave(l,s,o)+this.images.update(o,m===1?1:0)+this.bow.flush(this.lastStats);this.lastStats.strokes=this.strokes.flush(),this.lastStats.marks=this.marks.flush(),x+=(this.lastStats.strokes?1:0)+(this.lastStats.marks?1:0);for(const[f,g]of Object.entries(this.pools))O1(g),this.lastStats[f]=g.n,g.n>0&&x++;const{riftTears:v,riftArcSegments:i,riftDraws:h,riftVisible:r,riftArcHz:y}=this.riftSystem.update(t,o,In,this.sharedUniforms);Object.assign(this.lastStats,{riftTears:v,riftArcSegments:i,riftDraws:h,riftVisible:r,riftArcHz:y,draws:x+h})}}const Bl=new $l;export{Bl as a,Ma as v};

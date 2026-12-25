import"./three.module-ThdhuBBd.js";import{S as A,V as F,a as M,b as v,M as C,W as z,H as T,A as R,N as k,R as _}from"./three.core-ChG_Aowe.js";import{F as L}from"./Pass-BqArCsxH.js";const N="varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",D=`
uniform highp sampler2D depthTex;
uniform vec2 clipNF;
float viewZ(float d){return clipNF.x*clipNF.y/(clipNF.y-d*(clipNF.y-clipNF.x));}

float linZ(vec2 p){return viewZ(textureLod(depthTex,p,0.).x);}`,O=`
vec3 cleanHDR(highp vec3 c){
const highp ivec3 exponent=ivec3(0x7f800000);
return any(equal(floatBitsToInt(c)&exponent,exponent))?vec3(0.):c;
}`,$=`
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;function f(i,r,s={}){return new L(new A({uniforms:i,vertexShader:N,fragmentShader:`varying vec2 coord;
`+r,depthTest:!1,depthWrite:!1,...s}))}function x(i){i.material.dispose(),i.dispose()}const g=20,m={count:0,at:Array.from({length:g},()=>new M),hue:Array.from({length:g},()=>new F)};function V(i,r,s,c,n,l,a,e=1){const o=m.count;o>=g||e<=0||(m.at[o].set(i,r,s,c),m.hue[o].set(n*e,l*e,a*e),m.count=o+1)}function B(){m.count=0}const p={steps:14,top:7.5,scale:3,clear:[.42,3.5,15]};function G(i,{moonLight:r,shade:s,ambientTime:c}){const n=()=>new z(1,1,{type:T,depthBuffer:!1}),l=n(),a=n(),e={...i,shade:s,ambientTime:c,moonMap:{value:null},moonMat:{value:new C},moonOn:{value:0},lampAt:{value:m.at},lampHue:{value:m.hue},lamps:{value:0},airSky:{value:new F},airMoon:{value:new F},airShape:{value:new M(.03,1.6,0,1)},heroAt:{value:new v},airTex:{value:null},airTexel:{value:new v}},o=f(e,`
    #include <packing>
    ${D}${$}
uniform sampler2D moonMap,shade;
uniform mat4 invViewProj,moonMat;
uniform vec3 eye,airSky,airMoon;uniform vec4 airShape;uniform vec2 heroAt;
uniform vec4 lampAt[${g}];uniform vec3 lampHue[${g}];
uniform int lamps;uniform float ambientTime,moonOn;
float moonlight(vec3 p){
if(moonOn<.5)return .62;
vec3 c=(moonMat*vec4(p,1.)).xyz;
float rim=max(abs(c.x-.5),abs(c.y-.5));
if(rim>=.5||c.z>=1.)return .62;
float lit=step(c.z-.0016,unpackRGBAToDepth(texture2D(moonMap,c.xy)));
return mix(lit,.62,smoothstep(.4,.5,rim));
}
float billow(vec2 q,float y){
float a=texture2D(shade,q*.043+vec2(.0062,.0021)*ambientTime).r;
float b=texture2D(shade,q*.117+vec2(-.0104,.0057)*ambientTime+y*.05).r;
return smoothstep(.3,.72,a*.62+b*.4);
}
void main(){
float d=texture2D(depthTex,coord).x;
vec4 w=invViewProj*vec4(coord*2.-1.,d*2.-1.,1.);
vec3 ray=w.xyz/w.w-eye;
float far=min(length(ray),70.);ray=normalize(ray);
float top=airShape.z+${p.top.toFixed(1)};
float t0=eye.y>top&&ray.y<-.001?min((top-eye.y)/ray.y,far):0.;
float dt=(far-t0)/${p.steps.toFixed(1)},depth=0.;
vec3 sum=vec3(0.);
float jitter=ign(gl_FragCoord.xy);
for(int i=0;i<${p.steps};i++){
vec3 p=eye+ray*(t0+(float(i)+jitter)*dt);
float h=max(p.y-airShape.z,0.);
float k=airShape.x*exp(-h/airShape.y)*mix(.3,1.7,billow(p.xz,p.y))*dt
*mix(${p.clear[0]},1.,smoothstep(${p.clear[1].toFixed(1)},${p.clear[2].toFixed(1)},distance(p.xz,heroAt)));
sum+=exp(-depth)*k*(airSky+airMoon*moonlight(p));
depth+=k;
}
vec3 glow=vec3(0.);
for(int i=0;i<${g};i++){
if(i>=lamps)break;
vec3 to=lampAt[i].xyz-eye;
float b=dot(to,ray),h=sqrt(max(dot(to,to)-b*b,0.)+.035),edge=max(1.-h/lampAt[i].w,0.);
if(edge<=0.||b<0.)continue;
float line=(atan((far-b)/h)+atan(b/h))/h;
vec3 near=eye+ray*min(b,far);
glow+=lampHue[i]*line*edge*edge*mix(.62,1.3,billow(near.xz+near.y*.7,near.y*2.));
}
gl_FragColor=vec4(sum+glow*airShape.w,exp(-depth));
}`),u=f(e,`
    ${D}
uniform sampler2D airTex;uniform vec2 airTexel;
void main(){
float z=linZ(coord),tight=2.2/max(z*.05,.2),w=0.;
vec4 sum=vec4(0.);
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
vec2 p=coord+vec2(x,y)*airTexel;
float e=exp(-abs(linZ(p)-z)*tight)+1e-4;
sum+=texture2D(airTex,p)*e;w+=e;
}
gl_FragColor=sum/w;
}`);return{texture:a.texture,passes:[o,u],texel:e.airTexel.value,uniforms:e,resize(t,y){const b=Math.max(1,Math.round(t/p.scale)),d=Math.max(1,Math.round(y/p.scale));l.setSize(b,d),a.setSize(b,d),e.airTexel.value.set(1/b,1/d)},render(t,y,b){const d=r.castShadow?r.shadow.map:null;e.moonOn.value=d?1:0,e.moonMap.value=d?.texture??null,e.moonMat.value.copy(r.shadow.matrix),e.lamps.value=m.count,e.airShape.value.z=b,y&&e.heroAt.value.set(y.x,y.z),t.setRenderTarget(l),o.render(t),e.airTex.value=l.texture,t.setRenderTarget(a),u.render(t)},dispose(){l.dispose(),a.dispose(),x(o),x(u)}}}const S=6,P=[.78,.82,.86,.9,.9];function j(){const i=Array.from({length:S},()=>new z(1,1,{type:T,depthBuffer:!1})),r={src:{value:null},texel:{value:new v},cut:{value:0},gain:{value:1}},s=f(r,`
uniform sampler2D src;uniform vec2 texel;uniform float cut;
vec3 tap(float x,float y){return texture2D(src,coord+vec2(x,y)*texel).rgb;}

vec3 pick(vec3 c){
if(cut<=0.)return c;
float peak=max(max(c.r,c.g),c.b),knee=cut*.5,soft=clamp(peak-cut+knee,0.,2.*knee);
return c*(min(5.,max(soft*soft/(4.*knee),peak-cut))/max(peak,1e-5));
}

vec4 box(vec3 a,vec3 b,vec3 c,vec3 d){
vec3 m=pick((a+b+c+d)*.25);
return vec4(m,1.)*(cut<=0.?1.:1./(1.+max(max(m.r,m.g),m.b)*.5));
}
void main(){
vec3 a=tap(-2.,2.),b=tap(0.,2.),c=tap(2.,2.),d=tap(-2.,0.),e=tap(0.,0.),f=tap(2.,0.);
vec3 g=tap(-2.,-2.),h=tap(0.,-2.),i=tap(2.,-2.),j=tap(-1.,1.),k=tap(1.,1.),l=tap(-1.,-1.),m=tap(1.,-1.);
vec4 s=box(j,k,l,m)*.5+(box(a,b,d,e)+box(b,c,e,f)+box(d,e,g,h)+box(e,f,h,i))*.125;
gl_FragColor=vec4(s.rgb/s.a,1.);
}`),c=f(r,`
uniform sampler2D src;uniform vec2 texel;uniform float gain;
vec3 tap(float x,float y){return texture2D(src,coord+vec2(x,y)*texel).rgb;}
void main(){
vec3 c=tap(0.,0.)*4.+(tap(-1.,0.)+tap(1.,0.)+tap(0.,-1.)+tap(0.,1.))*2.+tap(-1.,-1.)+tap(1.,-1.)+tap(-1.,1.)+tap(1.,1.);
gl_FragColor=vec4(c*gain*.0625,1.);
}`,{blending:R,transparent:!0});let n=1;const l=(a,e=1)=>{r.src.value=a.texture,r.texel.value.set(e/a.width,e/a.height)};return{texture:i[0].texture,passes:[s,c],resize(a,e,o=1){n=o,i.forEach((u,t)=>u.setSize(Math.max(1,a/n>>t+1),Math.max(1,e/n>>t+1)))},render(a,e,o){const u=a.autoClear;for(let t=0;t<S;t++)l(t?i[t-1]:e,t?1:n),r.cut.value=t?0:o,a.setRenderTarget(i[t]),s.render(a);a.autoClear=!1;for(let t=S-1;t>0;t--)l(i[t]),r.gain.value=P[t-1],a.setRenderTarget(i[t-1]),c.render(a);a.autoClear=u},dispose(){for(const a of i)a.dispose();x(s),x(c)}}}const w={near:[5.5,11],far:[11,30],size:[8,6.5],taps:22};function I(){const i=()=>new z(1,1,{type:T,depthBuffer:!1}),r=i(),s=i(),c={src:{value:null},texel:{value:new v},reach:{value:new v}},n=f(c,`
uniform sampler2D src;uniform vec2 texel;
void main(){
vec4 a=texture2D(src,coord+texel*vec2(-.5,-.5)),b=texture2D(src,coord+texel*vec2(.5,-.5));
vec4 c=texture2D(src,coord+texel*vec2(-.5,.5)),d=texture2D(src,coord+texel*vec2(.5,.5));

gl_FragColor=vec4((a.rgb+b.rgb+c.rgb+d.rgb)*.25,min(min(a.a,b.a),min(c.a,d.a)));
}`),l=f(c,`
uniform sampler2D src;uniform vec2 texel,reach;
void main(){
vec4 mid=texture2D(src,coord);
float own=max(mid.a,0.),big=max(reach.x,reach.y),w=1.,near=max(-mid.a,0.)*2.;
vec3 sum=mid.rgb;
for(int i=0;i<${w.taps};i++){
float f=(float(i)+.5)/${w.taps.toFixed(1)},rr=sqrt(f)*big,a=float(i)*2.39996;
vec4 s=texture2D(src,coord+vec2(cos(a),sin(a))*rr*texel);

float size=s.a<0.?-s.a*reach.x:min(s.a,own)*reach.y;
float k=smoothstep(rr-1.2,rr+.6,size);
sum+=s.rgb*k;w+=k;
near+=s.a<0.?k:0.;
}
gl_FragColor=vec4(sum/w,clamp(near/${(w.taps*.42).toFixed(2)},0.,1.));
    }`);let a=1;return{texture:s.texture,passes:[n,l],resize(e,o,u=1){a=u;for(const t of[r,s])t.setSize(Math.max(1,e/a>>1),Math.max(1,o/a>>1));c.reach.value.set(w.size[0],w.size[1]).multiplyScalar(o/a/1080/2)},render(e,o){c.src.value=o.texture,c.texel.value.set(a/o.width,a/o.height),e.setRenderTarget(r),n.render(e),c.src.value=r.texture,c.texel.value.set(1/r.width,1/r.height),e.setRenderTarget(s),l.render(e)},dispose(){r.dispose(),s.dispose(),x(n),x(l)}}}const h={radius:1.25,from:7.9,strength:1.35,taps:14};function Z(i){const r=()=>new z(1,1,{type:T,format:_,depthBuffer:!1,minFilter:k,magFilter:k}),s=r(),c=r(),n={...i,half2:{value:new v},aoShape:{value:new v(h.radius,h.strength)},aoTex:{value:null},along:{value:new v}},l=f(n,`
    ${D}${$}
uniform vec2 half2,ray,aoShape;
vec3 at(vec2 p){float z=linZ(p);return vec3((p*2.-1.)*ray*z,-z);}
void main(){
float d=texture2D(depthTex,coord).x;
if(d>=.99995){gl_FragColor=vec4(1.,512.,0.,1.);return;}
vec3 p=at(coord);

vec3 l=at(coord-vec2(half2.x,0.)),r=at(coord+vec2(half2.x,0.));
vec3 b=at(coord-vec2(0.,half2.y)),t=at(coord+vec2(0.,half2.y));
vec3 ex=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p,ey=abs(b.z-p.z)<abs(t.z-p.z)?p-b:t-p;
vec3 n=normalize(cross(ex,ey));
float turn=ign(gl_FragCoord.xy)*6.28318,near=min(1.,-p.z/${h.from.toFixed(1)}),size=aoShape.x*pow(near,4.),r2=size*size;

vec2 reach=min(size/(-p.z*2.),.16)/ray;
float sum=0.;
for(int i=0;i<${h.taps};i++){
float a=(float(i)+.5)/${h.taps.toFixed(1)},ang=a*31.4159+turn;
vec3 v=at(coord+vec2(cos(ang),sin(ang))*a*reach)-p;
float vv=dot(v,v),f=max(r2-vv,0.);
sum+=f*f*f*max((dot(v,n)-.012+p.z*.0012)/(vv+.012),0.);
}
float ao=max(0.,1.-sum*aoShape.y*5./(${h.taps.toFixed(1)}*r2*r2*r2));
gl_FragColor=vec4(ao,-p.z,0.,1.);
}`),a=f(n,`
uniform sampler2D aoTex;uniform vec2 along;
void main(){
vec2 c=texture2D(aoTex,coord).rg;
float sum=c.r*.24,w=.24,tight=9./max(c.g*.06,.12);
for(int i=1;i<=3;i++){
float k=i==1?.21:i==2?.14:.07;
for(int s=-1;s<=1;s+=2){
vec2 q=texture2D(aoTex,coord+along*float(i*s)).rg;
float e=k*exp(-abs(q.g-c.g)*tight);
sum+=q.r*e;w+=e;
}
}
gl_FragColor=vec4(sum/w,c.g,0.,1.);
}`);return{texture:s.texture,passes:[l,a],resize(e,o){const u=Math.max(1,e>>1),t=Math.max(1,o>>1);s.setSize(u,t),c.setSize(u,t),n.half2.value.set(1/u,1/t)},render(e){const{x:o,y:u}=n.half2.value;e.setRenderTarget(s),l.render(e),n.aoTex.value=s.texture,n.along.value.set(o,0),e.setRenderTarget(c),a.render(e),n.aoTex.value=c.texture,n.along.value.set(0,u),e.setRenderTarget(s),a.render(e)},dispose(){s.dispose(),c.dispose(),x(l),x(a)}}}export{O as C,D,w as F,$ as N,G as a,j as b,I as c,B as d,V as e,x as f,Z as o,f as s};

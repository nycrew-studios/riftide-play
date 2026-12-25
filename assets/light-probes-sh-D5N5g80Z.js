import{tier as y}from"./tier-C_519-c-.js";import{a as S,C as M,V as b}from"./three.core-ChG_Aowe.js";const p={desktop:4,phone:2},C=.45,R=.28,H=p[y.name]??p.desktop,P=1e4;new M;function I(t=H){return{uPractAt:{value:Array.from({length:t},()=>new S(0,0,0,1))},uPractCol:{value:Array.from({length:t},()=>new S(0,0,0,0))},uPractRoom:{value:Array.from({length:t},()=>new S(-P,-P,P,P))}}}function F(t,e){e?.uPractAt&&(t.uPractAt=e.uPractAt,t.uPractCol=e.uPractCol,t.uPractRoom=e.uPractRoom)}function V(t){return!t||t.includes("vWorldPos")?t:`varying vec3 vWorldPos;
`+t.replace("#include <project_vertex>",`#include <project_vertex>
vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`)}function g(t=H){const e=Math.max(1,t|0),o=(1/(1+C)).toFixed(6);return`
varying vec3 vWorldPos;
uniform vec4 uPractAt[${e}];
uniform vec4 uPractCol[${e}];
uniform vec4 uPractRoom[${e}];
vec3 evalPracticalLights(vec3 wPos, vec3 n, vec3 v, vec3 albedo) {
if (uPractCol[0].w <= 0.0001) return vec3(0.0);
vec3 diff = vec3(0.0);
vec3 rim = vec3(0.0);
for (int i = 0; i < ${e}; i++) {
float strength = uPractCol[i].w;
if (strength <= 0.0001) continue;
vec2 outside = max(uPractRoom[i].xy - wPos.xz, wPos.xz - uPractRoom[i].zw);
float visible = 1.0 - smoothstep(0.06, 0.38, max(outside.x, outside.y));
vec3 toL = uPractAt[i].xyz - wPos;
float d2 = dot(toL, toL);
float r = max(uPractAt[i].w, 0.001);
float r2 = d2 / (r * r);
float inRange = step(r2, 3.6);
vec3 lDir = toL * inversesqrt(max(d2, 0.0001));
float att = exp2(-3.1739291 * r2) * visible * strength * inRange;
float ndl = dot(n, lDir);
float wrapDiff = clamp((ndl + ${C.toFixed(4)}) * ${o}, 0.0, 1.0);
float rimGate = clamp(ndl * 0.5 + 0.5, 0.0, 1.0);
vec3 cAtt = uPractCol[i].rgb * att;
diff += cAtt * wrapDiff;
rim += cAtt * rimGate;
}
float fres = 1.0 - clamp(dot(n, v), 0.0, 1.0);
float rimMask = smoothstep(0.45, 0.85, fres) * ${R.toFixed(4)};
  return albedo * diff + rim * rimMask;
}
`}const j=g(H),x=.28209479177387814,m=.4886025119029199,w=1.0925484305920792,D=.31539156525252005,T=.5462742152960396,h=Math.sqrt(Math.PI),d=Math.PI,O=1/x,k=`
uniform vec3 uProbeSH[9];
uniform float uProbeOn;
vec3 evalProbeSH(vec3 n) {
vec3 res = uProbeSH[0] * 0.28209479;
res += uProbeSH[1] * (0.48860251 * n.y);
res += uProbeSH[2] * (0.48860251 * n.z);
res += uProbeSH[3] * (0.48860251 * n.x);
res += uProbeSH[4] * (1.09254843 * n.x * n.y);
res += uProbeSH[5] * (1.09254843 * n.y * n.z);
res += uProbeSH[6] * (0.31539157 * (3.0 * n.z * n.z - 1.0));
res += uProbeSH[7] * (1.09254843 * n.x * n.z);
res += uProbeSH[8] * (0.54627422 * (n.x * n.x - n.y * n.y));
return max(vec3(0.0), res);
}
`;function $(t,e,o,r=new Float32Array(9)){return r[0]=x,r[1]=m*e,r[2]=m*o,r[3]=m*t,r[4]=w*t*e,r[5]=w*e*o,r[6]=D*(3*o*o-1),r[7]=w*t*o,r[8]=T*(t*t-e*e),r}function E(t,e,o,r,s,l,u){const f=h,c=2/3*m*d;t[0]+=f*(e+s),t[1]+=f*(o+l),t[2]+=f*(r+u),t[3]+=c*(e-s),t[4]+=c*(o-l),t[5]+=c*(r-u)}const v=new Float32Array(9);function N(t,e,o,r,s,l,u,f=.75){const c=Math.hypot(e,o,r);if(c<1e-6)return;$(e/c,o/c,r/c,v);const A=d*v[0];t[0]+=A*s,t[1]+=A*l,t[2]+=A*u;const L=2*d/3;for(let n=1;n<=3;n++){const a=L*v[n],i=n*3;t[i]+=a*s,t[i+1]+=a*l,t[i+2]+=a*u}const _=d/4*f;for(let n=4;n<9;n++){const a=_*v[n],i=n*3;t[i]+=a*s,t[i+1]+=a*l,t[i+2]+=a*u}}function G(t,e=1){const o=O*e;if(t.length===27)t.fill(0),t[0]=t[1]=t[2]=o;else{t[0].set(o,o,o);for(let r=1;r<9;r++)t[r].set(0,0,0)}}function B(t=H){const e=Array.from({length:9},()=>new b);return G(e,1),{uProbeSH:{value:e},uProbeOn:{value:1},uHighlightColor:{value:new b(0,0,0)},uHighlightAmt:{value:0},...I(t),materials:[],extra:null}}function U(t,e){return Object.defineProperty(t.userData,"actorLighting",{value:e,writable:!0,configurable:!0,enumerable:!1}),e}export{H as A,k as P,E as a,U as b,B as c,N as d,F as e,j as f,V as i};

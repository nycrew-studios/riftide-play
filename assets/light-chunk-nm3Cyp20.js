import{tier as Y}from"./tier-D6xYN3Cd.js";import{a as T,C as Q,V as z,v as W,u as k,ai as B,W as J,ab as Z,eY as ee,bL as te,D as oe,P as ie,M as ae,B as re,c as ne,ar as ce,d8 as se}from"./three.core-ChG_Aowe.js";import{S as w}from"./three.module-ThdhuBBd.js";const G={desktop:4,phone:2},N=.45,le=.28,H=G[Y.name]??G.desktop,S=1e4;new Q;function fe(e=H){return{uPractAt:{value:Array.from({length:e},()=>new T(0,0,0,1))},uPractCol:{value:Array.from({length:e},()=>new T(0,0,0,0))},uPractRoom:{value:Array.from({length:e},()=>new T(-S,-S,S,S))}}}function Me(e,t){t?.uPractAt&&(e.uPractAt=t.uPractAt,e.uPractCol=t.uPractCol,e.uPractRoom=t.uPractRoom)}function He(e){return!e||e.includes("vWorldPos")?e:`varying vec3 vWorldPos;
`+e.replace("#include <project_vertex>",`#include <project_vertex>
vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`)}function de(e=H){const t=Math.max(1,e|0),a=(1/(1+N)).toFixed(6);return`
varying vec3 vWorldPos;
uniform vec4 uPractAt[${t}];
uniform vec4 uPractCol[${t}];
uniform vec4 uPractRoom[${t}];
vec3 evalPracticalLights(vec3 wPos, vec3 n, vec3 v, vec3 albedo) {
if (uPractCol[0].w <= 0.0001) return vec3(0.0);
vec3 diff = vec3(0.0);
vec3 rim = vec3(0.0);
for (int i = 0; i < ${t}; i++) {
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
float wrapDiff = clamp((ndl + ${N.toFixed(4)}) * ${a}, 0.0, 1.0);
float rimGate = clamp(ndl * 0.5 + 0.5, 0.0, 1.0);
vec3 cAtt = uPractCol[i].rgb * att;
diff += cAtt * wrapDiff;
rim += cAtt * rimGate;
}
float fres = 1.0 - clamp(dot(n, v), 0.0, 1.0);
float rimMask = smoothstep(0.45, 0.85, fres) * ${le.toFixed(4)};
  return albedo * diff + rim * rimMask;
}
`}const Te=de(H),j=.28209479177387814,C=.4886025119029199,D=1.0925484305920792,ue=.31539156525252005,pe=.5462742152960396,me=Math.sqrt(Math.PI),M=Math.PI,he=1/j,De=`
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
`;function ge(e,t,a,i=new Float32Array(9)){return i[0]=j,i[1]=C*t,i[2]=C*a,i[3]=C*e,i[4]=D*e*t,i[5]=D*t*a,i[6]=ue*(3*a*a-1),i[7]=D*e*a,i[8]=pe*(e*e-t*t),i}function Ie(e,t,a,i,g,x,v){const c=me,l=2/3*C*M;e[0]+=c*(t+g),e[1]+=c*(a+x),e[2]+=c*(i+v),e[3]+=l*(t-g),e[4]+=l*(a-x),e[5]+=l*(i-v)}const A=new Float32Array(9);function $e(e,t,a,i,g,x,v,c=.75){const l=Math.hypot(t,a,i);if(l<1e-6)return;ge(t/l,a/l,i/l,A);const _=M*A[0];e[0]+=_*g,e[1]+=_*x,e[2]+=_*v;const y=2*M/3;for(let s=1;s<=3;s++){const h=y*A[s],p=s*3;e[p]+=h*g,e[p+1]+=h*x,e[p+2]+=h*v}const u=M/4*c;for(let s=4;s<9;s++){const h=u*A[s],p=s*3;e[p]+=h*g,e[p+1]+=h*x,e[p+2]+=h*v}}function ve(e,t=1){const a=he*t;if(e.length===27)e.fill(0),e[0]=e[1]=e[2]=a;else{e[0].set(a,a,a);for(let i=1;i<9;i++)e[i].set(0,0,0)}}function ze(e=H){const t=Array.from({length:9},()=>new z);return ve(t,1),{uProbeSH:{value:t},uProbeOn:{value:1},uHighlightColor:{value:new z(0,0,0)},uHighlightAmt:{value:0},...fe(e),materials:[],extra:null}}function Oe(e,t){return Object.defineProperty(e.userData,"actorLighting",{value:t,writable:!0,configurable:!0,enumerable:!1}),t}const O={size:288,far:10.5,down:2.05,up:.75,side:1.03,reach:9};function Re(){const e=new W(1,1,k);return e.compareFunction=B,e.needsUpdate=!0,e}function Ge(e,t,a){const{size:i,far:g,up:x,side:v}=O,c=new J(i*4,i*a,{depthBuffer:!0}),l=c.depthTexture=new W(i*4,i*a,k);l.compareFunction=B,l.minFilter=l.magFilter=Z,t.fireMap.value=l,e.initRenderTarget(c);const _=new ee;_.matrixWorldAutoUpdate=!1;const y=new te({colorWrite:!1,side:oe}),u=new ie(90,1,.1,g),s=new z,h=new ae,p=[],L=new Set;function q(n,r=null){let o=n,f=null;r&&(o=new re,o.setAttribute("position",n.attributes.position));const d=new ne(o,y);d.frustumCulled=!1,d.matrixAutoUpdate=!1,_.add(d),p.push({mesh:d,tiles:r,index:f})}function V(n){const r=O.reach**2;for(const o of p){if(!o.tiles)continue;const f=o.tiles.filter(P=>P.box.distanceToPoint(n)**2<r),d=f.reduce((P,X)=>P+X.indices.length,0);if(o.mesh.visible=d>0,!d)continue;(!o.index||o.index.count<d)&&(o.index=new ce(new Uint32Array(Math.ceil(d*1.4)),1),o.index.setUsage(se),o.mesh.geometry.setIndex(o.index));let b=0;for(const P of f)o.index.array.set(P.indices,b),b+=P.indices.length;o.index.clearUpdateRanges(),o.index.addUpdateRange(0,d),o.index.needsUpdate=!0,o.mesh.geometry.setDrawRange(0,d)}}function K(n,r,o){V(r);const f=e.getRenderTarget(),d=e.autoClear;e.autoClear=!1,u.position.copy(r),u.near=o,u.projectionMatrix.makePerspective(-v*o,v*o,x*o,-2.05*o,o,g),u.projectionMatrixInverse.copy(u.projectionMatrix).invert();for(let b=0;b<4;b++){const P=b*Math.PI/2;s.set(r.x+Math.cos(P),r.y,r.z+Math.sin(P)),h.lookAt(r,s,u.up),u.quaternion.setFromRotationMatrix(h),u.updateMatrixWorld(),c.viewport.set(b*i,n*i,i,i),c.scissor.copy(c.viewport),c.scissorTest=!0,e.setRenderTarget(c),e.clear(),e.render(_,u)}e.setRenderTarget(f),e.autoClear=d}return{add:q,refresh(){for(let n=0;n<a;n++)L.add(n)},seat(n,r,o){const f=t.fireAt.value[n];if(!r){f.w=0;return}f.w===o&&Math.abs(f.x-r.x)+Math.abs(f.y-r.y)+Math.abs(f.z-r.z)<.001||(f.set(r.x,r.y,r.z,o),L.add(n))},update(n=!1){for(const r of L){const o=t.fireAt.value[r];if(L.delete(r),!!o.w&&(s.set(o.x,o.y,o.z),K(r,s.clone(),o.w),!n))return}},dispose(){for(const n of p)n.tiles&&n.mesh.geometry.dispose();y.dispose(),c.dispose(),t.fireMap.value=null}}}const R=6,F=10,{size:E,far:I,down:$,up:U,side:Pe}=O,m=e=>e.toFixed(4),xe=Array.from({length:5},(e,t)=>`
{
float r=sqrt((${t}.+.5)*.2)*open,t=turn+${t}.*2.39996;
vec2 q=clamp(uv+vec2(cos(t),sin(t))*r,${m(1.5/E)},${m(1-1.5/E)});
sum+=textureLod(fireMap,vec3((q+vec2(face,row))*vec2(.25,${m(1/R)}),ref),0.);
  }`).join(""),Ne=e=>`
uniform highp sampler2DShadow fireMap;
uniform vec4 fireAt[${R}];
uniform float fireFx;

uniform vec4 heroGlow;

float moonGap=1.;
${e?`uniform vec4 bodyAt[${F}];uniform int bodyCount;`:""}
float shadowNoise(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
float fireShade(vec4 fire,float row,vec3 p,vec3 n){
vec3 v=p+n*.035-fire.xyz;
vec2 a=abs(v.xz);
float face,depth,s;
if(a.x>a.y){depth=a.x;face=v.x>0.?0.:2.;s=v.x>0.?v.z:-v.z;}
else{depth=a.y;face=v.z>0.?1.:3.;s=v.z>0.?-v.x:v.x;}
float near=fire.w,h=v.y/depth;
if(depth<near*1.04||depth>${m(I)}||h<-${m($)}||h>${m(U)})return 1.;
vec2 uv=vec2(s/depth*${m(.5/Pe)}+.5,(h+${m($)})*${m(1/($+U))});
float ref=(${m(I)}/(${m(I)}-near))*(1.-near/(depth*.992-.012));

float turn=shadowNoise()*6.28318,open=(.0035+.0016*depth),sum=0.;
${xe}
  return sum*.2;
 }
 ${e?`

float bodyShade(vec3 p,vec3 fire){
float lit=1.;
vec3 to=fire-p;
float reach=length(to);
vec3 dir=to/reach;
for(int i=0;i<${F};i++){
if(i>=bodyCount)break;
vec4 b=bodyAt[i];
vec2 bp=b.xz-p.xz;
float along=dot(bp,dir.xz);
if(along<0.||dot(bp,bp)>reach*reach)continue;

float flat2=max(dot(dir.xz,dir.xz),1e-4),t=clamp(along/flat2,.02,reach);
vec3 at=p+dir*t;
float y=clamp(at.y,b.y+.22*b.w,b.y+1.52*b.w);
float d=length(at-vec3(b.x,y,b.z))-.235*b.w;
float s=clamp(d*5.2/(t+.35)+.5,0.,1.);
lit=min(lit,s*s*(3.-2.*s));
}
return lit;
}`:""}
`,we=w.lights_fragment_begin.indexOf("#if ( NUM_POINT_LIGHTS > 0 )"),_e=w.lights_fragment_begin.indexOf("#if ( NUM_SPOT_LIGHTS > 0 )"),be="// fires done",Fe=(e,t,a="1.")=>w.lights_fragment_begin.slice(0,we)+`
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
PointLight pointLight;
vec3 lightWorldN=normalize((vec4(geometryNormal,0.)*viewMatrix).xyz);
#pragma unroll_loop_start
for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
pointLight = pointLights[ i ];
getPointLightInfo( pointLight, geometryPosition, directLight );
if ( directLight.visible ) {
vec3 lightGap = pointLight.position - geometryPosition;
float lightGap2 = dot( lightGap, lightGap );
directLight.color *= lightGap2 / ( lightGap2 + .55 );
#if UNROLLED_LOOP_INDEX < ${R}
if ( fireFx > .5 && fireAt[ i ].w > 0. && receiveShadow ) {
float lightKeep = fireShade( fireAt[ i ], float( UNROLLED_LOOP_INDEX ), ${e}, lightWorldN );
				${t?`lightKeep = min( lightKeep, bodyShade( ${e}, fireAt[ i ].xyz ) );`:""}
				directLight.color *= mix( .06, 1., lightKeep );
			}
			#endif
			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		}
	}
	#pragma unroll_loop_end
	${be}
#endif
`+w.lights_fragment_begin.slice(_e).replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color *= moonGap;").replace("#if defined( RE_IndirectDiffuse )",`#if defined( RE_IndirectDiffuse )
vec3 heroGap = ${e} - heroGlow.xyz;
float heroNear = heroGlow.w * ${a} * exp( -dot( heroGap, heroGap ) * ${(1/7.5**2).toFixed(5)} );`).replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );",`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += heroNear * vec3( .82, .94, 1.12 );`),ye=w.shadowmap_pars_fragment.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),Le=w.shadowmap_pars_fragment.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),Ee=w.shadowmap_pars_fragment.slice(0,ye)+`
#if defined( SHADOWMAP_TYPE_PCF )
float moonTurn = fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.28318;
vec2 moonTexel = 1. / shadowMapSize;


float moonSum = 0., moonHits = 0.;
for ( int i = 0; i < 8; i ++ ) {
float a = moonTurn + float( i ) * 2.39996, r = sqrt( ( float( i ) + .5 ) * .125 ) * .0065;
float d = unpackRGBAToDepth( texture2D( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r ) );
if ( d < shadowCoord.z ) { moonSum += d; moonHits += 1.; }
}
if ( moonHits > 0. ) {
float gap = ( shadowCoord.z - moonSum / moonHits ) * 49.5;
float open = clamp( gap * .0017, moonTexel.x * 1.2, .0065 );
shadow = 0.;
for ( int i = 0; i < 14; i ++ ) {
float a = moonTurn + float( i ) * 2.39996, r = sqrt( ( float( i ) + .5 ) / 14. ) * open;
shadow += texture2DCompare( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r, shadowCoord.z );
}
shadow /= 14.;
}
`+w.shadowmap_pars_fragment.slice(Le);export{H as A,F as B,R as F,De as P,Ne as a,Oe as b,ze as c,Me as d,Te as e,be as f,Re as g,Ge as h,He as i,Ie as j,$e as k,Fe as l,Ee as m};

import{S as p}from"./three.module-ThdhuBBd.js";import{v as O,u as A,ai as I,W as U,ab as W,eY as H,bL as B,D as V,P as k,V as q,M as j,B as K,c as Y,ar as X,d8 as J}from"./three.core-ChG_Aowe.js";const m={world:null,camp:null};function se(t){return m.world=t,t}const ce=()=>m.world,fe=()=>m.world?.uni??null;function le(t){return m.camp=t,t}const de=()=>m.camp,L={size:288,far:10.5,down:2.05,up:.75,side:1.03,reach:9};function pe(){const t=new O(1,1,A);return t.compareFunction=I,t.needsUpdate=!0,t}function he(t,s,g){const{size:l,far:M,up:N,side:T}=L,d=new U(l*4,l*g,{depthBuffer:!0}),u=d.depthTexture=new O(l*4,l*g,A);u.compareFunction=I,u.minFilter=u.magFilter=W,s.fireMap.value=u,t.initRenderTarget(d);const w=new H;w.matrixWorldAutoUpdate=!1;const P=new B({colorWrite:!1,side:V}),c=new k(90,1,.1,M),x=new q,z=new j,_=[],v=new Set;function G(i,o=null){let e=i,a=null;o&&(e=new K,e.setAttribute("position",i.attributes.position));const r=new Y(e,P);r.frustumCulled=!1,r.matrixAutoUpdate=!1,w.add(r),_.push({mesh:r,tiles:o,index:a})}function F(i){const o=L.reach**2;for(const e of _){if(!e.tiles)continue;const a=e.tiles.filter(f=>f.box.distanceToPoint(i)**2<o),r=a.reduce((f,E)=>f+E.indices.length,0);if(e.mesh.visible=r>0,!r)continue;(!e.index||e.index.count<r)&&(e.index=new X(new Uint32Array(Math.ceil(r*1.4)),1),e.index.setUsage(J),e.mesh.geometry.setIndex(e.index));let h=0;for(const f of a)e.index.array.set(f.indices,h),h+=f.indices.length;e.index.clearUpdateRanges(),e.index.addUpdateRange(0,r),e.index.needsUpdate=!0,e.mesh.geometry.setDrawRange(0,r)}}function R(i,o,e){F(o);const a=t.getRenderTarget(),r=t.autoClear;t.autoClear=!1,c.position.copy(o),c.near=e,c.projectionMatrix.makePerspective(-T*e,T*e,N*e,-2.05*e,e,M),c.projectionMatrixInverse.copy(c.projectionMatrix).invert();for(let h=0;h<4;h++){const f=h*Math.PI/2;x.set(o.x+Math.cos(f),o.y,o.z+Math.sin(f)),z.lookAt(o,x,c.up),c.quaternion.setFromRotationMatrix(z),c.updateMatrixWorld(),d.viewport.set(h*l,i*l,l,l),d.scissor.copy(d.viewport),d.scissorTest=!0,t.setRenderTarget(d),t.clear(),t.render(w,c)}t.setRenderTarget(a),t.autoClear=r}return{add:G,refresh(){for(let i=0;i<g;i++)v.add(i)},seat(i,o,e){const a=s.fireAt.value[i];if(!o){a.w=0;return}a.w===e&&Math.abs(a.x-o.x)+Math.abs(a.y-o.y)+Math.abs(a.z-o.z)<.001||(a.set(o.x,o.y,o.z,e),v.add(i))},update(i=!1){for(const o of v){const e=s.fireAt.value[o];if(v.delete(o),!!e.w&&(x.set(e.x,e.y,e.z),R(o,x.clone(),e.w),!i))return}},dispose(){for(const i of _)i.tiles&&i.mesh.geometry.dispose();P.dispose(),d.dispose(),s.fireMap.value=null}}}const S=6,D=10,{size:$,far:y,down:b,up:C,side:Q}=L,n=t=>t.toFixed(4),Z=Array.from({length:5},(t,s)=>`
{
float r=sqrt((${s}.+.5)*.2)*open,t=turn+${s}.*2.39996;
vec2 q=clamp(uv+vec2(cos(t),sin(t))*r,${n(1.5/$)},${n(1-1.5/$)});
sum+=textureLod(fireMap,vec3((q+vec2(face,row))*vec2(.25,${n(1/S)}),ref),0.);
  }`).join(""),ge=t=>`
uniform highp sampler2DShadow fireMap;
uniform vec4 fireAt[${S}];
uniform float fireFx;

uniform vec4 heroGlow;

float moonGap=1.;
${t?`uniform vec4 bodyAt[${D}];uniform int bodyCount;`:""}
float shadowNoise(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
float fireShade(vec4 fire,float row,vec3 p,vec3 n){
vec3 v=p+n*.035-fire.xyz;
vec2 a=abs(v.xz);
float face,depth,s;
if(a.x>a.y){depth=a.x;face=v.x>0.?0.:2.;s=v.x>0.?v.z:-v.z;}
else{depth=a.y;face=v.z>0.?1.:3.;s=v.z>0.?-v.x:v.x;}
float near=fire.w,h=v.y/depth;
if(depth<near*1.04||depth>${n(y)}||h<-${n(b)}||h>${n(C)})return 1.;
vec2 uv=vec2(s/depth*${n(.5/Q)}+.5,(h+${n(b)})*${n(1/(b+C))});
float ref=(${n(y)}/(${n(y)}-near))*(1.-near/(depth*.992-.012));

float turn=shadowNoise()*6.28318,open=(.0035+.0016*depth),sum=0.;
${Z}
  return sum*.2;
 }
 ${t?`

float bodyShade(vec3 p,vec3 fire){
float lit=1.;
vec3 to=fire-p;
float reach=length(to);
vec3 dir=to/reach;
for(int i=0;i<${D};i++){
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
`,ee=p.lights_fragment_begin.indexOf("#if ( NUM_POINT_LIGHTS > 0 )"),te=p.lights_fragment_begin.indexOf("#if ( NUM_SPOT_LIGHTS > 0 )"),oe="// fires done",me=(t,s,g="1.")=>p.lights_fragment_begin.slice(0,ee)+`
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
#if UNROLLED_LOOP_INDEX < ${S}
if ( fireFx > .5 && fireAt[ i ].w > 0. && receiveShadow ) {
float lightKeep = fireShade( fireAt[ i ], float( UNROLLED_LOOP_INDEX ), ${t}, lightWorldN );
				${s?`lightKeep = min( lightKeep, bodyShade( ${t}, fireAt[ i ].xyz ) );`:""}
				directLight.color *= mix( .06, 1., lightKeep );
			}
			#endif
			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		}
	}
	#pragma unroll_loop_end
	${oe}
#endif
`+p.lights_fragment_begin.slice(te).replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color *= moonGap;").replace("#if defined( RE_IndirectDiffuse )",`#if defined( RE_IndirectDiffuse )
vec3 heroGap = ${t} - heroGlow.xyz;
float heroNear = heroGlow.w * ${g} * exp( -dot( heroGap, heroGap ) * ${(1/7.5**2).toFixed(5)} );`).replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );",`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += heroNear * vec3( .82, .94, 1.12 );`),ie=p.shadowmap_pars_fragment.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),ae=p.shadowmap_pars_fragment.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),ue=p.shadowmap_pars_fragment.slice(0,ie)+`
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
`+p.shadowmap_pars_fragment.slice(ae);export{D as B,S as F,de as a,oe as b,pe as c,me as d,fe as e,he as f,ce as g,se as h,ge as l,ue as m,le as s};

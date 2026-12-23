import{S as h}from"./three.module-ThdhuBBd.js";import{v as O,u as A,ai as I,W as E,ab as U,eY as H,bL as W,D as B,P as k,V as q,M as j,B as K,c as Y,ar as V,d8 as X}from"./three.core-ChG_Aowe.js";const b={size:288,far:10.5,down:2.05,up:.75,side:1.03,reach:9};function ne(){const t=new O(1,1,A);return t.compareFunction=I,t.needsUpdate=!0,t}function se(t,s,g){const{size:d,far:S,up:C,side:M}=b,l=new E(d*4,d*g,{depthBuffer:!0}),m=l.depthTexture=new O(d*4,d*g,A);m.compareFunction=I,m.minFilter=m.magFilter=U,s.fireMap.value=m,t.initRenderTarget(l);const v=new H;v.matrixWorldAutoUpdate=!1;const T=new W({colorWrite:!1,side:B}),c=new k(90,1,.1,S),u=new q,P=new j,w=[],x=new Set;function N(i,o=null){let e=i,a=null;o&&(e=new K,e.setAttribute("position",i.attributes.position));const r=new Y(e,T);r.frustumCulled=!1,r.matrixAutoUpdate=!1,v.add(r),w.push({mesh:r,tiles:o,index:a})}function G(i){const o=b.reach**2;for(const e of w){if(!e.tiles)continue;const a=e.tiles.filter(f=>f.box.distanceToPoint(i)**2<o),r=a.reduce((f,R)=>f+R.indices.length,0);if(e.mesh.visible=r>0,!r)continue;(!e.index||e.index.count<r)&&(e.index=new V(new Uint32Array(Math.ceil(r*1.4)),1),e.index.setUsage(X),e.mesh.geometry.setIndex(e.index));let p=0;for(const f of a)e.index.array.set(f.indices,p),p+=f.indices.length;e.index.clearUpdateRanges(),e.index.addUpdateRange(0,r),e.index.needsUpdate=!0,e.mesh.geometry.setDrawRange(0,r)}}function F(i,o,e){G(o);const a=t.getRenderTarget(),r=t.autoClear;t.autoClear=!1,c.position.copy(o),c.near=e,c.projectionMatrix.makePerspective(-M*e,M*e,C*e,-2.05*e,e,S),c.projectionMatrixInverse.copy(c.projectionMatrix).invert();for(let p=0;p<4;p++){const f=p*Math.PI/2;u.set(o.x+Math.cos(f),o.y,o.z+Math.sin(f)),P.lookAt(o,u,c.up),c.quaternion.setFromRotationMatrix(P),c.updateMatrixWorld(),l.viewport.set(p*d,i*d,d,d),l.scissor.copy(l.viewport),l.scissorTest=!0,t.setRenderTarget(l),t.clear(),t.render(v,c)}t.setRenderTarget(a),t.autoClear=r}return{add:N,refresh(){for(let i=0;i<g;i++)x.add(i)},seat(i,o,e){const a=s.fireAt.value[i];if(!o){a.w=0;return}a.w===e&&Math.abs(a.x-o.x)+Math.abs(a.y-o.y)+Math.abs(a.z-o.z)<.001||(a.set(o.x,o.y,o.z,e),x.add(i))},update(i=!1){for(const o of x){const e=s.fireAt.value[o];if(x.delete(o),!!e.w&&(u.set(e.x,e.y,e.z),F(o,u.clone(),e.w),!i))return}},dispose(){for(const i of w)i.tiles&&i.mesh.geometry.dispose();T.dispose(),l.dispose(),s.fireMap.value=null}}}const L=6,z=10,{size:D,far:_,down:y,up:$,side:J}=b,n=t=>t.toFixed(4),Q=Array.from({length:5},(t,s)=>`
{
float r=sqrt((${s}.+.5)*.2)*open,t=turn+${s}.*2.39996;
vec2 q=clamp(uv+vec2(cos(t),sin(t))*r,${n(1.5/D)},${n(1-1.5/D)});
sum+=textureLod(fireMap,vec3((q+vec2(face,row))*vec2(.25,${n(1/L)}),ref),0.);
  }`).join(""),ce=t=>`
uniform highp sampler2DShadow fireMap;
uniform vec4 fireAt[${L}];
uniform float fireFx;

uniform vec4 heroGlow;

float moonGap=1.;
${t?`uniform vec4 bodyAt[${z}];uniform int bodyCount;`:""}
float shadowNoise(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
float fireShade(vec4 fire,float row,vec3 p,vec3 n){
vec3 v=p+n*.035-fire.xyz;
vec2 a=abs(v.xz);
float face,depth,s;
if(a.x>a.y){depth=a.x;face=v.x>0.?0.:2.;s=v.x>0.?v.z:-v.z;}
else{depth=a.y;face=v.z>0.?1.:3.;s=v.z>0.?-v.x:v.x;}
float near=fire.w,h=v.y/depth;
if(depth<near*1.04||depth>${n(_)}||h<-${n(y)}||h>${n($)})return 1.;
vec2 uv=vec2(s/depth*${n(.5/J)}+.5,(h+${n(y)})*${n(1/(y+$))});
float ref=(${n(_)}/(${n(_)}-near))*(1.-near/(depth*.992-.012));

float turn=shadowNoise()*6.28318,open=(.0035+.0016*depth),sum=0.;
${Q}
  return sum*.2;
 }
 ${t?`

float bodyShade(vec3 p,vec3 fire){
float lit=1.;
vec3 to=fire-p;
float reach=length(to);
vec3 dir=to/reach;
for(int i=0;i<${z};i++){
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
`,Z=h.lights_fragment_begin.indexOf("#if ( NUM_POINT_LIGHTS > 0 )"),ee=h.lights_fragment_begin.indexOf("#if ( NUM_SPOT_LIGHTS > 0 )"),te="// fires done",fe=(t,s,g="1.")=>h.lights_fragment_begin.slice(0,Z)+`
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
#if UNROLLED_LOOP_INDEX < ${L}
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
	${te}
#endif
`+h.lights_fragment_begin.slice(ee).replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color *= moonGap;").replace("#if defined( RE_IndirectDiffuse )",`#if defined( RE_IndirectDiffuse )
vec3 heroGap = ${t} - heroGlow.xyz;
float heroNear = heroGlow.w * ${g} * exp( -dot( heroGap, heroGap ) * ${(1/7.5**2).toFixed(5)} );`).replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );",`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += heroNear * vec3( .82, .94, 1.12 );`),oe=h.shadowmap_pars_fragment.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),ie=h.shadowmap_pars_fragment.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),de=h.shadowmap_pars_fragment.slice(0,oe)+`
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
`+h.shadowmap_pars_fragment.slice(ie);export{z as B,L as F,ce as a,te as b,ne as c,se as f,fe as l,de as m};

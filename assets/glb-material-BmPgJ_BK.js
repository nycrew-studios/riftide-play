import{e as I,i as G,o as x,a as Q,f as P,h as w}from"./vesper-bridge-LAu5TH9p.js";import{c as $,b as A,A as Z,e as ee,i as oe,P as te,f as ae}from"./light-probes-sh-D6NrRq_x.js";import"./three.module-ThdhuBBd.js";import{C as y,a as b,ar as re,V as h,b as M,em as ie,l as N,f as H,eh as le}from"./three.core-ChG_Aowe.js";import{B as E}from"./biomes-CzvKR0kF.js";import{s as ne}from"./side-look-B9NofuRH.js";import{h as me,H as se}from"./impact-squash-CXn4Ttyv.js";import{m as ce,l as ue,F as fe,a as ge}from"./light-chunk-CQOmAVeu.js";function B(e,t){if(!t)return null;const o={weaponTint:new y(16777215),weaponGlow:new y(0)};return e.userData.vesperDye=o,a=>{a.uniforms.uWeaponTint={value:o.weaponTint},a.uniforms.uWeaponGlow={value:o.weaponGlow},a.vertexShader=`attribute vec4 _style; varying vec4 vCastStyle;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCastStyle = _style;`),a.fragmentShader=`varying vec4 vCastStyle; uniform vec3 uWeaponTint, uWeaponGlow;
`+a.fragmentShader.replace("#include <color_fragment>","").replace("#include <map_fragment>",`
diffuseColor.rgb = mix(diffuseColor.rgb, uWeaponTint, vCastStyle.r);
#include <map_fragment>
#include <color_fragment>
float braid = vCastStyle.g * uTeamStrength;
diffuseColor.rgb = mix(diffuseColor.rgb, uTeamTint, min(1., 1.4 * braid));
totalEmissiveRadiance = mix(totalEmissiveRadiance, uWeaponGlow, vCastStyle.r);
`).replace("#include <opaque_fragment>",`
outgoingLight += diffuseColor.rgb * vCastStyle.b * .62 + uTeamTint * braid * .62;
#include <opaque_fragment>
`)}}const de=`#include <clipping_planes_fragment>
if (uBodyFade < .999 && fract(52.982 * fract(dot(floor(gl_FragCoord.xy) + 5.588 * floor(uBodyFade * 97.), vec2(.06711, .005837)))) >= uBodyFade) discard;`,pe=`outgoingLight = mix(haze * .45, outgoingLight, smoothstep(.2, 1., uBodyFade));
#include <opaque_fragment>`;function ve(e,t){e.uniforms.uBodyFade=t.uBodyFade??={value:1},e.fragmentShader=`uniform float uBodyFade;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",de).replace("#include <opaque_fragment>",pe)}const p={first:.6,rise:.012,hold:.045,end:se},he={colour:[.93,.83,.74],power:.94},xe={colour:[1.25,.2,.15],power:.5},Ce=`if (uBodyFlash.a > 0.) {
float flashForm = clamp(dot(normal, vec3(-.3, .67, .68)) * .62 + .38, 0., 1.);
outgoingLight = mix(outgoingLight, uBodyFlash.rgb * mix(.12, 1., flashForm * flashForm), uBodyFlash.a);
}
#include <opaque_fragment>`;function Se(e,t){e.uniforms.uBodyFlash=t.uBodyFlash??={value:new b(1,1,1,0)},e.fragmentShader=`uniform vec4 uBodyFlash;
`+e.fragmentShader.replace("#include <opaque_fragment>",Ce)}const ye=e=>e*e*(3-2*e);function be(e){return!(e>=0)||e>=p.end?0:e<p.rise?p.first+(1-p.first)*(e/p.rise):e<p.hold?1:1-ye((e-p.hold)/(p.end-p.hold))}function Ao(e,t){if(!e?.uBodyFlash)return;const o=e.uBodyFlash.value,a=t.isHero||t.id===0,l=a?xe:he,m=((t.force??1)<1?.15:1)*be(me(t));o.set(...l.colour,l.power*m),!a&&m>0&&S.push({v:o,share:m})}const Le=e=>1/Math.max(1,e),S=[];function ko(){const e=Le(S.reduce((t,o)=>t+o.share,0));for(const t of S)t.v.w*=e;S.length=0}function _o({geometry:e,skeleton:t}){const{_style:o,skinIndex:a,skinWeight:l}=e.attributes,m=t.bones.map(u=>/^Cape(\d)_(\d)$/.exec(u.name)?.slice(1).map(Number)??null),f=new Uint8Array(o.count*2);for(let u=0;u<o.count;u++){let i=0,n=0,s=0;for(let r=0;r<4;r++){const g=m[a.getComponent(u,r)],d=l.getComponent(u,r);!g||!d||(i+=d,n+=d*g[0],s+=d*g[1])}o.setW(u,Math.min(1,i)),i&&(f[2*u]=Math.round(n/i/4*255),f[2*u+1]=Math.round(s/i/5*255))}e.setAttribute("capeAt",new re(f,2,!0))}const Te=`attribute vec2 capeAt;varying vec2 vCape;
`,we=`varying vec2 vCape;
float capeFold(vec2 c){
float open=.22+.78*smoothstep(.0,.9,c.y);
float a=c.x*31.+sin(c.y*2.6+c.x*5.)*.9,b=c.x*67.+2.1+sin(c.y*4.1+c.x*9.)*.7;
return open*(.0135*(.5+.5*sin(a))+.0042*open*(.5+.5*sin(b)));
}
`,O="smoothstep(.35,.85,vCastStyle.a)",Ae=`diffuseColor.rgb*=mix(1.,.42+capeFold(vCape)*46.,${O});`,ke=`
{
float fold=capeFold(vCape)*${O};
vec2 rise=vec2(dFdx(fold),dFdy(fold));
vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);
float det=dot(sx,r1)*faceDirection;
vec3 bent=abs(det)*normal-sign(det)*(rise.x*r1+rise.y*r2);
if(dot(bent,bent)>1e-18)normal=normalize(bent);
}`,_e={albedo:[.85,1.18,.99],rim:[.16,.28],sky:.4},Ee=`
  actorPlate = actorGilt = actorBlade = actorCloak = 0.;
  actorDye = 1.;`,Fe=`
vec3 geoN = normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
vec3 worldUpN = normalize(inverseTransformDirection(geoN, viewMatrix));
float up = worldUpN.y * .5 + .5;
float facing = abs(dot(geoN, normalize(vViewPosition)));
float edge = 1. - max(0., facing);
float key = dot(totalDiffuse, vec3(.27, .64, .09)) / (.022 + dot(diffuseColor.rgb, vec3(.27, .64, .09)));
float band = smoothstep(.16, .5, key);
vec3 coolTint = mix(vec3(1.), rampCoolCol, rampCool);

float matte = step(.001, uActorSkyFill);
vec3 paint = (outgoingLight - matte * .75 * totalSpecular) * mix(coolTint, rampWarmCol, band);

vec3 paintedBounce = diffuseColor.rgb * mix(coolTint, rampWarmCol, .35 + .45 * up) * (.18 + .18 * up);

float skyFill = uActorSkyFill * (.18 + 1.10 * up) * (1. - .18 * band);
float value = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
vec3 skyBounce = diffuseColor.rgb * inversesqrt(max(.055, value));
vec3 fill = actorSkyCol * skyFill * 3.3 * skyBounce;
paint += paintedBounce + fill;
paint = mix(paint, paint / (1. + paint * .28), smoothstep(.5, 1., key) * .55);
outgoingLight = mix(outgoingLight, paint, ramp);

float rimMask = smoothstep(.42, .92, edge);
outgoingLight += actorRimCol * rimMask * mix(uActorRim.x, uActorRim.y, band) * actorRim;
outgoingLight += uTeamTint * smoothstep(.58, .94, edge) * (.14 + .16 * band) * uTeamStrength;

float peak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
float excess = max(0., peak - .47);
outgoingLight *= mix(1., min(1., (.47 + .43 * excess / (.43 + excess)) / max(.001, peak)), matte);
float low = 1. - smoothstep(.32, 6.5, vGlbWorld.y);
float veil = (.2 + .8 * low) * smoothstep(2., 18.8, vViewPosition.z - veilOrigin);
outgoingLight = mix(outgoingLight, haze, veil * veilMul * .75);
#include <opaque_fragment>`,De={value:new h(1.75,.5,1.4)},Re={value:new M(.2,1)},F={light:{value:new h(.95,.8,1.4)},edge:{value:new b}},Ie=.45,Ge=1.25,Pe=1.4,$e=.66,Me=.6,Ne=.05,He=.4,Be=.15,c=e=>e.toFixed(3);function Oe(e,...t){for(const[o,a]of t){if(!e.includes(o))throw new Error("Diver finish: the shader has no "+o);e=e.replace(o,()=>a)}return e}const Ve=`uniform sampler2D uDiverMask;
float diverSkin, diverPale, diverHair;
`,ze=`
vec3 ownDye;
{
vec4 part = texture2D(uDiverMask, vMapUv);
actorPlate = actorBlade = actorCloak = 0.;
actorGilt = part.r;
actorDye = 0.;
diverSkin = part.b;
diverHair = smoothstep(.3, .45, part.g) * (1. - smoothstep(.55, .7, part.g));
ownDye = diffuseColor.rgb;
}`,We=`
diverPale = max(diverSkin, smoothstep(.16, .42, luma) * (1. - actorGilt));
lifted = mix(vec3(luma), lifted, .92);
lifted = mix(ownDye, lifted, mix(${c(Be)}, 1., actorGilt));
diffuseColor.rgb = mix(clamp(lifted, 0., 1.), ownDye, diverPale);`,Ue="roughnessFactor = mix(roughnessFactor, .42, actorGilt);",Ke=`
outgoingLight *= mix(1., mix(${c($e)}, 1.12, smoothstep(.06, 1., key)), max(diverPale, .5));
outgoingLight += diverSkin * diffuseColor.rgb * vec3(.175, .056, .028) * smoothstep(0., .5, key) *
(1. - smoothstep(.45, 1.1, key)) * dot(rampWarmCol, vec3(.333));
outgoingLight *= mix(1., mix(${c(Pe)}, ${c(Ge)}, diverSkin), diverPale);
outgoingLight += diverSkin * sky * dye * uActorSkyFill * (.3 + .7 * up);
vec3 toEye = normalize(vViewPosition);
outgoingLight *= 1. - .55 * diverSkin * smoothstep(.85, 1.05, 1. - dot(geoN, toEye));`,qe=.55,je=.95,Ye=1.8,Xe=`
vec3 lumaOf = vec3(.2126, .7152, .0722);
float over = dot(outgoingLight, lumaOf) / max(.004, dot(ownDye, lumaOf)) / mix(mix(${c(qe)}, ${c(Ye)}, diverHair), ${c(je)}, diverSkin);
outgoingLight *= mix(pow(1. + pow(over, 4.), ${c(-.85/4)}), 1., metal);`,D=.6,Je=.15,Qe=.12,Ze=.95,eo=1.3,oo=.55,to=`
float shine = dot(outgoingLight, lumaOf), load = ${c(D)} * pow(shine / max(.004, dot(ownDye, lumaOf)) / ${c(D)}, ${c(Je)});
  load *= mix(${c(Ze)}, ${c(eo)}, smoothstep(-.35, .75, (vec4(reflect(-toEye, normal), 0.) * viewMatrix).y)) * (1. - ${c(oo)} * (1. - abs(dot(normal, toEye))));
outgoingLight = mix(outgoingLight, mix(ownDye, outgoingLight * dot(ownDye, lumaOf) / max(.001, shine), ${c(Qe)}) * load, metal);`,ao=.88,ro=e=>Oe(e,["mix(sqrt(uActorLight.y), uActorLight.y, metal)",c(ao)],["* .5;","* mix(.5, .85, metal);"],[".45 * (1. - metal)","mix(.45 * (1. - metal), 1., diverSkin * smoothstep(.35, .85, edge))"],["lit - totalSpecular *","lit - mix(totalSpecular, vec3(dot(totalSpecular, vec3(.34, .42, .24))), mix(.5, .85, metal)) *"],["outgoingLight += rimLight",`float rimGray = dot(rimLight, vec3(.3333));
rimLight = mix(rimLight, rimGray * mix(cloth * mix(.3, 1., smoothstep(.02, .2, value)), vec3(1.), metal), .8);
rim *= mix(1., smoothstep(.6, 1., back) * smoothstep(-.1, .3, worldG.y), diverSkin);
outgoingLight += rimLight`],["smoothstep(.55, 1., edge) * uActorRim.x","smoothstep(.55, 1., edge) * uActorRim.x * metal"],["* (.45 + .55 * back)",`* (.2 + .8 * back) * mix(mix(${c(Ne)}, 1., max(metal * ${c(He)}, smoothstep(.09, .3, value) * (1. - metal))), ${c(Me)} * smoothstep(-.2, .35, worldG.y) * smoothstep(.0, .2, value), diverSkin)`],["float peak = max(",Ke+Xe+to+`
  float peak = max(`]),L={min:.72,max:.88,mapFloor:.56,cloth:.86},V=.26,z={metalness:.78,roughness:.4},W=.25,io={gamma:.82,gain:1.26,saturation:1.1},lo={albedo:Object.values(io),rim:[.35,2.6],sky:.075},no={value:new h(2.12,.8,3.2)},mo=[.2,.006,.008],U=new WeakMap;let T=null;function so(e){const t=e??I();if(t)return t;if(!T){const o=E.vesper.u,a=l=>({value:new h(...l)});T={ramp:{value:1},rampCool:{value:1},actorRim:{value:1},veilMul:{value:.36},veilOrigin:{value:0},rampCoolCol:a(o.rampCoolCol),rampWarmCol:a(o.rampWarmCol),actorRimCol:a(o.actorRimCol),actorSkyCol:a(o.actorSkyCol),haze:{value:new y(E.vesper.fog)},fireMap:{value:null},fireFx:{value:0},fireAt:{value:Array.from({length:fe},()=>new b)},heroGlow:{value:new b}}}return T}function k(e){return e.uTeamTint||(e.uTeamTint={value:new h}),e.uTeamStrength||(e.uTeamStrength={value:0}),e}const C=new y;function K(e,t,o=W){if(e){if(k(e),t==null){e.uTeamStrength.value=0;return}C.set(t),e.uTeamTint.value.set(C.r,C.g,C.b),e.uTeamStrength.value=o}}const q=`varying vec3 vGlbWorld;
`,co=`${ge(!1)}${q}uniform vec3 uActorLight;
uniform float ramp, rampCool, actorRim, veilMul, veilOrigin, uTeamStrength, uActorSkyFill, uSnow;
uniform vec3 rampCoolCol, rampWarmCol, actorRimCol, haze, uTeamTint, uActorAlbedo;
uniform vec2 uActorRim;
uniform vec3 actorSkyCol;
uniform vec3 capeDye;
uniform vec4 uSideCloth, uSideEdge;
float actorPlate, actorGilt, actorBlade, actorDye, actorCloak;
`,uo=`
{
vec3 raw = diffuseColor.rgb;
float hi = max(raw.r, max(raw.g, raw.b)), lo = min(raw.r, min(raw.g, raw.b));
float chroma = (hi - lo) / max(hi, .001);
float amber = smoothstep(.0, .12, (raw.r - raw.b) / max(hi, .001)) * step(raw.b, raw.g) * smoothstep(.55, .75, raw.g / max(raw.r, .001));
float bright = smoothstep(.045, .2, hi);
actorPlate = bright * (1. - smoothstep(.16, .36, chroma));
actorGilt = bright * amber * smoothstep(.16, .36, chroma);
actorDye = smoothstep(.3, .6, chroma) * (1. - amber);
actorBlade = actorCloak = 0.;
#ifdef CAST_STYLE
actorBlade = vCastStyle.r * (1. - actorGilt);

actorCloak = smoothstep(.35, .85, vCastStyle.a) * (1. - actorGilt);
actorPlate *= 1. - actorCloak;
diffuseColor.rgb = mix(diffuseColor.rgb, capeDye * (.3 + .7 * hi), actorCloak * (1. - smoothstep(.3, .62, chroma)) * step(.001, capeDye.r + capeDye.g + capeDye.b));

diffuseColor.rgb = mix(diffuseColor.rgb, uSideCloth.rgb * (.25 + 1.6 * hi), max(actorCloak, actorDye * (1. - actorBlade)) * uSideCloth.w);
#endif
}`,fo=`roughnessFactor = mix(max(roughnessFactor, ${L.cloth.toFixed(2)}), ${z.roughness.toFixed(2)}, max(actorPlate, actorGilt));`,j=`
vec3 geoN = normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
vec3 worldN = normalize((vec4(normal, 0.) * viewMatrix).xyz);
vec3 worldG = normalize((vec4(geoN, 0.) * viewMatrix).xyz);
float up = worldN.y * .5 + .5;
float edge = max(1. - abs(dot(geoN, normalize(vViewPosition))), 0.);
float metal = max(actorPlate, actorGilt);
float key = dot(totalDiffuse, vec3(.27, .64, .09)) / (.022 + dot(diffuseColor.rgb, vec3(.27, .64, .09)));
float band = smoothstep(.12, .55, key);
vec3 coolTint = mix(vec3(1.), rampCoolCol, rampCool);
float value = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));

float strength = dot(totalDiffuse / max(diffuseColor.rgb, vec3(.012)), vec3(.34, .42, .24));
float white = mix(mix(sqrt(uActorLight.y), uActorLight.y, metal), .97, actorCloak);
vec3 lit = outgoingLight + (diffuseColor.rgb * strength - totalDiffuse) * white;
lit += (vec3(dot(totalSpecular, vec3(.34, .42, .24))) - totalSpecular) * .5;

lit = max(lit - totalSpecular * mix(.45 * (1. - metal), .94, actorCloak), 0.);
vec3 paint = lit * uActorLight.x * mix(mix(coolTint, rampWarmCol, band), vec3(1.), white * white);

vec3 dye = diffuseColor.rgb * inversesqrt(max(.03, value));
vec3 sky = mix(actorSkyCol, vec3(dot(actorSkyCol, vec3(.3333))), .5);
paint += sky * dye * uActorSkyFill * (.12 + .88 * up * up) * mix(1., .72, metal);

paint += sky * (.35 * dye + .006) * (1. - metal) * pow(edge, 3.) * .3;

paint += diffuseColor.rgb * actorCloak * .27;
outgoingLight = mix(outgoingLight, paint, ramp);


outgoingLight *= mix(1., min(dot(outgoingLight, vec3(.3, .5, .2)) * .76, 1.6), actorBlade * uSnow);
float back = smoothstep(-.1, .85, dot(worldG, normalize(vec3(-.42, .5, -.76))));
float rim = smoothstep(.38, .95, edge) * back;

vec3 cloth = diffuseColor.rgb / max(.02, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)));
vec3 rimLight = mix(actorRimCol, dot(actorRimCol, vec3(.3333)) * .6 * cloth, actorCloak);
outgoingLight += rimLight * actorRim * (rim * uActorRim.y + smoothstep(.55, 1., edge) * uActorRim.x) * (.42 + 1.58 * metal);

outgoingLight += uTeamTint * smoothstep(.58, .94, edge) * (.10 + .14 * band) * uTeamStrength;
outgoingLight += uSideEdge.rgb * uSideEdge.w * smoothstep(.42, .9, edge) * (.45 + .55 * back);


float peak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
float knee = mix(.3, .62, max(metal, smoothstep(.2, .5, value))), room = mix(.34, .9, metal);
float excess = max(0., peak - knee);
outgoingLight *= min(1., (knee + room * excess / (room + excess)) / max(.001, peak));
float low = 1. - smoothstep(.32, 6.5, vGlbWorld.y);
float veil = (.2 + .8 * low) * smoothstep(2., 18.8, vViewPosition.z - veilOrigin);
outgoingLight = mix(outgoingLight, haze, veil * veilMul * .75);
#include <opaque_fragment>`,go=ro(j),po="diffuseColor.rgb = clamp(mix(vec3(luma), lifted, mix(.78, uActorAlbedo.z, actorDye)), 0., 1.);";function Y(e,t,o,a=null){U.set(e,t),A(e,o),k(o),ne(o);const l=!!t.finish,m=t.diver,f=l?_e:lo;o.uActorAlbedo??={value:new h(...f.albedo)},o.uActorRim??={value:new M(...f.rim)},o.uActorSkyFill??={value:f.sky},t.teamCol&&o.uTeamStrength.value===0&&K(o,t.teamCol,t.teamStrength);const u=l?t.finish(e):B(e,t.cast);return e.onBeforeCompile=i=>{const n=so(a),s=e.userData.ofDiver;Object.assign(i.uniforms,{ramp:n.ramp,rampCool:n.rampCool,rampCoolCol:n.rampCoolCol,rampWarmCol:n.rampWarmCol,actorRim:n.actorRim,actorRimCol:n.actorRimCol,actorSkyCol:n.actorSkyCol,haze:n.haze,veilMul:n.veilMul,veilOrigin:n.veilOrigin??{value:0},fireMap:n.fireMap,fireFx:n.fireFx,fireAt:n.fireAt,heroGlow:n.heroGlow,uActorAlbedo:o.uActorAlbedo,uActorRim:m||s?Re:o.uActorRim,uActorSkyFill:o.uActorSkyFill,uActorLight:m?De:s?F.light:no,...m?{uDiverMask:{value:m.mask}}:{},uSnow:n.frost??{value:0},capeDye:{value:new h(...t.rook?mo:[0,0,0])},uSideCloth:o.uSideCloth,uSideEdge:s?F.edge:o.uSideEdge,uTeamTint:o.uTeamTint,uTeamStrength:o.uTeamStrength}),t.cast&&((i.defines??={}).CAST_STYLE=""),i.vertexShader=q+(t.cast?Te:"")+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        ${t.cast?"vCape = capeAt;":""}
vGlbWorld = (vec4(mvPosition.xyz, 0.) * viewMatrix).xyz + cameraPosition;`),i.fragmentShader=co+(m?Ve:"")+(t.cast?we:"")+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          ${l?Ee:m?ze:uo}
{
vec3 lifted = pow(max(diffuseColor.rgb, vec3(1e-4)), vec3(uActorAlbedo.x)) * uActorAlbedo.y;
float luma = dot(lifted, vec3(.22, .7, .08));
${m?We:po}
          }
          ${t.cast?Ae:""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>${t.cast?ke:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor = clamp(roughnessFactor, ${L.mapFloor.toFixed(2)}, 1.);
          ${l?"":m?Ue:fo}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
          metalnessFactor = min(metalnessFactor, ${V.toFixed(2)});
          metalnessFactor = mix(metalnessFactor, ${z.metalness.toFixed(2)}, max(actorPlate, actorGilt));`).replace("#include <shadowmap_pars_fragment>",ce).replace("#include <lights_fragment_begin>",ue("vGlbWorld",!1,"uActorLight.z")).replace("#include <opaque_fragment>",l?Fe:m?go:j),u?.(i),Se(i,o),ve(i,o)},e}function R(e){return e?(e.colorSpace=H,e.anisotropy=4,e.needsUpdate=!0,e):null}function vo(e,t="hero",o=null,a=null){const l=R(e?.map??null),m=R(e?.emissiveMap??null),f=e?.roughnessMap??null,u=e?.metalnessMap??null,i=e?.normalMap??null,n=f?e?.roughness??1:Math.min(L.max,Math.max(L.min,e?.roughness??.8)),s=new ie({vertexColors:!!e?.vertexColors,color:e?.color?e.color.clone():16777215,map:l,normalMap:i,roughnessMap:f,metalnessMap:u,roughness:n,metalness:Math.min(V,e?.metalness??0),emissive:e?.emissive?e.emissive.clone():0,emissiveMap:m,emissiveIntensity:e?.emissiveIntensity??1,side:e?.side??N,transparent:!!e?.transparent,opacity:e?.opacity??1,alphaTest:e?.alphaTest??0,alphaToCoverage:e?.alphaToCoverage??!1});i&&e?.normalScale&&s.normalScale.copy(e.normalScale),e?.userData?.diver&&s.normalScale.setScalar(Ie);const r=!!(o&&(o.teamTrim!=null||o.teamColor!=null)),g={rook:t.startsWith("knight"),cast:!!e?.userData?.vesperCast,finish:e?.userData?.finish,diver:e?.userData?.diver,teamCol:r?o.teamTrim??o.teamColor:null,teamStrength:r?o.teamStrength??W:0,explicitUniforms:a},d=[l,i,f,u,m].map(_=>_?1:0).join("");s.customProgramCacheKey=()=>`vesper-glb/${g.finish?"creature":g.diver?"diver":g.cast?"cast":t}/${d}/${s.side}/${s.alphaTest>0?"cut":"solid"}`;const v=o?.lighting??$();return Y(s,g,v,a),v.materials.push(s),s}function ho(e,t){const o=U.get(e);if(!o)return null;const a=e.clone();return a.customProgramCacheKey=e.customProgramCacheKey,Y(a,o,t,o.explicitUniforms),t.materials.push(a),a}const X=new WeakMap;function J(e,t,o){const{ormMap:a,hasTeam:l,teamCol:m,teamStrength:f,isDungeon:u,isLavaDungeon:i,isIceDungeon:n}=t;X.set(e,t),A(e,o);const s=B(e,t.cast);return l&&(k(o),m&&K(o,m,f)),e.onBeforeCompile=r=>{r.uniforms.uProbeSH=o.uProbeSH,r.uniforms.uProbeOn=o.uProbeOn,r.uniforms.uHighlightColor=o.uHighlightColor??{value:new h(0,0,0)},r.uniforms.uHighlightAmt=o.uHighlightAmt??{value:0},ee(r.uniforms,o),r.vertexShader&&(r.vertexShader=oe(r.vertexShader)),r.fragmentShader=`uniform vec3 uHighlightColor;
uniform float uHighlightAmt;
`+te+ae+r.fragmentShader,a&&(r.uniforms.ormMap={value:a},r.fragmentShader=`uniform sampler2D ormMap;
`+r.fragmentShader),l&&(r.uniforms.uTeamTint=o.uTeamTint,r.uniforms.uTeamStrength=o.uTeamStrength,r.fragmentShader=`uniform vec3 uTeamTint;
uniform float uTeamStrength;
`+r.fragmentShader),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{
vec3 lifted = pow(max(diffuseColor.rgb, vec3(0.0001)), vec3(${t.wardrobe?"0.92":"0.76"})) * ${t.wardrobe?"1.03":"1.16"};
float alLum = dot(lifted, vec3(0.22, 0.70, 0.08));

diffuseColor.rgb = clamp(mix(vec3(alLum), lifted, ${t.wardrobe?"1.08":"1.32"}), 0.0, 1.35);
      }`),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 trueNormal = normal;
normal = normalize(mix(normal, normalize((viewMatrix * vec4(-0.25, 1.0, 0.16, 0.0)).xyz), ${t.wardrobe?"0.34":"0.78"}));`),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
vec3 N = inverseTransformDirection(trueNormal, viewMatrix);
vec3 V = vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z);
vec3 L = normalize(vec3(-17.0, 35.0, 11.0));
float up = N.y * 0.5 + 0.5;
float ndl = dot(N, L);

float key = smoothstep(-0.10, 0.10, ndl);
float core = smoothstep(-0.75, -0.45, ndl);
vec3 shadeTint = vec3(0.70, 0.68, 0.84);
vec3 base = outgoingLight * mix(shadeTint * mix(0.84, 1.0, core), vec3(1.12), key);
float baseLum = dot(base, vec3(0.22, 0.70, 0.08));
base = mix(vec3(baseLum), base, 1.16);
base *= 0.92 + 0.15 * up;
${a?"vec3 orm = texture2D(ormMap, vMapUv).rgb; float rough = clamp(orm.g, 0.40, 1.0); float metal = clamp(orm.b, 0.0, 1.0);":"float rough = 0.85; float metal = 0.12;"}
float fresnel = 1.0 - clamp(dot(N, V), 0.0, 1.0);
vec3 H = normalize(L + V);
float nh = max(0.0, dot(N, H));

float glossMask = 1.0 - smoothstep(0.55, 0.95, rough);
float glintAmt = smoothstep(0.86, 0.93, nh) * metal * (0.06 + 0.12 * glossMask);
vec3 specCol = mix(vec3(0.96, 0.94, 0.90), vec3(0.86, 0.93, 1.0), metal);
float rimAmt = smoothstep(0.62, 0.78, fresnel) * key * (0.08 + 0.06 * metal);
vec3 rimCol = vec3(0.62, 0.80, 1.0);
${l?`

rimCol = mix(rimCol, uTeamTint, 0.72 * uTeamStrength);
rimAmt = max(rimAmt, smoothstep(0.56, 0.80, fresnel) * (0.12 + 0.08 * key) * uTeamStrength);
base = mix(base, base * mix(vec3(1.0), uTeamTint * 1.25, 0.14 * uTeamStrength), 0.55);`:""}
if (uHighlightAmt > 0.0) {
rimCol = mix(rimCol, uHighlightColor * 1.2, clamp(uHighlightAmt, 0.0, 1.0));
rimAmt = max(rimAmt, smoothstep(0.44, 0.78, fresnel) * 0.90 * uHighlightAmt);
}
vec3 extra = specCol * glintAmt + rimCol * rimAmt;
float lit = clamp(baseLum * 4.0 + 0.30, 0.30, 1.0);
if (uHighlightAmt > 0.0) lit = max(lit, 0.85);

base *= mix(1.0, 0.78, smoothstep(0.80, 0.97, fresnel) * (1.0 - key * 0.6));

vec3 shIrr = evalProbeSH(N) * uProbeOn;
vec3 shUnder = shIrr * smoothstep(0.58, 0.86, fresnel) * max(0.0, -N.y) * 0.28;
${u?`
outgoingLight = base * 1.56 + diffuseColor.rgb * (vec3(0.04, 0.045, 0.055) + shIrr) + vec3(0.012, 0.020, 0.036) * up * uProbeOn + extra * lit * 0.80 + shUnder;`:P&&(i||n)?`
outgoingLight = base * ${w?"1.16":"1.46"} + diffuseColor.rgb * (${w?"vec3(0.03, 0.035, 0.04)":"vec3(0.04, 0.045, 0.055)"} + shIrr) + vec3(0.010, 0.016, 0.028) * up * uProbeOn + extra * lit * 0.80 + shUnder;`:`
outgoingLight = base * 1.15 + diffuseColor.rgb * (vec3(0.03, 0.035, 0.04) + shIrr) + extra * lit + shUnder * 0.6;`}

outgoingLight += evalPracticalLights(vWorldPos, N, V, diffuseColor.rgb);

float peak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
float over = max(0.0, peak - 0.86);
if (over > 0.0) outgoingLight *= 1.0 - over * over / ((over + 0.28) * peak);
#include <opaque_fragment>`),s?.(r)},e}function Eo(e,t="hero",o=null){if(G)return vo(e,t,o,I());const a=e?.map??null;a&&(a.colorSpace=H,a.anisotropy=4,a.needsUpdate=!0);const l=e?.roughnessMap??e?.metalnessMap??null,m=x.map==="dungeon",f=x.map==="lava_dungeon",u=x.map==="ice_dungeon",i=!!e?.userData?.vesperCast,n=i&&!!o?.wardrobe,s=i||o?.teamTrim!=null||o?.teamColor!=null,r=o?.teamTrim??o?.teamColor??null,g=s?o?.teamStrength??1:0,d=o?.lighting??$(),v=new le({color:16777215,vertexColors:!!e?.vertexColors,map:a,side:e?.side??N});return v.customProgramCacheKey=()=>`riftide-glb-v3/${n?"wardrobe":i?"vesper":t}/${x.map}/${Q?"v3":"v2"}/${P?"ink":"std"}/${w?"day":"night"}/${l?"orm":"flat"}/${s?"team":"solo"}/${v.side}/pl${Z}`,J(v,{cast:i,wardrobe:n,ormMap:l,hasTeam:s,teamCol:r,teamStrength:g,isDungeon:m,isLavaDungeon:f,isIceDungeon:u},d),d.materials.push(v),v}function Fo(e,t){const o=G?ho(e,t):null;if(o)return o;const a=e.clone();a.customProgramCacheKey=e.customProgramCacheKey;const l=X.get(e);return l?J(a,l,t):A(a,t),t.materials.push(a),a}export{Ao as a,K as b,Eo as c,Fo as d,_o as m,ko as s};

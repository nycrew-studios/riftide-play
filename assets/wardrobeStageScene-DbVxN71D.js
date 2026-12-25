import{undertoneOf as I,depthOf as V,LOOKS as p,UNDERTONES as j,GENDERS as O,genderOf as Z}from"./appearance-DQs1eqU7.js";import{F as X,P as J}from"./diverArt-ChTHju8p.js";import{V as ee,a as B,fp as te,f as Y,dr as se,d3 as k,cC as oe,cF as ae,bL as K,c as T,eX as re,W as ne,q as ie,ab as G,C as ce,b as le,S as fe,br as ue,az as de,eY as pe,O as me,cs as he,bG as ve,eK as ge}from"./three.core-ChG_Aowe.js";import{a as be,d as q}from"./light-probes-sh-D5N5g80Z.js";const xe={"outfit:vanguard":{name:"Charter Vanguard",story:"The armour of the charter divers.",rarity:"common"},"outfit:training":{name:"Training set",story:"A top and shorts for the yard.",rarity:"common"},"outfit:rift_runner":{name:"Rift Runner",story:"A light suit for fast work between rifts.",rarity:"common",placeholder:!0},"outfit:bell_diver":{name:"Bell Mariner",story:"A laced wool tunic, a hood and the cracked bell of a lost ship.",rarity:"common"},"outfit:lantern_wrap":{name:"Lantern Wrap",story:"Wraps and leather, with armour that comes off.",rarity:"common"}},ye={shoulder:"Shoulder guard",forearms:"Forearm guards",waist:"Waist guard",thigh:"Thigh guard",pouch:"Pouch",shins:"Shin guards",bun_cage:"Bun cage"},Xe={bun:"Needs a bun"},we={c01:"Marigold",c02:"Brick",c03:"Moss",c04:"Plum",c05:"Ash",c06:"Lagoon"},Fe={rook:"Rook",m_medium:"Medium",f_lean:"Lean",f_medium:"Medium",f_voluptuous:"Curvy",none:"None",mended_gold:"Mended gold",rift_crack:"Rift crack",row_of_tins:"Row of tins",last_dance:"Last dance",copper_eyes:"Copper eyes",rift_burst:"Rift burst",sail_stripes:"Sail stripes",blade_scar:"Blade scar",soot:"Diver's soot",night_band:"Night mask",half_eclipse:"Half eclipse",open_rift:"Open rift",black_gold:"Black and gold",grease_thumb:"Grease thumb",bone_clay:"Bone clay",field_paint:"Field paint",white_bandage:"White bandage",claw_scars:"Claw scars",light:"Light",full:"Full",straight:"Straight",soft:"Soft",arched:"Arched",bun:"Low bun",long:"Long",bob:"Bob",braid:"Braid",waves:"Short waves"},R={rose:"Rose",golden:"Golden"};function b(t,e){if(t==="skin_tone")return`${R[I(e)]} skin tone ${V(e)}`;if(t==="face")return`Face ${Number(e.replace(/\D/g,""))}`;const s=Fe[e];if(s)return s;const o=e.replace(/_/g," ");return o.charAt(0).toUpperCase()+o.slice(1)}const l={title:"Character",preview:"Developer preview",outfit:"Style",look:"Appearance",customize:"Customize",groups:{body:"Body",face:"Face",skin:"Skin",eyes:"Eyes and brows",hair:"Hair",style:"Face style"},genderLabel:"Gender",genders:{woman:"Woman",man:"Man"},freckles:"Freckles",categoriesLabel:"Category",categories:{body:"Body",face:"Face",skin:"Skin",eyes:"Eyes",hair:"Hair",style:"Face style",sets:"Outfit",pieces:"Pieces",colour:"Color"},outfits:"Outfits",trainingSet:"Training set",pieces:"Pieces",switchesOff:t=>`Switches off ${t.join(", ")}`,hidesHair:"Hides your hair",colour:"Color",randomize:"Randomize",level:t=>`Level ${t}`,notSaved:"Not saved",notOwned:"You do not own this outfit.",store:"Open Store",views:{face:"Face",body:"Body",raid:"Raid view"},viewsLabel:"View",turnLabel:"Turn the diver",turnHint:"Arrow keys turn",loading:"Loading",failed:"This part did not load.",retry:"Retry",busy:"You cannot change your diver while you are ready, in a queue or in a raid."},Ye={value:"This choice does not exist. Nothing was saved.",owned:"You do not own this outfit. Nothing was saved.",fit:"This outfit does not fit this body. Nothing was saved.",size:"The look is too large. Nothing was saved.",busy:l.busy,timeout:"No answer. The change is not saved.",store:"The change is not saved. Check browser storage."};function c(t,e,s){const o=document.createElement(t);return e&&(o.className=e),s!==void 0&&(o.textContent=s),o}function x(t,e){const s=c("button",t,e);return s.type="button",s}function y(t,e,s){const o=x(`creator__choice ${s}`);o.dataset.field=t,o.dataset.id=e;const a=b(t,e);return o.title=a,o.setAttribute("aria-label",a),o.setAttribute("aria-pressed","false"),o}function h(t,e){const s=c("div",`creator__row ${t}`);return s.setAttribute("role","group"),s.setAttribute("aria-label",e),s}function w(t){const e=s=>Math.round(255*(s<=.0031308?s*12.92:1.055*s**.4166666666666667-.055));return`rgb(${t.rgb.map(e).join(", ")})`}function E(t,e,s=p[t]){const o=h("creator__swatches",e);for(const a of s){const r=y(t,a.id,"creator__swatch");r.style.setProperty("--swatch",w(a)),o.append(r)}return o}function _e(){return j.map(t=>{const e=E("skin_tone",R[t],p.skin_tone.filter(o=>I(o.id)===t));e.classList.add("creator__tones");const s=c("div","creator__undertone");return s.append(c("p","creator__tonelabel",R[t]),e),s})}function F(t,e,s,o){const a=h(`creator__pictures creator__pictures--${o}`,s);for(const r of e){const i=y(t,r,"creator__picture"),n=c("img");n.alt="",i.append(n),a.append(i)}return a}function L(t,e){for(const s of t.querySelectorAll("[data-id]"))s.dataset.id!=="rook"&&s.append(c("span","creator__cardname",b(e,s.dataset.id)));return t}const $={straight:"M6 17 L17 14.5 L42 14",soft:"M6 18 C16 11 28 10 42 15",arched:"M6 20 C16 14 24 8 30 8 C34 9 38 12 42 16"};function ke(){const t=h("creator__brows",b("group","brows"));for(const{id:e}of p.brows){const s=y("brows",e,"creator__seg"),o=document.createElementNS("http://www.w3.org/2000/svg","svg");o.setAttribute("viewBox","0 0 48 28"),o.setAttribute("aria-hidden","true");const a=document.createElementNS("http://www.w3.org/2000/svg","path");a.setAttribute("d",$[e]??$.straight),o.append(a),s.append(o),t.append(s)}return t}function Se(){const t=h("creator__gender",l.genderLabel);for(const s of O){const o=x("creator__genderpick");o.dataset.gender=s,o.setAttribute("aria-pressed","false");const a=c("img");a.alt="";const r=c("span","creator__genderwords",l.genders[s]);o.append(a,r),t.append(o)}const e=O.map(s=>{const o=p.bodies.map(r=>r.id).filter(r=>Z(r)===s),a=F("body",o,l.genders[s],"body");return L(a,"body"),a.dataset.bodies=s,a});return[t,...e]}function g(t,e){const s=c("section","creator__group");s.dataset.group=t;const o=c("div","creator__grouphead");return o.append(c("h3","creator__grouptitle",l.groups[t])),s.append(o,...e),{element:s}}function Ke(){const t=h("creator__segs",l.freckles);t.append(c("span","creator__rowlabel",l.freckles));for(const{id:e}of p.freckles){const s=y("freckles",e,"creator__seg");s.textContent=b("freckles",e),t.append(s)}return{body:g("body",Se()),face:g("face",[F("face",p.face.map(e=>e.id),l.groups.face,"head")]),skin:g("skin",[..._e(),t]),eyes:g("eyes",[E("eyes",l.groups.eyes),ke()]),hair:g("hair",[L(F("hair",p.hair.map(e=>e.id),l.groups.hair,"head"),"hair"),E("hair_colour",l.groups.hair)]),style:g("style",[L(F("face_style",p.face_style.map(e=>e.id),l.groups.style,"head"),"face_style")])}}function Qe(){const t=new Map;for(const e of p.outfits){const s=xe[e.id],o=x("creator__choice creator__outfit");o.dataset.field="outfit",o.dataset.id=e.id,o.setAttribute("aria-pressed","false");const a=c("img");a.alt="";const r=c("span","creator__outfitwords");r.append(c("strong",void 0,s?.name??e.id)),o.append(a,r),t.set(e.id,{element:o,image:a})}return t}function N(...t){const e=c("div","creator__detailpart");return e.append(...t),e}function je(){const t=new Map;for(const e of p.outfits){if(!e.pieces?.length&&e.colours.length<2)continue;const s=c("section","creator__options");if(s.dataset.options=e.id,e.colours.length>1){const o=h("creator__colours",l.colour);for(const a of e.colours){const r=e.colour_rgb?.[a],i=[.2,.2,.2],[n,f]=[r?.leather??i,r?.fitting??i],u=y("outfit_colour",a,"creator__colour"),v=we[a]??b("colour",a);u.title=v,u.setAttribute("aria-label",v),u.style.setProperty("--swatch",w({rgb:r?.side??n})),u.style.setProperty("--swatch2",w({rgb:n})),u.style.setProperty("--swatch3",w({rgb:f})),o.append(u)}s.append(N(c("h4","creator__detaillabel",l.colour),o,c("p","creator__note creator__colourname")))}if(e.pieces?.length){const o=h("creator__pieces",l.pieces);for(const{id:a,needs_hair:r,hides_hair:i}of e.pieces){const n=x("creator__piece",ye[a]??b("piece",a));n.dataset.piece=a,n.setAttribute("aria-pressed","true"),r&&(n.dataset.needsHair=r.join(" ")),i&&n.setAttribute("aria-description",l.hidesHair),o.append(n)}s.append(N(c("h4","creator__detaillabel",l.pieces),o))}t.set(e.id,s)}return t}const Ce=[{id:"tree",label:"Skill tree"},{id:"levels",label:"Levels"}],Ze={id:"diver",label:"Diver"},Re='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M15 4 7 12l8 8"/></svg>';function Ee(t,e){const s=c("header","character-head"),o=x("character-back");return o.dataset.back="",o.setAttribute("aria-label","Back to Character"),o.innerHTML=Re,o.addEventListener("click",e),s.append(o,c("h2","character-head__title",t)),s}function Je(t,e){return Ee(Ce.find(({id:s})=>s===t).label,()=>e.diver())}const Q=`float an=atan(fsRest.x,fsRest.z-uFsDepth)*57.29578;
    vec2 q=vec2((an-uFsBox.x)/uFsBox.y,(fsRest.y-uFsBox.z)/uFsBox.w)`,Le=`${Q};
    float mask=uFsMask>.5?(1.-smoothstep(uFsEdge-.001,uFsEdge+.001,abs(fsRest.x))*step(1.585,fsRest.y)):step(0.,fsRest.z);
    float m=mask*step(abs(an),150.);
    fsInk(q,dFdx(q),dFdy(q),m*uFsAmount);
    if(uFsRecolor.a>.5)fsColor.rgb=uFsRecolor.rgb*fsColor.a;
    if(uFsPaint>.5){fsRough=max(fsRough,fsColor.a);fsEven=vec2(fsColor.a*.8,.35);}
    fsWorn=uFsWorn;
    fsGloss=max(fsGloss,fsColor.a*uFsGloss);
    float hh=uFsLum>.5?dot(fsColor.rgb,vec3(.3,.6,.1))*2.2:fsColor.a;
    vec2 slope=vec2(dFdx(hh),dFdy(hh))*uFsRelief;
    if(uFsRelief>0.){fsLift=1.;fsDx=slope.x;fsDy=slope.y;}`;function Me(){const t=`vec3 absorb=uFsBlue>.5?vec3(3.35,2.55,1.80):mix(vec3(2.75,2.30,1.75),vec3(2.85,2.36,1.95),smoothstep(.08,.3,fsSkin.g));
    fsSkin=fsSkin*exp(-absorb*uFsAmount*c.r)+(uFsBlue>.5?vec3(.0012,.0024,.0052):vec3(.0016,.0016,.0036))*c.r;fsEven=vec2(c.r,uFsSheen);fsGloss=c.r*.8;fsPeak=c.r;`,e=`float ear=max(smoothstep(.073,.076,abs(fsRest.x)),smoothstep(84.,88.,an))*step(1.585,fsRest.y);c.gb*=1.-ear;c.r*=1.-.45*ear;vec3 even=fsSkin;
    #ifdef USE_MAP
      even*=clamp(textureLod(map,vMapUv,5.).rgb/max(texture2D(map,vMapUv).rgb,vec3(.01)),.6,1.6);
    #endif
    float deepSkin=1.-smoothstep(.06,.26,dot(even,vec3(.3,.6,.1)));
    fsSkin*=mix(vec3(1.),mix(vec3(.87,.59,.57),vec3(.80,.60,.56),deepSkin),c.r);
    fsSkin=mix(fsSkin,mix(even*mix(vec3(.86,.58,.55),vec3(1.05,.82,.77),smoothstep(.3,.7,fsFbm(fsRest*130.))),even*mix(vec3(.92,.56,.52),vec3(1.30,.88,.80),smoothstep(.3,.7,fsFbm(fsRest*130.)))+vec3(.012,.003,.003),deepSkin),c.b*.82);
    fsEven=vec2(c.b,uFsSheen*(1.-.4*deepSkin)*smoothstep(.12,.55,abs(dot(normalize(fsRestN),vec3(sign(fsRest.x)*.8,0.,.6)))));fsLeaf=c.b;`,s=`float dp=smoothstep(.47,.27,c.g)*c.b,lp=smoothstep(.53,.68,c.g)*c.b;
    fsSkin*=mix(vec3(1.),vec3(.55,.32,.30),dp*.85);fsSkin=mix(fsSkin,even*mix(vec3(1.08,.80,.76),vec3(1.55,1.12,1.02),deepSkin)+vec3(.02,.008,.007),lp*.75);fsEven.y*=1.-.7*dp;`,o=`fsSkin*=mix(vec3(1.),vec3(.30,.21,.19),c.r*(1.-c.b));
    fsSkin=mix(fsSkin,vec3(.47,.42,.34)*mix(vec3(1.),vec3(.34,.27,.20),min(c.r*1.5,1.))*(.93+.14*fsFbm(fsRest*420.)),c.b);fsRough=max(fsRough,c.b);fsEven=vec2(c.b,.12);fsCloth=c.b;`,a="fsSkin*=exp(-vec3(.9,1.5,1.8)*c.r);",r="fsSkin=mix(fsSkin,vec3(.80,.43,.115),c.b*.97);fsMetal=max(fsMetal,c.b);fsLeaf=c.b;fsGold=c.b;",i=f=>`(textureGrad(faceMark,q+${f},qx,qy).g*m-c.g)*uFsTall`,n=f=>`(textureGrad(faceMark,q+${f}*1.5,qx*2.5,qy*2.5).g-textureGrad(faceMark,q-${f}*1.5,qx*2.5,qy*2.5).g)*m*(uFsTall/3.)`;return`${Q},qx=dFdx(q),qy=dFdy(q);
    if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){
      float mask=uFsMask>1.5?1.:uFsMask>.5?(1.-smoothstep(.0735,.0755,abs(fsRest.x))*step(1.585,fsRest.y)):step(0.,fsRest.z);
      float m=mask*step(abs(an),150.);vec4 c=textureGrad(faceMark,q,qx,qy)*m;
      if(uFsTall>0.){fsLift=m;
        if(uFsGilt>.5){fsDx=${n("qx")};fsDy=${n("qy")};}else{fsDx=${i("qx")};fsDy=${i("qy")};}}
      if(uFsTissue>2.5){${o}}
      else if(uFsTissue>1.5){${e}
        if(uFsCut>.5){${s}}}
      else if(uFsTissue>.5){${a}}
      else{${t}}
      if(uFsGilt>.5){${r}}}`}const Te=`vec3 p=fsRest;
  float big=fsFbm(p*vec3(17.,15.,17.)),mid=fsFbm(p*vec3(62.,44.,62.)+9.),st=fsFbm(p*vec3(230.,120.,230.)+4.),gr=fsNoise(p*1500.)*.55+fsNoise(p*760.)*.45,pore=1.;
  #ifdef USE_MAP
    pore=clamp(dot(texture2D(map,vMapUv).rgb,vec3(.3,.6,.1))/max(dot(textureLod(map,vMapUv,4.5).rgb,vec3(.3,.6,.1)),.01),.5,1.3);
  #endif
  float wipe=max(1.-length((vec3(abs(p.x)-.047,p.y-1.618,p.z-.075))/vec3(.027,.020,.04)),1.-length(vec3(p.x,p.y-1.622,p.z-.115)/vec3(.012,.026,.05)));
  float d=.50+.42*(smoothstep(.28,.72,big)-.5)+(mid-.5)*.42+(st-.5)*.34+(gr-.5)*.22+(1.-pore)*.75-.34*smoothstep(0.,.7,wipe);
  d+=.02*smoothstep(1.665,1.70,p.y)+.16*smoothstep(1.02,.86,p.y);
  float ed=(st-.5)*.006+(mid-.5)*.006;
  float gx=abs(p.x)-.0325,ey=p.y-1.654;float lens=length(vec2(gx,ey*1.06))-.0265+ed*.7;
  float strap=max(abs(ey-.001)-.0052+ed*.8,.05-abs(p.x));float br=max(abs(ey-.004)-.0035,abs(p.x)-.012);
  float g=min(min(lens,strap),br);if(p.y<1.6||p.z<-.03)g=1.;g=max(g,(.0-p.z+.004)*.35+(st-.5)*.004);
  float a=clamp(d+smoothstep(.010,.0,abs(g-.004))*.20,.05,.90);a=clamp(a*smoothstep(-.0022,.0044,g)+.07*gr,0.,.92)*uFsAmount;
  fsSkin=fsSkin*exp(-vec3(2.35,2.15,1.98)*a)+vec3(.004,.0036,.0034)*a;
  fsRough=max(fsRough,a);fsEven=vec2(min(a*1.25,1.),.22);`,Ae=`vec3 p=fsRest;float zz=step(.02,p.z),u=abs(p.x)-.034,dy=p.y-1.6555;
  float lipr=diffuseColor.r/max(diffuseColor.g,.004),lx=clamp(abs(p.x)/.0245,0.,1.),yt=1.5868+.0072*(1.-pow(lx,2.2))*(1.-.16*(1.-smoothstep(0.,.17,lx))),yb=1.5868-.0158*pow(1.-pow(lx,2.3),.72);
  float lip=smoothstep(-.0004,.0009,yt-p.y)*smoothstep(-.0004,.0012,p.y-yb)*(1.-smoothstep(.0225,.0248,abs(p.x)))*zz*mix(.35,1.,smoothstep(2.0,2.5,lipr));
  fsSkin=mix(fsSkin,uFsLip*(.6+dot(fsSkin,vec3(.3,.6,.1))*2.2),lip*.92);
  float up=length(vec2((u-.004)/.027,(dy-.004-max(u,0.)*.22)/.0135)),lo=length(vec2((u-.002)/.021,(dy+.004)/.0085));float a=max((1.-smoothstep(.35,1.08,up))*.93,(1.-smoothstep(.4,1.1,lo))*.72)*zz;a*=.9+.2*fsFbm(p*300.);
  vec3 wc=mix(vec3(.050,.006,.016),vec3(.17,.028,.050),smoothstep(.3,1.,up));fsSkin=mix(fsSkin,wc,clamp(a,0.,.95));`,Pe=`vec3 p=fsRest;float zz=step(.02,p.z),u=abs(p.x)-.034,dy=p.y-1.6555;
  float t=(u+.018)/.047;float lo=mix(-.0005,.0150,pow(clamp(t,0.,1.2),2.4)),hi=lo+.0175*smoothstep(-.05,.35,t)*pow(clamp(1.-t,0.,1.),.62);float in1=smoothstep(-.03,.08,t)*(1.-smoothstep(.98,1.0,t));
  float a=smoothstep(-.0012,.0006,dy-lo)*(1.-smoothstep(-.0045,.0012,dy-hi))*in1*zz;float sp=fsNoise(p*1900.);vec3 cc=mix(vec3(.50,.135,.032),vec3(.88,.36,.12),smoothstep(.45,.95,sp)*.7+.3*smoothstep(.2,.7,1.-abs(t-.45)*1.6));
  fsSkin=mix(fsSkin,cc,a*.93);fsMetal=max(fsMetal,a*.55);
  float gw=.0011+.0007*smoothstep(.4,.8,t)-.0014*smoothstep(.85,1.04,t);float g=(1.-smoothstep(gw,gw+.0006,abs(dy-lo+.0012)))*smoothstep(.36,.48,t)*(1.-smoothstep(1.0,1.04,t))*zz;float uu=(u+.016)/.036,lw=-.0068-.0022*sin(clamp(uu,0.,1.)*3.1416)+.0075*smoothstep(.45,1.1,uu);g=max(g,(1.-smoothstep(.0005,.0014,abs(dy-lw)))*smoothstep(.15,.4,uu)*(1.-smoothstep(1.,1.1,uu))*zz);fsSkin=mix(fsSkin,vec3(.022,.155,.118),g*.95);`,ze={face:Le,mark:Me(),copper:Pe,soot:Te,wine:Ae},De=`varying vec3 fsRest,fsRestN;
  uniform vec4 uFsBox,uFsRecolor;uniform vec3 uFsLip;
  uniform float uFsDepth,uFsMask,uFsEdge,uFsAmount,uFsPaint,uFsWorn,uFsGloss,uFsRelief,uFsLum,uFsBlue,uFsSheen,uFsTissue,uFsCut,uFsGilt,uFsTall;
  vec4 fsColor=vec4(0.);float fsWorn=0.,fsDx=0.,fsDy=0.,fsRough=0.,fsMetal=0.,fsLift=0.,fsGloss=0.,fsLeaf=0.,fsGold=0.,fsPeak=0.,fsCloth=0.;
  // The skin over the ink keeps its bright points, but not the grey veil round them. On large dark (blue-black) ink
  // the bright points must be few and strong, else the ink looks grey.
  vec3 fsTight(vec3 x){float l=dot(x,vec3(.333));return x*mix(1.,mix(2.6*l/(l+.022),6.4*l/(l+.21),uFsBlue),fsPeak);}vec2 fsEven=vec2(0.);
  float fsHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float fsNoise(vec3 x){x+=50.;vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(fsHash(i),fsHash(i+vec3(1,0,0)),f.x),mix(fsHash(i+vec3(0,1,0)),fsHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(fsHash(i+vec3(0,0,1)),fsHash(i+vec3(1,0,1)),f.x),mix(fsHash(i+vec3(0,1,1)),fsHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fsFbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*fsNoise(p);p=p*2.07+3.1;a*=.5;}return s/.9375;}`,Oe=new Set(["face","mark"]);function Be(t,{kind:e},s=!1){t.vertexShader=`varying vec3 fsRest,fsRestN;
${s?`attribute vec4 rest;varying float fsBare;
`:""}${t.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
fsRest=${s?"rest.xyz;fsBare=rest.w":"position"};fsRestN=normal;`);const o=`${s?`varying float fsBare;
`:""}${De}
  ${Oe.has(e)?`uniform sampler2D faceMark;
  void fsInk(vec2 q,vec2 a,vec2 b,float m){if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return;fsColor=textureGrad(faceMark,q,a,b)*m;}`:""}
`;t.fragmentShader=(o+t.fragmentShader).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      vec3 fsShineNear=reflectedLight.directSpecular,fsShineFar=reflectedLight.indirectSpecular;
      #ifdef USE_CLEARCOAT
        vec3 fsCoatNear=clearcoatSpecularDirect,fsCoatFar=clearcoatSpecularIndirect;
      #endif`).replace("vec3 totalDiffuse =",`vec3 fsMirror=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
      // What the gold sees: a dark room, a pale ceiling, 1 bright window and 1 narrow light at the other side.
      float fsRoom=.05+.55*smoothstep(-.05,.65,fsMirror.y)+9.*smoothstep(.80,.95,dot(fsMirror,vec3(.459,.549,.699)))+4.5*smoothstep(.88,.97,dot(fsMirror,vec3(-.80,.36,.48)));
      vec3 fsMetalFar=mix(vec3(1.),fsRoom*mix(vec3(1.),vec3(1.05,1.55,3.6),smoothstep(1.5,8.,fsRoom)),fsGold);
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect=mix(clearcoatSpecularDirect,fsTight(fsCoatNear)*fsEven.y,fsEven.x*(1.-fsMetal));clearcoatSpecularIndirect=mix(clearcoatSpecularIndirect,fsCoatFar*fsEven.y*.16,fsEven.x*(1.-fsMetal));
      #endif
      reflectedLight.directSpecular=mix(reflectedLight.directSpecular,fsTight(fsShineNear)*fsEven.y,fsEven.x);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,fsShineFar*fsEven.y*.16,fsEven.x);
      reflectedLight.directSpecular=mix(reflectedLight.directSpecular,fsShineNear*mix(1.+1.2*fsLeaf,1.,fsGold),fsMetal);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,fsShineFar*fsMetalFar,fsMetal);
// Gold: deep brown where it sees the dark, nearly white where it sees a light.
      vec3 fsAll=reflectedLight.directSpecular+reflectedLight.indirectSpecular;float fsLum=dot(fsAll,vec3(.3,.6,.1));
      vec3 fsShown=mix(vec3(1.,.50,.12),vec3(1.,.86,.56),smoothstep(.35,1.3,fsLum))*pow(fsLum,1.5)*2.1;
      reflectedLight.directSpecular=mix(reflectedLight.directSpecular,fsShown+vec3(.085,.036,.007),fsGold);reflectedLight.indirectSpecular*=1.-fsGold;
vec3 totalDiffuse =`).replace("#include <metalnessmap_fragment>",`${s?"vec3 fsPlain=diffuseColor.rgb;if(fsBare>.5)":""}{vec3 fsSkin=diffuseColor.rgb;
      {${ze[e]}}
      vec3 ic=fsColor.a>0.001?fsColor.rgb/fsColor.a:vec3(0.);float ia=pow(fsColor.a,.75)*.985;
      // Worn paint: the pores of the skin show through it, and it is thin in places.
      #ifdef USE_MAP
        if(fsWorn>0.&&fsColor.a>.001){float l0=dot(texture2D(map,vMapUv).rgb,vec3(.3,.6,.1)),l1=dot(texture2D(map,vMapUv,4.).rgb,vec3(.3,.6,.1)),dt=clamp(l0/max(l1,.001),.45,1.5);
          float n1=fsFbm(fsRest*vec3(260.,420.,260.)),n2=fsFbm(fsRest*70.+7.);ic*=mix(1.,pow(dt,1.7),fsWorn)*(1.+(n2-.5)*.38*fsWorn);
          ia*=1.-fsWorn*(.02+.30*smoothstep(.50,.76,n1)*smoothstep(.36,.62,n2)+.30*smoothstep(1.,.75,dt));ia*=mix(1.,smoothstep(0.,.3,fsColor.a),fsWorn);}
      #endif
      diffuseColor.rgb=mix(fsSkin,ic+fsSkin*.02,ia);
      roughnessFactor=mix(roughnessFactor,mix(.92,max(roughnessFactor,.62),step(.001,fsWorn)),fsRough);roughnessFactor=mix(roughnessFactor,.32,fsMetal);roughnessFactor=mix(roughnessFactor,.34,fsGloss);roughnessFactor=mix(roughnessFactor,.30,fsLeaf);roughnessFactor=mix(roughnessFactor,.22,fsGold);}
      #include <metalnessmap_fragment>
      metalnessFactor=max(metalnessFactor,fsMetal);`).replace("#include <emissivemap_fragment>",`normal=normalize(mix(normal,nonPerturbedNormal,max(fsGold,fsCloth)));
      if(fsLift>.001){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1);
        vec3 gr=sign(de)*(fsDx*.0010*r1+fsDy*.0010*r2);normal=normalize(abs(de)*normal-gr);
        #ifdef USE_CLEARCOAT
          clearcoatNormal=normal;
        #endif
      }
      #include <emissivemap_fragment>${s?`
totalEmissiveRadiance*=diffuseColor.rgb/max(fsPlain,vec3(.002));`:""}`)}const S={seam:1,scar:2,cloth:3};function Ge(){return{uFsBox:{value:new B},uFsDepth:{value:0},uFsMask:{value:0},uFsEdge:{value:0},uFsAmount:{value:1},uFsRecolor:{value:new B},uFsPaint:{value:0},uFsWorn:{value:0},uFsGloss:{value:0},uFsRelief:{value:0},uFsLum:{value:0},uFsBlue:{value:0},uFsSheen:{value:1},uFsTissue:{value:0},uFsCut:{value:0},uFsGilt:{value:0},uFsTall:{value:0},uFsLip:{value:new ee}}}function qe(t,e){const[s,o]=e.a??[0,1],[a,r]=e.y??[0,1];t.uFsBox.value.set(s,o-s,a,r-a),t.uFsDepth.value=e.z??0,t.uFsMask.value=e.neck?1:e.side?2:0,t.uFsEdge.value=e.edge??.0745,t.uFsAmount.value=e.amount??1;const[i,n,f]=e.recolor??[0,0,0];t.uFsRecolor.value.set(i,n,f,e.recolor?1:0),t.uFsPaint.value=e.paint?1:0,t.uFsWorn.value=e.worn??0,t.uFsGloss.value=e.gloss??0,t.uFsRelief.value=e.relief??0,t.uFsLum.value=e.lum?1:0,t.uFsBlue.value=e.blue?1:0,t.uFsSheen.value=e.sheen??(e.tissue==="scar"?3:1),t.uFsTissue.value=e.tissue==="cloth"?S.cloth:e.tissue==="scar"?S.scar:e.seam?S.seam:0,t.uFsCut.value=e.cut?1:0,t.uFsGilt.value=e.tissue==="gold"?1:0,t.uFsTall.value=e.tall??0;const[u,v,m]=e.lip??[.085,.01,.02];t.uFsLip.value.set(u,v,m)}const C=new Map;function $e(t,e){let s=C.get(t);return s||(s=new te().loadAsync(`${J}diver/marks/${t}.png`).then(o=>(e.kind!=="mark"&&(o.colorSpace=Y,o.premultiplyAlpha=!0),o.anisotropy=8,o)),s.catch(()=>C.delete(t)),C.set(t,s)),s}async function et(t,e){const s=X[t];if(!s)return null;const o=V(e),a=o>=(s.darkFrom??6)&&s.dark?"dark":o&&o<=3&&s.light?"light":"plain",r=a==="plain"?s:{...s,...s[a]};return{key:`${t}-${a}`,settings:r,picture:r.picture?await $e(r.file??t,r):null}}const A=new WeakMap,M=t=>t?`|face-style-${t.settings.kind}`:"";function Ne(t,e){const s={mark:null,picture:{value:null},values:Ge(),raid:e},o=t.onBeforeCompile,a=t.customProgramCacheKey.bind(t);return t.onBeforeCompile=(r,i)=>{o.call(t,r,i),Object.assign(r.uniforms,s.values,{faceMark:s.picture}),s.mark&&Be(r,s.mark.settings,s.raid)},t.customProgramCacheKey=()=>`${a()}${M(s.mark)}`,A.set(t,s),s}function H(t,e,s=!1){const o=A.get(t);if(!o&&!e)return;const a=o??Ne(t,s);if(a.mark?.key===e?.key)return;const r=M(a.mark);a.mark=e,a.picture.value=e?.picture??null,e&&qe(a.values,e.settings),M(e)!==r&&(t.needsUpdate=!0)}function He(){const t=new Map;for(const e of Object.values(X))(!t.has(e.kind)||e.body)&&t.set(e.kind,e);return[...t.values()].map(e=>({key:`ahead-${e.kind}`,settings:e,picture:null}))}function tt(t,e){const s=t.map(({material:o})=>A.get(o)?.mark??null);for(const o of He()){for(const{material:a,body:r}of t)H(a,!r||o.settings.body?o:null);e()}t.forEach(({material:o},a)=>H(o,s[a])),e()}const st=.72,ot={fovDeg:38,pitchDeg:-6.1,height:1,plateAspect:16/9,focusX:.5};function at(t){const e=new Float32Array(27);be(e,.36,.46,.66,.12,.1,.12),q(e,-.72,.22,.42,1,.62,.32,.8),q(e,.62,.5,-.6,.34,.86,1,.9);const s=.24;for(let o=0;o<9;o++)t.uProbeSH.value[o].set(e[o*3]*s,e[o*3+1]*s,e[o*3+2]*s);t.uProbeOn.value=1}function rt(t){const e=new se(10335456,1906720,.6),s=new k(16768180,2.8);s.position.set(-3.4,4.2,4.4);const o=new k(7336688,3.7);o.position.set(4.2,3.2,-3.4);const a=new k(11111423,3.2);a.position.set(-4.4,3.4,-3.2),t.add(e,s,o,a)}function nt(){const e=document.createElement("canvas");e.width=64,e.height=64;const s=e.getContext("2d");if(s){const n=s.createRadialGradient(32,32,2,32,32,32);n.addColorStop(0,"rgba(4, 6, 10, 0.86)"),n.addColorStop(.45,"rgba(4, 6, 10, 0.5)"),n.addColorStop(.78,"rgba(4, 6, 10, 0.14)"),n.addColorStop(1,"rgba(4, 6, 10, 0)"),s.fillStyle=n,s.fillRect(0,0,64,64)}const o=new oe(e);o.colorSpace=Y;const a=new ae(.62,28),r=new K({map:o,transparent:!0,depthWrite:!1,opacity:.94}),i=new T(a,r);return i.rotation.x=-Math.PI/2,i.renderOrder=2,{mesh:i,dispose(){a.dispose(),r.dispose(),o.dispose()}}}function it(){const t=new T(new re(.4,.42,48),new K({color:14068324,transparent:!0,opacity:.55,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.renderOrder=1,{mesh:t}}function ct(t,e){const s=Math.max(1,t),o=Math.max(1,e),a=new ne(s,o,{samples:4,minFilter:G,magFilter:G,format:ie,depthBuffer:!0,stencilBuffer:!1}),r={tActor:{value:a.texture},uPixel:{value:new le(1.6/s,1.6/o)},uInkColor:{value:new ce(329483)},uOpacity:{value:.6}},i=new fe({uniforms:r,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tActor;
      uniform vec2 uPixel;
      uniform vec3 uInkColor;
      uniform float uOpacity;
      void main() {
        vec4 actor = texture2D(tActor, vUv);
        float edge = 0.0;
        if (actor.a < 0.999) {
          for (int i = 0; i < 8; i++) {
            float a = float(i) * 0.78539816;
            vec2 dir = vec2(cos(a), sin(a));
            float weight = 0.78 + 0.26 * clamp(dot(dir, vec2(0.55, -0.83)) * 0.5 + 0.5, 0.0, 1.0);
            edge = max(edge, texture2D(tActor, vUv + uPixel * dir * weight).a * weight);
          }
        }
        vec4 acc = mix(vec4(0.0), vec4(uInkColor, 1.0), clamp(uOpacity * edge, 0.0, 1.0));
        vec3 lit = linearToOutputTexel(vec4(actor.rgb / max(0.001, actor.a), 1.0)).rgb;
        acc = mix(acc, vec4(lit, 1.0), actor.a);
        if (acc.a < 0.002) discard;
        gl_FragColor = vec4(acc.rgb / max(acc.a, 0.0001), acc.a);
      }
    `,transparent:!0,blending:ue,depthTest:!1,depthWrite:!1}),n=new de(2,2),f=new T(n,i);f.frustumCulled=!1;const u=new pe;u.add(f);const v=new me(-1,1,1,-1,0,1);return{target:a,resize(m,_,P){const z=Math.max(1,m),D=Math.max(1,_);a.setSize(z,D),r.uPixel.value.set(P/z,P/D)},composite(m){const _=m.autoClear;m.autoClear=!1,m.setRenderTarget(null),m.render(u,v),m.autoClear=_},dispose(){a.dispose(),n.dispose(),i.dispose()}}}const U=new ve(0,0,0,"YXZ"),W=new ge;function lt(t){const e={},s={};return t.traverse(o=>{o instanceof he&&(e[o.name]=o,s[o.name]=o.quaternion.clone())}),{bones:e,restQ:s,restPelvisY:e.pelvis?e.pelvis.position.y:0}}function d(t,e,s,o,a){const r=t.bones[e],i=t.restQ[e];!r||!i||(U.set(s,o,a,"YXZ"),W.setFromEuler(U),r.quaternion.copy(W).multiply(i))}function ft(t,e){const s=Math.sin(e*2.15),o=Math.sin(e*1.08),a=Math.cos(e*.72);t.bones.pelvis&&(t.bones.pelvis.position.y=t.restPelvisY+s*.008,d(t,"pelvis",s*.014,a*.016,o*.022)),d(t,"torso",-s*.032,a*.024,-o*.018),d(t,"head",s*.018,Math.sin(e*.62)*.042,-o*.012),d(t,"arm_sword",s*.024,0,-.025-s*.02),d(t,"arm_free",-s*.018,0,.025+s*.02),d(t,"upperarm_r",s*.022,0,-.022-s*.018),d(t,"upperarm_l",-s*.018,0,.022+s*.018),d(t,"leg_l",.035,.04,.028),d(t,"leg_r",-.035,-.04,-.028),t.bones.cape&&d(t,"cape",.065+Math.sin(e*1.75)*.048,a*.024,o*.032)}export{Ce as C,Ze as D,st as H,Xe as N,xe as O,ye as P,Ye as R,ot as S,l as T,rt as a,x as b,ft as c,nt as d,c as e,at as f,lt as g,Ke as h,Qe as i,je as j,Ee as k,et as l,Je as m,tt as n,b as o,H as p,ct as q,it as r};

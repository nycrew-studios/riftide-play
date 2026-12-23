import"./three.module-ThdhuBBd.js";import{a as r}from"./three.core-ChG_Aowe.js";const n={crimson:0,frost:2,hostile:3,friendly:4,steel:5},i=[[4.6,2.1,1.25],[5.4,3,.8],[2.2,4.2,5.4],[4.6,1.7,1.1],[1.9,3.7,5.4],[2.9,3.4,4.1]],c=[[1.75,.07,.035],[2.6,.52,.03],[.2,1.35,2.7],[1.9,.13,.06],[.14,.9,2.6],[.66,.86,1.2]],l=[[.33,.003,.011],[.6,.06,.004],[.014,.14,.46],[.38,.01,.01],[.01,.09,.42],[.07,.1,.16]],a=e=>`vec3[${e.length}](${e.map(o=>`vec3(${o.map(t=>t.toFixed(3)).join(",")})`).join(",")})`,u=`varying vec2 q;varying vec3 run;varying vec4 wear;
`,b=u+`
const vec3 CORE[${i.length}]=${a(i)};
const vec3 HOT[${c.length}]=${a(c)};
const vec3 BODY[${l.length}]=${a(l)};
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){
vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
void main(){
float ring=step(.5,wear.w)*step(wear.w,1.5),lance=step(1.5,wear.w);

vec2 at=clamp(q,0.,1.);
float s=mix(1.-at.x,.42,ring),v=mix(at.y,1.-abs(at.y*2.-1.),lance),dry=wear.x;
vec2 p=vec2(run.x,run.y+run.z*3.);
float lock=noise(vec2(p.x*.62+run.z*31.,p.y*7.)),hair=noise(vec2(p.x*1.7-run.z*13.,p.y*31.));
float fine=noise(vec2(p.x*4.6+run.z*3.,p.y*88.));
float brush=lock*.52+hair*.32+fine*.16;

float need=.08+.55*pow(s,1.25)+.36*pow(1.-v,1.7)+dry*1.02;
float wide=fwidth(brush)*.6;
float body=smoothstep(need-.05-wide,need+.15+wide,brush+.17);

body*=mix(smoothstep(0.,.02+.14*hair*lock,s),1.,ring);
float head=exp(-s*(7.+9.*dry))*(1.-ring);
float edge=smoothstep(.87,.965,v)*(1.-smoothstep(.988,1.,v)*(1.-lance));
edge*=(1.-smoothstep(.25,1.,s+dry*.85))*(.45+.55*smoothstep(.2,.6,hair));
float heat=clamp(head*1.05+edge*.6+smoothstep(.72,.97,v)*.4*(1.-s)-dry*.75,0.,1.);
int k=int(wear.z+.5);
vec3 light=BODY[k]*body*(.35+1.5*brush*brush)+HOT[k]*body*heat*(.35+.9*brush)
+CORE[k]*(edge*(.85-.6*dry)+body*head*smoothstep(.42,.75,brush)*.62*(1.-dry));
float cover=clamp(body*(.5+.42*lock)*(1.-dry*.6)+edge*.3,0.,.88);
if(cover+light.r+light.b<.004)discard;
gl_FragColor=vec4(light*wear.y,cover*min(wear.y,1.));
}`,d={squad:{cloth:[.008,.06,.24],edge:[.05,.36,1.1]},rival:{cloth:[.31,.005,.005],edge:[1.1,.05,.03]}},h={off:{body:0,ring:0,waves:0},on:{body:1,ring:1,waves:0},waves:{body:1,ring:1,waves:1}},y=new URLSearchParams(globalThis.location?.search??"").get("sides"),f={...h[y]??h.on};function m(e,o){return f.body&&o.isHero&&o.team!=null&&e?.p?.team!=null?o.team===e.p.team:null}let v=new Set;function x(e){v=new Set(f.waves?e.fighters.filter(o=>m(e,o)).map(o=>o.id):[])}const S=e=>v.has(e)?n.friendly:n.crimson;function O(e){return e.uSideCloth??={value:new r},e.uSideEdge??={value:new r},e}function E(e,o){if(!e?.uSideCloth)return;const{cloth:t,edge:p}=o===!1?d.rival:d.squad,s=o==null?0:1;e.uSideCloth.value.set(...t,s),e.uSideEdge.value.set(...p,s)}export{n as P,b as S,E as a,u as b,f as c,m as f,x as r,O as s,S as w};

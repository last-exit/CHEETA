#version 300 es
precision highp float; precision highp int;
uniform vec2 R; uniform vec3 ro, ta; uniform float fov, day; uniform vec2 shift;
uniform float hall; uniform sampler2D tMar, tFri, tRug, tCat, tChA, tBuck, tDoes, tIris, tTulip, tRose, tHya;
out vec4 O;
#define PI 3.14159265
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+17.7));}
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat2 M2=mat2(.8,.6,-.6,.8);
float fbm(vec2 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*vn(p);p=M2*p*2.03+3.1;a*=.5;}return s;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}

// the river, stepping down once in a waterfall
float rx(float z){return 9.*sin(z*.028+.6)+3.5*sin(z*.071);}
float rw(float z){return 2.6+.7*sin(z*.05)+max(0.,z-130.)*.02;}
const float ZF=20.;
float wlw(float z,float w){return 3.4*smoothstep(ZF-w,ZF+w*.75,z)+.004*max(z-ZF,0.);}
float wl(float z){return 3.4*smoothstep(ZF-.7,ZF+.5,z)+ .004*max(z-ZF,0.);}
const vec3 PA=vec3(19.,0.,66.); const float PR=-.42; float PY=5.6; const vec2 PB=vec2(19.+.4078*31.,66.+.9131*31.);
float terr(vec2 p,int oct){
  float d=abs(p.x-rx(p.y))-rw(p.y), L=wlw(p.y+(fbm(p*.5,2)-.5)*3.*smoothstep(-.3,2.,d),.7+max(d-1.5,0.)*.75);
  float hill=7.5*fbm(p*.026+4.,oct)-2.6;
  float bank=smoothstep(0.,16.,d);
  float h=L-1.3+smoothstep(-.9,.5,d)*1.75+bank*hill+max(d,0.)*.045;
  h+=.28*(fbm(p*.45,3)-.5)*smoothstep(0.,2.,d);
  float r=length(p-PA.xz); h=mix(PY,h,smoothstep(11.,21.,r)); h=mix(PY-.6,h,smoothstep(7.,15.,length(p-PB)));
  float far=smoothstep(130.,260.,p.y); h+=far*46.*pow(fbm(p*.011+9.,5),1.6);
  h+=9.*smoothstep(34.,90.,abs(p.x))*fbm(p*.03,3);
  return h;}
float ogive(vec2 p,float w,float s){ // cusped pointed arch, p.y from floor, s spring height
  vec2 q=vec2(abs(p.x),p.y-s); float body=max(q.x-w,q.y);
  vec2 c=vec2(-w*.55,0.); vec2 e=q-c; float a=atan(e.y,e.x);
  float r=w*1.58-.17*w*pow(abs(cos(a*5.2)),2.); float top=max(length(e)-r,-q.y-.3);
  return min(body,top);}
float dome(vec3 p,float r){ // bulbous
  float k=length(p.xz); float s=length(vec2(k,(p.y-r*.72)*.92))-r;
  float tip=max(k-.62*r*(1.-(p.y-r*1.25)/(r*1.15)),max(-(p.y-r*1.2),p.y-r*2.2))*.75;
  float d=smin(s,tip,r*.55); return max(d,-(p.y));}
float fin(vec3 p,float r){float k=length(p.xz);float d=max(k-.05*r,abs(p.y)-r*.75);d=min(d,length(p-vec3(0,-.2*r,0))-.17*r);d=min(d,length(p-vec3(0,.25*r,0))-.11*r);return d;}
float chh(vec3 p,float r){ // small domed kiosk
  vec3 q=vec3(abs(p.x),p.y,abs(p.z)); float d=length(q.xz-vec2(r*.8))-.1*r; d=max(d,abs(p.y-r*.8)-r*.8);
  float e=box(p-vec3(0,r*1.65,0)+vec3(0,.18*max(max(q.x,q.z)-r*.6,0.),0),vec3(r*1.35,r*.07,r*1.35))*.8;
  d=min(d,e); d=min(d,dome(p-vec3(0,r*1.72,0),r*.92)); d=min(d,box(p-vec3(0,.08,0),vec3(r*1.05,.1,r*1.05)));return d;}
vec2 mu(vec2 a,vec2 b){return a.x<b.x?a:b;}
// ids: 1 ground 2 water 3 marble 4 sandstone 5 gold 6 leaf 7 trunk 8 cypress 9 blossom 10 rock
vec2 pav(vec3 p){
  vec3 q=p-vec3(PA.x,PY,PA.z); q.xz=rot(PR)*q.xz; float bd=box(q-vec3(0,6,0),vec3(12,8,10)); if(bd>3.)return vec2(bd,3.);
  vec2 r=vec2(1e3,3.);
  float pl=box(q-vec3(0,.2,0),vec3(10.,1.1,8.)); 
  for(int i=0;i<4;i++){float f=float(i);pl=min(pl,box(q-vec3(0,-.55+f*.3-.1,-8.3-1.3+f*.32),vec3(2.4-.0*f,.42,.9)));}
  r=mu(r,vec2(pl,4.));
  vec3 c=q-vec3(0,1.3,0);
  float body=box(c-vec3(0,2.5,0),vec3(7.,2.5,4.8));
  float hol=box(c-vec3(0,2.2,0),vec3(6.5,2.35,4.3)); body=max(body,-hol);
  float cx=clamp(floor(c.x/2.6+.5),-2.,2.); vec2 a=vec2(c.x-cx*2.6,c.y); float w=abs(cx)<.5?1.12:.92;
  float ar=max(ogive(a,w,abs(cx)<.5?2.3:1.9),abs(c.z)-9.); body=max(body,-ar);
  float cz=clamp(floor(c.z/2.7+.5),-1.,1.); body=max(body,-max(ogive(vec2(c.z-cz*2.7,c.y),.92,1.9),abs(c.x)-9.));
  // raised frame round each arch
  body=min(body,max(abs(max(abs(a.x)-1.2,abs(c.y-2.05)-2.05))-.04,abs(abs(c.z)-4.82)-.05));
  vec3 e=abs(c); float ch=box(c-vec3(0,4.75,0)+vec3(0,.34*max(max(e.x-6.6,e.z-4.4),0.),0),vec3(8.1,.09,5.9))*.85; body=min(body,ch);
  body=min(body,max(box(c-vec3(0,5.45,0),vec3(7.,.42,4.8)),-box(c-vec3(0,5.6,0),vec3(6.75,.6,4.55))));
  // merlons
  body=min(body,max(max(abs(abs(c.z)-4.7)-.1,abs(c.x)-7.),length(vec2(mod(c.x,.7)-.35,(c.y-5.9)*.7))-.27));
  float dr=max(length(c.xz)-2.5,abs(c.y-5.9)-1.); body=min(body,dr);
  body=min(body,dome(c-vec3(0,6.8,0),2.75)); 
  vec3 k=vec3(abs(c.x)-5.7,c.y-5.25,abs(c.z)-3.6); body=min(body,chh(k,1.05));
  r=mu(r,vec2(body,3.));
  vec3 lp=vec3(abs(c.x)-3.2,c.y-3.25+hall*90.,c.z); r=mu(r,vec2(min(length(lp)-.24,max(length(lp.xz)-.02,abs(lp.y-.8)-.8)),11.));
  r=mu(r,vec2(min(fin(c-vec3(0,13.2,0),1.4),fin(k-vec3(0,3.95,0),.62)),5.));
  return r;}
float leafy(vec3 p,float r,float s){float l=length(p)-r;if(l>1.2)return l*.8;float n=vn3(p*2.3/r+s)*.48+vn3(p*5.5/r+s)*.3+vn3(p*6.5)*.2;return (l+r*(.40-.66*n))*.55;}
vec2 tree1(vec3 p,vec2 id,const float C){
  vec2 r=vec2(1e3,6.); vec2 h=h2(id); vec2 c=(id+.5)*C+(h-.5)*3.; float dc=length(p.xz-c); if(dc>6.5)return vec2(dc-5.6,6.); float d=abs(c.x-rx(c.y))-rw(c.y);
  float dens=smoothstep(.36,.60,fbm(c*.03+2.,3))+.12*step(40.,abs(c.x));
  if(d>4.2&&h1(id+3.3)<dens*.95&&length(c-PA.xz)>21.&&length(c-PB)>15.&&c.y>5.&&c.y<230.&&abs(dot(c-PA.xz,vec2(.9131,-.4078)))>5.5*step(length(c-PA.xz),52.)){
    float y=terr(c,3); vec3 q=p-vec3(c.x,y,c.y); float t=h1(id+9.1);
    if(t<.36){float H=6.5+4.*h.x; float k=length(q.xz); float u=clamp(q.y/H,0.,1.); float rr=1.15*pow(max(sin(PI*pow(u,.52)),0.),.75)*(1.-.25*u);
      float n=vn3(vec3(q.xz*3.,q.y*1.3))*.38+vn3(q*6.)*.2; r=vec2(max(k-rr*(.68+n),max(-q.y+.3,q.y-H))*.55,8.);}
    else{float s=1.7+1.1*h.y, H=s*1.6; float b=leafy(q-vec3(0,H,0),s*1.25,h.x*9.); b=min(b,leafy(q-vec3(s*.95,H*.84,.4),s*.9,h.y*7.)); b=min(b,leafy(q-vec3(-s*.9,H*.9,-.5),s*.85,3.)); b=min(b,leafy(q-vec3(.2,H*1.32,s*.4),s*.8,5.));
      r=vec2(b,t>.78?9.:6.); float k=length(q.xz-vec2(.25*sin(q.y*1.3),0.)); r=mu(r,vec2(max(k-.13*s-.1,q.y-H)*.8,7.));}}
  return r;}
vec2 trees(vec3 p,float g){
  vec2 r=vec2(1e3,6.); const float C=9.; vec2 b=floor(p.xz/C-.5);
  for(int i=0;i<2;i++)for(int j=0;j<2;j++)r=mu(r,tree1(p,b+vec2(i,j),C));
  r.x=min(r.x,4.5);
  // the cypress walk before the pavilion
  vec3 q=p-vec3(PA.x,PY,PA.z); q.xz=rot(PR)*q.xz; vec3 a=vec3(abs(q.x)-4.6,q.y,q.z+11.5); float iz=clamp(floor(-a.z/4.+.5),0.,2.); a.z+=iz*4.;
  if(length(a.xz)<3.5){float gy=0.;float H=6.4;float u=clamp((a.y-gy)/H,0.,1.);float rr=.95*pow(max(sin(PI*pow(u,.5)),0.),.75);
    r=mu(r,vec2(max(length(a.xz)-rr*(.74+vn3(vec3(p.xz*3.,p.y*1.4))*.4),max(-a.y,a.y-H))*.55,8.));} else r.x=min(r.x,length(a.xz)-3.);
  return r;}
vec2 rocks(vec3 p){float d=1e3;
  for(int i=0;i<9;i++){float f=float(i);vec2 h=h2(vec2(f,7.));float sd=mod(f,2.)*2.-1.;float z=ZF-3.5+h.x*7.;vec3 c=vec3(rx(z)+sd*(rw(z)+.9+h.y*2.6),wl(z)+.3+h.x*.9,z);
    vec3 q=p-c;q.xy=rot(f)*q.xy;float s=1.+1.1*h.y;float bb=length(p-c)-s*2.;if(bb>1.)d=min(d,bb);else d=min(d,(length(q*vec3(.8,1.25,1.))-s-.32*s*(vn3(q*1.1+f)-.45)-.16*vn3(q*3.)-.05*vn3(q*9.))*.55);}
  return vec2(d,10.);}
vec2 map(vec3 p){
  float g=terr(p.xz,4); vec2 r=vec2((p.y-g)*.62,1.);
  float d=abs(p.x-rx(p.z))-rw(p.z); float w=p.y-wl(p.z); if(d<1.)r=mu(r,vec2(w*(abs(p.z-ZF)<2.?.28:.9),2.));
  if(p.y<g+16.)r=mu(r,trees(p,g)); else r.x=min(r.x,p.y-g-13.);
  {vec3 q=p-vec3(PB.x,PY-.6,PB.y);q.xz=rot(PR)*q.xz;r=mu(r,vec2(min(box(q-vec3(0,.3,0),vec3(4.9,.5,2.1)),box(q-vec3(0,.02,0),vec3(5.5,.4,2.7))),4.));}
  r=mu(r,pav(p)); if(abs(p.z-ZF)<11.)r=mu(r,rocks(p)); else r.x=min(r.x,abs(p.z-ZF)-6.);
  return r;}
vec3 nor(vec3 p,float t){vec2 e=vec2(max(.004,.0011*t),0);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}
float sh(vec3 p,vec3 l){float r=1.,t=.12;for(int i=0;i<60;i++){float d=map(p+l*t).x;r=min(r,9.*d/t);t+=clamp(d,.08,2.5);if(r<.01||t>70.)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<6;i++){float h=.18*float(i)*float(i)*.6;o+=(h-map(p+n*h).x)*s;s*=.6;}return clamp(1.-.55*o,0.,1.);}
// four hours of one day
float nite(float a,float b){return smoothstep(a,b,day)*(1.-smoothstep(1.06,1.26,day));}
vec3 key(vec3 a,vec3 b,vec3 c,vec3 d){float x=day*3.;return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,mix(a,c,.5),min(x-3.,1.));}
vec3 L(){return normalize(key(vec3(-.62,.42,-.25),vec3(-.5,.72,-.42),vec3(-.80,.20,.30),vec3(.35,.62,.45)));}
vec3 sunC(){return key(vec3(1.35,1.02,.62),vec3(1.3,1.14,.82),vec3(1.5,.72,.36),vec3(.34,.46,.72));}
vec3 skyA(){return key(vec3(.25,.31,.29),vec3(.26,.34,.36),vec3(.30,.25,.36),vec3(.045,.07,.15));}
vec3 hor(){return key(vec3(.86,.66,.33),vec3(.78,.70,.44),vec3(.98,.50,.22),vec3(.12,.17,.28));}
vec3 zen(){return key(vec3(.13,.21,.21),vec3(.10,.21,.26),vec3(.30,.24,.38),vec3(.02,.035,.085));}
vec3 sky(vec3 d){float y=max(d.y,0.);vec3 c=mix(hor(),zen(),pow(clamp(y*1.9,0.,1.),.8));
  vec2 u=d.xz/(d.y+.16);vec2 q=u*.95+vec2(1.3,2.+day*.9);q+=.7*vec2(fbm(q*1.3,3),fbm(q*1.3+5.,3));float f=fbm(q*1.25,6);float cl=smoothstep(.42,.60,f)*smoothstep(.0,.12,d.y);
  vec3 lit=key(vec3(1.0,.86,.62),vec3(1.,.93,.78),vec3(1.05,.58,.40),vec3(.20,.25,.38));vec3 dk=key(vec3(.40,.33,.26),vec3(.36,.38,.37),vec3(.34,.18,.24),vec3(.06,.08,.15));
  c=mix(c,mix(dk,lit,smoothstep(-.06,.12,f-fbm(q*1.25+L().xz*.34,5)+.02)),cl*.9);
  float s=max(dot(d,L()),0.); c+=(1.-nite(.75,.9))*sunC()*(.28*pow(s,7.)+.45*pow(s,90.));
  if(day>.7){float n=nite(.72,.95);vec3 m=normalize(vec3(.20,.24,.93));float r=acos(clamp(dot(d,m),-1.,1.));c+=n*(vec3(1.,.93,.74)*smoothstep(.047,.042,r)*(.82+.3*vn(d.xy*90.))+vec3(.30,.34,.40)*exp(-r*7.)*.6);
    vec2 g=d.xy/abs(d.z)*46.;vec2 i=floor(g);vec2 o=h2(i);float st=step(.80,o.x)*smoothstep(.16,.03,length(fract(g)-.5-(o-.5)*.6));c+=n*st*vec3(1.,.9,.66)*.9*(1.-cl)*step(.08,d.y);}
  return c;}
struct H{float t;float id;};
H march(vec3 o,vec3 d,float tm,int st){float t=.05;float id=0.;for(int i=0;i<st;i++){vec2 m=map(o+d*t);if(m.x<.0009*t+.0006){id=m.y;break;}t+=m.x*.92;if(t>tm)break;}return H(t,t>tm?0.:id);}
vec3 alb(vec3 p,vec3 n,float id,float t){
  if(id<1.5){ // ground: moss, straw, bare earth; cut rock where it is steep
    float a=fbm(p.xz*.16,4),b=fbm(p.xz*.9+4.,4); vec3 g=mix(vec3(.070,.088,.026),vec3(.25,.215,.062),smoothstep(.3,.68,a)); g=mix(g,vec3(.42,.28,.10),.5*smoothstep(.52,.75,b));
    float s=smoothstep(.80,.58,n.y); vec3 rk=mix(vec3(.38,.23,.16),vec3(.60,.42,.33),vn(vec2(p.x*.6+p.z*.6,p.y*3.4))); g=mix(g,rk,s);
    float r=length(p.xz-PA.xz); g=mix(vec3(.62,.44,.30),g,smoothstep(10.8,11.6,r));
    // flowers sown in drifts
    if(t<60.){vec2 c=p.xz*3.1,i=floor(c);vec2 h=h2(i);float dr=smoothstep(.50,.66,fbm(p.xz*.13+20.,3));float k=smoothstep(.34,.2,length(fract(c)-.5-(h-.5)*.5))*step(h1(i+4.),dr*.75)*(1.-s)*step(11.8,r);
      vec3 fl=h.x<.28?vec3(.80,.16,.12):h.x<.5?vec3(.92,.62,.62):h.x<.72?vec3(.94,.84,.55):h.x<.86?vec3(.38,.30,.68):vec3(.95,.92,.84);g=mix(g,fl,k);}
    return g;}
  if(id<3.5){vec3 c=vec3(.86,.80,.69)*(.9+.14*fbm(p.xy*2.+p.z,4)); vec3 q=p-vec3(PA.x,PY+1.3,PA.z);q.xz=rot(PR)*q.xz;
    float cx=q.x-clamp(floor(q.x/2.6+.5),-2.,2.)*2.6; if(abs(n.y)<.4){bool fz=abs(n.x)>.0&&abs(dot(n.xz,vec2(.9131,-.4078)))>.7; float al=fz?q.z:q.x, per=fz?2.7:2.6; float m=(fract(al/per)-.5)*per; 
      if(q.y<3.95&&q.y>.35&&abs(m)<.27){vec2 u=vec2(m/.54+.5,-q.y/3.4);vec3 tx=pow(texture(tMar,vec2(u.x,fract(u.y))).rgb,vec3(2.2));c=mix(c,tx*1.15,.88);c*=.55+.45*smoothstep(.27,.235,abs(m));}
      if(q.y>4.1&&q.y<4.62&&abs(q.z)<4.6&&abs(q.x)<6.8){vec3 tx=pow(texture(tFri,vec2(fract(al/1.85),1.-(q.y-4.1)/.52)).rgb,vec3(2.2));c=tx*1.05;}}
    if(abs(q.y-5.42)<.2)c=mix(c,vec3(.70,.30,.18),.6*step(.5,fract(q.x*1.4+q.z*1.4)));
    if(q.y>6.7){float an=atan(q.z,q.x);c*=.93+.09*smoothstep(-.3,.6,cos(an*16.));} return c;}
  if(id<4.5){vec3 lq=p-vec3(PA.x,PY+1.3,PA.z);lq.xz=rot(PR)*lq.xz; if(box(lq,vec3(7.2,.3,5.))<0.&&n.y>.7){vec2 k=lq.xz*rot(.7854)*.9;float ck=step(0.,sin(k.x*PI)*sin(k.y*PI));return mix(vec3(.80,.73,.61),vec3(.23,.16,.13),ck);}
    vec3 c=mix(vec3(.55,.24,.15),vec3(.70,.36,.23),fbm(p.xz*1.3+p.y*2.,4));return c*(.82+.2*step(.06,fract(p.y*1.8)));}
  if(id<5.5)return vec3(.95,.66,.20); if(id>10.5)return vec3(.62,.40,.13);
  if(id<6.5){float a=vn3(p*.35),b=vn3(p*5.);return mix(mix(vec3(.040,.064,.026),vec3(.19,.185,.055),a),vec3(.46,.35,.10),.6*smoothstep(.5,.85,b));}
  if(id<7.5)return vec3(.24,.16,.10);
  if(id<8.5)return mix(vec3(.026,.050,.030),vec3(.105,.125,.050),vn3(p*4.));
  if(id<9.5){float b=vn3(p*4.5);return mix(vec3(.62,.32,.34),vec3(.96,.76,.72),smoothstep(.25,.75,b));}
  return mix(mix(vec3(.46,.30,.30),vec3(.74,.50,.42),vn(p.xy*1.1)),vec3(.42,.38,.48),.6*vn(p.zy*1.7));}
vec3 shade(vec3 p,vec3 d,vec3 n,float id,float t,bool full){
  vec3 l=L(),a=alb(p,n,id,t); float nl=max(dot(n,l),0.); if(id==6.||id==9.||id==8.)nl=mix(nl,.55+.45*dot(n,l),.45); float s=full?sh(p+n*.03,l):1.,o=full?ao(p,n):.8;
  vec3 c=a*(sunC()*nl*s*1.55+skyA()*mix(vec3(1.),vec3(1.5,1.02,.82),hall)*(.55+.45*n.y)*o*1.25+hor()*.16*max(dot(n,-l),0.)*o);
  if(id==6.||id==9.)c+=a*sunC()*.28*pow(max(dot(d,l),0.),3.)*o;
  if(id==11.)return mix(a*(.35+1.4*pow(max(dot(n,normalize(l-d)),0.),6.)),vec3(1.9,1.0,.34),nite(.45,.75));
  if(id==5.)c+=vec3(1.3,.95,.42)*pow(max(dot(reflect(d,n),l),0.),14.);
  if(id==3.)c+=a*vec3(.10,.07,.03)*o*(1.+hall*2.2);
  // lamps lit inside the pavilion as evening comes
  if(day>.55){float n2=nite(.5,.8);vec3 q=p-vec3(PA.x,PY+1.3,PA.z);q.xz=rot(PR)*q.xz;float ins=smoothstep(.15,-.2,box(q-vec3(0,2.2,0),vec3(6.55,2.4,4.35)));float r=length(q-vec3(clamp(q.x,-5.,5.),1.4,0));
    c+=n2*a*vec3(1.55,.74,.24)*(ins*.80/(1.+.09*r*r)+.9*exp(-max(length(q.xz)-6.,0.)*.42)*max(0.,.35+.65*max(-dot(n,normalize(vec3(q.x,0.,q.z))),n.y))*step(q.y,3.5));}
  return c;}
vec3 fog(vec3 c,vec3 d,float t){float f=1.-exp(-pow(t*.0060,1.5));vec3 h=mix(hor(),sky(normalize(vec3(d.x,.06,d.z))),.35);h=mix(h,vec3(dot(h,vec3(.3,.5,.2))),.15);return mix(c,h,f*.80);}
// painted and carved animals standing in the garden: centre foot, width, aspect, flip
vec4 bill(vec3 o,vec3 d,vec3 c,float w,float asp,float flip,int k,out float t){vec3 n=normalize(vec3(o.x-c.x,0.,o.z-c.z));t=dot(c-o,n)/dot(d,n);if(t<.1)return vec4(0);vec3 q=o+d*t-c;vec3 r=vec3(n.z,0.,-n.x);vec2 u=vec2(dot(q,r)/w*flip+.5,q.y/(w*asp));if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);u.y=1.-u.y;
  return k==0?texture(tCat,u):k==1?texture(tChA,u):k==2?texture(tBuck,u):k==3?texture(tDoes,u):k==4?texture(tIris,u):k==5?texture(tTulip,u):k==6?texture(tRose,u):texture(tHya,u);}
void main(){
  vec2 uv=(2.*(gl_FragCoord.xy+shift)-R)/R.y; vec3 f=normalize(ta-ro),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r); vec3 d=normalize(uv.x*r+uv.y*u+f/tan(fov*.5));
  H h=march(ro,d,420.,420); vec3 c=sky(d); float T=1e4;
  if(h.id>0.){vec3 p=ro+d*h.t;T=h.t;
    if(h.id==2.){ float fall=smoothstep(1.7,.2,abs(p.z-ZF+.1)); vec2 q=p.xz; float e=.05+.02*fall; vec2 w=vec2(q.x*1.3,q.y*.8); vec3 n=normalize(vec3(.09*(vn(w*3.)-vn(w*3.+vec2(.3,0))),.05,.09*(vn(w*3.)-vn(w*3.+vec2(0,.3))))*vec3(1.,1.,1.)+vec3(0,.12,0));
      vec3 rd=reflect(d,n); rd.y=abs(rd.y); H g=march(p+vec3(0,.05,0),rd,90.,110); vec3 rc=sky(rd); if(g.id>0.&&g.id!=2.){vec3 gp=p+rd*g.t;rc=fog(shade(gp,rd,nor(gp,g.t),g.id,g.t,false),rd,g.t);}
      float fr=.16+.84*pow(1.-max(dot(-d,n),0.),3.); vec3 deep=key(vec3(.060,.105,.085),vec3(.05,.125,.125),vec3(.20,.18,.24),vec3(.025,.045,.09)); c=mix(deep,rc,fr);
      float dd=rw(p.z)-abs(p.x-rx(p.z)); float foam=smoothstep(.62,.8,fbm(vec2(p.x*2.2,p.z*.55),4)+.25*smoothstep(.8,0.,dd)); foam=max(foam*.22,fall*smoothstep(.22,.62,fbm(vec2(p.x*4.2,p.y*.55),4))); foam=max(foam,smoothstep(5.,0.,ZF-p.z)*step(p.z,ZF)*(.2+.9*fbm(p.xz*1.7,4))*.8);
      float ss=sh(p+vec3(0,.1,0),L()); vec3 fc=vec3(.92,.92,.86)*(sunC()*.62*(.35+.65*ss)+skyA()*.9); c=mix(c,fc,clamp(foam,0.,.95)); c+=sunC()*pow(max(dot(reflect(d,n),L()),0.),60.)*.5*ss;}
    else c=shade(p,d,nor(p,h.t),h.id,h.t,true);
    c=fog(c,d,h.t);}
  // the statue, the hunt, and painted flowers planted along the way
  for(int i=0;i<30;i++){vec2 b;float w,as=CHA,fl=1.;int k=1;float fi=float(i);
    if(i==0){if(hall>.5)continue;b=PB;w=9.5;as=CATA;k=0;} else if(i==1){b=vec2(rx(33.)+6.2,32.);w=5.2;} else if(i==2){b=vec2(rx(37.)+10.8,36.);w=3.9;as=BUA;k=2;} else if(i==3){b=vec2(rx(41.)+15.2,40.);w=4.2;as=DOA;k=3;}
    else{vec2 h=h2(vec2(fi,3.7));k=4+int(mod(fi,4.));as=k==4?IRA:k==5?TUA:k==6?ROA:HYA;w=(1.5+.8*h.x)*(k==7?.62:1.);
      if(i<18){float z=-6.+fi*3.1+h.x*2.;float sd=h.y<.5?-1.:1.;b=vec2(rx(z)+sd*(rw(z)+1.+h.x*2.4),z);} else {float s=13.+(fi-18.)*1.5;if(i>=24)s=-12.-(fi-24.)*2.4;float sd=mod(floor(fi*.5),2.)*2.-1.;b=PA.xz-vec2(.4078,.9131)*s+vec2(.9131,-.4078)*sd*(2.6+h.y*1.2);} fl=h.y<.5?-1.:1.;}
    if(k>3&&length(b-vec2(rx(33.)+4.,29.))<6.5)continue;
    if(hall>.5&&i>=24)continue; if(length(b-ro.xz)<1.4)continue; vec2 to=b-ro.xz; vec2 dd=normalize(d.xz); if(abs(to.x*dd.y-to.y*dd.x)>w*.6||dot(to,dd)<0.)continue;
    vec3 C=vec3(b.x,terr(b,4)+(k==2?.35:k==3?.25:k==0?.45:-.05),b.y);float t;vec4 s=bill(ro,d,C,w,as,fl,k,t);
    if(s.a>.02&&t<T+.35){vec3 a=pow(s.rgb,vec3(2.2));float sd=sh(C+vec3(0,1.,0)+L()*.6,L());a*=(sunC()*(.30+.5*sd)+skyA()*.7)*(k==0?1.05:k<4?.62:.9);c=mix(c,fog(a,d,t),s.a);}}
  if(hall>.5){vec3 lo=ro-vec3(PA.x,PY+1.3,PA.z);lo.xz=rot(PR)*lo.xz;vec3 ld=d;ld.xz=rot(PR)*ld.xz;
    float t=(4.05-lo.z)/ld.z;vec3 q=lo+ld*t;vec2 u=vec2((q.x-1.45)/2.35,1.-(q.y-.12)/4.24);if(t>0.&&t<T+.3&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 s=texture(tRug,u);vec3 a=pow(s.rgb,vec3(2.2));float fo=.86+.16*sin(u.x*13.+sin(u.y*3.)*1.2)*smoothstep(0.,.5,u.y);c=mix(c,a*fo*(sunC()*.34+skyA()*.62),s.a);}
    float cw=4.6;vec3 cc=vec3(-1.6,.08,2.3);t=(cc.z-lo.z)/ld.z;q=lo+ld*t-cc;u=vec2(q.x/cw+.5,1.-q.y/(cw*CATA));if(t>0.&&t<T+.3&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 s=texture(tCat,u);c=mix(c,pow(s.rgb,vec3(2.2))*(sunC()*.50+skyA()*.75),s.a);}}
  c*=key(vec3(1.02),vec3(.92),vec3(1.05),vec3(1.25)); c=(c*(2.35*c+.05))/(c*(2.2*c+.62)+.13); c=pow(clamp(c,0.,1.),vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.45); c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.10); c*=vec3(1.02,.985,.93); O=vec4(c,1.);}

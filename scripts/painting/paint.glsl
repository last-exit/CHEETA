#version 300 es
precision highp float; uniform sampler2D A,B; uniform vec2 R; uniform int pass; uniform float rad, seed; out vec4 O;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 a(vec2 p){return texture(A,p/R).rgb;} vec4 b(vec2 p){return texture(B,p/R);}
void main(){vec2 p=gl_FragCoord.xy;
 if(pass==0){vec3 u=(-a(p+vec2(-1,-1))-2.*a(p+vec2(-1,0))-a(p+vec2(-1,1))+a(p+vec2(1,-1))+2.*a(p+vec2(1,0))+a(p+vec2(1,1)))/4.,v=(-a(p+vec2(-1,-1))-2.*a(p+vec2(0,-1))-a(p+vec2(1,-1))+a(p+vec2(-1,1))+2.*a(p+vec2(0,1))+a(p+vec2(1,1)))/4.;O=vec4(dot(u,u),dot(v,v),dot(u,v),1);return;}
 if(pass==1||pass==2){vec2 d=pass==1?vec2(1,0):vec2(0,1);vec4 s=vec4(0);float w=0.;for(int i=-9;i<=9;i++){float k=exp(-float(i*i)/40.);s+=k*texture(A,(p+d*float(i))/R);w+=k;}O=s/w;if(pass==2){float an=6.2*vn(p/340.+seed)+2.4*vn(p/120.+9.);vec2 v=vec2(cos(an),sin(an));O.xyz+=2.2e-4*vec3(v.x*v.x,v.y*v.y,v.x*v.y);}return;}
 vec3 g=b(p).xyz; float lam=.5*(g.x+g.y+sqrt((g.x-g.y)*(g.x-g.y)+4.*g.z*g.z)),l2=.5*(g.x+g.y-sqrt((g.x-g.y)*(g.x-g.y)+4.*g.z*g.z)); vec2 t=vec2(lam-g.x,-g.z); float an=lam+l2>1e-6?(lam-l2)/(lam+l2):0.; 
 t=length(t)>1e-6?normalize(t):vec2(0,1); 
 if(pass==3){ // anisotropic Kuwahara: flat dabs that follow form
  float al=(1.+an),ax=rad*al,ay=rad/al; float ph=atan(t.y,t.x); mat2 rt=mat2(cos(ph),-sin(ph),sin(ph),cos(ph)); vec4 m[8];vec3 s[8];for(int k=0;k<8;k++){m[k]=vec4(0);s[k]=vec3(0);} int L=int(ceil(rad*2.));
  for(int y=-L;y<=L;y++)for(int x=-L;x<=L;x++){vec2 o=vec2(x,y);vec2 q=rt*o/vec2(ax,ay);float rr=dot(q,q);if(rr>1.)continue;vec3 c=a(p+o);float e=exp(-3.*rr);float th=atan(q.y,q.x);for(int k=0;k<8;k++){float da=abs(mod(th-float(k)*.7853982+9.4247780,6.2831853)-3.1415927);float w=e*smoothstep(.9,.0,da);if(rr<.001)w=.125;m[k]+=vec4(c*w,w);s[k]+=c*c*w;}}
  vec4 o=vec4(0);for(int k=0;k<8;k++){vec3 c=m[k].rgb/max(m[k].w,1e-5);vec3 v=abs(s[k]/max(m[k].w,1e-5)-c*c);float sg=sqrt(v.r+v.g+v.b);float w=1./(1.+pow(110.*sg,7.));o+=vec4(c*w,w);}O=vec4(o.rgb/o.w,1.);return;}
 // pass 4: bristle relief along the stroke, canvas weave, warm varnish
 float n=0.,w=0.;vec2 q=p;vec2 dir=t;for(int i=0;i<14;i++){n+=vn(q*.62+seed);w+=1.;vec3 gg=b(q).xyz;float l=.5*(gg.x+gg.y+sqrt((gg.x-gg.y)*(gg.x-gg.y)+4.*gg.z*gg.z));vec2 tt=vec2(l-gg.x,-gg.z);tt=length(tt)>1e-6?normalize(tt):dir;if(dot(tt,dir)<0.)tt=-tt;dir=tt;q+=dir*1.6;}
 q=p;dir=-t;for(int i=0;i<14;i++){vec3 gg=b(q).xyz;float l=.5*(gg.x+gg.y+sqrt((gg.x-gg.y)*(gg.x-gg.y)+4.*gg.z*gg.z));vec2 tt=vec2(l-gg.x,-gg.z);tt=length(tt)>1e-6?normalize(tt):dir;if(dot(tt,dir)<0.)tt=-tt;dir=tt;q+=dir*1.6;n+=vn(q*.62+seed);w+=1.;}
 n=n/w-.5; vec3 c=a(p); vec3 bl=(a(p+vec2(1.5,0))+a(p-vec2(1.5,0))+a(p+vec2(0,1.5))+a(p-vec2(0,1.5)))*.25; c+=(c-bl)*.55;
 float lum=dot(c,vec3(.3,.59,.11)); c*=1.+n*mix(.26,.8,smoothstep(.0008,.012,lam))*(.55+.45*lum); c+=n*.02;
 float wv=.5+.25*(sin(p.x*2.1)*sign(sin(p.y*1.05))+sin(p.y*2.1)*sign(sin(p.x*1.05))); c*=.972+.045*wv; c=mix(c,c*vec3(1.05,1.0,.90)+vec3(.012,.008,0.),.7);
 vec2 e=p/R-.5; c*=1.-.32*dot(e,e)*1.6; O=vec4(clamp(c,0.,1.),1.);}

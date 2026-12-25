// Repaints the ground under each animal from nearby ground of the same painting (coarse-to-fine patch matching).
import fs from "node:fs"; import {read,png,crop,W,H} from "./lib.mjs";
const im=read("home.rgba",W,H); let seed=7; const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const J={ca:[[735,655,460,165],[690,600,560,250]],cb:[[720,930,440,165],[700,880,500,240]],bk:[[1310,480,370,205],[1300,440,420,260]]};
const half=l=>{const w=l.w>>1,h=l.h>>1,c=new Float32Array(w*h*3),k=new Uint8Array(w*h),b=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let q=0,s=[0,0,0],hole=0,bad=0;for(const[a,e]of[[0,0],[1,0],[0,1],[1,1]]){const i=(2*y+e)*l.w+2*x+a;hole|=l.k[i];bad|=l.b[i];if(!l.k[i]){q++;for(let z=0;z<3;z++)s[z]+=l.c[i*3+z]}}const i=y*w+x;k[i]=hole;b[i]=0;for(let z=0;z<3;z++)c[i*3+z]=q?s[z]/q:140;{const r=c[i*3],g=c[i*3+1],l=.3*r+.59*g+.11*c[i*3+2];if(!hole&&(l<144||r-g>4||l>205))b[i]=1}}return{w,h,c,k,b}};
const P=4;
for(const[n,[a,b]]of Object.entries(J)){if(process.argv[2]!==n)continue;const m=fs.readFileSync(n+"-mask.bin"),[bx,by,w,h]=b,v=crop(im,bx,by,w,h);
 const c=new Float32Array(w*h*3),k=new Uint8Array(w*h),bad=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++){for(let z=0;z<3;z++)c[i*3+z]=v.d[i*4+z];const r=c[i*3],g=c[i*3+1],l=.3*r+.59*g+.11*c[i*3+2];if(l<138||r-g>6||l>205)bad[i]=1}
 const R=n==="bk"?5:7;for(let y=0;y<a[3];y++)for(let x=0;x<a[2];x++)if(m[y*a[2]+x])for(let q=-R;q<=R;q++)for(let p=-R;p<=R;p++){if(p*p+q*q>R*R+4)continue;const X=x+a[0]-bx+p,Y=y+a[1]-by+q;if(X>=0&&Y>=0&&X<w&&Y<h)k[Y*w+X]=1}
 const L=[{w,h,c,k,b:bad}];while(L.length<5)L.push(half(L.at(-1)));let f=null;
 for(let li=L.length-1;li>=0;li--){const l=L[li],{w,h}=l,N=w*h;
  // a source patch is wholly outside the hole and on plain ground
  const ok=[];const src=new Uint8Array(N);const pr=li>2?1:li>1?2:P;for(let y=pr;y<h-pr;y++)for(let x=pr;x<w-pr;x++){let o=1;for(let q=-pr;q<=pr&&o;q++)for(let p=-pr;p<=pr;p++){const j=(y+q)*w+x+p;if(l.k[j]||l.b[j]){o=0;break}}if(o){src[y*w+x]=1;ok.push(y*w+x)}}
  if(!f&&ok.length<150)continue;
  const cur=l.c.slice(),nn=new Int32Array(N);const T=[];for(let i=0;i<N;i++)if(l.k[i])T.push(i);
  for(const i of T){const x=i%w,y=i/w|0;let s=-1;if(f){const X=Math.min(f.w-1,x>>1),Y=Math.min(f.h-1,y>>1),q=f.nn[Y*f.w+X];if(q){const sx=(q%f.w)*2+(x&1),sy=(q/f.w|0)*2+(y&1);if(sx<w&&sy<h&&src[sy*w+sx])s=sy*w+sx}for(let z=0;z<3;z++)cur[i*3+z]=f.cur[(Y*f.w+X)*3+z]}
   if(s<0)s=ok[rnd()*ok.length|0];nn[i]=s;if(!f)for(let z=0;z<3;z++)cur[i*3+z]=l.c[s*3+z]}
  if(!f){ // start from the colours around the hole
   for(let t=0;t<200;t++)for(const i of T){const x=i%w;for(let z=0;z<3;z++){let s=0,q=0;for(const j of[x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<N){s+=cur[j*3+z];q++}cur[i*3+z]=s/q}}}
  const dist=(i,s,best)=>{const x=i%w,y=i/w|0,sx=s%w,sy=s/w|0;let e=Math.abs(sy-y)*.6;let cnt=0;for(let q=-pr;q<=pr;q++){const Y=y+q;if(Y<0||Y>=h)continue;for(let p=-pr;p<=pr;p++){const X=x+p;if(X<0||X>=w)continue;const A=(Y*w+X)*3,B=((sy+q)*w+sx+p)*3,u=l.k[A/3]?1:3;const d0=cur[A]-l.c[B],d1=cur[A+1]-l.c[B+1],d2=cur[A+2]-l.c[B+2];e+=u*(d0*d0+d1*d1+d2*d2)/20;cnt+=u}if(e/60>best)return best+1}return e/cnt};
  for(let it=0;it<(li>1?10:5);it++){const D=new Float32Array(N);for(const i of T)D[i]=dist(i,nn[i],1e18);
   for(let sw=0;sw<4;sw++){const fw=sw%2===0,o=fw?-1:1;for(let t=0;t<T.length;t++){const i=T[fw?t:T.length-1-t],x=i%w;for(const j of[i+o,i+o*w]){if(j<0||j>=N||!l.k[j])continue;const s=nn[j]-(j-i);if(s>0&&s<N&&src[s]){const d=dist(i,s,D[i]);if(d<D[i]){D[i]=d;nn[i]=s}}}
     for(let r=Math.max(w,h);r>=1;r>>=1){const s0=nn[i],X=(s0%w)+((rnd()*2-1)*r|0),Y=(s0/w|0)+((rnd()*2-1)*r|0);if(X<0||Y<0||X>=w||Y>=h)continue;const s=Y*w+X;if(src[s]){const d=dist(i,s,D[i]);if(d<D[i]){D[i]=d;nn[i]=s}}}}}
   // rebuild: vote coarse levels, near-direct copy at the finest so the brushwork stays sharp
   const pv=li===0?1:pr,nx=cur.slice();for(const i of T){const x=i%w,y=i/w|0;let s=[0,0,0],q=0;for(let dy=-pv;dy<=pv;dy++)for(let dx=-pv;dx<=pv;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const j=Y*w+X;if(!l.k[j])continue;const S=nn[j]-dy*w-dx;const wt=Math.exp(-(dx*dx+dy*dy)/2)/(1+D[j]);for(let z=0;z<3;z++)s[z]+=wt*l.c[S*3+z];q+=wt}for(let z=0;z<3;z++)nx[i*3+z]=s[z]/q}
   cur.set(nx)}
  f={w,h,cur,nn}}
 // where the cheetah's tail crossed the keeper's coat, the coat runs on
 if(n==="cb"){const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[u,v]=p[j];if((b>y)!=(v>y)&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x+bx,Y=y+by,i=y*w+x;if(X>788||Y>1004)continue;const coat=inP([[738,987],[752,987],[773,983],[778,990],[782,1002],[738,1002]],X+.5,Y+.5);
   if(coat){const t=(Y-985)%8,q=1001+(t<4?t:7-t),j=(q-by)*w+Math.min(x,778-bx);k[i]=1;for(let z=0;z<3;z++)f.cur[i*3+z]=c[j*3+z]*.98}
   else if(k[i]&&(X<770||Y>1000)){const r=c[i*3],g=c[i*3+1];if(X<765||.3*r+.59*g<120){k[i]=0;for(let z=0;z<3;z++)f.cur[i*3+z]=c[i*3+z]}}}}
 // soft alpha: nothing but the repainted ground is laid over the painting
 const d=new Uint8Array(w*h*4),whole=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let s=0,q=0;for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++){const X=x+u,Y=y+v;if(X<0||Y<0||X>=w||Y>=h)continue;s+=k[Y*w+X];q++}for(let z=0;z<3;z++)d[i*4+z]=whole[i*4+z]=f.cur[i*3+z];d[i*4+3]=Math.min(255,s/q*300);whole[i*4+3]=255}
 png(n+"-ground.png",{w,h,d});png(n+"-ground-view.png",{w,h,d:whole});console.log(n,"ground at",bx,by,w,h)}

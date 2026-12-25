import fs from "node:fs"; import {read,png,crop,W,H} from "./lib.mjs";
const im=read("home.rgba",W,H);
const blurF=(a,w,h,r)=>{const t=new Float32Array(a.length),o=new Float32Array(a.length);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,k=0;for(let i=-r;i<=r;i++){const X=x+i;if(X<0||X>=w)continue;s+=a[y*w+X];k++}t[y*w+x]=s/k}for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,k=0;for(let i=-r;i<=r;i++){const Y=y+i;if(Y<0||Y>=h)continue;s+=t[Y*w+x];k++}o[y*w+x]=s/k}return o};
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[u,v]=p[j];if((b>y)!=(v>y)&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
// limits, in painting pixels
const POLY={ca:[[[745,718],[757,715],[768,711],[782,713],[795,717],[806,718],[803,729],[785,728],[770,725],[755,722]]],
bk:[[[1326,589],[1328,584],[1334,579],[1347,577],[1352,573],[1372,567],[1384,562],[1400,567],[1420,572],[1442,575],[1442,592],[1420,589],[1400,584],[1386,580],[1376,582],[1360,587],[1350,591],[1341,601],[1336,605],[1333,604],[1334,597],[1338,592],[1343,589]],
[[1476,597],[1484,597],[1485,622],[1479,621]],
[[1440,586],[1441,611],[1446,611],[1452,605],[1457,596],[1460,588]],
[[1598,490],[1601,494],[1604,501],[1611,507],[1618,517],[1612,523],[1610,512],[1603,507],[1601,500]],
[[1586,503],[1589,506],[1599,508],[1606,515],[1613,515],[1614,525],[1609,527],[1604,521],[1599,516],[1596,511],[1589,509]],
[[1585,597],[1588,589],[1601,586],[1606,598],[1611,611],[1617,621],[1614,632],[1611,645],[1605,645],[1603,635],[1605,629],[1609,631],[1607,618],[1600,594],[1589,595]],
[[1553,605],[1570,607],[1590,613],[1593,625],[1599,638],[1603,642],[1602,650],[1596,659],[1591,668],[1588,672],[1585,671],[1585,660],[1587,656],[1592,656],[1597,648],[1592,635],[1586,622],[1570,619],[1553,616]]]};
const A={ca:{box:[735,655,460,165],ok:null,add:[],t:6},
 cb:{box:[720,930,440,165],add:[],t:6},
 bk:{box:[1310,480,370,205],add:[],t:7}};
for(const [n,o] of Object.entries(A)){const[x0,y0,w,h]=o.box,c=crop(im,x0,y0,w,h),N=w*h;
 const rg=new Float32Array(N),lum=new Float32Array(N);for(let i=0;i<N;i++){const r=c.d[i*4],g=c.d[i*4+1],b=c.d[i*4+2];rg[i]=(r-g);lum[i]=.3*r+.59*g+.11*b}
 const srt=[...rg].sort((a,b)=>a-b),gm=srt[N*.3|0];
 let m=new Uint8Array(N);for(let i=0;i<N;i++){const r=c.d[i*4],g=c.d[i*4+1],b=c.d[i*4+2];const px=x0+i%w,py=y0+(i/w|0);
  let on=rg[i]>gm+o.t+4; if(n==="bk")on=on&&(lum[i]<150||lum[i]>188||rg[i]>gm+20)||(lum[i]<100&&rg[i]>gm+4);
  if(n==="cb"&&px<788&&py<1003)on=inP([[741,990],[755,988.5],[775,986],[789,978],[789,994],[775,999.5],[755,999.5],[741,997]],px+.5,py+.5);
  if(n==="cb"&&px<790&&py<1003&&on)on=true;
  if(n==='ca'&&px<800&&py<733)on=false;
  m[i]=on?1:0}
 for(const p of POLY[n]||[])for(let i=0;i<N;i++)if(inP(p,x0+i%w+.5,y0+(i/w|0)+.5))m[i]=1;
 // close by 1, largest component, fill holes
 const mor=(m,v)=>{const o=m.slice();for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(m[i]!==v&&(m[i-1]===v||m[i+1]===v||m[i-w]===v||m[i+w]===v))o[i]=v}return o};
 if(n!=='bk')m=mor(mor(m,1),0);
 const comp=(test)=>{const l=new Int32Array(N).fill(-1),S=[];for(let s=0;s<N;s++){if(l[s]>=0||!test(s))continue;const id=S.length,q=[s];l[s]=id;let k=0;while(q.length){const i=q.pop();k++;const x=i%w;for(const j of[x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<N&&l[j]<0&&test(j)){l[j]=id;q.push(j)}}S.push(k)}return{l,S}};
 let k=comp(i=>m[i]);const big=k.S.indexOf(Math.max(...k.S));for(let i=0;i<N;i++)m[i]=k.l[i]===big?1:0;
 k=comp(i=>!m[i]);for(let i=0;i<N;i++)if(!m[i]&&k.S[k.l[i]]<260)m[i]=1;
 let a=blurF(Float32Array.from(m),w,h,1);for(let i=0;i<N;i++)a[i]=Math.min(1,Math.max(0,(a[i]-.34)/.5));
 // edge colour comes from just inside the animal
 const col=Float32Array.from(c.d);let solid=Uint8Array.from(a,v=>v>.97);for(let p=0;p<4;p++){const s2=solid.slice();for(let i=0;i<N;i++){if(solid[i])continue;let s=[0,0,0],q=0;const x=i%w;for(const j of[x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<N&&solid[j]){for(let z=0;z<3;z++)s[z]+=col[j*4+z];q++}if(q){for(let z=0;z<3;z++)col[i*4+z]=s[z]/q*.6+col[i*4+z]*.4;s2[i]=1}}solid=s2}
 const d=new Uint8Array(N*4),v=new Uint8Array(N*4);for(let i=0;i<N;i++){for(let z=0;z<3;z++){d[i*4+z]=col[i*4+z];v[i*4+z]=col[i*4+z]*a[i]+[235,50,205][z]*(1-a[i])}d[i*4+3]=a[i]*255;v[i*4+3]=255}
 png(n+"-cut.png",{w,h,d});png(n+"-view.png",{w,h,d:v});fs.writeFileSync(n+"-mask.bin",m);console.log(n,gm,k.S.length)}

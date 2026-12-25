// The trees the cheetahs run behind: leaves by their dark green, trunks by outline.
import {read,png,crop,W,H} from "./lib.mjs";
const im=read("home.rgba",W,H),x0=1120,y0=440,w=610,h=700,c=crop(im,x0,y0,w,h);const st=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
for(let i=0;i<w*h;i++){const r=c.d[i*4],g=c.d[i*4+1],b=c.d[i*4+2],l=.3*r+.59*g+.11*b;let a=st(150,122,l)*(g-b>12||g>r?1:0);if(r-g>10)a=0;const X=x0+i%w,Y=y0+(i/w|0);if(Y>745&&Y<905&&!(l<128&&g-r>6&&g-b>25))a=0;if(X>1350&&Y>860)a=0;if(X>1412&&!(X>1632&&X<1722&&Y>565&&Y<690))a=0;if(X>1300&&X<1412&&Y>700)a=0;c.d[i*4+3]=a*255}

// only what belongs to a mass of leaves: thin ground lines and specks go
const al=Uint8Array.from({length:w*h},(_,i)=>c.d[i*4+3]>120?1:0),core=new Uint8Array(w*h);for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){let o=1;for(let q=-2;q<=2&&o;q++)for(let p=-2;p<=2;p++)if(!al[(y+q)*w+x+p]){o=0;break}core[y*w+x]=o}
const keep=new Uint8Array(w*h);for(let i=0;i<w*h;i++)if(core[i]){const x=i%w,y=i/w|0;for(let q=-10;q<=10;q++)for(let p=-10;p<=10;p++)if(p*p+q*q<=100&&x+p>=0&&x+p<w&&y+q>=0&&y+q<h)keep[(y+q)*w+x+p]=1}
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[u,v]=p[j];if((b>y)!=(v>y)&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
const TR=[[[580,103],[610,95],[605,120],[608,150],[598,200],[572,205],[578,170],[580,130]],[[518,402],[552,402],[545,440],[555,500],[507,503],[500,490],[512,470],[520,440]]].map(p=>p.map(([x,y])=>[x+690,y+560]));
for(let i=0;i<w*h;i++){const X=x0+i%w,Y=y0+(i/w|0),fern=X>1632||(X>1235&&X<1345&&Y>1000&&Y<1105);if(!fern&&!keep[i])c.d[i*4+3]=0;if((X<1176&&Y>655&&Y<810)||(X<1148&&Y>935&&Y<1070))c.d[i*4+3]=0;
 for(const p of TR){let q=0;for(const[a,b]of[[.25,.25],[.75,.25],[.25,.75],[.75,.75]])if(inP(p,X+a,Y+b))q++;if(q)c.d[i*4+3]=Math.max(c.d[i*4+3],q*63.75)}}
png("leaf.png",c);const v=new Uint8Array(w*h*4);for(let i=0;i<w*h;i++){const a=c.d[i*4+3]/255;for(let z=0;z<3;z++)v[i*4+z]=c.d[i*4+z]*a+[235,50,205][z]*(1-a);v[i*4+3]=255}png("leaf-view.png",{w,h,d:v});

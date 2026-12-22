"""The walk through the garden, and the still views. Writes the shot lists render.mjs paints."""
import math,json,sys
rx=lambda z:9*math.sin(z*.028+.6)+3.5*math.sin(z*.071)
F=(.4078,.9131); PA=(19,66)
ax=lambda s,o=0:(PA[0]-F[0]*s+F[1]*o,PA[1]-F[1]*s-F[0]*o)   # s metres in front of the pavilion
K=[ # progress, eye(x,y,z), look(x,y,z), fov, day
 (0.00,(rx(-12)+2.5,6.6,-13),(rx(24)+3,4.6,30),.92,0.00),
 (0.14,(rx(-2)+1.5,5.4,-3),(rx(26)+2.5,5.0,32),.92,0.05),
 (0.30,(rx(17)+.5,7.6,15),(rx(38)+8.5,5.8,38),.90,0.20),
 (0.42,(rx(26)+3.5,8.0,24),(ax(6)[0],9.2,ax(6)[1]),.90,0.36),
 (0.56,(ax(27)[0],8.6,ax(27)[1]),(ax(0)[0],10.4,ax(0)[1]),.92,0.62),
 (0.70,(ax(16.5)[0],8.4,ax(16.5)[1]),(ax(0)[0],10.0,ax(0)[1]),.95,0.92),
 (0.80,(ax(6.4)[0],8.9,ax(6.4)[1]),(ax(-12)[0],9.0,ax(-12)[1]),1.0,1.00),
 (0.89,(ax(-6.5)[0],8.9,ax(-6.5)[1]),(ax(-31)[0],7.4,ax(-31)[1]),.98,1.10),
 (1.00,(ax(-15.5)[0],7.3,ax(-15.5)[1]),(ax(-31)[0],7.6,ax(-31)[1]),.86,1.30)]
def flat(k): return list(k[1])+list(k[2])+[k[3],k[4]]
def at(t):
    X=[k[0] for k in K]; i=max(0,min(len(K)-2,next((j for j in range(len(K)-1) if t<=X[j+1]),len(K)-2)))
    P=[flat(k) for k in K]; h=X[i+1]-X[i]; u=(t-X[i])/h
    def m(j,c):
        if j==0: return (P[1][c]-P[0][c])/(X[1]-X[0])
        if j==len(K)-1: return 0
        a=(P[j][c]-P[j-1][c])/(X[j]-X[j-1]); b=(P[j+1][c]-P[j][c])/(X[j+1]-X[j]); 
        return 0 if a*b<=0 else 2*a*b/(a+b)   # monotone: no overshoot
    o=[]
    for c in range(8):
        a,b=P[i][c],P[i+1][c]; ma,mb=m(i,c)*h,m(i+1,c)*h
        o.append((2*u**3-3*u*u+1)*a+(u**3-2*u*u+u)*ma+(-2*u**3+3*u*u)*b+(u**3-u*u)*mb)
    return o
def shot(n,t,df=0):
    o=at(t); return dict(n=n,ro=o[:3],ta=o[3:6],fov=o[6]+df,day=o[7])
def W(x,y,z): return [PA[0]+F[0]*z+F[1]*x, 6.9+y, PA[1]+F[1]*z-F[0]*x]   # inside the hall
if __name__=="__main__":
    # three stretches, with more paintings where the walk covers more ground
    T=[a+(b-a)*i/(n-1) for a,b,n in [(0,.42,58),(.42,.80,52),(.80,1.0,42)] for i in range(n)]
    out={"wide":[shot("%03d"%i,t) for i,t in enumerate(T)],"tall":[shot("%03d"%i,t,.16) for i,t in enumerate(T)],
     "hall":[dict(n="hall",ro=W(-.6,1.75,-4.25),ta=W(.6,2.75,4),fov=1.1,day=.1,hall=1)],
     "hall-tall":[dict(n="hall-tall",ro=W(-1.3,1.7,-4.3),ta=W(-1.15,3.1,4),fov=1.4,day=.1,hall=1)],
     "meadow":[dict(n="meadow",ro=[rx(14)+4,9.4,14],ta=[rx(60)+9,7.6,62],fov=.50,day=.2)],
     "meadow-tall":[dict(n="meadow-tall",ro=[rx(14)+5,9.4,14],ta=[rx(60)+11.5,8.2,62],fov=.62,day=.2)],
     "valley":[dict(n="valley",ro=[rx(20)+5,15,16],ta=[rx(70)+9,10.6,80],fov=.62,day=.12)]}
    for k,v in out.items(): json.dump(v,open(k+".json","w"))

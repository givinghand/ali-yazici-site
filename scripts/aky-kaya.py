# Danışmanlık (AKY) sayfasının kaya yüzeyi görselleri: yükseklik haritası + ışık. Gerekenler: numpy, scipy, pillow.
# Kullanım: python3 scripts/aky-kaya.py 2400 1500 3 1 giris  (duvar: 1200 1500 11 .72, telefon: 900 1600 8 .62)
# Çıktılar -a / -b (iki ışık yönü) PNG; src/assets/aky altına AVIF olarak kaydedilir.
import numpy as np,sys
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as G, zoom, map_coordinates
from PIL import Image
def fbm(r,W,H,base,okt,g=.5):
    o=np.zeros((H,W),np.float32);a=1
    for i in range(okt):
        s=base/2**i
        if s<1.2:break
        n=r.standard_normal((int(H/s)+4,int(W/s)+4)).astype(np.float32)
        yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
        o+=a*map_coordinates(n,[yy/s+1,xx/s+1],order=3 if s>6 else 1,mode='nearest');a*=g
    return o
def yukseklik(W,H,seed,k=1.):
    r=np.random.default_rng(seed)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    h=np.zeros((H,W),np.float32)
    wx,wy=fbm(r,W,H,260*k,6),fbm(r,W,H,260*k,6)
    t=-.42;c,s=np.cos(t),np.sin(t)
    # (ölçek, yükseklik, eğim, büküm, uzama, komşu): komşu 1 = basamaklı kırık, >1 = yontulmuş kesintisiz yüzey
    for S,amp,tilt,wr,an,nb in [(560*k,150*k,.55,9*k,2.1,1),(300*k,120*k,.95,5*k,1.7,7),(120*k,34*k,.95,3*k,1.6,7),(46*k,7*k,.9,2*k,1.5,6),(17*k,1.3*k,.8,1*k,1.3,5)]:
        X=xx+wx*wr;Y=yy+wy*wr
        u=((X*c+Y*s)/an).ravel();v=(-X*s+Y*c).ravel()
        u0,u1,v0,v1=u.min()-S,u.max()+S,v.min()-S,v.max()+S
        n=int((u1-u0)*(v1-v0)/S**2)+4
        P=np.c_[r.uniform(u0,u1,n),r.uniform(v0,v1,n)]
        gu,gv=r.normal(0,tilt,n),r.normal(0,tilt,n);of=r.normal(0,.5 if nb==1 else .28,n)
        d,i=cKDTree(P).query(np.c_[u,v],k=nb,workers=4)
        if nb==1:i=i[:,None]
        q=np.full(u.shape,-1e9)
        for m in range(nb):
            e=i[:,m];q=np.maximum(q,of[e]+gu[e]*(u-P[e,0])/S+gv[e]*(v-P[e,1])/S-(0 if nb==1 else .9*((u-P[e,0])**2+(v-P[e,1])**2)/S**2*.35))
        h+=amp*q.reshape(H,W).astype(np.float32)
    h=G(h,.6*k)
    h+=fbm(r,W,H,60*k,7,.52)*1.5*k
    return h,r
def isikla(h,az,el,k=1.):
    H,W=h.shape
    gy,gx=np.gradient(h);n=1/np.sqrt(gx*gx+gy*gy+1)
    lx,ly,lz=np.cos(az)*np.cos(el),np.sin(az)*np.cos(el),np.sin(el)   # y aşağı
    d=np.clip((-gx*lx-gy*ly+lz)*n,0,None)
    # düşen gölge (yarı çözünürlükte)
    q=h[::2,::2];yy,xx=np.mgrid[0:q.shape[0],0:q.shape[1]].astype(np.float32);sh=np.ones_like(q);tan=np.tan(el)
    for st in np.geomspace(2,170*k,34):
        z=map_coordinates(q,[yy+st*np.sin(az),xx+st*np.cos(az)],order=1,mode='nearest')
        sh=np.minimum(sh,np.clip(1-(z-q-st*2*tan)/(2.+st*.12),0,1))
    sh=np.kron(sh,np.ones((2,2),np.float32))[:H,:W];sh=G(sh,1.2*k)
    return d*(.12+.88*sh)
def ao(h,k):
    a=np.ones_like(h)
    for s,w in [(4,.18),(16,.28),(48,.34),(130,.3)]:
        s*=k;a*=np.clip(1-w*np.clip((G(h,s)-h)/(s*.55),-.35,1.6),.12,1.2)
    return a
DUR=[(0,(20,2,5)),(.18,(56,5,12)),(.42,(112,11,20)),(.7,(152,17,26)),(1.0,(184,32,35)),(1.35,(212,66,56)),(1.8,(236,122,102))]
def renk(l):
    x=[a for a,_ in DUR];return np.stack([np.interp(l,x,[c[i] for _,c in DUR]) for i in range(3)],-1).astype(np.uint8)
def uret(W,H,seed,k,isik):
    h,r=yukseklik(W,H,seed,k);A=ao(h,k);alb=1+.07*fbm(r,W,H,300*k,7,.6);o=[]
    for az,el in isik:
        L=isikla(h,az,el,k);l=(L*1.02+.17)*A*alb;o.append(Image.fromarray(renk(l)))
    return o
if __name__=='__main__':
    W,H,seed,k=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4])
    a,b=uret(W,H,seed,k,[(np.radians(-140),np.radians(34)),(np.radians(-35),np.radians(30))])
    a.save(sys.argv[5]+'-a.png');b.save(sys.argv[5]+'-b.png')

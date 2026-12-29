# Danışmanlık (AKY) sayfasının kaya yüzeyi görselleri: yükseklik haritası + ışık. Gerekenler: numpy, scipy, pillow.
# Kullanım: python3 scripts/aky-kaya.py 2400 1500 3 1 giris  (telefon: 900 1600 8 .62) | duvar | plaket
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
def yukseklik(W,H,seed,k=1.,sakin=1.):   # sakin < 1: büyük kırıklar küçülür, yüzey düzleşir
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
        h+=amp*(sakin if S>100*k else 1)*q.reshape(H,W).astype(np.float32)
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
def icerde(poly,W,H,ss=3):
    from PIL import ImageDraw
    m=Image.new('L',(W*ss,H*ss));ImageDraw.Draw(m).polygon([(x*ss,y*ss) for x,y in poly],fill=255)
    return np.asarray(m.resize((W,H),Image.LANCZOS),np.float32)/255
def kir(a,b,r,n,s):   # iki nokta arasını düzensiz kırılan bir çizgiye çevirir
    t=np.sort(np.r_[0,(np.arange(1,n)+r.uniform(-.3,.3,n-1))/n,1]);p=np.outer(1-t,a)+np.outer(t,b)
    d=np.array([-(b[1]-a[1]),b[0]-a[0]])/(np.hypot(*(np.array(b)-a))+1e-6);p[1:-1]+=np.outer(r.uniform(-s,s,n-1),d);return p
def catlak(W,H,r,poly,n,boy,kal):   # kenarlardan içeri giren dallı ince çatlaklar (derinlik haritası)
    from PIL import ImageDraw
    m=Image.new('L',(W*2,H*2));D=ImageDraw.Draw(m)
    def cek(p,ac,b,w,dal):
        while b>0 and w>.35:
            ad=r.uniform(.05,.13)*boy;q=(p[0]+np.cos(ac)*ad,p[1]+np.sin(ac)*ad)
            D.line([(p[0]*2,p[1]*2),(q[0]*2,q[1]*2)],fill=255,width=max(1,int(round(w*2))))
            if dal and r.random()<.3:cek(q,ac+r.choice([-1,1])*r.uniform(.5,1.1),b*.5,w*.65,False)
            p=q;b-=ad;ac+=r.normal(0,.42);w*=.93
    c=np.mean(poly,0)
    for i in r.choice(len(poly),n,replace=False):
        p=poly[i];cek(tuple(p),np.arctan2(c[1]-p[1],(c[0]-p[0])*.6)+r.normal(0,.35),boy*r.uniform(.5,1),kal,True)
    return np.asarray(m.resize((W,H),Image.LANCZOS),np.float32)/255
ISIK=(np.radians(-125),np.radians(40))
def duvar(W=1300,H=1400,seed=11,k=.72,nt=6):
    """Konuların yanındaki duvar: ışığı ve kenar pahı hesaplanmış 6 tabaka + src/data/kaya-duvar.json kesim çizgileri."""
    import json
    from scipy.ndimage import distance_transform_edt as E
    r=np.random.default_rng(seed)
    def cizgi(y):return np.vstack([kir(np.array([0,(y+2.2)*H/100]),np.array([W,(y-2.6)*H/100]),r,13,.75*H/100)])
    L=[cizgi(8.5+88.5*i/nt) for i in range(nt+1)];L[0]=np.array([[0,-40],[W,-40]])
    h,_=yukseklik(W,H,seed+3,k,.2);T=np.full((H,W),-60.,np.float32);poly=[];UC=[];ara=.17*H/100
    for i in range(nt):
        s=[(5+r.uniform(0,7))*W/100 for _ in range(2)]
        ust,alt=L[i]+[0,ara],L[i+1]-[0,ara]
        def kes(c,x0):
            y=np.interp(x0,c[:,0],c[:,1]);return np.vstack([[x0,y],c[c[:,0]>x0+12]])
        ust,alt=kes(ust,s[0]),kes(alt,s[1])
        if i==0:ust[:,1]=-40
        sol=kir(alt[0],ust[0],r,6,1.5*W/100)[1:-1]
        p=np.vstack([ust,alt[::-1],sol]);poly.append(p);UC.append(alt[0][0])
        m=np.zeros((H+80,W+80),bool);q=icerde(p+[0,40],W,H+80,1)>.5;m[:,:W]=q;m[:,W:]=q[:,-1:]
        m[:40]|=m[40:41] if i==0 else False
        d=E(m)[40:-40,:W];ic=d>0
        # pah: kenarda dik, içeride düz; eni yer yer değişir
        en=11+5*np.clip(fbm(np.random.default_rng(90+i),W,H,60,4),-1.2,1.6);b=20*(1-np.exp(-d/en))
        yy,xx=np.mgrid[0:H,0:W];T=np.where(ic,b+h*.62+r.uniform(-.03,.03)*(xx-W/2)+r.uniform(-.02,.05)*(yy-p[:,1].mean()),T)
    T=T.astype(np.float32);A=ao(T,k)
    for i,p in enumerate(poly):A*=1-.55*catlak(W,H,np.random.default_rng(200+i),p,3,170,2.2)
    Image.fromarray(renk((isikla(T,*ISIK,k)*.98+.2)*A)).save('duvar.png')
    # koyu dip: aralıklarda tabakaların ucuna kadar gelir, tabaka ortalarında geride kalır
    dip=[[.17*W,0],[W,0]]+[[x,y-.012*H] for x,y in L[-1][::-1] if x>.17*W]+[[.17*W,.93*H]]
    for i in range(nt-1,0,-1):
        x=max(poly[i][0][0],UC[i-1])+.006*W;y=float(np.interp(x,L[i][:,0],L[i][:,1]))
        dip+=[[.17*W,y+.03*H],[x,y+.004*H],[x,y-.004*H],[.17*W,y-.03*H]]
    json.dump({'yazi':[[round(float(np.interp(W*.45,L[i][:,0],L[i][:,1]))/H*100 if i else 8.5,1),round(float(np.interp(W*.45,L[i+1][:,0],L[i+1][:,1]))/H*100,1)] for i in range(nt)],'tabaka':[', '.join(f'{x/W*100:.1f}% {max(-2,y/H*100):.1f}%' for x,y in p) for p in poly],
      'dip':', '.join(f'{x/W*100:.1f}% {y/H*100:.1f}%' for x,y in dip)},open('kaya-duvar.json','w'),indent=1)
ACIK=[(0,(92,40,38)),(.2,(140,92,86)),(.45,(198,166,158)),(.8,(238,220,214)),(1.2,(255,246,242)),(1.6,(255,255,255))]
def plaket(ad,W,H,seed,acik=False,n=(6,2),c=5):
    """Logo, menü sekmesi ve düğme zemini: çok köşeli, pahlı, çatlaklı taş (saydam kenarlı PNG)."""
    global DUR
    from scipy.ndimage import distance_transform_edt as E
    r=np.random.default_rng(seed);m=H*.045;g=H*.105
    K=[np.array(x,float) for x in [(m+g*1.3,m+g*.5),(W-m-g*1.6,m),(W-m,m+g*1.5),(W-m-g*.4,H-m-g*1.7),(W-m-g*2,H-m),(m+g*1.8,H-m-g*.2),(m,H-m-g*2),(m+g*.4,m+g*2)]]
    P=[]
    for i in range(8):
        a,b=K[i],K[(i+1)%8];uz=np.hypot(*(b-a));t=n[0] if uz>W*.45 else n[1] if uz>H*.3 else 1
        P.append(kir(a,b,r,t,g*(1 if uz>H*.3 else .3))[:-1])
    P=np.vstack(P)
    # Çentikler yazıya girmez: uzun kenarlarda en çok yüksekliğin %11'i, kısa kenarlarda %17'si kadar içeri
    uzun=(P[:,0]>H*.34)&(P[:,0]<W-H*.34);ust=P[:,1]<H/2;u=H*.11;v=H*.17
    P[uzun&ust,1]=np.minimum(P[uzun&ust,1],u*(.75+.25*r.random((uzun&ust).sum())));P[uzun&~ust,1]=np.maximum(P[uzun&~ust,1],H-u*(.75+.25*r.random((uzun&~ust).sum())))
    kisa=(P[:,1]>H*.24)&(P[:,1]<H*.76);sol=P[:,0]<W/2
    P[kisa&sol,0]=np.minimum(P[kisa&sol,0],v);P[kisa&~sol,0]=np.maximum(P[kisa&~sol,0],W-v)
    P=np.clip(P,1,[W-1,H-1]);al=icerde(P,W,H);k=H/190
    d=E(np.pad(al>.5,2))[2:-2,2:-2];h,_=yukseklik(W,H,seed,k*.62,.3)
    en=H*.045*(1+.35*np.clip(fbm(r,W,H,H*.3,3),-1.2,1.2))
    T=(H*.075*(1-np.exp(-d/en))+h*.34).astype(np.float32);C=catlak(W,H,r,P,c,H*.8,H*.0105)
    T-=G(C,.6)*H*.012
    l=(isikla(T,*ISIK,k)*.98+.2)*ao(T,k)*(1-.55*C)
    es=DUR;DUR=ACIK if acik else DUR;o=renk(l if not acik else .55+.55*l);DUR=es
    Image.fromarray(np.dstack([o,(al*255).astype(np.uint8)])).save(ad+'.png')
if __name__=='__main__':
    if sys.argv[1]=='duvar':duvar()
    elif sys.argv[1]=='plaket':
        plaket('tas-logo',264,228,9,n=(3,3),c=2);plaket('tas-sekme',480,150,8,n=(6,3),c=4)
        plaket('tas-dugme',700,232,14,n=(7,4),c=5);plaket('tas-dugme-acik',700,232,21,True,n=(7,4),c=5)
    else:
        W,H,seed,k=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4])
        a,b=uret(W,H,seed,k,[(np.radians(-140),np.radians(34)),(np.radians(-35),np.radians(30))])
        a.save(sys.argv[5]+'-a.png');b.save(sys.argv[5]+'-b.png')

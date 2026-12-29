# ALKAYA adının yazı tipi: yalnız A, L, K, Y harfleri; kalemle yontulmuş gibi düz ve eğik kesimli.
# Kullanım: python3 scripts/alkaya-font.py src/assets/fonts/alkaya.woff2   (gerekenler: fonttools, brotli)
import sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
# (genişlik, dış çizgi ve boşluklar); y yukarı, büyük harf yüksekliği 700
H={
 'A':(764,[[(0,0),(268,656),(330,716),(462,690),(764,0),(526,0),(470,140),(262,98),(222,0)],
           [(384,470),(438,262),(312,236)]]),
 'L':(534,[[(30,0),(36,652),(254,714),(246,196),(534,240),(496,0)]]),
 'K':(764,[[(30,0),(36,652),(254,714),(246,0)],
           [(276,352),(486,714),(736,680),(520,392),(764,0),(500,0)]]),
 'Y':(744,[[(0,664),(248,714),(382,462),(512,714),(744,676),(494,272),(502,0),(256,0),(262,246)]]),
}
def yap(cikti):
    ad=['.notdef','space']+list(H);fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(ad)
    fb.setupCharacterMap({32:'space',**{ord(c):c for c in H}})
    g={}
    for n in ad:
        p=TTGlyphPen(None)
        for i,c in enumerate(H.get(n,(0,[]))[1]):
            alan=sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(c,c[1:]+c[:1]))
            if (alan>0)==(n!='A' or i==0):c=c[::-1]   # dolu saat yönünde, A'nın boşluğu tersine
            p.moveTo(c[0]);[p.lineTo(q) for q in c[1:]];p.closePath()
        g[n]=p.glyph()
    fb.setupGlyf(g);fb.setupHorizontalMetrics({n:(H[n][0]+14 if n in H else 260,0) for n in ad})
    fb.setupHorizontalHeader(ascent=800,descent=-200);fb.setupOS2(sTypoAscender=800,sTypoDescender=-200,usWinAscent=800,usWinDescent=200,sCapHeight=700,sxHeight=500,usWeightClass=900)
    fb.setupNameTable({'familyName':'Alkaya','styleName':'Regular'});fb.setupPost()
    cift=[('A','Y',-150),('Y','A',-150),('K','A',-12),('A','K',14),('L','K',4),('A','L',14)]
    fb.addOpenTypeFeatures('feature kern {\n'+'\n'.join(f'pos {a} {b} {v};' for a,b,v in cift)+'\n} kern;')
    fb.font.flavor='woff2';fb.save(cikti)
yap(sys.argv[1])

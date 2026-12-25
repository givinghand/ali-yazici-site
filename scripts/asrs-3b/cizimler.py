# Çizimlerin kendisi. Kabuller sitedeki hesap motoruyla aynı büyüklüktedir; çizim ölçüsü temsilîdir.
def sis_palet(kabuk):
    def f(ad):
        s = Sahne(); goz, n, kat, ara, kor, d = 2.85, 9, 9, 1.85, 1.7, 2.5
        y, sira = 0, []
        A = 3
        for i in range(A):  # kenar, koridor, sırt sırta...
            sira.append(('raf', y)); y += d; sira.append(('kor', y + kor / 2)); y += kor; sira.append(('raf', y)); y += d + .25
        W = y - .25; L = n * goz; H = .35 + kat * ara + .2
        s.zemin(-9.5, -2.2, L + 2, W + 2.2)
        for t, v in sira:
            if t == 'raf': s.raf(0, n, goz, v, d, kat, ara, derin=2, tac=.2)
        kr = [v for t, v in sira if t == 'kor']
        for i, v in enumerate(kr):
            s.rayli(-2.6, L + .3, v, H + .1)
            s.istif([-.2, 9, 17][i], v, H, [.35 + 3 * ara, .35 + 6 * ara, .35 + 2 * ara][i], yukle=s.palet('eur'))
            for q in (-1, 1): s.konveyor(-5.4, v + q * 1.75 - .65, 3.6); s.koy(s.palet('eur'), -3.4 - i * .5, v + q * 1.75, .62, math.pi / 2)
        s.konveyor(-7.2, -.6, W + 1.2, 1.5, yon='y')
        for i in range(5): s.koy(s.palet('eur'), -6.45, 1 + i * (W - 2) / 4, .62)
        if kabuk:  # raf binayı taşır: makas ve kaplama raf üstünde
            c, p = s.M('celik'), s.M('panel')
            T = H + .55
            for i in range(0, n + 1):
                x = i * goz
                for t, v in sira:
                    if t == 'raf':
                        for e in (.05, d - .05): s.kutu(s.M('dikme'), x - .05, v + e - .05, H, .1, .1, .55)
                s.kutu(c, x - .06, -.5, T, .12, W + 1, .12); tt = T + 1.1
                s.kutu(c, x - .06, -.5, tt, .12, W + 1, .12); m = 10
                for q in range(m): a, b = -.5 + q * (W + 1) / m, -.5 + (q + 1) * (W + 1) / m; s.cubuk(c, (x, a, T if q % 2 else tt), (x, b, tt if q % 2 else T), .08)
            s.kutu(p, 3 * goz + .3, -.6, T + 1.24, L - 3 * goz + .3, W + 1.2, .14)
            s.kutu(p, 0 - .1, W + .45, 0, L + .8, .12, T + 1.2)
            for i in range(1, 9): s.kutu(s.M('panel2'), 3 * goz + .3, -.6 + i * (W + 1.2) / 9 - .04, T + 1.38, L - 3 * goz + .3, .08, .05)
            for z in range(1, 6): s.kutu(c, 0, -.34, z * (T / 6), L, .12, .12)
            for i in range(n + 1):
                for z in range(1, 6): s.kutu(c, i * goz - .05, -.34, z * (T / 6) + .02, .1, .4, .08)
            s.kutu(p, 6 * goz, -.52, 0, L - 6 * goz + .3, .12, T + 1.2)
            for i in range(1, 7): s.kutu(s.M('panel2'), 6 * goz + i * 1.25, -.56, 0, .06, .05, T + 1.2)
            s.isaret('1', 4 * goz, W / 2 + .5, T + 1.4); s.isaret('2', goz, 2.6, T + .6); s.isaret('3', 7.6 * goz, -.55, 8); s.isaret('4', 3.5 * goz, -.3, T / 6 * 2 + .1); s.isaret('5', 1.5 * goz, 0, 6.8); s.isaret('6', .2, kr[0], .35 + 3 * ara + .8)
        else:  # rafın çevresinde ayrı bina çerçevesi
            c = s.M('celik'); T = H + 1.6
            for i in range(5):
                x = -1.2 + i * (L + 2.4) / 4 if i else -1.2
                for yy in (-1.6, W + 1.3): s.kutu(c, x - .16, yy, 0, .32, .32, T)
                s.kutu(c, x - .1, -1.6, T, .2, W + 3.2, .45)
            for yy in (-1.5, W / 2, W + 1.4): s.kutu(c, -1.2, yy, T + .45, L + 2.4, .14, .2)
            s.isaret('1', 2 * goz, 0, 9.2); s.isaret('2', .2, kr[0], .35 + 3 * ara + .8); s.isaret('3', -.8, kr[1], .3); s.isaret('4', -4.6, kr[0] - 1.75, 1.2); s.isaret('5', -6.45, W / 2 + 1.5, 1.6); s.isaret('6', -1.2 + (L + 2.4) / 2, -1.6, T - 3)
        s.cek(ad)
    return f

def modul_palet(ad):
    s = Sahne(); goz, ara, kor, d = 2.85, 1.85, 1.7, 1.25; n, kat = 3, 3
    s.zemin(-1.6, -2.1, n * goz + .6, 2 * d + kor + 1.2, .3)
    H = s.raf(0, n, goz, 0, d, kat, ara, yuk='std', adet=2, tac=.5, dolu=1)
    s.raf(0, n, goz, d + kor, d, kat, ara, yuk='eur', adet=3, tac=.5, dolu=1)
    y = d + kor / 2; s.rayli(-1.4, n * goz + .3, y, H + .1); s.istif(5.6, y, H, .35 + ara, yukle=s.palet('eur'))
    s.olcu('A', (-.35, d, .06), (-.35, d + kor, .06), (.2, 0, 0))
    s.olcu('B', (0, -.55, .06), (goz, -.55, .06), (0, .2, 0))
    s.olcu('C', (-.3, -.1, .35), (-.3, -.1, .35 + ara), (0, .2, 0), kay=(-.1, -.2, 0))
    s.olcu('D', (-.35, 0, .06), (-.35, d, .06), (.2, 0, 0))
    s.isaret('1', goz * 1.5, 0, .35 + 2 * ara + .8); s.isaret('2', goz * 1.0, d + kor, .35 + 2 * ara + 1.0)
    s.cek(ad, yon=(-1, -.95, .62))

def modul_kabuk(ad):
    # Deprem bağlantısı: iki kenar sırası kendi hattına, sırt sırta sıralar ortak hatta
    s = Sahne(); s.sade = True; goz, ara, kor, d, n, kat = 2.85, 1.85, 1.7, 1.25, 4, 5
    bos = .55; Y = [0, d + kor, 2 * d + kor + bos, 3 * d + 2 * kor + bos]; W = Y[3] + d
    s.zemin(-1.4, -1.8, n * goz + .8, W + 1.6, .3)
    for i, y in enumerate(Y): H = s.raf(0, n, goz, y, d, kat, ara, tac=.3, dolu=.9 if i > 0 else .55)
    m = s.M('deprem'); h = H / 2
    def hat(y, x0, x1):  # kiriş + X çapraz
        for q in range(2):
            z0, z1 = .15 + q * h, .15 + (q + 1) * h - .1
            s.cubuk(m, (x0, y, z1), (x1, y, z1), .13); s.cubuk(m, (x0, y, z0), (x1, y, z1), .09); s.cubuk(m, (x1, y, z0), (x0, y, z1), .09)
    for y in (-.12, Y[1] + d + bos / 2, W + .12):
        for i in (0, 2): hat(y, i * goz, (i + 1) * goz)
    for i in (0, 1, 2, 3):
        for z in (.15 + h, H - .05): s.kutu(m, i * goz - .05, Y[1] + d - .05, z - .06, .1, bos + .1, .12)
    s.kutu(s.M('ankraj'), 2 * goz - .22, -.18, 0, .44, .44, .04)
    for y in (d + kor / 2, Y[2] + d + kor / 2): s.rayli(-1.2, n * goz + .4, y, H + .1)
    s.istif(1.2, d + kor / 2, H, .35 + 2 * ara, yukle=s.palet('eur')); s.istif(7.5, Y[2] + d + kor / 2, H, .35 + 3 * ara, yukle=s.palet('eur'))
    s.isaret('1', goz * .5, -.12, h * .5 + .1); s.isaret('2', 2.75 * goz, -.12, h); s.isaret('3', 0, Y[1] + d + bos / 2, H - .1); s.isaret('4', 0, W + .1, H - 1.2); s.isaret('5', goz * 1.5, -.12, 3.2); s.isaret('6', 2 * goz, -.12, .1)
    s.cek(ad, yon=(-1, -1.0, .6))

def ankraj(ad):
    # Ayak altı: taban plakası, dört ankraj, grout
    s = Sahne()
    s.kutu(s.M('beton'), -.62, -.5, -.42, 1.24, 1.0, .42)
    s.kutu(s.mat('grout', '#9aa3ab', 0, .95), -.3, -.24, 0, .6, .48, .035)
    s.kutu(s.M('celik'), -.27, -.21, .035, .54, .42, .025)
    d = s.M('dikme')
    for a in ((-.07, -.07, .14, .012), (-.07, .058, .14, .012), (-.07, -.07, .012, .14)): s.kutu(d, a[0], a[1], .06, a[2], a[3], .95)
    for i in range(7): s.kutu(s.M('koyu'), -.072, -.02, .18 + i * .11, .004, .04, .05)
    for x in (-.2, .2):
        for y in (-.14, .14):
            k = s.M('ankraj'); s.kutu(k, x - .014, y - .014, -.3, .028, .028, .47); s.kutu(k, x - .032, y - .032, .06, .064, .064, .03)
    s.isaret('1', -.07, 0, .8); s.isaret('2', -.27, -.05, .05); s.isaret('3', -.2, -.14, .14); s.isaret('4', .1, -.24, .015); s.isaret('5', -.3, -.5, -.2)
    s.cek(ad, yon=(-1, -1.1, .75))

def sis_kutu(ad):
    s = Sahne(); goz, n, kat, ara, kor, d = 1.4, 14, 22, .42, 1.0, .7; A = 3; y = 0; kr = []; H = .5 + kat * ara
    W = A * (2 * d + kor) + (A - 1) * .15; L = n * goz
    s.zemin(-7.6, -1.4, L + 1.2, W + 1.4, .3)
    for i in range(A):
        for v in (y, y + d + kor): s.raf(0, n, goz, v, d, kat, ara, taban=.5, dk=.06, kk=.045, yuk='kasa', adet=3, tac=.1)
        kr.append(y + d + kor / 2); y += 2 * d + kor + .15
    for i, v in enumerate(kr):
        s.rayli(-1.2, L + .2, v, H + .1, .7); s.istif([.6, 7, 13.5][i], v, H, .5 + [5, 13, 9][i] * ara, b=.55, yukle=s.kasa(), cift=False)
        for q in (-1, 1): s.konveyor(-3.0, v + q * .85 - .3, 2.2, .6, .8, r=.1); s.koy(s.kasa(), -1.6 - i * .4, v + q * .85, .8, math.pi / 2)
    s.konveyor(-3.8, -.4, W + .8, .7, .8, 'y', .1)
    for i in range(8): s.koy(s.kasa(), -3.45, .1 + i * W / 7.6, .8)
    for i in range(3):  # toplama istasyonları
        v = kr[i]; s.konveyor(-5.6, v - .3, 1.8, .6, .8, r=.1); s.koy(s.kasa(), -5.0, v, .8, math.pi / 2)
        s.kutu(s.M('koli2'), -6.7, v - .65, .82, .9, 1.3, .06); s.kutu(s.M('koyu'), -6.6, v - .6, 0, .08, .08, .82); s.kutu(s.M('koyu'), -6.6, v + .52, 0, .08, .08, .82); s.kutu(s.M('koyu'), -5.95, v - .6, 0, .08, .08, .82)
        s.kutu(s.M('koyu'), -5.98, v + .35, .88, .05, .5, .36); s.koy(s.kasa(), -6.25, v - .15, .88)
    s.isaret('1', 3 * goz, 0, 6.4); s.isaret('2', .4, kr[0], .5 + 5 * ara + .4); s.isaret('3', -2.2, kr[0] - .85, .85); s.isaret('4', -3.45, W / 2 + .6, 1.1); s.isaret('5', -6.3, kr[1], 1.0)
    s.cek(ad)

def modul_kutu(ad):
    s = Sahne(); goz, ara, kor, d, n, kat = 1.4, .42, 1.0, .7, 3, 7; b = .5
    s.zemin(-2.9, -1.0, n * goz + .4, 2 * d + kor + .6, .2)
    for y in (0, d + kor): H = s.raf(0, n, goz, y, d, kat, ara, taban=b, dk=.06, kk=.045, yuk='kasa', adet=3, tac=.15, dolu=1)
    y = d + kor / 2; s.rayli(-.7, n * goz + .2, y, H + .08, .6); s.istif(2.9, y, H, b + 2 * ara, b=.55, yukle=s.kasa(), cift=False)
    s.koy(s.palet('eur'), -1.9, 2.0, 0)
    k = .028
    s.olcu('A', (-.25, d, .03), (-.25, d + kor, .03), (.12, 0, 0), k); s.olcu('B', (0, -.3, .03), (goz, -.3, .03), (0, .12, 0), k)
    s.olcu('C', (-.15, -.05, b + 3 * ara), (-.15, -.05, b + 4 * ara), (0, .1, 0), k, (-.12, -.1, 0)); s.olcu('D', (-.25, 0, .03), (-.25, d, .03), (.12, 0, 0), k)
    s.isaret('1', goz * 1.5, 0, b + 5 * ara + .12); s.isaret('2', -2.3, 2.0, .9)
    s.cek(ad, yon=(-1, -.95, .62))

def sis_tepsi(ad):
    s = Sahne(); goz, n, kat, ara, kor, d = 2.6, 7, 16, .55, 1.3, .9; A = 2; y = 0; kr = []; H = .5 + kat * ara; W = A * (2 * d + kor) + .15; L = n * goz
    s.zemin(-7.4, -1.6, L + 1.2, W + 1.6, .3)
    for i in range(A):
        for v in (y, y + d + kor): s.raf(0, n, goz, v, d, kat, ara, taban=.5, dk=.08, kk=.05, yuk='tepsi', adet=1, tac=.1, dolu=.95)
        kr.append(y + d + kor / 2); y += 2 * d + kor + .15
    for i, v in enumerate(kr):
        s.rayli(-3.0, L + .2, v, H + .1, .8); s.istif([-1.6, 9][i], v, H, .5 + [3, 10][i] * ara, b=.8, yukle=s.tepsi(2.4))
        # çalışma istasyonu: tepsi operatörün önüne gelir
        for q in (-1, 1):
            yy = v + q * 1.1; s.konveyor(-6.6, yy - .45, 5.6, .9, .85, r=.12); s.koy(s.tepsi(2.4), -5.2 + (.0 if q > 0 else 2.2), yy, .87)
        s.kutu(s.M('koyu'), -6.9, v - .06, .0, .1, .12, 1.7); s.kutu(s.M('koyu'), -6.95, v - .35, 1.25, .06, .7, .42)
    s.isaret('1', 2.5 * goz, 0, 5.6); s.isaret('2', -1.2, kr[0], .5 + 3 * ara + .5); s.isaret('3', -3.0, kr[0] - 1.1, 1.1); s.isaret('4', -6.9, kr[1], 1.5); s.isaret('5', -4.2, kr[0] + 1.1, .9)
    s.cek(ad)

def modul_tepsi(ad):
    s = Sahne(); goz, ara, kor, d, n, kat = 2.6, .55, 1.3, .9, 2, 6; b = .5
    s.zemin(-3.0, -1.1, n * goz + .4, 2 * d + kor + .6, .2)
    for y in (0, d + kor): H = s.raf(0, n, goz, y, d, kat, ara, taban=b, dk=.08, kk=.05, yuk='tepsi', adet=1, tac=.15, dolu=1)
    y = d + kor / 2; s.rayli(-.8, n * goz + .2, y, H + .08, .7); s.istif(3.4, y, H, b + 2 * ara, b=.75, yukle=s.tepsi(2.4))
    s.koy(s.palet('eur'), -2.1, 2.5, 0); k = .032
    s.olcu('A', (-.28, d, .03), (-.28, d + kor, .03), (.13, 0, 0), k); s.olcu('B', (0, -.35, .03), (goz, -.35, .03), (0, .13, 0), k)
    s.olcu('C', (-.17, -.05, b + 3 * ara), (-.17, -.05, b + 4 * ara), (0, .11, 0), k, (-.14, -.1, 0)); s.olcu('D', (-.28, 0, .03), (-.28, d, .03), (.13, 0, 0), k)
    s.isaret('1', goz * .55, 0, b + 4 * ara + .12); s.isaret('2', -2.5, 2.5, .9)
    s.cek(ad, yon=(-1, -.95, .62))

def mekikli_blok(s, x0, sira, der, kat, ara, y0, tab, pitch=1.4, dolu=.9, kes=0):
    # kanallar y yönünde derinleşir; x boyunca yan yana kanal
    m, k, r = s.M('dikme'), s.M('kiris'), s.M('ray'); cd = 1.35; H = tab + kat * ara + .2
    for i in range(sira + 1):
        x = x0 + i * pitch
        for g in range(der + 1):
            y = y0 + g * cd; s.kutu(m, x - .05, y - .05, 0, .1, .1, H)
        for g in range(0, der, 2):
            for q in range(int(H / 2.2)): s.cubuk(s.M('capraz'), (x, y0 + (g + q % 2) * cd, .2 + q * 2.2), (x, y0 + (g + 1 - q % 2) * cd, .2 + (q + 1) * 2.2), .05)
    for j in range(kat):
        z = tab + j * ara
        for g in (0, der): s.kutu(k, x0, y0 + g * cd - .04, z - .3, sira * pitch, .08, .1)
        for i in range(sira):
            for e in (.12, pitch - .2): s.kutu(r, x0 + i * pitch + e, y0, z - .2, .08, der * cd, .2)
            don = R.randrange(max(1, der // 2)) if R.random() > dolu else 0
            for g in range(der - don): s.koy(s.palet('eur', 1.2), x0 + (i + .5) * pitch, y0 + (g + .5) * cd, z)
    return H
def sis_mekik(ad):
    s = Sahne(); kat, ara, tab, kor, der, sira = 6, 1.9, .45, 1.6, 5, 12; pitch = 1.4; cd = 1.35; D = der * cd
    L = sira * pitch; W = 2 * D + kor
    s.zemin(-6.2, -1.4, L + 1.4, W + 1.4)
    H = mekikli_blok(s, 0, sira, der, kat, ara, 0, tab); mekikli_blok(s, 0, sira, der, kat, ara, D + kor, tab)
    yk = D + kor / 2
    for j in range(kat):
        z = tab + j * ara
        for e in (-.55, .47): s.kutu(s.M('ray'), -1.1, yk + e, z - .22, L + 1.1, .08, .14)
        for i in range(sira // 2 + 1):
            s.kutu(s.M('celik'), i * 2 * pitch - .04, D, z - .32, .08, kor, .1)
        x = [9, -.45, 5, -.45, 3, 11][j]; s.kutu(s.M('mekik'), x - .55, yk - .62, z - .1, 1.1, 1.24, .22); s.kutu(s.M('makine'), x - .38, yk - .5, z + .12, .76, 1.0, .12); s.koy(s.palet('eur', 1.2), x, yk, z + .24)
    # asansörler
    for q in (-1, 1):
        y = yk + q * 2.3; c = s.M('makine')
        for a in (-2.35, -.95):
            for b in (-.75, .75): s.kutu(c, a - .06, y + b - .06, 0, .12, .12, H + .3)
        s.kutu(c, -2.45, y - .85, H + .3, 1.6, 1.7, .2); z = tab + (2 if q < 0 else 4) * ara; s.kutu(s.M('makine2'), -2.3, y - .7, z - .15, 1.3, 1.4, .14); s.koy(s.palet('eur', 1.2), -1.65, y, z, 0)
        s.konveyor(-5.6, y - .65, 3.1, 1.3); s.koy(s.palet('eur', 1.2), -3.9 - (q > 0) * .7, y, .62, math.pi / 2)
    s.isaret('1', 4.5 * pitch, 0, 6.6); s.isaret('2', -.9, yk, tab + ara + .1); s.isaret('3', -2.35, yk - 2.3, H - .5); s.isaret('4', -4.6, yk - 2.3, .7)
    s.cek(ad, yon=(-1.25, -1, .72))
def modul_mekik(ad):
    s = Sahne(); kat, ara, tab, kor, der, sira = 3, 1.9, .45, 1.6, 4, 3; pitch = 1.4; cd = 1.35; D = der * cd
    s.zemin(-1.7, -.9, sira * pitch + .6, D + kor + 1.9, .3)
    H = mekikli_blok(s, 0, sira, der, kat, ara, 0, tab, dolu=.8); yk = D + kor / 2
    for j in range(kat):
        z = tab + j * ara
        for e in (-.55, .47): s.kutu(s.M('ray'), -.9, yk + e, z - .22, sira * pitch + 1.2, .08, .14)
        for i in range(sira + 1):
            s.kutu(s.M('celik'), i * pitch - .04, D, z - .32, .08, kor + .1, .1)
        x = [.7, 3.5, 2.1][j]; s.kutu(s.M('mekik'), x - .55, yk - .62, z - .1, 1.1, 1.24, .22)
        if j != 0: s.kutu(s.M('makine'), x - .38, yk - .5, z + .12, .76, 1.0, .12); s.koy(s.palet('eur', 1.2), x, yk, z + .24)
    for i in range(sira + 1): s.kutu(s.M('dikme'), i * pitch - .05, D + kor + .05, 0, .1, .1, H)
    # kanala giren çocuk mekik
    s.kutu(s.M('makine'), .7 - .38, D - .75, tab - .14, .76, 1.0, .13)
    s.olcu('A', (-.35, D, .06), (-.35, D + kor, .06), (.2, 0, 0)); s.olcu('B', (0, -.4, .06), (pitch, -.4, .06), (0, .18, 0)); s.olcu('C', (-.3, 0, tab), (-.3, 0, tab + ara), (0, .2, 0), kay=(-.1, -.15, 0)); s.olcu('D', (-.35, 0, .06), (-.35, D, .06), (.2, 0, 0))
    s.isaret('1', .3, yk + .1, tab + .1); s.isaret('2', .5, D - .3, tab - .05); s.isaret('3', 0, 1.5 * cd, tab + 2 * ara - .1)
    s.cek(ad, yon=(-1.25, -.75, .6))

# Beş tip aynı ölçekte; vurgulanan tip renkli, öbürleri gri
def kiyas(sec):
    def f(ad):
        s = Sahne(); x = 0; n = 2
        # görünen yüzler koridor ağızlarıdır: koridor boyu y yönünde kısa kesit; burada x ile y yer değişmesin diye dilimler x'te kısa, y'de yan yana
        y = 0; dil = []
        def tip(no, en, f2):
            nonlocal y
            s.soluk = sec is not None and no not in sec
            f2(y); dil.append((no, y + en / 2)); y += en + 3.0
        def pal(kabuk):
            def g(y):
                goz, ara, kor, d, kat = 2.85, 1.85, 1.7, 2.5, 20 if kabuk else 15
                for v in (y, y + d + kor): H = s.raf(0, n, goz, v, d, kat, ara, derin=2, tac=.2, dolu=.95)
                s.rayli(-.8, n * goz, y + d + kor / 2, H + .1); s.istif(.9, y + d + kor / 2, H, .35 + 6 * ara, yukle=s.palet('eur'), yon=0)
                W = 2 * d + kor; c = s.M('celik')
                if kabuk:
                    for i in range(n + 1): s.kutu(c, i * goz - .06, y - .3, H + .6, .12, W + .6, .14); s.kutu(c, i * goz - .06, y - .3, H + 1.6, .12, W + .6, .14)
                    for i in range(n + 1):
                        for q in range(6): a, b = y - .3 + q * (W + .6) / 6, y - .3 + (q + 1) * (W + .6) / 6; s.cubuk(c, (i * goz, a, H + (.67 if q % 2 else 1.67)), (i * goz, b, H + (1.67 if q % 2 else .67)), .09)
                    s.kutu(s.M('panel'), 0, y - .45, 0, n * goz, .12, H + 1.8); s.kutu(s.M('panel'), 0, y - .45, H + 1.8, n * goz + .1, W + .9, .15)
                else:
                    for yy in (y - 1.0, y + W + .7):
                        for i in (0, 2): s.kutu(c, i * goz - .15, yy, 0, .3, .3, H + 1.3)
                    for i in (0, 2): s.kutu(c, i * goz - .1, y - 1.0, H + 1.3, .2, W + 2, .4)
            return g
        def kut(y):
            for v in (y, y + 1.7): H = s.raf(0, 4, 1.4, v, .7, 34, .42, taban=.5, dk=.06, kk=.045, yuk='kasa', adet=3, tac=.1)
            s.rayli(-.6, 5.6, y + 1.2, H + .1, .7); s.istif(.7, y + 1.2, H, .5 + 16 * .42, b=.55, yukle=s.kasa(), cift=False)
        def tep(y):
            for v in (y, y + 2.2): H = s.raf(0, 2, 2.6, v, .9, 25, .55, taban=.5, dk=.08, kk=.05, yuk='tepsi', adet=1, tac=.1, dolu=.96)
            s.rayli(-.8, 5.2, y + 1.55, H + .1, .8); s.istif(1.0, y + 1.55, H, .5 + 11 * .55, b=.8, yukle=s.tepsi(2.4))
        def mek(y):
            D = 4 * 1.35; kat, tab, ara = 12, .45, 1.9
            H = mekikli_blok(s, 0, 4, 4, kat, ara, y, tab); mekikli_blok(s, 0, 4, 4, kat, ara, y + D + 1.6, tab); yk = y + D + .8
            for j in range(kat):
                z = tab + j * ara
                for e in (-.55, .47): s.kutu(s.M('ray'), -.3, yk + e, z - .22, 5.9, .08, .14)
                if j % 2 == 0: s.kutu(s.M('mekik'), .1 + (j % 4) * .5, yk - .62, z - .1, 1.1, 1.24, .22); s.koy(s.palet('eur', 1.2), .65 + (j % 4) * .5, yk, z + .13)
        tip('1', 6.7, pal(False)); tip('2', 6.7, pal(True)); tip('5', 12.4, mek); tip('3', 2.4, kut); tip('4', 3.1, tep)
        s.soluk = False
        s.zemin(-2.4, -2.2, 6.6, y - 3 + 2.2, .5)
        for no, yy in dil: s.isaret(no, -2.4, yy, -.25)
        s.cek(ad, yon=(-1, -.42, .3), en=1800, boy=1200)
    return f

CIZIM = {'palet-sistem': sis_palet(False), 'kabuk-sistem': sis_palet(True), 'palet-modul': modul_palet, 'deprem': modul_kabuk, 'ankraj': ankraj,
    'kutu-sistem': sis_kutu, 'kutu-modul': modul_kutu, 'tepsi-sistem': sis_tepsi, 'tepsi-modul': modul_tepsi, 'mekik-sistem': sis_mekik, 'mekik-modul': modul_mekik,
    'kiyas-palet': kiyas({'1'}), 'kiyas-kabuk': kiyas({'2'}), 'kiyas-kutu': kiyas({'3'}), 'kiyas-tepsi': kiyas({'4'}), 'kiyas-mekik': kiyas({'5'})}

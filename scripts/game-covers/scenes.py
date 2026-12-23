import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *; import bmesh
def ball(n,r,loc,col,rot=(0,0,0),parent=None):
    g=empty(loc,rot)
    if parent: g.parent=parent
    sph(r,mat(col,0,.12,coat=1),parent=g)
    # disco blanco y número mirando a -Y
    lathe([(r*1.006*math.sin(k*.6/8),r*1.006*math.cos(k*.6/8)) for k in range(9)],mat('#fffdf5',0,.2,coat=1),rot=(90,0,0),parent=g)
    text(str(n),r*.72,mat('#15151c',0,.4),loc=(0,-r*1.0,0),ext=r*.012,bev=0,parent=g)
def gem(r,loc,col,rot=(0,0,0)):
    pts=[(0,-.75),(1,.0),(.95,.08),(.55,.35),(0,.35)]
    vs=[];fs=[];N=10
    for i in range(N):
        a=2*math.pi*i/N
        for q in pts[1:4]: vs.append((q[0]*math.cos(a)*r,q[0]*math.sin(a)*r,q[1]*r))
    vs+= [(0,0,-.75*r)]; b=len(vs)-1
    for i in range(N):
        j=(i+1)%N; fs+=[(b,j*3,i*3),(i*3,j*3,j*3+1,i*3+1),(i*3+1,j*3+1,j*3+2),(i*3+1,j*3+2,i*3+2)]
    fs.append([i*3+2 for i in range(N)])
    me=bpy.data.meshes.new('g'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('g',me); bpy.context.collection.objects.link(o)
    fin(o,mat(col,.25,.04,emit=.25,coat=1),loc,rot,smooth=False)
def bolt(loc,s,m,rot=(90,0,0),h=.14):
    prism([(x*s,y*s) for x,y in [(.15,1.2),(-.55,-.1),(-.08,-.1),(-.3,-1.2),(.55,.25),(.08,.25),(.5,1.2)]],h,m,loc,rot,.03)
def soccer(r,loc,rot=(0,0,0)):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1)
    bmesh.ops.bevel(bm,geom=bm.verts[:],offset=100/3,offset_type='PERCENT',segments=1,affect='VERTICES',profile=.5)
    bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.001)
    for f in bm.faces: f.material_index=1 if len(f.verts)==5 else 0
    bmesh.ops.inset_individual(bm,faces=bm.faces[:],thickness=.018,depth=0)
    big=[f for f in bm.faces if len(f.verts)>=5]
    ret=bmesh.ops.inset_individual(bm,faces=big,thickness=.03,depth=.045)
    me=bpy.data.meshes.new('s'); bm.to_mesh(me); o=bpy.data.objects.new('s',me); bpy.context.collection.objects.link(o)
    o.data.materials.append(mat('#f6f6f2',0,.3,coat=.7)); fin(o,mat('#101014',0,.3,coat=.8),loc,rot,scale=(r,)*3)
    s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=4; s.subdivision_type='SIMPLE' if False else 'CATMULL_CLARK'
    c=o.modifiers.new('c','CAST'); c.factor=.85; c.radius=1; c.use_radius_as_size=False; c.size=1.0
def trophy(loc,s=1,m=None):
    m=m or GOLD(.15); g=empty(loc,scale=s)
    lathe([(.0,.95),(.18,.95),(.5,1.1),(.78,1.5),(.9,2.1),(.95,2.6),(1.02,2.66),(1.0,2.72),(.9,2.68),(.84,2.1),(.7,1.55),(.0,1.2)],m,parent=g)
    lathe([(0,0.3),(.52,.3),(.5,.42),(.2,.55),(.12,.75),(.24,.83),(.12,.9),(.2,1.0),(0,1.0)],m,parent=g)
    cyl(.62,.3,mat('#120d0a',0,.12,coat=1),loc=(0,0,.15),parent=g); tor(.62,.03,m,loc=(0,0,.3),parent=g)
    for sx in (-1,1): tube([(sx*.88,0,2.4),(sx*1.35,0,2.6),(sx*1.62,0,2.1),(sx*1.3,0,1.6),(sx*.95,0,1.6),(sx*.62,0,1.32)],.075,m,parent=g)
    return g
def star(loc,r,m,rot=(90,0,0),h=.12,parent=None):
    prism([((r if i%2==0 else r*.42)*math.sin(math.pi*i/5),(r if i%2==0 else r*.42)*math.cos(math.pi*i/5)) for i in range(10)],h,m,loc,rot,.03,parent)

def rueda():
    studio('#8a3fe0','#12062e',bokeh=['#ffcf5a','#c58bff','#ff6fa8'])
    g=empty((0,.4,1.95),(86,0,-14)); cols=['#d3122f','#15131f','#f0a010','#0b8f55','#15131f','#6a28d8']*2
    N=12
    for i in range(N):
        a0=2*math.pi*i/N; p=[(0,0)]+[(1.62*math.cos(a0+2*math.pi/N*k/10),1.62*math.sin(a0+2*math.pi/N*k/10)) for k in range(11)]
        prism(p,.2,mat(cols[i],.1,.18,coat=1),parent=g,bev=.012); a=a0+math.pi/N
        text(['2×','5×','10×','3×','4×','20×'][i%6],.36,GOLD(),loc=(1.22*math.cos(a),1.22*math.sin(a),.11),rot=(0,0,math.degrees(a)-90),ext=.02,bev=.006,parent=g)
        tube([(0,0,.12),(1.6*math.cos(a0),1.6*math.sin(a0),.12)],.02,GOLD(),parent=g)
    tor(1.72,.15,GOLD(.16),parent=g); tor(1.55,.035,GOLD(),loc=(0,0,.12),parent=g)
    for i in range(24):
        a=2*math.pi*i/24; sph(.055,mat('#fff0b8',emit=7),(1.72*math.cos(a),1.72*math.sin(a),.15),parent=g)
    lathe([(0,.5),(.12,.48),(.2,.36),(.34,.28),(.42,.12),(.42,0)],GOLD(.12),parent=g); sph(.13,mat('#e01238',0,.05,coat=1),(0,0,.5),parent=g)
    prism([(-.24,.35),(.24,.35),(0,-.35)],.2,mat('#ff2340',.2,.12,coat=1),(-.08,-.02,3.85),(90,0,-14))
    pile(40,-1.9,-1.1,.5,.35,seed=2,top=.35); pile(35,2.0,-.9,.45,.35,seed=5,top=.3)
    render('rueda',look=(0,0,2.0),lens=46)
def precision():
    studio('#0fb4d8','#031524',bokeh=['#6fe8ff','#ffffff','#ffc65a'])
    g=empty((0,0,1.75),(84,0,16)); 
    lathe([(0,-.3),(1.3,-.3),(1.5,-.15),(1.52,.1),(1.42,.28),(1.3,.32),(1.26,.2),(1.25,.05)],GOLD(.14),parent=g)
    cyl(1.27,.05,mat('#07131f',.3,.25,coat=1),loc=(0,0,.05),parent=g)
    for i in range(60):
        a=2*math.pi*i/60; b=i%5==0
        box((.05 if b else .018,.2 if b else .09,.03),GOLD() if b else mat('#d8f6ff',emit=1.2),loc=(1.1*math.sin(a),1.1*math.cos(a),.09),rot=(0,0,-math.degrees(a)),bev=.005,parent=g)
    text('10.00',.5,mat('#3fe8ff',emit=5),loc=(0,-.45,.09),rot=(0,0,0),ext=.015,bev=.004,parent=g)
    for ang,l,w,c in ((38,1.0,.045,mat('#ff2b48',0,.2,emit=1.5)),(-52,.62,.06,GOLD())):
        a=R(ang); prism([(-w,-.18),(w,-.18),(.008,l),(-.008,l)],.03,c,(0,0,.16),(0,0,-ang),.004,g)
    cyl(.1,.12,GOLD(),loc=(0,0,.18),parent=g)
    cyl(.17,.35,GOLD(),loc=(0,1.62,0),rot=(90,0,0),parent=g); 
    cyl(.3,.28,GOLD(.16),loc=(0,1.9,0),rot=(90,0,0),bev=.04,parent=g)
    for i in range(24):
        a=2*math.pi*i/24; box((.03,.24,.04),GOLD(),loc=(.3*math.cos(a),1.9,.3*math.sin(a)),rot=(0,90-math.degrees(a),0),bev=.006,parent=g)
    for s in (-1,1): cyl(.13,.3,GOLD(),loc=(s*1.16,1.16,0),rot=(90,0,s*-45),bev=.03,parent=g)
    tor(.42,.05,GOLD(),loc=(0,2.15,0),parent=g)
    for i in range(7): tor(1.9+i*.16,.008,mat('#38d9ff',emit=3-.35*i),loc=(0,1.4+i*.1,1.75),rot=(90,0,0))
    pile(30,-2.1,-.9,.4,.3,seed=8,top=.3); pile(26,2.2,-.7,.4,.3,seed=9,top=.25)
    render('precision',look=(0,0,2.05),lens=45)
def tombola():
    studio('#d98a1c','#241003',bokeh=['#ffd27a','#ff8a3a','#fff'])
    g=empty((0,.3,2.0),(0,90,12)); 
    for i in range(10): tor(1.45,.028,GOLD(.15),rot=(90,0,i*18),parent=g)
    for z in (-1.2,-.75,0,.75,1.2): tor(math.sqrt(1.45**2-z*z),.034,GOLD(.15),loc=(0,0,z),parent=g)
    for s in (-1,1): cyl(.09,.8,GOLD(),loc=(0,0,s*1.8),parent=g); 
    h=empty((0,.3,0),(0,0,12))
    for s in (-1,1):
        tube([(s*1.95,0,2.0),(s*1.95,0,1.0),(s*1.75,0,.2)],.09,GOLD(),parent=h); sph(.17,GOLD(),(s*1.95,0,2.0),parent=h)
    tube([(2.2,0,2.0),(2.45,0,2.0),(2.45,-.05,1.4)],.05,GOLD(),parent=h); sph(.14,mat('#d3122f',0,.1,coat=1),(2.45,-.05,1.35),parent=h)
    box((4.1,1.4,.22),wood(),loc=(0,.3,.11),rot=(0,0,12),bev=.05); 
    cols=['#e01835','#1766e8','#f2a800','#12a05a','#8a2be2','#ff6a00']; random.seed(4); pts=[]
    t=0
    while len(pts)<17 and t<9000:
        t+=1; p=Vector((random.uniform(-1,1),random.uniform(-1,1),random.uniform(-1.05,.25)))
        if p.length<1.08 and all((p-q).length>.6 for q in pts): pts.append(p)
    for i,p in enumerate(pts): ball(random.randint(1,75),.31,(p.x,p.y+.3,p.z+2.0),cols[i%6],(random.uniform(-25,25),random.uniform(-30,30),random.uniform(-30,30)))
    for i,(x,y,n) in enumerate([(-1.55,-1.5,7),(-.7,-1.9,21),(.35,-1.75,54),(1.35,-1.5,33)]): ball(n,.42,(x,y,.42),cols[(i*2+(i>2))%6],(-14,(-12,8,-6,14)[i],x*-6))
    render('tombola',look=(0,0,1.65),lens=50)
def clubes():
    studio('#17b565','#02180d',floor='#0a5a24',bokeh=['#ffffff','#d9ffe6','#ffe08a'],frough=.5)
    trophy((-.35,.5,0),1.28); soccer(.88,(1.45,-.7,.88),(20,15,30))
    star((-.35,-.62,2.75),.34,GOLD(.1),(82,0,0))
    pile(34,-2.0,-.8,.45,.3,seed=3,top=.3)
    random.seed(9)
    for i in range(1500):
        x,y=random.uniform(-4.5,4.5),random.uniform(-3.4,4); 
        prism([(-.016,0),(.016,0),(0,random.uniform(.1,.22))],.004,mat(['#1c9a3c','#127a2c','#38b850'][i%3],0,.5),(x,y,0),(90+random.uniform(-25,25),0,random.uniform(0,180)),0)
    for x in (-3.4,3.4):
        for i in range(9): sph(.13,mat('#f4fff8',emit=16),(x+(i%3-1)*.36,7,5+(i//3)*.36))
    render('clubes',look=(.1,0,1.75),lens=50)
def cara():
    studio('#7a4be8','#0d0626',bokeh=['#c9b2ff','#ffd27a','#fff'])
    coin(1.32,(-1.05,.3,1.75),(78,-10,-16),GOLD(.17),'👑',font='em_1f451.ttf',symsize=1.0)
    coin(1.12,(1.35,-.35,1.3),(80,14,20),SILVER(.17),'S',symsize=1.45)
    pile(60,0,-1.3,1.6,.28,seed=12,top=.25); pile(24,.3,-1.5,1.3,.2,r=.24,seed=13,m=SILVER(),top=.25)
    for p,r in [((-2.5,.6,3.2),(50,30,0)),((.6,.8,3.3),(70,-30,20)),((2.7,.4,2.9),(30,40,0))]: coin(.3,p,r)
    render('cara',look=(0,0,1.65),lens=50)
def hipodromo():
    studio('#3d9be8','#06182e',floor='#8a5428',bokeh=['#ffffff','#bfe4ff','#ffe08a'],frough=.9,wall=1.1)
    g=empty((-.05,-.2,1.95),(90,0,0))
    glyph('🐎','em_1f40e.ttf',3.1,GOLD(.16),mat('#8a3208',.75,.24,coat=1),g,h=.2,bev=.03,fh=.13,mirror=True)
    box((3.4,.95,.26),mat('#140c08',0,.1,coat=1),loc=(0,-.2,.32),bev=.06); box((3.7,1.2,.18),GOLD(.15),loc=(0,-.2,.12),bev=.05)
    text('1',.24,GOLD(),loc=(0,-.7,.32),ext=.02,bev=.006)
    for z in (.75,1.25): tube([(-7,2.2,z),(7,2.2,z)],.07,mat('#ffffff',0,.3,coat=.5))
    for i in range(9): cyl(.06,1.3,mat('#ffffff',0,.3),loc=(-6+i*1.5,2.2,.65))
    trophy((2.35,.7,0),.72); 
    random.seed(1)
    for i in range(160): sph(random.uniform(.02,.07),mat('#7a4520',0,.95),(random.uniform(-4,4),random.uniform(-2.8,1.6),.02))
    pile(26,-2.3,-1.0,.4,.25,seed=6,top=.25)
    render('hipodromo',look=(.05,0,1.7),lens=50)
def tigre(g0):
    g=empty((0,-.03,.1),scale=.98); g.parent=g0
    O=mat('#ff7a12',.25,.3,coat=.6); W=mat('#fff3dd',0,.4,coat=.3); K=mat('#120805',.1,.25,coat=1)
    A,B,C=.8,.76,.5
    sph(1,O,(0,.02,0),(A,B,C),parent=g)
    for s in (-1,1):
        sph(.27,O,(s*.6,.62,.05),(1,1,.55),parent=g); sph(.17,K,(s*.6,.62,.14),(1,1,.5),parent=g)
        sph(1,W,(s*.5,-.3,.16),(.32,.3,.24),parent=g); sph(1,W,(s*.17,-.24,.5),(.23,.18,.19),parent=g)
        sph(1,K,(s*.31,.13,.42),(.19,.115,.08),rot=(0,0,s*22),parent=g); sph(1,mat('#ffe11a',emit=2.2),(s*.31,.13,.455),(.145,.075,.075),rot=(0,0,s*22),parent=g); sph(1,K,(s*.3,.13,.5),(.03,.07,.05),parent=g)
        sph(1,W,(s*.33,.3,.4),(.15,.06,.07),rot=(0,0,s*25),parent=g)
        cyl(.05,.24,mat('#fffdf4',0,.1,coat=1),(s*.13,-.47,.52),(90,0,0),bev=0,r2=.004,parent=g); cyl(.035,.13,mat('#fffdf4',0,.1,coat=1),(s*.1,-.6,.47),(-90,0,0),bev=0,r2=.004,parent=g)
        for k in range(3): tube([(s*.2,-.2-.06*k,.66),(s*.6,-.12-.13*k,.72),(s*.98,-.1-.2*k,.55)],.008,W,parent=g)
    sph(1,O,(0,.12,.4),(.16,.36,.2),parent=g); prism([(-.13,.07),(.13,.07),(.05,-.06),(-.05,-.06)],.12,mat('#3a0d10',0,.15,coat=1),(0,-.08,.63),(-12,0,0),.03,g)
    sph(1,mat('#5a0610',0,.2,coat=1),(0,-.5,.36),(.25,.19,.16),parent=g); sph(1,W,(0,-.69,.3),(.25,.12,.18),parent=g); sph(1,mat('#ff5a6e',0,.2,coat=1),(0,-.58,.46),(.12,.05,.08),parent=g)
    def st(p,w):
        q=[]
        for x,y in p:
            z=C*math.sqrt(max(.02,1-(x/A)**2-((y-.02)/B)**2)); q.append((x,y,z+.012))
        tube(q,w,K,parent=g,taper=[.15,1,1,.15])
    for s in (-1,1):
        st([(s*.07,.72,),(s*.1,.6),(s*.1,.48),(s*.06,.36)],.045); st([(s*.27,.68),(s*.27,.58),(s*.24,.48),(s*.17,.4)],.045)
        st([(s*.77,.2),(s*.68,.2),(s*.6,.17),(s*.53,.1)],.05); st([(s*.79,.02),(s*.7,.03),(s*.61,.02),(s*.54,-.03)],.05); st([(s*.72,.4),(s*.64,.38),(s*.56,.36),(s*.48,.31)],.05)
    st([(0,.74),(0,.65),(0,.55),(0,.45)],.05)
def dragon():
    studio('#3a1050','#07030f',bokeh=['#4fc3ff','#ff8a2a','#ffd27a'],key=520)
    area((-5,-2,2.5),2,900,'#1e8bff',(-1,0,1.6)); area((5,-2,2.5),2,900,'#ff5a10',(1,0,1.6))
    for s,ch,f,c1,c2,e in ((-1,'🐲','em_1f432.ttf','#0a2a78','#5fd8ff',.35),(1,'🐯','em_1f42f.ttf','#7a1604','#ffa52a',.35)):
        g=empty((s*1.42,0,1.85),(86,0,s*14)); cyl(1.36,.2,mat(c1,.7,.22,coat=1),parent=g,v=128); tor(1.36,.12,GOLD(.14),parent=g); tor(1.17,.025,GOLD(),loc=(0,0,.1),parent=g)
        if s<0: glyph('🐉','em_1f409.ttf',1.95,GOLD(.14),mat('#17b4ff',.55,.15,emit=.25,coat=1),g,z=.13,h=.11,bev=.016,fh=.07)
        else: tigre(g)
        for i in range(24):
            a=2*math.pi*i/24; sph(.045,mat(c2,emit=5),(1.36*math.cos(a),1.36*math.sin(a),.12),parent=g)
    bolt((0,-.85,1.9),1.0,mat('#ffd21f',.1,.2,emit=1.6),(86,0,0)); bolt((0,-.78,1.9),1.14,GOLD(.12),(86,0,0),.1)
    random.seed(5)
    for i in range(110):
        s=random.choice((-1,1)); sph(random.uniform(.012,.04),mat('#6fdcff' if s<0 else '#ff9a3a',emit=9),(s*random.uniform(.3,3.4),random.uniform(-2,1.5),random.uniform(.2,3.8)))
    pile(45,0,-1.5,1.5,.22,seed=15,top=.2)
    render('dragon',look=(0,0,1.7),lens=50)
def slots():
    studio('#d81f7a','#22031c',bokeh=['#ff9ad0','#ffd27a','#fff'])
    g=empty((-.1,.4,0),(0,0,-9)); red=mat('#b00c2c',.35,.18,coat=1)
    box((3.3,1.3,3.1),red,loc=(0,0,1.55),bev=.16,parent=g); box((3.0,.2,1.55),GOLD(.15),loc=(0,-.62,1.75),bev=.08,parent=g); box((2.72,.2,1.28),mat('#0a0508',0,.3),loc=(0,-.66,1.75),bev=.03,parent=g)
    cyl(1.35,1.2,red,loc=(0,0,3.05),rot=(90,0,0),bev=.1,parent=g); tor(1.32,.07,GOLD(.15),loc=(0,-.62,3.05),rot=(90,0,0),parent=g)
    text('JACKPOT',.42,mat('#ffe27a',.3,.2,emit=2.2),loc=(0,-.66,3.05),ext=.05,parent=g); star((0,-.64,3.75),.27,GOLD(.1),parent=g)
    for i in range(3):
        x=(i-1)*.88; cyl(.78,.8,mat('#fffaf0',0,.25,coat=.8),loc=(x,-.12,1.75),rot=(0,90,0),bev=.02,parent=g)
        text('7',1.0,mat('#e00b2a',.15,.15,coat=1),loc=(x,-.93,1.75),ext=.04,bev=.02,parent=g)
    box((2.7,.03,.03),mat('#ffd23a',emit=5),loc=(0,-1.0,1.75),bev=.005,parent=g)
    for i in range(15):
        for z in (.88,2.62): sph(.05,mat('#fff0b0',emit=7),(-1.47+i*.21,-.74,z),parent=g)
    box((2.4,.55,.3),GOLD(.16),loc=(0,-.72,.32),bev=.08,parent=g)
    cyl(.2,.3,GOLD(),loc=(1.8,0,1.5),rot=(0,90,0),parent=g); tube([(1.95,0,1.5),(2.1,-.1,2.1),(2.15,-.2,2.9)],.065,SILVER(),parent=g); sph(.24,mat('#ff1f3d',0,.06,coat=1),(2.15,-.2,3.0),parent=g)
    pile(70,-.1,-1.35,1.0,.3,seed=21,top=.55)
    render('slots',look=(.1,0,2.05),lens=43)
def scratch():
    studio('#7a35d8','#10052c',bokeh=['#c08bff','#8aff6a','#ffd27a'])
    g=empty((0,.1,1.75),(74,0,-12)); box((3.9,2.75,.07),mat('#4a14a8',.25,.25,coat=1),bev=.03,parent=g); box((3.98,2.83,.05),GOLD(.15),loc=(0,0,-.02),bev=.025,parent=g)
    text('RASCA Y GANA',.44,GOLD(.15),loc=(0,1.03,.05),rot=(0,0,0),ext=.03,bev=.01,parent=g)
    for i in range(3):
        x=(i-1)*1.2; box((1.08,1.35,.04),mat('#fff7e2',0,.4),loc=(x,-.2,.05),bev=.02,parent=g)
        d=empty((x,-.2,.08),(0,0,0)); d.parent=g
        if i<2:
            prism([(-.4,.12),(-.24,.34),(.24,.34),(.4,.12),(0,-.42)],.09,mat('#22c8f0',.35,.07,emit=.3,coat=1),(0,0,.04),bev=.035,parent=d)
            for px in (-.2,.2): prism([(px-.12,.13),(px,.3),(px+.12,.13)],.02,mat('#d8faff',.2,.05,emit=.6),(0,0,.09),bev=.004,parent=d)
        else:
            random.seed(3); poly=[(-.52,.65),(.52,.65),(.52,-.65),(-.15,-.65)]; zz=[(-.15+(-.37)*k/14+random.uniform(-.09,.09),-.65+1.3*k/14) for k in range(1,14)]
            prism(poly+zz,.03,mat('#c4c8d2',1,.33,noise=60),(0,0,.0),bev=0,parent=d); text('?',.7,mat('#878d9c',1,.4),loc=(.17,0,.02),rot=(0,0,0),ext=.01,bev=.004,parent=d)
    random.seed(8)
    for i in range(70): box((random.uniform(.03,.12),random.uniform(.02,.05),.008),mat('#c4c8d2',1,.35),loc=(random.uniform(.3,1.3),random.uniform(-1.3,-.3),.1),rot=(random.uniform(-40,40),random.uniform(-40,40),random.uniform(0,180)),bev=0,parent=g)
    coin(.62,(1.0,-1.05,1.5),(74,-12,-20),GOLD(.15),'S/')
    pile(40,-1.8,-1.4,.6,.25,seed=31,top=.3); pile(24,2.0,-1.5,.4,.2,seed=32,top=.2)
    render('scratch',look=(0,0,1.65),lens=50)
def coinflip():
    studio('#e0a01c','#1c1003',bokeh=['#ffd27a','#fff0c0','#ff9d2e'])
    coin(1.55,(0,0,2.05),(80,-8,-20),GOLD(.15),'S/',symsize=1.2)
    for p,r,s in [((-2.4,.5,2.9),(40,35,0),.42),((2.35,.3,3.1),(65,-40,20),.46),((2.5,-.6,1.5),(20,30,0),.34),((-2.35,-.4,1.35),(75,25,10),.38)]: coin(s,p,r,GOLD(.18),'S/')
    for i in range(3): tor(1.95+i*.22,.012,mat('#ffd76a',emit=4-i),loc=(0,.4,2.05),rot=(72,-8,-20))
    pile(110,0,-.9,1.8,.45,seed=41,top=.4)
    render('coinflip',look=(0,0,1.75),lens=50)
def fishing():
    studio('#1fa0e8','#032040',bokeh=['#bff0ff','#fff','#ffd27a'],wall=1.2)
    # agua
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=300,y_subdivisions=220,size=1); o=last(); o.scale=(16,11,1); o.location=(0,1,.42)
    for v in o.data.vertices:
        x,y=v.co.x*16,v.co.y*11+1; d=math.hypot(x-.1,(y+.1)); v.co.z=.05*math.sin(x*2.1+y*1.2)+.035*math.sin(y*4.3-x*1.7)+.16*math.sin(d*6.5)*math.exp(-d*.75)
    fin(o,mat('#0a6fae',.15,.05,coat=1))
    fg=mat('#ff9a14',.65,.2,coat=1); g=empty((-.1,-.1,2.0),(0,-38,-14))
    # cuerpo a lo largo de X (cabeza +X)
    sph(1,fg,scale=(1.12,.42,.62),parent=g); sph(1,mat('#ffe9a8',.4,.25,coat=1),loc=(.1,0,-.14),scale=(.93,.385,.5),parent=g)
    sc=mat('#ffc23c',.85,.2)
    for i in range(11):
        for j in range(-4,5):
            u=.55-i*.14; ph=j*.24+(.12 if i%2 else 0); k=math.sqrt(max(0,1-u*u))
            for s in (-1,1): 
                y=s*.42*k*math.cos(ph); z=.62*k*math.sin(ph)
                if z>-.33: sph(.105,sc,(u*1.12,y*.985,z*.985),scale=(1,.28,.95),rot=(0,0,s*math.degrees(-u*.4)),parent=g)
    fm=mat('#ff6a0a',.4,.22,coat=1)
    def fin3(poly,loc,rot): 
        o=prism(poly,.07,fm,loc,rot,.03,g)
    fin3([(0,.16),(-.75,.85),(-.62,.1),(-.66,-.05),(-.75,-.8),(0,-.16)],(-1.0,0,0),(90,0,0))
    fin3([(.45,0),(.2,.42),(-.2,.5),(-.6,.3),(-.5,0)],(0,0,.55),(90,0,0)); fin3([(.2,0),(-.15,-.36),(-.35,-.05)],(0,0,-.52),(90,0,0))
    fin3([(.1,.05),(-.5,-.28),(-.42,.12)],(.32,-.42,-.12),(70,0,0))
    for s in (-1,1): sph(.15,mat('#ffffff',0,.1,coat=1),(.72,s*.27,.14),parent=g); sph(.085,mat('#08080c',0,.05,coat=1),(.77,s*.37,.15),parent=g); sph(.025,mat('#ffffff',emit=4),(.8,s*.445,.18),parent=g)
    sph(.11,mat('#7a1c06',0,.4),(1.09,0,-.04),scale=(.6,.9,.7),parent=g)
    # anzuelo e hilo
    tube([(1.05,-.35,3.9),(1.0,-.35,3.1),(1.0,-.35,2.75),(.95,-.35,2.55),(.75,-.35,2.6),(.72,-.35,2.78)],.035,SILVER())
    tube([(1.05,-.35,3.9),(1.5,-.2,5.0),(2.1,0,6)],.012,mat('#ffffff',emit=.6))
    cyl(.16,.2,mat('#f3f3f3',0,.2,coat=1),loc=(1.05,-.35,3.4)); sph(.17,mat('#e01028',0,.1,coat=1),(1.05,-.35,3.5))
    random.seed(7); w=mat('#c8f1ff',.1,.04,coat=1,trans=.6)
    for i in range(150):
        a=random.uniform(0,6.28); d=abs(random.gauss(.75,.4)); sph(random.uniform(.018,.075),w,(-.55+d*math.cos(a),-.1+d*math.sin(a)*.8,.45+random.expovariate(1.6)))
    render('fishing',look=(.1,0,1.85),lens=50)
def chest():
    studio('#e0801c','#1d0c03',bokeh=['#ffd27a','#ff9a3a','#fff'])
    W=wood('#7a3b14','#3a1a08'); g=empty((0,.5,0),(0,0,-14))
    for y,s in ((-.8,(3.2,.14,1.35)),(.8,(3.2,.14,1.35))): box(s,W,loc=(0,y,.72),bev=.03,parent=g)
    for x in (-1.53,1.53): box((.14,1.6,1.35),W,loc=(x,0,.72),bev=.03,parent=g)
    box((3.1,1.6,.7),mat('#2a1206'),loc=(0,0,.4),bev=.02,parent=g)
    for x in (-1.2,1.2): box((.24,.1,1.42),GOLD(),loc=(x,-.89,.72),bev=.025,parent=g)
    for z in (.1,1.34): box((3.34,1.82,.12),GOLD(.2) ,loc=(0,0,z),bev=.03,parent=g) if z<.5 else [box((3.34,.18,.12),GOLD(),loc=(0,-.85,z),bev=.03,parent=g)]
    box((.62,.14,.7),GOLD(.14),loc=(0,-.93,1.05),bev=.05,parent=g); cyl(.09,.06,mat('#0a0503'),loc=(0,-1.01,1.1),rot=(90,0,0),bev=.004,parent=g); box((.07,.06,.22),mat('#0a0503'),loc=(0,-1.0,.97),bev=.005,parent=g)
    for x in (-1.2,1.2):
        for z in (.35,.75,1.12): sph(.05,GOLD(.1),(x,-.95,z),parent=g)
    # tapa
    L=empty((0,.85,1.42),(-68,0,0)); L.parent=g; pr=[(-.0,0)]
    arc=[(.85*math.cos(math.pi*k/24)-.85,.75*math.sin(math.pi*k/24)) for k in range(25)]; inn=[(.73*math.cos(math.pi*k/24)-.85,.63*math.sin(math.pi*k/24)) for k in range(25)][::-1]
    prism(arc+inn,3.2,W,loc=(0,0,0),rot=(90,0,90),bev=.01,parent=L)
    for x in (-1.2,1.2,): prism([(p[0]*1.03+.02,p[1]*1.05) for p in arc]+inn,.24,GOLD(),loc=(x,0,0),rot=(90,0,90),bev=.015,parent=L)
    for x in (-1.6,1.6): prism(arc,.1,GOLD(.2),loc=(x,0,0),rot=(90,0,90),bev=.02,parent=L)
    random.seed(2)
    for i in range(190):
        x,y=random.uniform(-1.35,1.35),random.uniform(-.68,.68); z=1.12+.62*(1-(x/1.6)**2)*(1-(y/1.0)**2)*random.uniform(.75,1)
        q=empty((x,y,z),(random.uniform(-45,45),random.uniform(-45,45),0)); q.parent=g; cyl(.23,.045,GOLD(.18),bev=.012,parent=q,v=48); tor(.2,.018,GOLD(),loc=(0,0,.022),parent=q)
    for p,c,r in [((-.7,-.35,1.72),'#e00d38',.24),((.15,-.55,1.8),'#12c46a',.27),((.85,-.15,1.78),'#1a6cff',.24),((-.15,.2,2.0),'#b52cff',.22)]: gem(r,p,c,(-30,12,0))
    area((0,.3,3.2),1,160,'#ffc84a',(0,.4,1.4))
    pile(60,-.2,-1.35,1.5,.3,seed=51,top=.25); gem(.26,(1.75,-1.35,.3),'#e00d38',(60,20,0)); gem(.24,(-1.9,-1.4,.3),'#1a6cff',(50,-20,0))
    render('chest',look=(0,0,1.55),lens=52,cam=(0,-9,3.4))
def garra():
    studio('#1d8fe8','#03122a',bokeh=['#7fd4ff','#ff7ad0','#ffd27a'])
    c=SILVER(.12); cyl(.14,2.2,c,loc=(0,0,4.6)); cyl(.42,.34,c,loc=(0,0,3.55),bev=.06); lathe([(0,3.45),(.5,3.42),(.55,3.25),(.4,3.05),(0,3.0)],GOLD(.14)); tor(.52,.03,mat('#35d0ff',emit=6),loc=(0,0,3.36))
    for k in range(3):
        g=empty((0,0,0),(0,0,-90+120*k+30)); tube([(.3,0,3.2),(.95,0,3.05),(1.25,0,2.4),(1.15,0,1.75),(.8,0,1.4),(.62,0,1.42)],.1,c,parent=g,taper=[1,1.1,1.05,.95,.75,.35]); sph(.13,GOLD(),(1.2,0,2.62),parent=g)
    # regalo dorado
    q=empty((0,0,2.05),(8,-10,24)); box((1.12,1.12,1.0),mat('#e01648',.3,.18,coat=1),bev=.06,parent=q); 
    for s in ((1.15,.24,1.03),(.24,1.15,1.03)): box(s,GOLD(.15),bev=.02,parent=q)
    for a in (-1,1): tor(.2,.055,GOLD(.15),loc=(a*.2,0,.62),rot=(90,a*25,0),parent=q)
    # premios
    cols=['#ff3a7a','#1fb0ff','#ffb400','#25c46a','#9a4bff','#ff6a1a']; random.seed(6); pts=[]
    for t in range(6000):
        r=random.uniform(.3,.5); p=(random.uniform(-3.4,3.4),random.uniform(-1.9,2.4))
        if all(math.hypot(p[0]-a,p[1]-b)>(r+s)*.9 for a,b,s in pts): pts.append((*p,r))
    for i,(x,y,r) in enumerate(pts):
        cc=cols[i%6]
        if i%3==0: # huevo cápsula
            sph(r,mat(cc,.1,.1,coat=1),(x,y,r)); tor(r*1.0,r*.07,GOLD(),(x,y,r),(random.uniform(-40,40),random.uniform(-40,40),0))
        elif i%3==1: # osito
            m=mat(cc,0,.75,noise=55); sph(r*.85,m,(x,y,r*.8)); sph(r*.68,m,(x,y-.05,r*1.95))
            for s in (-1,1): sph(r*.26,m,(x+s*r*.52,y,r*2.45)); sph(r*.08,mat('#08080c',0,.05),(x+s*r*.24,y-.05-r*.61,r*2.08))
            sph(r*.27,mat('#fff0dc',0,.7),(x,y-.05-r*.55,r*1.82)); sph(r*.09,mat('#201010',0,.2),(x,y-.05-r*.82,r*1.88))
        else: star((x,y,r*.95),r*1.1,GOLD(.15),(80,random.uniform(-25,25),random.uniform(-20,20)),.25)
    for x in (-3.3,3.3): tube([(x,1.5,0),(x,1.5,7)],.07,mat('#35d0ff',emit=7))
    render('garra',look=(0,0,2.2),lens=46,cam=(0,-9,3.3))
def bingo():
    studio('#d81a34','#240309',bokeh=['#ffd27a','#ff6a5a','#fff'])
    red=mat('#c40f22',0,.4,emit=.55)
    for x,z,s in ((-2.35,3.35,.8),(2.35,3.35,.8)):
        g=empty((x,1.2,z),scale=s); sph(.8,red,scale=(1,1,.8),parent=g)
        for i in range(12): tor(.8,.014,GOLD(),rot=(90,0,i*15),scale=(1,.8,1),parent=g)
        for zz in (-.62,.62): cyl(.34,.16,GOLD(),loc=(0,0,zz),parent=g)
        for i in range(12): a=i*math.pi/6; tube([(.16*math.cos(a),.16*math.sin(a),-.7),(.2*math.cos(a),.2*math.sin(a),-1.4)],.018,mat('#ffb21a',.3,.4),parent=g)
        tube([(0,0,.7),(0,0,4)],.02,GOLD(),parent=g)
    lathe([(0,.1),(.7,.1),(.75,.2),(.5,.35),(.6,.55),(1.35,1.0),(1.62,1.35),(1.56,1.38),(1.25,1.1),(0,.8)],GOLD(.15))
    cols=['#e01835','#1766e8','#f2a800','#12a05a','#8a2be2','#ff6a00']
    B=[(-.88,-.25,1.72,8,.47),(.05,-.72,1.72,28,.5),(.95,-.25,1.72,6,.47),(-.45,.5,1.8,19,.46),(.55,.5,1.8,35,.46)]
    for i,(x,y,z,n,r) in enumerate(B): ball(n,r,(x,y,z),cols[i],(-8,x*-10,x*5))
    sph(.56,mat('#fff3ea',.15,.12,coat=1),(.05,-.05,2.62)); tor(.44,.05,GOLD(),(.05,-.05,2.2))
    ball(12,.42,(-1.95,-1.2,.42),cols[3],(-14,-10,10)); ball(3,.42,(1.95,-1.2,.42),cols[4],(-14,10,-10))
    pile(60,0,-1.45,1.3,.28,seed=61,top=.25)
    render('bingo',look=(0,0,1.85),lens=48)
def dados():
    studio('#3a47e0','#050526',bokeh=['#8a9bff','#ffd27a','#fff'])
    P={1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],4:[(-1,-1),(1,1),(-1,1),(1,-1)],5:[(-1,-1),(1,1),(-1,1),(1,-1),(0,0)],6:[(-1,-1),(1,1),(-1,1),(1,-1),(-1,0),(1,0)]}
    def die(s,loc,rot,m,pm):
        g=empty(loc,rot); box((s,)*3,m,bev=s*.13,parent=g); h=s/2; d=s*.25
        for n,(ax,sg) in {5:(2,1),2:(2,-1),6:(1,-1),1:(1,1),3:(0,1),4:(0,-1)}.items():
            for u,v in P[n]:
                p=[0,0,0]; o=[k for k in range(3) if k!=ax]; p[ax]=sg*h; p[o[0]]=u*d; p[o[1]]=v*d; sc=[1,1,1]; sc[ax]=.22
                sph(s*.095,pm,p,scale=sc,parent=g)
    die(1.65,(-1.05,.1,1.35),(24,18,32),GOLD(.2),mat('#1a0d02',.2,.2,coat=1)); die(1.45,(1.25,-.35,1.0),(-14,-20,-28),mat('#c20a26',.1,.08,coat=1),mat('#fffdf2',0,.2,emit=.4))
    for (x,y),n,c in (((-2.75,.9),7,'#0f8f50'),((2.75,1.0),9,'#1c4fd8'),((2.1,1.9),6,'#111118')):
        for i in range(n):
            g=empty((x+random.uniform(-.04,.04),y,.09+i*.17),(0,0,i*23)); cyl(.55,.16,mat(c,0,.25,coat=1),bev=.02,parent=g); tor(.36,.02,GOLD(),(0,0,.08),parent=g)
            for k in range(8): a=k*45; box((.06,.2,.165),mat('#fffaf0',0,.3),loc=(.53*math.cos(R(a)),.53*math.sin(R(a)),0),rot=(0,0,a),bev=.01,parent=g)
    pile(70,0,-1.4,1.7,.28,seed=71,top=.25)
    for p,r in [((-.1,.8,3.2),(60,30,0)),((2.3,.3,3.0),(40,-35,0)),((-2.5,.2,3.1),(70,20,0))]: coin(.3,p,r)
    render('dados',look=(0,0,1.5),lens=52)
if __name__=='__main__':
    import time
    for n in sys.argv[1:]:
        import lib; lib._m.clear(); lib._f.clear(); reset(); t=time.time()
        try: globals()[n](); print('DONE',n,round(time.time()-t),flush=True)
        except Exception: import traceback; traceback.print_exc()

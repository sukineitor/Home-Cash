import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
import mathutils
N=48
def sm(o,l=2):
    s=o.modifiers.new('s','SUBSURF'); s.levels=1; s.render_levels=l; return o
def setpts(o,pts):
    for i,p in enumerate(pts): o.data.splines[0].points[i].co=(*p,1)
def fluffy(o,st=.09,sc=.12):
    t=bpy.data.textures.new('c','CLOUDS'); t.noise_scale=sc; d=o.modifiers.new('d','DISPLACE'); d.texture=t; d.strength=st; d.mid_level=.4; return o
def pbr(col,metal=0,rough=.4,coat=0,bumps=(),sheen=0,sss=0,rvar=0,blush=False,img=None):
    # bumps: (escala, fuerza, distancia)
    m=bpy.data.materials.new('p'); m.use_nodes=True; n=m.node_tree; L=n.links.new; b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED'); I=b.inputs
    I['Base Color'].default_value=hexc(col); I['Metallic'].default_value=metal; I['Roughness'].default_value=rough; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.08
    I['Sheen Weight'].default_value=sheen; I['Sheen Roughness'].default_value=.4; I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(.12,.07,.04)
    co=n.nodes.new('ShaderNodeTexCoord'); prev=None
    for sc,st,di in bumps:
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=sc; t.inputs['Detail'].default_value=5; L(co.outputs['Object'],t.inputs['Vector'])
        u=n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=st; u.inputs['Distance'].default_value=di; L(t.outputs[0],u.inputs['Height'])
        if prev: L(prev.outputs[0],u.inputs['Normal'])
        prev=u
    if prev: L(prev.outputs[0],I['Normal'])
    if rvar:
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=5; t.inputs['Detail'].default_value=9; t.inputs['Roughness'].default_value=.7; L(co.outputs['Object'],t.inputs['Vector'])
        q=n.nodes.new('ShaderNodeMapRange'); q.inputs[1].default_value=.35; q.inputs[2].default_value=.7; q.inputs[3].default_value=max(.05,rough-rvar); q.inputs[4].default_value=rough+rvar; L(t.outputs[0],q.inputs[0]); L(q.outputs[0],I['Roughness'])
    if blush:
        prevc=None
        for k in (-1,1):
            mp=n.nodes.new('ShaderNodeVectorMath'); mp.operation='DISTANCE'; mp.inputs[1].default_value=(k*.64,-.14,.45); L(co.outputs['Object'],mp.inputs[0])
            q=n.nodes.new('ShaderNodeMapRange'); q.interpolation_type='SMOOTHSTEP'; q.inputs[1].default_value=.27; q.inputs[2].default_value=.02; q.inputs[3].default_value=0; q.inputs[4].default_value=.8; L(mp.outputs['Value'],q.inputs[0])
            x=n.nodes.new('ShaderNodeMix'); x.data_type='RGBA'; x.inputs[6].default_value=hexc(col); x.inputs[7].default_value=hexc('#f2503a'); L(q.outputs[0],x.inputs[0])
            if prevc: L(prevc.outputs[2],x.inputs[6])
            prevc=x
        L(prevc.outputs[2],I['Base Color'])
    if img:
        t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(BASE+'/'+img); L(co.outputs['UV'],t.inputs[0]); L(t.outputs[0],I['Base Color'])
    return m
def last_iris(i,m):
    # cúpula del iris con la textura proyectada
    for o in list(i.children): bpy.data.objects.remove(o)
    o=sph(.185,m,(0,0,.082),(1,1.1,.42),parent=i); l=o.data.uv_layers.active
    for p in o.data.polygons:
        for li in p.loop_indices: v=o.data.vertices[o.data.loops[li].vertex_index].co; l.data[li].uv=(.5+v.x/.185*.5,.5+v.y/.185*.5)
    return o
def quad(w,h,m,loc,rot,parent,bend=0,seg=10):
    vs=[];fs=[];uv=[]
    for i in range(seg+1):
        for j in range(seg+1): u=i/seg;v=j/seg; vs.append(((u-.5)*w,bend*((2*u-1)**2)+bend*.7*math.sin(v*3.1),(v-.5)*h)); uv.append((u,v))
    for i in range(seg):
        for j in range(seg): a=i*(seg+1)+j; fs.append((a,a+seg+1,a+seg+2,a+1))
    me=bpy.data.meshes.new('q'); me.from_pydata(vs,[],fs); l=me.uv_layers.new()
    for p in me.polygons:
        for li in p.loop_indices: l.data[li].uv=uv[me.loops[li].vertex_index]
    o=bpy.data.objects.new('q',me); bpy.context.collection.objects.link(o); return fin(o,m,loc,rot,parent=parent)
def hairs(o,m,count=1500,length=.09,child=14,rad=.004,rough=.05,clump=.25):
    o.data.materials.append(m); o.modifiers.new('h','PARTICLE_SYSTEM'); s=o.particle_systems[-1].settings
    s.type='HAIR'; s.count=count; s.hair_length=length; s.hair_step=4; s.child_type='INTERPOLATED'; s.rendered_child_count=child; s.child_length=.95
    s.clump_factor=clump; s.roughness_1=rough; s.roughness_endpoint=rough*1.4; s.roughness_2=rough*.6; s.root_radius=1; s.tip_radius=.25; s.radius_scale=rad; s.material=len(o.data.materials); s.render_step=3; return o
def hairmat(c1,rough=.35,mel=None):
    m=bpy.data.materials.new('hm'); m.use_nodes=True; b=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=hexc(c1); b.inputs['Roughness'].default_value=rough; b.inputs['Sheen Weight'].default_value=.3; return m
def strands(pts,tap,rad,m,parent,n=170,seed=1,loc=(0,0,0),th=.011):
    # mechones finos que siguen la forma
    random.seed(seed); c=bpy.data.curves.new('st','CURVE'); c.dimensions='3D'; c.bevel_depth=th; c.bevel_resolution=1; c.resolution_u=5; c.materials.append(m)
    for i in range(n):
        a=random.random()*6.283; q=math.sqrt(random.random()); s0=random.choice([0,0,0,1]) if len(pts)>4 else 0; s1=len(pts)-random.choice([0,0,1]); P=pts[s0:s1]; T=tap[s0:s1]
        s=c.splines.new('NURBS'); s.points.add(len(P)-1); dr=random.uniform(-.5,.5)
        for j,(p,t) in enumerate(zip(P,T)):
            aa=a+dr*j*.5; jt=.009; s.points[j].co=(p[0]+random.gauss(0,jt),p[1]+q*rad*t*math.cos(aa)+random.gauss(0,jt),p[2]+q*rad*t*math.sin(aa)*.8+random.gauss(0,jt),1); s.points[j].radius=1 if j<len(P)-1 else .25
        s.use_endpoint_u=True; s.order_u=4
    o=bpy.data.objects.new('st',c); bpy.context.collection.objects.link(o); o.parent=parent; o.location=loc; return o
class Don:
    def __init__(s,hat=True):
        gold=pbr('#f2b23a',1,.2,0,[(3,.06,.05),(90,.07,.01)],rvar=.1); face=pbr('#ffb92e',.4,.34,.45,[(4,.08,.05),(70,.1,.01)],rvar=.08,blush=True); blue=pbr('#0b4fb8',.3,.22,1,[(60,.05,.01)])
        white=pbr('#f7f4ee',0,.75,0,[(45,.35,.012),(5,.25,.05)],sheen=.5,sss=.15); fur=pbr('#f3efe8',0,.9); red=pbr('#b30a1c',0,.75,0,[(2.6,.55,.12),(110,.45,.012)],sheen=.35); dark=pbr('#20100a',0,.5)
        s.furh=hairmat('#ffffff',.6); s.hh=hairmat('#3a1d0d',.28); fh=s.furh
        limb=pbr('#e39a1e',.75,.3,.3,[(5,.12,.05),(80,.08,.01)],rvar=.08); black=pbr('#140d0b',0,.3,.55,[(28,.35,.02),(6,.15,.04)],rvar=.08); eyew=pbr('#f8f6f2',0,.12,1,sss=.2); irism=pbr('#fff',0,.08,1,img='iris.png')
        s.root=empty(); s.body=empty((0,0,2.12)); s.body.parent=s.root
        b=s.b=empty((0,0,0),(90,0,0)); b.parent=s.body
        # moneda: canto estriado, aro azul con puntos y cara abombada
        cyl(1.3,.62,gold,bev=.1,parent=b,v=128)
        for i in range(60):
            a=2*math.pi*i/60; box((.07,.05,.46),gold,(1.31*math.cos(a),1.31*math.sin(a),0),(0,0,math.degrees(a)+90),.018,b)
        tor(1.2,.1,gold,(0,0,.31),parent=b); tor(1.2,.1,gold,(0,0,-.31),parent=b)
        lathe([(1.14,.28),(1.12,.35),(1.0,.35),(.96,.3)],blue,parent=b)
        for i in range(28):
            a=2*math.pi*i/28; sph(.033,gold,(1.055*math.cos(a),1.055*math.sin(a),.355),parent=b)
        tor(.96,.045,gold,(0,0,.34),parent=b)
        lathe([(.95,.3),(.85,.42),(.6,.53),(.3,.585),(.0001,.6)],face,parent=b)
        # ojos
        s.eyes=[]
        for k in (-1,1):
            e=empty((k*.33,.2,.5),(0,k*9,0)); e.parent=b; s.eyes.append(e)
            sph(.29,eyew,(0,0,0),(.86,1.12,.5),parent=e)
            i=empty((-k*.045,0,.0)); i.parent=e
            quad(.37,.4,irism,(0,0,.0),(-90,0,0),i); o=last_iris(i,irism)
            sph(.042,mat('#ffffff',emit=2),(.055,.075,.185),(1,1,.5),parent=i); sph(.022,mat('#ffffff',emit=2),(-.05,-.06,.18),(1,1,.5),parent=i)
        s.lids=[]
        for k in (-1,1): s.lids.append(tube([(k*.33-.25,.1,.585),(k*.33-.13,.24,.63),(k*.33+.13,.24,.63),(k*.33+.25,.1,.585)],.036,dark,b,taper=[.5,1,1,.5]))
        s.brows=[]
        for k in (-1,1):
            w=strands([(k*.1,-.02,0),(k*.24,.08,.02),(k*.4,.07,-.03),(k*.53,-.04,-.1)],[.8,1.2,1,.35],.06,s.hh,b,90,k+5,(0,.6,.52),.01); s.brows.append(w)
        sph(.115,pbr('#ee8f22',.25,.34,.5,[(70,.12,.01)],sss=.1),(0,-.06,.66),(1.15,.95,.9),parent=b)
        # bigote y sonrisa
        for k in (-1,1): mp=[(0,-.2,.66),(k*.16,-.17,.7),(k*.34,-.28,.66),(k*.52,-.22,.58),(k*.58,-.09,.55),(k*.49,-.04,.55)]; mt=[1,1.25,1.0,.65,.42,.2]; tube(mp,.07,dark,b,taper=mt); strands(mp,mt,.098,s.hh,b,260,k+9)
        mo=prism([(-.27,-.33)]+[(.27*math.cos(math.pi+math.pi*i/20),-.33+.27*math.sin(math.pi+math.pi*i/20)) for i in range(1,20)]+[(.27,-.33)],.1,mat('#6b0d14',0,.4),(0,0,.605),(9,0,0),.02,b)
        sph(.14,mat('#ff5a66',0,.35,coat=.6),(0,-.51,.565),(1.1,.55,.35),(9,0,0),b)
        prism([(-.21,-.345),(-.19,-.41),(.19,-.41),(.21,-.345)],.05,white,(0,0,.645),(9,0,0),.018,b)
        # corbatín
        t=empty((0,-1.08,.5)); t.parent=b
        for k in (-1,1): sm(prism([(0,-.05),(k*.36,-.2),(k*.42,0),(k*.36,.2),(0,.05)][::k],.16,pbr('#0a7a40',0,.42,.1,[(3.5,.5,.08),(130,.35,.01)],sheen=.4),bev=.05,parent=t),1)
        sph(.11,gold,(0,0,.06),parent=t)
        # gorro
        s.hat=empty((-.02,1.0,0),(-90,0,0)); s.hat.parent=b
        if hat:
            br=tor(.86,.13,fur,(0,0,-.02),scale=(1,.62,1),parent=s.hat); hairs(br,fh,2600,.12,16,.0045,.06)
            s.cone=tube([(0,0,-.05),(0,0,.3),(.06,0,.75),(.3,0,1.1),(.72,0,1.15),(1.0,0,.85)],.82,red,s.hat,taper=[1,.97,.72,.46,.27,.14]); s.cone.scale=(1,.62,1)
            bd=empty((-.02,-.67,.0),(82,0,0)); bd.parent=s.hat; coin(.2,(0,0,0),(0,0,0),gold,None,.07,bd); text('HC',.2,mat('#7a3d00',.2,.4),(0,0,.04),(0,0,0),.012,.004,parent=bd)
            s.pom=hairs(sph(.17,fur,(1.03,0,.75),parent=s.hat),fh,1500,.13,16,.0045,.07)
        else:
            c=empty((.02,0,.1)); c.parent=s.hat; c.scale=(1,.62,1)
            n=7; pts=[]
            vs=[];fs=[];M=n*16
            for i in range(M):
                a=2*math.pi*i/M; u=(i%16)/16; h=.36+.42*abs(1-2*u)**1.0; rr=.72; hh=h
                for q,z in ((rr,0),(rr+.12*hh,hh),(rr+.12*hh-.07,hh),(rr-.07,0)): vs.append((q*math.cos(a-math.pi/2),q*math.sin(a-math.pi/2),z))
            for i in range(M):
                j=(i+1)%M
                for q in range(4): p=(q+1)%4; fs.append((i*4+q,j*4+q,j*4+p,i*4+p))
            me=bpy.data.meshes.new('k'); me.from_pydata(vs,[],fs); me.validate(); o=bpy.data.objects.new('k',me); bpy.context.collection.objects.link(o); fin(o,gold,(0,0,0),parent=c,smooth=False)
            tor(.74,.07,gold,(0,0,.02),parent=c); tor(.76,.035,gold,(0,0,.22),parent=c)
            for i in range(n):
                a=2*math.pi*i/n-math.pi/2; sph(.075,gold,(.82*math.cos(a),.82*math.sin(a),.82),(1,1.5,1),parent=c)
                a+=math.pi/n; sph(.065,mat('#e3142c' if i%2 else '#1fa8ff',0,.08,coat=1),(.77*math.cos(a),.77*math.sin(a),.12),(1,1.2,1),parent=c)
            sph(.68,mat('#0c4fc0',0,.6),(0,0,.12),(1,1,.75),parent=c)
        # piernas y botas
        s.legs=[]
        for k in (-1,1):
            l=tube([(k*.42,0,.95),(k*.46,0,.75),(k*.47,-.02,.5),(k*.47,-.02,.3)],.135,limb,s.root); s.legs.append(l)
            f=empty((k*.5,-.05,0),(0,0,k*14)); f.parent=s.root
            sph(.3,black,(0,-.16,.2),(.95,1.45,.72),parent=f); cyl(.21,.35,black,(0,.02,.32),bev=.04,parent=f); hairs(tor(.2,.07,fur,(0,.02,.5),parent=f),fh,900,.07,12,.004,.04); o=cyl(.31,.09,mat('#d99a1c',.8,.25),(0,-.15,.03),bev=.03,parent=f); o.scale=(1,1.45,1)
        # brazos
        s.armR=tube([(0,0,0)]*4,.125,limb,s.root); s.armL=tube([(0,0,0)]*4,.125,limb,s.root)
        def hand(k,fist):
            h=empty(); h.parent=s.root
            hairs(tor(.17,.06,fur,(0,0,.0),parent=h),fh,800,.065,12,.004,.04); sph(.25,white,(0,0,.24),(1,.62,1.05),parent=h)
            if not fist:
                for a,l in ((-27,.33),(-9,.4),(9,.4),(27,.33)):
                    x=math.sin(R(a)); z=math.cos(R(a)); tube([(x*.14,0,.24+z*.12),(x*.3,0,.24+z*.3),(x*(.22+l),-.03,.24+z*(.14+l))],.088,white,h,taper=[1,1.05,.95]); sph(.084,white,(x*(.22+l),-.03,.24+z*(.14+l)),parent=h)
            else:
                for i in range(4): sph(.1,white,(-.16+i*.107,-.17,.27-.012*abs(i-1.5)),(.62,.95,1.25),parent=h)
            a=[(-k*.15,-.04,.14),(-k*.3,-.08,.2),(-k*.37,-.1,.36)] if not fist else [(-k*.18,-.08,.16),(-k*.12,-.24,.2),(k*.03,-.28,.24)]
            tube(a,.09,white,h,taper=[1.1,1.05,.95]); sph(.085,white,a[-1],parent=h); return h
        s.hR=hand(-1,False); s.hL=hand(1,True)
        # abanico de billetes
        s.bills=[]; bm=pbr('#fff',0,.75,0,[(60,.15,.01),(4,.3,.03)],img='bill.png')
        for i in range(5):
            p=empty((0,.03-.03*i,.2)); p.parent=s.hL; s.bills.append(p); pass
            quad(.5,1.05,bm,(0,0,.62),(0,0,0),p,bend=.02+.008*i)
    def pose(s,t):
        w=2*math.pi*t; sn=math.sin; cs=math.cos
        up=.5-.5*cs(2*w); up=up*.13            # dos rebotes por ciclo
        sq=1+.025*cs(2*w+.5)
        s.body.location=(.05*sn(w),0,2.10+up); s.body.scale=(2-sq,1,sq); s.body.rotation_euler=(R(-3+1.5*sn(2*w)),R(3.5*sn(w)),R(9*sn(w)))
        M=mathutils.Matrix.LocRotScale(s.body.location,s.body.rotation_euler,s.body.scale)
        P=lambda *v: tuple(M@Vector(v))
        # saludo: dos vaivenes por ciclo de la mano derecha
        a=sn(3*w)*.5-.12
        sh=P(-1.22,0,-.12); el=P(-1.72,-.12,.02); c=Vector(el); hd=c+Vector((-.12+.42*a,-.22,.62)); 
        setpts(s.armR,[sh,tuple(Vector(sh).lerp(c,.75)+Vector((0,0,-.14))),tuple(c+Vector((-.03,0,.12))),tuple(hd)])
        s.hR.location=hd; s.hR.rotation_euler=(R(8),R(-9+27*a),0)
        sh=P(1.22,0,-.12); c=Vector(P(1.7,-.22,-.32)); hd=c+Vector((.06,-.28,.42+.05*sn(2*w)))
        setpts(s.armL,[sh,tuple(Vector(sh).lerp(c,.7)+Vector((0,0,-.1))),tuple(c),tuple(hd)])
        s.hL.location=hd; s.hL.rotation_euler=(R(6),R(12+4*sn(2*w+.6)),0)
        op=13+4*sn(2*w)
        for i,p in enumerate(s.bills): p.rotation_euler=(0,R((i-2)*op),0)
        for k,l in zip((-1,1),s.legs):
            top=P(k*.44,0,-1.12); setpts(l,[top,(k*.47,-.02,.8),(k*.49,-.03,.6),(k*.5,-.03,.4)])
        # parpadeo doble y cejas
        f=t*N; bl=max(max(0,1-abs(f-c)/1.6) for c in (17,40)); 
        for e,l in zip(s.eyes,s.lids):
            shut=bl>.7; e.scale=(1+.06*bl,1-.85*bl,1-.25*bl) if not shut else (.001,)*3; l.scale=(1,1,1) if shut else (.001,)*3
        for b_ in s.brows: b_.location.y=.6+.035*sn(3*w)-.04*bl
        s.hat.rotation_euler=(R(-90),R(0),R(-6+2.5*sn(w-.6)))
        if hasattr(s,'cone'):
            d=.09*sn(2*w-1.3); x=.07*sn(w-1)
            setpts(s.cone,[(0,0,-.05),(0,0,.3),(.06,0,.75),(.3+x*.5,0,1.1+d*.3),(.72+x,0,1.15+d*.7),(1.0+x,0,.85+d)]); s.pom.location=(1.03+x*1.1,0,.75+d*1.15)
def lights():
    sc=bpy.context.scene; w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; n=w.node_tree
    bg=next(x for x in n.nodes if x.type=='BACKGROUND'); bg.inputs[1].default_value=.75
    tc=n.nodes.new('ShaderNodeTexCoord'); sx=n.nodes.new('ShaderNodeSeparateXYZ'); rr=n.nodes.new('ShaderNodeValToRGB'); mr=n.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-1
    el=rr.color_ramp.elements; el[0].color=(.1,.09,.16,1); el[0].position=.35; el[1].color=(1,.95,.86,1); el[1].position=.75; e=el.new(.55); e.color=(.4,.36,.34,1)
    n.links.new(tc.outputs['Generated'],sx.inputs[0]);n.links.new(sx.outputs[2],mr.inputs[0]);n.links.new(mr.outputs[0],rr.inputs[0]);n.links.new(rr.outputs[0],bg.inputs[0])
    area((-4,-6,6.5),2.2,700,'#fff3e0',(0,0,2)); area((5,-4,3),2.5,230,'#dfe8ff',(0,0,2)); area((3.5,4,5),2.5,700,'#59b7ff',(0,0,2)); area((-4,4,4),2.5,600,'#ffb84d',(0,0,2)); area((0,-8,2),4,90,'#ffffff',(0,0,2))
def setup(res,samples):
    sc=bpy.context.scene; c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); sc.camera=o
    cam=Vector((.1,-13,2.7)); look=Vector((.22,0,2.05)); o.location=cam; o.rotation_euler=(look-cam).to_track_quat('-Z','Y').to_euler(); c.lens=84
    sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.cycles.max_bounces=5; sc.cycles.caustics_reflective=False; sc.cycles.caustics_refractive=False; sc.cycles.sample_clamp_indirect=5; sc.cycles.seed=1
    sc.render.resolution_x=sc.render.resolution_y=res; sc.render.film_transparent=True; sc.render.image_settings.color_mode='RGBA'; sc.view_settings.view_transform='Khronos PBR Neutral'; sc.view_settings.exposure=.15; sc.render.use_persistent_data=False
if __name__=='__main__':
    import time
    mode=sys.argv[1]; res=int(sys.argv[2]); sp=int(sys.argv[3]); fr=[int(x) for x in sys.argv[4].split(',')] if ',' in sys.argv[4] or '-' not in sys.argv[4] else list(range(int(sys.argv[4].split('-')[0]),int(sys.argv[4].split('-')[1])))
    reset(); lights(); setup(res,sp); d=Don(mode!='nohat')
    for f in fr:
        out=f'{BASE}/out/{mode}_{f:02d}.png'
        t=time.time(); d.pose(f/N); bpy.context.scene.render.filepath=out; bpy.ops.render.render(write_still=True); print('F',f,round(time.time()-t,1),flush=True)

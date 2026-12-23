import bpy, math, random, sys
from mathutils import Vector
R=math.radians; import os; BASE=os.path.dirname(os.path.abspath(__file__))
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def hexc(h):
    h=h.lstrip('#'); h=h if len(h)==6 else ''.join(x*2 for x in h); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
_m={}
def mat(col='#ffffff',metal=0,rough=.35,emit=0,trans=0,coat=0,noise=0,alpha=1,ior=1.45):
    k=(col,metal,rough,emit,trans,coat,noise,alpha)
    if k in _m: return _m[k]
    m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree; b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=hexc(col); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.05
    b.inputs['IOR'].default_value=ior; b.inputs['Alpha'].default_value=alpha
    if emit: b.inputs['Emission Color'].default_value=hexc(col); b.inputs['Emission Strength'].default_value=emit
    if noise:
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=noise; t.inputs['Detail'].default_value=6
        bu=n.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.25; bu.inputs['Distance'].default_value=.03
        n.links.new(t.outputs[0],bu.inputs['Height']); n.links.new(bu.outputs[0],b.inputs['Normal'])
    _m[k]=m; return m
GOLD=lambda r=.2:mat('#ffcb52',1,r)
SILVER=lambda r=.18:mat('#dfe4ee',1,r)
def wood(c1='#5b2c10',c2='#2a1206',scale=2.2):
    m=bpy.data.materials.new('w'); m.use_nodes=True; n=m.node_tree; b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED')
    co=n.nodes.new('ShaderNodeTexCoord'); mp=n.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.6,4,4)
    t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=10; t.inputs['Distortion'].default_value=1.5
    r=n.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=hexc(c2); r.color_ramp.elements[1].color=hexc(c1)
    r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.65
    n.links.new(co.outputs['Object'],mp.inputs[0]); n.links.new(mp.outputs[0],t.inputs['Vector']); n.links.new(t.outputs[0],r.inputs[0]); n.links.new(r.outputs[0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=.38; b.inputs['Coat Weight'].default_value=.4; return m
def fin(o,m,loc=(0,0,0),rot=(0,0,0),bev=0,smooth=True,parent=None,scale=None,seg=4):
    o.location=loc; o.rotation_euler=[R(a) for a in rot]
    if scale: o.scale=scale
    if m: o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=R(40)
    if smooth and o.type=='MESH':
        for p in o.data.polygons: p.use_smooth=True
        w=o.modifiers.new('n','WEIGHTED_NORMAL') if bev else None
    if parent: o.parent=parent
    return o
def last(): return bpy.context.view_layer.objects.active
def box(s,m,loc=(0,0,0),rot=(0,0,0),bev=.05,parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1); o=last(); o.data.transform(__import__('mathutils').Matrix.Diagonal((*s,1)))
    return fin(o,m,loc,rot,bev,parent=parent)
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),bev=.03,v=96,parent=None,r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,vertices=v)
    return fin(last(),m,loc,rot,bev or .001,parent=parent)
def sph(r,m,loc=(0,0,0),scale=None,rot=(0,0,0),parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=64,ring_count=32); return fin(last(),m,loc,rot,parent=parent,scale=scale)
def tor(R1,r,m,loc=(0,0,0),rot=(0,0,0),parent=None,scale=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R1,minor_radius=r,major_segments=128,minor_segments=24); return fin(last(),m,loc,rot,parent=parent,scale=scale)
def empty(loc=(0,0,0),rot=(0,0,0),scale=1):
    o=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=[R(a) for a in rot]; o.scale=(scale,)*3; return o
_f={}
def text(s,size,m,loc=(0,0,0),rot=(90,0,0),ext=.05,bev=.012,font='fr.ttf',parent=None,m2=None):
    if font not in _f: _f[font]=bpy.data.fonts.load(BASE+'/'+font)
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.font=_f[font]; c.extrude=ext; c.bevel_depth=bev; c.bevel_resolution=3
    c.align_x='CENTER'; c.align_y='CENTER'; o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o)
    bpy.context.view_layer.update(); bb=[Vector(v) for v in o.bound_box]
    cx=(min(v.x for v in bb)+max(v.x for v in bb))/2; cy=(min(v.y for v in bb)+max(v.y for v in bb))/2
    for sp in c.splines: pass
    p=empty(loc,rot); 
    if parent: p.parent=parent
    o.parent=p; o.location=(-cx,-cy,0); c.materials.append(m); return p
def lathe(pts,m,loc=(0,0,0),rot=(0,0,0),parent=None,steps=128,smooth=True):
    # pts: [(r,z)]
    vs=[];fs=[];n=len(pts)
    for i in range(steps):
        a=2*math.pi*i/steps
        for r,z in pts: vs.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(steps):
        for j in range(n-1): fs.append((i*n+j,((i+1)%steps)*n+j,((i+1)%steps)*n+j+1,i*n+j+1))
    me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); me.validate(); o=bpy.data.objects.new('l',me); bpy.context.collection.objects.link(o)
    o=fin(o,m,loc,rot,parent=parent); s=o.modifiers.new('s','SUBSURF'); s.levels=1; s.render_levels=2; return o
def tube(pts,r,m,parent=None,cyclic=False,loc=(0,0,0),rot=(0,0,0),taper=None):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.resolution_u=24; c.use_fill_caps=True
    s=c.splines.new('NURBS'); s.points.add(len(pts)-1)
    for i,p in enumerate(pts): s.points[i].co=(*p,1); s.points[i].radius=taper[i] if taper else 1
    s.use_endpoint_u=True; s.order_u=4 if len(pts)>3 else len(pts); s.use_cyclic_u=cyclic
    o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); c.materials.append(m); o.location=loc; o.rotation_euler=[R(a) for a in rot]
    if parent:o.parent=parent
    return o
def prism(poly,h,m,loc=(0,0,0),rot=(0,0,0),bev=.03,parent=None):
    n=len(poly); vs=[(x,y,-h/2) for x,y in poly]+[(x,y,h/2) for x,y in poly]
    fs=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    me=bpy.data.meshes.new('p'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('p',me); bpy.context.collection.objects.link(o)
    return fin(o,m,loc,rot,bev,parent=parent)
def coin(r,loc,rot,m=None,sym=None,h=None,parent=None,font='fr.ttf',symsize=1.15,m2=None):
    h=h or r*.16; m=m or GOLD(); g=empty(loc,rot); 
    if parent: g.parent=parent
    cyl(r,h,m2 or m,bev=h*.15,parent=g,v=128)
    for z in (h/2,-h/2): tor(r*.9,r*.055,m,loc=(0,0,z),parent=g)
    if sym:
        text(sym,r*symsize,m,loc=(0,0,h/2),rot=(0,0,0),ext=r*.05,bev=r*.018,font=font,parent=g)
        for i in range(40):
            a=2*math.pi*i/40; sph(r*.025,m,(r*.79*math.cos(a),r*.79*math.sin(a),h/2),parent=g)
    return g
def pile(n,cx,cy,sx,sy,r=.28,seed=1,m=None,top=0):
    random.seed(seed)
    for i in range(n):
        x=random.gauss(cx,sx); y=random.gauss(cy,sy); d=max(0,1-((x-cx)/(2*sx))**2-((y-cy)/(2*sy))**2)
        g=empty((x,y,.05+random.random()*top*d),(random.uniform(-28,28),random.uniform(-28,28),random.uniform(0,360)))
        cyl(r,r*.17,m or GOLD(),bev=.015,parent=g,v=64); tor(r*.86,r*.07,m or GOLD(),loc=(0,0,r*.085),parent=g); 
def area(loc,size,power,col='#ffffff',target=(0,0,1)):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=hexc(col)[:3]; o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o)
    o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def studio(a,b,floor=None,bokeh=None,seed=3,key=900,frough=.16,wall=1.0):
    """a: color de acento, b: fondo"""
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; n=w.node_tree
    bg=next(x for x in n.nodes if x.type=='BACKGROUND'); bg.inputs[1].default_value=.8
    tc=n.nodes.new('ShaderNodeTexCoord'); sx=n.nodes.new('ShaderNodeSeparateXYZ'); rr=n.nodes.new('ShaderNodeValToRGB'); mr=n.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-1
    el=rr.color_ramp.elements; el[0].color=hexc(b); el[0].position=.42; el[1].color=(1.0,.93,.8,1); el[1].position=.72
    e2=el.new(.55); e2.color=(.42,.36,.3,1); e3=el.new(.9); e3.color=(.25,.22,.2,1)
    n.links.new(tc.outputs['Generated'],sx.inputs[0]); n.links.new(sx.outputs[2],mr.inputs[0]); n.links.new(mr.outputs[0],rr.inputs[0]); n.links.new(rr.outputs[0],bg.inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=80); fin(last(),mat(floor or b,0,frough,coat=.6))
    # pared con halo
    bpy.ops.mesh.primitive_plane_add(size=60); o=last(); m=bpy.data.materials.new('wall'); m.use_nodes=True; t=m.node_tree; t.nodes.clear()
    tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Location'].default_value=(0,-.0,0); mp.inputs['Scale'].default_value=(.13,.17,1)
    gr=t.nodes.new('ShaderNodeTexGradient'); gr.gradient_type='SPHERICAL'; rp=t.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].color=hexc(b); rp.color_ramp.elements[1].color=hexc(a)
    e=t.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value=wall; ou=t.nodes.new('ShaderNodeOutputMaterial')
    t.links.new(tc.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],gr.inputs[0]);t.links.new(gr.outputs[0],rp.inputs[0]);t.links.new(rp.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],ou.inputs[0])
    o.data.materials.append(m); o.location=(0,9,2.2); o.rotation_euler=(R(90),0,0)
    random.seed(seed)
    for i in range(34):
        c=random.choice(bokeh or [a,'#ffd27a','#ffffff']); sph(random.uniform(.06,.14),mat(c,emit=random.choice([6,12,22])),(random.uniform(-8,8),random.uniform(5,8.5),random.uniform(.6,6.5)))
    area((-4.5,-5,6.5),3.5,key,'#fff1dc'); area((5.5,-3,3.5),2.5,key*.4,a); area((0,4,6),4,key*.8,a,(0,0,.8)); area((0,-8,1.6),5,key*.16,'#ffffff')
def render(name,cam=(0,-9,2.9),look=(0,0,1.45),lens=52,fs=.3,samples=int(__import__("os").environ.get("S","160")),res=(800,600),focus=None):
    sc=bpy.context.scene; c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); sc.camera=o
    o.location=cam; o.rotation_euler=(Vector(look)-Vector(cam)).to_track_quat('-Z','Y').to_euler(); c.lens=lens
    c.dof.use_dof=True; c.dof.aperture_fstop=fs; c.dof.focus_distance=focus or (Vector(look)-Vector(cam)).length-.7
    sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.cycles.max_bounces=8; sc.cycles.caustics_reflective=False; sc.cycles.caustics_refractive=False; sc.cycles.sample_clamp_indirect=6
    sc.render.resolution_x,sc.render.resolution_y=res; sc.view_settings.view_transform='Khronos PBR Neutral'
    try: pass
    except Exception as e: print(e)
    sc.view_settings.exposure=.1
    sc.render.filepath=BASE+f'/out/{name}.png'; bpy.ops.render.render(write_still=True)

def glyph(ch,font,size,mline,mfill,parent,z=0,h=.12,bev=.02,fh=.06,mirror=False):
    p=text(ch,size,mline,(0,0,z),(0,0,0),h,bev,font,parent); o=p.children[0]
    q=text(ch,size,mfill,(0,0,z),(0,0,0),fh,.02,font,parent); f=q.children[0]
    bpy.context.view_layer.update()
    for x in bpy.context.selected_objects: x.select_set(False)
    f.select_set(True); bpy.context.view_layer.objects.active=f; bpy.ops.object.convert(target='CURVE'); f=bpy.context.view_layer.objects.active
    def bb(s): 
        P=[b.co for b in s.bezier_points] or [b.co for b in s.points]; return min(a.x for a in P),min(a.y for a in P),max(a.x for a in P),max(a.y for a in P)
    B=[(s,bb(s)) for s in f.data.splines]
    rm=[s for s,b in B if any(c is not b and c[0]<=b[0] and c[1]<=b[1] and c[2]>=b[2] and c[3]>=b[3] for _,c in B)]
    for s in rm: f.data.splines.remove(s)
    if mirror: p.scale=(-1,1,1); q.scale=(-1,1,1)

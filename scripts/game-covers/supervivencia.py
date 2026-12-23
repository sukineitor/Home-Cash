import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
def shield(s,n=14):
    # contorno de escudo, sentido antihorario
    R1=[(0,-1.32)]
    for i in range(1,n+1):
        t=i/n; R1.append((1.08*math.sin(t*math.pi/2)**.8,-1.32+1.5*t**1.5))
    R1+=[(1.08,.75),(.98,.98),(.5,.9),(.2,1.0),(0,1.12)]
    L=[(-x,y) for x,y in R1[1:-1]][::-1]
    return [(x*s,y*s) for x,y in R1+L]
def superv():
    reset(); studio('#2f7bff','#071238',bokeh=['#ffd27a','#9cc8ff','#ffffff'])
    g=empty((0,0,2.0),(86,0,0))
    # espadas
    for k in (-1,1):
        e=empty((0,0,-.28),(0,0,k*43),1.42); e.parent=g
        prism([(-.13,-1.1),(.13,-1.1),(.13,1.62),(0,1.95),(-.13,1.62)],.09,SILVER(.12),bev=.03,parent=e)
        box((.03,2.6,.12),SILVER(.3),loc=(0,.2,0),bev=.01,parent=e)
        box((.78,.17,.2),GOLD(.15),loc=(0,-1.15,0),bev=.06,parent=e)
        cyl(.09,.5,mat('#a3152b',0,.4,coat=.6),loc=(0,-1.45,0),rot=(90,0,0),parent=e)
        sph(.16,GOLD(.12),(0,-1.78,0),parent=e)
    prism(shield(1.24),.3,GOLD(.14),(0,0,0),(0,0,0),.07,g)
    prism(shield(1.07),.3,mat('#0a2f9e',.1,.38,coat=.35),(0,0,.07),(0,0,0),.05,g)
    for x,y in ((-1.02,.72),(1.02,.72),(0,-1.42)): sph(.085,GOLD(.1),(x*1.14,y*1.0,.17),parent=g)
    # ficha con corona
    r=mat('#e8152f',0,.12,coat=1); f=empty((0,-.02,.0),(0,0,0),1.22); f.parent=g
    lathe([(0,0),(.52,0),(.55,.06),(.52,.15),(.42,.2),(.33,.3),(.22,.62),(.19,.86),(.3,.92),(.3,.98),(.18,1.03),(0,1.03)],r,loc=(0,-.86,.42),rot=(-90,0,0),parent=f)
    tor(.5,.04,GOLD(.1),loc=(0,-.76,.42),rot=(90,0,0),parent=f); tor(.26,.035,GOLD(.1),loc=(0,.09,.42),rot=(90,0,0),parent=f)
    sph(.36,r,(0,.4,.42),parent=f)
    c=empty((0,.66,.42),(-90,0,0)); c.parent=f
    cyl(.29,.12,GOLD(.1),loc=(0,0,.02),bev=.02,parent=c)
    for i in range(8):
        a=2*math.pi*i/8+math.pi/8; x,y=.27*math.cos(a),.27*math.sin(a)
        cyl(.095,.3,GOLD(.1),loc=(x,y,.18),bev=.002,parent=c,r2=.01,v=24); sph(.045,mat('#7fe3ff' if i%2 else '#fff',0,.05,coat=1),(x*1.05,y*1.05,.35),parent=c)
    render('superv',cam=(0,-9,2.2),look=(0,0,1.98),lens=78,res=(576,576),fs=.6)
superv()

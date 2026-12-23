# Recorta los cuadros al personaje y genera la imagen fija y la animada.
from PIL import Image; import os,sys
F=[Image.open(f'out/an_{i:02d}.png').convert('RGBA') for i in range(48)]
bb=[f.point(lambda v:255 if v>6 else 0).getchannel('A').getbbox() for f in F]
x0,y0,x1,y1=min(b[0] for b in bb),min(b[1] for b in bb),max(b[2] for b in bb),max(b[3] for b in bb)
n=max(x1-x0,y1-y0)+6; cx=(x0+x1)//2; box=(cx-n//2,y1+3-n,cx-n//2+n,y1+3); print('caja',box)
S=264; F=[f.convert('RGBa').crop(box).resize((S,S),Image.LANCZOS).convert('RGBA') for f in F]
O='/home/user/home-cash/public/mascot/'; os.makedirs(O,exist_ok=True)
F[1].save(O+'don-cash.webp',quality=86,method=6)
for q in (58,):
    F[0].save(O+'don-cash-anim.webp',save_all=True,append_images=F[1:],duration=[62,63]*24,loop=0,quality=q,alpha_quality=60,method=6,minimize_size=False,kmin=9,kmax=17)
print({f:os.path.getsize(O+f)//1024 for f in os.listdir(O)})

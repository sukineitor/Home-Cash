import sys,glob,os; from PIL import Image,ImageFilter,ImageChops,ImageEnhance
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../public/game-art/covers/'); os.makedirs(O,exist_ok=True)
for f in sorted(glob.glob('out/*.png')):
    n=os.path.basename(f)[:-4]; im=Image.open(f).convert('RGB')
    hi=im.point(lambda v:max(0,v-205)*4).filter(ImageFilter.GaussianBlur(11)); hi=hi.point(lambda v:int(v*.45))
    im=ImageChops.screen(im,hi); im=ImageEnhance.Contrast(im).enhance(1.1); im=ImageEnhance.Color(im).enhance(1.08)
    if n in('garra','bingo','dados','slots'): im.save(O+n+'.webp',quality=80,method=6)
    im.resize((480,360),Image.LANCZOS).save(O+n+'-sm.webp',quality=80,method=6)

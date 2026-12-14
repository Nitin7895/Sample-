# Crops placeholder images out of full-res video frames. Run: python3 assets/make_images.py
from PIL import Image, ImageFilter, ImageEnhance
import os
F='assets/frames/'; O='demo/img/'
# name: (frame, (x0,y0,x1,y1), upscale)
S={
 'hero':      ('t_001',(1010,135,1920,1005),2),
 'lounge':    ('t_001',(1010,520,1920,940),2),
 'about':     ('t_028',(1100,104,1920,1080),2),
 'band':      ('t_001',(1010,470,1920,860),2),
 'vip1-main': ('t_051',(684,690,892,895),3),
 'vip1-bar':  ('t_051',(466,690,674,895),3),
 'vip2-sauna':('t_047',(978,458,1324,624),3),
 'vip2-tub':  ('t_047',(1326,458,1547,624),3),
 'vip2-red':  ('t_047',(978,628,1324,791),3),
 'vip2-tv':   ('t_047',(1326,628,1547,791),3),
 'vip2-bench':('t_047',(1550,458,1686,714),3),
 'facade':    ('t_075',(476,141,947,419),2),
}
for k,(f,box,u) in S.items():
    ins=16 if k in ('vip1-main','vip1-bar','facade') else 12 if k.startswith('vip2') else 0
    box=(box[0]+ins,box[1]+ins,box[2]-ins,box[3]-ins)
    im=Image.open(F+f+'.png').convert('RGB').crop(box)
    im=im.resize((im.width*u,im.height*u),Image.LANCZOS)
    im=im.filter(ImageFilter.UnsharpMask(radius=1.6,percent=60,threshold=2))
    q=74
    while True:
        im.save(O+k+'.webp','WEBP',quality=q,method=6)
        if os.path.getsize(O+k+'.webp')<200_000 or q<40: break
        q-=6
    print(k,im.size,os.path.getsize(O+k+'.webp')//1024,'KB q',q)

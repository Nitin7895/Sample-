# Re-extracts the sharpest 60fps frame (Laplacian variance) around each reference frame,
# crops tightly and saves at NATIVE resolution (no pre-upscaling). Run: python3 assets/make_images.py
import cv2, numpy as np, subprocess, glob, os, shutil, json
from PIL import Image, ImageFilter
V='assets/trw_ads_1.mp4'; F='assets/frames/'; O='demo/img/'; TMP='/tmp/claude-0/s/271585569111/scratchpad/win/'
# name: (ref frame, time of ref (s), box, inset)
S={
 'hero':      ('t_001',0.0,(1010,135,1920,1005),0),
 'band':      ('t_001',0.0,(1010,470,1920,860),0),
 'seat':      ('t_001',0.0,(1380,520,1920,790),0),
 'mirrors':   ('t_001',0.0,(1010,140,1920,540),0),
 'sofa':      ('t_001',0.0,(1010,520,1460,960),0),
 'ball':      ('t_001',0.0,(1100,140,1500,440),0),
 'mirror2':   ('t_001',0.0,(1480,150,1920,560),0),
 'about':     ('t_028',5.4,(1100,122,1920,1080),0),
 'vip1-main': ('t_051',10.0,(684,690,892,895),16),
 'vip1-bar':  ('t_051',10.0,(466,690,674,895),16),
 'vip2-sauna':('t_047',9.2,(978,458,1324,624),12),
 'vip2-tub':  ('t_047',9.2,(1326,458,1547,624),12),
 'vip2-red':  ('t_047',9.2,(978,628,1324,791),12),
 'vip2-tv':   ('t_047',9.2,(1326,628,1547,791),12),
 'vip2-bench':('t_047',9.2,(1550,458,1686,714),12),
 'facade':    ('t_075',14.8,(476,141,947,419),16),
}
cache={}
def window(t):
    key=round(t,1)
    if key in cache: return cache[key]
    d=TMP+f'{key}/'; shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
    subprocess.run(['ffmpeg','-v','error','-ss',str(max(0,t-0.5)),'-t','1.0','-i',V,'-vf','fps=60',d+'f_%03d.png'],check=True)
    cache[key]=sorted(glob.glob(d+'*.png')); return cache[key]
report={}
for k,(ref,t,box,ins) in S.items():
    x0,y0,x1,y1=box[0]+ins,box[1]+ins,box[2]-ins,box[3]-ins
    R=cv2.imread(F+ref+'.png',0)[y0:y1,x0:x1].astype(np.float32)
    best=None
    for f in window(t):
        g=cv2.imread(f); c=cv2.cvtColor(g,cv2.COLOR_BGR2GRAY)[y0:y1,x0:x1]
        if np.mean((c.astype(np.float32)-R)**2)>600: continue      # same content / same position only
        v=cv2.Laplacian(c,cv2.CV_64F).var()
        if best is None or v>best[0]: best=(v,f)
    if best is None: best=(0,F+ref+'.png')
    im=Image.open(best[1]).convert('RGB').crop((x0,y0,x1,y1))
    im=im.filter(ImageFilter.UnsharpMask(radius=1.2,percent=40,threshold=2))
    q=82
    while True:
        im.save(O+k+'.webp','WEBP',quality=q,method=6)
        if os.path.getsize(O+k+'.webp')<200_000 or q<45: break
        q-=6
    report[k]=[im.width,im.height]
    print(f'{k:11s} {im.width}x{im.height}  lapvar={best[0]:.0f}  {os.path.getsize(O+k+".webp")//1024}KB')
json.dump(report,open('assets/native_sizes.json','w'))

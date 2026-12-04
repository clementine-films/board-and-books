import math, numpy as np
from PIL import Image, ImageDraw, ImageChops, ImageFont
W,H=980,900; INK=(187,74,0,255)
cv=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(cv)
def E(d,cx,cy,rx,ry,w=3,a0=None,a1=None,fill=None):
    b=(cx-rx,cy-ry,cx+rx,cy+ry)
    if a0 is None: d.ellipse(b,outline=INK,width=w,fill=fill)
    else: d.arc(b,a0,a1,fill=INK,width=w)
def M(cx,cy,rx,ry):
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).ellipse((cx-rx,cy-ry,cx+rx,cy+ry),fill=255); return m
CX,CY,RX,RY=380,300,265,98; K=RY/RX
D1,D2=44,48          # open can depth, closed tin depth
# wall shading hatch (light)
wall=Image.new('L',(W,H),0); ImageDraw.Draw(wall).rectangle((CX-RX,CY,CX+RX,CY+D1+D2),fill=255)
wall=ImageChops.subtract(ImageChops.lighter(wall,M(CX,CY+D1+D2,RX,RY)),M(CX,CY,RX,RY))
h=Image.new('RGBA',(W,H)); hd=ImageDraw.Draw(h)
for x in range(CX-RX,CX-RX+60,6): hd.line([(x,0),(x,H)],fill=(187,74,0,110),width=1)
for x in range(CX+RX-50,CX+RX,6): hd.line([(x,0),(x,H)],fill=(187,74,0,110),width=1)
cv.alpha_composite(Image.composite(h,Image.new('RGBA',(W,H)),wall))
# --- closed tin (bottom) walls + its lid rim
yb=CY+D1+D2
d.line([(CX-RX,CY),(CX-RX,yb)],fill=INK,width=3); d.line([(CX+RX,CY),(CX+RX,yb)],fill=INK,width=3)
E(d,CX,yb,RX,RY,3,0,180)
E(d,CX,CY+D1,RX,RY,4,0,180)          # seam: open can sits on closed tin's lid
E(d,CX,CY+D1+10,RX,RY,2,0,180)       # closed tin lid rim edge
for dy in (D1+26,):
    E(d,CX,CY+dy,RX,RY,1,10,170)
E(d,CX,CY+20,RX,RY,1,10,170)         # bead on open can
# --- open top: rim, inner wall, reel
E(d,CX,CY,RX,RY,5); E(d,CX,CY+3,RX-12,RY-6,2)
FR=RX-28; FCY=CY+30; fry=FR*K
inner=M(CX,CY+3,RX-12,RY-6)
sh=ImageChops.subtract(inner,M(CX,FCY,FR,fry))
h=Image.new('RGBA',(W,H)); hd=ImageDraw.Draw(h)
for k in range(-H,W,6): hd.line([(k,0),(k+H,H)],fill=INK,width=2)
cv.paste(h,mask=sh)
r=Image.new('RGBA',(W,H)); rd=ImageDraw.Draw(r)
def P(t,ang): return (CX+FR*t*math.cos(math.radians(ang)),FCY+fry*t*math.sin(math.radians(ang)))
# wound film under the flange: dense fine rings
film=Image.new('RGBA',(W,H)); fd=ImageDraw.Draw(film)
for t in np.linspace(.30,.90,13): E(fd,CX,FCY,FR*t,fry*t,2)
# metal flange: solid plate with six cut-out windows (old split reel)
plate=M(CX,FCY,FR,fry); win=Image.new('L',(W,H),0); wd=ImageDraw.Draw(win)
for c in range(6):
    a0=c*60+8; a1=c*60+52
    pts=[P(.40,x) for x in np.linspace(a0,a1,24)]+[P(.86,x) for x in np.linspace(a1,a0,24)]
    wd.polygon(pts,fill=255)
metal=ImageChops.subtract(plate,win)
hh=Image.new('RGBA',(W,H)); hd2=ImageDraw.Draw(hh)
for k in range(-H,W,9): hd2.line([(k,0),(k+H*.35,H)],fill=(187,74,0,70),width=1)
r.alpha_composite(Image.composite(hh,Image.new('RGBA',(W,H)),metal))
r.alpha_composite(Image.composite(film,Image.new('RGBA',(W,H)),win))
for c in range(6):
    a0=c*60+8; a1=c*60+52
    pts=[P(.40,x) for x in np.linspace(a0,a1,24)]+[P(.86,x) for x in np.linspace(a1,a0,24)]
    rd.line(pts+[pts[0]],fill=INK,width=3)
E(rd,CX,FCY,FR,fry,5); E(rd,CX,FCY,FR*.95,fry*.95,2)   # rolled flange edge
E(rd,CX,FCY,FR*.28,fry*.28,4); E(rd,CX,FCY,FR*.18,fry*.18,2); E(rd,CX,FCY,12,7,1,fill=INK)
cv.paste(r,mask=ImageChops.multiply(inner,M(CX,FCY,FR+3,fry+3)))
# --- lid propped in front, facing viewer, upright
seal=Image.open('../../wm_closed_r14.png').convert('RGBA')
LR=265; SQ=0.93; LCX,LCY=520,470
s=seal.crop((452-353,450-353,452+353,450+353)).resize((2*LR,int(2*LR*SQ)),Image.LANCZOS)
# rim thickness (lid leaning back: bottom edge shows)
band=Image.new('L',(W,H),0); bd=ImageDraw.Draw(band)
for t in range(0,16,2): bd.ellipse((LCX-LR,LCY-LR*SQ+t,LCX+LR,LCY+LR*SQ+t),fill=255)
face=M(LCX,LCY,LR,LR*SQ)
cv.paste((0,0,0,0),mask=band)                 # lid hides what's behind it
bandonly=ImageChops.subtract(band,face)
cv.paste((187,74,0,150),mask=bandonly)
ImageDraw.Draw(cv).arc((LCX-LR,LCY-LR*SQ+14,LCX+LR,LCY+LR*SQ+14),0,180,fill=INK,width=3)
cv.alpha_composite(s,(LCX-LR,int(LCY-LR*SQ)))
out=Image.new('RGBA',(W,H),(245,238,225,255)); out.alpha_composite(cv)
out=out.crop(cv.getbbox()); 
o2=Image.new('RGB',(out.width+80,out.height+80),(245,238,225)); o2.paste(out,(40,40)); o2.save('stack_sketch.png')
rng=np.random.default_rng(3)
a=np.asarray(cv.crop(cv.getbbox()),dtype=np.float32)
al=a[...,3]/255.0
from scipy.ndimage import gaussian_filter
d1=np.clip(gaussian_filter(al,0.8)*1.15,0,1)
on=rng.random(d1.shape)<np.clip(d1*1.4,0,1)**0.8
alpha=(on*rng.uniform(0.4,1.0,d1.shape)*np.clip(d1*1.8,0,1)*255).astype(np.uint8)
fm=np.asarray(face.crop(cv.getbbox()),dtype=np.float32)>0
alpha=np.where(fm,a[...,3],alpha).astype(np.uint8)
o=np.zeros(a.shape,np.uint8); o[...,0],o[...,1],o[...,2]=187,74,0; o[...,3]=alpha
img=Image.fromarray(o,'RGBA'); img.save('wm_open_stack.png')
for nm,bg,m in (('cream',(245,238,225),1.0),('black',(0,0,0),1.35)):
    x=np.asarray(img,dtype=np.float32).copy(); x[...,3]=np.clip(x[...,3]*m,0,255)
    b=Image.new('RGBA',(img.width+80,img.height+80),bg+(255,)); b.alpha_composite(Image.fromarray(x.astype(np.uint8)),(40,40)); b.convert('RGB').save('wm_open_stack_'+nm+'.png')

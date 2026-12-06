import sys
from PIL import Image, ImageDraw
outp=sys.argv[1]; ts=sys.argv[2].split(','); n=len(ts); cols=min(6,n); rows=(n+cols-1)//cols
sh=Image.new('RGB',(240*cols,427*rows)); d=ImageDraw.Draw(sh)
for i,t in enumerate(ts):
    sh.paste(Image.open(f'{outp}_{float(t)}.jpg').resize((240,427)),((i%cols)*240,(i//cols)*427)); d.text(((i%cols)*240+4,(i//cols)*427+4),t,fill=(255,255,0))
sh.save(sys.argv[3])

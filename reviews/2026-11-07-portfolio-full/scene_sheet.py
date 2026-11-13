#!/usr/bin/env python3
# usage: scene_sheet.py <statesdir> <scene>  -> <statesdir>/sheet-<scene>.png (desktop: idle2, act0, drag; mobile: same)
import sys,os
from PIL import Image
d,n=sys.argv[1],sys.argv[2]
def load(vp):
    return [Image.open(f'{d}/scene-{n}-{vp}-{s}.png').convert('RGB') for s in ('idle2','act0','act1','drag') if os.path.exists(f'{d}/scene-{n}-{vp}-{s}.png')]
D,M=load('desktop'),load('mobile'); W=600;mw=300
dd=[i.resize((W,int(i.height*W/i.width))) for i in D]; mm=[i.resize((mw,int(i.height*mw/i.width))) for i in M]
H1=max(i.height for i in dd); H2=max(i.height for i in mm); wd=max(W*len(dd),(mw+20)*len(mm))
s=Image.new('RGB',(wd,H1+H2+10),'white')
for i,im in enumerate(dd): s.paste(im,(i*W,0))
for i,im in enumerate(mm): s.paste(im,(i*(mw+20),H1+10))
s.save(f'{d}/sheet-{n}.png'); print(f'{d}/sheet-{n}.png')

# Contrôle : chaque image d'une page rendue (serveur local 3140) existe dans public/
# Usage : python3 maquettes/outils/refonte-familles/images.py /puces/creteil /blog/...
import re,sys,os,subprocess,urllib.request
from urllib.parse import unquote
# 22/12 : la photo doit aussi être enregistrée dans Git, sinon elle ne part pas en ligne
suivies=set(subprocess.check_output(['git','-c','core.quotepath=off','ls-files','public']).decode().split('\n'))
ko=0
for u in sys.argv[1:]:
    h=urllib.request.urlopen('http://localhost:3140'+u,timeout=120).read().decode()
    for s in sorted(set(re.findall(r'<img[^>]+src="(/[^"?]+)',h))):
        if not s.startswith('/_next') and 'public'+unquote(s) not in suivies: print('IMAGE ABSENTE',u,s); ko=1
print('images KO' if ko else 'images OK'); sys.exit(ko)

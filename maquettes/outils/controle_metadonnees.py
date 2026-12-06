# Contrôle des métadonnées des vidéos (MP4/MOV) et des images du site : GPS, appareil, dates, logiciels.
import os, re, struct, sys, datetime
racine = sys.argv[1]
def atomes(f, debut, fin, prof=0):
    pos = debut
    while pos + 8 <= fin:
        f.seek(pos); h = f.read(8)
        if len(h) < 8: break
        taille, nom = struct.unpack('>I4s', h)
        entete = 8
        if taille == 1:
            taille = struct.unpack('>Q', f.read(8))[0]; entete = 16
        elif taille == 0:
            taille = fin - pos
        if taille < entete: break
        yield nom, pos, taille, entete, prof
        if nom in (b'moov', b'trak', b'mdia', b'minf', b'stbl', b'udta', b'meta', b'ilst', b'edts'):
            saut = 4 if nom == b'meta' else 0
            yield from atomes(f, pos + entete + saut, pos + taille, prof + 1)
        pos += taille
def video(chemin):
    pb = []; noms = []
    with open(chemin, 'rb') as f:
        fin = os.path.getsize(chemin)
        hors_mdat = b''
        for nom, pos, taille, ent, prof in atomes(f, 0, fin):
            noms.append(nom.decode('latin1'))
            if prof == 0 and nom != b'mdat':
                f.seek(pos); hors_mdat += f.read(taille)
            if nom == b'mvhd':
                f.seek(pos + ent); v = f.read(1)[0]; f.read(3)
                c = struct.unpack('>Q' if v == 1 else '>I', f.read(8 if v == 1 else 4))[0]
                if c: pb.append('date de création ' + str(datetime.datetime(1904,1,1) + datetime.timedelta(seconds=c))[:10])
    for marque, lib in [(b'\xa9xyz', 'GPS (©xyz)'), (b'ISO6709', 'GPS (ISO6709)'), (b'loci', 'GPS (loci)'), (b'GPS', 'GPS (texte)'), (b'com.apple.quicktime', 'clés Apple'), (b'\xa9mak', 'marque appareil'), (b'\xa9mod', 'modèle appareil'), (b'\xa9swr', 'logiciel'), (b'\xa9day', 'date (©day)'), (b'<x:xmpmeta', 'XMP'), (b'iPhone', 'iPhone'), (b'Android', 'Android'), (b'samsung', 'samsung')]:
        if marque in hors_mdat: pb.append(lib)
    m = re.search(rb'[+-]\d{2}\.\d{3,}[+-]\d{3}\.\d{3,}', hors_mdat)
    if m: pb.append('coordonnées ' + m.group().decode())
    if 'udta' in noms or 'meta' in noms: pb.append('bloc udta/meta présent')
    return pb
def image(chemin):
    pb = []
    d = open(chemin, 'rb').read()
    tete = d[:200000]
    if b'Exif\x00\x00' in tete:
        i = tete.index(b'Exif\x00\x00') + 6
        ordre = '<' if tete[i:i+2] == b'II' else '>'
        try:
            off = struct.unpack(ordre + 'I', tete[i+4:i+8])[0]
            n = struct.unpack(ordre + 'H', tete[i+off:i+off+2])[0]
            tags = [struct.unpack(ordre + 'H', tete[i+off+2+12*k:i+off+4+12*k])[0] for k in range(n)]
            noms = {0x8825: 'GPS', 0x010F: 'marque', 0x0110: 'modèle', 0x0132: 'date', 0x8769: 'bloc Exif (dates, réglages)', 0x0131: 'logiciel', 0x013B: 'auteur'}
            pb += ['EXIF ' + noms[t] for t in tags if t in noms] or ['EXIF présent']
        except Exception: pb.append('EXIF illisible')
    if b'<x:xmpmeta' in d or b'http://ns.adobe.com/xap' in d: pb.append('XMP')
    if b'GPSLatitude' in d: pb.append('GPS (XMP)')
    return pb
tot = {'video': 0, 'image': 0}; alertes = []
for dos, _, fichiers in os.walk(racine):
    for n in fichiers:
        c = os.path.join(dos, n); e = n.lower().rsplit('.', 1)[-1]
        if e in ('mp4', 'mov', 'm4v'):
            tot['video'] += 1; pb = video(c)
        elif e in ('jpg', 'jpeg', 'png', 'webp', 'heic', 'avif'):
            tot['image'] += 1; pb = image(c)
        else: continue
        if pb: alertes.append((c.replace(racine, ''), pb))
print(tot)
for c, pb in sorted(alertes): print(c, '->', ', '.join(pb))
print('fichiers avec métadonnées :', len(alertes))

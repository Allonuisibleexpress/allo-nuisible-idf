#!/bin/bash
# Mesure des pages dératisation après un build local servi sur le port 3123 : rendu, nombre de mots, part de texte commun.
# Usage : bash mesure.sh slug1 slug2 …   (AUDIT = dossier du crawl de référence, avec html/ et sections.py)
AUDIT=${AUDIT:-/private/tmp/claude-501/s/164254526589/scratchpad/audit}
cd "$AUDIT" || exit 1
for s in "$@"; do
  f=html/$(python3 -c "import hashlib,sys;print(hashlib.md5(('/deratisation/'+sys.argv[1]).encode()).hexdigest())" "$s").html
  c=$(curl -s -o "$f" -w "%{http_code}" "http://localhost:3123/deratisation/$s")
  python3 - "$s" "$f" "$c" <<'PY'
import re,sys
s,f,c=sys.argv[1:]; t=open(f).read(); nu=re.sub(r"<script.*?</script>","",t,flags=re.S)
pb=[x for x,ok in [("code "+c,c=="200"),("gras non rendu","**" not in nu),("FAQ < 20",len(re.findall(r'"@type"\s*:\s*"Question"',t))>=20),("tiret long","—" not in nu)] if not ok]
if pb: print("PROBLÈME",s,pb)
PY
done
python3 sections.py /deratisation/ "$@" 2>&1 | grep "^=====\|^TOTAL" | paste - - | sed "s/(238 pages dans la famille)//; s#===== /deratisation/##" | awk '{printf "%-28s %s mots, commun %s\n", $1, $3, $NF}'

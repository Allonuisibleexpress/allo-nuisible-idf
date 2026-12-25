#!/bin/zsh
# Mise en ligne du site (25/12/2026). À lancer depuis la racine du dépôt, APRÈS `npm run build` réussi
# et après l'accord de l'utilisateur : zsh maquettes/outils/mettre-en-ligne.sh
# Pourquoi : Vercel refuse plus de 15 000 fichiers par envoi, et `--archive=tgz` renvoie les 5,6 Go de photos.
# Ici, `lib/` (1 500 petits fichiers) part en un seul paquet, déballé par Vercel avant la construction :
# seules les photos nouvelles sont envoyées. Le dépôt n'est pas modifié (tout se passe dans un dossier temporaire).
# Option --essai : prépare et contrôle le dossier sans rien envoyer.
set -e
export PATH=~/.local/node/bin:$PATH
R=$PWD
[[ -d app && -d lib && -d public && -f package.json && -f .vercel/project.json ]] || { echo "À lancer depuis la racine du dépôt (avec .vercel)"; exit 1 }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
for f in $(git ls-files | grep -v / | grep -v '^\.vercelignore$'); do cp "$f" "$T/"; done
cp -cR app components public .vercel "$T/"          # copies instantanées (APFS)
COPYFILE_DISABLE=1 tar czf "$T/lib-pack.tgz" lib
sed -i '' 's|"build": "next build|"build": "tar xzf lib-pack.tgz \&\& next build|' "$T/package.json"
grep -q 'tar xzf lib-pack.tgz && next build' "$T/package.json" || { echo "Commande build introuvable dans package.json"; exit 1 }
N=$(find "$T" -type f -not -path '*/.vercel/*' | wc -l | tr -d ' ')
echo "$N fichiers à envoyer (limite 15 000)"
[[ $N -lt 15000 ]] || { echo "Trop de fichiers : regrouper aussi un autre dossier"; exit 1 }
[[ "$1" == "--essai" ]] && { mkdir "$T/x"; tar xzf "$T/lib-pack.tgz" -C "$T/x"; diff -rq lib "$T/x/lib" && echo "Essai réussi, rien n'a été envoyé"; exit 0 }
cd "$T" && vercel --prod --yes

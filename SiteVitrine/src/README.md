# Lecteur 3D

`../lecteur3d.js` est généré à partir de ce dossier. Après une modification :

```bash
npm i three@0.170.0
npx esbuild lecteur3d.js --bundle --minify --format=iife --global-name=Lecteur3D --outfile=../lecteur3d.js
```

`modele.js` contient les pièces de `Boitier-3D/STL/SMARTPRESENCE_assemblage.glb`, au centième de millimètre.

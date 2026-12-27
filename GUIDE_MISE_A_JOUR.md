# Guide de mise à jour — NYA SHOOT

Ce site a été conçu pour que vous puissiez **ajouter/remplacer des photos** et **modifier tous les textes** en quelques minutes, sans toucher au design ni aux animations.

## 1. Modifier les textes, coordonnées, matériel ou mentions légales
Ouvrez le fichier :
```
src/data/site.ts
```
Vous y trouverez :
- **Coordonnées** : `email`, `whatsappUrl`, `instagramUrl`, `location`.
- **Hero** : `hero.subtitle`, `hero.backgroundImage`, `hero.featuredFrames`.
- **Services (6 catégories)** : tableau `SERVICES` (titre, description, livrables, photo de couverture `coverImage`).
- **À propos & Matériel** : `about.paragraphs` et `about.gear` (remplacez les champs `[À compléter : ...]` par votre boîtier, vos objectifs et vos flashs).
- **Mentions légales & CGV** : `legal` (nom légal, statut, SIRET, adresse de domiciliation).

## 2. Ajouter ou remplacer des photos dans les galeries
1. Placez vos nouvelles photos optimisées (`.webp` ou `.jpg`, largeur conseillée 1200–1600 px) dans le dossier correspondant :
   - `public/images/mariage/`
   - `public/images/pilates/`
   - `public/images/sports/`
   - `public/images/mode/`
   - `public/images/lifestyle/`
   - `public/images/events/`
2. Ouvrez `src/data/galleries.ts` et ajoutez un objet dans le tableau `GALLERY_PHOTOS` :
   ```ts
   {
     id: "mode-04",
     src: "/images/mode/ma-nouvelle-photo.webp",
     alt: "Description précise de la photo pour l'accessibilité et le SEO",
     title: "Titre court",
     category: "mode", // pilates | lifestyle | sports | mode | mariage | events
     location: "Paris",
     orientation: "portrait", // ou "landscape"
     featuredInCarousel: true, // optionnel : l'affiche aussi dans le carrousel 3D
   },
   ```

## 3. Mettre en ligne vos modifications
Une fois vos fichiers enregistrés, envoyez-les sur GitHub :
```bash
git add .
git commit -m "Mise à jour photos et textes"
git push
```
Vercel redéploiera automatiquement le site en ~1 minute.

# Générateur De Memes 🎨

Une application web simple pour créer des memes en ajoutant du texte sur tes photos ! Construite avec React et Vite.

## Description

Cette app permet d'uploader une image depuis ton ordinateur et d'écrire du texte personnalisé qui apparaît en haut de l'image. Tu peux ensuite télécharger ton meme ou le sauvegarder dans une galerie.

## Comment lancer le projet

1. Installer les dépendances :
```
npm install
```

2. Lancer l'application :
```
npm run dev
```

3. Ouvrir ton navigateur sur `http://localhost:5173`

## Technologies utilisées

- **React 18** - Pour construire l'interface utilisateur avec les hooks (useState, useRef, useEffect)
- **Vite** - Outil de build rapide pour le développement
- **HTML Canvas API** - Pour dessiner et manipuler l'image et le texte
- **CSS3** - Pour le style et les animations
- **LocalStorage** - Pour sauvegarder la galerie de memes dans le navigateur

## Fonctionnalités

### Création de meme
- **Upload d'image** - Sélectionne n'importe quelle image depuis ton ordinateur
- **Champ de texte** - Écris le texte que tu veux ajouter sur ton image
- **Prévisualisation en direct** - Vois ton meme se créer en temps réel pendant que tu tapes

### Boutons d'action
- **Télécharger** - Télécharge ton meme en format PNG
- **Réinitialiser** - Efface tout pour recommencer un nouveau meme
- **Partager** - Partage ton meme via les options de partage de ton appareil
- **Sauvegarder** - Ajoute ton meme à la galerie personnelle
- **Bouton son (bonus)** - Joue un son fun de scooby doo mdr (il est situé dans le coin supérieur droit)

### Galerie
- **Voir la galerie** - Affiche tous tes memes sauvegardés
- **Supprimer** - Enlève un meme de la galerie
- **Stockage local** - Tes memes restent sauvegardés même après avoir fermé le navigateur grace au localStorage

## Interface

L'interface est responsive et s'adapte à tous les écrans (mobile, tablette, desktop). Elle possède un fond personnalisé avec une superposition semi-transparente pour améliorer la lisibilité.

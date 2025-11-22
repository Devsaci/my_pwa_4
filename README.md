# 🌊 Les Mystères de Port-Mystral - PWA Landing Page

Une Progressive Web App (PWA) mobile-first pour présenter le roman jeunesse de science-fiction "Les Mystères de Port-Mystral".

## 📖 À Propos

Cette landing page interactive présente un roman jeunesse captivant qui allie mystère maritime, science et écologie. Conçue pour un public de 9 à 14 ans, elle offre une expérience immersive et éducative.

### L'Histoire

Dans le petit port de Port-Mystral, Léna découvre une eau étrangement épaisse qui défie les lois de la physique. Avec son ami Théo et le mystérieux Dr Archimède, elle va percer ce mystère scientifique tout en apprenant à protéger l'océan.

## ✨ Fonctionnalités

### 🎨 Design
- **Mobile-First** : Optimisé pour les smartphones et tablettes
- **Palette Automnale Claire** : Couleurs douces et chaleureuses (ocres, oranges, beiges, vert tendre)
- **Typographies Modernes** : Caveat (titres manuscrits) et Outfit (corps de texte)
- **Animations Douces** : Transitions fluides et micro-animations engageantes
- **Responsive** : S'adapte parfaitement à tous les écrans

### 🔧 Interactivité
- **Menu Burger** : Navigation mobile intuitive
- **Extraits Interchangeables** : Basculez entre deux extraits du roman
- **Quiz Personnalisé** : "Quel héros de Port-Mystral es-tu ?"
- **Sondage en Temps Réel** : Vote et visualisation des résultats
- **Smooth Scroll** : Navigation fluide entre les sections

### 📱 PWA (Progressive Web App)
- **Installation** : Peut être installée sur l'écran d'accueil
- **Mode Offline** : Fonctionne sans connexion internet
- **Service Worker** : Mise en cache intelligente des ressources
- **Manifest** : Configuration complète pour une expérience app-like

## 🗂️ Structure du Projet

```
my_pwa_4/
├── index.html          # Structure HTML5 sémantique
├── style.css           # Styles CSS mobile-first
├── script.js           # Logique JavaScript interactive
├── manifest.json       # Configuration PWA
├── sw.js              # Service Worker
└── README.md          # Documentation (ce fichier)
```

## 🚀 Installation et Utilisation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Un serveur local pour tester les fonctionnalités PWA

### Lancement Local

#### Option 1 : Serveur Python
```bash
# Python 3
python -m http.server 8000

# Puis ouvrir http://localhost:8000
```

#### Option 2 : Live Server (VS Code)
1. Installer l'extension "Live Server"
2. Clic droit sur `index.html`
3. Sélectionner "Open with Live Server"

#### Option 3 : Node.js http-server
```bash
npx http-server -p 8000
```

### Installation comme PWA
1. Ouvrir la page dans Chrome/Edge
2. Cliquer sur l'icône d'installation dans la barre d'adresse
3. Confirmer l'installation
4. L'app apparaît sur votre écran d'accueil !

## 📋 Sections de la Landing Page

1. **Hero** : Titre accrocheur et appel à l'action
2. **À Propos** : Pitch du roman et valeurs clés
3. **Personnages** : Présentation de Léna, Théo et Dr Archimède
4. **Extraits** : Deux extraits narratifs interchangeables
5. **Ce Que Tu Vas Vivre** : Promesses de l'expérience de lecture
6. **Quiz Interactif** : Découvre ton personnage
7. **Sondage** : Quel thème scientifique t'intéresse ?
8. **Parents & Enseignants** : Valeurs pédagogiques
9. **Autrice** : Présentation de Claire Océane
10. **CTA Final** : Appels à l'action pour commander
11. **Footer** : Liens et informations

## 🎯 Thèmes Abordés

- **Science** : Physique (viscosité, densité), Chimie (polymérisation)
- **Écologie** : Pollution marine, protection des océans
- **Valeurs** : Amitié, courage, curiosité, esprit critique
- **Pédagogie** : Démarche scientifique, apprentissage ludique

## 🎨 Palette de Couleurs

```css
--color-primary: #E8A87C    /* Orange doux */
--color-secondary: #D4A574  /* Beige chaud */
--color-accent: #C9A961     /* Doré */
--color-green: #A8C69F      /* Vert tendre */
--color-blue: #B8D4E8       /* Bleu clair */
--bg-light: #FFF9F0         /* Blanc chaud */
--bg-cream: #FFF5E6         /* Crème */
```

## 🔍 Fonctionnalités JavaScript

### Menu Burger
- Ouverture/fermeture au clic
- Fermeture automatique lors de la sélection d'un lien
- Fermeture au clic extérieur

### Quiz
- 3 questions à choix multiples
- Calcul du profil dominant
- 3 profils possibles : Léna, Théo, Dr Archimède
- Possibilité de recommencer

### Sondage
- 4 options de vote
- Enregistrement dans localStorage
- Affichage des pourcentages en temps réel
- Vote unique par utilisateur

### Extraits
- Basculement entre 2 extraits
- Animation de transition douce
- Mise en évidence des mots-clés scientifiques

## 📱 Compatibilité PWA

### Manifest.json
- Nom et description
- Icônes multiples tailles (72px à 512px)
- Mode standalone
- Orientation portrait
- Raccourcis vers extraits et quiz

### Service Worker
- Cache des ressources essentielles
- Stratégie cache-first
- Fallback offline personnalisé
- Nettoyage automatique des anciens caches

## ♿ Accessibilité

- Contrastes de couleurs respectés (WCAG AA)
- Navigation au clavier
- Labels ARIA pour les boutons
- Alt text pour les images
- Structure sémantique HTML5

## 🎓 Utilisation Pédagogique

Cette PWA peut être utilisée :
- En classe de français (étude de roman)
- En sciences (concepts physiques et chimiques)
- En géographie (écosystèmes marins)
- En éducation civique (écologie)
- Pour des projets interdisciplinaires

## 📝 Contenu Textuel Créé

### Personnages
- **Léna** : 12 ans, curieuse et aventureuse
- **Théo** : 13 ans, méthodique et scientifique
- **Dr Archimède** : 65 ans, sage et pédagogue

### Extraits
1. **Le Quai** : Découverte de l'eau épaisse
2. **L'Atelier** : Explication scientifique des polymères

### Quiz
3 questions pour déterminer le personnage correspondant

### Sondage
4 thèmes : Océans, Chimie, Écologie, Mystères

## 🔮 Améliorations Futures

- [ ] Ajouter de vraies images (actuellement placeholders)
- [ ] Créer les icônes PWA aux différentes tailles
- [ ] Intégrer un système de newsletter
- [ ] Ajouter des animations plus complexes
- [ ] Créer une version multilingue
- [ ] Intégrer des vidéos de présentation
- [ ] Ajouter un système de commentaires

## 👩‍💻 Autrice Fictive

**Claire Océane** - Ancienne océanographe reconvertie en autrice jeunesse, basée en Bretagne.

## 📄 Licence

Ce projet est un exemple de démonstration créé à des fins éducatives.

## 🙏 Crédits

- **Design** : Inspiré des meilleures pratiques de design mobile-first
- **Typographies** : Google Fonts (Caveat, Outfit)
- **Icônes** : Emojis Unicode
- **Concept** : Roman jeunesse de science-fiction original

---

**Créé avec ❤️ pour inspirer la curiosité scientifique chez les jeunes lecteurs** 🌊🔬📚

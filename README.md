# SACHEDA CONSTRUCTION — Site web

Site vitrine de l'entreprise **SACHEDA CONSTRUCTION**, spécialisée en travaux publics
(routes, voirie, terrassement, réseaux VRD, génie civil, entretien).

## 🧱 Stack technique

Site statique, sans dépendances ni build :

- **HTML5** sémantique (`index.html`)
- **CSS3** moderne avec variables, flexbox/grid, responsive (`styles.css`)
- **JavaScript** vanilla — menu mobile, animations reveal, compteurs, formulaire (`script.js`)
- Polices Google Fonts : Barlow Condensed + Inter

## 📁 Structure

```
.
├── index.html      # Structure et contenu
├── styles.css      # Styles (palette jaune chantier / anthracite)
├── script.js       # Interactions
└── README.md       # Ce fichier
```

## 🚀 Déploiement

Le site est déployé sur **Hostinger** via Git.

1. Les sources sont versionnées sur GitHub.
2. Le dépôt est connecté à hPanel Hostinger → Avancé → Git.
3. À chaque `git push` sur la branche principale, Hostinger synchronise
   les fichiers vers `public_html/`.

### Mettre à jour le site en production

```bash
# 1. Modifier les fichiers (index.html, styles.css, script.js)
# 2. Committer
git add .
git commit -m "Description des modifications"
# 3. Pousser — Hostinger synchronise automatiquement
git push origin main
```

## 🎨 Personnalisations à prévoir

- [ ] Remplacer les coordonnées placeholders (adresse, téléphone, email)
- [ ] Ajuster les statistiques (`data-count` dans index.html)
- [ ] Remplacer les visuels SVG par de vraies photos de chantier
- [ ] Connecter le formulaire de contact à un service d'envoi d'emails
      (Formspree, EmailJS, ou backend PHP fourni par l'hébergement)

## 📄 Licence

© SACHEDA CONSTRUCTION. Tous droits réservés.

# Lab 4 Git : Maîtriser l'Intégration Continue avec GitHub Actions

Dépôt : `https://github.com/lahsainiyassine/lab4-git`

Application Node.js (`index.js` + `index.test.js`) automatisée avec **GitHub Actions** (`.github/workflows/ci.yml` : déclencheurs `push`, `pull_request`, `workflow_dispatch`, `actions/checkout@v4`, `actions/setup-node@v4`, `npm test`).

## Commandes principales

```bash
npm test
# GitHub Actions exécute automatiquement .github/workflows/ci.yml sur chaque push
```

## Captures d'écran d'exécution

### 1. Exécution locale des tests (`npm test`)
![Exécution locale des tests (`npm test`)](screenshots/01-tests-nodejs-local.png)

### 2. Définition du workflow `.github/workflows/ci.yml`
![Définition du workflow `.github/workflows/ci.yml`](screenshots/02-workflow-github-actions-ci.png)

### 3. Vérification Node.js et tests unitaires
![Vérification Node.js et tests unitaires](screenshots/03-verification-environnement-node.png)

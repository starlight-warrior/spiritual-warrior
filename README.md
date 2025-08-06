# Vite + React + Redux Toolkit + Router — GitHub Pages Ready

## 🚀 Quick Start

### 1. Create Vite project
```bash
npm create vite@latest my-app
```

### 2. Replace `src` and `public`
Replace them with the `src` and `public` folders from this boilerplate.

### 3. Install dependencies
```bash
npm install
```

### 4. Edit configuration
- **In `vite.config.js`**:  
  Change:
  ```js
  base: '/<repo-name>/'
  ```
  to your repository name (case-sensitive).

- **In `package.json`** *(optional but recommended)*:  
  Update `"homepage"` to:
  ```json
  "homepage": "https://<your-username>.github.io/<repo-name>/"
  ```

### 5. Build your app
- Add components, pages, Redux slices
- Install extra dependencies:
  ```bash
  npm install some-package
  ```
- Test locally:
  ```bash
  npm run dev
  ```

### 6. Commit to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin git@github.com:<username>/<repo-name>.git
git push -u origin main
```

### 7. Deploy to GitHub Pages
```bash
npm run deploy
```

This runs `vite build` and publishes `/dist` to the `gh-pages` branch.

### 8. Update in the future
```bash
git add .
git commit -m "Update app"
git push
npm run deploy
```

---
**Enjoy your lightning-fast GitHub Pages deployment!**

# GitHub Push Reference

Use this quick checklist whenever you need to publish the project to GitHub.

## 1. One-time setup

1. Sign in at [github.com](https://github.com) and create a new repository (keep it empty; no README/license).
2. In this project folder run:
   ```bash
   git init
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   ```

## 2. Before every push

1. Make sure dependencies install locally (optional but recommended):
   ```bash
   npm install
   npm run build
   ```
2. Review status and staged files:
   ```bash
   git status
   git add .
   git commit -m "Describe the change"
   ```

## 3. Push to GitHub

```bash
git push -u origin main
```

If the push is rejected because someone else pushed first, pull the latest code, resolve any conflicts, and push again:

```bash
git pull origin main
# fix conflicts, then
git add .
git commit --amend --no-edit  # or create a new commit
git push -u origin main
```

## 4. Updating credentials

If you're prompted for a username/password, use your GitHub username and a Personal Access Token (PAT) with `repo` scope instead of your password. Update saved credentials via **Windows Credential Manager** if they change.

---

Keep this file in the repo so future pushes follow the same steps.


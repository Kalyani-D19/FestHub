# 🚀 Deploy Cummins Fest Hub to GitHub Pages

## Files You Have
```
cummins-fest/
├── index.html           ← main website
├── scroll-animations.css ← scroll pop-up styles
├── enhancements.js      ← decision maker + animations JS
└── README.md            ← this file
```

---

## Step 1 — Install Git (if not already)
Download from https://git-scm.com/downloads and install.

---

## Step 2 — Create a GitHub Account
Go to https://github.com and sign up (free).

---

## Step 3 — Create a New Repository
1. Click **+** → **New repository**
2. Name it: `cummins-fest-hub`
3. Set it to **Public**
4. Do NOT initialize with README
5. Click **Create repository**

---

## Step 4 — Push Your Files

Open Terminal (Mac/Linux) or Git Bash (Windows) in your project folder:

```bash
# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "🎉 Initial commit — Cummins Fest Hub"

# Add your GitHub repo as remote
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/cummins-fest-hub.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 5 — Enable GitHub Pages (Free Hosting!)
1. Go to your repo on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** in the left sidebar
4. Under **Source**, select: `Deploy from a branch`
5. Branch: `main`, Folder: `/ (root)`
6. Click **Save**

✅ Your site will be live at:
`https://YOUR_USERNAME.github.io/cummins-fest-hub/`

(Takes 1–3 minutes to go live)

---

## Step 6 — Update Your Site Later
```bash
# Make changes to your files, then:
git add .
git commit -m "✨ Update: added new event"
git push
```
GitHub Pages auto-deploys on every push!

---

## 🔥 Pro Tips
- Share the live link with your college on WhatsApp / Instagram
- Add a custom domain (e.g. cumminsfest.in) in Settings → Pages → Custom domain
- Use GitHub Issues to track what features to add next

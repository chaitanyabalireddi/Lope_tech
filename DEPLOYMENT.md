# Deployment Guide

This guide will help you deploy your Lope Tech website to free hosting platforms without needing a custom domain.

## Option 1: Vercel (Recommended - Easiest)

Vercel is the easiest option and works perfectly with Vite + React.

### Steps:

1. **Push your code to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Sign up for Vercel**:
   - Go to [https://vercel.com](https://vercel.com)
   - Sign up with your GitHub account

3. **Deploy your project**:
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project
   - Click "Deploy"

4. **Add Environment Variables**:
   - Go to Project Settings → Environment Variables
   - Add your EmailJS credentials:
     - `VITE_EMAILJS_SERVICE_ID` = `service_2jtjv6k`
     - `VITE_EMAILJS_TEMPLATE_ID` = `template_jk6sqoo`
     - `VITE_EMAILJS_PUBLIC_KEY` = `OCEWl8Dh6rv4VLg-p`
   - Click "Save" and redeploy

5. **Your site will be live at**: `your-project-name.vercel.app`

---

## Option 2: Netlify

Another great option with similar ease of use.

### Steps:

1. **Push your code to GitHub** (if not already)

2. **Sign up for Netlify**:
   - Go to [https://www.netlify.com](https://www.netlify.com)
   - Sign up with your GitHub account

3. **Deploy your project**:
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository
   - Build settings (auto-detected):
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

4. **Add Environment Variables**:
   - Go to Site Settings → Environment Variables
   - Add your EmailJS credentials:
     - `VITE_EMAILJS_SERVICE_ID` = `service_2jtjv6k`
     - `VITE_EMAILJS_TEMPLATE_ID` = `template_jk6sqoo`
     - `VITE_EMAILJS_PUBLIC_KEY` = `OCEWl8Dh6rv4VLg-p`
   - Go to Deploys tab → Trigger deploy → Clear cache and deploy site

5. **Your site will be live at**: `random-name-12345.netlify.app`

---

## Option 3: GitHub Pages

Free hosting directly from GitHub, but requires a bit more setup.

### Steps:

1. **Install gh-pages package**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   Add these scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist",
     ...
   },
   "homepage": "https://your-username.github.io/your-repo-name"
   ```

3. **Update vite.config.ts**:
   Add base path:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `/ (root)`
   - Save

6. **Your site will be live at**: `your-username.github.io/your-repo-name`

**Note**: GitHub Pages doesn't support server-side environment variables, so you'd need to use a different approach for EmailJS or use Vercel/Netlify instead.

---

## Option 4: Render

Another free hosting option with good free tier.

### Steps:

1. **Sign up at [render.com](https://render.com)**

2. **Create a Static Site**:
   - Click "New" → "Static Site"
   - Connect your GitHub repository

3. **Configure**:
   - Build Command: `npm run build`
   - Publish Directory: `dist`

4. **Add Environment Variables** (in Environment tab):
   - `VITE_EMAILJS_SERVICE_ID` = `service_2jtjv6k`
   - `VITE_EMAILJS_TEMPLATE_ID` = `template_jk6sqoo`
   - `VITE_EMAILJS_PUBLIC_KEY` = `OCEWl8Dh6rv4VLg-p`

5. **Deploy**

6. **Your site will be live at**: `your-project-name.onrender.com`

---

## Important Notes:

1. **Environment Variables**: Make sure to add your EmailJS credentials as environment variables in your hosting platform's settings. They are needed for the contact form to work.

2. **Build Command**: All platforms use `npm run build` to build your Vite app

3. **Output Directory**: The built files are in the `dist` folder

4. **Free Domains**: All these platforms provide free subdomains (e.g., `your-project.vercel.app`)

5. **Custom Domain**: You can add a custom domain later if you want, but it's optional

---

## Recommendation:

**Use Vercel** - It's the easiest, fastest, and works perfectly with Vite projects. The free tier is generous and includes automatic deployments from GitHub.




# PopX - Sign Up & Account App

A mobile-first React app where users can sign up, log in, and manage their account profile. Built with Vite + React Router.

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Your app will be live at `http://localhost:5173` — the mobile mockup will be centered on your screen.

### 3. Build for Production
```bash
npm run build
```
This creates an optimized version in the `dist/` folder, ready to deploy.

## Features

- **Welcome Page** — Intro with signup/login buttons
- **Sign Up** — Create an account with name, email, phone, password, and company details
- **Login** — Access your account (demo-only)
- **Account Settings** — Edit your profile, upload/remove a profile picture, and update your bio
- **Persistent Storage** — All data saves locally in your browser using localStorage

## Deploy to the Web

### Option 1: Vercel (Recommended)
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project" and select your GitHub repo
4. It'll auto-detect the build settings — just click "Deploy"

### Option 2: Netlify
1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git" and select your repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click "Deploy"

(This repo already includes a `netlify.toml` file for easy setup.)

## Project Structure

```
src/
  ├── pages/          (Welcome, Login, Signup, Account)
  ├── components/     (Button, InputField)
  └── styles/         (global CSS)
index.html            (Vite entry point)
package.json          (dependencies & scripts)
```

## Next Steps

1. **Test locally** — run `npm run dev` and try signing up
2. **Push to GitHub** — create a public repo and push your code
3. **Deploy** — connect your GitHub repo to Vercel or Netlify and deploy

That's it! Your app is live on the internet. 🚀

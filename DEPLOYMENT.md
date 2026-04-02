# Deployment Guide: Your Home Vision Presentation

This project is ready to deploy on Vercel as a Vite static site.

## Quick Deploy

1. Push this project to GitHub, GitLab, or Bitbucket.
2. Sign in to [Vercel](https://vercel.com/).
3. Click **Add New** > **Project**.
4. Import the repository.
5. Confirm the detected settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click **Deploy**.

The repository now includes `vercel.json`, so Vercel will use the correct build and output settings automatically.

## Local Verification

Run these before pushing if you want to verify the deploy build locally:

```bash
npm install
npm run lint
npm run build
```

## Environment Variables

The current homepage works as a static site and does not require any environment variables for deployment.

If you later add Gemini-powered features, set `GEMINI_API_KEY` in Vercel:

1. Open the project in Vercel.
2. Go to **Settings** > **Environment Variables**.
3. Add `GEMINI_API_KEY` with the correct value.
4. Redeploy the project.

## Notes

- Static assets such as the favicon and gallery images are already bundled correctly for production.
- The production build output is generated in `dist/`.
- No extra server configuration is needed for the current app.

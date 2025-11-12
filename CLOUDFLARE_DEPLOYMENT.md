# Cloudflare Pages Deployment Guide

This Next.js application is configured for static export and ready to deploy to Cloudflare Pages.

## Prerequisites

1. A Cloudflare account (free tier works)
2. Your code in a Git repository (GitHub, GitLab, or Bitbucket)

## Option 1: Deploy via Cloudflare Dashboard (Recommended)

1. **Push your code to Git**
   ```bash
   git add .
   git commit -m "Configure for Cloudflare Pages deployment"
   git push origin main
   ```

2. **Connect to Cloudflare Pages**
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com)
   - Navigate to "Workers & Pages" → "Pages"
   - Click "Connect to Git"
   - Select your repository

3. **Configure Build Settings**
   - **Framework preset**: Next.js (Static HTML Export)
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Node version**: 20 or higher

4. **Deploy**
   - Click "Save and Deploy"
   - Your site will be live in ~2 minutes at `<project-name>.pages.dev`

## Option 2: Deploy via Wrangler CLI

1. **Install Wrangler**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare**
   ```bash
   wrangler login
   ```

3. **Build and Deploy**
   ```bash
   npm run build
   wrangler pages deploy ./out --project-name=finsight
   ```

## Configuration Details

### Next.js Config (`next.config.ts`)
- `output: 'export'` - Generates static HTML export
- `trailingSlash: true` - Ensures proper routing on Cloudflare
- `images.unoptimized: true` - Disables Next.js image optimization (not needed for static export)

### Build Output
- Static files are generated in the `./out` directory
- All pages are pre-rendered at build time
- No server-side runtime required

### Security Headers
Security headers are configured in `public/_headers` and will be automatically applied by Cloudflare Pages.

## Custom Domain

1. Go to your Cloudflare Pages project
2. Navigate to "Custom domains"
3. Add your domain
4. Follow DNS configuration instructions

## Environment Variables

If you need environment variables in the future:
1. Go to your Cloudflare Pages project
2. Navigate to "Settings" → "Environment variables"
3. Add variables for production/preview environments

## Continuous Deployment

Every push to your main branch will automatically trigger a new deployment. Preview deployments are created for pull requests.

## Local Testing

Test the production build locally:
```bash
npm run build
npx serve out
```

## Troubleshooting

**Build fails**: Check that all dependencies are in `package.json`
**404 errors**: Ensure `trailingSlash: true` is set in `next.config.ts`
**Styles not loading**: Check that the build output directory is set to `out`

## Resources

- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Next.js Static Exports](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)

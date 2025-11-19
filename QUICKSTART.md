# Quick Start Guide

## 🚀 Start Development

```bash
cd /Users/mwritter/Development/sanity/os-presenter-site
npm run dev
```

Then open:
- **Your site**: http://localhost:3000
- **Sanity Studio**: http://localhost:3000/studio

## ✏️ Edit Content

1. Visit http://localhost:3000/studio
2. Sign in with your Sanity account
3. Click "Page" to edit the homepage
4. Click "Site Settings" for global configuration

## 📝 What's Already Done

✅ Next.js 16 + TypeScript + Tailwind CSS
✅ Sanity Studio embedded at `/studio`
✅ Complete schemas (Page, Site Settings, Sections)
✅ Sample homepage with all section types
✅ Beautiful UI components (shadcn/ui)
✅ Production build tested and working

## 🎨 Customize

- **Content**: Edit in Sanity Studio
- **Styles**: Modify `app/globals.css`
- **Components**: Update files in `components/sections/`
- **Schemas**: Edit files in `schemaTypes/`

## 📦 What's Included

- **Hero Section**: Main banner with image and CTA buttons
- **Features Section**: Grid of features with icons
- **Download Section**: OS-specific download links
- **Content Block**: Rich text with images
- **Site Settings**: Global configuration

## 🔑 Environment Variables

Already configured in `.env.local`:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=sv33tywo
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

## 📚 Documentation

- Full documentation: See `README.md`
- Setup details: See `SETUP_COMPLETE.md`
- Sanity docs: https://www.sanity.io/docs
- Next.js docs: https://nextjs.org/docs

Enjoy building your open source project site! 🎉


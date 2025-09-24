# Counter Mini App

A simple counter application built for Base Mini Apps using Next.js 15, OnchainKit, and the CELO theme.

## Features

- ✅ Simple counter with increment, decrement, and reset
- ✅ CELO theme with black background, white text, and yellow accents
- ✅ Mobile-first responsive design
- ✅ Built for Base Mini Apps with OnchainKit integration
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
# Add your OnchainKit API key
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Theme System

The app uses a CSS variable-based theme system with support for:
- **CELO Theme**: Black background, white text, yellow accents (#fbcc5c)
- **Default Theme**: Dark blue background, light text, teal accents

Visit `/theme-preview` to see all theme options.

## Project Structure

```
app/
├── components/
│   ├── Counter.tsx          # Main counter component
│   └── ThemeProvider.tsx    # Theme context provider
├── theme-preview/
│   └── page.tsx            # Theme preview page
├── globals.css             # Global styles and CSS variables
├── layout.tsx              # Root layout
├── page.tsx                # Home page
├── providers.tsx           # App providers (OnchainKit + Theme)
├── loading.tsx             # Loading UI
└── error.tsx               # Error boundary
```

## Technologies Used

- **Next.js 15** - React framework with App Router
- **OnchainKit** - Base blockchain integration
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React 18** - UI library

## Deployment

This app is ready to deploy to Vercel, Netlify, or any platform that supports Next.js.

Make sure to set the `NEXT_PUBLIC_ONCHAINKIT_API_KEY` environment variable in your deployment platform.

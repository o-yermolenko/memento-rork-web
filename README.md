# Memento Rork Web - Wellness Platform

A web application version of the Mementa Wellness Platform, built with React, TypeScript, and Vite.

## Overview

This is a standalone web application converted from the React Native mobile app. It provides a comprehensive mental wellness and productivity learning platform with 8 chapters covering topics from mindset building to goal setting.

## Features

- ✅ **8 Comprehensive Chapters** - Structured learning curriculum
- ✅ **Progress Tracking** - LocalStorage-based progress tracking
- ✅ **Dark Theme UI** - Beautiful, modern dark mode interface
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Interactive Navigation** - Easy chapter and section navigation
- ✅ **Content Sections** - Rich, structured content with exercises

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS Variables** - Design system

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Card.tsx
│   ├── HighlightBox.tsx
│   ├── Section.tsx
│   ├── TopicCard.tsx
│   ├── Layout.tsx
│   └── content/        # Content components
│       └── IntroductionContent.tsx
├── constants/          # Data and configuration
│   ├── colors.ts
│   └── curriculum.ts
├── hooks/             # Custom React hooks
│   └── useLocalStorage.ts
├── pages/             # Page components
│   ├── Home.tsx
│   ├── Overview.tsx
│   ├── Chapter.tsx
│   └── Section.tsx
├── styles/            # Global styles
│   ├── colors.css
│   └── globals.css
├── App.tsx            # Main app component with routing
└── main.tsx           # Entry point
```

## Design System

The app uses CSS variables for theming, defined in `src/styles/colors.css`:

- Primary colors: `#D97757` (primary), `#B85A3A` (primary-dark)
- Background: `#0D0D0D` (dark-bg), `#1A1A1A` (dark-card)
- Text: `#F5F5F5` (foreground), `#A0A0A0` (text-secondary)

## Content Migration Status

- ✅ Introduction chapter (2 sections)
- ⏳ Part 1: Building a Productive Mindset (3 sections) - Coming soon
- ⏳ Part 2-7: Other chapters - Coming soon

Content sections are being migrated from the mobile app. The structure is in place and ready for content migration.

## Development

### Adding New Content

1. Create a new content component in `src/components/content/`
2. Add the component to `src/pages/Section.tsx` routing logic
3. Follow the existing component patterns (Section, HighlightBox, TopicCard)

### Styling

- Use CSS modules or component-specific CSS files
- Follow the design system colors from `colors.css`
- Maintain responsive design (mobile-first approach)

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### Other Platforms

Build the app and deploy the `dist/` folder:

```bash
npm run build
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Private project - All rights reserved

## Notes

- Progress is stored in browser localStorage
- Content is currently being migrated from the mobile app
- The app structure supports all 8 chapters and their sections

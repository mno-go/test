# Semantic Diff

A VS Code–style developer tool for comparing text and code semantically using ChatGPT.

## Features

- **Side-by-side Monaco Editors** with automatic language detection
- **Semantic comparison** powered by ChatGPT (ignores formatting, whitespace, key ordering)
- **Local formatting** for JSON and XML
- **Impact-based categorization** of differences (low, medium, high)
- **VS Code-like dark theme UI**
- **Fully static** - deployable to GitHub Pages

## Tech Stack

- React 19 + TypeScript
- Vite
- Monaco Editor (`@monaco-editor/react`)
- Radix UI (Tabs, ScrollArea, Tooltip)

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
export VITE_OPENAI_API_KEY="your-openai-api-key"
npm run build
```

## GitHub Pages Deployment

### Option 1: Automatic with GitHub Actions (Recommended)

1. Add `OPENAI_API_KEY` to your repository secrets:
   - Go to Settings → Secrets and variables → Actions
   - Add new repository secret: `OPENAI_API_KEY`

2. Enable GitHub Pages:
   - Go to Settings → Pages
   - Source: GitHub Actions

3. Push to main branch - deployment happens automatically!

### Option 2: Manual with gh-pages

```bash
# Set environment variables
export VITE_OPENAI_API_KEY="your-openai-api-key"
export GITHUB_PAGES_BASE="/your-repo-name/"

# Build and deploy
npm run build
npm run deploy
```

### Option 3: Manual build and push

```bash
# Build
export VITE_OPENAI_API_KEY="your-openai-api-key"
export GITHUB_PAGES_BASE="/your-repo-name/"
npm run build

# Push dist/ folder to gh-pages branch manually
```

## Architecture

```
src/
├── components/
│   ├── Editor.tsx         # Monaco Editor wrapper
│   ├── ResultPanel.tsx    # Comparison results with tabs
│   └── DifferenceCard.tsx # Individual difference display
├── utils/
│   ├── detectLanguage.ts  # Content type detection
│   ├── formatters.ts      # JSON/XML formatters
│   └── chatgpt.ts         # OpenAI API integration
├── types.ts               # TypeScript types
├── App.tsx                # Main component
└── App.css                # Styles
```

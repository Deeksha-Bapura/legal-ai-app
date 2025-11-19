# LEGAL.ai - Local Setup Guide

## Prerequisites

Before you begin, make sure you have the following installed on your computer:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Check if installed: `node --version`

2. **pnpm** (package manager)
   - Install with: `npm install -g pnpm`
   - Check if installed: `pnpm --version`

## Setup Instructions

### Step 1: Download the Project

Download the entire `legal-ai` folder to your local computer.

### Step 2: Install Dependencies

Open your terminal/command prompt, navigate to the project folder, and run:

```bash
cd legal-ai
pnpm install
```

This will install all the necessary packages (React, Tailwind CSS, shadcn/ui components, etc.)

### Step 3: Start the Development Server

Run the following command:

```bash
pnpm dev
```

You should see output like:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 4: Open in Browser

Open your browser and go to:
```
http://localhost:5173/
```

You should now see your LEGAL.ai app running! 🎉

## Project Structure

```
legal-ai/
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   ├── Dashboard.tsx        # Main dashboard
│   │   ├── CaseDetail.tsx       # Case detail page
│   │   └── AIAssistant.tsx      # AI chat assistant
│   ├── App.tsx                  # Main app component
│   ├── App.css                  # Custom styles
│   └── index.css                # Tailwind styles
├── package.json                 # Dependencies
├── vite.config.ts              # Vite configuration
└── tailwind.config.js          # Tailwind configuration
```

## Available Commands

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## Making Changes

1. **Edit components** in the `src/components/` folder
2. **Add new pages** by creating new components and updating `App.tsx`
3. **Modify styles** in the component files (uses Tailwind classes)
4. **Changes auto-reload** - the browser will refresh automatically when you save files

## Features

✅ Dashboard with case overview
✅ Case detail pages with tabs
✅ Document upload and management
✅ AI Assistant with Claude API integration
✅ Professional UI with Tailwind CSS
✅ Fully responsive design

## Troubleshooting

### Port already in use
If port 5173 is already in use, Vite will automatically try the next available port.

### Module not found errors
Run `pnpm install` again to ensure all dependencies are installed.

### Styling issues
Make sure Tailwind CSS is properly configured. Check that `tailwind.config.js` and `postcss.config.js` exist.

## Next Steps

Consider adding:
- Backend API integration
- Database connection (PostgreSQL, MongoDB)
- User authentication (Auth0, Firebase, etc.)
- Real document storage (AWS S3, Google Cloud Storage)
- Production deployment (Vercel, Netlify, AWS)

## Need Help?

- React documentation: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/
- shadcn/ui: https://ui.shadcn.com/
- Vite: https://vitejs.dev/

Happy coding! 🚀

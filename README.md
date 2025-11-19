# LEGAL.ai

A modern legal case management system with AI-powered assistance built with React, TypeScript, and Claude AI.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **pnpm** - Install with: `npm install -g pnpm`

### Option 1: Automated Setup (Recommended)

**For Windows:**
```bash
setup.bat
```

**For Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

1. **Install dependencies:**
```bash
pnpm install
```

2. **Start development server:**
```bash
pnpm dev
```

3. **Open in browser:**
```
http://localhost:5173/
```

That's it! 🎉

## ✨ Features

- 📊 **Dashboard** - Overview of cases, statistics, and quick access
- 📁 **Case Management** - Detailed case information with tabs
- 📄 **Document Management** - Upload and organize case documents
- 🤖 **AI Assistant** - Claude-powered legal assistant for:
  - Case summarization
  - Legal reasoning
  - Document analysis
  - General legal queries
- 👥 **Team Management** - Manage lawyers and staff
- 💰 **Billing** - Track billing and invoices
- 📱 **Responsive Design** - Works on desktop and mobile

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Claude API** - AI assistant
- **Lucide React** - Icons

## 📁 Project Structure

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
├── public/                      # Static assets
├── package.json                 # Dependencies
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
└── SETUP_GUIDE.md              # Detailed setup guide
```

## 📝 Available Scripts

- `pnpm dev` - Start development server (with hot reload)
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## 🔧 Development

### Adding New Components

1. Create a new file in `src/components/`
2. Import and use in `App.tsx` or other components
3. Use Tailwind classes for styling

### Modifying the UI

All components use Tailwind CSS for styling. You can modify:
- Colors in `tailwind.config.js`
- Component styles directly in the TSX files
- Global styles in `index.css`

## 🚢 Deployment

### Build for Production

```bash
pnpm build
```

This creates optimized files in the `dist/` folder.

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Deploy to Netlify

1. Run `pnpm build`
2. Drag and drop the `dist/` folder to [Netlify](https://netlify.com)

## 📄 License

MIT License - feel free to use this project for your own purposes!

## 🆘 Need Help?

- Check `SETUP_GUIDE.md` for detailed setup instructions
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

---

Built with ❤️ using React and Claude AI

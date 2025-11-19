# 🚀 LEGAL.ai - Complete Installation Guide

Welcome! This guide will help you get LEGAL.ai running on your local computer.

## 📋 Table of Contents
1. [What You Need](#what-you-need)
2. [Installation Steps](#installation-steps)
3. [Running the App](#running-the-app)
4. [Troubleshooting](#troubleshooting)
5. [Next Steps](#next-steps)

---

## 🎯 What You Need

Before starting, make sure you have:
- A computer running Windows, Mac, or Linux
- Internet connection (for downloading dependencies)
- About 15 minutes of time

That's it! The setup scripts will handle everything else.

---

## 📥 Installation Steps

### Step 1: Install Node.js

Node.js is required to run the app. If you don't have it:

1. Visit: **https://nodejs.org/**
2. Download the **LTS version** (recommended for most users)
3. Run the installer
4. Follow the installation wizard (use default settings)

**To verify installation:**
Open Terminal (Mac/Linux) or Command Prompt (Windows) and type:
```bash
node --version
```
You should see something like: `v20.11.0`

---

### Step 2: Extract the Project

1. Download `legal-ai-project.zip`
2. Extract it to a location you can easily find (e.g., your Desktop or Documents)
3. You should now have a folder called `legal-ai`

---

### Step 3: Run the Setup Script

#### 🪟 For Windows:

1. Open the `legal-ai` folder
2. **Double-click** on `setup.bat`
3. A black window will open and start installing dependencies
4. Wait until you see "Setup Complete! 🎉"
5. Press any key to close the window

#### 🍎 For Mac:

1. Open **Terminal** (you can find it in Applications → Utilities)
2. Navigate to the legal-ai folder:
   ```bash
   cd ~/Desktop/legal-ai
   ```
   (adjust the path if you extracted it elsewhere)
3. Run the setup script:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```
4. Wait until you see "Setup Complete! 🎉"

#### 🐧 For Linux:

Same as Mac instructions above.

---

## 🎮 Running the App

### Method 1: Using Start Scripts (Easiest)

#### Windows:
1. Open the `legal-ai` folder
2. **Double-click** on `start.bat`
3. Your browser will automatically open to the app!

#### Mac/Linux:
1. Open Terminal
2. Navigate to the legal-ai folder:
   ```bash
   cd ~/Desktop/legal-ai
   ```
3. Run:
   ```bash
   ./start.sh
   ```
4. Your browser will automatically open to the app!

### Method 2: Manual Start

1. Open Terminal/Command Prompt
2. Navigate to the legal-ai folder
3. Run:
   ```bash
   pnpm dev
   ```
4. Open your browser and go to: **http://localhost:5173/**

---

## 🎉 You're Done!

You should now see the LEGAL.ai dashboard in your browser!

### What you can do:
- ✅ View the dashboard with case statistics
- ✅ Click on cases to view details
- ✅ Upload documents (PDF, PNG, JPG)
- ✅ Chat with the AI Assistant
- ✅ Navigate between different sections

---

## 🆘 Troubleshooting

### Problem: "node is not recognized" or "command not found"
**Solution:** Node.js is not installed or not in your PATH.
- Reinstall Node.js from https://nodejs.org/
- Make sure to restart your terminal/command prompt after installation

---

### Problem: "pnpm is not recognized"
**Solution:** pnpm needs to be installed.
Run this command:
```bash
npm install -g pnpm
```
Then try the setup again.

---

### Problem: Setup fails with permission errors (Mac/Linux)
**Solution:** You might need to use sudo.
```bash
sudo npm install -g pnpm
```
Then run the setup script again.

---

### Problem: Port 5173 is already in use
**Solution:** Another app is using that port.
- Close other development servers
- Or, Vite will automatically use the next available port (like 5174)

---

### Problem: Can't find the legal-ai folder in terminal
**Solution:** You need to navigate to the correct path.
1. In Windows Explorer/Mac Finder, open the legal-ai folder
2. Copy the full path from the address bar
3. In terminal, type: `cd ` and paste the path

Example:
```bash
cd C:\Users\YourName\Desktop\legal-ai
```

---

### Problem: Setup script won't run (Mac/Linux)
**Solution:** Make it executable first.
```bash
chmod +x setup.sh
chmod +x start.sh
```

---

### Problem: Browser shows blank page or errors
**Solution:** 
1. Make sure the terminal shows "ready in xxx ms"
2. Check the correct URL: http://localhost:5173/
3. Try refreshing the browser (Ctrl+R or Cmd+R)
4. Check the terminal for any error messages

---

## 🔄 Stopping the App

To stop the development server:
1. Go to the terminal/command prompt window
2. Press **Ctrl + C**
3. The server will stop

---

## 🎯 Next Steps

Now that you have the app running, you can:

1. **Customize it:**
   - Edit colors in `tailwind.config.js`
   - Modify components in `src/components/`
   - Add new features

2. **Learn more:**
   - Check out `SETUP_GUIDE.md` for detailed information
   - Read the `README.md` for project structure
   - Visit the documentation links

3. **Deploy it:**
   - Use Vercel for free hosting
   - Or build for production with: `pnpm build`

---

## 📚 Helpful Resources

- **React Documentation:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/
- **Vite:** https://vitejs.dev/
- **shadcn/ui Components:** https://ui.shadcn.com/

---

## 💬 Need More Help?

Check these files in your project:
- `README.md` - Project overview
- `SETUP_GUIDE.md` - Detailed setup instructions
- `QUICK_START.txt` - Quick reference card

---

## ✨ Tips

1. **Keep terminal open:** While using the app, keep the terminal window open. That's where the server runs.

2. **Auto-reload:** When you save changes to files, the browser automatically refreshes. No need to restart!

3. **Check for errors:** If something doesn't work, check the terminal for error messages.

4. **Browser DevTools:** Press F12 in your browser to see console logs and debug.

---

**Congratulations! You now have LEGAL.ai running locally! 🎊**

Happy coding! If you encounter any issues not covered here, feel free to check the other documentation files or search online for solutions.

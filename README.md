# Emumba Plant Care System

A smart plant monitoring system for managing Emumba's 150+ office plants with research-backed care recommendations and automated reminders.

## 🚀 Quick Start

### Option 1: Deploy to Vercel (Recommended - 2 minutes)

1. **Create a GitHub account** (github.com) if you don't have one
2. **Create a new repository** named `plant-care-system`
3. **Upload these files** to your repo:
   - `package.json`
   - `src/App.jsx`
   - `src/index.js`
   - `public/index.html`
   - `.gitignore`

4. **Go to vercel.com** → Sign in with GitHub
5. **Click "New Project"** → Select your repository
6. **Click Deploy** → Wait 1-2 minutes
7. ✅ Your live site is ready!

### Option 2: Run Locally (For testing)

```bash
# Install Node.js first from nodejs.org

# Clone this repo or download the files to a folder
cd plant-care-system

# Install dependencies
npm install

# Start the development server
npm start

# Opens at http://localhost:3000
```

## 📁 Project Structure

```
plant-care-system/
├── package.json          # Dependencies & scripts
├── .gitignore           # Files to exclude from Git
├── public/
│   └── index.html       # Main HTML template
└── src/
    ├── index.js         # Entry point
    └── App.jsx          # Main React component
```

## ✨ Features

- **Dashboard** - Today's plant care tasks
- **Plant Directory** - Searchable inventory with filters
- **Plant Profiles** - Detailed care requirements
- **How We Built It** - Project documentation

## 🔧 Customization

### Replace Sample Plants
Edit `src/App.jsx` and modify the `plants` array with your actual plant data:

```javascript
const plants = [
  {
    id: 1,
    name: 'Your Plant Name',
    commonName: 'Common Name',
    location: 'Floor/Area',
    photo: '🌿',
    // ... other properties
  }
];
```

### Change Colors
Search for `#2d5016` (green) in `src/App.jsx` to update the theme color.

### Update Content
- **Homepage**: Edit `HomePage()` component
- **About page**: Edit `HowWeBuiltPage()` component
- **Navigation**: Update the nav array

## 📚 Technologies

- **React 18** - UI framework
- **Vercel** - Hosting
- **GitHub** - Version control

## 🎯 Next Steps

1. ✅ Deploy to Vercel
2. 📊 Replace sample data with real plants
3. 🔔 Add Slack/email reminder integration
4. 📱 Add mobile app features
5. 🗄️ Connect Firebase database for persistence

## 📝 Deployment Checklist

- [ ] Create GitHub account
- [ ] Create GitHub repository
- [ ] Upload all files
- [ ] Connect to Vercel
- [ ] Test live site
- [ ] Share URL with team

## ❓ Troubleshooting

**"npm command not found"**
→ Install Node.js from nodejs.org

**"Module not found"**
→ Run `npm install` in the project folder

**Vercel won't deploy**
→ Make sure `package.json` is in the root folder

## 📞 Support

For issues, check:
1. Vercel deployment logs
2. Browser console (F12)
3. Node.js/npm versions (`node -v`, `npm -v`)

---

Built with ❤️ by the Emumba internship team

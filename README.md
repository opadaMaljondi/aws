# 🚀 OPADA AL-JONDI - Professional Portfolio

A beautiful, modern, and responsive portfolio website built with React, featuring smooth animations, gradient colors (purple to blue), and light/dark mode support.

## ✨ Features

- 🎨 **Beautiful Design**: Modern UI with gradient colors and smooth animations
- 🌓 **Dark Mode**: Toggle between light and dark themes
- 📱 **Responsive**: Works perfectly on all devices
- ⚡ **Fast**: Built with Vite for lightning-fast performance
- 🎭 **Animations**: Smooth scroll animations with Framer Motion
- 🎯 **Type Animation**: Dynamic text animations in hero section
- 🔄 **Smooth Scrolling**: Navigation with smooth scroll behavior
- 🎨 **Gradient Backgrounds**: Beautiful purple to blue gradients
- 📊 **Project Filtering**: Filter projects by technology

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **React Type Animation** - Typing effects
- **React Intersection Observer** - Scroll animations

## 📦 Installation

1. **Clone the repository** (or you're already here!):
```bash
cd /Users/macbookair/Documents/protofolo
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open your browser** and navigate to:
```
http://localhost:3000
```

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
protofolo/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with theme toggle
│   │   ├── Hero.jsx            # Hero section with animations
│   │   ├── About.jsx           # About me section
│   │   ├── Experience.jsx      # Work experience timeline
│   │   ├── Skills.jsx          # Skills and technologies
│   │   ├── Projects.jsx        # Projects showcase
│   │   ├── Education.jsx       # Education and certifications
│   │   ├── Contact.jsx         # Contact information
│   │   └── Footer.jsx          # Footer section
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark mode context
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html                  # HTML template
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## 🎨 Customization

### Colors

The gradient colors are configured in `tailwind.config.js`. You can customize them:

```javascript
colors: {
  primary: {
    light: '#8B7FFF',
    DEFAULT: '#6C63FF',
    dark: '#5A52D5',
  },
  secondary: {
    light: '#5FD9D0',
    DEFAULT: '#4ECDC4',
    dark: '#3EB8AF',
  },
}
```

### Personal Information

Update your personal information in the component files:
- `Hero.jsx` - Name and title
- `About.jsx` - Contact details
- `Experience.jsx` - Work history
- `Projects.jsx` - Portfolio projects
- `Education.jsx` - Education and certifications

## 📱 Sections

1. **Hero** - Introduction with animated text
2. **About** - Personal information and contact details
3. **Experience** - Work history with timeline
4. **Skills** - Technical skills (Flutter & Laravel)
5. **Projects** - Portfolio projects with filtering
6. **Education** - Educational background and certifications
7. **Contact** - Contact information and CTA

## 🌐 Deployment

This project can be deployed to various platforms:

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload 'dist' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Deploy 'dist' folder to gh-pages branch
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**OPADA AL-JONDI**
- Email: opada.m.aljondi@gmail.com
- GitHub: [@opadaMaljondi](http://www.github.com/opadaMaljondi)
- Location: Damascus, Syria

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Icons from React Icons
- Fonts from Google Fonts
- Animations powered by Framer Motion

---

Made with ❤️ using React


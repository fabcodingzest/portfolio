# Fabeha Rizvi - Portfolio

A modern, responsive portfolio website built with React showcasing my work as a Frontend Developer.

## 🌐 Live URL
**https://dev-showcase-1219.preview.emergentagent.com**

## ✨ Features

- **Responsive Design** - Works perfectly on all devices (380px to 4K)
- **Dark/Light Mode** - Theme toggle with persistent preference
- **3D Illustrations** - Custom VS Code workspace illustration
- **Smooth Animations** - CSS-only animations for optimal performance
- **Modern UI** - Built with Shadcn UI components and Tailwind CSS
- **Contact Form** - Integrated with Web3Forms for email submissions

## 🛠️ Tech Stack

- React 19
- Tailwind CSS
- Shadcn UI Components
- Lucide React Icons
- Web3Forms API

## 📝 Setup Instructions

### 1. Web3Forms Integration

To enable the contact form:

1. Visit [https://web3forms.com](https://web3forms.com)
2. Sign up and create a new form (free)
3. Copy your access key
4. Open `/app/frontend/src/components/Contact.jsx`
5. Replace `YOUR_WEB3FORMS_ACCESS_KEY` on line 42 with your actual key

### 2. Update Project Images

To add your own project screenshots:

1. Open `/app/frontend/src/data/mock.js`
2. Find the `projects` array
3. Replace the placeholder image URLs:
   - **React Movie Library**: Line 47 - `image` property
   - **TradeByte**: Line 64 - `image` property

Use direct image URLs (imgur, GitHub raw, or your own CDN)

### 3. Add Live Demo Links

When your projects are deployed:

1. Open `/app/frontend/src/data/mock.js`
2. Update the `live` property for each project with your deployment URL

## 📁 Project Structure

```
/app/frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── DeveloperScene3D.jsx
│   │   └── ui/
│   ├── data/
│   │   └── mock.js             # EDIT THIS FILE
│   └── hooks/
└── package.json
```

## 🎨 Customization

All your personal information is in: **`/app/frontend/src/data/mock.js`**

## 🚀 Currently Open to Opportunities!

The portfolio includes a clear call-to-action mentioning you're open to new opportunities.

---

**Built with ❤️ using Emergent**

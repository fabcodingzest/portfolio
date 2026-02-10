# Fabeha Rizvi - 3D Portfolio

A modern, responsive 3D portfolio website built with React, FastAPI, and MongoDB.

## 🌐 Access Your Portfolio

### Frontend (Portfolio Website)
**URL:** https://dev-showcase-1219.preview.emergentagent.com

Your portfolio is live and accessible to anyone with this link!

### Backend API
**Base URL:** https://dev-showcase-1219.preview.emergentagent.com/api

#### Available Endpoints:

1. **Contact Form Submission**
   - **POST** `/api/contact/submit`
   - Submit contact form messages from visitors
   - All messages are saved to MongoDB
   
2. **Get All Contact Messages** (Admin)
   - **GET** `/api/contact/messages`
   - View all messages submitted through the contact form
   - Access directly: https://dev-showcase-1219.preview.emergentagent.com/api/contact/messages

3. **Health Check**
   - **GET** `/api/`
   - Check if the backend is running

## ✨ Features

### Frontend
- ✅ **Hero Section** with 3D VS Code illustration and typing animation
- ✅ **Skills Section** displaying categorized tech stack (no percentage bars)
- ✅ **Projects Section** featuring your work (Boraami, React Movie Library, TradeByte, Dev Jobs Board)
- ✅ **Experience Section** showcasing your professional journey
- ✅ **Contact Form** with backend integration
- ✅ **Dark/Light Mode** toggle
- ✅ **Fully Responsive** for all screen sizes
- ✅ **Performance Optimized** - CSS-only animations
- ✅ **Modern UI** with Shadcn components and Tailwind CSS

### Backend
- ✅ **Contact Form API** - Saves messages to MongoDB
- ✅ **FastAPI** server with async support
- ✅ **MongoDB** database for data persistence
- ✅ **CORS enabled** for frontend communication

## 🎨 Design Features

- **Color Scheme:** Monochrome with cyan (#00D9FF) accent
- **Typography:** Inter font family
- **Icons:** Lucide React (no emojis!)
- **Components:** Shadcn UI components
- **Animations:** Smooth scroll, fade-ins, floating elements
- **3D Elements:** Custom VS Code illustration in hero section

## 📁 Project Structure

```
/app
├── frontend/               # React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── DeveloperScene3D.jsx
│   │   │   └── ui/        # Shadcn components
│   │   ├── data/
│   │   │   └── mock.js    # Portfolio data
│   │   └── hooks/
│   └── package.json
│
└── backend/               # FastAPI application
    ├── server.py         # Main server file
    ├── models.py         # Pydantic models
    ├── routes/
    │   └── contact.py    # Contact form routes
    └── requirements.txt
```

## 🔧 How to View Contact Messages

To see all messages submitted through your contact form:

**Option 1: Browser**
Visit: https://dev-showcase-1219.preview.emergentagent.com/api/contact/messages

**Option 2: Using curl**
```bash
curl https://dev-showcase-1219.preview.emergentagent.com/api/contact/messages
```

The response will show all messages in JSON format with details like name, email, subject, message, and timestamp.

## 📝 Tech Stack

### Frontend
- React 19
- React Router
- Tailwind CSS
- Shadcn UI
- Lucide React Icons
- Axios

### Backend
- FastAPI
- MongoDB (Motor async driver)
- Pydantic
- Python 3.11

## 🎯 Current Status

**Frontend:** ✅ Fully functional with mock data integrated
**Backend:** ✅ Running with contact form API
**Database:** ✅ MongoDB connected and storing messages
**Integration:** ✅ Frontend connected to backend

## 🚀 Next Steps (Optional)

If you want to enhance your portfolio further:

1. **Custom 3D Model:**
   - Create a custom 3D scene at https://spline.design
   - Replace the VS Code illustration with your custom scene
   - Update the `DeveloperScene3D.jsx` component

2. **Email Notifications:**
   - Add email service (SendGrid, AWS SES, etc.)
   - Get notified when someone submits the contact form

3. **Analytics:**
   - Add Google Analytics or Plausible
   - Track visitor engagement

4. **Resume Download:**
   - Add a download resume button
   - Upload your resume PDF

5. **Blog Section:**
   - Add a blog to showcase your writing
   - Integrate with a headless CMS

## 📞 Support

Your portfolio is ready to impress! Share the link:
**https://dev-showcase-1219.preview.emergentagent.com**

---
Built with ❤️ using Emergent

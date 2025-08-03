# 🚀 StrideX - Premium Sneaker E-Commerce Website

![StrideX Logo](./public/assets/logo.svg)

A modern, full-stack e-commerce application for a premium sneaker brand built with React, Node.js, and MongoDB. Features interactive 3D models, user authentication, shopping cart, and a responsive design.

## ✨ Features

### 🛍️ E-Commerce Features
- **Interactive 3D Shoe Models**: Rotating models with Three.js in the hero section
- **Product Catalog**: Complete product listings with filtering and sorting
- **Shopping Cart**: Add/remove items, quantity management, persistent cart
- **Wishlist**: Like/unlike products with persistent storage
- **Product Details**: 360° viewer, image gallery, and detailed information
- **Collections**: Curated product collections

### 🔐 Authentication System
- **User Registration**: Secure signup with validation
- **User Login**: JWT-based authentication
- **Session Management**: Persistent login sessions
- **Password Security**: bcrypt hashing
- **Database Integration**: MongoDB with fallback to in-memory storage

### 🎨 UI/UX Features
- **Modern Design**: Clean, premium aesthetic
- **Responsive Layout**: Optimized for all devices
- **Smooth Animations**: Framer Motion powered transitions
- **Interactive Elements**: Hover effects and micro-interactions
- **Loading States**: Visual feedback during operations

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router DOM** - Client-side routing
- **Three.js & React Three Fiber** - 3D rendering
- **React Icons** - Icon components

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (with in-memory fallback)
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 🚀 Quick Start

### Prerequisites
- Node.js (v14.0.0 or later)
- npm or yarn
- MongoDB (optional - uses in-memory storage if not available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd stridex-ecommerce
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Configure environment variables**
   ```bash
   # Copy the example file
   cp backend/env.example backend/.env
   ```
   
   Edit `backend/.env`:
   ```env
   MONGO_URI=mongodb://localhost:27017/stridex
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   ```

5. **Start the backend server**
   ```bash
   cd backend
   node server.js
   # or
   npm start
   ```

6. **Start the frontend development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   - Frontend: `http://localhost:3000` (or the port shown in terminal)
   - Backend API: `http://localhost:5000`

## 📁 Project Structure

```
stridex-ecommerce/
├── backend/                 # Backend API
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── server.js           # Express server
│   └── package.json        # Backend dependencies
├── public/                 # Static assets
│   ├── assets/            # Logos and icons
│   └── images/            # Product images
├── src/                   # Frontend source code
│   ├── components/        # Reusable components
│   ├── context/          # React context providers
│   ├── data/             # Mock data
│   ├── pages/            # Page components
│   ├── App.js            # Main app component
│   └── index.js          # Entry point
├── package.json          # Frontend dependencies
└── README.md            # Project documentation
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Response Format
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "user_id",
    "username": "username",
    "email": "email@example.com",
    "likedItems": [],
    "cart": []
  }
}
```

## 🎯 Key Features Explained

### Authentication System
- **Secure Registration**: Username, email, and password validation
- **JWT Tokens**: Secure authentication with JSON Web Tokens
- **Password Hashing**: bcrypt for secure password storage
- **Session Persistence**: Users stay logged in across browser sessions
- **Database Integration**: MongoDB with automatic fallback to in-memory storage

### Shopping Experience
- **3D Product Visualization**: Interactive 3D shoe models
- **Product Filtering**: Sort by price, category, and more
- **Cart Management**: Add, remove, and update quantities
- **Wishlist**: Save favorite products
- **Responsive Design**: Works perfectly on all devices

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting platform

### Backend Deployment (Heroku/Railway)
1. Set environment variables in your hosting platform
2. Deploy the `backend` folder
3. Update the API_BASE_URL in `src/context/AuthContext.js`

### Database Setup
- **Development**: Uses in-memory storage (no setup required)
- **Production**: Set up MongoDB Atlas or local MongoDB instance

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Cross-origin request protection
- **Environment Variables**: Secure configuration management

## 🎨 Customization

### Styling
- Modify `tailwind.config.js` for theme customization
- Update colors in `src/index.css`
- Customize components in `src/components/`

### Content
- Update product data in `src/data/products.js`
- Modify collections in `src/data/collections.js`
- Update images in `public/images/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from modern e-commerce websites
- 3D model rendering techniques from Three.js community
- Animation patterns from Framer Motion examples
- Icons from React Icons library

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the [SETUP.md](./SETUP.md) for detailed setup instructions

---

**Built with ❤️ using React, Node.js, and MongoDB**

# Authentication Setup Guide

This guide will help you set up the complete authentication system for the StrideX e-commerce application.

## Prerequisites

1. **Node.js** (v14.0.0 or later)
2. **MongoDB** (local installation or MongoDB Atlas)
3. **npm** or **yarn**

## Backend Setup

### 1. Install Backend Dependencies

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend directory:

```bash
# Copy the example file
cp env.example .env
```

Edit the `.env` file with your configuration:

```env
MONGO_URI=mongodb://localhost:27017/stridex
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

**Note:** 
- For local MongoDB: Use `mongodb://localhost:27017/stridex`
- For MongoDB Atlas: Use your connection string
- Change the JWT_SECRET to a secure random string

### 3. Start the Backend Server

```bash
npm start
# or
node server.js
```

The server will start on `http://localhost:5000`

## Frontend Setup

### 1. Install Frontend Dependencies

From the root directory:

```bash
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

The application will start on `http://localhost:3000`

## Features Added

### Authentication Pages
- **Login Page** (`/login`): User sign-in with email and password
- **Signup Page** (`/signup`): User registration with validation
- **Protected Routes**: Automatic redirection for authenticated users

### User Management
- **User Registration**: Username, email, and password
- **User Login**: Email and password authentication
- **JWT Tokens**: Secure authentication with JSON Web Tokens
- **Password Hashing**: Secure password storage with bcrypt
- **Session Persistence**: Users stay logged in across browser sessions

### Database Integration
- **MongoDB Schema**: User model with username, email, password, cart, and liked items
- **Data Persistence**: User data saved to MongoDB database
- **Cart & Liked Items**: User-specific shopping cart and wishlist

### UI/UX Features
- **Modern Design**: Clean, responsive authentication forms
- **Form Validation**: Real-time validation with error messages
- **Loading States**: Visual feedback during authentication
- **Success Messages**: Confirmation messages after successful actions
- **Password Visibility Toggle**: Show/hide password functionality
- **Responsive Design**: Works on all device sizes

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### User Data
- User data includes: username, email, cart items, and liked items
- Cart and liked items are saved to the database and persist across sessions

## Usage

1. **Register**: Visit `/signup` to create a new account
2. **Login**: Visit `/login` to sign in with existing credentials
3. **Navigation**: Use the navbar to access authentication pages
4. **Logout**: Click the logout button in the navbar when signed in

## Security Features

- **Password Hashing**: Passwords are hashed using bcrypt
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Cross-origin request protection
- **Environment Variables**: Secure configuration management

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or your Atlas connection string is correct
- Check that the MONGO_URI in your .env file is valid

### Port Conflicts
- If port 5000 is in use, change the PORT in your .env file
- Update the API_BASE_URL in `src/context/AuthContext.js` if you change the port

### Frontend Connection Issues
- Ensure the backend server is running on the correct port
- Check that the API_BASE_URL in AuthContext matches your backend URL

## Next Steps

The authentication system is now fully functional! Users can:
- Register new accounts
- Login with existing credentials
- Have their data persisted in the database
- Access protected features

You can now build upon this foundation to add more features like:
- Password reset functionality
- Email verification
- Social media authentication
- User profile management
- Order history
- Admin dashboard 
# StrideX - Premium Sneaker E-Commerce Website

![StrideX Logo](./public/logo.svg)

StrideX is a modern, premium e-commerce website for a stylish sneaker brand. Built with React, Tailwind CSS, Three.js, and Framer Motion, it offers a seamless shopping experience with interactive 3D models, smooth animations, and a responsive design.

## Features

- **Interactive 3D Shoe Models**: Rotating models with Three.js in the hero section and 360° product viewers
- **Modern UI/UX**: Clean design with smooth animations powered by Framer Motion
- **Responsive Layout**: Optimized for all devices from mobile to desktop
- **Complete E-Commerce Functionality**: Product listings, filtering, sorting, cart, and checkout
- **SEO Ready**: Proper meta tags and optimized structure

## Pages

- **Home**: Hero section with 3D model, featured collections, and new arrivals
- **Shop**: Product grid with filtering and sorting options
- **Product Detail**: 360° viewer, image gallery, and product information
- **Collections**: Curated product collections
- **About Us**: Brand story and team information
- **Contact**: Contact form with validation and location information

## Technologies Used

- **React**: Frontend library for building the user interface
- **React Router DOM**: For navigation and routing
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Three.js & React Three Fiber**: For 3D rendering and interactions
- **Framer Motion**: For animations and transitions
- **React Icons**: For icon components

## Getting Started

### Prerequisites

- Node.js (v14.0.0 or later)
- npm or yarn

### Installation

1. Clone the repository or download the source code

2. Navigate to the project directory
   ```bash
   cd stridex
   ```

3. Install dependencies
   ```bash
   npm install
   # or
   yarn install
   ```

4. Start the development server
   ```bash
   npm start
   # or
   yarn start
   ```

5. Open your browser and visit `http://localhost:3000`

### Building for Production

```bash
npm run build
# or
yarn build
```

The build files will be created in the `build` directory.

## Project Structure

```
├── public/               # Public assets
│   ├── index.html        # HTML template
│   ├── favicon.svg       # Favicon
│   ├── logo.svg          # Logo
│   ├── manifest.json     # Web app manifest
│   └── robots.txt        # SEO robots file
├── src/                  # Source files
│   ├── components/       # Reusable components
│   ├── data/             # Mock data
│   ├── pages/            # Page components
│   ├── App.js            # Main App component
│   ├── index.js          # Entry point
│   └── index.css         # Global styles
├── package.json          # Dependencies and scripts
├── tailwind.config.js    # Tailwind CSS configuration
└── README.md            # Project documentation
```

## Future Enhancements

- User authentication and account management
- Wishlist functionality
- Product reviews and ratings system
- Integration with payment gateways
- Admin dashboard for product management

## License

This project is licensed under the MIT License.

## Acknowledgements

- Design inspiration from modern e-commerce websites
- 3D model rendering techniques from Three.js community
- Animation patterns from Framer Motion examples
# BalloonDekor React Application

A modern React 18 + TypeScript application converted from the original HTML-based BalloonDekor website. This application provides balloon and event decoration services with a clean, responsive design.

## 🚀 Features

- **Modern React 18** with TypeScript
- **Vite** for fast development and building
- **React Router v6** for client-side routing
- **Tailwind CSS** for styling
- **Responsive Design** that works on all devices
- **Component-based Architecture** for maintainability
- **TypeScript** for type safety

## 📁 Project Structure

```
decoration-react/
├── public/
│   └── images/           # All decoration images
├── src/
│   ├── components/       # Reusable React components
│   │   ├── Header.tsx    # Navigation header
│   │   ├── Navbar.tsx    # Category navigation
│   │   ├── Footer.tsx    # Site footer
│   │   ├── HeroSlider.tsx # Image carousel
│   │   ├── CategoryGrid.tsx # Category showcase
│   │   ├── ProductSection.tsx # Product listings
│   │   ├── Testimonials.tsx # Customer reviews
│   │   └── FAQ.tsx       # Frequently asked questions
│   ├── pages/            # Page components
│   │   ├── Home.tsx      # Homepage
│   │   ├── BirthdayDecorations.tsx
│   │   ├── AnniversaryDecorations.tsx
│   │   ├── BabyShowerDecorations.tsx
│   │   ├── NewbornWelcomeDecorations.tsx
│   │   ├── KidsThemeDecorations.tsx
│   │   ├── CorporateDecorations.tsx
│   │   └── ContactUs.tsx
│   ├── App.tsx           # Main app component with routing
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles with Tailwind
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
└── package.json          # Dependencies and scripts
```

## 🛠️ Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd decoration-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🎨 Key Components

### Header Component
- Logo and branding
- Mobile menu toggle
- City selector
- Search functionality
- Contact and signup buttons

### Navbar Component
- Category navigation with dropdowns
- Mobile-responsive design
- Links to all major service categories

### ProductSection Component
- Reusable product grid
- Star ratings
- Price display
- Responsive layout

### Testimonials Component
- Customer reviews carousel
- Star ratings
- Location information
- Smooth scrolling

### FAQ Component
- Collapsible questions
- Smooth animations
- Mobile-friendly design

## 🚫 Removed Features

As requested, all cart-related functionality has been completely removed:
- Shopping cart icon and links
- Cart state management
- Add to cart functionality
- Cart page and related components

## 🎯 Routes

- `/` - Homepage
- `/birthday-decorations` - Birthday decoration services
- `/anniversary-decorations` - Anniversary decoration services
- `/baby-shower-decorations` - Baby shower decoration services
- `/newborn-welcome-decoration` - Newborn welcome decorations
- `/kids-theme-decoration` - Kids theme decorations
- `/corporate-decoration` - Corporate event decorations
- `/contact-us` - Contact information and form

## 🎨 Styling

The application uses **Tailwind CSS** for styling, providing:
- Consistent design system
- Responsive utilities
- Custom color palette
- Smooth animations and transitions
- Mobile-first approach

## 📱 Responsive Design

- **Mobile-first** approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Flexible grids** that adapt to screen size
- **Touch-friendly** interface elements
- **Optimized images** for different screen densities

## 🔧 Development

The application is built with modern development practices:
- **TypeScript** for type safety
- **ESLint** for code quality
- **Vite** for fast development
- **Hot Module Replacement** for instant updates
- **Tree shaking** for optimized bundles

## 📦 Dependencies

### Core Dependencies
- `react` (^18.0.0) - React library
- `react-dom` (^18.0.0) - React DOM rendering
- `react-router-dom` (^6.0.0) - Client-side routing
- `typescript` (^5.0.0) - TypeScript support

### Development Dependencies
- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - React plugin for Vite
- `tailwindcss` - CSS framework
- `postcss` - CSS processing
- `autoprefixer` - CSS vendor prefixing

## 🚀 Deployment

The application can be deployed to any static hosting service:

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service

3. **Configure routing** for client-side routing (if needed)

## 📝 Notes

- All images are optimized and stored in the `public/images` directory
- The application is fully responsive and works on all devices
- TypeScript types are properly defined for all components
- The build process is clean with no errors or warnings
- All cart-related functionality has been removed as requested

## 🔄 Migration from HTML

The original HTML website has been successfully converted to a modern React application with:
- ✅ Proper component structure
- ✅ TypeScript integration
- ✅ Modern routing
- ✅ Responsive design
- ✅ Clean build process
- ✅ Cart functionality removed
- ✅ Modern development practices
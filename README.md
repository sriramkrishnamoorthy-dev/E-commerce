# E-commerce Frontend Application

A production-quality E-commerce frontend built with Next.js 14, featuring SSR/SSG/ISR, dynamic routing, performance optimization, and modern UI/UX.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18** with TypeScript
- **Tailwind CSS** + Ant Design
- **Redux Toolkit** for state management
- **Axios** with interceptors
- **Framer Motion** for animations

## Features

### Pages & Routing
- **Home Page (SSG)** - Featured products, categories, promotional banners
- **Category Page (SSG + ISR)** - Dynamic routes with filters, sorting, pagination
- **Product Details (SSR)** - SEO-optimized with Open Graph metadata
- **Cart Page** - Client-side with localStorage persistence
- **Checkout Page** - Form validation and order processing

### Performance Optimization
- Strategic use of SSR/SSG/ISR for optimal performance
- Next.js Image optimization
- Code splitting and lazy loading
- Skeleton loaders for better UX
- Revalidation strategies (ISR with 1-hour revalidation)

### State Management
- Redux Toolkit for global cart state
- localStorage persistence
- Custom hooks for cart calculations
- Clean separation of concerns

### UI/UX
- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Accessible color contrast and focus states
- Professional, minimal design
- Ant Design components with custom theming

### API Layer
- Centralized API service with Axios interceptors
- Mock REST API endpoints
- Error handling and loading states
- Type-safe API responses

## Project Structure

```
├── app/
│   ├── api/                    # API routes
│   │   ├── products/
│   │   └── categories/
│   ├── category/[slug]/        # Category pages (SSG + ISR)
│   ├── product/[slug]/         # Product detail pages (SSR)
│   ├── cart/                   # Cart page
│   ├── checkout/               # Checkout page
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page (SSG)
├── components/
│   ├── layout/                 # Header, Footer
│   ├── product/                # Product components
│   ├── cart/                   # Cart components
│   ├── common/                 # Shared components
│   └── providers/              # Redux provider
├── store/                      # Redux store & slices
├── services/                   # API services
├── hooks/                      # Custom hooks
├── types/                      # TypeScript types
└── utils/                      # Helper functions & mock data
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Key Features Explained

### SSR/SSG/ISR Strategy
- **Home Page**: Static generation with 1-hour revalidation
- **Category Pages**: ISR for dynamic content with caching
- **Product Pages**: Server-side rendering for real-time data and SEO
- **Cart/Checkout**: Client-side rendering for interactive features

### Cart Management
- Redux Toolkit for state management
- Automatic localStorage sync
- Persistent across sessions
- Real-time calculations (subtotal, tax, total)

### SEO Optimization
- Dynamic metadata generation
- Open Graph tags for social sharing
- Semantic HTML structure
- Optimized images with Next.js Image

### Performance Features
- Automatic code splitting
- Image optimization
- Font optimization (Inter from Google Fonts)
- Skeleton loaders for perceived performance
- Efficient re-rendering with React memoization

## API Endpoints

All API routes are mocked and available at `/api`:

- `GET /api/products` - List products with filters
- `GET /api/products/featured` - Featured products
- `GET /api/products/[slug]` - Single product
- `GET /api/categories` - List categories
- `GET /api/categories/[slug]/products` - Products by category

## Deployment

This application is optimized for deployment on Vercel:

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

## Best Practices Implemented

- TypeScript for type safety
- Component composition and reusability
- Custom hooks for business logic
- Centralized API handling
- Error boundaries and fallbacks
- Accessibility (ARIA labels, keyboard navigation)
- Responsive design patterns
- Performance monitoring ready

## License

MIT

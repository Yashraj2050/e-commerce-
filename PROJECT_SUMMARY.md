# GameGear - Production-Ready E-Commerce Platform

## 🎮 Overview

GameGear is a production-ready e-commerce platform for selling gaming accessories and spare parts. Built with modern Next.js 16, featuring a dark gaming theme with neon accents, real-time WebSocket functionality, and comprehensive backend API.

## ✨ Features

### Frontend Features
- **Dark Gaming Theme** with neon purple/green accents
- **Responsive Design** optimized for all devices
- **Client-Side Routing** for seamless navigation
- **Product Listings** with search and advanced filters
- **Product Details** with image gallery and real-time stock
- **Shopping Cart** with quantity editing and live updates
- **Checkout Process** with multi-step form
- **User Authentication** (Sign In/Sign Up)
- **User Profile** with order history and wishlist
- **Smooth Animations** using Framer Motion

### Backend Features
- **RESTful API** with Next.js API routes
- **JWT Authentication** with secure token handling
- **Prisma ORM** with SQLite database
- **Cart Management** with real-time sync
- **Order Processing** with status tracking
- **Wishlist Functionality**
- **Real-time Updates** via Socket.io

### Real-Time Features (Socket.io)
- Inventory updates across all users
- Order status notifications
- Cart synchronization across tabs/devices
- Product updates for page viewers

## 🏗️ Architecture

### Technology Stack

#### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Animations**: Framer Motion
- **State Management**: Zustand
- **HTTP Client**: Fetch API
- **Real-Time**: Socket.io Client

#### Backend
- **Framework**: Next.js API Routes
- **Database**: Prisma ORM with SQLite
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Real-Time**: Socket.io Server

## 📁 Project Structure

```
/home/z/my-project/
├── src/
│   ├── app/
│   │   ├── api/                    # Backend API routes
│   │   │   ├── auth/              # Authentication endpoints
│   │   │   ├── products/          # Product endpoints
│   │   │   ├── cart/              # Cart endpoints
│   │   │   ├── orders/            # Order endpoints
│   │   │   └── wishlist/          # Wishlist endpoints
│   │   ├── layout.tsx             # Root layout with providers
│   │   ├── page.tsx              # Main SPA page
│   │   └── globals.css            # Global styles & theme
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components
│   │   ├── navigation.tsx        # Site navigation
│   │   ├── footer.tsx            # Site footer
│   │   ├── product-card.tsx      # Product card component
│   │   ├── product-listing.tsx   # Product listing page
│   │   ├── product-details.tsx   # Product details page
│   │   ├── cart.tsx              # Shopping cart page
│   │   ├── checkout.tsx          # Checkout page
│   │   ├── auth.tsx              # Authentication page
│   │   ├── user-profile.tsx      # User profile page
│   │   └── order-success.tsx     # Order success page
│   ├── hooks/
│   │   ├── use-client-router.ts  # Client-side routing hook
│   │   ├── use-mobile.ts         # Mobile detection hook
│   │   └── use-toast.ts          # Toast notifications
│   ├── lib/
│   │   ├── db.ts                 # Prisma client
│   │   ├── utils.ts              # Utility functions
│   │   └── auth.ts              # JWT & password utilities
│   └── store/
│       ├── use-cart.ts           # Cart state management
│       ├── use-auth.ts           # Auth state management
│       └── use-wishlist.ts       # Wishlist state management
├── mini-services/
│   └── socket-service/           # Socket.io real-time service
│       ├── index.ts              # Socket.io server
│       └── package.json
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                  # Database seed script
├── db/                          # SQLite database files
└── public/                      # Static assets
```

## 🗄️ Database Schema

### Models
- **User**: User accounts with authentication
- **Category**: Product categories with hierarchy
- **Product**: Gaming products with pricing, stock, images
- **Cart**: User shopping carts
- **CartItem**: Items in cart
- **Order**: User orders with shipping info
- **OrderItem**: Items in orders
- **WishlistItem**: User wishlist items
- **Payment**: Payment records

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify JWT token

### Products
- `GET /api/products` - List products (with filters)
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/[itemId]` - Update cart item
- `DELETE /api/cart/[itemId]` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create order

### Wishlist
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist` - Add item to wishlist
- `DELETE /api/wishlist/[itemId]` - Remove item from wishlist
- `DELETE /api/wishlist` - Clear wishlist

## 📡 Socket.io Events

### Client → Server
- `joinRoom` - Join a room for updates
- `leaveRoom` - Leave a room
- `cartChange` - Sync cart changes
- `inventoryUpdate` - Update inventory (admin)
- `orderUpdate` - Update order status (admin)
- `productUpdate` - Update product data (admin)

### Server → Client
- `inventoryUpdate` - Broadcast stock updates
- `orderUpdate` - Order status notifications
- `cartUpdate` - Cart synchronization
- `productUpdate` - Product data updates

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- Package manager (Bun recommended)

### Installation

1. Install dependencies:
```bash
bun install
```

2. Set up environment variables:
```bash
# Create .env file
DATABASE_URL="file:./db/custom.db"
JWT_SECRET="your-super-secret-jwt-key"
```

3. Initialize database:
```bash
bun run db:push
bun run db:seed
```

4. Start development server:
```bash
bun run dev
```

5. Start Socket.io service (optional, for real-time features):
```bash
cd mini-services/socket-service
bun run dev
```

### Demo Credentials
- **Admin**: admin@gamegear.com / admin123
- **User**: demo@gamegear.com / demo123

## 📦 Available Scripts

- `bun run dev` - Start Next.js dev server (port 3000)
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run lint` - Run ESLint
- `bun run db:push` - Push schema to database
- `bun run db:seed` - Seed database with sample data
- `bun run db:reset` - Reset database

## 🎨 Design System

### Colors
- **Background**: Dark (oklch(0.12 0.01 280))
- **Primary**: Neon Purple (oklch(0.65 0.25 300))
- **Accent**: Neon Green (oklch(0.7 0.2 145))
- **Text**: Light (oklch(0.95 0.01 280))

### Components
- Uses shadcn/ui components
- Custom animations with Framer Motion
- Responsive layouts with Tailwind CSS

## 🔒 Security Features

- **JWT Authentication** with secure token handling
- **Password Hashing** with bcrypt (12 rounds)
- **Protected Routes** with token verification
- **Input Validation** on all endpoints
- **SQL Injection Protection** via Prisma ORM

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Touch-friendly interactive elements
- Safe area support for iOS

## 🚧 Deployment

### Environment Variables
```bash
# Production
DATABASE_URL="production_database_url"
JWT_SECRET="strong_secret_key"
NODE_ENV="production"
```

### Deployment Steps
1. Build the application: `bun run build`
2. Set environment variables
3. Start the production server: `bun run start`
4. Start Socket.io service separately
5. Configure reverse proxy (Caddy/Nginx)

### Production Considerations
- Use PostgreSQL/MySQL for production database
- Set strong JWT_SECRET
- Configure CORS properly
- Enable HTTPS
- Set up proper logging and monitoring
- Implement rate limiting
- Configure CDN for static assets

## 📝 Notes

- The application uses **client-side routing** within a single page (/)
- All UI components use the **dark gaming theme** by default
- **Socket.io service** is optional but recommended for real-time features
- **Database** is SQLite for development (change to PostgreSQL for production)
- **Images** are placeholders - replace with actual product images
- **Payment integration** is simulated (integrate Stripe/Razorpay for production)

## 🛠️ Development

### Code Style
- TypeScript with strict typing
- ESLint for code quality
- Follow Next.js App Router conventions
- Use shadcn/ui components when possible

### Best Practices
- Client components marked with 'use client'
- Server code marked with 'use server' or in API routes
- State management with Zustand
- API calls via standard fetch
- Real-time via Socket.io client

## 📄 License

This project is part of a demonstration and is for educational purposes.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- shadcn for the UI components
- Framer Motion for animations
- Socket.io for real-time features

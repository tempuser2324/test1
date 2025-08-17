# Swarna Bharat - Cultural Content Streaming Platform

## Overview

Swarna Bharat is a streaming platform focused on Indian cultural content, particularly epic tales like Ramayana and Mahabharata. The application is built as a full-stack web platform featuring a React frontend with a Netflix-style interface and an Express.js backend serving content through REST APIs. The platform showcases cultural classics, divine legends, and epic tales with rich visual content and video streaming capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query for server state management and caching, providing efficient data fetching and synchronization
- **Routing**: Wouter for lightweight client-side routing without the overhead of React Router
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Design**: Modular component architecture with reusable UI components (Navbar, ContentCard, ContentCarousel, HeroSection)

### Backend Architecture
- **Framework**: Express.js with TypeScript for robust server-side development
- **API Design**: RESTful API structure serving content data through well-defined endpoints
- **Data Layer**: In-memory storage implementation with interface-based design allowing easy migration to persistent storage
- **Development Setup**: Custom Vite integration for seamless development experience with HMR and SSR capabilities
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema Design**: 
  - Users table with authentication fields (id, username, password)
  - Content table with rich metadata (title, description, image, category, video URL, duration, language, rating, episodes)
- **Migration System**: Drizzle-kit for database schema migrations and version control

### Authentication Strategy
- Session-based authentication preparation with PostgreSQL session storage
- User management system with secure password handling
- Cookie-based session management for web clients

### Content Management
- Category-based content organization (Epic Tales, Divine Legends, Cultural Classics)
- Rich media support with image and video URL storage
- Metadata-driven content display with ratings, episodes, and language information
- RESTful endpoints for content retrieval by ID, category, and full catalog access

### Development Environment
- **Hot Reload**: Vite-powered development with instant updates
- **Type Safety**: Full TypeScript integration across frontend and backend
- **Code Quality**: ESLint and TypeScript compiler checks
- **Build Process**: Separate frontend and backend build pipelines with esbuild for server bundling

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database for scalable data storage
- **Drizzle ORM**: Type-safe database operations and schema management

### UI Framework
- **Radix UI**: Headless, accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind

### Development Tools
- **Vite**: Build tool and development server with plugin ecosystem
- **TypeScript**: Static type checking and enhanced developer experience
- **TanStack Query**: Server state management and data fetching library

### Media & Assets
- **External Image Sources**: Unsplash and Pixabay for high-quality content imagery
- **Google Fonts**: Custom typography with Playfair Display and Inter font families

### Hosting & Deployment
- **Replit Integration**: Specialized plugins for Replit development environment
- **Node.js Runtime**: Server execution environment with ES modules support
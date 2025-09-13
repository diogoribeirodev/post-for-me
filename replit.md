# Post for Me - Social Media Automation Platform

## Overview
A comprehensive social media automation platform for scheduling and automating posts across multiple platforms including Twitter/X, Bluesky, and others. The project is a monorepo containing a NestJS API backend, React Router v7 dashboard frontend, and Supabase database integration.

## Project Status
✅ **Base Setup Complete** (September 13, 2025)
- All dependencies installed across monorepo workspaces
- Both API backend (port 3000) and Dashboard frontend (port 5000) running successfully
- Security properly configured with server-side secrets isolated to API backend
- Deployment configuration set up for production

## Architecture

### Backend (API - Port 3000)
- **Framework**: NestJS with TypeScript
- **Database**: Supabase (local development setup)
- **Features**: 
  - Social media API integrations (Twitter, Bluesky)
  - Media upload handling
  - Webhook processing
  - User authentication
  - Post scheduling and automation

### Frontend (Dashboard - Port 5000) 
- **Framework**: React Router v7 with Vite
- **Styling**: Tailwind CSS
- **Features**:
  - User dashboard for managing social accounts
  - Post creation and scheduling interface
  - Media management
  - Analytics and reporting

### Project Structure
```
/
├── api/              # NestJS backend
├── dashboard/        # React Router frontend  
├── marketing/        # Marketing website
├── icons/           # Shared icon components
├── supabase/        # Database schemas and migrations
└── package.json     # Monorepo configuration
```

## Environment Configuration

### Security Model
- **API Backend**: Contains all sensitive secrets (Supabase service keys, Stripe secret keys, etc.)
- **Dashboard Frontend**: Only public keys and environment-specific URLs
- **Local Development**: Uses Supabase local instance on 127.0.0.1:54321

### Key Environment Variables
- `SUPABASE_URL`: Database connection URL
- `SUPABASE_ANON_KEY`: Public Supabase key (dashboard)
- `SUPABASE_SERVICE_KEY`: Private service key (API only)
- `API_URL`: Backend API endpoint
- Placeholder keys configured for third-party services (Stripe, PostHog, Loops, Unkey)

## Development Workflows
- **API**: `bun run start:dev` - NestJS development server with hot reload
- **Dashboard**: `bun run dev` - Vite development server with HMR
- **Build**: `bun run build` - Production build for both frontend and backend

## Recent Changes
- **September 13, 2025**: Initial setup completed
  - Fixed critical security issue by removing server-side secrets from dashboard process
  - Configured proper environment variable separation
  - Set up both development workflows successfully
  - Dependencies installed and verified across all workspaces

## Next Steps for Development
1. Set up actual Supabase project (currently using local placeholder)
2. Configure real API keys for social media platforms
3. Implement core authentication flow
4. Build social account connection features
5. Develop post creation and scheduling interface

## User Preferences
- Uses bun as package manager throughout the monorepo
- Prefers TypeScript for type safety
- Environment-first security approach with clear separation of concerns
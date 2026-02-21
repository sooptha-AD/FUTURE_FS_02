# Mini CRM - MERN Stack Project Plan

## Project Overview
- Production-ready Client Lead Management System
- Tech Stack: React (Vite) + Node.js + Express + MongoDB + JWT Auth + Tailwind CSS

## Backend Structure (server/)
- [ ] models/User.js - User model with name, email, password
- [ ] models/Lead.js - Lead model with name, email, phone, source, status, notes
- [ ] controllers/authController.js - Register, Login logic
- [ ] controllers/leadController.js - CRUD operations for leads
- [ ] middleware/authMiddleware.js - JWT verification
- [ ] routes/authRoutes.js - Auth API routes
- [ ] routes/leadRoutes.js - Lead API routes
- [ ] config/db.js - MongoDB connection
- [ ] server.js - Main server entry point
- [ ] package.json - Dependencies

## Frontend Structure (client/)
- [ ] src/context/AuthContext.jsx - Auth state management
- [ ] src/services/api.js - Axios configuration
- [ ] src/pages/Login.jsx - Login page
- [ ] src/pages/Dashboard.jsx - Main dashboard
- [ ] src/pages/LeadDetails.jsx - Lead details page
- [ ] src/components/Sidebar.jsx - Navigation sidebar
- [ ] src/components/LeadTable.jsx - Leads table component
- [ ] src/components/StatsCard.jsx - Dashboard stats cards
- [ ] src/App.jsx - Main app with routing
- [ ] src/main.jsx - Entry point
- [ ] index.html - HTML template
- [ ] tailwind.config.js - Tailwind configuration
- [ ] postcss.config.js - PostCSS config
- [ ] vite.config.js - Vite configuration
- [ ] package.json - Dependencies

## Root Files
- [ ] .env.example - Environment variables template
- [ ] README.md - Documentation
- [ ] seed.js - Sample data script

## Features to Implement
1. JWT Authentication (login/logout)
2. Lead CRUD operations
3. Dashboard with stats (total, new, contacted, converted)
4. Status management (new, contacted, converted)
5. Notes system for leads
6. Search and filter functionality
7. Responsive design
8. Toast notifications
9. Delete confirmation modal
10. Pagination

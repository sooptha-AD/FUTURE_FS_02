# Mini CRM - Client Lead Management System

A production-ready Client Lead Management System built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Lead Management**
  - Create new leads (name, email, phone, source, message)
  - View all leads in a dashboard table
  - Update lead status (new, contacted, converted)
  - Add notes to each lead
  - View lead details page
  - Delete leads

- **Admin Features**
  - Secure JWT-based login
  - Password hashing with bcrypt
  - Protected routes
  - Logout functionality

- **Dashboard**
  - Total leads count
  - New leads count
  - Contacted leads count
  - Converted leads count
  - Status filter dropdown
  - Search by name/email
  - Pagination

- **UI/UX**
  - Clean modern UI with Tailwind CSS
  - Status color badges (blue: new, yellow: contacted, green: converted)
  - Responsive design
  - Toast notifications
  - Confirmation modal before delete

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios, React Toastify
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Authentication**: JWT (JSON Web Tokens), bcrypt

## Project Structure

```
mini-crm/
├── server/                 # Backend
│   ├── config/            # Database configuration
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── server.js         # Server entry point
│   ├── seed.js           # Sample data script
│   └── package.json
│
├── client/                # Frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── context/      # React Context (Auth)
│   │   ├── pages/        # Page components
│   │   ├── services/     # API service
│   │   ├── App.jsx       # Main app
│   │   └── main.jsx      # Entry point
│   ├── index.html
│   └── package.json
│
└── README.md
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)

### Backend Setup

```
bash
cd server
npm install
```

Create a `.env` file in the `server` directory (or use the provided `.env.example`):

```
env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mini-crm
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
```

Start the backend server:

```
bash
npm run dev
```

### Frontend Setup

```
bash
cd client
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`

## Running with Sample Data

To populate the database with sample data:

```
bash
cd server
npm run seed
```

This will create:
- Admin user: `admin@crm.com` / `admin123`
- 8 sample leads

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Leads
- `GET /api/leads` - Get all leads (with pagination, search, filter)
- `GET /api/leads/stats` - Get lead statistics
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create new lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead
- `POST /api/leads/:id/notes` - Add note to lead

## Screenshots

![Dashboard](screenshots/dashboard.png)
![Login](screenshots/login.png)

## License

ISC

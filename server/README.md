# Multilingual Web Application Backend

A secure Node.js/Express backend with PostgreSQL database for the multilingual web application.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Security**: Helmet, CORS, rate limiting, input validation, password hashing
- **Database**: PostgreSQL with connection pooling
- **Validation**: Express-validator for input validation
- **Logging**: Morgan for HTTP request logging
- **TypeScript**: Full TypeScript support with type definitions

## Setup Instructions

### 1. Database Setup

First, make sure you have PostgreSQL installed and running on your system.

Create a new database:
```sql
CREATE DATABASE multilingual_app;
CREATE USER your_username WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE multilingual_app TO your_username;
```

### 2. Environment Configuration

Copy the `.env` file and update the database credentials:

```bash
# Database Configuration
DATABASE_URL=postgresql://your_username:your_password@localhost:5432/multilingual_app
DB_HOST=localhost
DB_PORT=5432
DB_NAME=multilingual_app
DB_USER=your_username
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

### 3. Install Dependencies

```bash
cd server
npm install
```

### 4. Run Database Migrations

```bash
npm run build
npm run migrate
```

This will:
- Create the database schema
- Set up tables and indexes
- Create demo users (admin@demo.com/admin123 and user@demo.com/user123)

### 5. Start the Server

For development:
```bash
npm run dev
```

For production:
```bash
npm run build
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `POST /api/auth/logout` - User logout

### User Management (Admin only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Contact
- `POST /api/contact` - Submit contact form

### Health Check
- `GET /health` - Server health status

## Demo Users

After running migrations, you'll have these demo accounts:

- **Admin**: admin@demo.com / admin123
- **User**: user@demo.com / user123

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Rate limiting (100 requests/15min, 5 auth attempts/15min)
- Input validation and sanitization
- CORS protection
- Helmet security headers
- SQL injection prevention with parameterized queries

## Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `email` (VARCHAR, Unique)
- `password_hash` (VARCHAR)
- `is_active` (BOOLEAN)
- `created_at`, `updated_at` (TIMESTAMP)

### User Profiles Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key)
- `first_name`, `last_name` (VARCHAR)
- `role` (ENUM: 'user', 'admin')
- `social_automation_access` (BOOLEAN)
- `mail_agent_access` (BOOLEAN)
- `created_at`, `updated_at` (TIMESTAMP)

## Development

The server uses nodemon for development with hot reloading:

```bash
npm run dev
```

TypeScript files are automatically compiled and the server restarts on changes.
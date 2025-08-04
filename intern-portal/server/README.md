# Intern Portal - Backend

This is the backend server for the Intern Portal application, built with Node.js, Express, and MongoDB.

## Features

- User authentication (register, login, JWT)
- Role-based access control (Admin/Intern)
- Task management (create, read, update, delete tasks)
- Task comments
- RESTful API endpoints

## Prerequisites

- Node.js (v12 or higher)
- MongoDB (local or remote)
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add the following:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/intern-portal
   JWT_SECRET=your_jwt_secret_here
   ```
4. Start the development server:
   ```bash
   npm run server
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get all tasks (admin) or assigned tasks (intern)
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create a new task (admin only)
- `PUT /api/tasks/:id/status` - Update task status
- `POST /api/tasks/:id/comment` - Add comment to task
- `DELETE /api/tasks/:id` - Delete a task (admin only)

## Development

- `npm run server` - Start development server with nodemon
- `npm start` - Start production server

## Deployment

1. Set `NODE_ENV=production` in your production environment
2. Build the frontend and place it in the `client/build` directory
3. Start the server with `npm start`

## License

MIT

# Todo Application

A full-stack Todo application with user authentication and Role-Based Access Control (RBAC).

## Features

- User authentication (register/login)
- Role-based access control (admin, user, reporter)
- Todo CRUD operations
- Todo status management (to-do, in-progress, done)
- Todo tags
- Modern and responsive UI
- Token-based authentication

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or a remote instance)

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_SECRET=your-super-secret-jwt-key
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## API Endpoints

### Users
- `POST /users` - Register a new user
- `POST /users/login` - Login user
- `GET /users` - Get all users (admin/reporter only)
- `DELETE /users/:id` - Delete user (admin only)
- `PATCH /users/:id` - Update user

### Todos
- `POST /todos` - Create new todo
- `GET /todos` - Get todos with filters
- `PATCH /todos/:id` - Update todo
- `DELETE /todos/:id` - Delete todo

## User Roles

### Admin
- Can perform all operations
- Can manage all users and todos

### User
- Can manage their own account
- Can manage their own todos

### Reporter
- Can view all users
- Can view all todos

## Frontend

The frontend is served statically from the `public` directory and includes:
- User authentication interface
- Todo management interface
- Responsive design
- Modern UI with animations

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Input validation
- Error handling

## Error Handling

The application includes comprehensive error handling for:
- Validation errors
- Authentication errors
- Authorization errors
- Database errors
- Network errors 
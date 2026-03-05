# Login Application

A simple and elegant login application built with React (frontend) and Node.js with Express (backend).

## Features

✅ Clean and modern UI with gradient design  
✅ Username and password authentication  
✅ Remember username functionality using localStorage  
✅ Proper error handling and validation  
✅ Appropriate HTTP status codes (200, 400, 401, 500)  
✅ Navigation to Welcome page on successful login  
✅ Responsive design for all screen sizes  
✅ Loading states and user feedback  
✅ Functional components with React Hooks  
✅ Reusable service layer for API calls  

## Project Structure

```
OMNITAAS/
├── backend/                    # Node.js Express backend
│   ├── routes/
│   │   └── auth.js            # Authentication routes
│   ├── server.js              # Express server configuration
│   └── package.json           # Backend dependencies
│
└── frontend/                   # React frontend
    ├── public/
    │   └── index.html         # HTML template
    ├── src/
    │   ├── components/
    │   │   ├── Login.js       # Login page component
    │   │   └── Welcome.js     # Welcome page component
    │   ├── services/
    │   │   └── authService.js # API service layer
    │   ├── styles/
    │   │   └── Login.css      # Application styles
    │   ├── App.js             # Main app component with routing
    │   └── index.js           # React entry point
    └── package.json           # Frontend dependencies
```

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation & Setup

### 1. Backend Setup

Navigate to the backend directory and install dependencies:

```powershell
cd backend
npm install
```

Start the backend server:

```powershell
npm start
```

The server will run on `http://localhost:5000`

For development with auto-reload:

```powershell
npm run dev
```

### 2. Frontend Setup

Open a new terminal, navigate to the frontend directory and install dependencies:

```powershell
cd frontend
npm install
```

Start the React development server:

```powershell
npm start
```

The application will open automatically at `http://localhost:3000`

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Enter the following credentials:
   - **Username:** admin
   - **Password:** admin
3. (Optional) Check "Remember my username" to save the username for future logins
4. Click "Login" button
5. On successful login, you'll be redirected to the Welcome page
6. Click "Logout" to return to the login page

## API Endpoints

### POST /api/login

Validates user credentials.

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "username": "admin"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid username or password"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Username and password are required"
}
```

### GET /api/health

Health check endpoint to verify server status.

**Success Response (200):**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **CORS** - Cross-Origin Resource Sharing
- **body-parser** - Request body parsing middleware

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **localStorage** - Browser storage for remember me functionality

## Key Features Explained

### 1. Remember Username
- Uses localStorage to persist username across sessions
- Automatically populates username field on subsequent visits
- Can be toggled on/off with checkbox

### 2. Error Handling
- Client-side validation for empty fields
- Server-side validation with appropriate status codes
- User-friendly error messages
- Network error handling

### 3. Security Considerations
- Password field masked
- CORS enabled for development
- Input validation on both client and server
- Proper HTTP status codes

### 4. Code Quality
- Clean component structure
- Separated business logic in service layer
- Proper commenting and documentation
- Reusable and maintainable code
- Follows React best practices with functional components and hooks

## Future Enhancements

- Add JWT token-based authentication
- Implement user registration
- Add password strength validation
- Include forgot password functionality
- Add unit and integration tests
- Implement rate limiting on backend
- Add environment variables for configuration
- Connect to a database for user management

## License

This project is open source and available for educational purposes.

## Author

Created as a demonstration of full-stack login application development.

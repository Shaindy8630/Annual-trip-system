# Trip Project

A simple system for managing a school trip and tracking student locations in real-time.

The system allows a teacher to log in, manage students, and see their locations on a map.

## Features

- Teacher login (by identity number)
- Add students and teachers to the system
- View all students / teachers
- View students by class
- Search users by identity number
- Interactive map with student locations
- Highlight students who are more than 3 km away
- Location simulator for testing

## Tech Stack

### Client
- React
- Vite
- React Router
- React Leaflet

### Server
- Node.js
- Express
- SQL Server

## How to Run

### Server

```bash
cd server
npm install
node index.js
```

Runs on: http://localhost:3000

### Client

```bash
cd client
npm install
npm run dev
```

Runs on: http://localhost:5173

### Location Simulator

```bash
cd server
node locationSimulator.js
```

Updates student locations every 60 seconds for testing purposes.

## Project Structure

```
client/
├── src/
│   ├── components/
│   ├── pages/
│   │   ├── AddUserPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── MapPage.jsx
│   │   └── UsersPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
│
server/
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   └── locationController.js
├── services/
│   ├── authService.js
│   ├── userService.js
│   └── locationService.js
├── repositories/
│   ├── authRepository.js
│   ├── userRepository.js
│   └── locationRepository.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── locationRoutes.js
├── middlewares/
│   ├── validateUser.js
│   └── errorHandler.js
├── db/
│   └── connection.js
├── locationSimulator.js
└── index.js
```

## API

### Auth

- **POST** `/auth/login` - Login with identity number

### Users

- **GET** `/users/students` - Get all students
- **GET** `/users/teachers` - Get all teachers
- **GET** `/users/students/class/:className` - Get students by class
- **GET** `/users/identity/:identityNumber` - Get user by identity number
- **POST** `/users/students` - Add new student
- **POST** `/users/teachers` - Add new teacher

### Locations

- **POST** `/api/locations` - Save or update user location
- **GET** `/api/locations/students` - Get all student locations
- **GET** `/api/locations/class-distance/:teacherId` - Get distance status for class

## Usage

1. Login with your identity number
2. Navigate to view students, teachers, or your class
3. Use the map to see live student locations (blue = close, red = too far)
4. Add new users as needed
5. Run the location simulator to automatically update locations during testing

## Screenshots

### Home Page
![Home Page](images/home.png)

### login Page
![Login Page](images/login.png)

### Map Page
![Map Page](images/map.png)

### Map1 Page
![Map1 Page](images/map1.png)

### addUser page
![addUser page](images/addUser.png)

### search page
![search page](images/search.png)

## Database Configuration

Before running the server, update the database connection in:

```
server/db/connection.js
```

Make sure to set your own SQL Server credentials:

```javascript
const config = {
  user: 'your_username',
  password: 'your_password',
  server: 'localhost',
  database: 'TripProjectDb'
};
```

## Assumptions

- Teachers login by identity number (no password required)
- Student locations are simulated for testing
- Each teacher is assigned to one class
- Distance threshold is 3 km from teacher's location
- Session storage keeps user logged in during the browser session


  
 

    
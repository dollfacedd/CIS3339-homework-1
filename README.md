# CIS 3339 Homework 1: Vue 3 and MongoDB Migration

DOCUMENTATION>>

This project migrates a traditional HTML and JavaScript Student Management System into a full-stack Vue 3 application using MongoDB for persistent data storage.

### Technologies Used
- Vue 3 Composition API
- Vue Router
- Pinia
- Vite
- Node.js
- Express.js
- MongoDB Community Edition
- Mongoose
- CSS

### Features
Student Management
- Add, search, display, and delete students.
- Validate required fields.
- Prevent duplicate student IDs.

Course Management
- Add, list, and delete courses.
- Validate required fields.
- Prevent duplicate course IDs.

Enrollment Management
- Select existing students and courses.
- Enroll students in courses.
- Prevent duplicate enrollments.
- Display course rosters.
- Automatically remove associated enrollments when a student or course is deleted.

### Required Software
- Node.js and npm
- MongoDB Community Edition
- A modern web browser
MongoDB Compass is optional and can be used to inspect database records.

### Environment Configuration
The required .env file is included in the backend directory.

MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000

The application uses a local MongoDB database and does not require external database services or credentials.

### Starting MongoDB
Ensure MongoDB Community Edition is running before starting the application.
On Windows, check the MongoDB service using PowerShell:

```
Get-Service MongoDB
```

If MongoDB is stopped, open PowerShell as administrator and run:

```
Start-Service MongoDB
```

The application automatically creates the required collections and indexes. No manual database creation, migration, or seeding is required.

### Installation and Production Build

From the repository root, install the frontend dependencies and build the application:

```
cd frontend
npm install
npm run build
```

Next, install the backend dependencies:

```
cd ../backend
npm install
```

Start the application:

```
npm start
```

Open the application in your browser:

http://localhost:3000

Express serves both the compiled Vue frontend and the backend API. A separate Vite development server is not required.

### Development Mode

To run the application in development mode, open two terminals.

Backend terminal:

```
cd backend
npm start
```

Frontend terminal:

```
cd frontend
npm run dev
```

Access the development application at:

http://localhost:5173

### Database Structure

The application uses three MongoDB collections:

- students
- courses
- enrollments

Student and course IDs are protected by unique indexes. Enrollment documents reference existing students and courses and use a compound unique index to prevent duplicate enrollments.

### Production Updates

After modifying the Vue frontend, rebuild the application:

```
cd frontend
npm run build
```

Restart the Express server whenever backend code is modified.



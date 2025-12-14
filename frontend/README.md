# Mini Instagram Clone

This project is a simplified clone of Instagram, built with a React frontend and a Node.js backend.

## Features

- User authentication (signup and login)
- Create and view posts
- Like and comment on posts (functionality to be implemented)
- Follow other users (functionality to be implemented)
- Real-time messaging with other users

## Technologies Used

### Backend

- **Node.js**
- **Express**
- **MongoDB** with **Mongoose**
- **JSON Web Tokens (JWT)** for authentication
- **Socket.IO** for real-time messaging
- **bcryptjs** for password hashing

### Frontend

- **React**
- **Redux** for state management
- **React Router** for navigation
- **Socket.IO Client** for real-time communication
- **Axios** for making HTTP requests

## Setup and Installation

To get the project up and running on your local machine, follow these steps.

### Backend Setup

1.  **Navigate to the backend directory:**

    ```bash
    cd mini-insta-clone/backend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the `backend` directory and add the following variables. Replace the placeholder values with your actual data.

    ```
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    ```

4.  **Start the backend server:**
    ```bash
    npm start
    ```
    The server will start on the port defined in your environment or the default port.

### Frontend Setup

1.  **Navigate to the frontend directory:**

    ```bash
    cd mini-insta-clone/frontend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Start the frontend development server:**
    ```bash
    npm start
    ```
    The application will open in your default browser at `http://localhost:3000`.

## Available Scripts

### Backend

- `npm start`: Starts the server using `node server.js`.
- `npm run backend`: Starts the server with `nodemon` for automatic restarts during development.

### Frontend

- `npm start`: Runs the app in development mode.
- `npm run build`: Builds the app for production.
- `npm test`: Runs the test suite.

---

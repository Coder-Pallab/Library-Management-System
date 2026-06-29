# MERN Stack Library Management System

A beginner-friendly, production-ready fullstack web application for managing library books, built with MongoDB, Express, React, Node.js, and styled with Tailwind CSS v4.

## Features

- **Authentication System:** Secure JWT-based registration and login. Role-based access control (Admin & Student).
- **Dashboard:** Personalized views. Admins see statistics (Total Books, Issued Books), Students see their own active borrowing history.
- **Book Catalog:** Browse books, read details, and view availability. Real-time search and filter UI.
- **Borrowing Engine:** Students can borrow available books (automatically sets a 7-day return date) and return them.
- **Admin Panel:** Complete CRUD operations for the book catalog, enriched with Cloudinary integration for uploading book cover images.

## Project Structure

- `/backend`: Node.js, Express API server, Mongoose models, authentication middleware.
- `/frontend`: React SPA built with Vite, utilizing React Router and Axios for API requests. Styled with the newest Tailwind CSS v4.

---

## Setup Instructions

### 1. Requirements
Ensure you have installed:
- [Node.js](https://nodejs.org/) (v16+)
- A [MongoDB Atlas](https://www.mongodb.com/atlas/database) Cluster (or local instance)
- A [Cloudinary](https://cloudinary.com/) Account (for image uploads)

### 2. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update `.env`:
   Open the `/backend/.env` file and insert your actual connection strings for MongoDB and Cloudinary API credentials.
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=any_secret_string
   
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 4. Admin Account Creation (Initial Run)
To test admin workflows:
1. Register a new user via the Frontend UI.
2. By default, they will hold the `Student` role.
3. Open your MongoDB Atlas interface or Mongo Compass, locate the user document in the `users` collection, and change their `role` field from `"Student"` to `"Admin"`. Save the document.
4. Log back in to explore the Admin capabilities!

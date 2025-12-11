# Books CRUD Application with MongoDB

A full-stack web application for managing a book collection with MongoDB database integration.

## Features

- ✅ Add new books with name, author, and details
- ✅ View all books in a beautiful grid layout
- ✅ Edit existing books
- ✅ Delete books
- ✅ Persistent storage with MongoDB

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm (comes with Node.js)

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up MongoDB:**
   
   **Option A: Local MongoDB**
   - Install MongoDB locally
   - Make sure MongoDB is running on `mongodb://localhost:27017`
   - The default connection string in `server.js` will work

   **Option B: MongoDB Atlas (Cloud)**
   - Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a cluster and get your connection string
   - Update the `MONGODB_URI` in `server.js` or set it as an environment variable:
     ```bash
     set MONGODB_URI=your_mongodb_atlas_connection_string
     ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:3000`
   - The application will be available at:
     - `http://localhost:3000` - Add/Edit/Delete books
     - `http://localhost:3000/books` - View books collection

## Project Structure

```
crud/
├── server.js          # Express server with MongoDB API
├── package.json       # Dependencies and scripts
├── index.html         # Main page (Add/Edit/Delete books)
├── books.html         # Books collection view
└── README.md          # This file
```

## API Endpoints

- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get a single book by ID
- `POST /api/books` - Create a new book
- `PUT /api/books/:id` - Update a book
- `DELETE /api/books/:id` - Delete a book

## Environment Variables

- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string (default: mongodb://localhost:27017/booksdb)

## Usage

1. **Add a Book:**
   - Fill in the book name, author, and optional details
   - Click "Save Book"

2. **Edit a Book:**
   - Click "Edit" on any book card
   - Modify the information
   - Click "Update Book"

3. **Delete a Book:**
   - Click "Delete" on any book card
   - Confirm the deletion

4. **View Collection:**
   - Click "View Books Collection" link or navigate to `/books`
   - See all books in a beautiful grid layout

## Troubleshooting

- **Connection Error:** Make sure MongoDB is running and the connection string is correct
- **Port Already in Use:** Change the PORT in `server.js` or set it as an environment variable
- **CORS Issues:** The server includes CORS middleware, but if you encounter issues, check your browser console

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript (Vanilla)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM


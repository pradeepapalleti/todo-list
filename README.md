# Simple To-Do App

A full-stack to-do list application built with Node.js, Express, MySQL, and HTML/CSS/JavaScript.

## Features
- ✅ Add new tasks
- ✏️ Edit existing tasks
- 🗑️ Delete tasks
- 📱 Responsive design with Bootstrap

## Project Structure
```
todo/
├── backend/
│   ├── package.json
│   └── server.js          # Express server
├── frontend/
│   └── todolist.html      # Frontend UI
├── db.sql                 # Database schema
└── package.json
```

## Prerequisites
- Node.js
- MySQL Server
- npm

## Setup Instructions

### 1. Database Setup
```bash
mysql -u root -p < db.sql
```

### 2. Backend Setup
```bash
cd backend
npm install
node server.js
```
Server runs on `http://localhost:3000`

### 3. Frontend
Open `frontend/todolist.html` in your browser at `http://localhost:3000/frontend/todolist.html`

## API Endpoints
- `GET /` - Get all tasks
- `POST /add-item` - Add new task (body: `{ text: "task name" }`)
- `PUT /edit-item` - Update task (body: `{ ID: id, item: "updated text" }`)
- `DELETE /del-item` - Delete task (body: `{ ID: id }`)

## Technologies
- **Backend:** Node.js, Express, MySQL
- **Frontend:** HTML, CSS, Bootstrap, JavaScript
- **Database:** MySQL

## How to Use
1. Enter a task and click "Add"
2. Click "Edit" to modify a task
3. Click "Delete" to remove a task

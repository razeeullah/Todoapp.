# Simple To-Do Application (Semester Project)

This is a beginner-friendly full-stack application designed for university project submissions. It demonstrates the fundamental concepts of web development, including frontend-backend separation, RESTful APIs, and database management.

## 1. Project Overview
The application allows users to manage their daily tasks. It supports creating tasks, reading the list of tasks, updating their completion status, and deleting them. 

**Key Technologies:**
- **Backend**: Python with Flask
- **Database**: SQLite
- **Frontend**: HTML5, CSS3, Vanilla JavaScript

## 2. Folder Structure
```text
todo_project/
├── app.py              # Main Flask server & API routes
├── database.py         # Database setup & connection logic
├── todo.db             # SQLite database file (generated)
└── static/             # Frontend assets (served by Flask)
    ├── index.html      # Main UI structure
    ├── style.css       # Aesthetics and layout
    └── script.js       # Frontend logic & API fetch calls
```

## 3. CRUD Mapping Table
This table explains how the frontend actions map to backend operations and SQL queries.

| Feature | HTTP Method | URL | SQL Operation | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Create** | `POST` | `/api/tasks` | `INSERT INTO tasks...` | Adds a new task to the list |
| **Read** | `GET` | `/api/tasks` | `SELECT * FROM tasks` | Fetches all tasks from the DB |
| **Update** | `PUT` | `/api/tasks/<id>` | `UPDATE tasks SET...` | Toggles the completion status |
| **Delete** | `DELETE` | `/api/tasks/<id>` | `DELETE FROM tasks...` | Removes a task permanently |

## 4. How to Run the Project

### Prerequisites
- Python 3.x installed on your machine.
- Flask library installed. You can install it using:
  ```bash
  pip install flask
  ```

### Steps to Run
1. Open your terminal/command prompt.
2. Navigate to the project directory:
   ```bash
   cd path/to/todo_project
   ```
3. Run the Flask application:
   ```bash
   python app.py
   ```
4. Open your web browser and go to:
   `http://127.0.0.1:5000`

## 5. Viva Explanation Tips
- **Flask**: Explain it as a "micro-framework" that handles URL routing and communicates with the database.
- **SQLite**: Explain it as a "serverless database" that stores data in a simple local file (`todo.db`).
- **Fetch API**: Explain that JavaScript uses `fetch` to talk to the backend without refreshing the entire page (Asynchronous communication).

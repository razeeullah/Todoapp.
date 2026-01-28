from flask import Flask, request, jsonify, render_template
from database import get_db_connection
import os

app = Flask(__name__, static_folder='static', template_folder='static')

# --- Helper Function ---
def db_query(query, args=(), one=False):
    """Executes a database query and returns the results."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(query, args)
    rv = cursor.fetchall()
    conn.commit()
    conn.close()
    return (rv[0] if rv else None) if one else rv

# --- Routes ---

@app.route('/')
def index():
    """Serves the main frontend page."""
    return render_template('index.html')

# 1. READ (GET All Tasks)
@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    tasks = db_query("SELECT * FROM tasks")
    # Convert sqlite3.Row objects to dictionaries
    return jsonify([dict(task) for task in tasks])

# 2. CREATE (POST New Task)
@app.route('/api/tasks', methods=['POST'])
def add_task():
    data = request.json
    title = data.get('title')
    
    if not title:
        return jsonify({"error": "Title is required"}), 400
    
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO tasks (title) VALUES (?)", (title,))
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    
    return jsonify({"id": new_id, "title": title, "completed": 0}), 201

# 3. UPDATE (PUT Update Task Status)
@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    data = request.json
    completed = data.get('completed')
    
    if completed is None:
        return jsonify({"error": "Completed status is required"}), 400
    
    db_query("UPDATE tasks SET completed = ? WHERE id = ?", (completed, task_id))
    return jsonify({"message": "Task updated successfully"})

# 4. DELETE (DELETE Task)
@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    db_query("DELETE FROM tasks WHERE id = ?", (task_id,))
    return jsonify({"message": "Task deleted successfully"})

if __name__ == '__main__':
    # Ensure database is initialized before running
    if not os.path.exists('todo.db'):
        from database import init_db
        init_db()
    
    print("Starting Flask server at http://127.0.0.1:5000")
    app.run(debug=True, port=5000)

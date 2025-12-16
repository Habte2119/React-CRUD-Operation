import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
let port = 8000;

app.use(cors());
app.use(express.json());

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password:"", // Empty if no password set
  database: "crud_app",
});

// Test database connection
connection.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Function to find available port
function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`Server listening on port: ${port}`);
  });
  
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is busy, trying port ${port + 1}`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

// Test endpoint to check all tables
app.get("/test", (req, res) => {
  const queries = {
    users: "SELECT COUNT(*) as count FROM users",
    posts: "SELECT COUNT(*) as count FROM posts", 
    comments: "SELECT COUNT(*) as count FROM comments"
  };
  
  const results = {};
  let completed = 0;
  
  Object.keys(queries).forEach(table => {
    connection.query(queries[table], (err, result) => {
      if (err) {
        results[table] = { error: err.message };
      } else {
        results[table] = { count: result[0].count };
      }
      completed++;
      if (completed === 3) {
        res.json(results);
      }
    });
  });
});

// READ - Get all users
app.get("/users", (req, res) => {
  const query = "SELECT * FROM users";
  connection.query(query, (err, result) => {
    if (err) return res.json({ Message: "Error fetching users", Error: err });
    return res.json(result);
  });
});

// READ - Get single user by ID
app.get("/users/:id", (req, res) => {
  const id = req.params.id;
  const query = "SELECT * FROM users WHERE id = ?";
  connection.query(query, [id], (err, result) => {
    if (err) return res.json({ Message: "Error fetching user", Error: err });
    if (result.length === 0) return res.json({ Message: "User not found" });
    return res.json(result[0]);
  });
});

// CREATE - Add new user
app.post("/users", (req, res) => {
  const { name, email, phone } = req.body;
  const query = "INSERT INTO users (name, email, phone) VALUES (?, ?, ?)";
  connection.query(query, [name, email, phone], (err, result) => {
    if (err) return res.json({ Message: "Error creating user", Error: err });
    return res.json({ Message: "User created successfully", ID: result.insertId });
  });
});

// UPDATE - Update user by ID
app.put("/users/:id", (req, res) => {
  const id = req.params.id;
  const { name, email, phone } = req.body;
  const query = "UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?";
  connection.query(query, [name, email, phone, id], (err, result) => {
    if (err) return res.json({ Message: "Error updating user", Error: err });
    if (result.affectedRows === 0) return res.json({ Message: "User not found" });
    return res.json({ Message: "User updated successfully" });
  });
});

// DELETE - Delete user by ID
app.delete("/users/:id", (req, res) => {
  const id = req.params.id;
  const query = "DELETE FROM users WHERE id = ?";
  connection.query(query, [id], (err, result) => {
    if (err) return res.json({ Message: "Error deleting user", Error: err });
    if (result.affectedRows === 0) return res.json({ Message: "User not found" });
    return res.json({ Message: "User deleted successfully" });
  });
});

// POSTS ENDPOINTS
// READ - Get all posts
app.get("/posts", (req, res) => {
  const query = "SELECT p.*, u.name as author_name FROM posts p JOIN users u ON p.user_id = u.id";
  connection.query(query, (err, result) => {
    if (err) return res.json({ Message: "Error fetching posts", Error: err });
    return res.json(result);
  });
});

// READ - Get single post by ID
app.get("/posts/:id", (req, res) => {
  const id = req.params.id;
  const query = "SELECT p.*, u.name as author_name FROM posts p JOIN users u ON p.user_id = u.id WHERE p.id = ?";
  connection.query(query, [id], (err, result) => {
    if (err) return res.json({ Message: "Error fetching post", Error: err });
    if (result.length === 0) return res.json({ Message: "Post not found" });
    return res.json(result[0]);
  });
});

// CREATE - Add new post
app.post("/posts", (req, res) => {
  const { title, content, user_id } = req.body;
  const query = "INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)";
  connection.query(query, [title, content, user_id], (err, result) => {
    if (err) return res.json({ Message: "Error creating post", Error: err });
    return res.json({ Message: "Post created successfully", ID: result.insertId });
  });
});

// UPDATE - Update post by ID
app.put("/posts/:id", (req, res) => {
  const id = req.params.id;
  const { title, content } = req.body;
  const query = "UPDATE posts SET title = ?, content = ? WHERE id = ?";
  connection.query(query, [title, content, id], (err, result) => {
    if (err) return res.json({ Message: "Error updating post", Error: err });
    if (result.affectedRows === 0) return res.json({ Message: "Post not found" });
    return res.json({ Message: "Post updated successfully" });
  });
});

// DELETE - Delete post by ID
app.delete("/posts/:id", (req, res) => {
  const id = req.params.id;
  const query = "DELETE FROM posts WHERE id = ?";
  connection.query(query, [id], (err, result) => {
    if (err) return res.json({ Message: "Error deleting post", Error: err });
    if (result.affectedRows === 0) return res.json({ Message: "Post not found" });
    return res.json({ Message: "Post deleted successfully" });
  });
});

// COMMENTS ENDPOINTS
// READ - Get all comments (simple version)
app.get("/comments", (req, res) => {
  const query = "SELECT * FROM comments";
  connection.query(query, (err, result) => {
    if (err) return res.json({ Message: "Error fetching comments", Error: err });
    return res.json(result);
  });
});

// READ - Get all comments with details
app.get("/comments/detailed", (req, res) => {
  const query = "SELECT c.*, u.name as author_name, p.title as post_title FROM comments c LEFT JOIN users u ON c.user_id = u.id LEFT JOIN posts p ON c.post_id = p.id";
  connection.query(query, (err, result) => {
    if (err) return res.json({ Message: "Error fetching comments", Error: err });
    return res.json(result);
  });
});

// READ - Get comments by post ID
app.get("/posts/:id/comments", (req, res) => {
  const postId = req.params.id;
  const query = "SELECT c.*, u.name as author_name FROM comments c JOIN users u ON c.user_id = u.id WHERE c.post_id = ?";
  connection.query(query, [postId], (err, result) => {
    if (err) return res.json({ Message: "Error fetching comments", Error: err });
    return res.json(result);
  });
});

// CREATE - Add new comment
app.post("/comments", (req, res) => {
  const { content, user_id, post_id } = req.body;
  const query = "INSERT INTO comments (content, user_id, post_id) VALUES (?, ?, ?)";
  connection.query(query, [content, user_id, post_id], (err, result) => {
    if (err) return res.json({ Message: "Error creating comment", Error: err });
    return res.json({ Message: "Comment created successfully", ID: result.insertId });
  });
});

// UPDATE - Update comment by ID
app.put("/comments/:id", (req, res) => {
  const id = req.params.id;
  const { content } = req.body;
  const query = "UPDATE comments SET content = ? WHERE id = ?";
  connection.query(query, [content, id], (err, result) => {
    if (err) return res.json({ Message: "Error updating comment", Error: err });
    if (result.affectedRows === 0) return res.json({ Message: "Comment not found" });
    return res.json({ Message: "Comment updated successfully" });
  });
});

// DELETE - Delete comment by ID
app.delete("/comments/:id", (req, res) => {
  const id = req.params.id;
  const query = "DELETE FROM comments WHERE id = ?";
  connection.query(query, [id], (err, result) => {
    if (err) return res.json({ Message: "Error deleting comment", Error: err });
    if (result.affectedRows === 0) return res.json({ Message: "Comment not found" });
    return res.json({ Message: "Comment deleted successfully" });
  });
});

// Start server with dynamic port
startServer(port);
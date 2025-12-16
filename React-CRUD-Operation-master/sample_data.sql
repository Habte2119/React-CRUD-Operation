-- Sample data for posts and comments
-- Run this SQL code in your MySQL client

USE crud_app;

-- Add created_at column to posts table if it doesn't exist
ALTER TABLE posts ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Add created_at column to comments table if it doesn't exist
ALTER TABLE comments ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Insert sample posts (make sure users exist first)
INSERT INTO posts (title, content, user_id) VALUES
('Getting Started with React', 'React is a powerful JavaScript library for building user interfaces. It allows you to create reusable components and manage state efficiently.', 1),
('Node.js Best Practices', 'Here are some essential best practices when working with Node.js: use async/await, handle errors properly, and keep your code modular.', 2),
('MySQL Database Design', 'Proper database design is crucial for application performance. Always normalize your data and use appropriate indexes.', 3),
('JavaScript ES6 Features', 'ES6 introduced many new features that make JavaScript more powerful: arrow functions, destructuring, and template literals.', 1),
('Building REST APIs', 'REST APIs are the backbone of modern web applications. Follow RESTful principles for clean and maintainable APIs.', 2);

-- Insert sample comments (make sure posts and users exist first)
INSERT INTO comments (content, user_id, post_id) VALUES
('Great article! Very helpful for beginners.', 2, 1),
('Thanks for sharing these tips.', 3, 2),
('Could you add more examples?', 1, 1),
('This helped me understand the concepts better.', 3, 3),
('Looking forward to more posts like this.', 1, 4),
('Excellent explanation of REST principles.', 2, 5),
('I learned a lot from this post.', 3, 1),
('Very well written and informative.', 1, 2),
('Please write more about database optimization.', 2, 3),
('ES6 features are really game-changing!', 3, 4);

-- Verify the data
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Posts' as table_name, COUNT(*) as count FROM posts  
UNION ALL
SELECT 'Comments' as table_name, COUNT(*) as count FROM comments;
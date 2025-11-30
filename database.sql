-- Notes App Database Setup
-- Run this in phpMyAdmin to create the database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS notes_app;
USE notes_app;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE
);

-- Insert sample users
INSERT INTO users (username) VALUES
('user1'),
('user2'),
('user3'),
('other');

-- Create notes table (with user_id foreign key)
CREATE TABLE IF NOT EXISTS notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert some sample notes for each user
INSERT INTO notes (user_id, title, content) VALUES
(1, 'Welcome to Notes App', 'This is your first note. You can edit, delete, and create new notes!'),
(1, 'Shopping List', '1. Milk\n2. Bread\n3. Eggs\n4. Vegetables'),
(2, 'User 2 Note', 'This note belongs to user 2.'),
(3, 'User 3 Note', 'This note belongs to user 3.'),
(4, 'Other User Note', 'This note belongs to another user.'); 
# Notes App

A modern, responsive notes application built with HTML, CSS, JavaScript, and PHP with MySQL database integration.

## Features

- ✨ **Modern UI/UX**: Beautiful gradient design with glassmorphism effects
- 📝 **CRUD Operations**: Create, Read, Update, and Delete notes
- 🔍 **Search Functionality**: Real-time search through notes
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ⚡ **Fast Performance**: Optimized with modern JavaScript and efficient database queries
- 🎨 **Smooth Animations**: Elegant transitions and hover effects
- 🔒 **Secure**: SQL injection protection with prepared statements
- 👥 **Multi-User Support**: Each note is associated with a user; users can only see their own notes

## Multi-User Notes Feature

- The app now supports multiple users. Each note is linked to a specific user (user 1, user 2, user 3, or other).
- The sidebar includes a **User Selector**. Choose a user to view, create, edit, or delete only that user's notes.
- All API requests are filtered by the selected user.
- The database includes a `users` table and a `user_id` foreign key in the `notes` table.

## Database Structure

- **users**
  - `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
  - `username` (VARCHAR, UNIQUE)
- **notes**
  - `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
  - `user_id` (INT, FOREIGN KEY to users.id)
  - `title` (VARCHAR)
  - `content` (TEXT)
  - `created_at`, `updated_at` (TIMESTAMP)

## Setup Instructions

### Prerequisites

1. **XAMPP** - Download and install from [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. **Web Browser** - Any modern browser (Chrome, Firefox, Safari, Edge)

### Installation Steps

1. **Start XAMPP**
   - Open XAMPP Control Panel
   - Start Apache and MySQL services
   - Make sure both services are running (green status)

2. **Setup Database**
   - Open your web browser and go to `http://localhost/phpmyadmin`
   - Click on "Import" in the top menu
   - Choose the `database.sql` file from this project
   - Click "Go" to import the database structure and sample data

3. **Deploy the Application**
   - Copy all project files to your XAMPP htdocs folder:
     - Windows: `C:\xampp\htdocs\NotesApp\`
     - macOS: `/Applications/XAMPP/htdocs/NotesApp/`
     - Linux: `/opt/lampp/htdocs/NotesApp/`

4. **Access the Application**
   - Open your web browser
   - Navigate to `http://localhost/NotesApp/`
   - The notes app should now be running!

### File Structure

```
NotesApp/
├── index.php           # Main application page (now PHP)
├── style.css           # Styles and responsive design
├── script.js           # JavaScript functionality
├── config.php          # Database configuration
├── database.sql        # Database setup script (with users and notes tables)
├── api/                # PHP API endpoints
│   ├── get_notes.php   # Retrieve all notes for a user
│   ├── get_note.php    # Retrieve single note for a user
│   ├── create_note.php # Create new note for a user
│   ├── update_note.php # Update existing note for a user
│   └── delete_note.php # Delete note for a user
└── README.md           # This file
```

## Using the User Selector

- Use the **User Selector** in the sidebar to switch between users (User 1, User 2, User 3, Other).
- All notes displayed and actions performed will be for the selected user only.
- This simulates a multi-user environment for demo/testing purposes.

## API Endpoints

All endpoints now require a `user_id` parameter (GET or POST):

- `GET /api/get_notes.php?user_id=1` - Retrieve all notes for user 1
- `GET /api/get_note.php?id=5&user_id=2` - Retrieve note 5 for user 2
- `POST /api/create_note.php` - Create a new note (include `user_id` in POST data)
- `POST /api/update_note.php` - Update a note (include `user_id` in POST data)
- `POST /api/delete_note.php` - Delete a note (include `user_id` in JSON body)

## Security

- Notes are only accessible to their owner (user).
- All database queries are filtered by `user_id`.
- SQL injection protection and input validation are enforced.

## Customization

- To add real authentication, connect the user selector to a login system and set `user_id` based on the logged-in user.
- You can add more users by inserting into the `users` table.

---

**Enjoy using your multi-user Notes App!** 📝✨ 
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notes App</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <div class="dashboard-layout">
        <!-- Sidebar -->
        <aside class="sidebar" id="sidebar">
            <div class="sidebar-header-row">
                <span class="sidebar-toggle" id="sidebarToggle"><i class="fas fa-bars"></i></span>
                <span class="sidebar-title"><i class="fas fa-sticky-note"></i><span class="sidebar-title-text"> Notes App</span></span>
            </div>
            <div class="sidebar-actions">
                <button id="addNoteBtn" class="btn btn-primary sidebar-newnote">
                    <i class="fas fa-plus"></i> <span class="sidebar-btn-text">New Note</span>
                </button>
            </div>
            <div class="sidebar-user-select">
                <label for="userSelect"><i class="fas fa-user"></i> <span class="sidebar-user-label">User</span></label>
                <select id="userSelect">
                    <option value="1">User 1</option>
                    <option value="2">User 2</option>
                    <option value="3">User 3</option>
                    <option value="4">Other</option>
                </select>
            </div>
            <!-- Future nav items can go here -->
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <div class="search-container">
                <input type="text" id="searchInput" placeholder="Search notes..." class="search-input">
                <i class="fas fa-search search-icon"></i>
            </div>
            <div class="notes-container" id="notesContainer">
                <!-- Notes will be loaded here -->
            </div>
        </main>
    </div>

    <!-- Add/Edit Note Modal -->
    <div id="noteModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Add New Note</h2>
                <span class="close">&times;</span>
            </div>
            <form id="noteForm">
                <input type="hidden" id="noteId">
                <div class="form-group">
                    <label for="noteTitle">Title:</label>
                    <input type="text" id="noteTitle" required placeholder="Enter note title...">
                </div>
                <div class="form-group">
                    <label for="noteContent">Content:</label>
                    <textarea id="noteContent" rows="10" placeholder="Enter note content..."></textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" id="cancelBtn">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Note</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div id="deleteModal" class="modal">
        <div class="modal-content delete-modal">
            <div class="modal-header">
                <h2>Delete Note</h2>
                <span class="close">&times;</span>
            </div>
            <p>Are you sure you want to delete this note? This action cannot be undone.</p>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" id="cancelDeleteBtn">Cancel</button>
                <button type="button" class="btn btn-danger" id="confirmDeleteBtn">Delete</button>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html> 
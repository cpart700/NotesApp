// Global variables
let notes = [];
let currentNoteId = null;

// DOM elements
const notesContainer = document.getElementById('notesContainer');
const addNoteBtn = document.getElementById('addNoteBtn');
const searchInput = document.getElementById('searchInput');
const noteModal = document.getElementById('noteModal');
const deleteModal = document.getElementById('deleteModal');
const noteForm = document.getElementById('noteForm');
const modalTitle = document.getElementById('modalTitle');
const noteIdInput = document.getElementById('noteId');
const noteTitleInput = document.getElementById('noteTitle');
const noteContentInput = document.getElementById('noteContent');
const cancelBtn = document.getElementById('cancelBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

// Sidebar toggle functionality
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');

// User selection
const userSelect = document.getElementById('userSelect');
let currentUserId = userSelect ? parseInt(userSelect.value) : 1;

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    loadNotes();
    setupEventListeners();
});

function setupEventListeners() {
    // Add note button
    addNoteBtn.addEventListener('click', openAddModal);
    
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModals);
    });
    
    // Cancel buttons
    cancelBtn.addEventListener('click', closeModals);
    cancelDeleteBtn.addEventListener('click', closeModals);
    
    // Form submission
    noteForm.addEventListener('submit', handleFormSubmit);
    
    // Confirm delete
    confirmDeleteBtn.addEventListener('click', confirmDelete);
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === noteModal) closeModals();
        if (e.target === deleteModal) closeModals();
    });
}

// Load notes from database
async function loadNotes() {
    try {
        showLoading();
        const response = await fetch(`api/get_notes.php?user_id=${currentUserId}`);
        const data = await response.json();
        
        if (data.success) {
            notes = data.notes;
            displayNotes(notes);
        } else {
            showError('Failed to load notes: ' + data.message);
        }
    } catch (error) {
        showError('Error loading notes: ' + error.message);
    }
}

// Display notes in the container
function displayNotes(notesToDisplay) {
    if (notesToDisplay.length === 0) {
        notesContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-sticky-note"></i>
                <h3>No notes found</h3>
                <p>Create your first note to get started!</p>
            </div>
        `;
        return;
    }
    
    notesContainer.innerHTML = notesToDisplay.map(note => `
        <div class="note" data-id="${note.id}">
            <div class="note-header">
                <h3 class="note-title">${escapeHtml(note.title)}</h3>
                <div class="note-actions">
                    <button class="action-btn edit-btn" onclick="editNote(${note.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteNote(${note.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="note-content">${escapeHtml(note.content)}</div>
            <div class="note-footer">
                <span>${formatDate(note.updated_at)}</span>
            </div>
        </div>
    `).join('');
}

// Search functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        displayNotes(notes);
        return;
    }
    
    const filteredNotes = notes.filter(note => 
        note.title.toLowerCase().includes(searchTerm) ||
        note.content.toLowerCase().includes(searchTerm)
    );
    
    displayNotes(filteredNotes);
}

// Open add note modal
function openAddModal() {
    currentNoteId = null;
    modalTitle.textContent = 'Add New Note';
    noteIdInput.value = '';
    noteTitleInput.value = '';
    noteContentInput.value = '';
    noteModal.style.display = 'block';
    noteTitleInput.focus();
}

// Open edit note modal
async function editNote(id) {
    try {
        const response = await fetch(`api/get_note.php?id=${id}&user_id=${currentUserId}`);
        const data = await response.json();
        
        if (data.success) {
            const note = data.note;
            currentNoteId = note.id;
            modalTitle.textContent = 'Edit Note';
            noteIdInput.value = note.id;
            noteTitleInput.value = note.title;
            noteContentInput.value = note.content;
            noteModal.style.display = 'block';
            noteTitleInput.focus();
        } else {
            showError('Failed to load note: ' + data.message);
        }
    } catch (error) {
        showError('Error loading note: ' + error.message);
    }
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const title = noteTitleInput.value.trim();
    const content = noteContentInput.value.trim();
    
    if (!title) {
        showError('Please enter a title for your note.');
        return;
    }
    
    try {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        formData.append('user_id', currentUserId);
        
        if (currentNoteId) {
            formData.append('id', currentNoteId);
        }
        
        const url = currentNoteId ? 'api/update_note.php' : 'api/create_note.php';
        const response = await fetch(url, {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            closeModals();
            loadNotes();
            showSuccess(currentNoteId ? 'Note updated successfully!' : 'Note created successfully!');
        } else {
            showError('Failed to save note: ' + data.message);
        }
    } catch (error) {
        showError('Error saving note: ' + error.message);
    }
}

// Delete note
function deleteNote(id) {
    currentNoteId = id;
    deleteModal.style.display = 'block';
}

// Confirm delete
async function confirmDelete() {
    try {
        const response = await fetch('api/delete_note.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id: currentNoteId, user_id: currentUserId })
        });
        
        const data = await response.json();
        
        if (data.success) {
            closeModals();
            loadNotes();
            showSuccess('Note deleted successfully!');
        } else {
            showError('Failed to delete note: ' + data.message);
        }
    } catch (error) {
        showError('Error deleting note: ' + error.message);
    }
}

// Close all modals
function closeModals() {
    noteModal.style.display = 'none';
    deleteModal.style.display = 'none';
    currentNoteId = null;
}

// Utility functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
        if (diffInHours < 1) {
            const diffInMinutes = Math.floor((now - date) / (1000 * 60));
            return diffInMinutes < 1 ? 'Just now' : `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
        }
        return `${Math.floor(diffInHours)} hour${Math.floor(diffInHours) > 1 ? 's' : ''} ago`;
    } else if (diffInHours < 48) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString();
    }
}

function showLoading() {
    notesContainer.innerHTML = `
        <div class="loading">
            <i class="fas fa-spinner"></i>
            <p>Loading notes...</p>
        </div>
    `;
}

function showSuccess(message) {
    // Create a simple success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #38a169;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
}

function showError(message) {
    // Create a simple error notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #e53e3e;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 5000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style); 

if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });
} 

if (userSelect) {
    userSelect.addEventListener('change', () => {
        currentUserId = parseInt(userSelect.value);
        loadNotes();
    });
} 
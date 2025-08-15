// Classroom Management Application
class ClassroomApp {
    constructor() {
        this.user = {
            id: this.generateId(),
            name: 'Teacher',
            email: 'teacher@classroom.local'
        };
        this.classes = [];
        this.assignments = [];
        
        this.init();
    }

    async init() {
        this.setupEventListeners();
        this.loadStoredData();
        
        // Show main app immediately
        this.showMainApp();
        this.updateUserInfo();
        this.loadActivityFeed();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => this.switchSection(e.currentTarget.dataset.section));
        });

        // Menu toggle (mobile)
        document.getElementById('menuBtn').addEventListener('click', () => this.toggleSidebar());

        // Create class buttons
        document.getElementById('createClassBtn').addEventListener('click', () => this.showCreateClassModal());
        document.getElementById('createClassBtn2').addEventListener('click', () => this.showCreateClassModal());

        // Create assignment button
        document.getElementById('createAssignmentBtn').addEventListener('click', () => this.showCreateAssignmentModal());

        // Modal controls
        this.setupModalListeners();

        // Forms
        document.getElementById('createClassForm').addEventListener('submit', (e) => this.createClass(e));
        document.getElementById('createAssignmentForm').addEventListener('submit', (e) => this.createAssignment(e));
    }

    setupModalListeners() {
        // Close modal buttons
        document.getElementById('closeCreateClassModal').addEventListener('click', () => this.hideCreateClassModal());
        document.getElementById('closeCreateAssignmentModal').addEventListener('click', () => this.hideCreateAssignmentModal());
        
        // Cancel buttons
        document.getElementById('cancelCreateClass').addEventListener('click', () => this.hideCreateClassModal());
        document.getElementById('cancelCreateAssignment').addEventListener('click', () => this.hideCreateAssignmentModal());

        // Click outside modal to close
        document.getElementById('createClassModal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) this.hideCreateClassModal();
        });
        document.getElementById('createAssignmentModal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) this.hideCreateAssignmentModal();
        });
    }





    updateUserInfo() {
        if (!this.user) return;

        document.getElementById('userName').textContent = this.user.name;
        document.getElementById('userPubkey').textContent = this.user.email;
    }

    showMainApp() {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('mainApp').style.display = 'block';
    }

    switchSection(section) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(`${section}Section`).classList.add('active');

        // Load section data
        this.loadSectionData(section);
    }

    toggleSidebar() {
        document.getElementById('sidebar').classList.toggle('open');
    }

    loadSectionData(section) {
        switch (section) {
            case 'home':
                this.loadActivityFeed();
                break;
            case 'classes':
                this.renderClasses();
                break;
            case 'assignments':
                this.renderAssignments();
                break;
            case 'calendar':
                this.renderCalendar();
                break;
        }
    }

    // Class Management
    showCreateClassModal() {
        document.getElementById('createClassModal').classList.add('active');
    }

    hideCreateClassModal() {
        document.getElementById('createClassModal').classList.remove('active');
        document.getElementById('createClassForm').reset();
    }

    async createClass(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const classData = {
            id: this.generateId(),
            name: document.getElementById('className').value,
            description: document.getElementById('classDescription').value,
            subject: document.getElementById('classSubject').value,
            created_at: Math.floor(Date.now() / 1000),
            teacher: this.user.id,
            students: [],
            assignments: []
        };

        try {
            // Store locally
            this.classes.push(classData);
            this.saveToStorage();
            
            this.hideCreateClassModal();
            this.renderClasses();
            this.showSuccess('Class created successfully!');
            
        } catch (error) {
            console.error('Failed to create class:', error);
            this.showError('Failed to create class');
        }
    }

    // Assignment Management
    showCreateAssignmentModal() {
        // Populate class dropdown
        const classSelect = document.getElementById('assignmentClass');
        classSelect.innerHTML = '<option value="">Select a class</option>';
        
        this.classes.forEach(cls => {
            const option = document.createElement('option');
            option.value = cls.id;
            option.textContent = cls.name;
            classSelect.appendChild(option);
        });

        document.getElementById('createAssignmentModal').classList.add('active');
    }

    hideCreateAssignmentModal() {
        document.getElementById('createAssignmentModal').classList.remove('active');
        document.getElementById('createAssignmentForm').reset();
    }

    async createAssignment(e) {
        e.preventDefault();

        const assignmentData = {
            id: this.generateId(),
            title: document.getElementById('assignmentTitle').value,
            description: document.getElementById('assignmentDescription').value,
            classId: document.getElementById('assignmentClass').value,
            dueDate: document.getElementById('assignmentDueDate').value,
            created_at: Math.floor(Date.now() / 1000),
            teacher: this.user.id,
            submissions: []
        };

        try {
            // Store locally
            this.assignments.push(assignmentData);
            this.saveToStorage();
            
            this.hideCreateAssignmentModal();
            this.renderAssignments();
            this.showSuccess('Assignment created successfully!');
            
        } catch (error) {
            console.error('Failed to create assignment:', error);
            this.showError('Failed to create assignment');
        }
    }



    // Rendering Methods
    renderClasses() {
        const container = document.getElementById('classesList');
        
        if (this.classes.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="material-icons" style="font-size: 4rem; color: #dadce0;">class</span>
                    <h3>No classes yet</h3>
                    <p>Create your first class to get started!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.classes.map(cls => `
            <div class="class-card" data-class-id="${cls.id}">
                <div class="class-header">
                    <h3 class="class-name">${cls.name}</h3>
                    <div class="class-subject">${this.formatSubject(cls.subject)}</div>
                </div>
                <div class="class-body">
                    <p class="class-description">${cls.description || 'No description'}</p>
                    <div class="class-stats">
                        <div class="class-stat">
                            <span class="material-icons">people</span>
                            <span>${cls.students.length} students</span>
                        </div>
                        <div class="class-stat">
                            <span class="material-icons">assignment</span>
                            <span>${cls.assignments.length} assignments</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderAssignments() {
        const container = document.getElementById('assignmentsList');
        
        if (this.assignments.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="material-icons" style="font-size: 4rem; color: #dadce0;">assignment</span>
                    <h3>No assignments yet</h3>
                    <p>Create your first assignment to get started!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.assignments.map(assignment => {
            const className = this.classes.find(c => c.id === assignment.classId)?.name || 'Unknown Class';
            const dueDate = assignment.dueDate ? new Date(assignment.dueDate).toLocaleDateString() : 'No due date';
            
            return `
                <div class="assignment-card" data-assignment-id="${assignment.id}">
                    <div class="assignment-header">
                        <div>
                            <h3 class="assignment-title">${assignment.title}</h3>
                            <div class="assignment-class">${className}</div>
                        </div>
                        <div class="assignment-due">Due: ${dueDate}</div>
                    </div>
                    <p class="assignment-description">${assignment.description || 'No description'}</p>
                </div>
            `;
        }).join('');
    }

    renderCalendar() {
        const calendar = document.getElementById('calendar');
        calendar.innerHTML = `
            <span class="material-icons" style="font-size: 4rem; color: #dadce0; margin-bottom: 1rem;">calendar_today</span>
            <h3>Calendar Coming Soon</h3>
            <p>Calendar view will show upcoming assignments and class schedules.</p>
        `;
    }

    loadActivityFeed() {
        const feed = document.getElementById('activityFeed');
        
        // Generate sample activity
        const activities = [
            {
                title: 'Welcome to Classroom Manager!',
                description: 'You can now create classes and assignments to organize your teaching.',
                time: 'Just now'
            },
            {
                title: 'Getting Started',
                description: 'Click "Create Class" to add your first class and start managing assignments.',
                time: '2 minutes ago'
            }
        ];

        feed.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-description">${activity.description}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `).join('');
    }

    // Data Management
    async loadUserClasses() {
        const saved = localStorage.getItem(`classes_${this.user.id}`);
        if (saved) {
            this.classes = JSON.parse(saved);
        }
    }

    async loadUserAssignments() {
        const saved = localStorage.getItem(`assignments_${this.user.id}`);
        if (saved) {
            this.assignments = JSON.parse(saved);
        }
    }

    saveToStorage() {
        if (!this.user) return;
        
        localStorage.setItem(`classes_${this.user.id}`, JSON.stringify(this.classes));
        localStorage.setItem(`assignments_${this.user.id}`, JSON.stringify(this.assignments));
    }

    loadStoredData() {
        this.loadUserClasses();
        this.loadUserAssignments();
    }

    // Utility Methods
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    formatSubject(subject) {
        const subjects = {
            math: 'Mathematics',
            science: 'Science',
            english: 'English',
            history: 'History',
            art: 'Art',
            other: 'Other'
        };
        return subjects[subject] || subject;
    }



    showError(message) {
        console.error('Error:', message);
        
        // Create a temporary error message
        const errorEl = document.createElement('div');
        errorEl.className = 'error-message';
        errorEl.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #ea4335;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            z-index: 1001;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        errorEl.textContent = message;
        document.body.appendChild(errorEl);
        
        setTimeout(() => {
            document.body.removeChild(errorEl);
        }, 5000);
    }

    showSuccess(message) {
        // Create a temporary success message
        const successEl = document.createElement('div');
        successEl.className = 'success-message';
        successEl.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #34a853;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            z-index: 1001;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        successEl.textContent = message;
        document.body.appendChild(successEl);
        
        setTimeout(() => {
            document.body.removeChild(successEl);
        }, 3000);
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ClassroomApp();
});

// Global error handler
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});

// API URL
const API_URL = 'http://localhost:3000';

// DOM Elements
const authSection = document.getElementById('authSection');
const todoSection = document.getElementById('todoSection');
const authForm = document.getElementById('authForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const addTodoForm = document.getElementById('addTodoForm');
const todoList = document.getElementById('todoList');
const statusFilter = document.getElementById('statusFilter');
const userInfo = document.getElementById('userInfo');
const logoutBtn = document.getElementById('logoutBtn');

// State
let isLoginMode = true;
let currentUser = null;
let token = localStorage.getItem('token');

// Event Listeners
loginBtn.addEventListener('click', () => switchAuthMode('login'));
registerBtn.addEventListener('click', () => switchAuthMode('register'));
authForm.addEventListener('submit', handleAuth);
addTodoForm.addEventListener('submit', handleAddTodo);
statusFilter.addEventListener('change', loadTodos);
logoutBtn.addEventListener('click', handleLogout);

// Check if user is already logged in
if (token) {
    fetchUserInfo();
}

function switchAuthMode(mode) {
    isLoginMode = mode === 'login';
    const registerFields = document.querySelectorAll('.register-field');
    
    loginBtn.classList.toggle('active', isLoginMode);
    registerBtn.classList.toggle('active', !isLoginMode);
    authForm.querySelector('button').textContent = isLoginMode ? 'Login' : 'Register';
    
    registerFields.forEach(field => {
        field.style.display = isLoginMode ? 'none' : 'block';
    });
}

async function handleAuth(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const data = { username, password };
    
    if (!isLoginMode) {
        data.firstName = document.getElementById('firstName').value;
        data.lastName = document.getElementById('lastName').value;
    }
    
    try {
        const response = await fetch(`${API_URL}/users${isLoginMode ? '/login' : ''}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.message);
        }
        
        token = result.token;
        currentUser = result.user;
        localStorage.setItem('token', token);
        
        showTodoSection();
        loadTodos();
    } catch (error) {
        alert(error.message);
    }
}

async function fetchUserInfo() {
    try {
        const response = await fetch(`${API_URL}/users/me`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Session expired');
        }
        
        currentUser = await response.json();
        showTodoSection();
        loadTodos();
    } catch (error) {
        handleLogout();
    }
}

function showTodoSection() {
    authSection.style.display = 'none';
    todoSection.style.display = 'block';
    userInfo.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
}

async function handleAddTodo(e) {
    e.preventDefault();
    
    const title = document.getElementById('todoTitle').value;
    const tags = document.getElementById('todoTags').value
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag);
    
    try {
        const response = await fetch(`${API_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title, tags })
        });
        
        if (!response.ok) {
            throw new Error('Failed to create todo');
        }
        
        document.getElementById('todoTitle').value = '';
        document.getElementById('todoTags').value = '';
        loadTodos();
    } catch (error) {
        alert(error.message);
    }
}

async function loadTodos() {
    try {
        const status = statusFilter.value;
        const response = await fetch(`${API_URL}/todos${status ? `?status=${status}` : ''}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to load todos');
        }
        
        const todos = await response.json();
        renderTodos(todos);
    } catch (error) {
        alert(error.message);
    }
}

function renderTodos(todos) {
    todoList.innerHTML = todos.map(todo => `
        <div class="list-group-item todo-item ${todo.status === 'done' ? 'done' : ''}">
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h5 class="mb-1 todo-title">${todo.title}</h5>
                    <div class="todo-tags">
                        ${todo.tags.map(tag => `
                            <span class="todo-tag">${tag}</span>
                        `).join('')}
                    </div>
                </div>
                <div class="todo-actions">
                    <span class="status-badge status-${todo.status}">${todo.status}</span>
                    <div class="btn-group ms-2">
                        <button class="btn btn-sm btn-outline-primary" onclick="updateTodoStatus('${todo._id}', '${getNextStatus(todo.status)}')">
                            <i class="fas fa-arrow-right"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteTodo('${todo._id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function getNextStatus(currentStatus) {
    const statusFlow = {
        'to-do': 'in-progress',
        'in-progress': 'done',
        'done': 'to-do'
    };
    return statusFlow[currentStatus];
}

async function updateTodoStatus(todoId, newStatus) {
    try {
        const response = await fetch(`${API_URL}/todos/${todoId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: newStatus })
        });
        
        if (!response.ok) {
            throw new Error('Failed to update todo');
        }
        
        loadTodos();
    } catch (error) {
        alert(error.message);
    }
}

async function deleteTodo(todoId) {
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/todos/${todoId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete todo');
        }
        
        loadTodos();
    } catch (error) {
        alert(error.message);
    }
}

function handleLogout() {
    localStorage.removeItem('token');
    token = null;
    currentUser = null;
    authSection.style.display = 'block';
    todoSection.style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('firstName').value = '';
    document.getElementById('lastName').value = '';
} 
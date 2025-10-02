const API_URL = 'http://localhost:3000';
const userForm = document.getElementById('user-form');
const todoForm = document.getElementById('todo-form');
const usersContainer = document.getElementById('users-container');
const todosContainer = document.getElementById('todos-container');
const statusFilter = document.getElementById('status-filter');
const applyFiltersBtn = document.getElementById('apply-filters');
document.addEventListener('DOMContentLoaded', () => {
    fetchUsers();
    fetchTodos();
});

userForm.addEventListener('submit', handleUserFormSubmit);
todoForm.addEventListener('submit', handleTodoFormSubmit);
applyFiltersBtn.addEventListener('click', applyFilters);


async function fetchUsers() {
    try {
        const response = await fetch(`${API_URL}/users`);
        const users = await response.json();
        displayUsers(users);
        console.log('Users:', users);
    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

function displayUsers(users) {
    usersContainer.innerHTML = '';
    
    if (users.length === 0) {
        usersContainer.innerHTML = '<li class="no-items">No users found</li>';
        return;
    }
    
    users.forEach(user => {
        const userItem = document.createElement('li');
        userItem.className = 'user-item';
        userItem.innerHTML = `
            <h4>${user.firstName} ${user.lastName}</h4>
            <div class="user-actions">
                <button class="delete-btn" data-id="${user.id}">Delete</button>
            </div>
        `;
        
        usersContainer.appendChild(userItem);
        
    
        const deleteBtn = userItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => deleteUser(user.id));
    });
}

async function handleUserFormSubmit(event) {
    event.preventDefault();
    
    const userData = {
        username: userForm.username.value,
        password: userForm.password.value,
        firstName: userForm.firstName.value,
        lastName: userForm.lastName.value,
        dateOfBirth: userForm.dateOfBirth.value || null
    };
    
    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.errors ? errorData.errors.join(', ') : 'Failed to create user');
        }
        
        userForm.reset();
        fetchUsers();
    } catch (error) {
        console.error('Error creating user:', error);
        alert(error.message);
    }
}

async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete user');
        }
        
        fetchUsers();
    } catch (error) {
        console.error('Error deleting user:', error);
        alert(error.message);
    }
}


async function fetchTodos(filters = {}) {
    try {
        let url = `${API_URL}/todos`;
        
        
        const queryParams = [];
        if (filters.status) queryParams.push(`status=${filters.status}`);
        if (filters.limit) queryParams.push(`limit=${filters.limit}`);
        if (filters.skip) queryParams.push(`skip=${filters.skip}`);
        
        if (queryParams.length > 0) {
            url += `?${queryParams.join('&')}`;
        }
        
        const response = await fetch(url);
        const todos = await response.json();
        displayTodos(todos);
        console.log('Todos:', todos);
    } catch (error) {
        console.error('Error fetching todos:', error);
    }
}

function displayTodos(todos) {
    todosContainer.innerHTML = '';
    
    if (todos.length === 0) {
        todosContainer.innerHTML = '<li class="no-items">No todos found</li>';
        return;
    }
    
    todos.forEach(todo => {
        const todoItem = document.createElement('li');
        todoItem.className = 'todo-item';
        todoItem.innerHTML = `
            <h4>${todo.title}</h4>
            <p>Created: ${new Date(todo.createdAt).toLocaleString()}</p>
            <span class="status ${todo.status}">${todo.status}</span>
            ${todo.tags && todo.tags.length > 0 ? 
                `<div class="tags">
                    ${todo.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>` : ''}
            <div class="todo-actions">
                <button class="status-btn" data-id="${todo.id}">Change Status</button>
                <button class="delete-btn" data-id="${todo.id}">Delete</button>
            </div>
        `;
        
        todosContainer.appendChild(todoItem);
        
        
        const statusBtn = todoItem.querySelector('.status-btn');
        statusBtn.addEventListener('click', () => changeStatus(todo));
        
        const deleteBtn = todoItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
    });
}

async function handleTodoFormSubmit(event) {
    event.preventDefault();
    
    const todoData = {
        title: todoForm.title.value,
        tags: todoForm.tags.value ? todoForm.tags.value.split(',').map(tag => tag.trim()) : []
    };
    
    try {
        const response = await fetch(`${API_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(todoData)
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.errors ? errorData.errors.join(', ') : 'Failed to create todo');
        }
        
        todoForm.reset();
        fetchTodos();
    } catch (error) {
        console.error('Error creating todo:', error);
        alert(error.message);
    }
}

async function changeStatus(todo) {
    const statuses = ['to-do', 'in-progress', 'done'];
    const currentIndex = statuses.indexOf(todo.status);
    const newStatus = statuses[(currentIndex + 1) % statuses.length];
    
    try {
        const response = await fetch(`${API_URL}/todos/${todo.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: newStatus })
        });
        
        if (!response.ok) {
            throw new Error('Failed to update todo status');
        }
        
        fetchTodos();
    } catch (error) {
        console.error('Error updating todo status:', error);
        alert(error.message);
    }
}

async function deleteTodo(todoId) {
    if (!confirm('Are you sure you want to delete this todo?')) return;
    
    try {
        const response = await fetch(`${API_URL}/todos/${todoId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete todo');
        }
        
        fetchTodos();
    } catch (error) {
        console.error('Error deleting todo:', error);
        alert(error.message);
    }
}

function applyFilters() {
    const filters = {
        status: statusFilter.value
    };
    
    fetchTodos(filters);
}

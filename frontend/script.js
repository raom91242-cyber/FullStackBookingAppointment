const form = document.querySelector('.container');
const userList = document.getElementById('user-list');
const statusMessage = document.getElementById('status');
const submitButton = document.getElementById('submit');
let editingUserId = null;

async function loadUsers() {
    try {
        const response = await fetch('/user/get');
        if (!response.ok) throw new Error('Unable to load appointments');

        const users = await response.json();
        userList.innerHTML = '';

        users.forEach((user) => {
            const item = document.createElement('li');
            item.className = 'user-item';

            const details = document.createElement('span');
            details.textContent = `${user.UserName} - ${user.Email}`;
            item.appendChild(details);

            const actions = document.createElement('span');
            actions.className = 'user-actions';

            const deleteButton = document.createElement('button');
            deleteButton.type = 'button';
            deleteButton.className = 'delete-button';
            deleteButton.textContent = 'Delete';
            deleteButton.dataset.action = 'delete';
            deleteButton.dataset.id = user.id;

            const editButton = document.createElement('button');
            editButton.type = 'button';
            editButton.className = 'edit-button';
            editButton.textContent = 'Edit';
            editButton.dataset.action = 'edit';
            editButton.dataset.id = user.id;

            actions.append(deleteButton, editButton);
            item.appendChild(actions);
            userList.appendChild(item);
        });
    } catch (error) {
        statusMessage.textContent = error.message;
    }
}

async function onSubmitHandle(event) {
    event.preventDefault();

    const user = {
        UserName: document.getElementById('username').value,
        Phone_Number: document.getElementById('phno').value,
        Email: document.getElementById('email').value
    };

    const isEditing = editingUserId !== null;

    try {
        const response = await fetch(isEditing ? `/user/edit/${editingUserId}` : '/user/add', {
            method: isEditing ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Unable to add appointment');

        statusMessage.textContent = result.message;
        form.reset();
        editingUserId = null;
        submitButton.textContent = 'Submit';
        await loadUsers();
    } catch (error) {
        statusMessage.textContent = error.message;
    }
}

async function deleteUser(id) {
    if (!window.confirm('Delete this user?')) return;

    try {
        const response = await fetch(`/user/delete/${id}`, { method: 'DELETE' });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Unable to delete user');

        statusMessage.textContent = result.message;
        await loadUsers();
    } catch (error) {
        statusMessage.textContent = error.message;
    }
}

async function editUser(id) {
    try {
        const response = await fetch(`/user/get/${id}`);
        const user = await response.json();
        if (!response.ok) throw new Error(user.message || 'Unable to load user');

        document.getElementById('username').value = user.UserName;
        document.getElementById('phno').value = user.Phone_Number;
        document.getElementById('email').value = user.Email;
        editingUserId = id;
        submitButton.textContent = 'Update';
        document.getElementById('username').focus();
    } catch (error) {
        statusMessage.textContent = error.message;
    }
}

userList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    if (button.dataset.action === 'delete') {
        deleteUser(button.dataset.id);
    } else if (button.dataset.action === 'edit') {
        editUser(button.dataset.id);
    }
});

form.addEventListener('submit', onSubmitHandle);
loadUsers();
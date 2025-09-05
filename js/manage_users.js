document.addEventListener('DOMContentLoaded', function() {
    const userForm = document.getElementById('userForm');
    const usersList = document.getElementById('usersList');

    // Load users from localStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];

    function displayUsers() {
        usersList.innerHTML = '';
        users.forEach((user, index) => {
            const li = document.createElement('li');
            li.textContent = `اسم المستخدم: ${user.username}`;
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'حذف';
            deleteBtn.onclick = () => deleteUser(index);
            li.appendChild(deleteBtn);
            usersList.appendChild(li);
        });
    }

    function deleteUser(index) {
        users.splice(index, 1);
        localStorage.setItem('users', JSON.stringify(users));
        displayUsers();
    }

    userForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        if (!username || !password) {
            alert('يرجى ملء جميع الحقول');
            return;
        }

        // Check if username already exists
        if (users.some(user => user.username === username)) {
            alert('اسم المستخدم موجود بالفعل');
            return;
        }

        users.push({ username, password });
        localStorage.setItem('users', JSON.stringify(users));
        alert('تم إضافة المستخدم بنجاح');
        userForm.reset();
        displayUsers();
    });

    displayUsers();
});
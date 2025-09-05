document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginContainer = document.getElementById('loginContainer');
    const evaluationContainer = document.getElementById('evaluationContainer');
    const teacherSelect = document.getElementById('teacherSelect');
    const evaluationForm = document.getElementById('evaluationForm');

    // Load teachers from localStorage
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];

    // Check if user is already logged in
    if (localStorage.getItem('loggedIn') === 'true') {
        showEvaluationForm();
    }

    function showEvaluationForm() {
        loginContainer.style.display = 'none';
        evaluationContainer.style.display = 'block';
        populateTeacherSelect();
    }

    function populateTeacherSelect() {
        teacherSelect.innerHTML = '<option value="">اختر معلم</option>';
        teachers.forEach((teacher, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = teacher.name;
            teacherSelect.appendChild(option);
        });
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Load users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // Check authentication
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('currentUser', username);
            showEvaluationForm();
        } else {
            alert('اسم المستخدم أو كلمة المرور غير صحيحة');
        }
    });

    evaluationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const teacherIndex = teacherSelect.value;
        const rating = document.querySelector('input[name="rating"]:checked')?.value;
        const comment = document.getElementById('comment').value;

        if (!teacherIndex || !rating) {
            alert('يرجى اختيار المعلم والتقييم');
            return;
        }

        const evaluation = {
            teacherIndex: parseInt(teacherIndex),
            rating: parseInt(rating),
            comment: comment,
            date: new Date().toISOString()
        };

        let evaluations = JSON.parse(localStorage.getItem('evaluations')) || [];
        evaluations.push(evaluation);
        localStorage.setItem('evaluations', JSON.stringify(evaluations));

        alert('تم إرسال التقييم بنجاح');
        evaluationForm.reset();
    });
});
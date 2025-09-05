document.addEventListener('DOMContentLoaded', function() {
    const teacherForm = document.getElementById('teacherForm');
    const teachersList = document.getElementById('teachersList');

    // Load teachers from localStorage
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    let evaluations = JSON.parse(localStorage.getItem('evaluations')) || [];

    function displayTeachers() {
        teachersList.innerHTML = '';
        teachers.forEach((teacher, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="teacher-info">
                    <div class="field">
                        <i class="fas fa-user"></i>
                        <span>${teacher.name}</span>
                    </div>
                    <div class="field">
                        <i class="fas fa-id-card"></i>
                        <span>${teacher.id}</span>
                    </div>
                    <div class="field">
                        <i class="fas fa-graduation-cap"></i>
                        <span>${teacher.specialty}</span>
                    </div>
                </div>
                <div class="actions">
                    <button class="edit-btn" data-index="${index}"><i class="fas fa-edit"></i></button>
                    <button class="delete-btn" data-index="${index}"><i class="fas fa-trash"></i></button>
                </div>
            `;
            teachersList.appendChild(li);
        });

        // Add event listeners for edit and delete buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = this.getAttribute('data-index');
                editTeacher(index);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = this.getAttribute('data-index');
                deleteTeacher(index);
            });
        });
    }

    displayTeachers();
    displayResults();

    teacherForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const id = document.getElementById('id').value;
        const specialty = document.getElementById('specialty').value;

        const newTeacher = { name, id, specialty };
        teachers.push(newTeacher);
        localStorage.setItem('teachers', JSON.stringify(teachers));

        displayTeachers();
        teacherForm.reset();
    });

    function editTeacher(index) {
        const teacher = teachers[index];
        document.getElementById('name').value = teacher.name;
        document.getElementById('id').value = teacher.id;
        document.getElementById('specialty').value = teacher.specialty;

        // Change button to update
        const submitBtn = teacherForm.querySelector('button[type="submit"]');
        submitBtn.textContent = 'تحديث المعلم';
        submitBtn.onclick = function(e) {
            e.preventDefault();
            teacher.name = document.getElementById('name').value;
            teacher.id = document.getElementById('id').value;
            teacher.specialty = document.getElementById('specialty').value;
            localStorage.setItem('teachers', JSON.stringify(teachers));
            displayTeachers();
            teacherForm.reset();
            submitBtn.textContent = 'إضافة المعلم';
            submitBtn.onclick = null;
        };
    }

    function deleteTeacher(index) {
        if (confirm('هل أنت متأكد من حذف هذا المعلم؟')) {
            teachers.splice(index, 1);
            localStorage.setItem('teachers', JSON.stringify(teachers));
            displayTeachers();
        }
    }

    function displayResults() {
        const resultsContainer = document.getElementById('resultsContainer');
        resultsContainer.innerHTML = '';

        teachers.forEach((teacher, index) => {
            const teacherEvaluations = evaluations.filter(e => e.teacherIndex === index);
            if (teacherEvaluations.length > 0) {
                const avg = (teacherEvaluations.reduce((sum, e) => sum + e.rating, 0) / teacherEvaluations.length).toFixed(1);
                const resultDiv = document.createElement('div');
                resultDiv.className = 'result-item';
                resultDiv.innerHTML = `
                    <h3>${teacher.name}</h3>
                    <p>متوسط التقييم: ${avg}/5</p>
                    <p>عدد التقييمات: ${teacherEvaluations.length}</p>
                    <ul>
                        ${teacherEvaluations.map((e, evalIndex) => `
                            <li>
                                تقييم: ${e.rating}/5 - التاريخ: ${new Date(e.date).toLocaleDateString('ar')}
                                <button class="delete-result-btn" data-teacher-index="${index}" data-eval-index="${evalIndex}"><i class="fas fa-trash"></i></button>
                            </li>
                        `).join('')}
                    </ul>
                `;
                resultsContainer.appendChild(resultDiv);
            }
        });

        if (resultsContainer.innerHTML === '') {
            resultsContainer.innerHTML = '<p>لا توجد نتائج مسجلة بعد.</p>';
        }

        // Add event listeners for delete result buttons
        document.querySelectorAll('.delete-result-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const teacherIndex = this.getAttribute('data-teacher-index');
                const evalIndex = this.getAttribute('data-eval-index');
                deleteResult(teacherIndex, evalIndex);
            });
        });
    }

    function deleteResult(teacherIndex, evalIndex) {
        if (confirm('هل أنت متأكد من حذف هذا التقييم؟')) {
            // Find the evaluation to delete
            const teacherEvaluations = evaluations.filter(e => e.teacherIndex == teacherIndex);
            const evalToDelete = teacherEvaluations[evalIndex];
            const globalIndex = evaluations.findIndex(e => e === evalToDelete);
            if (globalIndex !== -1) {
                evaluations.splice(globalIndex, 1);
                localStorage.setItem('evaluations', JSON.stringify(evaluations));
                displayResults();
            }
        }
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const searchName = document.getElementById('searchName');
    const searchId = document.getElementById('searchId');
    const searchSpecialty = document.getElementById('searchSpecialty');
    const searchBtn = document.getElementById('searchBtn');
    const resultsList = document.getElementById('resultsList');

    // Load teachers from localStorage
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];

    function searchTeachers() {
        const nameQuery = searchName.value.trim().toLowerCase();
        const idQuery = searchId.value.trim().toLowerCase();
        const specialtyQuery = searchSpecialty.value.trim().toLowerCase();

        const filteredTeachers = teachers.filter(teacher => {
            const nameMatch = !nameQuery || teacher.name.toLowerCase().includes(nameQuery);
            const idMatch = !idQuery || teacher.id.toLowerCase().includes(idQuery);
            const specialtyMatch = !specialtyQuery || teacher.specialty.toLowerCase().includes(specialtyQuery);

            return nameMatch && idMatch && specialtyMatch;
        });
        displayResults(filteredTeachers);
    }

    function displayResults(results) {
        resultsList.innerHTML = '';
        if (results.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'لا توجد نتائج';
            resultsList.appendChild(li);
        } else {
            results.forEach(teacher => {
                const li = document.createElement('li');
                li.textContent = `${teacher.name} - رقم الوظيفي: ${teacher.id} - تخصص: ${teacher.specialty}`;
                resultsList.appendChild(li);
            });
        }
    }

    searchBtn.addEventListener('click', function() {
        searchTeachers();
    });

    [searchName, searchId, searchSpecialty].forEach(input => {
        input.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    });

    // Display all teachers initially
    displayResults(teachers);
});
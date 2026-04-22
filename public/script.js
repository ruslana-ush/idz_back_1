// Завантаження медсестер
fetch('/api/nurses')
    .then(response => response.json())
    .then(data => {
        console.log("NURSES:", data);

        const select = document.getElementById('surname');

        data.forEach(item => {
            const option = document.createElement('option');
            option.value = item.name;
            option.textContent = item.name;
            select.appendChild(option);
        });
    })
    .catch(error => console.error('Error nurses:', error));


// Завантаження відділень
fetch('/api/departments')
    .then(response => response.json())
    .then(data => {
        console.log("DEPARTMENTS:", data);

        const select = document.getElementById('department');

        data.forEach(item => {
            const option = document.createElement('option');
            option.value = item.department;
            option.textContent = item.department;
            select.appendChild(option);
        });
    })
    .catch(error => console.error('Error departments:', error));


// Завантаження змін
fetch('/api/shifts')
    .then(response => response.json())
    .then(data => {
        console.log("SHIFTS:", data);

        const select = document.getElementById('shift');

        data.forEach(item => {
            const option = document.createElement('option');
            option.value = item.shift;
            option.textContent = item.shift;
            select.appendChild(option);
        });
    })
    .catch(error => console.error('Error shifts:', error));
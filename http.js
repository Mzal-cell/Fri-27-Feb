// Get get data
// Post create new data
// PUT update data
// DELETE delete data

// fetch(URL, METHODS)

// connect the output element
const output = document.getElementById('output');

async function getStudent() {
    output.textContent = 'Loading...';
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        output.textContent = `Student email: + {student.name}`;
    } catch (error) {
        output.textContent = `Error: + error.message}`;
    }
    
}

async function createStudent() {
    output.textContent = 'Creating student...';
    try {
        const newStudent = {
            name: 'John Doe',
            email: 'john.doe@example.com',
            phone: '123-456-7890'
        };
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newStudent)
        });
        if (!response.ok) {
            throw new Error(`Student not created! status: ${response.status}`);
        }
        const Student = await response.json();
        output.textContent = `Create student with ID: ${Student.id}`;
    } catch (error) {
        output.textContent = `Error: ${error.message}`;
    }
}


async function updateStudent() {
    output.textContent = 'Updating student...';
    try {
        const updatedStudent = {
            name: 'Jane Doe',
            email: 'jane.doe@example.com',
            phone: '098-765-4321'
        };
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedStudent)
        });
        if (!response.ok) {
            throw new Error(`Student not updated! status: ${response.status}`);
        }
        const Student = await response.json();
        output.textContent = `Updated student with ID: ${Student.id}`;
    } catch (error) {
        output.textContent = `Error: ${error.message}`;
    }
}

async function deleteStudent() {
    output.textContent = 'Deleting student...';
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1', {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error(`Failed to delete student! status: ${response.status}`);
        }
        output.textContent = 'Student deleted successfully.';
    } catch (error) {
        output.textContent = `Error: ${error.message}`;
    }
}
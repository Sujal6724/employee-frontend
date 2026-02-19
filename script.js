// Mock data - initial employees
let employees = [
    {
        id: 1,
        firstName: 'Sujal',
        lastName: 'Kava',
        email: 'sujalkava7@gmail.com',
        department: 'IT',
        position: 'Java Developer',
        salary: 52000,
        hireDate: '2026-02-22',
        isActive: true
    },
    {
        id: 2,
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@company.com',
        department: 'HR',
        position: 'HR Manager',
        salary: 65000,
        hireDate: '2025-11-15',
        isActive: true
    },
    {
        id: 3,
        firstName: 'Emma',
        lastName: 'Wilson',
        email: 'emma.w@company.com',
        department: 'Marketing',
        position: 'Marketing Lead',
        salary: 58000,
        hireDate: '2025-08-10',
        isActive: false
    }
];

// Load employees on index page
document.addEventListener('DOMContentLoaded', function() {
    // Check which page we're on
    if (document.getElementById('employeeTableBody')) {
        loadEmployees();
        updateStats();

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('keyup', filterEmployees);
        }
    }

    // Load employee data for edit page
    if (window.location.pathname.includes('edit-employee.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');
        if (id) {
            loadEmployeeForEdit(parseInt(id, 10));
        }
    }

    // Load employee name for delete page
    if (window.location.pathname.includes('delete-employee.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');
        if (id) {
            const employee = employees.find(e => e.id === parseInt(id, 10));
            if (employee) {
                const employeeName = document.getElementById('employeeName');
                const deleteMessage = document.getElementById('deleteMessage');
                if (employeeName) {
                    employeeName.textContent = `${employee.firstName} ${employee.lastName}`;
                }
                if (deleteMessage) {
                    deleteMessage.innerHTML = `Are you sure you want to delete <strong>${employee.firstName} ${employee.lastName}</strong>? This action cannot be undone.`;
                }

                // Store ID for deletion
                window.employeeToDelete = parseInt(id, 10);
            }
        }
    }
});

// Load employees into table
function loadEmployees() {
    const tbody = document.getElementById('employeeTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    employees.forEach((emp, index) => {
        const row = document.createElement('tr');
        row.className = 'fade-up';
        row.style.animationDelay = `${index * 0.1}s`;

        const hireDate = new Date(emp.hireDate);
        const formattedDate = hireDate.toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric'
        });

        row.innerHTML = `
            <td>
                <div class="d-flex align-items-center">
                    <i class="fas fa-user-circle avatar-icon"></i>
                    <div>
                        <div style="font-weight: 500;">${emp.firstName} ${emp.lastName}</div>
                        <small style="color: #8f9eb5;">ID: #${emp.id}</small>
                    </div>
                </div>
            </td>
            <td>${emp.email}</td>
            <td>${emp.department}</td>
            <td>${emp.position}</td>
            <td><span style="font-weight: 500;">$${emp.salary.toLocaleString()}.00</span></td>
            <td>${formattedDate}</td>
            <td>
                <span class="${emp.isActive ? 'badge-active' : 'badge-inactive'}">
                    <i class="fas fa-circle me-1" style="font-size: 0.45rem; color: ${emp.isActive ? '#5fb9b0' : '#8f9eb5'};"></i>
                    ${emp.isActive ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td>
                <a href="edit-employee.html?id=${emp.id}" class="action-btn" title="Edit">
                    <i class="fas fa-edit"></i>
                </a>
                <a href="delete-employee.html?id=${emp.id}" class="action-btn" title="Delete">
                    <i class="fas fa-trash-alt"></i>
                </a>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Update statistics
function updateStats() {
    const totalEl = document.getElementById('totalEmployees');
    const activeEl = document.getElementById('activeEmployees');
    const inactiveEl = document.getElementById('inactiveEmployees');

    if (totalEl) {
        totalEl.textContent = employees.length;
    }
    if (activeEl) {
        activeEl.textContent = employees.filter(e => e.isActive).length;
    }
    if (inactiveEl) {
        inactiveEl.textContent = employees.filter(e => !e.isActive).length;
    }
}

// Filter employees by search
function filterEmployees() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    const searchTerm = searchInput.value.toLowerCase();
    const rows = document.querySelectorAll('tbody tr');

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// Add employee form submission
const addForm = document.getElementById('addEmployeeForm');
if (addForm) {
    addForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const newEmployee = {
            id: employees.length + 1,
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            department: document.getElementById('department').value,
            position: document.getElementById('position').value,
            salary: parseFloat(document.getElementById('salary').value),
            hireDate: document.getElementById('hireDate').value,
            isActive: document.getElementById('isActive').checked
        };

        employees.push(newEmployee);
        alert('Employee added successfully!');
        window.location.href = 'index.html';
    });
}

// Load employee data for edit form
function loadEmployeeForEdit(id) {
    const employee = employees.find(e => e.id === id);
    if (employee) {
        document.getElementById('employeeId').value = employee.id;
        document.getElementById('firstName').value = employee.firstName;
        document.getElementById('lastName').value = employee.lastName;
        document.getElementById('email').value = employee.email;
        document.getElementById('department').value = employee.department;
        document.getElementById('position').value = employee.position;
        document.getElementById('salary').value = employee.salary;
        document.getElementById('hireDate').value = employee.hireDate;
        document.getElementById('isActive').checked = employee.isActive;
    }
}

// Edit employee form submission
const editForm = document.getElementById('editEmployeeForm');
if (editForm) {
    editForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const id = parseInt(document.getElementById('employeeId').value, 10);
        const index = employees.findIndex(e => e.id === id);

        if (index !== -1) {
            employees[index] = {
                id: id,
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                department: document.getElementById('department').value,
                position: document.getElementById('position').value,
                salary: parseFloat(document.getElementById('salary').value),
                hireDate: document.getElementById('hireDate').value,
                isActive: document.getElementById('isActive').checked
            };

            alert('Employee updated successfully!');
            window.location.href = 'index.html';
        }
    });
}

// Confirm delete
function confirmDelete() {
    if (window.employeeToDelete) {
        employees = employees.filter(e => e.id !== window.employeeToDelete);
        alert('Employee deleted successfully!');
        window.location.href = 'index.html';
    }
}

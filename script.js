
const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");

let employees = JSON.parse(localStorage.getItem("employees")) || [];

function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function renderEmployees() {
    const search = document.getElementById("search").value.toLowerCase();
    const department = document.getElementById("departmentFilter").value;

    const filtered = employees.filter(emp =>
        (emp.name.toLowerCase().includes(search) ||
         emp.email.toLowerCase().includes(search)) &&
        (!department || emp.department === department)
    );

    employeeTable.innerHTML = "";

    filtered.forEach(emp => {
        const row = document.createElement("tr");

        [emp.name, emp.email, emp.department,
         emp.designation, `₹${emp.salary}`].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.className = "edit-btn";
        edit.onclick = () => editEmployee(emp.id);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete-btn";
        remove.onclick = () => deleteEmployee(emp.id);

        actions.append(edit, remove);
        row.appendChild(actions);
        employeeTable.appendChild(row);
    });

    document.getElementById("totalEmployees").textContent = employees.length;

    const departments = [...new Set(employees.map(emp => emp.department))];

    document.getElementById("totalDepartments").textContent = departments.length;

    const filter = document.getElementById("departmentFilter");
    const current = filter.value;

    filter.innerHTML = '<option value="">All Departments</option>';

    departments.forEach(dept => {
        const option = document.createElement("option");
        option.value = dept;
        option.textContent = dept;
        filter.appendChild(option);
    });

    filter.value = departments.includes(current) ? current : "";
}

employeeForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("employeeId").value;

    const employee = {
        id: id || Date.now().toString(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim(),
        designation: document.getElementById("designation").value.trim(),
        salary: Number(document.getElementById("salary").value)
    };

    if (!employee.name || !employee.email ||
        !employee.department || !employee.designation ||
        !Number.isFinite(employee.salary) || employee.salary < 0) {
        alert("Please enter valid employee details.");
        return;
    }

    const duplicate = employees.some(emp =>
        emp.email.toLowerCase() === employee.email.toLowerCase() &&
        emp.id !== id
    );

    if (duplicate) {
        alert("This email already exists!");
        return;
    }

    if (id) {
        employees = employees.map(emp =>
            emp.id === id ? employee : emp
        );
        alert("Employee updated successfully!");
    } else {
        employees.push(employee);
        alert("Employee added successfully!");
    }

    saveEmployees();
    employeeForm.reset();
    document.getElementById("employeeId").value = "";
    document.getElementById("formTitle").textContent = "Add New Employee";
    document.getElementById("submitBtn").textContent = "Add Employee";

    renderEmployees();
});

function editEmployee(id) {
    const emp = employees.find(emp => emp.id === id);

    if (!emp) return;

    document.getElementById("employeeId").value = emp.id;
    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("department").value = emp.department;
    document.getElementById("designation").value = emp.designation;
    document.getElementById("salary").value = emp.salary;

    document.getElementById("formTitle").textContent = "Edit Employee";
    document.getElementById("submitBtn").textContent = "Update Employee";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    employees = employees.filter(emp => emp.id !== id);

    saveEmployees();
    renderEmployees();

    alert("Employee deleted successfully!");
}

document.getElementById("search").addEventListener("input", renderEmployees);
document.getElementById("departmentFilter").addEventListener("change", renderEmployees);

renderEmployees();

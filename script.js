let students = JSON.parse(localStorage.getItem("students")) || [];

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const searchInput = document.getElementById("searchInput");

// Save students in browser
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display students
function displayStudents(search = "") {

    studentList.innerHTML = "";

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.roll.toLowerCase().includes(search.toLowerCase()) ||
        student.mobile.includes(search)
    );

    filteredStudents.forEach((student) => {

        const initials = student.name
            .trim()
            .split(/\s+/)
            .map(word => word[0])
            .join("")
            .toUpperCase();

        const row = document.createElement("tr");

        const studentCell = document.createElement("td");
        const avatar = document.createElement("span");
        avatar.className = "student-avatar";
        avatar.textContent = initials;

        studentCell.appendChild(avatar);
        studentCell.appendChild(document.createTextNode(student.name));

        const rollCell = document.createElement("td");
        rollCell.textContent = student.roll;

        const mobileCell = document.createElement("td");
        mobileCell.textContent = student.mobile;

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.innerHTML = '<i class="bi bi-trash"></i> Delete';

        deleteButton.addEventListener("click", () => {
            students = students.filter(s => s.id !== student.id);
            saveStudents();
            displayStudents(searchInput.value);
        });

        actionCell.appendChild(deleteButton);

        row.append(studentCell, rollCell, mobileCell, actionCell);
        studentList.appendChild(row);
    });

    totalStudents.textContent = students.length;

    if (filteredStudents.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 4;
        cell.className = "text-center text-muted";
        cell.textContent = "No students found";
        row.appendChild(cell);
        studentList.appendChild(row);
    }
}

// Add student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const mobile = document.getElementById("mobile").value.trim();

    if (students.some(s => s.roll.toLowerCase() === roll.toLowerCase())) {
        alert("This roll number already exists!");
        return;
    }

    students.push({
        id: Date.now(),
        name: name,
        roll: roll,
        mobile: mobile
    });

    saveStudents();
    studentForm.reset();
    displayStudents(searchInput.value);
});

// Search students
searchInput.addEventListener("input", function() {
    displayStudents(this.value);
});

// Load saved students when page opens
displayStudents();

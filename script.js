function addStudent() {
    let nameInput = document.getElementById("studentName");
    let name = nameInput.value;

    if (name === "") {
        alert("Please enter student name");
        return;
    }

    let table = document.getElementById("attendanceList");

    let row = table.insertRow();

    let nameCell = row.insertCell(0);
    let statusCell = row.insertCell(1);
    let actionCell = row.insertCell(2);

    nameCell.innerHTML = name;
    statusCell.innerHTML = "<span class='absent'></span>";

    actionCell.innerHTML = `
        <button onclick="markPresent(this)">Present</button>
        <button onclick="markAbsent(this)">Absent</button>
        <button onclick="removeStudent(this)">Remove</button>
    `;
     sortTable();
    nameInput.value = "";
}

function markPresent(button) {
    let statusCell = button.parentElement.previousElementSibling;
    statusCell.innerHTML = "<span class='present'>Present</span>";
}

function markAbsent(button) {
    let statusCell = button.parentElement.previousElementSibling;
    statusCell.innerHTML = "<span class='absent'>Absent</span>";
}
function removeStudent(button) {
    let row = button.parentElement.parentElement;
    row.remove();
}
function sortTable() {
    let table = document.getElementById("attendanceList");
    let rows = Array.from(table.rows);

    rows.sort((a, b) => {
        let nameA = a.cells[0].innerText.toLowerCase();
        let nameB = b.cells[0].innerText.toLowerCase();
        return nameA.localeCompare(nameB);
    });

    rows.forEach(row => table.appendChild(row));
}
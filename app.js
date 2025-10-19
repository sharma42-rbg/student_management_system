// Constant Variables
const studentName = document.querySelector("#student-name");
const studentIdInput = document.querySelector("#student-id");
const studentEmailId = document.querySelector("#student-email");
const studentContactNo = document.querySelector("#contact-no");
const submitBtn = document.querySelector(".submit-btn");
const studentDataList = document.querySelector(".student-data-list");
const noStudentsAvailableElement = document.querySelector('.no-student-data');
const studentTable = document.querySelector('.student-table');

// Global Variables
let studentIdCounter = localStorage.getItem('studentIdCounter') ? +localStorage.getItem('studentIdCounter') : 0;
const students = JSON.parse(localStorage.getItem("students")) || [];

// function to add or remove vertical scrollbar to students data list
function addOrRemoveVerticalScrollbar() {
    if (studentTable.scrollHeight > studentTable.clientHeight) {
        studentTable.style.overflowY = "scroll";
    } else {
        studentTable.style.overflowY = "hidden";
    }
}

// function to create a popup element
function createPopupElement(message) {
    const popupElement = document.createElement('div');
    const popupMessage = document.createElement('p');
    popupMessage.textContent = message;
    popupElement.classList.add("popup");
    popupElement.appendChild(popupMessage);
    return popupElement;
}

// function to popup a message
function popupMessage(message, textColor) {
    const popupElement = createPopupElement(message);
    document.body.appendChild(popupElement);
    popupElement.style.backgroundColor = textColor === '#00af00' ? '#48bb78' : '#f56565';
    setTimeout(() => {
        popupElement.remove();
    }, 3000);
}

// function to empty student input fields
function emptyStudentInputValues() {
    studentName.value = "";
    studentIdInput.value = "";
    studentEmailId.value = "";
    studentContactNo.value = "";
}

// function to validate student data from input fields
function validateStudentData(name, studentId, emailId, contactNo) {
    if (!name.trim() || !studentId.trim() || !emailId.trim() || !contactNo.trim()) {
        popupMessage("All fields are required!", "#ff0000");
        return false;
    }
    if (!(/^[A-Za-z\s]+$/.test(name))) {
        popupMessage("Name should only contain alphabets!", "#ff0000");
        return false;
    }
    if (!(/^[0-9]+$/.test(studentId))) {
        popupMessage("Student ID should only contain numbers!", "#ff0000");
        return false;
    }
    if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(emailId)) {
        popupMessage("Please enter a valid email address!", "#ff0000");
        return false;
    }
    if (!(/^[0-9]{10}$/.test(contactNo))) {
        popupMessage("Contact number must be 10 digits!", "#ff0000");
        return false;
    }
    return true;
}

// function to create the row element for student data
function createStudentDataRow(name, studentId, emailId, contactNo, uniqueId) {
    const studentDataRow = document.createElement('tr');
    const uniqueIdCell = document.createElement('td');
    const studentNameCell = document.createElement('td');
    const studentIdCell = document.createElement('td');
    const studentEmailIdCell = document.createElement('td');
    const studentContactNoCell = document.createElement('td');
    const studentButtonsCell = document.createElement('td');

    // For mobile view
    uniqueIdCell.setAttribute('data-label', 'ID');
    studentNameCell.setAttribute('data-label', 'Name');
    studentIdCell.setAttribute('data-label', 'Student ID');
    studentEmailIdCell.setAttribute('data-label', 'Email');
    studentContactNoCell.setAttribute('data-label', 'Contact');
    studentButtonsCell.setAttribute('data-label', 'Actions');

    const studentNameInput = document.createElement('input');
    const studentIdValueInput = document.createElement('input');
    const studentEmailIdInput = document.createElement('input');
    const studentContactNoInput = document.createElement('input');
    
    const editBtn = document.createElement("button");
    const removeBtn = document.createElement("button");

    studentDataRow.classList.add("student-data-row");
    studentDataRow.setAttribute('data-unique-id', uniqueId);
    uniqueIdCell.classList.add("table-cell", "unique-id");
    studentButtonsCell.classList.add("table-cell", "buttons");

    studentNameInput.value = name.trim();
    uniqueIdCell.textContent = uniqueId;
    studentIdValueInput.value = studentId.trim();
    studentEmailIdInput.value = emailId.trim().toLowerCase();
    studentContactNoInput.value = contactNo.trim();
    editBtn.innerHTML = "<i title='Edit' class='btn edit fa-solid fa-pen-to-square'></i>";
    removeBtn.innerHTML = '<i title="Remove" class="btn remove fa-solid fa-trash"></i>';

    studentNameInput.setAttribute('readonly', true);
    studentIdValueInput.setAttribute('readonly', true);
    studentEmailIdInput.setAttribute('readonly', true);
    studentContactNoInput.setAttribute('readonly', true);

    studentNameCell.appendChild(studentNameInput);
    studentIdCell.appendChild(studentIdValueInput);
    studentEmailIdCell.appendChild(studentEmailIdInput);
    studentContactNoCell.appendChild(studentContactNoInput);
    studentButtonsCell.append(editBtn, removeBtn);
    studentDataRow.append(uniqueIdCell, studentNameCell, studentIdCell, studentEmailIdCell, studentContactNoCell, studentButtonsCell);
    
    return studentDataRow;
}

// function to add student element to the student data list
function addStudentToList(e) {
    e.preventDefault();
    
    const name = studentName.value;
    const studentId = studentIdInput.value;
    const emailId = studentEmailId.value;
    const contactNo = studentContactNo.value;

    if (validateStudentData(name, studentId, emailId, contactNo)) {
        const uniqueId = studentIdCounter++;
        const studentDataRow = createStudentDataRow(name, studentId, emailId, contactNo, uniqueId);
        studentDataList.append(studentDataRow);

        const studentObj = {
            uniqueId: uniqueId,
            name: name,
            studentId: studentId,
            emailId: emailId,
            contactNo: contactNo
        }

        students.push(studentObj);
        localStorage.setItem('students', JSON.stringify(students));
        localStorage.setItem('studentIdCounter', studentIdCounter);

        if (students.length > 0) {
            noStudentsAvailableElement.style.display = "none";
        }

        addOrRemoveVerticalScrollbar();
        popupMessage("Student added successfully!", "#00af00");
        emptyStudentInputValues();
    }
}

function manipulateStudentDataRow(e) {
    const target = e.target;
    const button = target.closest('.btn');
    if (!button) return;

    const parentElement = target.closest('.student-data-row');
    const inputs = parentElement.querySelectorAll('input');

    if (button.classList.contains('edit')) {
        inputs.forEach(input => input.removeAttribute('readonly'));
        inputs[0].focus();
        button.innerHTML = "<i title='Save' class='btn save fa-solid fa-floppy-disk'></i>";
        button.classList.remove('edit');
        button.classList.add('save');
    } else if (button.classList.contains('save')) {
        const [nameInput, studentIdValueInput, emailIdInput, contactNoInput] = inputs;
        if (validateStudentData(nameInput.value, studentIdValueInput.value, emailIdInput.value, contactNoInput.value)) {
            inputs.forEach(input => input.setAttribute('readonly', true));
            button.innerHTML = "<i title='Edit' class='btn edit fa-solid fa-pen-to-square'></i>";
            button.classList.remove('save');
            button.classList.add('edit');

            const uniqueId = parentElement.dataset.uniqueId;
            const studentIndex = students.findIndex(s => s.uniqueId == uniqueId);
            if (studentIndex > -1) {
                students[studentIndex] = {
                    uniqueId: +uniqueId,
                    name: nameInput.value,
                    studentId: studentIdValueInput.value,
                    emailId: emailIdInput.value,
                    contactNo: contactNoInput.value
                };
                localStorage.setItem('students', JSON.stringify(students));
                popupMessage("Student data updated!", "#00af00");
            }
        }
    } else if (button.classList.contains('remove')) {
        const uniqueId = parentElement.dataset.uniqueId;
        const studentIndex = students.findIndex(s => s.uniqueId == uniqueId);
        if (studentIndex > -1) {
            students.splice(studentIndex, 1);
            localStorage.setItem('students', JSON.stringify(students));
            parentElement.remove();
            popupMessage("Student data deleted!", "#00af00");

            if (students.length === 0) {
                noStudentsAvailableElement.style.display = "block";
            }
            addOrRemoveVerticalScrollbar();
        }
    }
}

// Initial load
function loadInitialData() {
    if (students.length > 0) {
        noStudentsAvailableElement.style.display = "none";
        students.forEach(student => {
            const studentDataRow = createStudentDataRow(student.name, student.studentId, student.emailId, student.contactNo, student.uniqueId);
            studentDataList.append(studentDataRow);
        });
    } else {
        noStudentsAvailableElement.style.display = "block";
    }
    addOrRemoveVerticalScrollbar();
}

// Event Listeners
submitBtn.addEventListener("click", addStudentToList);
studentDataList.addEventListener("click", manipulateStudentDataRow);
window.addEventListener('load', loadInitialData);
window.addEventListener('resize', addOrRemoveVerticalScrollbar);

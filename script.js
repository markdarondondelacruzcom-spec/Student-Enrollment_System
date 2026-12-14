// IDs of all required form fields.
// Each field has a matching "<id>Error" message and "display<Id>" output element.
const fieldIds = [
    "studentId",
    "fullName",
    "course",
    "yearLevel",
    "subjectName",
    "enrollmentStatus"
];

const enrollmentForm = document.getElementById("enrollmentForm");
const studentRecord = document.getElementById("studentRecord");
const emptyMessage = document.getElementById("emptyMessage");

// Shows or clears the error message of one field
function setFieldError(fieldId, message) {
    document.getElementById(fieldId).classList.toggle("invalid", message !== "");
    document.getElementById(`${fieldId}Error`).textContent = message;
}

// Returns true only if every required field has a value
function validateForm() {
    let isValid = true;

    fieldIds.forEach((fieldId) => {
        const isEmpty = document.getElementById(fieldId).value.trim() === "";
        setFieldError(fieldId, isEmpty ? "This field is required." : "");

        if (isEmpty) {
            isValid = false;
        }
    });

    return isValid;
}

// Integration point: student data and enrollment data are shown as one record
function displayRecord() {
    fieldIds.forEach((fieldId) => {
        const displayId = "display" + fieldId.charAt(0).toUpperCase() + fieldId.slice(1);
        // textContent treats input as plain text, never as HTML
        document.getElementById(displayId).textContent =
            document.getElementById(fieldId).value.trim();
    });

    const statusBadge = document.getElementById("displayEnrollmentStatus");
    statusBadge.className = `status ${statusBadge.textContent.toLowerCase()}`;

    emptyMessage.hidden = true;
    studentRecord.hidden = false;
}

// Validate, then display the record without reloading the page
enrollmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (validateForm()) {
        displayRecord();
    }
});

// Clear button: remove error messages and the displayed record
enrollmentForm.addEventListener("reset", () => {
    fieldIds.forEach((fieldId) => setFieldError(fieldId, ""));
    studentRecord.hidden = true;
    emptyMessage.hidden = false;
});

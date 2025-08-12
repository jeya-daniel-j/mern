// Welcome Alert
window.addEventListener("load", () => {
    alert("Welcome to the Student Registration Page!");
});

// Form Validation Function
function validateForm(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const project = document.getElementById("project").value.trim();

    let requiredFields = [name, email, department, year, project];
    let allFilled = true;

    requiredFields.forEach(value => {
        if (!value) allFilled = false;
    });

    if (!allFilled) {
        alert("Please fill in all fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Invalid email format.");
        return;
    }

    alert("Registration Successful!");
    document.getElementById("registrationForm").reset();
}

// Event Listener for Form
document.getElementById("registrationForm").addEventListener("submit", validateForm);

// Mini-Activity: Change Section Color/Text
document.getElementById("colorBtn").addEventListener("click", () => {
    document.querySelector(".form-container").style.backgroundColor = "#ffe4e1";
    document.querySelector("h2").innerText = "Theme Changed!";
});

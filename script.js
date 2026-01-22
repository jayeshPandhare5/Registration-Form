document.getElementById("regForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("message");

    // Validation
    if (name === "" || email === "" || password === "") {
        message.style.color = "red";
        message.innerText = "All fields are required";
        return;
    }

    if (password.length < 6) {
        message.style.color = "red";
        message.innerText = "Password must be at least 6 characters";
        return;
    }

    // Get existing users or empty array
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Save new user
    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("users", JSON.stringify(users));

    message.style.color = "green";
    message.innerText = "Registration successful";

    // Clear form
    document.getElementById("regForm").reset();
});

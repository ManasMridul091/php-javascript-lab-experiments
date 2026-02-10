function validateForm() {

    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let errorMsg = document.getElementById("errorMsg");

    errorMsg.innerHTML = "";

    // Empty field check
    if (username === "" || email === "" || phone === "" || password === "" || confirmPassword === "") {
        errorMsg.innerHTML = "All fields are mandatory";
        return false;
    }

    // Phone number validation
    let phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        errorMsg.innerHTML = "Phone number must be 10 digits and numeric";
        return false;
    }

    // Password validation
    let passwordPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[&$#@]).{7,}$/;
    if (!passwordPattern.test(password)) {
        errorMsg.innerHTML =
            "Password must be at least 7 characters, include one capital letter, one digit and one special character (&,$,#,@)";
        return false;
    }

    // Confirm password match
    if (password !== confirmPassword) {
        errorMsg.innerHTML = "Passwords do not match";
        return false;
    }

    // Email validation
    let emailPattern = /^[a-zA-Z]+@[a-zA-Z]{3}\.[a-zA-Z]{2,3}$/;
    if (!emailPattern.test(email)) {
        errorMsg.innerHTML = "Invalid email format";
        return false;
    }

    alert("Registration Successful!");
    return true;
}

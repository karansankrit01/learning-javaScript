let form = document.querySelector("form");
let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let nameError = document.querySelector("#nameError");
let emailError = document.querySelector("#emailError");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    // Name validation
    if (nameInput.value.length <= 2) {
        nameError.style.display = "block";
        nameInput.style.borderColor = "red";
        valid = false;
    } else {
        nameError.style.display = "none";
        nameInput.style.borderColor = "black";
    }

    // Email validation
    let email = emailInput.value;
    let pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!pattern.test(email)) {
        emailError.style.display = "block";
        emailInput.style.borderColor = "red";
        valid = false;
    } else {
        emailError.style.display = "none";
        emailInput.style.borderColor = "black";
        console.log("Valid email");
    }

    // If both are valid, you can proceed (e.g., submit the form)
    // if (valid) {
    //     // form.submit(); // Uncomment if you want to submit
    //     console.log("Form is valid!");
    // }
});

// Get the button using its ID
const checkButton = document.getElementById("checkBtn");

// Add click event listener
checkButton.addEventListener("click", function () {

    // Read student name and password
    const studentName =
        document.getElementById("studentName").value.trim();

    const password =
        document.getElementById("passwordInput").value;

    // Get the result paragraph
    const resultMessage =
        document.getElementById("resultMessage");

    // Check whether fields are empty
    if (studentName === "" || password === "") {

        resultMessage.textContent =
            "Please enter both your name and a password.";

        resultMessage.style.color = "red";

    }

    // Check weak password
    else if (password.length < 8) {

        resultMessage.textContent =
            "Weak Password: Use at least 8 characters.";

        resultMessage.style.color = "orange";

    }

    // Check strong password
    else {

        resultMessage.textContent =
            "Strong Password! Good job, " + studentName + ".";

        resultMessage.style.color = "green";

    }

});

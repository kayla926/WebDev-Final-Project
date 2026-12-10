
// Find the contact form
const contactForm = document.getElementById("contact-form");

// Find the response area
const formResponse = document.getElementById("form-response");

// Listen for form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the user's information
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check that all fields are filled out
    if (name === "" || email === "" || message === "") {

        formResponse.textContent = "Please fill out all fields!";

    } else {

        formResponse.textContent = `Thank you, ${name}! Your message has been received.`;

        // Clear the form
        contactForm.reset();

    }

});

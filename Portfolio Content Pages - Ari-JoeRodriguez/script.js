// =====================================
// Projects Page Interactivity
// =====================================

let projectButton = document.getElementById("projectButton");
let details = document.getElementById("projectDetails");

if (projectButton && details) {

    projectButton.addEventListener("click", function() {

        details.hidden = !details.hidden;

        if (details.hidden) {
            projectButton.textContent = "Show Project Details";
            projectButton.setAttribute("aria-expanded", "false");
        } else {
            projectButton.textContent = "Hide Project Details";
            projectButton.setAttribute("aria-expanded", "true");
        }

    });

}
// =====================================
// Contact Form Validation
// =====================================

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        let formMessage = document.getElementById("formMessage");

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "" || email === "" || message === "") {

            formMessage.textContent =
                "Please complete all fields.";

        } else if (name.length < 2) {

            formMessage.textContent =
                "Your name must contain at least 2 characters.";

        } else if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

        } else if (message.length < 10) {

            formMessage.textContent =
                "Your message must contain at least 10 characters.";

        } else {

            formMessage.textContent =
                "Your form passed validation. No message was sent.";

            contactForm.reset();

        }

    });

}
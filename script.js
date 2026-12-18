const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("response").textContent =
        "Thank you, " + name + "! Your form is ready for backend integration.";

    contactForm.reset();

});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    const whatsappMessage =
        "Hello EMTECH!\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Service needed: " + service + "\n\n" +
        "Project details:\n" +
        message;

    const phoneNumber = "2348168775776";

    const whatsappURL =
        "https://api.whatsapp.com/send?phone=" +
        phoneNumber +
        "&text=" +
        encodeURIComponent(whatsappMessage);

    window.location.href = whatsappURL;

});
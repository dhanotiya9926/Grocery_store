// EASTERN MEHNDI CLASSES

// Replace this with your sister's WhatsApp number.
// Example: 919876543210
const WHATSAPP_NUMBER = "91XXXXXXXXXX";


// MOBILE NAVBAR

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

    menuBtn.textContent =
        navbar.classList.contains("active") ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navbar a").forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


// PACKAGE SELECTION

const packageButtons = document.querySelectorAll(".package-btn");

packageButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedPackage = button.dataset.package;

        document.getElementById("package").value =
            selectedPackage;

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// BOOKING FORM

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check WhatsApp number

    if (WHATSAPP_NUMBER.includes("X")) {

        alert("Please add your WhatsApp number in script.js first.");

        return;

    }


    // GET CUSTOMER DETAILS

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const service = document.getElementById("service").value;

    const packageName = document.getElementById("package").value;

    const date = document.getElementById("date").value;

    const location = document.getElementById("location").value.trim();

    const message = document.getElementById("message").value.trim();


    // CREATE WHATSAPP MESSAGE

    const whatsappMessage = `
Hello Eastern Mehndi Classes!

I want to enquire about your services.

Customer Name: ${name}

Phone Number: ${phone}

Service: ${service}

Package: ${packageName}

Event Date: ${date || "Not specified"}

Location: ${location || "Not specified"}

Additional Details: ${message || "None"}

Please share availability and pricing.

Thank you!
`;


    // WHATSAPP URL

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(whatsappMessage);


    // OPEN WHATSAPP

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


// SET MINIMUM BOOKING DATE TO TODAY

const dateInput = document.getElementById("date");

const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;


// ========================================
// GLOW BEAUTY SALON - ADMIN SYSTEM
// ========================================

// DEMONSTRATION LOGIN CREDENTIALS
// Change these values for your classroom demonstration.
// These are NOT secure production credentials.

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "Glow@2026";


// GET HTML ELEMENTS

const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("admin-login");
const dashboardSection = document.getElementById("admin-dashboard");
const loginMessage = document.getElementById("loginMessage");
const logoutButton = document.getElementById("logoutButton");


// 1. ADMINISTRATOR LOGIN

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {
        loginSection.hidden = true;
        dashboardSection.hidden = false;

        loginForm.reset();
        loginMessage.textContent = "";

        displayAppointments();

    } else {
        loginMessage.textContent =
            "Incorrect username or password. Please try again.";
    }
});


// 2. DISPLAY SAVED APPOINTMENTS

function displayAppointments() {
    const appointmentsList = document.getElementById("appointmentsList");

    const bookings = JSON.parse(
        localStorage.getItem("salonBookings") || "[]"
    );

    appointmentsList.innerHTML = "";

    if (bookings.length === 0) {
        appointmentsList.textContent =
            "No appointments available yet.";
        return;
    }

    bookings.forEach(booking => {
        const card = document.createElement("div");
        card.className = "appointment-card";

        const heading = document.createElement("h3");
        heading.textContent = booking.name;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + booking.phone;

        const service = document.createElement("p");
        service.textContent = "Service: " + booking.service;

        const date = document.createElement("p");
        date.textContent = "Date: " + booking.date;

        const time = document.createElement("p");
        time.textContent = "Time: " + booking.time;

        card.appendChild(heading);
        card.appendChild(phone);
        card.appendChild(service);
        card.appendChild(date);
        card.appendChild(time);

        appointmentsList.appendChild(card);
    });
}


// 3. ADMINISTRATOR LOGOUT

logoutButton.addEventListener("click", function() {
    dashboardSection.hidden = true;
    loginSection.hidden = false;
    loginMessage.textContent = "";
});

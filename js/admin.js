
// ========================================
// GLOW BEAUTY SALON - ADMIN SYSTEM
// ========================================

// DEMONSTRATION LOGIN CREDENTIALS
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "Glow@2026";

// GET HTML ELEMENTS
const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("admin-login");
const dashboardSection = document.getElementById("admin-dashboard");
const loginMessage = document.getElementById("loginMessage");
const logoutButton = document.getElementById("logoutButton");

// FORMAT DURATION
function formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
        return remainingMinutes + " minutes";
    }

    if (remainingMinutes === 0) {
        return hours + (hours === 1 ? " hour" : " hours");
    }

    return hours + " hours " + remainingMinutes + " minutes";
}

// 1. ADMINISTRATOR LOGIN
if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username =
            document.getElementById("adminUsername").value.trim();

        const password =
            document.getElementById("adminPassword").value;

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
}

// 2. DISPLAY SAVED APPOINTMENTS
function displayAppointments() {
    const appointmentsList =
        document.getElementById("appointmentsList");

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

        const treatmentsHeading = document.createElement("h4");
        treatmentsHeading.textContent = "Selected Treatments";

        card.appendChild(heading);
        card.appendChild(phone);
        card.appendChild(treatmentsHeading);

        // Support both new multiple-service bookings
        // and older single-service bookings.
        const services = Array.isArray(booking.services)
            ? booking.services
            : booking.service
                ? [{ name: booking.service }]
                : [];

        if (services.length === 0) {
            const noServices = document.createElement("p");
            noServices.textContent = "No treatment details available.";
            card.appendChild(noServices);
        } else {
            services.forEach(service => {
                const treatment = document.createElement("p");
                treatment.textContent =
                    "• " + service.name +
                    (service.category ? " (" + service.category + ")" : "");

                card.appendChild(treatment);
            });
        }

        const totalPrice = document.createElement("p");
        totalPrice.textContent =
            "Total Price: KSh " +
            Number(booking.totalPrice || 0).toLocaleString("en-KE");

        const totalDuration = document.createElement("p");
        totalDuration.textContent =
            "Estimated Duration: " +
            formatDuration(Number(booking.totalDuration || 0));

        const date = document.createElement("p");
        date.textContent = "Date: " + booking.date;

        const time = document.createElement("p");
        time.textContent = "Time: " + booking.time;

        const status = document.createElement("p");
        status.textContent =
            "Status: " + (booking.status || "Pending");

        card.appendChild(totalPrice);
        card.appendChild(totalDuration);
        card.appendChild(date);
        card.appendChild(time);
        card.appendChild(status);

        appointmentsList.appendChild(card);
    });
}

// 3. ADMINISTRATOR LOGOUT
if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        dashboardSection.hidden = true;
        loginSection.hidden = false;
        loginMessage.textContent = "";
    });
}

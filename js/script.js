
const button = document.querySelector("button");

button.addEventListener("click", function() {
    document.querySelector("#services").scrollIntoView({
        behavior: "smooth"
    });
});


// APPOINTMENT BOOKING FUNCTIONALITY

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get customer details
    const booking = {
        id: Date.now(),
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        service: document.getElementById("service").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value
    };

    // Retrieve existing bookings
    const bookings = JSON.parse(
        localStorage.getItem("salonBookings")
    ) || [];

    // Add the new booking
    bookings.push(booking);

    // Save bookings as JSON
    localStorage.setItem(
        "salonBookings",
        JSON.stringify(bookings)
    );
    renderAppointments();

    // Confirm successful booking
    alert(
        "Appointment Booking Successful!\n\n" +
        "Customer: " + booking.name + "\n" +
        "Phone: " + booking.phone + "\n" +
        "Service: " + booking.service + "\n" +
        "Date: " + booking.date + "\n" +
        "Time: " + booking.time
    );

    bookingForm.reset();
});



// LOAD SALON SERVICES FROM JSON

fetch("data/services.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load salon services.");
        }

        return response.json();
    })
    .then(data => {
        const serviceSelect = document.getElementById("service");

        data.services.forEach(service => {
            const option = document.createElement("option");

            option.value = service.name;
            option.textContent = service.name;

            serviceSelect.appendChild(option);
        });
    })
    .catch(error => {
        console.error("Services loading error:", error);
    });

// DISPLAY SAVED APPOINTMENTS

function renderAppointments() {
    const appointmentsList = document.getElementById("appointmentsList");

    const bookings = JSON.parse(
        localStorage.getItem("salonBookings")
    ) || [];

    // Clear previous content
    appointmentsList.innerHTML = "";

    // Check whether bookings exist
    if (bookings.length === 0) {
        appointmentsList.textContent = "No appointments available yet.";
        return;
    }

    // Display each saved booking
    bookings.forEach(booking => {
        const appointmentCard = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = booking.name;

        const details = document.createElement("p");
        details.textContent =
            "Phone: " + booking.phone +
            " | Service: " + booking.service +
            " | Date: " + booking.date +
            " | Time: " + booking.time;

        appointmentCard.appendChild(heading);
        appointmentCard.appendChild(details);

        appointmentsList.appendChild(appointmentCard);
    });
}

// Display existing bookings when the page loads
renderAppointments();


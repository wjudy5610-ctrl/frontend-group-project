
// ========================================
// GLOW BEAUTY SALON - MAIN JAVASCRIPT
// ========================================


// 1. HERO BUTTON - SCROLL TO SERVICES

const button = document.querySelector("button");
const servicesSection = document.getElementById("services");

if (button && servicesSection) {
    button.addEventListener("click", function() {
        servicesSection.scrollIntoView({
            behavior: "smooth"
        });
    });
}


// 2. LOAD SALON SERVICES FROM JSON

const serviceSelect = document.getElementById("service");

if (serviceSelect) {
    fetch("data/services.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to load salon services.");
            }

            return response.json();
        })
        .then(data => {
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
}


// 3. APPOINTMENT BOOKING FUNCTIONALITY

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Collect customer details
        const booking = {
            id: Date.now(),
            name: document.getElementById("name").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            service: document.getElementById("service").value,
            date: document.getElementById("date").value,
            time: document.getElementById("time").value
        };

        try {
            // Retrieve existing bookings
            const bookings = JSON.parse(
                localStorage.getItem("salonBookings") || "[]"
            );

            // Add new booking
            bookings.push(booking);

            // Save bookings as JSON
            localStorage.setItem(
                "salonBookings",
                JSON.stringify(bookings)
            );

            // Confirm successful booking
            alert(
                "Appointment Booking Successful!\n\n" +
                "Customer: " + booking.name + "\n" +
                "Phone: " + booking.phone + "\n" +
                "Service: " + booking.service + "\n" +
                "Date: " + booking.date + "\n" +
                "Time: " + booking.time
            );

            // Clear the form
            bookingForm.reset();

        } catch (error) {
            console.error("Booking storage error:", error);
            alert("Sorry, we could not save your booking. Please try again.");
        }
    });
}

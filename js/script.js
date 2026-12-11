
// ========================================
// GLOW BEAUTY SALON - MAIN JAVASCRIPT
// ========================================

// 1. HERO BUTTON - SCROLL TO SERVICES
const exploreButton = document.querySelector("#home button");
const servicesSection = document.getElementById("services");

if (exploreButton && servicesSection) {
    exploreButton.addEventListener("click", function () {
        servicesSection.scrollIntoView({ behavior: "smooth" });
    });
}

// 2. DISPLAY SELECTED TREATMENTS ON BOOKING PAGE
const bookingSelectedServices =
    document.getElementById("bookingSelectedServices");

const bookingTotalPrice =
    document.getElementById("bookingTotalPrice");

const bookingTotalDuration =
    document.getElementById("bookingTotalDuration");

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const dateInput = document.getElementById("date");

// Convert minutes into readable hours and minutes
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

// Display selected treatments and totals
function displayBookingSelection() {
    if (!bookingSelectedServices || !window.SalonCart) {
        return;
    }

    const selected = SalonCart.getSelected();
    const totals = SalonCart.getTotals();

    bookingSelectedServices.innerHTML = "";

    if (selected.length === 0) {
        bookingSelectedServices.textContent =
            "No treatments selected yet. Please explore our services.";

    } else {
        selected.forEach(service => {
            const item = document.createElement("p");

            item.textContent =
                service.name + " — KSh " +
                service.price.toLocaleString("en-KE") +
                " (" + formatDuration(service.duration) + ")";

            bookingSelectedServices.appendChild(item);
        });
    }

    bookingTotalPrice.textContent =
        "KSh " + totals.price.toLocaleString("en-KE");

    bookingTotalDuration.textContent =
        formatDuration(totals.duration);
}

// 3. PREVENT CUSTOMERS FROM SELECTING PAST DATES
function getLocalDate() {
    const today = new Date();

    return [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");
}

if (dateInput) {
    dateInput.min = getLocalDate();
}

// 4. VALIDATE AND SAVE APPOINTMENT
if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const selected = SalonCart.getSelected();
        const totals = SalonCart.getTotals();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const date = dateInput.value;
        const time = document.getElementById("time").value;

        // Ensure at least one treatment is selected
        if (selected.length === 0) {
            bookingMessage.textContent =
                "Please select at least one treatment before booking.";
            return;
        }

        // Validate customer name
        if (name.length < 2) {
            bookingMessage.textContent =
                "Please enter a valid full name.";
            return;
        }

        // Validate phone number
        const phonePattern = /^\+?[0-9\s()-]{7,15}$/;

        if (!phonePattern.test(phone)) {
            bookingMessage.textContent =
                "Please enter a valid phone number.";
            return;
        }

        // Validate appointment date
        if (!date || date < getLocalDate()) {
            bookingMessage.textContent =
                "Please select today or a future appointment date.";
            return;
        }

        // Validate appointment time
        if (!time) {
            bookingMessage.textContent =
                "Please select your preferred appointment time.";
            return;
        }

        // Create appointment record
        const booking = {
            id: Date.now(),
            name: name,
            phone: phone,
            services: selected,
            totalPrice: totals.price,
            totalDuration: totals.duration,
            date: date,
            time: time,
            status: "Pending"
        };

        // Save appointment without deleting previous bookings
        try {
            const bookings = JSON.parse(
                localStorage.getItem("salonBookings") || "[]"
            );

            bookings.push(booking);

            localStorage.setItem(
                "salonBookings",
                JSON.stringify(bookings)
            );

            bookingMessage.textContent =
                "Your appointment has been booked successfully!";

            alert(
                "GLOW BEAUTY SALON\n\n" +
                "Booking Successful!\n\n" +
                "Customer: " + name + "\n" +
                "Phone: " + phone + "\n" +
                "Treatments: " +
                selected.map(service => service.name).join(", ") +
                "\nTotal Price: KSh " +
                totals.price.toLocaleString("en-KE") +
                "\nEstimated Duration: " +
                formatDuration(totals.duration) +
                "\nDate: " + date +
                "\nTime: " + time
            );

            bookingForm.reset();
            SalonCart.clear();

            dateInput.min = getLocalDate();
            displayBookingSelection();

        } catch (error) {
            console.error("Booking storage error:", error);

            bookingMessage.textContent =
                "Sorry, we could not save your booking. Please try again.";
        }
    });
}

// 5. UPDATE SUMMARY WHEN SELECTION CHANGES
window.addEventListener(
    "salonCartUpdated",
    displayBookingSelection
);

// DISPLAY SELECTED TREATMENTS WHEN PAGE LOADS
displayBookingSelection();

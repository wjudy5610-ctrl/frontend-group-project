
// ========================================
// GLOW BEAUTY SALON
// APPOINTMENT SUMMARY SYSTEM
// ========================================

// Get page elements
const selectedServicesContainer =
    document.getElementById("selectedServices");

const appointmentTotals =
    document.getElementById("appointmentTotals");

const totalPriceElement =
    document.getElementById("totalPrice");

const totalDurationElement =
    document.getElementById("totalDuration");

const clearButton =
    document.getElementById("clearSelection");


// 1. FORMAT APPOINTMENT DURATION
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


// 2. DISPLAY SELECTED SERVICES
function displaySelectedServices() {

    const selected = SalonCart.getSelected();

    selectedServicesContainer.innerHTML = "";

    // Check if customer has selected anything
    if (selected.length === 0) {

        selectedServicesContainer.textContent =
            "You have not selected any treatments yet.";

        appointmentTotals.hidden = true;

        return;
    }

    // Display each selected treatment
    selected.forEach(service => {

        const card = document.createElement("div");
        card.className = "selected-service-card";

        const name = document.createElement("h3");
        name.textContent = service.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + service.category;

        const price = document.createElement("p");
        price.textContent =
            "Price: KSh " +
            service.price.toLocaleString("en-KE");

        const duration = document.createElement("p");
        duration.textContent =
            "Duration: " + formatDuration(service.duration);

        // Remove button
        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {

            SalonCart.remove(service.key);

            displaySelectedServices();

        });

        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(price);
        card.appendChild(duration);
        card.appendChild(removeButton);

        selectedServicesContainer.appendChild(card);

    });


    // 3. CALCULATE TOTALS
    const totals = SalonCart.getTotals();

    totalPriceElement.textContent =
        "KSh " + totals.price.toLocaleString("en-KE");

    totalDurationElement.textContent =
        formatDuration(totals.duration);

    appointmentTotals.hidden = false;

}


// 4. CLEAR ALL SELECTED SERVICES
clearButton.addEventListener("click", function () {

    const confirmation = confirm(
        "Are you sure you want to remove all selected treatments?"
    );

    if (confirmation) {

        SalonCart.clear();

        displaySelectedServices();

    }

});


// 5. UPDATE PAGE WHEN SELECTION CHANGES
window.addEventListener("salonCartUpdated", function () {

    displaySelectedServices();

});


// DISPLAY SERVICES WHEN PAGE LOADS
displaySelectedServices();

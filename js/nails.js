
// ========================================
// GLOW BEAUTY SALON - NAIL CARE PAGE
// ========================================

const nailsContainer =
    document.getElementById("nails-container");

// Load nail care information from JSON
fetch("data/services.json")
    .then(response => {

        if (!response.ok) {
            throw new Error("Could not load nail care data.");
        }

        return response.json();

    })
    .then(data => {

        if (!data.nailCare || data.nailCare.length === 0) {
            nailsContainer.textContent =
                "No nail care services are currently available.";
            return;
        }

        nailsContainer.innerHTML = "";

        data.nailCare.forEach(nail => {

            const card = document.createElement("div");
            card.className = "nail-card";

            // Nail treatment image
            const image = document.createElement("img");
            image.src = nail.image;
            image.alt = nail.name;

            image.onerror = function () {
                image.style.display = "none";
            };

            // Card content
            const content = document.createElement("div");
            content.className = "nail-card-content";

            const name = document.createElement("h3");
            name.textContent = nail.name;

            const price = document.createElement("p");
            price.textContent =
                "Price: KSh " +
                nail.price.toLocaleString("en-KE");

            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " +
                (nail.duration / 60) +
                " hours";

            // Add to Appointment button
            const addButton = document.createElement("button");
            addButton.type = "button";
            addButton.textContent = "Add to Appointment";

            addButton.addEventListener("click", function () {

                const service = {
                    key: "nailCare-" + nail.id,
                    id: nail.id,
                    category: "Nail Care",
                    name: nail.name,
                    price: nail.price,
                    duration: nail.duration
                };

                const added = window.SalonCart.add(service);

                if (added) {
                    addButton.textContent = "Added ✓";

                    alert(nail.name + " added to your appointment!");
                } else {
                    alert(
                        nail.name +
                        " is already in your appointment."
                    );
                }

            });

            content.appendChild(name);
            content.appendChild(price);
            content.appendChild(duration);
            content.appendChild(addButton);

            card.appendChild(image);
            card.appendChild(content);

            nailsContainer.appendChild(card);

        });

    })
    .catch(error => {

        console.error("Nail Care loading error:", error);

        nailsContainer.textContent =
            "Sorry, nail care services could not be loaded. Please try again.";

    });

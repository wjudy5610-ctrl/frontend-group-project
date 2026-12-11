
// ========================================
// GLOW BEAUTY SALON
// FACIAL TREATMENTS PAGE
// ========================================

// Get the container
const facialsContainer =
    document.getElementById("facials-container");

// Load facial treatments from JSON
fetch("data/services.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load facial treatments.");
        }

        return response.json();
    })
    .then(data => {

        facialsContainer.innerHTML = "";

        data.facialTreatments.forEach(facial => {

            // Create treatment card
            const card = document.createElement("div");
            card.className = "facial-card";

            // Treatment image
            const image = document.createElement("img");
            image.src = facial.image;
            image.alt = facial.name;

            image.onerror = function() {
                image.alt = "Image unavailable: " + facial.name;
            };

            // Card content
            const content = document.createElement("div");
            content.className = "facial-card-content";

            const name = document.createElement("h3");
            name.textContent = facial.name;

            const price = document.createElement("p");
            price.textContent =
                "Price: KSh " +
                facial.price.toLocaleString("en-KE");

            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " + facial.duration + " minutes";

            // Add to appointment button
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = "Add to Appointment";

            button.addEventListener("click", function() {

                const service = {
                    key: "facialTreatments-" + facial.id,
                    id: facial.id,
                    category: "Facial Treatment",
                    name: facial.name,
                    price: facial.price,
                    duration: facial.duration
                };

                const added = SalonCart.add(service);

                if (added) {
                    alert(facial.name + " added to your appointment!");
                } else {
                    alert(facial.name + " is already in your appointment.");
                }
            });

            // Assemble card
            content.appendChild(name);
            content.appendChild(price);
            content.appendChild(duration);
            content.appendChild(button);

            card.appendChild(image);
            card.appendChild(content);

            facialsContainer.appendChild(card);
        });

    })
    .catch(error => {
        console.error("Facial treatments loading error:", error);

        facialsContainer.textContent =
            "Sorry, we could not load the facial treatments. Please try again.";
    });

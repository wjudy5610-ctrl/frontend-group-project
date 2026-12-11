
// ========================================
// GLOW BEAUTY SALON
// MAKEUP SERVICES PAGE
// ========================================

// Get the makeup container
const makeupContainer =
    document.getElementById("makeup-container");

// Load makeup services from JSON
fetch("data/services.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load makeup services.");
        }

        return response.json();
    })
    .then(data => {

        makeupContainer.innerHTML = "";

        data.makeup.forEach(makeup => {

            // Create service card
            const card = document.createElement("div");
            card.className = "makeup-card";

            // Service image
            const image = document.createElement("img");
            image.src = makeup.image;
            image.alt = makeup.name;

            image.onerror = function() {
                image.alt = "Image unavailable: " + makeup.name;
            };

            // Card content
            const content = document.createElement("div");
            content.className = "makeup-card-content";

            const name = document.createElement("h3");
            name.textContent = makeup.name;

            const price = document.createElement("p");
            price.textContent =
                "Price: KSh " +
                makeup.price.toLocaleString("en-KE");

            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " + makeup.duration + " minutes";

            // Add to appointment button
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = "Add to Appointment";

            button.addEventListener("click", function() {

                const service = {
                    key: "makeup-" + makeup.id,
                    id: makeup.id,
                    category: "Makeup",
                    name: makeup.name,
                    price: makeup.price,
                    duration: makeup.duration
                };

                const added = SalonCart.add(service);

                if (added) {
                    alert(makeup.name + " added to your appointment!");
                } else {
                    alert(makeup.name + " is already in your appointment.");
                }
            });

            // Assemble card
            content.appendChild(name);
            content.appendChild(price);
            content.appendChild(duration);
            content.appendChild(button);

            card.appendChild(image);
            card.appendChild(content);

            makeupContainer.appendChild(card);
        });

    })
    .catch(error => {
        console.error("Makeup loading error:", error);

        makeupContainer.textContent =
            "Sorry, we could not load the makeup services. Please try again.";
    });

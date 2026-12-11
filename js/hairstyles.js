
// ========================================
// GLOW BEAUTY SALON - HAIRSTYLES PAGE
// ========================================

const hairstylesContainer =
    document.getElementById("hairstyles-container");

// Load hairstyle information from JSON
fetch("data/services.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not load hairstyle data.");
        }

        return response.json();
    })
    .then(data => {

        if (!data.hairstyles || data.hairstyles.length === 0) {
            hairstylesContainer.textContent =
                "No hairstyles are currently available.";
            return;
        }

        hairstylesContainer.innerHTML = "";

        data.hairstyles.forEach(hairstyle => {

            const card = document.createElement("div");
            card.className = "hairstyle-card";

            // Hairstyle image
            const image = document.createElement("img");
            image.src = hairstyle.image;
            image.alt = hairstyle.name;

            image.onerror = function () {
                image.style.display = "none";
            };

            // Card content
            const content = document.createElement("div");
            content.className = "hairstyle-card-content";

            const name = document.createElement("h3");
            name.textContent = hairstyle.name;

            const price = document.createElement("p");
            price.textContent =
                "Price: KSh " +
                hairstyle.price.toLocaleString("en-KE");

            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " +
                (hairstyle.duration / 60) +
                " hours";

            // Add to Appointment button
            const addButton = document.createElement("button");
            addButton.type = "button";
            addButton.textContent = "Add to Appointment";

            addButton.addEventListener("click", function () {

                const service = {
                    key: "hairstyles-" + hairstyle.id,
                    id: hairstyle.id,
                    category: "Hair Styling",
                    name: hairstyle.name,
                    price: hairstyle.price,
                    duration: hairstyle.duration
                };

                const added = window.SalonCart.add(service);

                if (added) {
                    addButton.textContent = "Added ✓";

                    alert(hairstyle.name + " added to your appointment!");
                } else {
                    alert(
                        hairstyle.name +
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

            hairstylesContainer.appendChild(card);

        });

    })
    .catch(error => {
        console.error("Hairstyles loading error:", error);

        hairstylesContainer.textContent =
            "Sorry, hairstyles could not be loaded. Please try again.";
    });

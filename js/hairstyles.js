
// ========================================
// GLOW BEAUTY SALON - HAIRSTYLES PAGE
// ========================================

// Get the hairstyles container
const hairstylesContainer = document.getElementById("hairstyles-container");

// Load hairstyle information from JSON
fetch("data/services.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not load hairstyle data.");
        }

        return response.json();
    })
    .then(data => {

        // Check whether hairstyles exist
        if (!data.hairstyles || data.hairstyles.length === 0) {
            hairstylesContainer.textContent =
                "No hairstyles are currently available.";
            return;
        }

        // Clear the loading message
        hairstylesContainer.innerHTML = "";

        // Display each hairstyle
        data.hairstyles.forEach(hairstyle => {

            // Create the card
            const card = document.createElement("div");
            card.className = "hairstyle-card";

            // Create the image
            const image = document.createElement("img");
            image.src = hairstyle.image;
            image.alt = hairstyle.name;

            // Display a message if an image cannot be found
            image.onerror = function () {
                image.alt = "Image unavailable for " + hairstyle.name;
                image.style.height = "230px";
                image.style.objectFit = "contain";
            };

            // Create card content
            const content = document.createElement("div");
            content.className = "hairstyle-card-content";

            // Hairstyle name
            const name = document.createElement("h3");
            name.textContent = hairstyle.name;

            // Price
            const price = document.createElement("p");
            price.textContent =
                "Price: KSh " + hairstyle.price.toLocaleString("en-KE");

            // Duration
            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " + (hairstyle.duration / 60) + " hours";

            // Add elements to the card
            content.appendChild(name);
            content.appendChild(price);
            content.appendChild(duration);

            card.appendChild(image);
            card.appendChild(content);

            // Add card to the page
            hairstylesContainer.appendChild(card);
        });

    })
    .catch(error => {
        console.error("Hairstyles loading error:", error);

        hairstylesContainer.textContent =
            "Sorry, hairstyles could not be loaded. Please try again.";
    });

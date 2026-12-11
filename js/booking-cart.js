
// ========================================
// GLOW BEAUTY SALON
// SHARED APPOINTMENT SELECTION SYSTEM
// ========================================

(function () {

    const STORAGE_KEY = "salonSelectedServices";

    // 1. GET SELECTED SERVICES
    function getSelected() {
        try {
            return JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );
        } catch (error) {
            console.error("Could not read selected services:", error);
            return [];
        }
    }

    // 2. SAVE SELECTED SERVICES
    function saveSelected(services) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(services)
        );

        window.dispatchEvent(
            new Event("salonCartUpdated")
        );
    }

    // 3. ADD A SERVICE
    function add(service) {

        if (
            !service ||
            !service.key ||
            !service.name ||
            !Number.isFinite(service.price) ||
            !Number.isFinite(service.duration)
        ) {
            console.error("Invalid service information.");
            return false;
        }

        const selected = getSelected();

        const alreadyAdded = selected.some(
            item => item.key === service.key
        );

        if (alreadyAdded) {
            return false;
        }

        selected.push(service);
        saveSelected(selected);

        return true;
    }

    // 4. REMOVE A SERVICE
    function remove(serviceKey) {

        const selected = getSelected();

        const updated = selected.filter(
            item => item.key !== serviceKey
        );

        saveSelected(updated);
    }

    // 5. CALCULATE TOTALS
    function getTotals() {

        const selected = getSelected();

        return selected.reduce(
            (totals, service) => {

                totals.price += service.price;
                totals.duration += service.duration;

                return totals;

            },
            {
                price: 0,
                duration: 0
            }
        );
    }

    // 6. CLEAR ALL SERVICES
    function clear() {
        saveSelected([]);
    }

    // 7. MAKE FUNCTIONS AVAILABLE TO OTHER PAGES
    window.SalonCart = {
        getSelected,
        add,
        remove,
        getTotals,
        clear
    };

})();

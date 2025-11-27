document.addEventListener("DOMContentLoaded", () => {
    // Elemente
    const form = document.getElementById("kontaktForm");
    const popup = document.getElementById("popup");
    const popupClose = document.getElementById("popupClose");

    const inputs = {
        name: document.getElementById("name"),
        email: document.getElementById("email"),
        msg: document.getElementById("nachricht")
    };

    const statusRows = {
        name: document.getElementById("status-name"),
        email: document.getElementById("status-email"),
        msg: document.getElementById("status-msg")
    };

    // Validatoren
    const validators = {
        name: val => val.trim().length >= 2,
        email: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        msg: val => val.trim().length >= 5
    };

    // Status aktualisieren
    const updateStatus = (field, isValid) => {
        const row = statusRows[field];
        const invalidIcon = row.querySelector('.invalid');
        const validIcon = row.querySelector('.valid');

        if (isValid) {
            invalidIcon.style.opacity = '0';
            validIcon.style.opacity = '1';
        } else {
            invalidIcon.style.opacity = '1';
            validIcon.style.opacity = '0';
        }
    };

    // Live Validierung
    Object.keys(inputs).forEach(field => {
        inputs[field].addEventListener("input", () => {
            updateStatus(field, validators[field](inputs[field].value));
        });
    });

    // Formular absenden
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const isFormValid = Object.keys(inputs).every(field => validators[field](inputs[field].value));

        if (isFormValid) {
            popup.style.display = "flex";
            form.reset();
            // Status zurücksetzen (nur rotes Kreuz sichtbar)
            Object.keys(statusRows).forEach(f => updateStatus(f, false));
        } else {
            alert("Bitte alle Felder korrekt ausfüllen.");
        }
    });

    // Popup schließen
    popupClose.addEventListener("click", () => {
        popup.style.display = "none";
    });
});

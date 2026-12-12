const form = document.getElementById("reservationForm");
const errorMessage = document.getElementById("errorMessage");
const confirmation = document.getElementById("confirmation");
const visitDate = document.getElementById("visitDate");
const closeButton = document.getElementById("closeConfirmation");
const homeButton = document.getElementById("backHome");

let previousFocus;

const capacities = {
    "Window Table": 2,
    "Lounge Corner": 4,
    "Gathering Table": 6
};

function localDate() {
    const now = new Date();

    return new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];
}

visitDate.min = localDate();

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    confirmation.hidden = true;
}

function closePopup() {
    confirmation.hidden = true;
    document.body.classList.remove("modal-open");

    if (previousFocus) {
        previousFocus.focus();
    }
}

closeButton.addEventListener("click", closePopup);

homeButton.addEventListener("click", () => {
    closePopup();

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
});

confirmation.addEventListener("click", event => {
    if (event.target === confirmation) {
        closePopup();
    }
});

document.addEventListener("keydown", event => {
    if (confirmation.hidden) return;

    if (event.key === "Escape") {
        closePopup();
    }

    if (event.key === "Tab") {
        if (event.shiftKey && document.activeElement === closeButton) {
            event.preventDefault();
            homeButton.focus();
        } else if (!event.shiftKey && document.activeElement === homeButton) {
            event.preventDefault();
            closeButton.focus();
        }
    }
});

form.addEventListener("input", () => {
    confirmation.hidden = true;
});

form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = visitDate.value;
    const time = document.getElementById("timeSlot").value;
    const guests = Number(document.getElementById("guests").value);
    const space = document.getElementById("space").value;
    const requests = document.getElementById("requests").value.trim();

    const start = new Date(date + "T" + time + ":00");

    if (!name) {
        showError("Please enter your full name.");
        return;
    }

    if (Number.isNaN(start.getTime()) || start <= new Date()) {
        showError("Please choose a date and time that have not passed.");
        return;
    }

    if (!Number.isInteger(guests) || guests < 1 || guests > 6) {
        showError(
            "Café Hour reservations allow 1 to 6 guests. " +
            "Please adjust the guest count."
        );
        return;
    }

    if (guests > capacities[space]) {
        showError(
            `${space} seats up to ${capacities[space]} guests. ` +
            "Please choose a larger space or reduce the guest count."
        );
        return;
    }

    const dateText = start.toLocaleDateString("en-PH", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    const slot = document.getElementById("timeSlot");

    errorMessage.textContent = "";
    errorMessage.hidden = true;

    document.getElementById("summaryGreeting").textContent =
        `Thank you, ${name}. Here are the details of your planned visit.`;

    document.getElementById("summaryDate").textContent = dateText;

    document.getElementById("summaryTime").textContent =
        slot.options[slot.selectedIndex].text;

    document.getElementById("summaryGuests").textContent =
        guests + (guests === 1 ? " guest" : " guests");

    document.getElementById("summarySpace").textContent = space;
    document.getElementById("summaryEmail").textContent = email;

    document.getElementById("summaryRequests").textContent =
        requests || "None";

    previousFocus = document.activeElement;
    confirmation.hidden = false;
    document.body.classList.add("modal-open");
    closeButton.focus();
});
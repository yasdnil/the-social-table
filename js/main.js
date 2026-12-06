
const eventList = document.querySelector("#eventList");
const params = new URLSearchParams(window.location.search);
const selectedEvent = events.find(item => item.id === Number(params.get("id")));

// Display event cards
function renderEvents() {
    for (const event of events) {
        eventList.innerHTML += `
            <div class="col-12 md:col-6 lg:col-3">
                <article class="card event-card">
                    <div class="event-photo">
                        <img src="${event.image}" alt="${event.title}">
                        <p class="event-date">${event.date}</p>
                    </div>
                    <div class="event-info">
                        <span class="event-category">${event.category}</span>
                        <button type="button" class="save-btn"
                            data-id="${event.id}"
                            aria-label="Save ${event.title}"
                            aria-pressed="false">
                            <img src="images/heart.png" alt="">
                        </button>
                        <h3>${event.title}</h3>
                        <p>${event.description}</p>
                        <a href="detail.html?id=${event.id}"
                            class="btn-solid theme-primary">
                            Uncover more →
                        </a>
                    </div>
                </article>
            </div>
        `;
    }
}

if (eventList) {
    renderEvents();
}

const themeToggle = document.querySelector("#themeToggle");
const themeText = document.querySelector("#themeText");
const root = document.documentElement;

// Apply light or dark mode
function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    themeText.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-pressed", theme === "dark");
}

applyTheme(localStorage.getItem("theme") || "light");

// Change and remember the theme
themeToggle.addEventListener("click", () => {
    const theme = root.getAttribute("data-bs-theme") === "dark"
        ? "light" : "dark";

    applyTheme(theme);
    localStorage.setItem("theme", theme);
});

const saveButtons = document.querySelectorAll(".save-btn");
const savedCount = document.querySelector("#savedCount");
const filterCount = document.querySelector("#filterCount");
const savedToggle = document.querySelector("#savedToggle");
const savedFilter = document.querySelector("#savedFilter");
const noSaved = document.querySelector("#noSaved");

let savedEvents = JSON.parse(localStorage.getItem("savedEvents")) || [];
let showSavedOnly = params.get("saved") === "true";

// Update both saved counters
function updateSavedCount() {
    savedCount.textContent = savedEvents.length;

    if (filterCount) {
        filterCount.textContent = savedEvents.length;
    }
}

// Update the save button
function updateSaveButton(button) {
    const eventId = Number(button.dataset.id);
    const event = events.find(item => item.id === eventId);
    const isSaved = savedEvents.includes(eventId);

    button.classList.toggle("is-saved", isSaved);
    button.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
        button.textContent = "♥";
        button.setAttribute("aria-label", "Remove " + event.title);
    } else {
        button.innerHTML = '<img src="images/heart.png" alt="">';
        button.setAttribute("aria-label", "Save " + event.title);
    }
}

// Show all events or saved events
function filterSavedEvents() {
    for (const button of saveButtons) {
        const eventId = Number(button.dataset.id);
        button.closest(".col-12").hidden =
            showSavedOnly && !savedEvents.includes(eventId);
    }

    if (noSaved) {
        noSaved.hidden = !showSavedOnly || savedEvents.length > 0;
    }

    savedToggle.setAttribute("aria-pressed", showSavedOnly);

    if (savedFilter) {
        savedFilter.setAttribute("aria-pressed", showSavedOnly);
    }
}

for (const button of saveButtons) {
    updateSaveButton(button);

    // Save or remove an event
    button.addEventListener("click", () => {
        const eventId = Number(button.dataset.id);

        if (savedEvents.includes(eventId)) {
            savedEvents = savedEvents.filter(id => id !== eventId);
        } else {
            savedEvents.push(eventId);
        }

        localStorage.setItem("savedEvents", JSON.stringify(savedEvents));
        updateSaveButton(button);
        updateSavedCount();
        filterSavedEvents();
    });
}

// Switch the saved events filter
function toggleSavedEvents() {
    showSavedOnly = !showSavedOnly;
    filterSavedEvents();
}

savedToggle.addEventListener("click", () => {
    if (eventList) {
        toggleSavedEvents();
        document.querySelector("#events").scrollIntoView();
    } else {
        window.location.href = "index.html?saved=true#events";
    }
});

if (savedFilter) {
    savedFilter.addEventListener("click", toggleSavedEvents);
}

updateSavedCount();

if (eventList) {
    filterSavedEvents();
}

const eventTitle = document.querySelector("#eventTitle");

if (eventTitle) {
    if (selectedEvent) {
        eventTitle.textContent = selectedEvent.title;
        document.querySelector("#eventDescription").textContent = selectedEvent.description;
        document.querySelector("#eventOverview").textContent = selectedEvent.description;
        document.querySelector("#detailImage").src = selectedEvent.image;
        document.querySelector("#detailImage").alt = selectedEvent.title;
        document.querySelector("#detailDate").textContent = selectedEvent.date;
        document.querySelector("#detailCategory").textContent = selectedEvent.category;
        document.querySelector("#detailLocation").textContent = selectedEvent.location;
        document.querySelector("#registerLink").href = "contact.html?id=" + selectedEvent.id;

        document.title = selectedEvent.title + " | The Social Table";
    } else {
        eventTitle.textContent = "Event not found";
    }
}

const readMoreBtn = document.querySelector("#readMoreBtn");
const moreText = document.querySelector("#moreText");

if (readMoreBtn) {
    // Show or hide more information
    readMoreBtn.addEventListener("click", () => {
        moreText.hidden = !moreText.hidden;
        readMoreBtn.textContent = moreText.hidden ? "Read more" : "Show less";
        readMoreBtn.setAttribute("aria-expanded", !moreText.hidden);
    });
}

const contactForm = document.querySelector("#contactForm");
const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

// Update the character counter
function updateCharCount() {
    charCount.textContent = message.value.length + " / 500 characters";
}

if (contactForm) {
    if (selectedEvent) {
        document.querySelector("#topic").value = "registration";
        message.value = "I would like to register for " + selectedEvent.title + ".";
    }

    updateCharCount();
    message.addEventListener("input", updateCharCount);

    // Display a form confirmation
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const firstName = document.querySelector("#firstName");
        const confirmBox = document.querySelector("#confirmBox");

        confirmBox.textContent = "Thank you, " + firstName.value +
            "! Your form has been completed. No message has been sent.";

        contactForm.reset();
        updateCharCount();
    });
}


const eventList = document.querySelector("#eventList");
// Display event cards from the events array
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

// Apply the selected colour mode
function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);

    if (themeToggle) {
        themeText.textContent =
            theme === "dark" ? "Light mode" : "Dark mode";

        themeToggle.setAttribute("aria-pressed", theme === "dark");
    }
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
    // Change and remember the colour mode
    themeToggle.addEventListener("click", () => {
        const goDark = root.getAttribute("data-bs-theme") !== "dark";
        const theme = goDark ? "dark" : "light";

        applyTheme(theme);
        localStorage.setItem("theme", theme);
    });
}


const saveButtons = document.querySelectorAll(".save-btn");
const savedCount = document.querySelector("#savedCount");

let savedEvents = JSON.parse(localStorage.getItem("savedEvents")) || [];

// Update the saved events counter
function updateSavedCount() {
    if (savedCount) {
        savedCount.textContent = savedEvents.length;
    }
}

// Update the appearance of a save button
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

for (const button of saveButtons) {
    updateSaveButton(button);

    // Save or remove the selected event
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
    });
}

updateSavedCount();

const eventTitle = document.querySelector("#eventTitle");

// Display the selected event on the detail page
function showEventDetails() {
    const params = new URLSearchParams(window.location.search);
    const eventId = Number(params.get("id"));
    const event = events.find(item => item.id === eventId);

    if (event) {
        eventTitle.textContent = event.title;

        document.querySelector("#eventDescription").textContent =
            event.description;

        document.querySelector("#eventOverview").textContent =
            event.description;

        document.querySelector("#detailImage").src = event.image;
        document.querySelector("#detailImage").alt = event.title;

        document.querySelector("#detailDate").textContent = event.date;

        document.querySelector("#detailCategory").textContent =
            event.category;

        document.querySelector("#detailLocation").textContent =
            event.location || "Contact us for location details";

        document.querySelector("#registerLink").href =
            "contact.html?id=" + event.id;

        document.title = event.title + " | The Social Table";
    } else {
        eventTitle.textContent = "Event not found";
    }
}

if (eventTitle) {
    showEventDetails();
}
const readMoreBtn = document.querySelector("#readMoreBtn");
const moreText = document.querySelector("#moreText");

if (readMoreBtn) {
    // Show or hide the additional event information
    readMoreBtn.addEventListener("click", () => {
        moreText.hidden = !moreText.hidden;

        readMoreBtn.textContent =
            moreText.hidden ? "Read more" : "Show less";

        readMoreBtn.setAttribute("aria-expanded", !moreText.hidden);
    });
}
const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

if (message) {
    // Update the message character counter
    message.addEventListener("input", () => {
        charCount.textContent =
            message.value.length + " / 500 characters";
    });
}

const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    // Display confirmation after form submission
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const firstName = document.querySelector("#firstName");
        const confirmBox = document.querySelector("#confirmBox");

        confirmBox.textContent =
            "Thank you, " + firstName.value +
            "! Your form has been completed successfully.";

        contactForm.reset();
        charCount.textContent = "0 / 500 characters";
    });
}
const topic = document.querySelector("#topic");

if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const eventId = Number(params.get("id"));
    const event = events.find(item => item.id === eventId);

    if (event) {
        topic.value = "registration";
        message.value = "I would like to register for " + event.title + ".";
        charCount.textContent =
            message.value.length + " / 500 characters";
    }
}
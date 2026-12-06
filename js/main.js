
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

if (themeToggle) {

    themeToggle.addEventListener("click", () => {
        const root = document.documentElement;
        const goDark = root.getAttribute("data-bs-theme") !== "dark";

        root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
        themeText.textContent = goDark ? "Light mode" : "Dark mode";
        themeToggle.setAttribute("aria-pressed", goDark);
    });
}
const saveButtons = document.querySelectorAll(".save-btn");
const savedCount = document.querySelector("#savedCount");
let saved = 0;

for (const button of saveButtons) {

    button.addEventListener("click", () => {
        const isSaved = button.classList.toggle("is-saved");

        button.setAttribute("aria-pressed", isSaved);

        const eventId = Number(button.dataset.id);
        const event = events.find(item => item.id === eventId);

        if (isSaved) {
            saved = saved + 1;
            button.textContent = "♥";
            button.setAttribute("aria-label", "Remove " + event.title);
        } else {
            saved = saved - 1;
            button.innerHTML = '<img src="images/heart.png" alt="">';
            button.setAttribute("aria-label", "Save " + event.title);
        }

        savedCount.textContent = saved;
    });
}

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
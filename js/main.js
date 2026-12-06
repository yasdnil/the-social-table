
const eventList = document.querySelector("#eventList");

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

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

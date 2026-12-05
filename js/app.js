
const events = [
    {
        title: "AI & Machine Learning Summit",
        category: "Technology",
        date: "2026-12-15",
        location: "Agadir, Morocco",
        icon: "🤖",
        color: "#eee8ff",
        description: "Discover the future of artificial intelligence."
    },
    {
        title: "Summer Music Festival",
        category: "Music",
        date: "2026-12-20",
        location: "Casablanca, Morocco",
        icon: "🎵",
        color: "#ffe8ed",
        description: "Enjoy an unforgettable live music experience."
    },
    {
        title: "Startup Networking Day",
        category: "Business",
        date: "2026-12-22",
        location: "Rabat, Morocco",
        icon: "🚀",
        color: "#e4f5ff",
        description: "Meet entrepreneurs and discover new opportunities."
    },
    {
        title: "Digital Art Exhibition",
        category: "Art",
        date: "2026-12-25",
        location: "Marrakech, Morocco",
        icon: "🎨",
        color: "#fff0dc",
        description: "Explore creativity through digital art."
    },
    {
        title: "Web Development Workshop",
        category: "Technology",
        date: "2026-12-28",
        location: "Agadir, Morocco",
        icon: "💻",
        color: "#e3f5ed",
        description: "Learn modern web development techniques."
    },
    {
        title: "Business Innovation Forum",
        category: "Business",
        date: "2027-01-05",
        location: "Casablanca, Morocco",
        icon: "💡",
        color: "#fce8ff",
        description: "Explore innovation and business transformation."
    }
];

const container = document.getElementById("eventsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const noEvents = document.getElementById("noEvents");

function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function displayEvents(eventList) {
    container.innerHTML = "";

    noEvents.hidden = eventList.length !== 0;

    eventList.forEach(event => {
        const card = document.createElement("article");
        card.className = "event-card";

        const banner = document.createElement("div");
        banner.className = "event-banner";
        banner.style.backgroundColor = event.color;
        banner.textContent = event.icon;

        const info = document.createElement("div");
        info.className = "event-info";

        const category = document.createElement("span");
        category.className = "event-category";
        category.textContent = event.category.toUpperCase();

        const title = document.createElement("h3");
        title.textContent = event.title;

        const description = document.createElement("p");
        description.textContent = event.description;

        const date = document.createElement("p");
        date.className = "event-date";
        date.textContent = "📅 " + formatDate(event.date);

        const location = document.createElement("p");
        location.textContent = "📍 " + event.location;

        info.append(category, title, description, date, location);
        card.append(banner, info);
        container.appendChild(card);
    });
}

function filterEvents() {
    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filtered = events.filter(event => {
        const matchesSearch =
            event.title.toLowerCase().includes(search) ||
            event.location.toLowerCase().includes(search) ||
            event.description.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || event.category === category;

        return matchesSearch && matchesCategory;
    });

    displayEvents(filtered);
}

searchInput.addEventListener("input", filterEvents);
categoryFilter.addEventListener("change", filterEvents);

// Initial display
displayEvents(events);

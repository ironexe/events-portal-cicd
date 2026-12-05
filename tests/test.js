
const assert = require("node:assert");

// Sample events (same structure as the events in app.js)
const events = [
    {
        title: "AI & Machine Learning Summit",
        category: "Technology",
        date: "2026-12-15",
        location: "Agadir"
    },
    {
        title: "Web Development Workshop",
        category: "Technology",
        date: "2026-12-20",
        location: "Casablanca"
    },
    {
        title: "Music Festival",
        category: "Music",
        date: "2026-12-22",
        location: "Marrakech"
    }
];

// Test 1: Events list is not empty
assert.ok(events.length > 0, "Events list should not be empty");

// Test 2: Every event has a title
assert.ok(
    events.every(event => event.title && event.title.trim() !== ""),
    "Every event should have a title"
);

// Test 3: Every event has a valid category
const validCategories = ["Technology", "Music", "Business", "Art"];

assert.ok(
    events.every(event => validCategories.includes(event.category)),
    "Every event should have a valid category"
);

// Test 4: Every event has a valid date
assert.ok(
    events.every(event => !Number.isNaN(Date.parse(event.date))),
    "Every event should have a valid date"
);

// Test 5: Technology filter works
const technologyEvents = events.filter(
    event => event.category === "Technology"
);

assert.strictEqual(
    technologyEvents.length,
    2,
    "Technology filter should return two events"
);

console.log("All 5 tests passed successfully!");

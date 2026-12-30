const searchForm = document.getElementById("searchForm");
const destinationInput = document.getElementById("destinationInput");
const searchMessage = document.getElementById("searchMessage");

searchForm.addEventListener("submit", function (event) {
event.preventDefault();

const destination = destinationInput.value.trim();

if (!destination) {
    searchMessage.textContent = "Please enter a destination.";
    return;
}

window.location.href =
    "destinations.html?search=" + encodeURIComponent(destination);

});
const userName = localStorage.getItem("travelGoUser");

if (userName) {
    document.getElementById("welcomeUser").textContent =
        "Welcome, " + userName + "!";
}
javascript
const searchForm = document.getElementById("searchForm");

if (searchForm) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const date = document.getElementById("date").value;
    const results = document.getElementById("busResults");

    if (!from || !to || !date) {
      results.textContent = "Please enter all journey details.";
      return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
      results.textContent =
        "Source and destination must be different.";
      return;
    }

    const buses = [
      {
        operator: "TravelGo Express",
        type: "AC Sleeper",
        departure: "08:00 AM",
        arrival: "02:00 PM",
        fare: 650,
        seats: 18
      },
      {
        operator: "Royal Travels",
        type: "AC Seater",
        departure: "10:30 AM",
        arrival: "04:30 PM",
        fare: 500,
        seats: 24
      },
      {
        operator: "Star Bus Service",
        type: "Non-AC Sleeper",
        departure: "09:00 PM",
        arrival: "05:00 AM",
        fare: 800,
        seats: 12
      }
    ];

    results.replaceChildren();

    const heading = document.createElement("p");
    heading.textContent =
      `Demo results: ${from} → ${to} | ${date}`;
    results.appendChild(heading);

    buses.forEach(function (bus) {
      const card = document.createElement("div");
      card.className = "bus-card";

      const title = document.createElement("h3");
      title.textContent = bus.operator;

      const details = document.createElement("p");
      details.textContent =
        `${bus.type} | ${bus.departure} - ${bus.arrival}`;

      const fare = document.createElement("p");
      fare.textContent = `Fare: ₹${bus.fare}`;

      const seats = document.createElement("p");
      seats.textContent = `Demo seats available: ${bus.seats}`;

      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Select Bus";
      button.addEventListener("click", function () {
        alert("Demo only: No real booking has been made.");
      });

      card.append(title, details, fare, seats, button);
      results.appendChild(card);
    });
  });
}

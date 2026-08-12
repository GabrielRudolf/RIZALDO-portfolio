let studentName = prompt("Welcome! Please enter your name:");

if (studentName === null || studentName.trim() === "") {
    studentName = "Gabriel";
}

function showWelcomeMessage() {
    alert("Welcome " + studentName + "!");
}

document.getElementById("welcomeButton").addEventListener("click", showWelcomeMessage);

function displayDate() {
    const today = new Date();

    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("currentDate").textContent =
        today.toLocaleDateString("en-US", dateOptions);
}

displayDate();

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    const period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;

    if (hours === 0) {
        hours = 12;
    }

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("digitalClock").textContent =
        hours + ":" + minutes + ":" + seconds + " " + period;
}

updateClock();

setInterval(updateClock, 1000);

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});

const aboutButton = document.getElementById("aboutButton");
const aboutLayout = document.querySelector(".about-layout");

aboutButton.addEventListener("click", function () {

    if (aboutLayout.style.display === "none") {
        aboutLayout.style.display = "grid";
        aboutButton.textContent = "Hide About Me";
    } else {
        aboutLayout.style.display = "none";
        aboutButton.textContent = "Show About Me";
    }

});

const quotes = [
    "Success comes from consistent effort.",
    "Every expert was once a beginner.",
    "Keep learning and keep improving.",
    "Small progress is still progress.",
    "Believe in yourself and your abilities.",
    "Your effort today builds your future."
];

function displayRandomQuote() {

    const randomNumber = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").textContent =
        '"' + quotes[randomNumber] + '"';
}

displayRandomQuote();

let clickCount = 0;

const counterButton = document.getElementById("counterButton");
const counterDisplay = document.getElementById("counter");

counterButton.addEventListener("click", function () {

    clickCount++;

    counterDisplay.textContent = clickCount;

    if (clickCount === 1) {
        counterButton.textContent = "Clicked 1 Time";
    } else {
        counterButton.textContent =
            "Clicked " + clickCount + " Times";
    }

});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (fullname === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Thank you, " + fullname + "! Your message has been submitted.");

    contactForm.reset();

});
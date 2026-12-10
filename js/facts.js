// Array of fun facts about cats
const catFacts = [
    "Cats spend around 12–16 hours sleeping each day!",
    "A group of cats is sometimes called a clowder.",
    "Cats use their whiskers to help sense their surroundings.",
    "Most cats have five toes on their front paws.",
    "Cats can rotate their ears independently.",
    "A cat's nose print is unique, much like a human fingerprint.",
    "Cats communicate with each other through body language and scent."
];

// Find the HTML elements
const catFact = document.getElementById("cat-fact");
const factButton = document.getElementById("fact-button");

// Function to display a random fact
function showRandomFact() {

    const randomIndex = Math.floor(Math.random() * catFacts.length);

    catFact.textContent = catFacts[randomIndex];

}

// Listen for button clicks
factButton.addEventListener("click", showRandomFact);
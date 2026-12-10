
// Store information about each cat personality
const catPersonalities = {
    sleepy: {
        name: "The Sleepy Cat 💤",
        description: "You're relaxed, cozy, and love taking things at your own pace. You appreciate quiet moments and a comfortable place to unwind!"
    },

    curious: {
        name: "The Curious Cat 🔎",
        description: "You're adventurous, observant, and always interested in discovering something new. You love exploring the world around you!"
    },

    social: {
        name: "The Social Cat 💕",
        description: "You're friendly, affectionate, and enjoy spending time with others. You bring warmth and energy wherever you go!"
    }
};


// Find the quiz form and result area
const quizForm = document.getElementById("cat-quiz");
const quizResult = document.getElementById("quiz-result");


// Check if a previous quiz result exists
const savedResult = localStorage.getItem("catResult");

if (savedResult) {
    const previousResult = JSON.parse(savedResult);

    quizResult.innerHTML = `
        <h2>Your Previous Result: ${previousResult.name}</h2>
        <p>${previousResult.description}</p>
    `;
}


// Listen for the quiz submission
quizForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Count the personality answers
    const scores = {
        sleepy: 0,
        curious: 0,
        social: 0
    };

    // Go through each question
    const answers = new FormData(quizForm);

    for (let answer of answers.values()) {
        scores[answer]++;
    }

    // Find the personality with the highest score
    let winningPersonality = "sleepy";

    if (scores.curious > scores[winningPersonality]) {
        winningPersonality = "curious";
    }

    if (scores.social > scores[winningPersonality]) {
        winningPersonality = "social";
    }

    // Display the personality result
    const result = catPersonalities[winningPersonality];

    quizResult.innerHTML = `
        <h2>${result.name}</h2>
        <p>${result.description}</p>
    `;

    // Save the result in localStorage
    localStorage.setItem("catResult", JSON.stringify(result));

});

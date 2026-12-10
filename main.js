 
/* ============================================================
   Week 7 — Random Joke Generator
   ============================================================ */

// API endpoint
const JOKE_URL = "https://official-joke-api.appspot.com/random_joke";

// Select HTML elements
const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");
const newJokeBtn = document.getElementById("new-joke");


/* ------------------------------------------------------------
   Task 1 + Task 5: Fetch Joke
   ------------------------------------------------------------ */

async function fetchJoke() {

    // Show loading message
    setupEl.textContent = "Loading...";
    punchlineEl.textContent = "";

    // Disable button while loading
    newJokeBtn.disabled = true;

    try {

        // Send GET request to API
        const response = await fetch(JOKE_URL);

        // Check API response
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert response into JavaScript object
        const joke = await response.json();

        // Display joke on the page
        displayJoke(joke);

        // Log joke data
        console.log("Joke loaded successfully:", joke);

    } catch (error) {

        // Handle errors
        console.error("API Error:", error);

        setupEl.textContent = "Couldn't load a joke";
        punchlineEl.textContent = "";

    } finally {

        // Enable button again
        newJokeBtn.disabled = false;

    }
}


/* ------------------------------------------------------------
   Task 2: Display Joke
   ------------------------------------------------------------ */

function displayJoke(joke) {

    setupEl.textContent = joke.setup;

    punchlineEl.textContent = joke.punchline;

}


/* ------------------------------------------------------------
   Task 4: New Joke Button
   ------------------------------------------------------------ */

newJokeBtn.addEventListener("click", function() {

    fetchJoke();

});


/* ------------------------------------------------------------
   Task 3: Load Joke When Page Opens
   ------------------------------------------------------------ */

fetchJoke();

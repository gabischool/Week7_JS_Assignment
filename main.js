/* ============================================================
   Week 7 — Random Joke Generator
   ============================================================ */

// The API endpoint that returns a random joke
const JOKE_URL = "https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode";
// Grab the elements where the joke will go
const setupEl = document.querySelector("#setup");
const punchlineEl = document.querySelector("#punchline");
const newJokeBtn = document.querySelector("#new-joke");

/* ------------------------------------------------------------
   Task 1 + Task 5: fetchJoke()
   ------------------------------------------------------------ */

async function fetchJoke() {
    // Show a loading message while waiting for the data
    setupEl.textContent = "Loading...";
    punchlineEl.textContent = "";

    try {
        // Fetch data from the API
        const response = await fetch(JOKE_URL);

        // Check if the request was successful
        if (!response.ok) {
            throw new Error("Failed to fetch joke");
        }

        // Convert the response into a JavaScript object
        const joke = await response.json();

        // Display the joke on the page
        displayJoke(joke);

        return joke;
    } catch (error) {
        console.error(error);
        setupEl.textContent = "Couldn't load a joke";
        punchlineEl.textContent = "";
    }
}

/* ------------------------------------------------------------
   Task 2: displayJoke(joke)
   ------------------------------------------------------------ */

function displayJoke(joke) {
    setupEl.textContent = joke.setup;
    punchlineEl.textContent = joke.punchline;
}

/* ------------------------------------------------------------
   Task 4: Load a new joke when the button is clicked
   ------------------------------------------------------------ */

newJokeBtn.addEventListener("click", function() {
    fetchJoke();
});

/* ------------------------------------------------------------
   Task 3: Load a joke when the page opens
   ------------------------------------------------------------ */

fetchJoke();
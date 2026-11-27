// Motivational Quotes Collection
const quotes = [
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Unknown"
    },
    {
        text: "Success is not final, failure is not fatal.",
        author: "Winston Churchill"
    },
    {
        text: "Do something today that your future self will thank you for.",
        author: "Sean Patrick Flanery"
    },
    {
        text: "Your limitation—it's only your imagination.",
        author: "Unknown"
    },
    {
        text: "Push yourself, because no one else is going to do it for you.",
        author: "Unknown"
    },
    {
        text: "The harder you work, the luckier you get.",
        author: "Gary Player"
    },
    {
        text: "Stay hungry, stay foolish.",
        author: "Steve Jobs"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    }
];

// HTML Elements
const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");

const newQuoteBtn = document.getElementById("new-quote");
const copyQuoteBtn = document.getElementById("copy-quote");
const favoriteQuoteBtn = document.getElementById("favorite-quote");

const favoritesList = document.getElementById("favorites-list");

// Current Quote
let currentQuote = quotes[0];

// Load Favourite Quotes
let favorites = JSON.parse(
    localStorage.getItem("favoriteQuotes")
) || [];

// Display Quote
function displayQuote(quote) {
    currentQuote = quote;

    quoteElement.textContent = quote.text;
    authorElement.textContent = "— " + quote.author;

    updateFavoriteButton();
}

// Generate Random Quote
function generateQuote() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (
        quotes.length > 1 &&
        quotes[randomIndex].text === currentQuote.text
    );

    displayQuote(quotes[randomIndex]);
}

// Update Favourite Button
function updateFavoriteButton() {
    const isFavorite = favorites.some(
        item => item.text === currentQuote.text
    );

    favoriteQuoteBtn.textContent =
        isFavorite ? "❤️ Favorited" : "♡ Favourite";
}

// Save Favourite Quotes
function saveFavorites() {
    localStorage.setItem(
        "favoriteQuotes",
        JSON.stringify(favorites)
    );
}

// Display Favourite Quotes
function displayFavorites() {

    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        favoritesList.innerHTML =
            '<p class="empty-message">No favourite quotes yet.</p>';
        return;
    }

    favorites.forEach((quote, index) => {

        const item = document.createElement("div");
        item.className = "favorite-item";

        const text = document.createElement("p");
        text.textContent = '"' + quote.text + '"';

        const author = document.createElement("p");
        author.textContent = "— " + quote.author;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove Favourite";

        removeBtn.addEventListener("click", function () {

            favorites.splice(index, 1);

            saveFavorites();
            displayFavorites();
            updateFavoriteButton();

        });

        item.appendChild(text);
        item.appendChild(author);
        item.appendChild(removeBtn);

        favoritesList.appendChild(item);
    });
}

// New Quote Button
newQuoteBtn.addEventListener("click", generateQuote);

// Copy Quote Button
copyQuoteBtn.addEventListener("click", async function () {

    const textToCopy =
        '"' + currentQuote.text + '" — ' + currentQuote.author;

    try {
        await navigator.clipboard.writeText(textToCopy);

        copyQuoteBtn.textContent = "Copied!";

        setTimeout(() => {
            copyQuoteBtn.textContent = "Copy Quote";
        }, 1500);

    } catch (error) {
        alert("Unable to copy. Please check browser permissions.");
    }
});

// Favourite Quote Button
favoriteQuoteBtn.addEventListener("click", function () {

    const existingIndex = favorites.findIndex(
        item => item.text === currentQuote.text
    );

    if (existingIndex !== -1) {

        favorites.splice(existingIndex, 1);

    } else {

        favorites.push(currentQuote);

    }

    saveFavorites();
    displayFavorites();
    updateFavoriteButton();
});

// Initial Application Setup
displayQuote(currentQuote);
displayFavorites();
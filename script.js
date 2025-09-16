const API_KEY = "c4e2da2dd9a8444ab56f110aa32b7642";
const topHeadlinesUrl = "https://newsapi.org/v2/top-headlines";

// DOM Elements
const loader = document.getElementById("loader");
const cardsContainer = document.getElementById("cards-container");
const searchButton = document.getElementById("search-button");
const searchText = document.getElementById("search-text");
const categorySelect = document.getElementById("category-select");
const darkModeToggle = document.getElementById("dark-mode-toggle");
const viewFavoritesBtn = document.getElementById("view-favorites");
const startButton = document.getElementById("start-button");
const homeSection = document.getElementById("home-section");
const navBar = document.getElementById("nav-bar");
const newsSection = document.getElementById("news-section");

// State variables
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let showingFavorites = false;
let currentUser = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in (handled by PHP)
    checkSession();
    
    // Event listeners
    startButton.addEventListener("click", startApp);
    searchButton.addEventListener("click", handleSearch);
    categorySelect.addEventListener("change", fetchNews);
    darkModeToggle.addEventListener("click", toggleDarkMode);
    viewFavoritesBtn.addEventListener("click", viewFavorites);
    
    // Enable Enter key for search
    searchText.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleSearch();
    });
});

function checkSession() {
    // This function is just a placeholder since authentication is handled by PHP
    // In a real app, you might want to make an AJAX call to verify session
    console.log("Session check performed by PHP");
}

function startApp() {
    homeSection.classList.add("hidden");
    navBar.classList.remove("hidden");
    newsSection.classList.remove("hidden");
    fetchNews();
}

async function fetchNews() {
    if (showingFavorites) return;
    
    loader.classList.remove("hidden");
    cardsContainer.innerHTML = "";

    const category = categorySelect.value;
    const url = `${topHeadlinesUrl}?category=${category}&language=en&apiKey=${API_KEY}`;

    try {
        const res = await fetch(url);
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        
        if (!data.articles || data.articles.length === 0) {
            showMessage("No news found for your selection.");
        } else {
            bindData(data.articles);
        }
    } catch (error) {
        console.error("Fetch error:", error);
        showMessage("Error fetching news. Try again later.");
    } finally {
        loader.classList.add("hidden");
    }
}

function bindData(articles) {
    cardsContainer.innerHTML = "";
    const newsCardTemplate = document.getElementById("template-news-card");

    articles.forEach((article) => {
        if (!article.urlToImage) return;
        const cardClone = newsCardTemplate.content.cloneNode(true);
        fillDataInCard(cardClone, article);
        cardsContainer.appendChild(cardClone);
    });

    if (showingFavorites) {
        addBackButton();
    } else {
        removeBackButton();
    }
}

function fillDataInCard(cardClone, article) {
    const newsImg = cardClone.querySelector("#news-img");
    const newsTitle = cardClone.querySelector("#news-title");
    const newsSource = cardClone.querySelector("#news-source");
    const newsDesc = cardClone.querySelector("#news-desc");
    const favoriteBtn = cardClone.querySelector(".favorite-btn");

    newsImg.src = article.urlToImage || "https://via.placeholder.com/400x200?text=No+Image";
    newsTitle.textContent = article.title;
    newsDesc.textContent = article.description || "Description not available";

    const date = new Date(article.publishedAt).toLocaleString("en-US", {
        timeZone: "Asia/Kolkata",
    });

    newsSource.textContent = `${article.source?.name || "Unknown"} · ${date}`;

    cardClone.querySelector(".card").addEventListener("click", () => {
        window.open(article.url, "_blank");
    });

    favoriteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(article);
        favoriteBtn.innerHTML = isFavorite(article) ? "✅ Saved" : "⭐ Save";
        showToast(isFavorite(article) ? "Article Saved!" : "Article Removed!");
    });

    if (isFavorite(article)) {
        favoriteBtn.innerHTML = "✅ Saved";
    }
}

function toggleFavorite(article) {
    const index = favorites.findIndex((fav) => fav.url === article.url);
    if (index >= 0) {
        favorites.splice(index, 1);
    } else {
        favorites.push(article);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

function isFavorite(article) {
    return favorites.some((fav) => fav.url === article.url);
}

function handleSearch() {
    const query = searchText.value.trim();
    if (!query) {
        showToast("Please enter a search term");
        return;
    }
    fetchNewsBySearch(query);
}

async function fetchNewsBySearch(query) {
    loader.classList.remove("hidden");
    cardsContainer.innerHTML = "";
    showingFavorites = false;
    removeBackButton();

    const url = `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&apiKey=${API_KEY}`;

    try {
        const res = await fetch(url);
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        
        if (!data.articles || data.articles.length === 0) {
            showMessage("No news found for your search.");
        } else {
            bindData(data.articles);
        }
    } catch (error) {
        console.error("Search error:", error);
        showMessage("Error fetching search results. Try again later.");
    } finally {
        loader.classList.add("hidden");
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
    darkModeToggle.textContent = document.body.classList.contains("dark")
        ? "☀ Light Mode"
        : "🌙 Dark Mode";
}

function viewFavorites() {
    showingFavorites = true;
    if (favorites.length === 0) {
        showMessage("No saved articles.");
    } else {
        bindData(favorites);
    }
    addBackButton();
}

function addBackButton() {
    if (document.getElementById("back-to-news")) return;

    const backBtn = document.createElement("button");
    backBtn.id = "back-to-news";
    backBtn.className = "btn btn-outline-primary same-size-btn";
    backBtn.textContent = "⬅ Back";

    backBtn.onclick = () => {
        showingFavorites = false;
        fetchNews();
        removeBackButton();
    };

    const navbarLeft = document.querySelector(".d-flex.align-items-center.gap-3");
    navbarLeft.appendChild(backBtn);
}

function removeBackButton() {
    const backBtn = document.getElementById("back-to-news");
    if (backBtn) backBtn.remove();
}

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
}

function showMessage(message) {
    cardsContainer.innerHTML = `
        <div class="col-12 text-center py-5">
            <h2>${message}</h2>
        </div>
    `;
}
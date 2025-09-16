<?php
require_once 'auth_functions.php';

if (!isLoggedIn()) {
    header('Location: login.php');
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>News Aggregator</title>
    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <!-- Header Banner -->
    <header class="header-banner">
      <div class="banner-overlay">
        <h1>Welcome to News Aggregator</h1>
        <p class="lead">Stay updated with the latest news around the world!</p>
      </div>
      <img src="Group-100.jpg.webp" alt="News Banner" />
    </header>

    <!-- Home Section -->
    <section id="home-section" class="home-container">
      <div class="home-content">
        <div class="advantages-container">
          <div class="advantage-card">
            <div class="advantage-icon">📰</div>
            <h3>Multiple Sources</h3>
            <p>Get news from various publishers in one place</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">⏱️</div>
            <h3>Save Time</h3>
            <p>No need to visit multiple websites</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">🗂️</div>
            <h3>Organized</h3>
            <p>News categorized for easy browsing</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">⭐</div>
            <h3>Save Favorites</h3>
            <p>Bookmark articles to read later</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">🔍</div>
            <h3>Smart Search</h3>
            <p>Find exactly what you're looking for quickly</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">🌐</div>
            <h3>Global Coverage</h3>
            <p>Access international news from multiple countries</p>
          </div>
        </div>
        <button id="start-button" class="btn btn-primary btn-lg animate-bounce">
          Get Started
        </button>
      </div>
    </section>

    <!-- Navigation Bar -->
    <nav id="nav-bar" class="navbar navbar-expand-lg navbar-light bg-light hidden">
      <div class="container-fluid">
        <div class="d-flex align-items-center gap-3">
          <select id="category-select" class="form-select">
            <option value="general" selected>General</option>
            <option value="business">Business</option>
            <option value="entertainment">Entertainment</option>
            <option value="health">Health</option>
            <option value="science">Science</option>
            <option value="sports">Sports</option>
            <option value="technology">Technology</option>
          </select>
          <button id="dark-mode-toggle" class="btn btn-secondary same-size-btn">
            🌙 Dark Mode
          </button>
          <button id="view-favorites" class="btn btn-warning same-size-btn">
            ⭐ Favorites
          </button>
        </div>

        <div class="d-flex ms-auto gap-2">
          <span class="navbar-text me-3">
            Welcome, <?php echo htmlspecialchars($_SESSION['username']); ?>
          </span>
          <a href="logout.php" class="btn btn-outline-danger">Logout</a>
          <input
            id="search-text"
            class="form-control"
            type="search"
            placeholder="Search news..." />
          <button id="search-button" class="btn btn-primary">Search</button>
        </div>
      </div>
    </nav>

    <!-- Main News Section -->
    <main id="news-section" class="hidden fade">
      <div id="loader" class="loader hidden"></div>
      <div class="container my-4">
        <div class="row" id="cards-container"></div>
      </div>
    </main>

    <template id="template-news-card">
      <div class="col-md-4 my-3">
        <div class="card h-100 shadow-sm">
          <img
            src="https://via.placeholder.com/400x200"
            class="card-img-top"
            alt="news-image"
            id="news-img" />
          <div class="card-body d-flex flex-column">
            <h5 id="news-title" class="card-title">Title</h5>
            <p id="news-desc" class="card-text">Description</p>
            <h6 id="news-source" class="text-muted small mt-auto">
              Source · Date
            </h6>
            <button class="favorite-btn btn btn-outline-primary mt-2">
              ⭐ Save
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    <script src="script.js"></script>
    
    <!-- Footer -->
    <footer class="footer bg-light text-center py-3 mt-auto">
      <div class="container">
        <span class="text-muted">© 2025 News Aggregator. All rights reserved.</span>
      </div>
    </footer>
  </body>
</html>
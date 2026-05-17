// =========================
// CURRENT CATEGORY
// =========================

let currentCategory = "sports";

// =========================
// DOM ELEMENTS
// =========================

const cards = document.querySelectorAll(".card");

const newsContainer =
document.getElementById("news-container");

const skeletonContainer =
document.getElementById("skeleton-container");

const searchInput =
document.getElementById("searchInput");

const refreshBtn =
document.getElementById("refreshBtn");

const scrollTopBtn =
document.getElementById("scrollTopBtn");

const themeToggle =
document.getElementById("themeToggle");

// =========================
// API KEY
// =========================

const API_KEY =
"d7abf21254e374cbcfbd3b2afed6579a";

// =========================
// CATEGORY MAP
// =========================

const categoryMap = {

    india: "India news",

    sports: "sports",

    tech: "technology",

    business: "business",

    stocks: "stock market",

    breaking: "breaking news",

    global: "world news",

    facts: "interesting facts"

};

// =========================
// FETCH NEWS
// =========================

async function fetchNews(category){

    const query =
    categoryMap[category] || category;

    try{

        const response = await fetch(

            `https://gnews.io/api/v4/search?q=${query}&lang=en&max=10&token=${API_KEY}`

        );

        const data = await response.json();

        if(!data.articles){

            return [];
        }

        return data.articles;

    }

    catch(error){

        console.log("Error:", error);

        return [];
    }
}

// =========================
// CREATE NEWS CARD
// =========================

function createNewsCard(article){

    const card =
    document.createElement("div");

    card.className = "news-item";

    card.innerHTML = `

        <img
            src="${article.image || 'https://via.placeholder.com/500x300'}"
            class="news-img"
            alt="news image"
        >

        <div class="news-content">

            <h3>
                ${article.title}
            </h3>

            <p>
                ${article.description || "No description available."}
            </p>

            <a href="${article.url}" target="_blank">

                Read Full News →

            </a>

        </div>

    `;

    return card;
}

// =========================
// LOAD NEWS
// =========================

async function loadNews(category){

    // show skeleton

    skeletonContainer.style.display = "grid";

    newsContainer.style.display = "none";

    // fetch news

    const articles =
    await fetchNews(category);

    // clear old news

    newsContainer.innerHTML = "";

    // no news

    if(articles.length === 0){

        newsContainer.innerHTML = `

            <div class="error-box">

                ⚠️ Unable to load news.

                <br><br>

                API limit reached or internet issue.

            </div>

        `;

    }

    // add cards

    articles.forEach(article => {

        const newsCard =
        createNewsCard(article);

        newsContainer.appendChild(newsCard);

    });

    // hide skeleton

    skeletonContainer.style.display = "none";

    newsContainer.style.display = "grid";
}

// =========================
// CATEGORY BUTTONS
// =========================

cards.forEach(card => {

    card.addEventListener("click", () => {

        // remove active

        cards.forEach(c => {

            c.classList.remove("active");

        });

        // active class

        card.classList.add("active");

        // current category

        currentCategory =
        card.dataset.category;

        // load news

        loadNews(currentCategory);

    });

});

// =========================
// SEARCH NEWS
// =========================

searchInput.addEventListener("keyup", () => {

    const value =
    searchInput.value.toLowerCase();

    const allNews =
    document.querySelectorAll(".news-item");

    allNews.forEach(news => {

        const text =
        news.innerText.toLowerCase();

        if(text.includes(value)){

            news.style.display = "block";

        }

        else{

            news.style.display = "none";
        }

    });

});

// =========================
// REFRESH BUTTON
// =========================

refreshBtn.addEventListener("click", () => {

    refreshBtn.innerHTML = "⏳ Refreshing...";

    loadNews(currentCategory);

    setTimeout(() => {

        refreshBtn.innerHTML = "🔄 Refresh";

    }, 1000);

});

// =========================
// SPLASH SCREEN
// =========================

window.addEventListener("load", () => {

    const splash =
    document.getElementById("splash");

    setTimeout(() => {

        splash.style.opacity = "0";

        splash.style.visibility = "hidden";

    }, 2200);

});

// =========================
// SCROLL TO TOP
// =========================

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        scrollTopBtn.style.opacity = "1";

    }

    else{

        scrollTopBtn.style.opacity = "0";
    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// =========================
// DARK/LIGHT MODE
// =========================

let darkMode = true;

themeToggle.addEventListener("click", () => {

    if(darkMode){

        document.body.style.background =
        "#f1f5f9";

        document.body.style.color =
        "#0f172a";

        themeToggle.innerHTML = "☀️";

        darkMode = false;
    }

    else{

        document.body.style.background =
        "#020617";

        document.body.style.color =
        "white";

        themeToggle.innerHTML = "🌙";

        darkMode = true;
    }

});

// =========================
// INITIAL LOAD
// =========================

loadNews(currentCategory);
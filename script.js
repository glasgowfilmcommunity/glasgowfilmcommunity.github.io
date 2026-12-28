/* ==========================================
   GLASGOW FILM COMMUNITY
   SHARED WEBSITE NAVIGATION
   ========================================== */

(() => {

    const navigation = document.getElementById("navigation");

    if (!navigation) return;

    // Edit this list to change the navigation
    // across the entire website.

    const pages = [

        {
            title: "Home",
            url: "index.html"
        },

        {
            title: "What’s on",
            url: "events.html"
        },

        {
            title: "New here?",
            url: "new-here.html"
        },

        {
            title: "Community life",
            url: "community.html"
        },

        {
            title: "Community Guidelines",
            url: "community-guidelines.html"
        },

        {
            title: "Get in touch",
            url: "contact.html"
        }

    ];

    // Identify the current page.

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

    // Replace the existing navigation.

    navigation.replaceChildren();

    pages.forEach(page => {

        const link = document.createElement("a");

        link.href = page.url;
        link.textContent = page.title;

        // Highlight the current page.

        if (currentPage === page.url) {

            link.setAttribute("aria-current", "page");

        }

        navigation.appendChild(link);

    });

})();

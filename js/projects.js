/* ==========================================================================
   PROJECT LIST
   This is the one place that lists your projects. The project cards on the
   home page and the "previous / next project" links at the bottom of each
   project page are built from it.

   To add a project:
     1. Copy project-template.html to a new file, e.g. my-project.html,
        and fill in the text and images.
     2. Add one block below (copy an existing one). The order here is the
        order the cards appear on the home page.
     3. In the new page, set <body data-project="..."> to the same "id".
   ========================================================================== */

window.PROJECTS = [
    {
        id: "webshop",
        title: "Webshop Performance",
        category: "Data analysis",
        summary: "SQL and Power BI: a 3-page dashboard showing a bicycle webshop 15% over budget, driven by the US, Australia and a new accessories range.",
        image: "images/webshop.png",
        imageAlt: "Webshop performance dashboard",
        tools: ["SQL", "Power BI", "DAX"],
        url: "webshop.html"
    },
    {
        id: "houseprice",
        title: "House Price Prediction",
        category: "Machine learning",
        summary: "Python: compared five models on about 1,500 house sales. The best predicts prices with R² 0.93; quality, location and size drive the price.",
        image: "images/houseprice.png",
        imageAlt: "House price prediction project",
        tools: ["Python", "pandas", "scikit-learn"],
        url: "houseprice.html"
    },
    {
        id: "londonbike",
        title: "Bike-Sharing in London",
        category: "Data analysis",
        summary: "Python and Power BI: 17M London bike rentals showing commuter peaks and winter demand at half of summer, for fleet and staff planning.",
        image: "images/lbp.png",
        imageAlt: "London bike-sharing dashboard",
        tools: ["Python", "Power BI"],
        url: "londonbike.html"
    }
];

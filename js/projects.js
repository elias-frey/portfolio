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
        summary: "SQL and Power BI: cleaned a bicycle webshop's sales data and built a 3-page interactive dashboard covering performance, customers and products.",
        image: "images/webshop.png",
        imageAlt: "Webshop performance dashboard",
        tools: ["SQL", "Power BI", "DAX"],
        url: "webshop.html"
    },
    {
        id: "houseprice",
        title: "House Price Prediction",
        category: "Machine learning",
        summary: "Python: cleaned and explored data on about 1,500 house sales, then trained and compared models to predict prices and find what drives them.",
        image: "images/houseprice.png",
        imageAlt: "House price prediction project",
        tools: ["Python", "pandas", "scikit-learn"],
        url: "houseprice.html"
    },
    {
        id: "londonbike",
        title: "Bike-Sharing in London",
        category: "Data analysis",
        summary: "Python and Power BI: turned two years of London bike rentals into a dashboard showing seasonal, daily and weather patterns for fleet and staff planning.",
        image: "images/lbp.png",
        imageAlt: "London bike-sharing dashboard",
        tools: ["Python", "Power BI"],
        url: "londonbike.html"
    }
];

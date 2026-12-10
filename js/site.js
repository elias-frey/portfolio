/* ==========================================================================
   Shared site script
   - Draws the same navigation bar and footer on every page
   - Builds the project cards on the home page from js/projects.js
   - Adds "previous / next project" links on project pages
   - Copy-email button, image viewer and small scroll effects
   Contact details below are used everywhere, so change them only here.
   ========================================================================== */

(function () {
    "use strict";

    var SITE = {
        name: "Elias Frey",
        email: "frey.elias@hotmail.com",
        linkedin: "https://www.linkedin.com/in/eliasfrey",
        cv: "cv_EliasFrey.pdf"
    };

    document.documentElement.classList.add("js");

    var ICONS = {
        linkedin: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
        mail: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
        menu: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
        arrow: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
    };

    function esc(text) {
        return String(text == null ? "" : text).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    /* ---------- Navigation bar ---------- */
    var header = document.getElementById("site-header");
    if (header) {
        header.outerHTML =
            '<nav class="site-nav" aria-label="Main">' +
            '<div class="container">' +
            '<a class="brand" href="index.html"><img src="images/logoicon.png" alt="" width="40" height="31">' + esc(SITE.name) + '</a>' +
            '<button class="icon-btn nav-toggle" type="button" aria-label="Open menu" aria-expanded="false">' + ICONS.menu + '</button>' +
            '<ul class="nav-links">' +
            '<li><a href="index.html#top">Home</a></li>' +
            '<li><a href="index.html#about">About</a></li>' +
            '<li><a href="index.html#projects">Portfolio</a></li>' +
            '<li><a href="index.html#contact">Contact</a></li>' +
            '</ul>' +
            '<div class="nav-social">' +
            '<a class="icon-btn" href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + ICONS.linkedin + '</a>' +
            '<button class="icon-btn" type="button" data-copy-email aria-label="Copy e-mail address" title="Copy e-mail: ' + esc(SITE.email) + '">' + ICONS.mail + '</button>' +
            '</div>' +
            '</div>' +
            '</nav>';
    }

    var nav = document.querySelector(".site-nav");
    if (nav) {
        var toggle = nav.querySelector(".nav-toggle");
        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        });
        nav.querySelectorAll(".nav-links a").forEach(function (a) {
            a.addEventListener("click", function () {
                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
        var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    /* ---------- Footer ---------- */
    var footer = document.getElementById("site-footer");
    if (footer) {
        footer.outerHTML =
            '<footer class="site-footer"><div class="container">' +
            '<p>© ' + new Date().getFullYear() + ' ' + esc(SITE.name) + '</p>' +
            '<div class="footer-social">' +
            '<a class="icon-btn" href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + ICONS.linkedin + '</a>' +
            '<a class="icon-btn" href="mailto:' + esc(SITE.email) + '" aria-label="Send e-mail">' + ICONS.mail + '</a>' +
            '</div>' +
            '</div></footer>';
    }

    /* ---------- Project cards on the home page ---------- */
    var projects = window.PROJECTS || [];
    var grid = document.getElementById("project-grid");
    if (grid) {
        grid.innerHTML = projects.map(function (p) {
            return '<a class="project-card reveal" href="' + esc(p.url) + '">' +
                '<div class="thumb"><img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || p.title) + '" loading="lazy" width="1050" height="550"></div>' +
                '<div class="body">' +
                '<p class="eyebrow">' + esc(p.category) + '</p>' +
                '<h3>' + esc(p.title) + '</h3>' +
                '<p>' + esc(p.summary) + '</p>' +
                '<ul class="tags">' + (p.tools || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>' +
                '<span class="more">View project ' + ICONS.arrow + '</span>' +
                '</div></a>';
        }).join("");
    }

    /* ---------- Previous / next project links ---------- */
    var current = document.body.getAttribute("data-project");
    var projectNav = document.getElementById("project-nav");
    if (projectNav && current) {
        var i = projects.findIndex(function (p) { return p.id === current; });
        if (i !== -1 && projects.length > 1) {
            var prev = projects[(i - 1 + projects.length) % projects.length];
            var next = projects[(i + 1) % projects.length];
            projectNav.innerHTML =
                (prev !== next ? '<a class="prev" href="' + esc(prev.url) + '"><small>Previous project</small><strong>' + esc(prev.title) + '</strong></a>' : '') +
                '<a class="next" href="' + esc(next.url) + '"><small>Next project</small><strong>' + esc(next.title) + '</strong></a>';
        }
    }

    /* ---------- Copy e-mail ---------- */
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
    var toastTimer;
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 1800);
    }
    function fallbackCopy(text) {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
    }
    document.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-copy-email]");
        if (!btn) return;
        var done = function () { showToast("E-mail copied: " + SITE.email); };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(SITE.email).then(done, function () { fallbackCopy(SITE.email); done(); });
        } else {
            fallbackCopy(SITE.email);
            done();
        }
    });

    /* ---------- Click an image in a project write-up to see it full size ---------- */
    var figures = document.querySelectorAll(".prose figure img");
    if (figures.length && typeof HTMLDialogElement === "function") {
        var dialog = document.createElement("dialog");
        dialog.className = "lightbox";
        dialog.innerHTML = '<img alt="">';
        document.body.appendChild(dialog);
        var big = dialog.querySelector("img");
        figures.forEach(function (img) {
            img.setAttribute("tabindex", "0");
            var open = function () { big.src = img.currentSrc || img.src; big.alt = img.alt; dialog.showModal(); };
            img.addEventListener("click", open);
            img.addEventListener("keydown", function (e) { if (e.key === "Enter") open(); });
        });
        dialog.addEventListener("click", function () { dialog.close(); });
    }

    /* ---------- Fade sections in as they scroll into view ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add("visible"); });
    }
})();

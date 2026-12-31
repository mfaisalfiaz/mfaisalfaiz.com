// mfaisalfaiz.com — static recreation (2026-12-31)
// Small helpers only: mobile nav, marquee pause, WhatsApp briefing form, footer year.

(function () {
  "use strict";

  var WHATSAPP_NUMBER = "923038297230";

  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Pause the services marquee on touch / click (hover pause is in CSS)
  var marquee = document.querySelector(".marquee");
  if (marquee) {
    marquee.addEventListener("click", function () {
      marquee.classList.toggle("paused");
    });
  }

  // Briefing form -> opens WhatsApp with a prefilled message. Nothing is submitted anywhere else.
  var form = document.getElementById("briefing-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var lines = [
        "Assalam-o-Alaikum, I want to discuss a project with Faisal Digital Hub.",
        "",
        "Name: " + (data.get("name") || ""),
        "Business: " + (data.get("business") || ""),
        "What I sell: " + (data.get("selling") || ""),
        "Message: " + (data.get("message") || "")
      ];
      var url =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();

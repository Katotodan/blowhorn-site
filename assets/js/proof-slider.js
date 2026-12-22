/* Expanding testimonial slider for the homepage proof-grid slot.
   The first slide remains visible without JavaScript. */
(function () {
  "use strict";

  document.querySelectorAll("[data-proof-slider]").forEach(function (root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll("[data-proof-slide]"));
    if (!slides.length) return;

    var current = Math.max(0, slides.findIndex(function (slide) {
      return slide.classList.contains("is-active");
    }));
    var timer = null;
    var hovered = false;
    var focused = false;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function show(index) {
      var next = (index + slides.length) % slides.length;
      slides[current].classList.remove("is-active");
      slides[current].setAttribute("aria-current", "false");
      current = next;
      slides[current].classList.add("is-active");
      slides[current].setAttribute("aria-current", "true");
      slides[current].scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest", inline: "nearest" });
    }

    function start() {
      if (reduced || hovered || focused || timer || slides.length < 2) return;
      timer = window.setInterval(function () {
        show(current + 1);
      }, 8000);
    }

    slides.forEach(function (slide, index) {
      slide.addEventListener("mouseenter", function () {
        hovered = true;
        stop();
        show(index);
      });
      slide.addEventListener("mouseleave", function () {
        hovered = false;
        start();
      });
      slide.addEventListener("focusin", function () {
        focused = true;
        stop();
        show(index);
      });
      slide.addEventListener("click", function () {
        stop();
        show(index);
        start();
      });
    });

    root.addEventListener("focusin", function () {
      focused = true;
      stop();
    });
    root.addEventListener("focusout", function (event) {
      if (root.contains(event.relatedTarget)) return;
      focused = false;
      start();
    });
    root.addEventListener("mouseenter", function () {
      hovered = true;
      stop();
    });
    root.addEventListener("mouseleave", function () {
      hovered = false;
      start();
    });

    var prev = root.querySelector("[data-proof-prev]");
    var next = root.querySelector("[data-proof-next]");
    if (prev) {
      prev.addEventListener("click", function () {
        stop();
        show(current - 1);
        start();
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        stop();
        show(current + 1);
        start();
      });
    }

    root.classList.add("is-enhanced");
    start();
  });
})();

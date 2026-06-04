(function () {
  "use strict";

  if (!window.EdenGowns) return;

  EdenGowns.whenReady(function () {
    var track = document.getElementById("hero-slider-track");
    var dotsContainer = document.getElementById("slider-dots");
    var prevBtn = document.getElementById("slider-prev");
    var nextBtn = document.getElementById("slider-next");

    if (!track) return;

    var gowns = EdenGowns.getAllGowns();
    var slides = [];
    var index = 0;
    var timer = null;
    var INTERVAL = 3000;

    gowns.forEach(function (gown, i) {
      var slide = document.createElement("div");
      slide.className = "slider-slide" + (i === 0 ? " is-active" : "");
      slide.dataset.slide = String(i);

      var img = document.createElement("img");
      img.src = gown.imgSrc;
      img.alt = gown.name;
      img.width = 900;
      img.height = 1203;
      if (i === 0) img.setAttribute("fetchpriority", "high");
      else img.decoding = "async";

      slide.appendChild(img);
      track.appendChild(slide);
      slides.push(slide);
    });

    function updateDots() {
      if (!dotsContainer) return;
      var dots = dotsContainer.querySelectorAll(".slider-dot");
      dots.forEach(function (dot, n) {
        var active = n === index;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    }

    function showSlide(i) {
      if (!slides.length) return;
      index = (i + slides.length) % slides.length;

      slides.forEach(function (slide, n) {
        slide.classList.toggle("is-active", n === index);
      });

      updateDots();
    }

    function buildDots() {
      if (!dotsContainer) return;
      gowns.forEach(function (gown, i) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "slider-dot" + (i === 0 ? " is-active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-label", gown.name);
        btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
        btn.addEventListener("click", function () {
          showSlide(i);
          startAutoPlay();
        });
        dotsContainer.appendChild(btn);
      });
    }

    function advanceSlide() {
      showSlide(index + 1);
    }

    function stopAutoPlay() {
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
    }

    function startAutoPlay() {
      stopAutoPlay();
      if (slides.length < 2) return;

      function tick() {
        advanceSlide();
        timer = window.setTimeout(tick, INTERVAL);
      }

      timer = window.setTimeout(tick, INTERVAL);
    }

    buildDots();

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showSlide(index - 1);
        startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showSlide(index + 1);
        startAutoPlay();
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });

    startAutoPlay();
  });
})();

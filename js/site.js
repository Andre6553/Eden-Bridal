(function () {
  "use strict";

  var nav = document.getElementById("site-nav");
  var navToggle = document.getElementById("nav-toggle");
  var navBackdrop = document.getElementById("nav-backdrop");
  var searchBtn = document.getElementById("search-btn");
  var searchOverlay = document.getElementById("search-overlay");
  var searchBackdrop = document.getElementById("search-backdrop");
  var searchClose = document.getElementById("search-close");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var searchEmpty = document.getElementById("search-empty");
  var contactOverlay = document.getElementById("contact-overlay");
  var contactBackdrop = document.getElementById("contact-backdrop");
  var contactClose = document.getElementById("contact-close");
  var contactNavLink = document.getElementById("contact-nav-link");
  var contactHeaderBtn = document.getElementById("contact-header-btn");

  function updateScrollLock() {
    var locked =
      (nav && nav.classList.contains("is-open")) ||
      (searchOverlay && !searchOverlay.hidden) ||
      (contactOverlay && !contactOverlay.hidden);
    document.body.style.overflow = locked ? "hidden" : "";
  }

  function setNavOpen(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (navBackdrop) navBackdrop.hidden = !open;
    if (open) {
      if (searchOverlay) searchOverlay.hidden = true;
      if (contactOverlay) contactOverlay.hidden = true;
    }
    updateScrollLock();
  }

  function setContactOpen(open) {
    if (!contactOverlay) return;
    contactOverlay.hidden = !open;
    if (open) {
      if (searchOverlay) searchOverlay.hidden = true;
      setNavOpen(false);
    }
    updateScrollLock();
  }

  function setSearchOpen(open) {
    if (!searchOverlay) return;
    searchOverlay.hidden = !open;
    if (open) {
      setNavOpen(false);
      if (contactOverlay) contactOverlay.hidden = true;
      if (searchInput) {
        searchInput.value = "";
        renderSearchResults("");
        searchInput.focus();
      }
      if (searchEmpty) searchEmpty.hidden = true;
    }
    updateScrollLock();
  }

  function goToGown(gown) {
    if (!gown) return;
    window.location.href = gown.detailUrl;
  }

  function renderSearchResults(query) {
    if (!searchResults || !window.EdenGowns) return;
    var matches = EdenGowns.findGowns(query);
    searchResults.innerHTML = "";

    if (searchEmpty) {
      var q = EdenGowns.normalizeQuery(query);
      searchEmpty.hidden = !q || matches.length > 0;
    }

    matches.forEach(function (gown) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result";
      btn.setAttribute("role", "option");
      btn.innerHTML =
        '<img src="' + gown.imgSrc + '" alt="" width="48" height="60">' +
        '<span class="search-result-name">' + gown.name + "</span>";
      btn.addEventListener("click", function () {
        goToGown(gown);
      });
      searchResults.appendChild(btn);
    });
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (link === contactNavLink || link.getAttribute("href") === "#contact") {
          e.preventDefault();
          setContactOpen(true);
        }
        setNavOpen(false);
      });
    });
  }

  if (contactHeaderBtn) {
    contactHeaderBtn.addEventListener("click", function () {
      setContactOpen(true);
    });
  }

  if (contactClose) {
    contactClose.addEventListener("click", function () {
      setContactOpen(false);
    });
  }

  if (contactBackdrop) {
    contactBackdrop.addEventListener("click", function () {
      setContactOpen(false);
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener("click", function () {
      setNavOpen(false);
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      setSearchOpen(true);
    });
  }

  if (searchClose) {
    searchClose.addEventListener("click", function () {
      setSearchOpen(false);
    });
  }

  if (searchBackdrop) {
    searchBackdrop.addEventListener("click", function () {
      setSearchOpen(false);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearchResults(searchInput.value);
    });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var matches = EdenGowns.findGowns(searchInput.value);
        if (matches.length === 1) {
          goToGown(matches[0]);
        } else if (matches.length > 1 && searchResults && searchResults.firstElementChild) {
          searchResults.firstElementChild.click();
        }
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (contactOverlay && !contactOverlay.hidden) {
        setContactOpen(false);
      } else if (searchOverlay && !searchOverlay.hidden) {
        setSearchOpen(false);
      } else if (nav && nav.classList.contains("is-open")) {
        setNavOpen(false);
      }
    }
  });

  window.EdenSite = {
    setNavOpen: setNavOpen,
    setSearchOpen: setSearchOpen,
    setContactOpen: setContactOpen,
    renderSearchResults: renderSearchResults,
  };
})();

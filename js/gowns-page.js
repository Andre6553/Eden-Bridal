(function () {
  "use strict";

  if (!window.EdenGowns) return;

  var grid = document.getElementById("gowns-grid");
  if (!grid) return;

  EdenGowns.whenReady(function () {
    var gownsFilter = document.getElementById("gowns-filter");
    var gownsFilterClear = document.getElementById("gowns-filter-clear");
    var gownsSearchStatus = document.getElementById("gowns-search-status");
    var heading = document.getElementById("gowns-heading");
    var lead = document.querySelector("#gowns .section-lead");

    var allGowns = EdenGowns.getAllGowns();
    var gownCards = [];

    if (heading) {
      heading.textContent = "All Wedding Gowns";
    }
    if (lead) {
      lead.textContent =
        allGowns.length + " dresses. Private fittings to find yours.";
    }

    grid.innerHTML = allGowns.map(EdenGowns.renderGownCard).join("");
    gownCards = Array.from(grid.querySelectorAll(".gown-card"));

    function updateGownGrid(matches, query) {
      var q = EdenGowns.normalizeQuery(query);
      var showAll = !q;

      gownCards.forEach(function (card) {
        var visible =
          showAll ||
          matches.some(function (g) {
            return card.id === "gown-" + g.num;
          });
        card.classList.toggle("is-hidden", !visible);
      });

      if (gownsFilterClear) gownsFilterClear.hidden = showAll;

      if (gownsSearchStatus) {
        if (showAll) {
          gownsSearchStatus.textContent = "";
        } else if (matches.length === 0) {
          gownsSearchStatus.textContent = 'No gown matches "' + query.trim() + '".';
        } else if (matches.length === 1) {
          gownsSearchStatus.textContent = "Showing " + matches[0].name + ".";
        } else {
          gownsSearchStatus.textContent = "Showing " + matches.length + " matching gowns.";
        }
      }
    }

    function handleFilterInput(value) {
      var matches = EdenGowns.findGowns(value);
      updateGownGrid(matches, value);
      if (window.EdenSite && window.EdenSite.renderSearchResults) {
        EdenSite.renderSearchResults(value);
      }
      var searchInput = document.getElementById("search-input");
      if (searchInput && searchInput.value !== value) {
        searchInput.value = value;
      }
    }

    if (gownsFilter) {
      gownsFilter.addEventListener("input", function () {
        handleFilterInput(gownsFilter.value);
      });
    }

    if (gownsFilterClear) {
      gownsFilterClear.addEventListener("click", function () {
        if (gownsFilter) gownsFilter.value = "";
        handleFilterInput("");
        if (gownsFilter) gownsFilter.focus();
      });
    }
  });
})();

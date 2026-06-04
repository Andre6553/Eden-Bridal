(function () {
  "use strict";

  if (!window.EdenGowns) return;

  var grid = document.getElementById("new-arrivals-grid");
  if (!grid) return;

  EdenGowns.whenReady(function () {
    var heading = document.getElementById("new-arrivals-heading");
    var lead = document.querySelector("#new-arrivals .section-lead");
    var arrivals = EdenGowns.getNewArrivalGowns();

    if (heading) heading.textContent = "New Arrivals";
    if (lead && arrivals.length) {
      lead.textContent =
        "The latest " +
        arrivals.length +
        " additions to our collection — gowns " +
        arrivals[0].num +
        " through " +
        arrivals[arrivals.length - 1].num +
        ".";
    }

    grid.innerHTML = arrivals.map(EdenGowns.renderGownCard).join("");
  });
})();

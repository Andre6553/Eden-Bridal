(function () {
  "use strict";

  if (!window.EdenGowns || !window.EdenForm) return;

  var gownDetailImg = document.getElementById("gown-detail-img");
  var gownDetailHeading = document.getElementById("gown-detail-heading");
  var form = document.getElementById("book-form");
  var pageMain = document.getElementById("main");
  var currentGown = null;

  function loadGown() {
    var gown = EdenGowns.parseGownFromHash(location.hash);
    if (!gown) {
      window.location.replace("gowns.html");
      return null;
    }

    document.title = gown.name + " — Eden Bridal";

    if (gownDetailImg) {
      gownDetailImg.src = gown.imgSrc;
      gownDetailImg.alt = gown.name + " — wedding dress on mannequin";
    }
    if (gownDetailHeading) gownDetailHeading.textContent = gown.name;

    var bookGownName = document.getElementById("book-gown-name");
    if (bookGownName) bookGownName.textContent = gown.name;

    return gown;
  }

  function initPage() {
    currentGown = loadGown();
    if (!form || !currentGown) return;

    var formStatus = document.getElementById("book-form-status");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      EdenForm.submit(form, {
        formStatus: formStatus,
        gown: currentGown,
      });
    });

    if (pageMain) pageMain.focus();
  }

  EdenGowns.whenReady(function () {
    initPage();
  });

  window.addEventListener("hashchange", function () {
    if (EdenGowns.GOWN_COUNT) {
      currentGown = loadGown();
    }
  });
})();

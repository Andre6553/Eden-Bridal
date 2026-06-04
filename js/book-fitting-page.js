(function () {
  "use strict";

  if (!window.EdenForm) return;

  var form = document.getElementById("book-form");
  var boutiqueCopy = document.querySelector(".boutique-copy");
  var boutiqueVisualCol = document.querySelector(".boutique-visual-col");
  var boutiqueVisual = document.querySelector(".boutique-visual");

  function syncBoutiqueImageHeight() {
    if (!boutiqueCopy || !boutiqueVisualCol || !boutiqueVisual) return;
    if (window.matchMedia("(max-width: 900px)").matches) {
      boutiqueVisualCol.style.height = "";
      return;
    }
    boutiqueVisualCol.style.height = boutiqueCopy.offsetHeight + "px";
  }

  syncBoutiqueImageHeight();
  window.addEventListener("resize", syncBoutiqueImageHeight);
  if (boutiqueCopy && window.ResizeObserver) {
    new ResizeObserver(syncBoutiqueImageHeight).observe(boutiqueCopy);
  }

  if (!form) return;

  var formStatus = document.getElementById("book-form-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    EdenForm.submit(form, {
      formStatus: formStatus,
      onSuccess: function () {
        form.reset();
      },
    });
  });
})();

(function () {
  "use strict";

  if (!window.EdenForm) return;

  var form = document.getElementById("book-form");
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

(function (global) {
  "use strict";

  /**
   * Eden Bridal bookings — Web3Forms free plan only.
   * Text fields, no file uploads (Pro), no server required.
   * Works on any host: local preview, Netlify, Vercel, etc.
   */
  var WEB3FORMS_ACTION = "https://api.web3forms.com/submit";

  function getConfig() {
    return global.EdenEmailConfig || {};
  }

  function thankYouUrl() {
    return new URL("thank-you.html", window.location.href).href;
  }

  function fieldValue(form, name) {
    var field = form.querySelector('[name="' + name + '"]');
    return field ? field.value.trim() : "";
  }

  function toErrorMessage(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    if (value instanceof Error) return value.message || "Something went wrong.";
    if (typeof value.message === "string") return value.message;
    return "Could not send your booking. Please try again or email us.";
  }

  function isLocalHostname(hostname) {
    if (!hostname) return true;
    hostname = String(hostname).toLowerCase();
    if (hostname === "localhost" || hostname === "127.0.0.1") return true;
    if (/^192\.168\./.test(hostname)) return true;
    if (/^10\./.test(hostname)) return true;
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(hostname)) return true;
    return false;
  }

  function publicSiteBase(config) {
    if (config.publicSiteUrl) {
      return config.publicSiteUrl.replace(/\/$/, "");
    }
    if (
      typeof window !== "undefined" &&
      window.location &&
      window.location.protocol &&
      window.location.protocol.indexOf("http") === 0 &&
      !isLocalHostname(window.location.hostname)
    ) {
      return window.location.origin.replace(/\/$/, "");
    }
    return "";
  }

  function dressPhotoUrl(gown, config) {
    var base = publicSiteBase(config);
    if (!base || !gown) return "";
    return base + "/" + gown.imgSrc.replace(/^\//, "");
  }

  function buildPayload(form, gown, config) {
    var customerEmail = fieldValue(form, "Customer email");
    var photoUrl = gown ? dressPhotoUrl(gown, config) : "";
    var payload = {
      access_key: config.web3formsAccessKey,
      subject: gown
        ? "Eden Bridal — Dress enquiry"
        : "Eden Bridal — General fitting appointment",
      from_name: "Eden Bridal",
      email: customerEmail,
      replyto: customerEmail,
      botcheck: "",
      "Enquiry type": gown ? "Dress enquiry" : "General fitting appointment",
      "Customer name": fieldValue(form, "Customer name"),
      "Customer email": customerEmail,
      "Customer message": fieldValue(form, "Customer message"),
      "Dress requested": gown ? gown.name : "General fitting appointment",
    };
    if (photoUrl) {
      payload["Dress photo link"] = photoUrl;
    }
    return payload;
  }

  function submit(form, options) {
    options = options || {};
    var formStatus = options.formStatus;
    var btn = form.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : "";
    var gown = options.gown || null;
    var config = getConfig();

    if (!config.web3formsAccessKey) {
      var setupMsg =
        "Form is not set up. Add your free Web3Forms key in js/email-config.js";
      if (formStatus) {
        formStatus.textContent = setupMsg;
        formStatus.hidden = false;
      } else {
        window.alert(setupMsg);
      }
      return Promise.reject(new Error(setupMsg));
    }

    if (btn) {
      btn.disabled = true;
      btn.textContent = "Sending…";
    }

    if (formStatus) {
      formStatus.hidden = true;
      formStatus.textContent = "";
    }

    return fetch(WEB3FORMS_ACTION, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(buildPayload(form, gown, config)),
    })
      .then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok || !data.success) {
            throw new Error(
              toErrorMessage(data.message || data.error) ||
                "Could not send your booking."
            );
          }
          return data;
        });
      })
      .then(function () {
        if (btn) btn.textContent = "Sent — we'll be in touch";
        if (formStatus) {
          formStatus.textContent = "Thank you. We'll reply within 24 hours.";
          formStatus.hidden = false;
        }
        if (options.onSuccess) options.onSuccess();
        window.setTimeout(function () {
          window.location.href = thankYouUrl();
        }, 1200);
      })
      .catch(function (err) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = label;
        }
        if (formStatus) {
          formStatus.textContent = toErrorMessage(err);
          formStatus.hidden = false;
        }
        if (global.console && err) {
          console.error("EdenForm submit failed:", err);
        }
      });
  }

  global.EdenForm = {
    submit: submit,
    prepareGownEnquiry: function () {},
    prepareGeneralFitting: function () {},
  };
})(window);

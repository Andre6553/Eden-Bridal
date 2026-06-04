(function (global) {
  "use strict";

  /**
   * Dress images: images/dresses/1.jpg, 2.jpg, 3.jpg …
   * Dress names:  Names/Names — one name per line (line 1 = dress 1, line 2 = dress 2, …)
   * To add a dress: add the image and add a name on the matching line in Names/Names.
   */
  var GOWN_COUNT = 0;
  var GOWN_NAMES = {};
  var NEW_ARRIVALS_SIZE = 4;
  var MAX_PROBE = 99;
  var NAMES_URL = "Names/Names";
  var ready = false;
  var readyQueue = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function getGownName(index) {
    var n = typeof index === "number" ? index : parseInt(index, 10);
    if (GOWN_NAMES[n]) return GOWN_NAMES[n];
    return "Gown " + String(n).padStart(2, "0");
  }

  function getGownMeta(index) {
    var n = typeof index === "number" ? index : parseInt(index, 10);
    if (n < 1 || n > GOWN_COUNT) return null;
    var padded = String(n).padStart(2, "0");
    var name = getGownName(n);
    return {
      index: n,
      num: padded,
      name: name,
      imgSrc: "images/dresses/" + n + ".jpg",
      imgAlt: name + " — wedding dress on mannequin",
      detailUrl: "gown.html#gown-" + padded,
    };
  }

  function getAllGowns() {
    var gowns = [];
    for (var i = 1; i <= GOWN_COUNT; i++) {
      gowns.push(getGownMeta(i));
    }
    return gowns;
  }

  function getNewArrivalGowns() {
    var start = Math.max(1, GOWN_COUNT - NEW_ARRIVALS_SIZE + 1);
    var gowns = [];
    for (var i = start; i <= GOWN_COUNT; i++) {
      gowns.push(getGownMeta(i));
    }
    return gowns;
  }

  function findGownByNum(num) {
    var padded = String(parseInt(num, 10)).padStart(2, "0");
    return getAllGowns().find(function (g) {
      return g.num === padded;
    }) || null;
  }

  function parseGownFromHash(hash) {
    var match = (hash || "").match(/^#gown-(\d{2})$/);
    if (!match) return null;
    return findGownByNum(match[1]);
  }

  function normalizeQuery(raw) {
    return raw.trim().toLowerCase().replace(/\s+/g, " ");
  }

  function parseGownNumber(query) {
    var match = query.match(/\b(\d{1,2})\b/);
    if (!match) return null;
    var num = parseInt(match[1], 10);
    if (num < 1 || num > GOWN_COUNT) return null;
    return String(num).padStart(2, "0");
  }

  function matchGown(gown, query) {
    if (!query) return true;

    var num = parseGownNumber(query);
    var exactName = gown.name.toLowerCase();
    var legacyName = "gown " + gown.num;
    var compact = "gown" + gown.num;
    var numOnly = gown.num;
    var numShort = String(parseInt(gown.num, 10));

    if (query === exactName) return true;
    if (exactName.indexOf(query) !== -1) return true;
    if (query === legacyName) return true;
    if (query === compact) return true;
    if (query === numOnly) return true;
    if (query === numShort) return true;
    if (num && num === gown.num) return true;

    return false;
  }

  function findGowns(query) {
    var q = normalizeQuery(query);
    if (!q) return getAllGowns();
    return getAllGowns().filter(function (gown) {
      return matchGown(gown, q);
    });
  }

  function renderGownCard(gown) {
    var safeName = escapeHtml(gown.name);
    return (
      '<article class="gown-card" id="gown-' + gown.num + '" data-gown="' + gown.num + '" data-name="' + safeName + '">' +
      '<a href="' + gown.detailUrl + '" class="gown-link">' +
      '<img src="' + gown.imgSrc + '" alt="' + safeName + '" width="900" height="1203" decoding="async">' +
      '<div class="gown-meta"><h3>' + safeName + '</h3><p>Enquire</p></div>' +
      '</a></article>'
    );
  }

  function loadNames() {
    return fetch(NAMES_URL)
      .then(function (response) {
        if (!response.ok) throw new Error("Names file not found");
        return response.text();
      })
      .then(function (text) {
        var names = {};
        text.split(/\r?\n/).forEach(function (line, i) {
          var trimmed = line.trim();
          if (trimmed) names[i + 1] = trimmed;
        });
        return names;
      })
      .catch(function () {
        return {};
      });
  }

  function getNamesMaxIndex(names) {
    var max = 0;
    Object.keys(names).forEach(function (key) {
      var n = parseInt(key, 10);
      if (!isNaN(n) && n > max) max = n;
    });
    return max;
  }

  function imageExists(n) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        resolve(true);
      };
      img.onerror = function () {
        resolve(false);
      };
      img.src = "images/dresses/" + n + ".jpg";
    });
  }

  function findHighestGownFrom(start) {
    if (start < 1) return Promise.resolve(0);
    return imageExists(start).then(function (exists) {
      if (exists) return start;
      return findHighestGownFrom(start - 1);
    });
  }

  function probeGownCount(names) {
    var hint = getNamesMaxIndex(names);

    if (hint > 0) {
      return imageExists(hint).then(function (exists) {
        if (exists) return hint;
        return findHighestGownFrom(hint - 1);
      });
    }

    return findHighestGownFrom(MAX_PROBE);
  }

  function whenReady(fn) {
    if (ready) {
      fn();
    } else {
      readyQueue.push(fn);
    }
  }

  function init() {
    loadNames().then(function (names) {
      return probeGownCount(names).then(function (count) {
        return { count: count, names: names };
      });
    }).then(function (result) {
      GOWN_COUNT = result.count;
      GOWN_NAMES = result.names;
      ready = true;
      EdenGowns.GOWN_COUNT = GOWN_COUNT;
      readyQueue.forEach(function (fn) {
        fn();
      });
      readyQueue.length = 0;
    });
  }

  global.EdenGowns = {
    GOWN_COUNT: GOWN_COUNT,
    NEW_ARRIVALS_SIZE: NEW_ARRIVALS_SIZE,
    getGownMeta: getGownMeta,
    getAllGowns: getAllGowns,
    getNewArrivalGowns: getNewArrivalGowns,
    findGownByNum: findGownByNum,
    parseGownFromHash: parseGownFromHash,
    findGowns: findGowns,
    normalizeQuery: normalizeQuery,
    renderGownCard: renderGownCard,
    whenReady: whenReady,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);

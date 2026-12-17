// SwiftBox Logistics — demo site behaviour (no backend, all data is fictional)
(function () {
  "use strict";

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile navigation
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") mainNav.classList.remove("open");
  });

  // ---- Fake parcel tracking ----
  var STAGES = [
    { title: "Order received", place: "SwiftBox booking system" },
    { title: "Picked up from sender", place: "Sender's address" },
    { title: "Sorted at regional hub", place: "Springfield sorting centre" },
    { title: "Out for delivery", place: "Local delivery station" },
    { title: "Delivered", place: "Recipient's address" }
  ];

  // Deterministic pseudo-random progress from the code, so the same
  // code always shows the same journey.
  function progressFor(code) {
    var hash = 0;
    for (var i = 0; i < code.length; i++) {
      hash = (hash * 31 + code.charCodeAt(i)) >>> 0;
    }
    return 1 + (hash % STAGES.length); // 1..5 stages reached
  }

  function timeLabel(hoursAgo) {
    var d = new Date(Date.now() - hoursAgo * 3600 * 1000);
    return d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }) +
      ", " + d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  }

  var form = document.getElementById("trackForm");
  var input = document.getElementById("trackInput");
  var result = document.getElementById("trackResult");

  function renderTracking(rawCode) {
    var code = rawCode.trim().toUpperCase();
    input.classList.remove("error");

    if (!/^SBX-\d{6}$/.test(code)) {
      input.classList.add("error");
      result.innerHTML = '<p class="track-error">Please enter a valid tracking code, e.g. SBX-123456.</p>';
      return;
    }

    var reached = progressFor(code);          // stages completed/current
    var delivered = reached === STAGES.length;
    var status = delivered ? "Delivered ✓" : STAGES[reached - 1].title;

    var items = STAGES.map(function (stage, i) {
      var state, when;
      if (i < reached - 1 || delivered) {
        state = "done";
        when = timeLabel((reached - i) * 7 + 2);
      } else if (i === reached - 1) {
        state = "current";
        when = timeLabel(2) + " — latest update";
      } else {
        state = "pending";
        when = "Expected soon";
      }
      return '<li class="' + state + '"><span class="dot"></span>' +
        "<h4>" + stage.title + "</h4>" +
        "<p>" + stage.place + " · " + when + "</p></li>";
    }).join("");

    result.innerHTML =
      '<div class="track-head"><strong>' + code + '</strong>' +
      '<span class="track-status' + (delivered ? " done" : "") + '">' + status + "</span></div>" +
      '<ol class="timeline">' + items + "</ol>";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    renderTracking(input.value);
  });

  document.querySelectorAll(".hint-code").forEach(function (btn) {
    btn.addEventListener("click", function () {
      input.value = btn.dataset.code;
      renderTracking(btn.dataset.code);
    });
  });

  // ---- Contact form (demo only) ----
  var contactForm = document.getElementById("contactForm");
  var contactNote = document.getElementById("contactNote");
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      contactNote.textContent = "Please fill in all fields with a valid email.";
      contactNote.style.color = "#c23333";
      return;
    }
    var name = contactForm.elements.name.value.trim().split(" ")[0];
    contactNote.style.color = "";
    contactNote.textContent = "Thanks, " + name + "! Your message has been noted (demo — nothing was sent).";
    contactForm.reset();
  });
})();

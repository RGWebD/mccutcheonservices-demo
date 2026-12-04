(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  document.querySelectorAll(".nav-item > button").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width: 900px)").matches) {
        e.preventDefault();
        btn.parentElement.classList.toggle("is-open");
      }
    });
  });

  document.querySelectorAll("[data-quote-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var get = function (name) {
        var el = form.elements[name];
        if (!el) return "";
        if (el.length && el[0] && el[0].type === "checkbox") {
          var vals = [];
          for (var i = 0; i < el.length; i++) if (el[i].checked) vals.push(el[i].value);
          return vals.join(", ");
        }
        return (el.value || "").trim();
      };
      var type = get("jobtype");
      var first = get("first");
      var last = get("last");
      var phone = get("phone");
      var email = get("email");
      var company = get("company");
      var service = get("service");
      var location = get("location");
      var details = get("details") || get("project");
      if (!first || !last || !phone || !email) {
        alert("Please fill in your name, phone, and email.");
        return;
      }
      var subject = "Quote request from " + first + " " + last;
      var when = new Date().toLocaleString("en-US", {timeZone: "America/New_York", weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short"});
      var body = [
        "Submitted (Florida time): " + when,
        "Name: " + first + " " + last,
        type ? "Type: " + type : "",
        "Phone: " + phone,
        "Email: " + email,
        company ? "Company: " + company : "",
        service ? "Service needed: " + service : "",
        location ? "Project location: " + location : "",
        details ? "Project details:\n" + details : "",
      ]
        .filter(Boolean)
        .join("\n");
      var mailto = "mailto:McCutcheonServicesLLC@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      window.location.href = mailto;
    });
  });

  var pill = document.querySelector(".demo-pill");
  if (pill) {
    var btn = pill.querySelector("button");
    if (btn) {
      btn.addEventListener("click", function () {
        pill.remove();
        try { sessionStorage.setItem("rgwebd-demo-pill", "1"); } catch (e) {}
      });
    }
    try {
      if (sessionStorage.getItem("rgwebd-demo-pill") === "1") pill.remove();
    } catch (e) {}
  }
})();

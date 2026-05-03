(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  var navLinks = siteNav ? siteNav.querySelectorAll("a[href^='#']") : [];
  var yearEl = document.getElementById("year");
  var form = document.getElementById("contactForm");
  var submitBtn = document.getElementById("submitBtn");
  var formStatus = document.getElementById("formStatus");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setNavOpen(open) {
    if (!header || !navToggle) return;
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!header.classList.contains("is-open"));
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 768px)").matches) {
        setNavOpen(false);
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && header && header.classList.contains("is-open")) {
      setNavOpen(false);
    }
  });

  /* Scroll reveal for project cards */
  var cards = document.querySelectorAll(".project-card");
  if ("IntersectionObserver" in window && cards.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    cards.forEach(function (card) {
      io.observe(card);
    });
  } else {
    cards.forEach(function (card) {
      card.classList.add("is-visible");
    });
  }

  function showFieldError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var err = document.getElementById(fieldId + "Error");
    var wrap = field ? field.closest(".form-field") : null;
    if (wrap) wrap.classList.add("is-invalid");
    if (err) err.textContent = message || "";
  }

  function clearErrors() {
    ["name", "email", "message"].forEach(function (id) {
      var field = document.getElementById(id);
      var err = document.getElementById(id + "Error");
      var wrap = field ? field.closest(".form-field") : null;
      if (wrap) wrap.classList.remove("is-invalid");
      if (err) err.textContent = "";
    });
  }

  function validate(name, email, message) {
    clearErrors();
    var ok = true;
    if (!name || !name.trim()) {
      showFieldError("name", "이름을 입력해 주세요.");
      ok = false;
    }
    if (!email || !email.trim()) {
      showFieldError("email", "이메일을 입력해 주세요.");
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showFieldError("email", "올바른 이메일 형식이 아닙니다.");
      ok = false;
    }
    if (!message || !message.trim()) {
      showFieldError("message", "메시지를 입력해 주세요.");
      ok = false;
    } else if (message.trim().length < 10) {
      showFieldError("message", "메시지는 10자 이상으로 적어 주세요.");
      ok = false;
    }
    return ok;
  }

  if (form && submitBtn && formStatus) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      formStatus.textContent = "";
      formStatus.classList.remove("is-success", "is-error");

      var name = document.getElementById("name");
      var email = document.getElementById("email");
      var message = document.getElementById("message");
      var n = name ? name.value : "";
      var em = email ? email.value : "";
      var m = message ? message.value : "";

      if (!validate(n, em, m)) return;

      submitBtn.disabled = true;
      submitBtn.textContent = "전송 중…";

      window.setTimeout(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "보내기";
        form.reset();
        clearErrors();
        formStatus.textContent = "전송되었습니다. 곧 연락 드리겠습니다.";
        formStatus.classList.add("is-success");
      }, 900);
    });
  }
})();

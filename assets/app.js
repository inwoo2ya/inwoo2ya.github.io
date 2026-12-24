(function () {
  "use strict";

  var projects = window.PORTFOLIO_PROJECTS || [];
  var grid = document.getElementById("project-grid");
  var filterBar = document.querySelector(".filter-bar");
  var modal = document.getElementById("project-modal");
  var modalBody = document.getElementById("modal-body");
  var header = document.getElementById("site-header");
  var currentFilter = "all";
  var lastFocused = null;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- 경력 기간 자동 계산 (KST 기준, 월 포함) ---------- */

  function monthsInclusive(startYear, startMonth, endYear, endMonth) {
    return Math.max(1, (endYear - startYear) * 12 + (endMonth - startMonth) + 1);
  }

  function formatDuration(totalMonths) {
    var years = Math.floor(totalMonths / 12);
    var months = totalMonths % 12;
    if (years === 0) return months + "개월";
    if (months === 0) return years + "년";
    return years + "년 " + months + "개월";
  }

  function updateCareerDurations() {
    var now = new Date();
    var kst = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "numeric"
    }).formatToParts(now);

    var nowYear = Number(kst.find(function (p) { return p.type === "year"; }).value);
    var nowMonth = Number(kst.find(function (p) { return p.type === "month"; }).value);

    // 라바웨이브: 2022.08 – 2025.05 (고정, 34개월)
    var lavarwaveMonths = monthsInclusive(2022, 8, 2025, 5);
    // 티처케이: 2025.10 – 재직 중
    var teacherkayMonths = monthsInclusive(2025, 10, nowYear, nowMonth);
    var totalMonths = lavarwaveMonths + teacherkayMonths;

    var totalEl = document.getElementById("total-career");
    if (totalEl) {
      totalEl.textContent = formatDuration(totalMonths);
    }

    var teacherkayEl = document.getElementById("teacherkay-period");
    if (teacherkayEl) {
      teacherkayEl.textContent =
        "2025.10 – 재직 중 (" + formatDuration(teacherkayMonths) + ")";
    }
  }

  updateCareerDurations();

  /* ---------- 프로젝트 카드 렌더링 ---------- */

  function cardTemplate(p) {
    var metrics = p.results
      .map(function (r) {
        return (
          '<div class="project-metric">' +
          "<strong>" + esc(r.value) + "</strong>" +
          "<span>" + esc(r.label) + "</span>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<article class="project-card" data-id="' + esc(p.id) + '" data-company="' + esc(p.companyKey) + '">' +
        '<div class="project-top">' +
          '<span class="project-no" aria-hidden="true">' + esc(p.id) + "</span>" +
          '<span class="project-cat">' + esc(p.category) + "</span>" +
          '<span class="project-company">' + esc(p.company) + "</span>" +
        "</div>" +
        '<h3 class="project-title">' + esc(p.title) + "</h3>" +
        '<p class="project-meta"><span>' + esc(p.period) + "</span><span>" + esc(p.role) + "</span></p>" +
        '<p class="project-desc">' + esc(p.background) + "</p>" +
        '<div class="project-metrics">' + metrics + "</div>" +
        '<div class="project-foot">' +
          '<span class="project-stack">' + esc(p.stack.slice(0, 4).join(" · ")) + (p.stack.length > 4 ? " 외" : "") + "</span>" +
          '<button type="button" class="project-open" data-project="' + esc(p.id) + '">' +
            "자세히 보기 " +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 5.8 19.4 12l-6.2 6.2-1.4-1.4 3.8-3.8H4.6v-2h11l-3.8-3.8 1.4-1.4Z"/></svg>' +
          "</button>" +
        "</div>" +
      "</article>"
    );
  }

  function renderProjects(filter) {
    if (!grid) return;
    var list = projects.filter(function (p) {
      return filter === "all" || p.companyKey === filter;
    });
    grid.innerHTML = list.map(cardTemplate).join("");
    grid.dataset.filter = filter;
    grid.setAttribute("data-count", String(list.length));
  }

  if (filterBar) {
    filterBar.addEventListener("click", function (event) {
      var btn = event.target.closest(".filter-btn");
      if (!btn) return;
      currentFilter = btn.dataset.filter || "all";
      filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderProjects(currentFilter);
    });
  }

  if (grid) {
    grid.addEventListener("click", function (event) {
      var card = event.target.closest(".project-card");
      if (!card) return;
      openModal(card.dataset.id);
    });
  }

  /* ---------- 프로젝트 상세 모달 ---------- */

  function modalTemplate(p) {
    var stack = p.stack
      .map(function (s) {
        return '<span class="chip chip-sm">' + esc(s) + "</span>";
      })
      .join("");

    var actions = p.actions
      .map(function (a, i) {
        return (
          "<li>" +
            '<span class="action-num" aria-hidden="true">' + (i + 1) + "</span>" +
            '<div><strong>' + esc(a.title) + "</strong><p>" + esc(a.desc) + "</p></div>" +
          "</li>"
        );
      })
      .join("");

    var results = p.results
      .map(function (r) {
        return (
          '<div class="result-card">' +
          "<strong>" + esc(r.value) + "</strong>" +
          "<span>" + esc(r.label) + "</span>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<p class="modal-eyebrow">프로젝트 ' + esc(p.id) + " · " + esc(p.category) + "</p>" +
      '<h2 class="modal-title" id="project-modal-title">' + esc(p.title) + "</h2>" +
      '<p class="modal-meta">' +
        "<span>" + esc(p.company) + "</span>" +
        "<span>" + esc(p.period) + "</span>" +
        "<span>" + esc(p.role) + "</span>" +
      "</p>" +
      '<div class="modal-brief">' +
        '<div class="brief-card"><h3>배경</h3><p>' + esc(p.background) + "</p></div>" +
        '<div class="brief-card brief-goal"><h3>목표</h3><p>' + esc(p.goal) + "</p></div>" +
      "</div>" +
      '<section class="modal-section"><h3>액션</h3><ol class="action-list">' + actions + "</ol></section>" +
      '<section class="modal-section"><h3>성과</h3><div class="result-grid">' + results + "</div></section>" +
      '<section class="modal-section"><h3>기술 스택</h3><div class="modal-tech">' + stack + "</div></section>"
    );
  }

  function openModal(id) {
    if (!modal || !modalBody) return;
    var project = projects.filter(function (p) {
      return p.id === id;
    })[0];
    if (!project) return;

    lastFocused = document.activeElement;
    modalBody.innerHTML = modalTemplate(project);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    // 다음 프레임에 열림 상태를 주어 전환 애니메이션이 동작하게 합니다.
    window.requestAnimationFrame(function () {
      modal.classList.add("is-open");
    });
    var closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    var finish = function () {
      modal.hidden = true;
      modalBody.innerHTML = "";
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
    } else {
      window.setTimeout(finish, 180);
    }
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) closeModal();
    });

    document.addEventListener("keydown", function (event) {
      if (modal.hidden) return;
      if (event.key === "Escape") {
        closeModal();
        return;
      }
      if (event.key === "Tab") {
        var focusable = modal.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- 헤더 상태 / 스크롤 스파이 ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var observedSections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);

    var offset = 140;
    var activeId = null;
    observedSections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) activeId = section.id;
    });
    if (!activeId && observedSections.length) {
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) activeId = observedSections[observedSections.length - 1].id;
      else if (window.scrollY < 80) activeId = null;
    }
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        onScroll();
        ticking = false;
      });
    },
    { passive: true }
  );

  /* ---------- 스크롤 등장 애니메이션 ---------- */

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  renderProjects(currentFilter);
  initReveal();
  onScroll();
})();

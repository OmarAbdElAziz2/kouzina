/* كوزينة — page behaviour: language, rendering, motion, forms. No framework. */
(function () {
  var KZ = window.KZ;
  var lang = function () { return KZ.lang; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var page = document.body.getAttribute("data-page") || "home";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function teacherOf(slug) { return (KZ.teachers || []).filter(function (t) { return t.slug === slug; })[0] || {}; }
  function catOf(slug) { return (KZ.categories || []).filter(function (c) { return c.slug === slug; })[0] || {}; }

  /* Responsive <picture>: AVIF, then WebP, then JPEG, each with 1x/2x widths,
     explicit intrinsic size so nothing shifts while it loads. */
  function pic(name, sizes, opts) {
    var p = (KZ.photos || {})[name];
    if (!p) return "";
    var eager = opts && opts.eager;
    var loading = eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"';
    var base = "assets/img/photos/" + name + "-";
    return '<picture>' +
      '<source type="image/avif" srcset="' + base + p.w + '.avif ' + p.w + 'w, ' + base + p.w2 + '.avif ' + p.w2 + 'w" sizes="' + sizes + '">' +
      '<source type="image/webp" srcset="' + base + p.w + '.webp ' + p.w + 'w, ' + base + p.w2 + '.webp ' + p.w2 + 'w" sizes="' + sizes + '">' +
      '<img src="' + base + p.w + '.jpg" srcset="' + base + p.w + '.jpg ' + p.w + 'w, ' + base + p.w2 + '.jpg ' + p.w2 + 'w" sizes="' + sizes +
      '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(KZ.pick(p.alt, lang())) + '"' + loading + '>' +
      '</picture>';
  }

  var CARD_SIZES = "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw";

  var I = {
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M10.4 8.8l5 3.2-5 3.2z" fill="currentColor" stroke="none"/></svg>',
    level: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 17V9M9.3 17V5M14.6 17v-6M20 17v-9" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12.6l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5.5" y="10.5" width="13" height="9" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/></svg>'
  };

  /* ------------------------------------------------ cards */
  function courseCard(c) {
    var t = teacherOf(c.teacher);
    var cat = catOf(c.category);
    return '' +
      '<article class="course-card" data-reveal style="--i:' + (c._i || 0) + '">' +
        '<div class="course-media">' +
          pic(c.photo, CARD_SIZES) +
          '<span class="chip chip-level">' + esc(KZ.pick(KZ.levels[c.level] || {}, lang())) + '</span>' +
          '<span class="chip chip-price">' + esc(KZ.money(c.price, lang())) + '</span>' +
        '</div>' +
        '<div class="course-body">' +
          '<span class="course-cat">' + esc(KZ.pick(cat.name || {}, lang())) + '</span>' +
          '<h3 class="course-title"><a href="course.html?id=' + encodeURIComponent(c.slug) + '">' + esc(KZ.pick(c.title, lang())) + '</a></h3>' +
          '<p class="course-summary">' + esc(KZ.pick(c.summary, lang())) + '</p>' +
          '<div class="course-meta">' +
            '<span>' + I.play + esc(KZ.lessonCount(c.lessons.length, lang())) + '</span>' +
            '<span>' + I.clock + esc(KZ.hours(c.minutes, lang())) + '</span>' +
          '</div>' +
          '<div class="course-foot">' +
            '<span class="teacher"><span class="mono ' + esc(t.tone || "") + '">' + esc(t.mono || "") + '</span>' + esc(KZ.pick(t.name || {}, lang())) + '</span>' +
            '<span class="rating">' + I.star + esc(String(c.rating)) + '</span>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function quoteCard(q, i) {
    return '' +
      '<figure class="quote" data-reveal style="--i:' + i + '">' +
        '<p>' + esc(KZ.pick(q.body, lang())) + '</p>' +
        '<figcaption class="quote-by">' +
          '<span class="mono ' + esc(q.tone || "") + '" aria-hidden="true">' + esc(q.mono) + '</span>' +
          '<span><span>' + esc(KZ.pick(q.role, lang())) + '</span></span>' +
        '</figcaption>' +
      '</figure>';
  }

  function miniTeacher(t) {
    return '' +
      '<a class="mini-teacher" href="teachers.html">' +
        (t.photo ? '<span class="avatar">' + pic(t.photo, "46px") + '</span>' : '<span class="mono ' + esc(t.tone || "") + '">' + esc(t.mono) + '</span>') +
        '<span><b>' + esc(KZ.pick(t.name, lang())) + '</b><span>' + esc(KZ.pick(t.role, lang())) + '</span></span>' +
      '</a>';
  }

  /* ------------------------------------------------ header, motion */
  function initChrome() {
    var header = $(".site-header");
    var bar = $(".progress");
    function onScroll() {
      var y = window.scrollY || 0;
      if (header) header.classList.toggle("is-stuck", y > 6);
      if (bar) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.setProperty("--p", (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%");
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var burger = $(".burger"), links = $(".nav-links");
    if (burger && links) {
      burger.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        document.body.classList.toggle("nav-open", open);
        burger.setAttribute("aria-expanded", String(open));
      });
      $$(".nav-links a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("open");
          document.body.classList.remove("nav-open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          links.classList.remove("open");
          document.body.classList.remove("nav-open");
          burger.setAttribute("aria-expanded", "false");
        }
      });
    }

    $$("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang-btn");
        if (next !== KZ.lang) KZ.applyLang(next);
      });
    });

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      $$("[data-reveal]").forEach(function (n) { io.observe(n); });
    } else {
      $$("[data-reveal]").forEach(function (n) { n.classList.add("is-in"); });
    }

    /* The hero is a still until a capable, wide, fine-pointer viewport proves it
       can carry the 3D. The 3D is CSS only: no extra bytes, no library, no canvas.
       It switches on when the scene is in view and pauses when it leaves. */
    var scene = $("#scene"), deck = $("#deck");
    if (scene && deck) {
      var wide = window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)").matches;
      var cores = navigator.hardwareConcurrency || 4;
      var mem = navigator.deviceMemory || 4;
      var capable = !reduce && wide && cores >= 4 && mem >= 4;
      if (capable && "IntersectionObserver" in window) {
        var dio = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              scene.classList.add("is-3d");
              deck.classList.remove("is-paused");
            } else {
              deck.classList.add("is-paused");
            }
          });
        }, { threshold: 0.2 });
        dio.observe(scene);

        var raf = 0;
        scene.addEventListener("pointermove", function (e) {
          if (!scene.classList.contains("is-3d") || raf) return;
          raf = requestAnimationFrame(function () {
            raf = 0;
            var r = scene.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width - 0.5;
            var y = (e.clientY - r.top) / r.height - 0.5;
            deck.style.setProperty("--ry", (-13 + x * 16).toFixed(2) + "deg");
            deck.style.setProperty("--rx", (7 - y * 12).toFixed(2) + "deg");
          });
        });
        scene.addEventListener("pointerleave", function () {
          deck.style.setProperty("--ry", "-13deg");
          deck.style.setProperty("--rx", "7deg");
        });
      }
    }
  }

  function countUp(node) {
    var target = parseFloat(node.getAttribute("data-count"));
    var dec = parseInt(node.getAttribute("data-decimals") || "0", 10);
    var suffix = node.getAttribute("data-suffix") || "";
    var start = performance.now(), dur = 1300;
    function frame(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var v = target * eased;
      node.textContent = v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initCounters() {
    var nodes = $$("[data-count]");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(function (n) {
        n.textContent = parseFloat(n.getAttribute("data-count")).toLocaleString("en-US", {
          minimumFractionDigits: parseInt(n.getAttribute("data-decimals") || "0", 10)
        }) + (n.getAttribute("data-suffix") || "");
      });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ------------------------------------------------ page renderers */
  function renderPartners() {
    var track = $("#partnersTrack");
    if (!track) return;
    var icons = {
      pot: '<path d="M4 11h16v4a6 6 0 01-6 6h-4a6 6 0 01-6-6z"/><path d="M2 11h20"/>',
      wheat: '<path d="M12 2v20M8 6l4 4 4-4M8 12l4 4 4-4"/>',
      bowl: '<path d="M3 11h18a9 9 0 01-18 0z"/><path d="M7 7c0-2 2-2 2-4"/>',
      leaf: '<path d="M20 4C9 4 4 9 4 15a5 5 0 005 5c6 0 11-5 11-16z"/>',
      cake: '<path d="M4 20h16v-7a4 4 0 00-4-4H8a4 4 0 00-4 4z"/><path d="M12 9V5"/>',
      cup: '<path d="M4 8h12v6a5 5 0 01-5 5H9a5 5 0 01-5-5z"/><path d="M16 9h3a3 3 0 010 6h-3"/>'
    };
    var items = KZ.partners.map(function (p) {
      return '<span class="partner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
        (icons[p.icon] || icons.bowl) + '</svg>' + esc(KZ.pick(p.name, lang())) + '</span>';
    }).join("");
    track.innerHTML = items + items;
  }

  function renderHome() {
    var grid = $("#featuredCourses");
    if (grid) {
      grid.innerHTML = KZ.courses.slice(0, 6).map(function (c, i) {
        var copy = Object.assign({}, c); copy._i = i; return courseCard(copy);
      }).join("");
    }
    var t = $("#teacherMini");
    if (t) t.innerHTML = KZ.teachers.map(miniTeacher).join("");
    var q = $("#quotes");
    if (q) q.innerHTML = KZ.testimonials.map(quoteCard).join("");
  }

  function renderStats() {
    var s = $("#stats");
    if (!s) return;
    s.innerHTML = KZ.stats.map(function (st) {
      return '<div class="stat"><b data-count="' + st.value + '" data-suffix="' + (st.suffix || "") +
        '" data-decimals="' + (st.decimals || 0) + '">0</b><span>' + esc(KZ.pick(st.label, lang())) + '</span></div>';
    }).join("");
    initCounters();
  }

  function coursesWord(n) {
    if (lang() === "en") return n + (n === 1 ? " course" : " courses");
    if (n === 1) return "دورة واحدة";
    if (n === 2) return "دورتان";
    return n + " دورات";
  }

  function renderCoursesPage() {
    var grid = $("#courseGrid");
    if (!grid) return;
    var chips = $("#catChips");
    var search = $("#courseSearch");
    var sort = $("#courseSort");
    var count = $("#resultCount");
    var state = { cat: "all", q: "", sort: "popular" };

    if (chips && !chips.dataset.built) {
      chips.dataset.built = "1";
      chips.innerHTML = '<button class="chip-btn" data-cat="all" aria-pressed="true">' + esc(KZ.tx("filter.all")) + '</button>' +
        KZ.categories.map(function (c) {
          return '<button class="chip-btn" data-cat="' + c.slug + '" aria-pressed="false">' + esc(KZ.pick(c.name, lang())) + '</button>';
        }).join("");
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]");
        if (!b) return;
        state.cat = b.getAttribute("data-cat");
        $$("[data-cat]", chips).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        draw();
      });
    }
    if (search && !search.dataset.bound) {
      search.dataset.bound = "1";
      search.addEventListener("input", function () { state.q = search.value.trim().toLowerCase(); draw(); });
    }
    if (sort && !sort.dataset.bound) {
      sort.dataset.bound = "1";
      sort.addEventListener("change", function () { state.sort = sort.value; draw(); });
    }

    function draw() {
      var list = KZ.courses.filter(function (c) {
        if (state.cat !== "all" && c.category !== state.cat) return false;
        if (!state.q) return true;
        var hay = [KZ.pick(c.title, lang()), KZ.pick(c.summary, lang()), KZ.pick(catOf(c.category).name || {}, lang()),
          KZ.pick(teacherOf(c.teacher).name || {}, lang())].join(" ").toLowerCase();
        return hay.indexOf(state.q) !== -1;
      });
      if (state.sort === "priceAsc") list.sort(function (a, b) { return a.price - b.price; });
      else if (state.sort === "priceDesc") list.sort(function (a, b) { return b.price - a.price; });
      else if (state.sort === "rating") list.sort(function (a, b) { return b.rating - a.rating; });
      else list.sort(function (a, b) { return b.reviews - a.reviews; });

      grid.innerHTML = list.length
        ? list.map(function (c, i) { var copy = Object.assign({}, c); copy._i = i; return courseCard(copy); }).join("")
        : '<div class="empty"><b>' + esc(KZ.tx("empty.title")) + '</b><p>' + esc(KZ.tx("empty.text")) + '</p></div>';
      if (count) {
        count.textContent = lang() === "ar"
          ? (list.length === 1 ? "دورة واحدة" : list.length + " دورات")
          : (list.length + (list.length === 1 ? " course" : " courses"));
      }
      $$("[data-reveal]", grid).forEach(function (n, i) {
        setTimeout(function () { n.classList.add("is-in"); }, 40 + i * 55);
      });
    }
    draw();
  }

  function renderCoursePage() {
    var root = $("#courseDetail");
    if (!root) return;
    var slug = new URLSearchParams(location.search).get("id") || "";
    KZ.api.course(slug).then(function (c) {
      if (!c) {
        root.innerHTML = '<div class="panel" style="text-align:center"><h3>' + esc(KZ.tx("nf.title")) + '</h3>' +
          '<p style="margin:10px 0 18px">' + esc(KZ.tx("nf.text")) + '</p>' +
          '<a class="btn btn-primary" href="courses.html">' + esc(KZ.tx("nav.courses")) + '</a></div>';
        return;
      }
      drawCourse(c);
    });
  }

  function drawCourse(c) {
    var t = teacherOf(c.teacher);
    var cat = catOf(c.category);
    var L = lang();
    document.title = KZ.pick(c.title, L) + " | " + (L === "ar" ? "كوزينة" : "Kouzina");
    var lessonsHtml = c.lessons.map(function (l, i) {
      return '<li class="lesson">' +
        '<span class="n">' + (i + 1) + '</span>' +
        '<span class="t">' + esc(KZ.pick(l.title, L)) + '</span>' +
        (l.free ? '<span class="free">' + esc(KZ.tx("common.free")) + '</span>' : '') +
        '<span class="d">' + esc(l.minutes + " " + KZ.tx("common.minutes")) + '</span>' +
      '</li>';
    }).join("");

    var reviews = KZ.testimonials.map(function (q) {
      return '<div class="review"><span class="mono ' + esc(q.tone || "") + '" aria-hidden="true">' + esc(q.mono) + '</span>' +
        '<div><time>' + esc(KZ.pick(q.role, L)) + '</time>' +
        '<p>' + esc(KZ.pick(q.body, L)) + '</p></div></div>';
    }).join("");

    var related = KZ.courses.filter(function (x) { return x.slug !== c.slug; })
      .sort(function (a, b) {
        var sa = (a.category === c.category ? 2 : 0) + (a.teacher === c.teacher ? 1 : 0);
        var sb = (b.category === c.category ? 2 : 0) + (b.teacher === c.teacher ? 1 : 0);
        return sb - sa;
      }).slice(0, 3);

    $("#courseDetail").innerHTML = '' +
      '<div class="crumbs"><a href="index.html">' + esc(KZ.tx("nav.home")) + '</a><span>/</span>' +
        '<a href="courses.html">' + esc(KZ.tx("detail.breadcrumb")) + '</a><span>/</span>' +
        '<span style="opacity:1;color:var(--ink-soft)">' + esc(KZ.pick(c.title, L)) + '</span></div>' +
      '<div class="detail-grid">' +
        '<div class="detail">' +
          '<span class="course-cat">' + esc(KZ.pick(cat.name || {}, L)) + '</span>' +
          '<h1>' + esc(KZ.pick(c.title, L)) + '</h1>' +
          '<p class="lead">' + esc(KZ.pick(c.summary, L)) + '</p>' +
          '<div class="meta-row" style="margin-top:18px">' +
            '<span class="meta-pill">' + I.level + esc(KZ.pick(KZ.levels[c.level] || {}, L)) + '</span>' +
            '<span class="meta-pill">' + I.play + esc(KZ.lessonCount(c.lessons.length, L)) + '</span>' +
            '<span class="meta-pill">' + I.clock + esc(KZ.hours(c.minutes, L)) + '</span>' +
            '<span class="meta-pill rating">' + I.star + esc(String(c.rating)) + ' · ' + c.reviews + ' ' + esc(KZ.tx("common.rating")) + '</span>' +
          '</div>' +
          '<div class="teacher" style="gap:11px">' + (t.photo ? '<span class="avatar">' + pic(t.photo, "34px") + '</span>' : '<span class="mono ' + esc(t.tone || "") + '">' + esc(t.mono) + '</span>') +
            '<span><b style="font-family:var(--font-display)">' + esc(KZ.pick(t.name || {}, L)) + '</b> · ' + esc(KZ.pick(t.role || {}, L)) + '</span></div>' +
          '<div class="detail-media">' + pic(c.photo, "(max-width: 1024px) 92vw, 62vw", { eager: true }) + '</div>' +
        '</div>' +
        '<aside class="enrol" id="enrol">' +
          '<div class="price-line"><span class="price-now">' + esc(KZ.money(c.price, L)) + '</span>' +
            (c.oldPrice ? '<span class="price-old">' + esc(KZ.money(c.oldPrice, L)) + '</span>' : '') +
            (c.oldPrice ? '<span class="save-badge" dir="ltr">-' + Math.round((1 - c.price / c.oldPrice) * 100) + '%</span>' : '') +
          '</div>' +
          '<div class="seats"><i></i>' + esc(KZ.tx("detail.seats")) + '</div>' +
          '<a class="btn btn-primary btn-block" href="#enrolForm">' + esc(KZ.tx("detail.enrol")) + '</a>' +
          '<ul class="includes">' +
            ["detail.inc1", "detail.inc2", "detail.inc3", "detail.inc4", "detail.inc5"].map(function (k) {
              return '<li>' + I.check + esc(KZ.tx(k)) + '</li>';
            }).join("") +
          '</ul>' +
          '<form class="enrol-form" id="enrolForm" novalidate>' +
            '<div class="field"><label for="f-name">' + esc(KZ.tx("detail.name")) + '</label>' +
              '<input id="f-name" name="name" autocomplete="name" required><span class="field-error"></span></div>' +
            '<div class="field"><label for="f-email">' + esc(KZ.tx("detail.email")) + '</label>' +
              '<input id="f-email" name="email" type="email" autocomplete="email" dir="ltr" required><span class="field-error"></span></div>' +
            '<div class="field"><label for="f-phone">' + esc(KZ.tx("detail.phone")) + '</label>' +
              '<input id="f-phone" name="phone" type="tel" autocomplete="tel" dir="ltr" placeholder="01xxxxxxxxx"><span class="field-error"></span></div>' +
            '<div class="field"><label for="f-coupon">' + esc(KZ.tx("detail.coupon")) + '</label>' +
              '<input id="f-coupon" name="coupon" dir="ltr"></div>' +
            '<button class="btn btn-primary btn-block" type="submit">' + esc(KZ.tx("detail.submit")) + '</button>' +
            '<p class="form-note">' + esc(KZ.tx("detail.formnote")) + '</p>' +
          '</form>' +
        '</aside>' +
      '</div>' +
      '<div class="detail-body">' +
        '<div>' +
          '<div class="panel"><h3>' + esc(KZ.tx("detail.about")) + '</h3><p>' + esc(KZ.pick(c.description, L)) + '</p></div>' +
          '<div class="panel"><h3>' + esc(KZ.tx("detail.learn")) + '</h3><ul class="learn-list">' +
            (c.learn[L] || c.learn.ar).map(function (x) { return '<li>' + I.check + esc(x) + '</li>'; }).join("") +
          '</ul></div>' +
          '<div class="panel"><h3>' + esc(KZ.tx("detail.curriculum")) + '</h3><ul>' + lessonsHtml + '</ul></div>' +
          '<div class="panel"><h3>' + esc(KZ.tx("detail.reviews")) + '</h3>' + reviews + '</div>' +
        '</div>' +
        '<div>' +
          '<div class="panel"><h3>' + esc(KZ.tx("detail.yourTeacher")) + '</h3>' +
            '<div class="teacher-card">' + (t.photo ? '<span class="avatar avatar-lg">' + pic(t.photo, "58px") + '</span>' : '<span class="mono ' + esc(t.tone || "") + '">' + esc(t.mono) + '</span>') +
              '<div><b>' + esc(KZ.pick(t.name || {}, L)) + '</b><span>' + esc(KZ.pick(t.role || {}, L)) + '</span>' +
              '<p>' + esc(KZ.pick(t.bio || {}, L)) + '</p></div></div>' +
          '</div>' +
          '<div class="panel"><h3>' + esc(KZ.tx("detail.related")) + '</h3>' +
            related.map(function (r) {
              return '<a class="mini-teacher" style="margin-bottom:10px" href="course.html?id=' + encodeURIComponent(r.slug) + '">' +
                '<span class="mono">' + esc(KZ.pick(r.title, L).slice(0, 1)) + '</span>' +
                '<span><b>' + esc(KZ.pick(r.title, L)) + '</b><span>' + esc(KZ.money(r.price, L)) + '</span></span></a>';
            }).join("") +
          '</div>' +
        '</div>' +
      '</div>';

    bindEnrol(c);
  }

  function bindEnrol(course) {
    var form = $("#enrolForm");
    if (!form) return;
    var card = $("#enrol");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name, email = form.elements.email, phone = form.elements.phone;
      var ok = true;
      function mark(input, msg) {
        var field = input.closest(".field");
        field.classList.toggle("has-error", !!msg);
        field.querySelector(".field-error").textContent = msg || "";
        if (msg) ok = false;
      }
      mark(name, name.value.trim().length < 3 ? KZ.tx("detail.err.name") : "");
      mark(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? "" : KZ.tx("detail.err.email"));
      var digits = phone.value.replace(/\D/g, "");
      mark(phone, phone.value.trim() && (digits.length < 8 || digits.length > 15) ? KZ.tx("detail.err.phone") : "");
      if (!ok) { (form.querySelector(".has-error input") || name).focus(); return; }

      var btn = form.querySelector("button[type=submit]");
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = lang() === "ar" ? "جارٍ التسجيل…" : "Sending…";
      KZ.api.enroll({
        courseSlug: course.slug, courseTitle: KZ.pick(course.title, "ar"),
        name: name.value.trim(), email: email.value.trim(),
        phone: phone.value.trim(), coupon: form.elements.coupon.value.trim(), locale: lang()
      }).then(function (res) {
        var ref = (res.enrollment && res.enrollment.reference) || "KZ-000000";
        var success = document.createElement("div");
        success.className = "enrol-success";
        success.innerHTML = '<div class="tick">' + I.check + '</div>' +
          '<b>' + esc(KZ.tx("detail.success.title")) + '</b>' +
          '<p>' + esc(KZ.tx("detail.success.text")) + '</p>' +
          '<span class="ref">' + esc(KZ.tx("detail.success.ref")) + ": " + esc(ref) + '</span>' +
          '<div style="margin-top:16px"><a class="btn btn-ghost btn-sm" href="courses.html">' + esc(KZ.tx("detail.success.again")) + '</a></div>';
        var head = card.querySelector(".price-line");
        card.innerHTML = "";
        card.appendChild(success);
        card.setAttribute("data-booked", "1");
        if (head) card.insertBefore(head, success);
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = label;
        var note = form.querySelector(".form-note");
        if (note) { note.textContent = KZ.tx("detail.err.generic"); note.style.color = "#B3261E"; }
      });
    });
  }

  function renderTeachersPage() {
    var grid = $("#teacherGrid");
    if (!grid) return;
    grid.innerHTML = KZ.teachers.map(function (t, i) {
      var count = KZ.courses.filter(function (c) { return c.teacher === t.slug; }).length;
      var specs = (t.specialties[lang()] || t.specialties.ar).map(function (s) {
        return '<span class="tag">' + esc(s) + '</span>';
      }).join("");
      return '<article class="teacher-full" data-reveal style="--i:' + i + '">' +
        (t.photo ? '<span class="avatar avatar-lg">' + pic(t.photo, "72px") + '</span>' : '<span class="mono ' + esc(t.tone || "") + '">' + esc(t.mono) + '</span>') +
        '<div><h3>' + esc(KZ.pick(t.name, lang())) + '</h3>' +
          '<div class="role">' + esc(KZ.pick(t.role, lang())) + '</div>' +
          '<p>' + esc(KZ.pick(t.bio, lang())) + '</p>' +
          '<div class="course-meta" style="margin-top:12px">' +
            '<span class="rating">' + I.star + esc(String(t.rating)) + '</span>' +
            '<span>' + I.play + esc(coursesWord(count)) + '</span>' +
            '<span>' + I.clock + t.students.toLocaleString("en-US") + ' ' + esc(KZ.tx("teacher.students")) + '</span>' +
          '</div><div class="tags">' + specs + '</div></div>' +
      '</article>';
    }).join("");
    $$("[data-reveal]", grid).forEach(function (n, i) { setTimeout(function () { n.classList.add("is-in"); }, 60 + i * 80); });
  }

  /* ------------------------------------------------ forms */
  function initForms() {
    /* render() runs again on every language switch, and these two forms live in
       the HTML rather than being re-created by a render, so binding on each pass
       stacked a second listener and posted every message twice. Mark them. */
    var news = $("#newsForm");
    if (news && news.dataset.bound) return;
    if (news) {
      news.dataset.bound = "1";
      news.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = news.querySelector("input[type=email]");
        var email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          input.focus(); input.style.borderColor = "#E06A5E"; return;
        }
        KZ.api.subscribe({ email: email, locale: lang() }).then(function () {
          news.outerHTML = '<p class="form-note" style="color:var(--rose-700);font-weight:600;font-size:.95rem">' +
            esc(KZ.tx("cta.done")) + '</p>';
        });
      });
    }
    var contact = $("#contactForm");
    if (contact && contact.dataset.bound) return;
    if (contact) {
      contact.dataset.bound = "1";
      contact.addEventListener("submit", function (e) {
        e.preventDefault();
        var f = contact.elements;
        var ok = true;
        [["name", 2], ["subject", 2], ["message", 5]].forEach(function (pair) {
          var input = f[pair[0]];
          var bad = input.value.trim().length < pair[1];
          input.closest(".field").classList.toggle("has-error", bad);
          if (bad) ok = false;
        });
        var badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim());
        f.email.closest(".field").classList.toggle("has-error", badEmail);
        if (badEmail) ok = false;
        if (!ok) return;
        var btn = contact.querySelector("button[type=submit]");
        btn.disabled = true;
        KZ.api.message({
          name: f.name.value.trim(), email: f.email.value.trim(),
          subject: f.subject.value.trim(), body: f.message.value.trim(), locale: lang()
        }).then(function () {
          contact.innerHTML = '<div class="enrol-success"><div class="tick">' + I.check + '</div>' +
            '<b>' + esc(KZ.tx("contact.done")) + '</b></div>';
        }).catch(function () {
          btn.disabled = false;
          var note = contact.querySelector(".form-note");
          if (note) { note.textContent = KZ.tx("contact.err"); note.style.color = "#B3261E"; }
        });
      });
    }
  }

  /* ------------------------------------------------ boot */
  function render() {
    renderPartners();
    renderStats();
    if (page === "home") renderHome();
    if (page === "courses") renderCoursesPage();
    if (page === "course") renderCoursePage();
    if (page === "teachers") renderTeachersPage();
    initForms();
    var t = document.body.getAttribute("data-title-" + lang());
    if (t) document.title = t;
    $$("[data-reveal]").forEach(function (n) {
      if (!n.classList.contains("is-in") && n.getBoundingClientRect().top < window.innerHeight) n.classList.add("is-in");
    });
  }

  KZ.onLang = function () { render(); };

  document.addEventListener("DOMContentLoaded", function () {
    KZ.applyLang(KZ.lang);
    initChrome();
    render();
  });
})();

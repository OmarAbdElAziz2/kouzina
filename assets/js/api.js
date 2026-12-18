/* كوزينة — data layer.
   The build ships pointed at the live service: every call goes to
   `${API_BASE}/api/kouzina/...`.
   A page can set window.API_BASE before this file loads to override it;
   an empty string runs the site from assets/js/data.js with enrolments kept
   in this browser, which is what offline development uses. */
window.API_BASE = window.API_BASE || "https://instinct-api.vercel.app";
window.API_SLUG = "kouzina";

(function () {
  var KZ = (window.KZ = window.KZ || {});

  function base() { return String(window.API_BASE || "").replace(/\/+$/, ""); }
  function url(path) { return base() + "/api/" + window.API_SLUG + path; }
  function online() { return base() !== ""; }

  function readLocal(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
  }
  function writeLocal(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function request(path, options) {
    var opts = options || {};
    var init = { method: opts.method || "GET", headers: { "Accept": "application/json" } };
    if (opts.body) {
      init.headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(opts.body);
    }
    return fetch(url(path), init).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) {
          var err = new Error((data && data.error) || ("http_" + res.status));
          err.status = res.status;
          err.data = data;
          throw err;
        }
        return data;
      });
    });
  }

  function reference() {
    var alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 6; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
    return "KZ-" + out;
  }

  /* The API stores the instructor link as `teacherSlug`; the pages read
     `course.teacher`. Normalise once, here, so both sources behave the same. */
  function normalize(course) {
    if (!course) return course;
    var out = Object.assign({}, course);
    if (!out.teacher) out.teacher = out.teacherSlug || "";
    if (out.teacher && typeof out.teacher === "object") out.teacher = out.teacher.slug || "";
    if (!out.lessons) out.lessons = [];
    /* The API carries the course facts, not the artwork: the photograph and the
       illustration live with the build. Borrow them from the local record with
       the same slug so a course served by the API still shows its photograph. */
    if (!out.photo || !out.art) {
      var local = null;
      (KZ.courses || []).forEach(function (c) { if (c.slug === out.slug) local = c; });
      if (local) {
        if (!out.photo) out.photo = local.photo;
        if (!out.art) out.art = local.art;
        if (out.rating == null) out.rating = local.rating;
        if (out.reviews == null) out.reviews = local.reviews;
      }
    }
    return out;
  }

  var api = {
    online: online,
    courses: function () {
      if (!online()) return Promise.resolve(KZ.courses.slice());
      return request("/courses").then(function (d) { return (d.courses || []).map(normalize); })
        .catch(function () { return KZ.courses.slice().map(normalize); });   /* service down: the local catalogue keeps the page usable */
    },
    course: function (slug) {
      if (!online()) {
        var local = KZ.courses.filter(function (c) { return c.slug === slug; })[0] || null;
        return Promise.resolve(normalize(local));
      }
      return request("/courses/" + encodeURIComponent(slug)).then(function (d) { return normalize(d.course); })
        .catch(function () { return normalize(KZ.courses.filter(function (c) { return c.slug === slug; })[0] || null); });
    },
    teachers: function () {
      if (!online()) return Promise.resolve(KZ.teachers.slice());
      return request("/instructors").then(function (d) { return d.instructors || []; })
        .catch(function () { return KZ.teachers.slice(); });
    },
    testimonials: function () {
      if (!online()) return Promise.resolve(KZ.testimonials.slice());
      return request("/testimonials").then(function (d) { return d.testimonials || []; });
    },
    partners: function () {
      if (!online()) return Promise.resolve(KZ.partners.slice());
      return request("/partners").then(function (d) { return d.partners || []; });
    },
    enroll: function (payload) {
      if (!online()) {
        var list = readLocal("kz-enrollments", []);
        var record = {
          reference: reference(), courseSlug: payload.courseSlug, name: payload.name,
          email: payload.email, phone: payload.phone || "", coupon: payload.coupon || "",
          createdAt: new Date().toISOString()
        };
        list.push(record);
        writeLocal("kz-enrollments", list);
        return Promise.resolve({ ok: true, enrollment: record, storage: "local" });
      }
      return request("/enrollments", { method: "POST", body: payload });
    },
    message: function (payload) {
      if (!online()) {
        var list = readLocal("kz-messages", []);
        list.push({ id: reference(), at: new Date().toISOString(), subject: payload.subject, email: payload.email });
        writeLocal("kz-messages", list);
        return Promise.resolve({ ok: true, storage: "local" });
      }
      return request("/messages", { method: "POST", body: payload });
    },
    subscribe: function (payload) {
      if (!online()) {
        var list = readLocal("kz-subscribers", []);
        if (list.indexOf(payload.email) === -1) list.push(payload.email);
        writeLocal("kz-subscribers", list);
        return Promise.resolve({ ok: true, storage: "local" });
      }
      return request("/subscribers", { method: "POST", body: payload });
    }
  };

  KZ.api = api;
})();

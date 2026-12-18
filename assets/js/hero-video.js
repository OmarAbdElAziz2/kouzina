/* The hero loop is pre-rendered: a seven second turn of the dish, muted, no
   audio track, poster as its own first frame. This file decides whether the
   video is ever loaded at all, and stops it when nobody is looking. */
(function () {
  var box = document.querySelector(".card3d.front .hero-media");
  var v = box && box.querySelector("video.hero-loop");
  if (!v) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var saveData = navigator.connection && navigator.connection.saveData;

  function wants() {
    return !reduce.matches && !saveData;
  }
  function play() {
    if (!wants() || !visible || document.hidden) return;
    /* preload is none until we decide to load: nothing downloads for a visitor
       who will never see the loop move. */
    if (v.preload !== "auto") { v.preload = "auto"; v.load(); }
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function stop() {
    try { v.pause(); v.currentTime = 0; } catch (e) {}
  }

  var visible = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        visible = e.isIntersecting;
        if (visible) play(); else stop();
      });
    }, { threshold: 0.15 }).observe(v);
  } else {
    visible = true;
    play();
  }

  document.addEventListener("visibilitychange", function () {
    document.hidden ? stop() : play();
  });
  if (reduce.addEventListener) reduce.addEventListener("change", function () { wants() ? play() : stop(); });
  if (wants()) play();
})();

/* The hero loop is pre-rendered: a 7 second turn of the dish, 720x540, muted,
   no audio track. This file only manages when it is allowed to run. */
(function () {
  var v = document.querySelector(".card3d.front .thumb video.hero-loop");
  if (!v) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function hold() {
    try { v.pause(); v.currentTime = 0; } catch (e) {}
  }
  function run() {
    if (reduce.matches) return hold();
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  if (reduce.matches || (navigator.connection && navigator.connection.saveData)) hold();
  else run();
  if (reduce.addEventListener) reduce.addEventListener("change", function () { reduce.matches ? hold() : run(); });

  /* Stop the decode when the card is off screen or the tab is hidden. */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.isIntersecting ? run() : hold(); });
    }, { threshold: 0.15 }).observe(v);
  }
  document.addEventListener("visibilitychange", function () {
    document.hidden ? hold() : run();
  });
})();

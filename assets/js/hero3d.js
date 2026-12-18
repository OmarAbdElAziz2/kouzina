/* Loads the hero 3D only after the page is painted and the card is on screen.
   The photograph stays as the poster underneath, so first paint never waits for
   three.js, a slow phone never gets a blank box, and reduced-motion or
   no-WebGL visitors keep the still. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var thumb = document.querySelector(".card3d.front .thumb");
  var deck = document.getElementById("deck");
  if (!thumb || !deck) return;

  function hasWebGL() {
    try {
      var c = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
    } catch (e) {
      return false;
    }
  }

  var started = false, scene = null, visible = false;

  function capable() {
    if (/[?&]force3d=1/.test(location.search)) return hasWebGL();
    if (reduce.matches) return false;
    if (!hasWebGL()) return false;
    if (navigator.connection && navigator.connection.saveData) return false;
    var cores = navigator.hardwareConcurrency || 2;
    if (cores < 2) return false;
    if (navigator.deviceMemory && navigator.deviceMemory < 2) return false;
    return true;
  }

  function boot() {
    if (started || !capable()) return;
    started = true;
    import("./scene3d.js")
      .then(function (mod) {
        var lowPower = (navigator.deviceMemory || 4) < 6 || window.innerWidth < 700 || (navigator.hardwareConcurrency || 2) < 4;
        scene = mod.createScene(thumb, {
          lowPower: lowPower,
          onTooHeavy: function (ms) {
            /* Honest fallback: a scene that cannot hold the frame budget gives
               the card back to the photograph. */
            if (window.__kouzina3d) window.__kouzina3d.fallbackMs = ms;
            if (scene) { scene.dispose(); scene = null; }
            thumb.classList.remove("has-3d");
          }
        });
        thumb.classList.add("has-3d");
        if (visible) {
          scene.start();
          requestAnimationFrame(function () { scene && scene.reveal(); });
        }
        window.addEventListener("resize", function () { scene && scene.resize(); }, { passive: true });
      })
      .catch(function () { started = false; });
  }

  /* Nothing downloads until the card is actually in view. */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        visible = e.isIntersecting;
        if (visible) {
          boot();
          if (scene) scene.start();
        } else if (scene) {
          scene.stop();
        }
      });
    }, { rootMargin: "120px", threshold: 0.2 });
    io.observe(thumb);
  } else {
    visible = true;
    boot();
  }

  document.addEventListener("visibilitychange", function () {
    if (!scene) return;
    if (document.hidden) scene.stop();
    else if (visible) scene.start();
  });

  /* Tilt follows the pointer on any device that has one; on touch the plate
     simply keeps turning. */
  deck.addEventListener("pointermove", function (e) {
    if (!scene) return;
    var r = deck.getBoundingClientRect();
    scene.pointer((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
  }, { passive: true });
  deck.addEventListener("pointerleave", function () { scene && scene.pointer(0, 0); }, { passive: true });

  /* Start the download only once the page itself is idle. */
  function idle() {
    if (window.requestIdleCallback) window.requestIdleCallback(boot, { timeout: 2500 });
    else setTimeout(boot, 900);
  }
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
})();

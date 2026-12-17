/* Scroll reveals for the PH 320 portfolio.
   Loaded in <head> so the hidden starting state applies before the first paint.
   Skipped entirely when the visitor has asked for reduced motion. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  root.classList.add("motion-ready");

  function start() {
    var blocks = document.querySelectorAll(
      ".page-main > section, .page-main > article, .page-main > .back-link"
    );

    // Number the items inside each block so they arrive one after another.
    blocks.forEach(function (block) {
      block
        .querySelectorAll(".portfolio-card, .post-card, .writeups > li, .skill")
        .forEach(function (item, i) {
          item.style.setProperty("--i", Math.min(i, 9));
        });
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var block = entry.target;
          block.classList.add("in-view");
          observer.unobserve(block);
          // Once everything has arrived, drop the stagger so hover responds instantly.
          setTimeout(function () {
            block.classList.add("settled");
          }, 1600);
        });
      },
      { rootMargin: "0px", threshold: 0 }
    );

    blocks.forEach(function (block) {
      observer.observe(block);
    });

    // Printing should always show the whole page.
    window.addEventListener("beforeprint", function () {
      blocks.forEach(function (block) {
        block.classList.add("in-view", "settled");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

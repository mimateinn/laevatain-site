(() => {
  const head = document.getElementById("site-head");
  if (!head) return;

  let ticking = false;
  const update = () => {
    head.classList.toggle("is-scrolled", window.scrollY > 28);
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

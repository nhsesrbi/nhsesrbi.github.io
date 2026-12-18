(function () {
  const path = window.location.pathname;
  const isHome = path.endsWith("/") || path.endsWith("/index.html");
  if (!isHome) return;

  const reset = () => {
    const side = document.querySelector(".wy-side-scroll");
    if (side) side.scrollTop = 0;
  };

  window.addEventListener("load", () => {
    reset();
    setTimeout(reset, 100);
  });
})();
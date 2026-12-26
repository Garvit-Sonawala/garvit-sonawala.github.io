// Nav hides while scrolling down and returns on scroll up or at the top of the page.
(function () {
  var nav = document.querySelector('.topnav'); if (!nav) return;
  var last = window.scrollY;
  function update() {
    var y = Math.max(0, window.scrollY), d = y - last;
    nav.classList.toggle('is-over', y > 8);
    if (y < 80) nav.classList.remove('is-away');
    else if (Math.abs(d) < 6) return;      // ignore tiny jitters
    else nav.classList.toggle('is-away', d > 0);
    last = y;
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

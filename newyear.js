/* mclothes ամանորյա ձևավորում. հեռացնելու համար ջնջիր <script> տողը */
(function () {
  function init() {
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var css = document.createElement('style');
    css.textContent =
      '.ny{position:fixed;pointer-events:none;z-index:9999}' +
      '.ny-line{top:0;left:0;width:100%;height:64px;display:flex;justify-content:space-around;overflow:hidden;border-top:2px solid #1f5c4a}' +
      '.ny-line svg{width:34px;height:44px;transform-origin:50% 0;animation:ny-sw 3s ease-in-out infinite alternate}' +
      '@keyframes ny-sw{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}' +
      '.ny-snow{inset:0;width:100%;height:100%}' +
      '.ny-card{right:16px;bottom:16px;max-width:260px;background:#8e1b2e;color:#fff;padding:16px 42px 16px 18px;border-radius:4px 22px 4px 22px;font:16px/1.45 Georgia,serif;pointer-events:auto;box-shadow:0 8px 24px #0004}' +
      '.ny-card button{position:absolute;top:4px;right:6px;width:32px;height:32px;background:none;border:0;color:#fff;font-size:22px;cursor:pointer}' +
      '@media(prefers-reduced-motion:reduce){.ny-line svg{animation:none}}';
    document.head.appendChild(css);

    /* փոքրիկ հագուստներ՝ պարանից կախված */
    var shapes = [
      'M9 12L3 18l4 6 4-3v17h12V21l4 3 4-6-6-6h-4q-4 5-8 0z', /* սվիտեր */
      'M11 11h11v17l-7 10q-7 3-9-4l5-7z',                     /* գուլպա */
      'M10 38V20q0-10 8-10t8 10v3q7-2 6 4l-6 6v5z'            /* ձեռնոց */
    ];
    var colors = ['#c8374d', '#1f7a5c', '#e0a526', '#3a63b0'];
    var line = document.createElement('div');
    line.className = 'ny ny-line';
    line.setAttribute('aria-hidden', 'true');
    var n = Math.max(6, Math.floor(innerWidth / 70)), html = '';
    for (var i = 0; i < n; i++) {
      html += '<svg viewBox="0 0 34 44" style="animation-delay:-' + (i % 5) * 0.6 + 's">' +
        '<path d="M17 0v12" stroke="#1f5c4a" stroke-width="1.5"/>' +
        '<path d="' + shapes[i % 3] + '" fill="' + colors[i % 4] + '"/></svg>';
    }
    line.innerHTML = html;
    document.body.appendChild(line);

    var card = document.createElement('div');
    card.className = 'ny ny-card';
    card.innerHTML = 'Շնորհավոր Ամանոր և Սուրբ Ծնունդ։<br>Թող նոր տարին քեզ սազի։' +
      '<button type="button" aria-label="Փակել">×</button>';
    card.querySelector('button').onclick = function () { card.remove(); };
    document.body.appendChild(card);

    if (still) return;
    var c = document.createElement('canvas'), x = c.getContext('2d');
    c.className = 'ny ny-snow';
    document.body.appendChild(c);
    function size() { c.width = innerWidth; c.height = innerHeight; }
    size();
    addEventListener('resize', size);
    var flakes = [];
    for (var j = 0; j < 60; j++) {
      flakes.push({ x: Math.random(), y: Math.random() * innerHeight, r: 1 + Math.random() * 2.5 });
    }
    (function draw() {
      x.clearRect(0, 0, c.width, c.height);
      x.fillStyle = 'rgba(160,190,230,.75)';
      flakes.forEach(function (f) {
        f.y = (f.y + f.r * 0.35) % c.height;
        x.beginPath();
        x.arc(f.x * c.width + Math.sin(f.y / 40) * 12, f.y, f.r, 0, 7);
        x.fill();
      });
      requestAnimationFrame(draw);
    })();
  }
  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();

/* The open seat, moving.
   Any svg[data-circle-turn] holds a ring group [data-ring] of seats [data-seat],
   placed clockwise from the top in equal steps, and a glow [data-halo] at the
   open seat. A hand goes up on a seat somewhere around the ring; the ring turns
   to bring that seat to the top; it comes into the open seat, speaks, and goes
   back. The next hand rises 3, 5, 7 or 9 seats along, so the turns never feel
   like a queue. Still for anyone who prefers reduced motion. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function tween(ms, fn) {
    return new Promise(function (done) {
      var t0 = null;
      function frame(now) {
        if (t0 === null) t0 = now;
        var t = Math.min(1, (now - t0) / ms);
        fn(ease(t));
        if (t < 1) requestAnimationFrame(frame); else done();
      }
      requestAnimationFrame(frame);
    });
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function makeHand() {
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'ct-hand');
    g.innerHTML =
      '<rect x="-6" y="-8" width="2.8" height="9" rx="1.4"/>' +
      '<rect x="-2.6" y="-10.5" width="2.8" height="11" rx="1.4"/>' +
      '<rect x="0.8" y="-10" width="2.8" height="10.5" rx="1.4"/>' +
      '<rect x="4.2" y="-7.5" width="2.8" height="8.5" rx="1.4"/>' +
      '<rect x="-10.6" y="-1.5" width="2.8" height="8" rx="1.4" transform="rotate(-35 -9.2 2.5)"/>' +
      '<rect x="-6.4" y="-1" width="13.4" height="9.5" rx="3.6"/>';
    return g;
  }

  function run(svg) {
    var d = svg.dataset;
    var cx = +d.cx || 200, cy = +d.cy || 200, step = +d.step || 20;
    var rOut = +d.r || 140, inward = +d.inward || 60;
    var ring = svg.querySelector('[data-ring]');
    var seats = Array.prototype.slice.call(ring.querySelectorAll('[data-seat]'));
    var n = seats.length, rot = 0, top = 0, turnNo = 0;
    var skips = [3, 5, 7, 9];

    function turn() {
      var k = skips[turnNo++ % skips.length];
      var idx = (top + k) % n, seat = seats[idx];
      var base = -90 + idx * step, rad = base * Math.PI / 180;
      var hx = cx + (rOut + 27) * Math.cos(rad), hy = cy + (rOut + 27) * Math.sin(rad);
      var hand = makeHand();
      ring.appendChild(hand);
      var place = 'translate(' + hx.toFixed(1) + ' ' + hy.toFixed(1) + ') rotate(' + (base + 90) + ')';
      var r0 = rot, r1 = rot - k * step;
      var dx = -Math.cos(rad) * inward, dy = -Math.sin(rad) * inward;
      return tween(380, function (t) { hand.setAttribute('transform', place + ' scale(' + (0.3 + 1.2 * t).toFixed(3) + ')'); hand.setAttribute('opacity', t.toFixed(3)); })
        .then(function () { return wait(500); })
        .then(function () {
          return tween(520 + 140 * k, function (t) {
            rot = r0 + (r1 - r0) * t;
            ring.setAttribute('transform', 'rotate(' + rot.toFixed(2) + ' ' + cx + ' ' + cy + ')');
          });
        })
        .then(function () {
          top = idx;
          return tween(950, function (t) {
            seat.setAttribute('transform', 'translate(' + (dx * t).toFixed(2) + ' ' + (dy * t).toFixed(2) + ')');
            hand.setAttribute('opacity', (1 - t).toFixed(3));
          });
        })
        .then(function () {
          hand.remove();
          seat.classList.add('is-speaking');
          svg.classList.add('has-voice');
          return wait(2600);
        })
        .then(function () {
          seat.classList.remove('is-speaking');
          svg.classList.remove('has-voice');
          return tween(950, function (t) {
            seat.setAttribute('transform', 'translate(' + (dx * (1 - t)).toFixed(2) + ' ' + (dy * (1 - t)).toFixed(2) + ')');
          });
        })
        .then(function () { seat.removeAttribute('transform'); return wait(700); })
        .then(turn);
    }
    wait(600).then(turn);
  }

  var all = document.querySelectorAll('svg[data-circle-turn]');
  if (!('IntersectionObserver' in window)) { Array.prototype.forEach.call(all, run); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } });
  }, { threshold: .35 });
  Array.prototype.forEach.call(all, function (s) { io.observe(s); });
})();

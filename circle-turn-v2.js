/* The open seat, with hands in order.
   Any svg[data-circle-turn-order] holds a ring group [data-ring] of seats
   [data-seat], placed clockwise from the top in equal steps, and a glow
   [data-halo] at the open seat. Hands go up anywhere around the ring, at
   uneven moments, and each is numbered in the order it rose. The ring turns,
   whichever way is nearer, to bring hand 1 to the open seat; it speaks and goes
   back; then hand 2, then hand 3. A hand may still rise while someone speaks,
   and takes the next number. Still for anyone who prefers reduced motion.
   (circle-turn-v1.js, the single hand, stays for the Pulse of Life pages.) */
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
  function between(a, b) { return a + Math.random() * (b - a); }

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
  function makeNumber(k) {
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'ct-num');
    g.innerHTML = '<circle r="11"/><text text-anchor="middle" dominant-baseline="central" y="0.5">' + k + '</text>';
    return g;
  }

  function run(svg) {
    var d = svg.dataset;
    var cx = +d.cx || 200, cy = +d.cy || 200;
    var rOut = +d.r || 140, inward = +d.inward || 60;
    var perRound = +d.hands || 3;
    var ring = svg.querySelector('[data-ring]');
    var seats = Array.prototype.slice.call(ring.querySelectorAll('[data-seat]'));
    var n = seats.length, step = 360 / n, rot = 0, top = 0;
    var queue = [], raised = 0, busy = {};

    function upright() {
      queue.forEach(function (h) {
        h.num.setAttribute('transform', 'translate(' + h.nx + ' ' + h.ny + ') rotate(' + (-rot).toFixed(2) + ')');
      });
    }

    // A seat away from the open seat and from hands already up.
    function pickSeat() {
      var free = [];
      for (var i = 0; i < n; i++) {
        var dTop = Math.min((i - top + n) % n, (top - i + n) % n);
        if (dTop < 2) continue;
        var near = false;
        for (var j in busy) { var dj = Math.min((i - j + n) % n, (j - i + n) % n); if (dj < 3) near = true; }
        if (!near) free.push(i);
      }
      return free.length ? free[Math.floor(Math.random() * free.length)] : -1;
    }

    function raise() {
      var idx = pickSeat();
      if (idx < 0) return Promise.resolve();
      busy[idx] = true;
      var k = ++raised;
      var base = -90 + idx * step, rad = base * Math.PI / 180;
      var hx = cx + (rOut + 27) * Math.cos(rad), hy = cy + (rOut + 27) * Math.sin(rad);
      var h = {
        idx: idx, base: base, hand: makeHand(), num: makeNumber(k),
        nx: (cx + (rOut + 27) * Math.cos(rad) + 20 * Math.cos(rad + Math.PI / 2)).toFixed(1),
        ny: (cy + (rOut + 27) * Math.sin(rad) + 20 * Math.sin(rad + Math.PI / 2)).toFixed(1)
      };
      var place = 'translate(' + hx.toFixed(1) + ' ' + hy.toFixed(1) + ') rotate(' + (base + 90) + ')';
      ring.appendChild(h.hand); ring.appendChild(h.num);
      queue.push(h); upright();
      return tween(380, function (t) {
        h.hand.setAttribute('transform', place + ' scale(' + (0.3 + 1.2 * t).toFixed(3) + ')');
        h.hand.setAttribute('opacity', t.toFixed(3));
        h.num.setAttribute('opacity', t.toFixed(3));
      });
    }

    function speakNext() {
      var h = queue[0], seat = seats[h.idx];
      var want = -h.idx * step;
      var delta = ((want - rot) % 360 + 540) % 360 - 180;   // nearer way round
      var r0 = rot, r1 = rot + delta;
      var rad = h.base * Math.PI / 180;
      var dx = -Math.cos(rad) * inward, dy = -Math.sin(rad) * inward;
      return tween(520 + 14 * Math.abs(delta), function (t) {
        rot = r0 + (r1 - r0) * t;
        ring.setAttribute('transform', 'rotate(' + rot.toFixed(2) + ' ' + cx + ' ' + cy + ')');
        upright();
      })
        .then(function () {
          top = h.idx;
          return tween(950, function (t) {
            seat.setAttribute('transform', 'translate(' + (dx * t).toFixed(2) + ' ' + (dy * t).toFixed(2) + ')');
            h.hand.setAttribute('opacity', (1 - t).toFixed(3));
            h.num.setAttribute('opacity', (1 - t).toFixed(3));
          });
        })
        .then(function () {
          h.hand.remove(); h.num.remove(); queue.shift(); delete busy[h.idx];
          seat.classList.add('is-speaking');
          svg.classList.add('has-voice');
          // Now and then a hand goes up while someone is speaking.
          var late = raised < perRound && Math.random() < .7
            ? wait(between(500, 1400)).then(raise) : Promise.resolve();
          return Promise.all([wait(2600), late]);
        })
        .then(function () {
          seat.classList.remove('is-speaking');
          svg.classList.remove('has-voice');
          return tween(950, function (t) {
            seat.setAttribute('transform', 'translate(' + (dx * (1 - t)).toFixed(2) + ' ' + (dy * (1 - t)).toFixed(2) + ')');
          });
        })
        .then(function () { seat.removeAttribute('transform'); return wait(600); });
    }

    function round() {
      raised = 0;
      // The first hands rise one after another, at uneven moments.
      var first = 2 + (Math.random() < .5 ? 1 : 0);
      var p = wait(500);
      for (var i = 0; i < first; i++) p = p.then(raise).then(function () { return wait(between(350, 1200)); });
      function drain() {
        if (!queue.length) {
          if (raised < perRound) return raise().then(function () { return wait(700); }).then(drain);
          return wait(1800);
        }
        return speakNext().then(drain);
      }
      return p.then(function () { return wait(400); }).then(drain).then(round);
    }
    round();
  }

  var all = document.querySelectorAll('svg[data-circle-turn-order]');
  if (!('IntersectionObserver' in window)) { Array.prototype.forEach.call(all, run); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } });
  }, { threshold: .35 });
  Array.prototype.forEach.call(all, function (s) { io.observe(s); });
})();

(function () {
  var CFG = { wa: "51999999999" /* <-- CAMBIA: 51 + 9 dígitos */ };
  var MUSIC_SRC = "music/triunfadores.mp3" /* <-- CAMBIA por tu mp3 */,
    MUSIC_VOL = 1;
  var T = new Date("2026-12-18T17:00:00-05:00").getTime(),
    $ = function (i) {
      return document.getElementById(i);
    },
    RM =
      window.matchMedia &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* título animado de la puerta */
  (function () {
    var n = 0,
      h = "";
    ["CHINCHAYSUYO"].forEach(function (w, i) {
      h += (i ? "<br>" : "") + "<b>";
      w.split("").forEach(function (c) {
        h += '<span style="--n:' + n++ + '">' + c + "</span>";
      });
      h += "</b>";
    });
    $("tw").innerHTML = h + '<i class="caret" aria-hidden="true"></i>';
  })();

  /* reveal */
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("on");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".rv").forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 100 + "ms";
    io.observe(el);
  });

  /* cuenta regresiva */
  var last = {},
    cdTitle = $("d").closest("section").querySelector("h2"),
    cdDone = false;
  function tick() {
    var x = Math.max(0, T - Date.now()),
      v = {
        d: Math.floor(x / 864e5),
        h: Math.floor((x % 864e5) / 36e5),
        m: Math.floor((x % 36e5) / 6e4),
        s: Math.floor((x % 6e4) / 1e3),
      };
    for (var k in v) {
      var el = $(k),
        s = String(v[k]);
      if (last[k] !== s) {
        el.textContent = s;
        el.classList.remove("pop");
        void el.offsetWidth;
        el.classList.add("pop");
        last[k] = s;
      }
    }
    if (x === 0 && !cdDone) {
      cdTitle.textContent = "¡Hoy es el gran día!";
      cdDone = true;
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ===== Galería ===== */
  var MS = 5000,
    PH = [
      {
        p: "img/grupal1.jpeg",
        t: "Nuestros pequeños graduados",
        d: "I.E. Chinchaysuyo · Cinco añitos “B”",
      },
      { p: "img/grupal2.jpeg", t: "Promoción 2026", d: "Cinco añitos “B”" },
    ],
    gs = $("gstage"),
    th = $("thumbs"),
    lb = $("lb"),
    gi = 0,
    tm,
    sx = null,
    lastSw = 0,
    E = function (x) {
      return String(x).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    };
  PH.forEach(function (o, k) {
    var d = document.createElement("div");
    d.className = "gs";
    d.innerHTML =
      (o.p
        ? '<div class="bgb" style="background-image:url(\'' +
          o.p +
          '\')"></div><img alt="' +
          E(o.t) +
          '" src="' +
          o.p +
          '" onerror="this.remove()">'
        : '<div class="ph2">📷</div>') +
      '<div class="gc"><p class="scr">' +
      E(o.t) +
      '</p><p class="cap">' +
      E(o.d || "Promoción 2026") +
      "</p></div>";
    gs.appendChild(d);
    var b = document.createElement("button");
    b.className = "th";
    b.setAttribute("aria-label", "Ver foto " + (k + 1));
    b.innerHTML = o.p
      ? '<img alt="" src="' + o.p + '" onerror="this.remove()">'
      : "";
    b.onclick = function () {
      go(k);
      auto();
    };
    th.appendChild(b);
  });
  var sl = gs.querySelectorAll(".gs"),
    tb = th.children;
  if (sl.length < 2) {
    ["pv", "nx", "thumbs", "cnt"].forEach(function (i) {
      $(i).hidden = true;
    });
    $("pbi").parentNode.hidden = true;
  }
  function go(n, first) {
    var o = sl[gi];
    gi = (n + sl.length) % sl.length;
    if (!first && o !== sl[gi]) {
      o.classList.remove("on");
      o.classList.add("out");
      setTimeout(function () {
        o.classList.remove("out");
      }, 1600);
    }
    sl[gi].classList.add("on");
    [].forEach.call(tb, function (t, m) {
      t.classList.toggle("on", m === gi);
    });
    $("cnt").textContent = gi + 1 + " / " + sl.length;
    var p = $("pbi");
    p.classList.remove("run");
    void p.offsetWidth;
    p.style.setProperty("--ms", MS + "ms");
    if (!RM) p.classList.add("run");
  }
  function auto() {
    clearInterval(tm);
    if (RM || sl.length < 2) return;
    tm = setInterval(function () {
      go(gi + 1);
    }, MS);
  }
  $("pv").onclick = function () {
    go(gi - 1);
    auto();
  };
  $("nx").onclick = function () {
    go(gi + 1);
    auto();
  };
  gs.addEventListener(
    "touchstart",
    function (e) {
      sx = e.touches[0].clientX;
    },
    { passive: true },
  );
  gs.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) {
      lastSw = Date.now();
      go(gi + (dx < 0 ? 1 : -1));
      auto();
    }
    sx = null;
  });
  gs.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
      go(gi + 1);
      auto();
    }
    if (e.key === "ArrowLeft") {
      go(gi - 1);
      auto();
    }
  });
  function showLb() {
    $("lbi").src = PH[gi].p;
    $("lbi").alt = PH[gi].t;
  }
  gs.addEventListener("click", function () {
    if (Date.now() - lastSw < 400 || !PH[gi].p) return;
    showLb();
    lb.classList.add("on");
    clearInterval(tm);
  });
  function closeLb() {
    lb.classList.remove("on");
    auto();
  }
  lb.onclick = closeLb;
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") {
      go(gi + 1);
      showLb();
    }
    if (e.key === "ArrowLeft") {
      go(gi - 1);
      showLb();
    }
  });
  go(0, true);
  auto();

  /* ===== Ondas de música: las luces de abajo siguen la canción ===== */
  var MV = { bass: 0, mid: 0, hi: 0, beat: 0, real: 0 };
  function audioTick(dt) {
    var b = 0,
      m = 0,
      h = 0,
      i,
      s;
    if (an && on) {
      an.getByteFrequencyData(fq);
      for (s = 0, i = 1; i < 6; i++) s += fq[i];
      b = s / 5 / 255;
      for (s = 0, i = 6; i < 40; i++) s += fq[i];
      m = s / 34 / 255;
      for (s = 0, i = 40; i < 150; i++) s += fq[i];
      h = s / 110 / 255;
      MV.real = b + m + h > 0.03 ? 1 : 0;
    } else MV.real = 0;
    var k = Math.min(1, dt * 16);
    MV.bass += (b - MV.bass) * k;
    MV.mid += (m - MV.mid) * k;
    MV.hi += (h - MV.hi) * k;
    MV.beat = Math.max(MV.bass, MV.beat * Math.pow(0.06, dt));
    document.documentElement.style.setProperty(
      "--beat",
      MV.real ? MV.beat.toFixed(3) : "0",
    );
  }

  var lt = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - lt) / 1000 || 0);
    lt = now;
    audioTick(dt);
  }
  requestAnimationFrame(frame);

  /* WhatsApp */
  function wa(ok) {
    var nm = $("nm").value.trim();
    if (!nm) {
      $("nm").focus();
      $("nm").placeholder = "Escribe tu nombre primero";
      return;
    }
    if (ok) {
      toss();
      burst();
    }
    var m = ok
      ? "¡Hola! Soy " +
        nm +
        " y confirmo mi asistencia a la promoción “Cinco Añitos B · Promoción 2026” (18 de diciembre). Asistiremos " +
        $("ng").value +
        " persona(s). 💜"
      : "Hola, soy " +
        nm +
        ". Lamentablemente no podré asistir a la promoción “Cinco Añitos B · Promoción 2026” (18 de diciembre). ¡Les deseo lo mejor! 💜";
    window.open(
      "https://wa.me/" + CFG.wa + "?text=" + encodeURIComponent(m),
      "_blank",
    );
  }
  $("yes").onclick = function () {
    wa(true);
  };
  $("no").onclick = function () {
    wa(false);
  };
  $("sh").onclick = function () {
    var d = {
      title: "Promoción Cinco Añitos B 2026",
      text: "Estás invitado a nuestra promoción 💜",
      url: location.href,
    };
    if (navigator.share) navigator.share(d).catch(function () {});
    else if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(location.href).then(
        function () {
          $("sh").textContent = "¡Enlace copiado!";
        },
        function () {
          prompt("Copia el enlace", location.href);
        },
      );
    else prompt("Copia el enlace", location.href);
  };

  /* música (con análisis de audio para que las luces bailen) */
  var audio = new Audio(MUSIC_SRC),
    on = false,
    an = null,
    actx = null,
    fq = null;
  audio.loop = true;
  audio.volume = MUSIC_VOL;
  audio.preload = "none";
  function initAn() {
    if (an) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      actx = new AC();
      var src = actx.createMediaElementSource(audio);
      an = actx.createAnalyser();
      an.fftSize = 1024;
      an.smoothingTimeConstant = 0.8;
      src.connect(an);
      an.connect(actx.destination);
      fq = new Uint8Array(an.frequencyBinCount);
    } catch (e) {
      an = null;
    }
  }
  function paintM() {
    $("mus").textContent = on ? "🔊" : "🔇";
    $("mus").className = on ? "" : "off";
  }
  function setM(v) {
    on = v;
    paintM();
    if (v) {
      initAn();
      if (actx && actx.state === "suspended") actx.resume();
      var p = audio.play();
      if (p && p.catch)
        p.catch(function () {
          on = false;
          paintM();
        });
    } else audio.pause();
  }
  audio.addEventListener("error", function () {
    on = false;
    paintM();
  });
  $("mus").onclick = function () {
    muted = on;
    setM(!on);
  };
  $("open").onclick = function () {
    var gate = $("gate");
    gate.classList.add("open");
    gate.setAttribute("aria-hidden", "true");
    gate.setAttribute("inert", "");
    document.body.classList.add("go");
    setM(true);
    burst();
    toss();
    startBalloons();
  };
  document.addEventListener("visibilitychange", function () {
    if (!on) return;
    if (document.hidden) audio.pause();
    else {
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    }
  });

  /* destellos, confeti, globos, gorros de graduación y brillos */
  var muted = false;
  function starPath(g, x, y, R, r, rot) {
    g.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = rot - Math.PI / 2 + (i * Math.PI) / 5,
        d = i % 2 ? r : R;
      i
        ? g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d)
        : g.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
    }
    g.closePath();
  }
  var cv = $("fx"),
    cx = cv.getContext("2d"),
    F = [],
    B = [],
    PT = [],
    BL = [],
    SK = [],
    CP = [],
    WW,
    HH,
    wt = 0,
    balloonsOn = false,
    lastSk = 0,
    pctx = null,
    dpr = Math.min(devicePixelRatio || 1, 2),
    cl = ["#fff", "#fff3d6", "#f4d77c", "#e6c24f", "#e3232a", "#cdb3f2"],
    pc = ["#fff", "#f4d77c", "#e3232a", "#cdb3f2", "#3a45a8"],
    bc = ["#e3232a", "#cdb3f2", "#f4d77c", "#ffffff", "#3a45a8", "#e3232a"],
    sc3 = ["#ffffff", "#f4d77c", "#cdb3f2"];
  function rs() {
    WW = innerWidth;
    HH = innerHeight;
    cv.width = WW * dpr;
    cv.height = HH * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  rs();
  addEventListener("resize", rs);
  function mk(y) {
    return {
      x: Math.random() * WW,
      y: y === undefined ? Math.random() * HH : y,
      r: Math.random() * 2.2 + 0.8,
      v: Math.random() * 0.5 + 0.2,
      w: Math.random() * 6,
    };
  }
  if (!RM) for (var q = 0; q < Math.min(60, WW / 12); q++) F.push(mk());
  function burstAt(x, y, n, cols) {
    if (RM) return;
    for (var q = 0; q < n; q++) {
      var a = Math.random() * Math.PI * 2,
        sp2 = Math.random() * 8 + 2;
      B.push({
        x: x,
        y: y,
        vx: Math.cos(a) * sp2,
        vy: Math.sin(a) * sp2 - 3,
        c: cols[q % cols.length],
        l: 1,
        z: Math.random() * 6 + 3,
      });
    }
  }
  function burst() {
    burstAt(WW / 2, HH / 2, 130, cl);
  }
  function rain() {
    if (RM) return;
    for (var q = 0; q < 70; q++)
      PT.push({
        x: Math.random() * WW,
        y: -20 - Math.random() * HH * 0.9,
        vy: 1.4 + Math.random() * 1.8,
        w: Math.random() * 6,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.08,
        s: 7 + Math.random() * 8,
        c: pc[q % 5],
      });
  }
  /* gorros de graduación que vuelan */
  function toss() {
    if (RM) return;
    for (var q = 0; q < 16; q++)
      CP.push({
        x: WW * (0.15 + 0.7 * Math.random()),
        y: HH + 30,
        vx: (Math.random() - 0.5) * 5,
        vy: -(11 + Math.random() * 7),
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.28,
        s: 13 + Math.random() * 8,
      });
  }
  function drawCap(p) {
    cx.save();
    cx.translate(p.x, p.y);
    cx.rotate(p.rot);
    var s = p.s;
    cx.fillStyle = "#0f1438";
    cx.beginPath();
    cx.moveTo(-s * 0.5, s * 0.05);
    cx.lineTo(-s * 0.5, s * 0.4);
    cx.quadraticCurveTo(0, s * 0.66, s * 0.5, s * 0.4);
    cx.lineTo(s * 0.5, s * 0.05);
    cx.closePath();
    cx.fill();
    cx.fillStyle = "#1a2150";
    cx.strokeStyle = "#f4d77c";
    cx.lineWidth = 1.5;
    cx.beginPath();
    cx.moveTo(0, -s * 0.5);
    cx.lineTo(s, 0);
    cx.lineTo(0, s * 0.5);
    cx.lineTo(-s, 0);
    cx.closePath();
    cx.fill();
    cx.stroke();
    cx.beginPath();
    cx.moveTo(0, 0);
    cx.lineTo(s * 0.9, s * 0.38);
    cx.stroke();
    cx.fillStyle = "#f4d77c";
    cx.beginPath();
    cx.arc(s * 0.9, s * 0.42, 2.6, 0, 7);
    cx.fill();
    cx.restore();
  }
  /* globos que se revientan al tocarlos */
  function newBalloon(init) {
    var r = 17 + Math.random() * 9;
    return {
      x: Math.random() * WW,
      y: init
        ? HH * (0.25 + Math.random() * 0.75)
        : HH + 70 + Math.random() * HH * 0.5,
      r: r,
      vy: 0.5 + Math.random() * 0.6,
      ph: Math.random() * 6,
      sw: 8 + Math.random() * 14,
      c: bc[Math.floor(Math.random() * bc.length)],
      _x: undefined,
    };
  }
  function startBalloons() {
    if (RM || balloonsOn) return;
    balloonsOn = true;
    var n = Math.max(4, Math.min(7, Math.floor(WW / 80)));
    for (var i = 0; i < n; i++) BL.push(newBalloon(false));
  }
  function drawBalloon(b) {
    var x = b.x + Math.sin(b.ph + b.y * 0.012) * b.sw,
      y = b.y,
      r = b.r;
    b._x = x;
    cx.globalAlpha = 0.75;
    cx.strokeStyle = "rgba(255,255,255,.8)";
    cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(x, y + r * 1.2 + 6);
    cx.quadraticCurveTo(
      x + Math.sin(b.ph + wt * 2) * 9,
      y + r * 1.2 + 28,
      x + Math.sin(b.ph + wt * 2 + 1) * 5,
      y + r * 1.2 + 52,
    );
    cx.stroke();
    cx.globalAlpha = 0.93;
    cx.fillStyle = b.c;
    cx.beginPath();
    cx.ellipse(x, y, r, r * 1.2, 0, 0, 7);
    cx.fill();
    cx.beginPath();
    cx.moveTo(x, y + r * 1.2 - 1);
    cx.lineTo(x - 4, y + r * 1.2 + 6);
    cx.lineTo(x + 4, y + r * 1.2 + 6);
    cx.closePath();
    cx.fill();
    cx.fillStyle = "rgba(255,255,255,.5)";
    cx.beginPath();
    cx.ellipse(x - r * 0.36, y - r * 0.45, r * 0.2, r * 0.34, -0.5, 0, 7);
    cx.fill();
    cx.fillStyle = "rgba(22,28,74,.14)";
    cx.beginPath();
    cx.ellipse(x + r * 0.3, y + r * 0.45, r * 0.5, r * 0.55, 0.4, 0, 7);
    cx.fill();
  }
  function popSnd() {
    if (muted) return;
    try {
      if (!pctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        pctx = new AC();
      }
      if (pctx.state === "suspended") pctx.resume();
      var n = pctx.createBufferSource(),
        b = pctx.createBuffer(
          1,
          Math.floor(pctx.sampleRate * 0.12),
          pctx.sampleRate,
        ),
        d = b.getChannelData(0),
        g = pctx.createGain();
      for (var i = 0; i < d.length; i++)
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      n.buffer = b;
      g.gain.value = 0.5;
      n.connect(g);
      g.connect(pctx.destination);
      n.start();
    } catch (e) {}
  }
  /* brillos dorados que siguen el dedo */
  function sparkle(x, y, n) {
    if (RM) return;
    for (var i = 0; i < n; i++)
      SK.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 70,
        vy: -Math.random() * 50,
        l: 1,
        s: 3 + Math.random() * 4,
        rot: Math.random() * 3,
        c: sc3[i % 3],
      });
    if (SK.length > 140) SK.splice(0, SK.length - 140);
  }
  document.addEventListener("pointerdown", function (e) {
    if (RM) return;
    sparkle(e.clientX, e.clientY, 6);
    if (!balloonsOn) return;
    for (var i = BL.length - 1; i >= 0; i--) {
      var b = BL[i];
      if (b._x === undefined) continue;
      var dx = (e.clientX - b._x) / b.r,
        dy = (e.clientY - b.y) / (b.r * 1.2);
      if (dx * dx + dy * dy < 1.5) {
        burstAt(b._x, b.y, 30, [b.c, "#ffffff", "#f4d77c"]);
        popSnd();
        try {
          if (navigator.vibrate) navigator.vibrate(18);
        } catch (_) {}
        BL[i] = newBalloon(false);
        break;
      }
    }
  });
  document.addEventListener(
    "pointermove",
    function (e) {
      if (RM) return;
      var t = performance.now();
      if (t - lastSk < 35) return;
      lastSk = t;
      sparkle(e.clientX, e.clientY, 1);
    },
    { passive: true },
  );
  function dr() {
    if (RM) return;
    wt += 0.016;
    cx.clearRect(0, 0, WW, HH);
    F.forEach(function (p) {
      p.y += p.v;
      p.w += 0.03;
      p.x += Math.sin(p.w) * 0.4;
      if (p.y > HH + 6) Object.assign(p, mk(-6));
      cx.globalAlpha = 0.35 + 0.35 * Math.sin(p.w * 2);
      cx.fillStyle = "#fff";
      cx.beginPath();
      cx.arc(p.x, p.y, p.r, 0, 7);
      cx.fill();
    });
    if (on && MV.real) {
      [
        [MV.bass, "rgba(205,179,242,.28)", 0.012, 2],
        [MV.mid, "rgba(244,215,124,.24)", 0.02, 3.2],
        [MV.hi, "rgba(255,255,255,.16)", 0.03, 4],
      ].forEach(function (L) {
        cx.globalAlpha = 1;
        cx.fillStyle = L[1];
        cx.beginPath();
        cx.moveTo(0, HH);
        for (var x = 0; x <= WW; x += 12)
          cx.lineTo(
            x,
            HH -
              6 -
              L[0] * 60 -
              Math.sin(x * L[2] + wt * L[3]) * (5 + L[0] * 34),
          );
        cx.lineTo(WW, HH);
        cx.closePath();
        cx.fill();
      });
    }
    BL.forEach(function (b, i) {
      b.y -= b.vy;
      if (b.y < -100) {
        BL[i] = newBalloon(false);
        return;
      }
      drawBalloon(b);
    });
    B = B.filter(function (c) {
      return c.l > 0;
    });
    B.forEach(function (c) {
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.22;
      c.vx *= 0.985;
      c.l -= 0.012;
      cx.globalAlpha = Math.max(c.l, 0);
      cx.fillStyle = c.c;
      cx.fillRect(c.x, c.y, c.z, c.z * 0.6);
    });
    PT = PT.filter(function (p) {
      return p.y < HH + 30;
    });
    PT.forEach(function (p) {
      p.w += 0.03;
      p.y += p.vy;
      p.x += Math.sin(p.w) * 1.1;
      p.rot += p.vr;
      cx.globalAlpha = 0.95;
      cx.fillStyle = p.c;
      cx.strokeStyle = "rgba(22,28,74,.35)";
      cx.lineWidth = 0.8;
      starPath(cx, p.x, p.y, p.s, p.s * 0.45, p.rot);
      cx.fill();
      cx.stroke();
    });
    CP = CP.filter(function (p) {
      return !(p.y > HH + 60 && p.vy > 0);
    });
    CP.forEach(function (p) {
      p.vy += 0.28;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      cx.globalAlpha = 1;
      drawCap(p);
    });
    SK = SK.filter(function (s) {
      return s.l > 0;
    });
    SK.forEach(function (s) {
      s.x += s.vx * 0.016;
      s.y += s.vy * 0.016;
      s.vy += 1;
      s.l -= 0.03;
      s.rot += 0.1;
      cx.globalAlpha = Math.max(s.l, 0);
      cx.fillStyle = s.c;
      starPath(cx, s.x, s.y, s.s, s.s * 0.42, s.rot);
      cx.fill();
    });
    cx.globalAlpha = 1;
    requestAnimationFrame(dr);
  }
  dr();
})();

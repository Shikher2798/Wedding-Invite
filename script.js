(function () {
  /* ---- fill these in to show parents' names (leave empty to hide the parents lines) ---- */
  var PARENTS = {
    bride: { en: "", hi: "" },   // e.g. "Mr. Father Name & Mrs. Mother Name"
    groom: { en: "", hi: "" }
  };

  var T = {
    en: {
      mantra: "ॐ श्री गणेशाय नमः",
      mantraSub: "With the blessings of the Almighty and our elders",
      introTop: "The wedding of", open: "Open invitation",
      intro: "Together with our families, we joyfully invite you to the wedding of",
      bride: "Khushi", groom: "Shikher",
      dateShort: "20 February 2027", timeShortOnly: "7:00 PM",
      dateLong: "Saturday, 20 February 2027",
      countLead: "Counting down to the big day",
      days: "days", hours: "hours", mins: "minutes", secs: "seconds",
      coupleTitle: "The couple", brideLabel: "The bride", groomLabel: "The groom",
      daughterOf: "Daughter of", sonOf: "Son of",
      familyFallback: "With the blessings of our parents and elders",
      familyBlessing: "Their love has grown with the blessings of both families, and we invite you to be part of the beginning of their new journey.",
      eventsTitle: "Wedding celebration", eventName: "Wedding ceremony",
      eventTag: "Join us as we begin our life together.",
      whenLabel: "When", timeLong: "Wedding ceremony at 7:00 PM",
      whereLabel: "Where", venueName: "The Sapphire Grand",
      venueAddr: "near IT Park, Ved Vyas Puri - Phase 1, Ansal's Sushant City, Meerut, Uttar Pradesh",
      reachLabel: "Getting there",
      reachText: "Tap “Open in Maps” for turn-by-turn directions to the venue.",
      recName: "Reception", recTag: "Come celebrate with us over dinner and music.",
      recDate: "Monday, 22 February 2027", recTime: "Reception at 7:00 PM",
      recVenueName: "Shree Garden", recAddr: "Adarsh Nagar, Roorkee",
      map: "Open in Maps", cal: "Add to calendar", share: "Share on WhatsApp",
      thanks: "Thank you for being part of our story",
      blessing: "Your presence and blessings will make our day complete.",
      coordTitle: "Family coordinators",
      coordText: "For help reaching the venue or any questions, please call us.",
      signoff: "With love, Khushi & Shikher",
      today: "Today is the wedding day!", done: "Thank you for celebrating with us.",
      muteLabel: "Mute music", playLabel: "Play music",
      waText: "You are warmly invited to the wedding of Khushi & Shikher on Saturday, 20 February 2027 at 7:00 PM, The Sapphire Grand, Meerut.",
      title: "Khushi & Shikher — Wedding Invitation"
    }
  };

  var lang = "en";

  var target = new Date("2027-02-20T19:00:00+05:30").getTime();
  var $ = function (id) { return document.getElementById(id); };

  /* ---- links ---- */
  $("mapBtn").href = "https://maps.app.goo.gl/inCxXJKfewf8ibTu8";
  $("recMapBtn").href = "https://maps.app.goo.gl/kqjKQZ36gctZSbSz5";
  function setLinks() {
    $("calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("Wedding of Khushi & Shikher") +
      "&dates=20270220T133000Z/20270220T173000Z" +
      "&location=" + encodeURIComponent("The Sapphire Grand, near IT Park, Ved Vyas Puri - Phase 1, Ansal's Sushant City, Meerut, Uttar Pradesh") +
      "&details=" + encodeURIComponent("Wedding ceremony of Khushi & Shikher.");
    var url = ""; try { url = location.href.split("#")[0]; } catch (e) {}
    $("waBtn").href = "https://wa.me/?text=" + encodeURIComponent(T[lang].waText + (url ? "\n" + url : ""));
  }

  /* ---- family lines ---- */
  function setFamily() {
    var t = T[lang];
    [["bride", "daughterOf"], ["groom", "sonOf"]].forEach(function (p) {
      var who = p[0], rel = $(who + "Rel"), par = $(who + "Parents"); if (!rel || !par) { return; }
      var name = PARENTS[who][lang] || PARENTS[who].en;
      if (name) { rel.textContent = t[p[1]]; par.textContent = name; }
      else { rel.textContent = ""; par.textContent = t.familyFallback; par.style.fontSize = "1.05rem"; }
    });
  }

  /* ---- language ---- */
  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    document.title = T[l].title;
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (T[l][k] != null) n.textContent = T[l][k];
    });
    setLinks(); setFamily(); musicLabel(); tick();
  }

  /* ---- countdown ---- */
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function tick() {
    var diff = target - Date.now(), lead = $("countLead"), clock = $("clock");
    if (diff <= 0) {
      lead.textContent = (Date.now() - target < 12 * 3600 * 1000) ? T[lang].today : T[lang].done;
      clock.style.display = "none"; return;
    }
    clock.style.display = ""; lead.textContent = T[lang].countLead;
    var s = Math.floor(diff / 1000);
    $("cd").textContent = Math.floor(s / 86400);
    $("ch").textContent = pad(Math.floor((s % 86400) / 3600));
    $("cm").textContent = pad(Math.floor((s % 3600) / 60));
    $("cs").textContent = pad(s % 60);
  }
  setInterval(tick, 1000);

  /* ---- petals ---- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    var box = $("petals"), cols = ["#D4AF37", "#E8B4A8", "#F2C879", "#E9A0A0", "#C9A227"];
    for (var i = 0; i < 18; i++) {
      var p = document.createElement("span"), size = 8 + Math.random() * 10;
      p.className = "petal";
      p.style.left = (Math.random() * 100) + "%";
      p.style.width = size + "px"; p.style.height = (size * 1.35) + "px";
      p.style.background = cols[i % cols.length];
      p.style.setProperty("--dx", ((Math.random() - 0.5) * 160) + "px");
      p.style.setProperty("--rot", (180 + Math.random() * 420) + "deg");
      p.style.animationDuration = (11 + Math.random() * 11) + "s";
      p.style.animationDelay = (-Math.random() * 20) + "s";
      box.appendChild(p);
    }
  }

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else { revealEls.forEach(function (el) { el.classList.add("in"); }); }

  /* ---- background music (your uploaded audio, embedded, loops) ---- */
  var AUDIO_SRC = "music.mp3";
  var A = { el: null, playing: false, fade: null };

  function fadeTo(v, ms) {
    clearInterval(A.fade);
    var from = A.el.volume, steps = Math.max(1, Math.round(ms / 40)), n = 0;
    A.fade = setInterval(function () {
      n++; A.el.volume = Math.max(0, Math.min(1, from + (v - from) * (n / steps)));
      if (n >= steps) { clearInterval(A.fade); if (v === 0) A.el.pause(); }
    }, 40);
  }
  function musicOn() {
    try {
      if (!A.el) { A.el = new Audio(AUDIO_SRC); A.el.loop = true; A.el.preload = "auto"; A.el.volume = 0; }
      var pr = A.el.play();
      if (pr && pr.catch) pr.catch(function () { A.playing = false; musicLabel(); });
      A.playing = true; fadeTo(0.7, 1200);
    } catch (e) {}
    musicLabel();
  }
  function musicOff() {
    try { A.playing = false; if (A.el) fadeTo(0, 300); } catch (e) {}
    musicLabel();
  }
  function musicLabel() {
    var b = $("music");
    b.setAttribute("aria-label", A.playing ? T[lang].muteLabel : T[lang].playLabel);
    b.setAttribute("aria-pressed", A.playing ? "false" : "true");
    $("icoOn").style.display = A.playing ? "" : "none";
    $("icoOff").style.display = A.playing ? "none" : "";
  }
  $("music").addEventListener("click", function () { A.playing ? musicOff() : musicOn(); });
  document.addEventListener("visibilitychange", function () {
    if (!A.el || !A.playing) return;
    if (document.hidden) A.el.pause(); else { var r = A.el.play(); if (r && r.catch) r.catch(function () {}); }
  });

  /* ---- open invitation ---- */
  $("openBtn").addEventListener("click", function () {
    var intro = $("intro");
    intro.classList.add("open");
    document.body.classList.remove("locked");
    $("music").classList.add("show");
    musicOn();
    setTimeout(function () { intro.style.display = "none"; window.scrollTo(0, 0); }, reduce ? 50 : 1700);
  });

  /* ---- marigold garland borders (generated SVG) ---- */
  (function () {
    var P = {
      y: ["#DDB84A", "#B8902A", "#7A1E24"],
      o: ["#A3232F", "#761720", "#D4AF37"],
      r: ["#6E1519", "#4A0E12", "#D4AF37"]
    };
    function flower(cx, cy, r, c) {
      var s = "", k;
      for (k = 0; k < 10; k++) s += '<ellipse cx="' + cx + '" cy="' + (cy - r * 0.56) + '" rx="' + (r * 0.3) + '" ry="' + (r * 0.46) + '" transform="rotate(' + (k * 36) + ' ' + cx + ' ' + cy + ')" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="0.5"/>';
      for (k = 0; k < 8; k++) s += '<ellipse cx="' + cx + '" cy="' + (cy - r * 0.38) + '" rx="' + (r * 0.2) + '" ry="' + (r * 0.34) + '" transform="rotate(' + (k * 45 + 22) + ' ' + cx + ' ' + cy + ')" fill="' + c[1] + '"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.2) + '" fill="' + c[2] + '"/>';
      return s;
    }
    var thread = '#8A6A14';
    /* frame: 180x180, 30px cells, flowers on the outer ring, thread through their centres */
    var ring = [], i, j;
    for (i = 0; i <= 5; i++) ring.push([i, 0]);
    for (j = 1; j <= 4; j++) ring.push([5, j]);
    for (i = 5; i >= 0; i--) ring.push([i, 5]);
    for (j = 4; j >= 1; j--) ring.push([0, j]);
    var f = '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">' +
      '<rect x="15" y="15" width="150" height="150" fill="none" stroke="' + thread + '" stroke-width="1.6"/>';
    ring.forEach(function (c, n) {
      var corner = (c[0] === 0 || c[0] === 5) && (c[1] === 0 || c[1] === 5);
      f += flower(15 + c[0] * 30, 15 + c[1] * 30, 14.5, corner ? P.r : (n % 2 ? P.o : P.y));
    });
    f += '</svg>';
    /* strip: 120x30, four flowers on a thread */
    var t = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="30" viewBox="0 0 120 30">' +
      '<line x1="0" y1="15" x2="120" y2="15" stroke="' + thread + '" stroke-width="1.6"/>';
    for (i = 0; i < 4; i++) t += flower(15 + i * 30, 15, 14.5, i % 2 ? P.o : P.y);
    t += '</svg>';
    var root = document.documentElement.style;
    root.setProperty("--garland", 'url("data:image/svg+xml,' + encodeURIComponent(f) + '")');
    root.setProperty("--garland-strip", 'url("data:image/svg+xml,' + encodeURIComponent(t) + '")');
  })();

  apply(lang);
})();

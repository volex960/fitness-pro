/* Fitness Zone Gym — app.js */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LS = { lang: "fz_lang", user: "fz_user", users: "fz_users", token: "gh_token_volex960" };
  var L = localStorage.getItem(LS.lang) || "ar";
  var D = null;
  var PAGE = document.body.getAttribute("data-page") || "index";

  function T(k) {
    var p = k.split("."), o = window.I18N[L];
    for (var i = 0; i < p.length; i++) { if (o == null) break; o = o[p[i]]; }
    return o == null ? k : o;
  }
  function pick(o) { if (o == null) return ""; if (typeof o === "object") return o[L] || o.ar || o.en || o.fr || ""; return String(o); }
  function fmt(n) { return new Intl.NumberFormat("en-US").format(n); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function bindOnce(el, type, fn) {
    if (!el || el.dataset["b_" + type]) return;
    el.dataset["b_" + type] = "1";
    el.addEventListener(type, fn);
  }
  function wa() { return "https://wa.me/" + (D ? D.gym.whatsapp : "") ; }

  /* ---------- chrome ---------- */
  function renderHeader() {
    var h = $("#site-header");
    if (!h) return;
    var links = [
      ["index.html", "nav.home", PAGE === "index"],
      ["index.html#about", "nav.about", false],
      ["index.html#programs", "nav.programs", false],
      ["trainers.html", "nav.trainers", PAGE === "trainers"],
      ["prices.html", "nav.pricing", PAGE === "prices"],
      ["schedule.html", "nav.schedule", PAGE === "schedule"],
      ["contact.html", "nav.contact", PAGE === "contact"]
    ];
    var nav = links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] ? ' class="on"' : "") + ">" + esc(T(l[1])) + "</a>"; }).join("");
    var langs = ["ar", "en", "fr"].map(function (c) {
      var nm = { ar: "العربية", en: "English", fr: "Français" }[c];
      return '<option value="' + c + '"' + (c === L ? " selected" : "") + ">" + nm + "</option>";
    }).join("");
    h.innerHTML =
      '<div class="demo-bar" data-i18n="demoBar">' + esc(T("demoBar")) + "</div>" +
      '<div class="wrap">' +
      '<a class="logo" href="index.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" stroke="#ffd21e"/></svg><span>' + esc(pick(D.gym.name)) + ' <b>' + esc(pick(D.gym.suffix)) + '</b></span></a>' +
      '<nav class="nav">' + nav + "</nav>" +
      '<div class="head-r"><select class="lang" id="langSel" aria-label="' + esc(T("misc.lang")) + '">' + langs + "</select>" +
      '<a class="btn btn-acc btn-sm hide-sm" href="signup.html">' + esc(T("nav.join")) + "</a>" +
      '<button class="burger" id="burger" aria-label="menu"><span></span></button></div>' +
      "</div>";
    var oldDr = document.getElementById("drawer"); if (oldDr) oldDr.remove();
    var dr = document.createElement("div");
    dr.className = "drawer"; dr.id = "drawer";
    dr.innerHTML = '<button class="x" id="drawerX" aria-label="close">✕</button>' +
      links.map(function (l) { return '<a href="' + l[0] + '">' + esc(T(l[1])) + "</a>"; }).join("") +
      '<a href="login.html">' + esc(T("nav.login")) + "</a>" +
      '<a href="signup.html" class="btn btn-acc">' + esc(T("nav.join")) + "</a>";
    document.body.appendChild(dr);
    $("#langSel").addEventListener("change", function (e) { setLang(e.target.value); });
    $("#burger").addEventListener("click", function () { dr.classList.add("open"); });
    $("#drawerX").addEventListener("click", function () { dr.classList.remove("open"); });
    $$("#drawer a").forEach(function (a) { a.addEventListener("click", function () { dr.classList.remove("open"); }); });
  }

  function renderFooter() {
    var f = $("#site-footer");
    if (!f) return;
    var y = new Date().getFullYear();
    f.innerHTML = '<div class="wrap"><div class="fgrid">' +
      '<div><a class="logo" href="index.html"><svg viewBox="0 0 24 24" fill="none" stroke="#ffd21e" stroke-width="2.2" stroke-linecap="round"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/></svg><span>' + esc(pick(D.gym.name)) + " <b>" + esc(pick(D.gym.suffix)) + "</b></span></a>" +
      '<p style="margin-top:14px;font-size:.88rem;color:#8f96a2">' + esc(pick(D.gym.city)) + " · " + esc(pick(D.gym.hours)) + "</p>" +
      '<div class="socials"><a href="' + wa() + '" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="Facebook">FB</a></div></div>' +
      '<div><h4>' + esc(T("footer.links")) + "</h4><div class=\"flinks\">" +
      '<a href="index.html#about">' + esc(T("nav.about")) + "</a>" +
      '<a href="index.html#programs">' + esc(T("nav.programs")) + "</a>" +
      '<a href="prices.html">' + esc(T("nav.pricing")) + "</a>" +
      '<a href="schedule.html">' + esc(T("nav.schedule")) + "</a>" +
      '<a href="trainers.html">' + esc(T("nav.trainers")) + "</a></div></div>" +
      '<div><h4>' + esc(T("footer.contact")) + "</h4><div class=\"flinks\">" +
      '<a href="tel:' + esc(D.gym.phone.replace(/\s/g, "")) + '">' + esc(D.gym.phone) + "</a>" +
      '<a href="mailto:' + esc(D.gym.email) + '">' + esc(D.gym.email) + "</a>" +
      '<a href="contact.html">' + esc(pick(D.gym.address)) + "</a></div></div>" +
      '<div><h4>' + esc(T("footer.hours")) + "</h4><div class=\"flinks\"><span>" + esc(pick(D.gym.hours)) + "</span>" +
      '<a href="login.html">' + esc(T("nav.login")) + '</a><a href="admin.html">' + esc(T("nav.admin")) + "</a></div></div>" +
      '</div><div class="fbot"><span>© ' + y + " " + esc(pick(D.gym.name)) + " — " + esc(T("footer.rights")) + "</span><span>" + esc(T("footer.demo")) + "</span><span>" + esc(T("footer.built")) + ' <a href="https://github.com/volex960" target="_blank" rel="noopener" style="color:#ffd21e">VIZORA</a></span></div></div>';
  }

  /* ---------- section renderers ---------- */
  function statStrip() {
    return D.gym.stats.map(function (s) {
      return '<div><div class="n" data-count="' + esc(s.n) + '">0' + esc(s.suf) + '</div><div class="l">' + esc(pick(s.l)) + "</div></div>";
    }).join("");
  }
  function programCard(p) {
    return '<article class="prog" data-reveal><div class="im"><img src="' + p.img + '" alt="' + esc(pick(p.t)) + '" loading="lazy" width="800" height="600"><span class="price">' + fmt(p.price) + ' EGP</span></div>' +
      '<div class="b"><h3>' + esc(pick(p.t)) + "</h3><p>" + esc(pick(p.d)) + "</p>" +
      '<div class="meta"><span><b>' + fmt(p.sessions) + "</b> " + esc(T("programs.sessions")) + "</span><a href=\"contact.html\" style=\"color:#ffd21e;font-weight:800\">" + esc(T("programs.view")) + "</a></div></div></article>";
  }
  function planCard(p) {
    var per = Math.round(p.price / ({ m: 1, q: 3, y: 12 }[p.id] || 1));
    return '<div class="plan' + (p.popular ? " pop" : "") + '" data-reveal>' + (p.popular ? '<span class="badge">' + esc(T("pricing.popular")) + "</span>" : "") +
      "<h3>" + esc(pick(p.t)) + '</h3><div class="per">' + esc(pick(p.per)) + "</div>" +
      '<div class="pr"><b>' + fmt(p.price) + '</b><span>EGP · ' + esc(pick(p.period)) + "</span></div>" +
      (p.id !== "m" ? '<span class="old">' + esc(T("pricing.month")) + " ≈ " + fmt(per) + " EGP</span>" : '<span class="old">&nbsp;</span>') +
      "<ul>" + p.f.map(function (f) { return "<li>" + esc(pick(f)) + "</li>"; }).join("") + "</ul>" +
      '<a class="btn ' + (p.popular ? "btn-acc" : "btn-ghost") + '" href="signup.html?plan=' + p.id + '">' + esc(T("pricing.choose")) + "</a></div>";
  }
  function trainerCard(t) {
    return '<article class="tcard" data-reveal><img src="' + t.img + '" alt="' + esc(pick(t.name)) + '" loading="lazy" width="700" height="900">' +
      '<div class="ov"><h3>' + esc(pick(t.name)) + '</h3><div class="role">' + esc(pick(t.role)) + '</div><div class="specs">' + esc(pick(t.specs)) + "</div></div></article>";
  }
  function testiCard(t) {
    return '<div class="tst" data-reveal><div class="st">★★★★★</div><p>“' + esc(pick(t.text)) + '”</p>' +
      '<div class="who"><div class="av">' + esc(pick(t.name).slice(0, 1)) + "</div><div><b>" + esc(pick(t.name)) + "</b><span>" + esc(pick(t.since)) + "</span></div></div></div>";
  }
  function scheduleRows(dayIndex) {
    var d = D.schedule[dayIndex];
    if (!d) return "";
    return d.rows.map(function (r) {
      return '<div class="srow"><div class="t">' + esc(r.t) + '</div><div class="c">' + esc(pick(r.c)) + '</div><div class="tr">' + esc(pick(r.tr)) + '</div><div class="rm">' + esc(pick(r.r)) + "</div></div>";
    }).join("");
  }
  function bookBlock() {
    var today = new Date().getDay();
    var map = [6, 0, 1, 2, 3, 4, 5];
    var start = map[today] != null ? map[today] : 0;
    var tabs = D.schedule.map(function (d, i) {
      return '<button data-b="' + i + '"' + (i === start ? ' class="on"' : "") + ">" + esc(pick(d.d)) + "</button>";
    }).join("");
    return '<div class="tabs" id="bkTabs">' + tabs + "</div>" + '<div class="sch" id="bkBody">' + bookRows(start) + "</div>";
  }
  function bookRows(i) {
    var d = D.schedule[i]; if (!d) return "";
    var logged = !!currentUser();
    return d.rows.map(function (r) {
      var link = logged ? ("member.html?book=" + encodeURIComponent(pick(r.c)) + "&t=" + encodeURIComponent(r.t)) : ("signup.html");
      return '<div class="srow"><div class="t">' + esc(r.t) + '</div><div class="c">' + esc(pick(r.c)) + '</div><div class="tr">' + esc(pick(r.tr)) + "</div>" +
        '<div class="rm"><a class="btn btn-acc btn-sm" style="padding:7px 14px;font-size:.8rem" href="' + link + '">' + esc(T("booking.book")) + "</a></div></div>";
    }).join("");
  }
  function scheduleBlock(withTabs) {
    var today = new Date().getDay();
    var map = [6, 0, 1, 2, 3, 4, 5]; // JS Sun=0 -> our index (Sat first)
    var start = map[today] != null ? map[today] : 0;
    var tabs = D.schedule.map(function (d, i) {
      return '<button data-i="' + i + '"' + (i === start ? ' class="on"' : "") + ">" + esc(pick(d.d)) + "</button>";
    }).join("");
    return (withTabs ? '<div class="tabs" id="schTabs">' + tabs + "</div>" : "") + '<div class="sch" id="schBody">' + scheduleRows(start) + "</div>";
  }

  /* ---------- pages ---------- */
  function pageIndex() {
    var hero = $("#heroStats"); if (hero) hero.innerHTML = statStrip();
    var p = $("#progGrid"); if (p) p.innerHTML = D.programs.slice(0, 4).map(programCard).join("");
    var pl = $("#planGrid"); if (pl) pl.innerHTML = D.plans.map(planCard).join("");
    var tr = $("#trainerGrid"); if (tr) tr.innerHTML = D.trainers.map(trainerCard).join("");
    var ts = $("#testiGrid"); if (ts) ts.innerHTML = D.testimonials.map(testiCard).join("");
    var gl = $("#galGrid"); if (gl) gl.innerHTML = D.gallery.map(function (g, i) {
      return '<a href="' + g.img + '" data-lb="' + i + '"><img src="' + g.img + '" alt="' + esc(pick(g.alt)) + '" loading="lazy" width="800" height="600"></a>';
    }).join("");
    var wh = $("#whyList"); if (wh) wh.innerHTML = D.why.map(function (w, i) {
      return '<div class="witem" data-reveal><div class="num">0' + (i + 1) + "</div><div><b>" + esc(pick(w.t)) + "</b><p>" + esc(pick(w.d)) + "</p></div></div>";
    }).join("");
    var sb = $("#schMini"); if (sb) sb.innerHTML = scheduleBlock(true);
    var bb = $("#bookBox"); if (bb) bb.innerHTML = bookBlock();
    var co = $("#coachGrid"); if (co) co.innerHTML = D.programs.filter(function (p) { return p.id === "pt"; }).map(programCard).join("");
    var ct = $("#contactMini"); if (ct) ct.innerHTML = contactInfo();
    var mp = $("#mapBox"); if (mp) mp.innerHTML = mapEmbed();
  }
  function pagePrices() {
    var pl = $("#planGrid"); if (pl) pl.innerHTML = D.plans.map(planCard).join("");
    var fq = $("#faqBox"); if (fq) fq.innerHTML = D.faq.map(function (f) {
      return "<details><summary>" + esc(pick(f.q)) + "</summary><p>" + esc(pick(f.a)) + "</p></details>";
    }).join("");
  }
  function pageTrainers() {
    var tr = $("#trainerGrid"); if (tr) tr.innerHTML = D.trainers.map(trainerCard).join("");
  }
  function pageSchedule() {
    var sb = $("#schBox"); if (sb) sb.innerHTML = scheduleBlock(true);
  }
  function contactInfo() {
    return '<div class="info">' +
      '<div class="irow"><i>📍</i><div><b>' + esc(T("contact.addr")) + "</b><span>" + esc(pick(D.gym.address)) + "</span></div></div>" +
      '<div class="irow"><i>🕒</i><div><b>' + esc(T("contact.hours")) + "</b><span>" + esc(pick(D.gym.hours)) + "</span></div></div>" +
      '<div class="irow"><i>📞</i><div><b>' + esc(T("contact.phone")) + '</b><span><a href="tel:' + esc(D.gym.phone.replace(/\s/g, "")) + '">' + esc(D.gym.phone) + "</a></span></div></div>" +
      '<div class="irow"><i>✉️</i><div><b>' + esc(T("contact.email")) + '</b><span><a href="mailto:' + esc(D.gym.email) + '">' + esc(D.gym.email) + "</a></span></div></div></div>";
  }
  function mapEmbed() {
    var lat = D.gym.lat, lng = D.gym.lng;
    var d = 0.012;
    var bbox = [lng - d, lat - d, lng + d, lat + d].join(",");
    return '<iframe title="' + esc(T("contact.map")) + '" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=' + bbox + "&layer=mapnik&marker=" + lat + "," + lng + '"></iframe>';
  }
  function pageContact() {
    var ci = $("#contactInfo"); if (ci) ci.innerHTML = contactInfo();
    var mb = $("#mapBox"); if (mb) mb.innerHTML = mapEmbed();
    var f = $("#contactForm");
    if (f) bindOnce(f, "submit", function (e) {
      e.preventDefault();
      var ok = $("#contactOk");
      ok.className = "ok"; ok.textContent = T("contact.sent");
      f.reset();
      ok.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }

  /* ---------- auth ---------- */
  function users() { try { return JSON.parse(localStorage.getItem(LS.users) || "[]"); } catch (e) { return []; } }
  function saveUsers(u) { localStorage.setItem(LS.users, JSON.stringify(u)); }
  function currentUser() { try { return JSON.parse(localStorage.getItem(LS.user) || "null"); } catch (e) { return null; } }
  function pageSignup() {
    var f = $("#signupForm"); if (!f) return;
    var sel = $("#planSel");
    if (sel) sel.innerHTML = D.plans.map(function (p) { return '<option value="' + p.id + '">' + esc(pick(p.t)) + " — " + fmt(p.price) + " EGP</option>"; }).join("");
    var qs = new URLSearchParams(location.search).get("plan");
    if (qs && sel) sel.value = qs;
    bindOnce(f, "submit", function (e) {
      e.preventDefault();
      var name = $("#suName").value.trim(), phone = $("#suPhone").value.trim(), pass = $("#suPass").value;
      var box = $("#suMsg");
      if (!name || !phone || !pass) { box.className = "err"; box.textContent = T("auth.bad"); return; }
      var all = users();
      if (all.some(function (u) { return u.phone === phone; })) { box.className = "err"; box.textContent = T("auth.exists"); return; }
      var user = { name: name, phone: phone, pass: pass, plan: sel ? sel.value : "m", joined: new Date().toISOString(), bookings: [] };
      all.push(user); saveUsers(all); localStorage.setItem(LS.user, JSON.stringify(user));
      box.className = "ok"; box.textContent = T("auth.ok");
      setTimeout(function () { location.href = "member.html"; }, 900);
    });
  }
  function pageLogin() {
    var f = $("#loginForm"); if (!f) return;
    bindOnce(f, "submit", function (e) {
      e.preventDefault();
      var id = $("#lgId").value.trim(), pass = $("#lgPass").value, box = $("#lgMsg");
      var u = users().filter(function (x) { return (x.phone === id || x.name === id) && x.pass === pass; })[0];
      if (!u) { box.className = "err"; box.textContent = T("auth.bad"); return; }
      localStorage.setItem(LS.user, JSON.stringify(u));
      location.href = "member.html";
    });
  }
  function pageMember() {
    var u = currentUser();
    if (!u) { location.replace("login.html"); return; }
    var plan = D.plans.filter(function (p) { return p.id === u.plan; })[0] || D.plans[0];
    $("#mName").textContent = T("member.hi") + " " + u.name.split(" ")[0];
    $("#mPlan").textContent = pick(plan.t) + " · " + fmt(plan.price) + " EGP";
    var mh = $("#mHours"); if (mh) mh.textContent = pick(D.gym.hours);
    var next = nextClass();
    $("#mNext").textContent = next;
    var bk = u.bookings || [];
    $("#mVisits").textContent = fmt(bk.length);
    $("#mBookings").innerHTML = bk.length ? bk.slice().reverse().map(function (b) {
      return "<tr><td>" + esc(b.d) + "</td><td>" + esc(b.c) + "</td><td>" + esc(b.t) + "</td></tr>";
    }).join("") : '<tr><td colspan="3" style="color:#8f96a2">' + esc(T("member.none")) + "</td></tr>";
    var days = ["S", "M", "T", "W", "T", "F", "S"];
    $("#mBars").innerHTML = [3, 5, 2, 4, 6, 1, 0].map(function (v, i) {
      return '<i data-d="' + days[i] + '" style="height:' + (14 + v * 14) + '%"></i>';
    }).join("");
    var qs2 = new URLSearchParams(location.search);
    if (qs2.get("book")) { var bc = $("#bkClass"); if (bc) bc.value = qs2.get("book"); }
    if (qs2.get("t")) { var bt = $("#bkTime"); if (bt) bt.value = qs2.get("t"); }
    var bf = $("#bookForm");
    if (bf) bindOnce(bf, "submit", function (e) {
      e.preventDefault();
      var cls = $("#bkClass").value, t = $("#bkTime").value;
      u.bookings = (u.bookings || []); u.bookings.push({ d: new Date().toLocaleDateString(), c: cls, t: t });
      var all = users().map(function (x) { return x.phone === u.phone ? u : x; }); saveUsers(all);
      localStorage.setItem(LS.user, JSON.stringify(u));
      var m = $("#bkMsg"); m.className = "ok"; m.textContent = T("member.booked");
      setTimeout(function () { location.reload(); }, 700);
    });
    var out = $("#logout");
    if (out) bindOnce(out, "click", function (e) { e.preventDefault(); localStorage.removeItem(LS.user); location.href = "index.html"; });
    function nextClass() {
      var now = new Date(), day = now.getDay();
      var order = [6, 0, 1, 2, 3, 4, 5];
      for (var k = 0; k < 7; k++) {
        var idx = order[(order.indexOf(day) + k) % 7];
        var dd = D.schedule[idx]; if (!dd) continue;
        for (var i = 0; i < dd.rows.length; i++) {
          var r = dd.rows[i], hh = parseInt(r.t.split(":")[0], 10);
          if (k > 0 || hh > now.getHours()) return pick(dd.d) + " · " + r.t + " · " + pick(r.c);
        }
      }
      return "—";
    }
  }

  /* ---------- admin ---------- */
  function pageAdmin() {
    var ta = $("#jsonBox"); if (!ta) return;
    var token = localStorage.getItem(LS.token) || "";
    $("#tokenInput").value = token;
    var sha = null;
    var API = "https://api.github.com/repos/volex960/fitness-pro/contents/data.json";
    function status(msg, cls) { var s = $("#admMsg"); s.className = cls || "note"; s.textContent = msg; }
    function headers() { var h = { "Accept": "application/vnd.github+json" }; if (token) h["Authorization"] = "Bearer " + token; return h; }
    function load() {
      status("…");
      fetch(API, { headers: headers(), cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (j) {
          sha = j.sha;
          var txt = decodeURIComponent(escape(atob(j.content.replace(/\n/g, ""))));
          ta.value = txt;
          status(T("admin.load") + " ✓");
        }).catch(function (e) { status(T("admin.err") + ": " + e.message, "err"); });
    }
    function save() {
      token = $("#tokenInput").value.trim();
      if (!token) { status(T("admin.needToken"), "err"); return; }
      localStorage.setItem(LS.token, token);
      var body;
      try { body = JSON.parse(ta.value); } catch (e) { status(T("admin.jsonErr") + e.message, "err"); return; }
      status("…");
      fetch(API, { headers: headers(), cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
        var content = btoa(unescape(encodeURIComponent(JSON.stringify(body, null, 2))));
        return fetch(API, {
          method: "PUT", headers: Object.assign({ "Content-Type": "application/json" }, headers()),
          body: JSON.stringify({ message: "Update site content via admin panel", content: content, sha: j.sha })
        });
      }).then(function (r) { if (!r.ok) return r.json().then(function (e) { throw new Error(e.message || r.status); }); return r.json(); })
        .then(function () { status(T("admin.saved"), "ok"); })
        .catch(function (e) { status(T("admin.err") + ": " + e.message, "err"); });
    }
    bindOnce($("#loadBtn"), "click", load);
    bindOnce($("#saveBtn"), "click", save);
    bindOnce($("#clearBtn"), "click", function () { localStorage.removeItem(LS.token); $("#tokenInput").value = ""; token = ""; status(T("admin.logout") + " ✓"); });
    load();
  }

  /* ---------- effects ---------- */
  var io = null;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$("[data-reveal]").forEach(function (e) { e.classList.add("in"); }); return; }
    if (!io) io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    $$("[data-reveal]:not(.in)").forEach(function (e) { io.observe(e); });
  }
  function counters() {
    $$("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      var suf = el.textContent.replace(/^0/, "");
      var t0 = null, dur = 1400;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = fmt(v) + suf;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  function chrome() {
    var head = $("header.site");
    var top = $(".totop");
    function onScroll() {
      if (head) head.classList.toggle("scrolled", window.scrollY > 40);
      if (top) top.classList.toggle("show", window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    ["#waFloat", "#waBand"].forEach(function (sel) { var a = $(sel); if (a && D) a.href = wa(); });
    var sy = $("#sinceYear"); if (sy && D) sy.textContent = D.gym.since;
    if (top) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    var lb = document.createElement("div"); lb.className = "lb"; lb.id = "lb";
    lb.innerHTML = '<img alt="">'; document.body.appendChild(lb);
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-lb]");
      if (a) { e.preventDefault(); lb.querySelector("img").src = a.getAttribute("href"); lb.classList.add("open"); return; }
      if (e.target.closest("#lb")) lb.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
    document.addEventListener("click", function (e) {
      var btab = e.target.closest("#bkTabs button");
      if (btab) {
        $$("#bkTabs button").forEach(function (b) { b.classList.remove("on"); });
        btab.classList.add("on");
        $("#bkBody").innerHTML = bookRows(parseInt(btab.getAttribute("data-b"), 10));
        return;
      }
      var tab = e.target.closest("#schTabs button");
      if (tab) {
        $$("#schTabs button").forEach(function (b) { b.classList.remove("on"); });
        tab.classList.add("on");
        $("#schBody").innerHTML = scheduleRows(parseInt(tab.getAttribute("data-i"), 10));
      }
    });
  }

  /* ---------- language ---------- */
  function applyStatic() {
    document.documentElement.lang = L;
    document.documentElement.dir = window.I18N[L].dir;
    $$("[data-i18n]").forEach(function (el) { el.textContent = T(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", T(el.getAttribute("data-i18n-ph"))); });
  }
  function renderAll() {
    renderHeader(); renderFooter();
    if (PAGE === "index") pageIndex();
    if (PAGE === "prices") pagePrices();
    if (PAGE === "trainers") pageTrainers();
    if (PAGE === "schedule") pageSchedule();
    if (PAGE === "contact") pageContact();
    if (PAGE === "signup") pageSignup();
    if (PAGE === "login") pageLogin();
    if (PAGE === "member") pageMember();
    if (PAGE === "admin") pageAdmin();
    observeReveals(); counters();
  }
  function setLang(l) {
    L = l; localStorage.setItem(LS.lang, l);
    applyStatic(); renderAll();
  }
  window.FZ = { setLang: setLang, get data() { return D; }, t: T, pick: pick };

  /* ---------- boot ---------- */
  function boot() {
    fetch("data.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (json) {
      D = json;
      window.FZ_DATA = D;
      applyStatic(); renderAll(); chrome();
    }).catch(function (e) {
      document.body.insertAdjacentHTML("afterbegin", '<div class="err" style="margin:20px">تعذر تحميل بيانات الموقع: ' + esc(e.message) + "</div>");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

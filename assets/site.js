/* Clear Haze Exchange — builds the page from content.js.
   You shouldn't need to edit this file to update the site's text. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) { console.error("content.js did not load — check it for a missing comma or quote."); return; }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // *word* -> light-blue highlight
  function rich(s) { return esc(s).replace(/\*(.+?)\*/g, '<em class="hl">$1</em>'); }
  function href(h) {
    if (!h) return "#";
    if (h.indexOf("LINK:") === 0) return (S.links && S.links[h.slice(5)]) || "#";
    return h;
  }
  function ext(h) { return /^https?:/.test(href(h)) ? ' target="_blank" rel="noopener"' : ""; }
  function kicker(t) { return t ? '<div class="kicker">' + esc(t) + "</div>" : ""; }
  function set(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  var ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    roi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18"/><path d="M5 16v-4M10 16V9M15 16v-6M20 16V5"/><path d="m4 9 5-4 5 3 6-5"/></svg>',
    funding: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z"/><path d="M13.3 7.5c-.3-.4-.8-.6-1.3-.6-.8 0-1.5.5-1.5 1.2 0 1.6 3 .9 3 2.6 0 .7-.7 1.2-1.5 1.2-.6 0-1.1-.2-1.4-.6M12 6v1M12 12v1"/></svg>',
    checklist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 8 1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8.5h3M14 14.5h3"/></svg>'
  };
  // drafting ruler with tick marks, like the trailer's dimension lines
  function ruler() {
    var t = "";
    for (var i = 0; i <= 20; i++) t += '<line x1="' + (i * 5) + '" x2="' + (i * 5) + '" y1="' + (i % 5 ? 9 : 3) + '" y2="14"/>';
    return '<svg class="ruler" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"><line x1="0" x2="100" y1="14" y2="14"/>' + t + "</g></svg>";
  }

  /* YouTube: show a thumbnail first, load the player only when clicked (faster page) */
  function player(id, poster, title, fallbackHref, cls) {
    var img = poster || ("https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/hqdefault.jpg");
    var inner = '<img src="' + esc(img) + '" alt="" loading="lazy" />';
    if (id) {
      inner += '<button class="player__btn" data-yt="' + esc(id) + '" aria-label="Play: ' + esc(title) + '"><span class="play">' + ICON.play + "</span></button>";
    } else {
      inner += '<a class="player__btn" href="' + esc(href(fallbackHref)) + '"' + ext(fallbackHref) + ' aria-label="Watch on YouTube"><span class="play">' + ICON.play + "</span></a>";
    }
    return '<div class="player' + (cls ? " " + cls : "") + '">' + inner + "</div>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-yt]");
    if (!b) return;
    var box = b.parentNode;
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.getAttribute("data-yt")) +
      '?autoplay=1&rel=0" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });

  /* ---------- hero ---------- */
  var h = S.hero || {};
  var media = h.video
    ? '<video src="' + esc(h.video) + '" poster="assets/img/logo.webp" autoplay muted loop playsinline aria-label="Clear Haze Exchange logo animation"></video>'
    : '<img src="assets/img/logo.webp" alt="Clear Haze Exchange logo" />';
  set("hero",
    '<div class="wrap"><div class="hero__grid">' +
      '<div class="reveal">' + kicker(h.kicker) +
        "<h1>" + rich(h.headline) + "</h1>" +
        '<p class="lead">' + rich(h.intro) + "</p>" +
        '<div class="hero__actions">' +
          (h.primaryButton ? '<a class="btn btn--pill" href="' + esc(href(h.primaryButton.href)) + '"' + ext(h.primaryButton.href) + '><i class="dot"></i>' + esc(h.primaryButton.label) + "</a>" : "") +
          (h.secondaryButton ? '<a class="btn btn--ghost" href="' + esc(href(h.secondaryButton.href)) + '"' + ext(h.secondaryButton.href) + ">" + esc(h.secondaryButton.label) + "</a>" : "") +
        "</div>" +
      "</div>" +
      '<div class="hero__media reveal">' +
        '<div class="hero__frame reg"><span class="hero__tag">Fig. 00 / Season 3</span>' + media + "</div>" +
        '<div class="hero__dim">' + ruler() + "</div>" +
      "</div>" +
    "</div>" +
    (h.stats && h.stats.length ? '<div class="hero__stats reveal">' + h.stats.map(function (s) {
      return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>";
    }).join("") + "</div>" : "") +
    "</div>");

  /* ---------- framework ---------- */
  var f = S.framework || {};
  set("framework",
    '<div class="wrap"><div class="section__head section__head--center reveal">' + kicker(f.kicker) +
      '<h2 class="title">' + rich(f.headline) + "</h2>" + (f.intro ? '<p class="lead">' + rich(f.intro) + "</p>" : "") + "</div>" +
    '<div class="fw">' + (f.items || []).map(function (it) {
      return '<article class="fw__item reveal"><div class="fw__num">' + esc(it.number) + "</div><h3>" + esc(it.title) +
        '</h3><p class="fw__q">' + esc(it.question) + '</p><p class="fw__text">' + rich(it.text) + "</p></article>";
    }).join("") + "</div>" +
    (f.campaign ? '<div class="campaign reveal">' + f.campaign.map(function (c) { return "<span>" + rich(c) + "</span>"; }).join("") + "</div>" : "") +
    "</div>");

  /* ---------- trailer ---------- */
  var t = S.trailer || {};
  set("trailer",
    '<div class="wrap trailer__grid"><div class="reveal">' + kicker(t.kicker) +
      '<h2 class="title">' + rich(t.headline) + '</h2><p class="lead">' + rich(t.text) + "</p>" +
      '<div class="hero__actions"><a class="btn btn--pill" href="' + esc(href("LINK:youtube")) + '" target="_blank" rel="noopener"><i class="dot"></i>Subscribe on YouTube</a></div>' +
    '</div><div class="reveal"><div class="reg">' + player(t.youtubeId, t.poster, "Season 3 trailer", "LINK:youtube", "player--corner") + "</div></div></div>");

  /* ---------- season 3 guests ---------- */
  var g = S.season3Guests || {};
  set("guests",
    '<div class="wrap"><div class="section__head reveal">' + kicker(g.kicker) + '<h2 class="title">' + rich(g.headline) + "</h2></div>" +
    '<div class="guests">' + (g.guests || []).map(function (p) {
      return '<article class="guest reveal">' +
        '<div class="guest__media"><img class="guest__photo" src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy" />' +
        (p.theme ? '<span class="guest__theme">' + esc(p.theme) + "</span>" : "") + "</div>" +
        '<div class="guest__body"><div class="guest__name">' + esc(p.name) + '</div><div class="guest__title">' + esc(p.title) + "</div>" +
        (p.tag ? '<div class="guest__tag">' + esc(p.tag) + "</div>" : "") + "</div></article>";
    }).join("") + "</div></div>");

  /* ---------- episodes ---------- */
  var e = S.episodes || {}, vids = e.videos || [];
  function ep(v) {
    return '<article class="ep reveal">' + player(v.youtubeId, v.poster, v.title) +
      '<div class="ep__meta"><div class="ep__label">' + esc(v.label) + '</div><div class="ep__title">' + esc(v.title) + "</div></div></article>";
  }
  set("episodes",
    '<div class="wrap"><div class="section__head reveal">' + kicker(e.kicker) + '<h2 class="title">' + rich(e.headline) + "</h2></div>" +
    '<div class="eps">' + (vids[0] ? ep(vids[0]) : "") + '<div class="eps__side">' + vids.slice(1, 3).map(ep).join("") + "</div></div>" +
    (vids.length > 3 ? '<div class="eps__side" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr));margin-top:24px">' + vids.slice(3).map(ep).join("") + "</div>" : "") +
    '<div class="eps__more reveal"><a class="btn btn--pill" href="' + esc(href("LINK:listen")) + '" target="_blank" rel="noopener"><i class="dot"></i>Listen to every episode</a>' +
    '<a class="btn btn--ghost" href="' + esc(href("LINK:youtube")) + '" target="_blank" rel="noopener">YouTube channel</a></div></div>');

  /* ---------- seasons ---------- */
  var se = S.seasons || {};
  set("seasons",
    '<div class="wrap"><div class="section__head reveal">' + kicker(se.kicker) + '<h2 class="title">' + rich(se.headline) + "</h2></div>" +
    '<div class="timeline">' + (se.items || []).map(function (s) {
      return '<div class="tl reveal' + (s.current ? " is-current" : "") + '"><div class="tl__label">' + esc(s.label) + "</div><h3>" + esc(s.title) + "</h3><p>" + rich(s.text) + "</p></div>";
    }).join("") + "</div></div>");

  /* ---------- host ---------- */
  var ho = S.host || {};
  set("host",
    '<div class="wrap host__grid"><div class="reveal"><div class="reg"><img class="host__photo" src="' + esc(ho.photo) + '" alt="' + esc(ho.name) + '" loading="lazy" /></div></div>' +
    '<div class="host reveal">' + kicker(ho.kicker) + "<h2>" + rich(ho.name) + '</h2><p class="host__role">' + esc(ho.role) + '</p><p class="lead">' + rich(ho.bio) + "</p>" +
      '<div class="host__hl">' + (ho.highlights || []).map(function (x) { return '<div class="hl-card"><h4>' + esc(x.title) + "</h4><p>" + rich(x.text) + "</p></div>"; }).join("") + "</div>" +
      (ho.press && ho.press.length ? '<div class="press">' + ho.press.map(function (p) {
        return '<a href="' + esc(href(p.href)) + '"' + ext(p.href) + '><span class="press__label">' + esc(p.label) + '</span><span class="press__title">' + esc(p.title) + "</span>" + ICON.arrow + "</a>";
      }).join("") + "</div>" : "") +
    "</div></div>");

  /* ---------- voices ---------- */
  var vo = S.voices || {}, people = vo.people || [], first = vo.showFirst || people.length;
  set("voices",
    '<div class="wrap"><div class="section__head section__head--center reveal">' + kicker(vo.kicker) + '<h2 class="title">' + rich(vo.headline) + "</h2></div>" +
    '<div class="voices reveal">' + people.map(function (p, i) {
      return '<div class="voice"' + (i >= first ? " hidden" : "") + "><b>" + esc(p.name) + "</b><span>" + esc(p.title) + "</span></div>";
    }).join("") + "</div>" +
    (people.length > first ? '<div class="voices__more"><button class="btn btn--ghost" id="voices-more">Show all ' + people.length + " guests</button></div>" : "") +
    "</div>");
  var more = document.getElementById("voices-more");
  if (more) more.addEventListener("click", function () {
    document.querySelectorAll(".voice[hidden]").forEach(function (v) { v.hidden = false; });
    more.parentNode.remove();
  });

  /* ---------- insights ---------- */
  var ins = S.insights || {};
  set("insights",
    '<div class="wrap"><div class="section__head reveal">' + kicker(ins.kicker) + '<h2 class="title">' + rich(ins.headline) + "</h2></div>" +
    '<div class="ins">' + (ins.items || []).map(function (x) {
      return '<article class="ins__item reveal"><div class="ins__icon">' + (ICON[x.icon] || ICON.checklist) + "</div><h3>" + rich(x.title) + "</h3><p>" + rich(x.text) + "</p></article>";
    }).join("") + "</div></div>");

  /* ---------- be a guest ---------- */
  var gc = S.guestCall || {};
  set("be-a-guest",
    '<div class="wrap"><div class="cta-band__box reg reveal">' + kicker(gc.kicker) + '<h2 class="title">' + rich(gc.headline) + '</h2><p class="lead">' + rich(gc.text) + "</p>" +
    '<div class="cta-band__actions">' +
      (gc.button ? '<a class="btn btn--pill" href="' + esc(href(gc.button.href)) + '"' + ext(gc.button.href) + '><i class="dot"></i>' + esc(gc.button.label) + "</a>" : "") +
      (gc.secondaryButton ? '<a class="btn btn--ghost" href="' + esc(href(gc.secondaryButton.href)) + '"' + ext(gc.secondaryButton.href) + ">" + esc(gc.secondaryButton.label) + "</a>" : "") +
    "</div>" + (gc.note ? '<p class="cta-band__note">' + rich(gc.note) + "</p>" : "") +
    "</div></div>");

  /* ---------- footer ---------- */
  var ft = S.footer || {}, L = S.links || {};
  function li(label, h) { return h ? '<li><a href="' + esc(href(h)) + '"' + ext(h) + ">" + esc(label) + "</a></li>" : ""; }
  set("footer",
    '<div class="wrap"><div class="footer__grid">' +
      '<div class="footer__brand"><img src="assets/img/logo.webp" alt="Clear Haze Exchange" /><p>' + rich(ft.tagline) + "</p></div>" +
      "<div><h4>Listen &amp; follow</h4><ul>" + li("Podcast (all platforms)", L.listen) + li("YouTube", L.youtube) + li("LinkedIn", L.linkedin) + li("Be a guest", L.guestForm) + li("Guest onboarding", L.guestOnboarding) + "</ul></div>" +
      "<div><h4>Partners</h4><ul>" + (S.partners || []).map(function (p) { return li(p.name, p.href); }).join("") + "</ul></div>" +
    '</div><div class="footer__base"><span>' + esc(ft.copyright) + '</span><a href="#top">Back to top ↑</a></div></div>');

  /* ---------- links in static HTML (nav Subscribe) ---------- */
  document.querySelectorAll("[data-href]").forEach(function (a) { a.setAttribute("href", href(a.getAttribute("data-href"))); });

  /* ---------- mobile menu ---------- */
  var nav = document.querySelector(".nav"), tog = document.querySelector(".nav__toggle");
  tog.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    tog.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".nav__links a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); tog.setAttribute("aria-expanded", false); }); });

  // the top of the page shows straight away; everything below fades in as you scroll
  document.querySelectorAll("#hero .reveal").forEach(function (el) { el.classList.remove("reveal"); });

  /* ---------- reveal on scroll + active menu item ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

    var links = {};
    document.querySelectorAll(".nav__links a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (!x.isIntersecting || !links[x.target.id]) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle("is-active", k === x.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { so.observe(s); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
})();

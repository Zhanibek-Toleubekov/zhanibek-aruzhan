/* Жәнібек & Аружан — шақыру сайты */
(function () {
  "use strict";
  var C = window.WEDDING || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  var T = {
    kz: {
      heroEyebrow: "Үйлену тойына шақыру", weekday: "Сейсенбі",
      inviteGreet: "Құрметті ағайын-туыс, құда-жекжат, дос-жаран!",
      inviteText: "Сіздерді Жәнібек пен Аружанның шаңырақ көтеру тойына арналған салтанатты ақ дастарханымыздың қадірлі қонағы болуға шақырамыз!",
      detEyebrow: "Той туралы", detTitle: "Мерекелік күннің мәліметтері",
      detDateL: "Күні", detDate: "23 наурыз 2027, сейсенбі", detTimeL: "Уақыты", detPlaceL: "Мекенжайы", detMap: "Картадан көру",
      calTitle: "Наурыз, 2027", addCal: "Күнтізбеге қосу",
      cdEyebrow: "Тойға дейін", cdTitle: "Қуанышты сәтке қалды", cdDone: "Той басталды! Сіздерді күтеміз!",
      galEyebrow: "Біздің сәттер", galTitle: "Фотогалерея",
      venueEyebrow: "Тойдың өтетін орны", venueAddr: "Алматы қаласы, Медеу ауданы, Халиуллин көшесі, 210/2.",
      venueWhen: "23 наурыз 2027 жыл, сағат 18:00.", route: "2ГИС арқылы бағыт құру",
      hostLabel: "Той иесі",
      rsvpEyebrow: "Сіздің жауабыңыз", rsvpTitle: "Тойға қатысуыңызды растаңыз",
      rsvpLead: "Тойға келетініңізді алдын ала хабарлауыңызды өтінеміз.",
      fName: "Аты-жөніңіз", errName: "Аты-жөніңізді жазыңыз", fAttend: "Тойға келесіз бе?",
      fYes: "Иә, келемін", fSpouse: "Жұбайыммен бірге келемін", fKids: "Балаларыммен келемін", fKidsN: "Балалар саны", fNo: "Өкінішке орай, келе алмаймын", errAttend: "Жауап нұсқасын таңдаңыз",
      fGuests: "Неше адам келесіздер? (өзіңізді қоса)", fPhone: "Телефон нөміріңіз (міндетті емес)",
      fWish: "Жас жұбайларға тілегіңіз", fSend: "Жауапты жіберу", sending: "Жіберілуде…",
      sendErr: "Жіберу мүмкін болмады. Интернетті тексеріп, қайталап көріңіз.",
      thanksTitle: "Рақмет!",
      thanksYes: "Жауабыңыз қабылданды. Сізді тойымызда асыға күтеміз!",
      thanksNo: "Жауабыңыз қабылданды. Өкінішті, бірақ ізгі тілегіңіз үшін рақмет!",
      thanksWa: "Жауабыңызды WhatsApp арқылы жіберіңіз: төмендегі батырманы басыңыз.",
      waSend: "WhatsApp арқылы жіберу", again: "Жауапты өзгерту",
      footer: "Сіздерді асыға күтеміз!", replay: "Шақыруды қайта ашу",
      units: { d: "күн", h: "сағат", m: "минут", s: "секунд" },
      week: ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"],
      wa: { title: "Тойға жауап", name: "Аты-жөні", yes: "Келемін", spouse: "Жұбайыммен келемін", kids: "Балалар", no: "Келе алмаймын", guests: "Барлығы", phone: "Телефон", wish: "Тілек" },
      ics: "Жәнібек & Аружан · Үйлену той"
    },
    ru: {
      heroEyebrow: "Приглашение на свадьбу", weekday: "Вторник",
      inviteGreet: "Дорогие родные, близкие и друзья!",
      inviteText: "Приглашаем вас разделить радость создания семьи Жәнібека и Аружан и стать почётными гостями нашего свадебного торжества!",
      detEyebrow: "О торжестве", detTitle: "Детали праздничного дня",
      detDateL: "Дата", detDate: "23 марта 2027, вторник", detTimeL: "Время", detPlaceL: "Место", detMap: "Смотреть на карте",
      calTitle: "Март, 2027", addCal: "Добавить в календарь",
      cdEyebrow: "До свадьбы", cdTitle: "До счастливого дня осталось", cdDone: "Торжество началось! Ждём вас!",
      galEyebrow: "Наши моменты", galTitle: "Фотогалерея",
      venueEyebrow: "Место проведения", venueAddr: "г. Алматы, Медеуский район, ул. Халиуллина, 210/2.",
      venueWhen: "23 марта 2027 года, 18:00.", route: "Построить маршрут в 2ГИС",
      hostLabel: "Организатор торжества",
      rsvpEyebrow: "Ваш ответ", rsvpTitle: "Подтвердите своё присутствие",
      rsvpLead: "Пожалуйста, сообщите заранее, сможете ли вы прийти.",
      fName: "Ваше имя и фамилия", errName: "Пожалуйста, укажите имя", fAttend: "Вы придёте?",
      fYes: "Да, приду", fSpouse: "Приду с супругом / супругой", fKids: "Приду с детьми", fKidsN: "Сколько детей", fNo: "К сожалению, не смогу", errAttend: "Выберите вариант ответа",
      fGuests: "Сколько человек придёт? (включая вас)", fPhone: "Ваш телефон (необязательно)",
      fWish: "Пожелание молодожёнам", fSend: "Отправить ответ", sending: "Отправляем…",
      sendErr: "Не удалось отправить. Проверьте интернет и попробуйте ещё раз.",
      thanksTitle: "Спасибо!",
      thanksYes: "Ваш ответ получен. С нетерпением ждём вас на нашем торжестве!",
      thanksNo: "Ваш ответ получен. Жаль, что вы не сможете прийти, спасибо за тёплые слова!",
      thanksWa: "Отправьте ответ через WhatsApp: нажмите кнопку ниже.",
      waSend: "Отправить в WhatsApp", again: "Изменить ответ",
      footer: "С нетерпением ждём вас!", replay: "Открыть приглашение снова",
      units: null,
      week: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
      wa: { title: "Ответ на приглашение", name: "Имя", yes: "Приду", spouse: "Приду с супругом / супругой", kids: "Дети", no: "Не смогу прийти", guests: "Всего человек", phone: "Телефон", wish: "Пожелание" },
      ics: "Жәнібек & Аружан · Свадьба"
    }
  };
  function ruPlural(n, f) { var a = n % 10, b = n % 100; if (a === 1 && b !== 11) return f[0]; if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return f[1]; return f[2]; }
  var RU_UNITS = { d: ["день", "дня", "дней"], h: ["час", "часа", "часов"], m: ["минута", "минуты", "минут"], s: ["секунда", "секунды", "секунд"] };

  var params = new URLSearchParams(location.search);
  // Персональная ссылка: ?to=<имя>&n=<№>
  var guestTo = (params.get("to") || "").trim().slice(0, 80);
  var guestNo = (params.get("n") || "").replace(/\D/g, "").slice(0, 4);
  if (guestTo || guestNo) store.set("wd_guest", JSON.stringify({ to: guestTo, n: guestNo }));
  else { try { var g0 = JSON.parse(store.get("wd_guest") || "null"); if (g0) { guestTo = g0.to || ""; guestNo = g0.n || ""; } } catch (e) {} }
  var lang = params.get("lang") || store.get("wd_lang") || C.defaultLang || "kz";
  if (!T[lang]) lang = "kz";
  function t(k) { return T[lang][k]; }

  var lastAnswer = null;
  try { lastAnswer = JSON.parse(store.get("wd_rsvp") || "null"); } catch (e) {}

  function applyLang() {
    document.documentElement.lang = lang === "kz" ? "kk" : "ru";
    $$("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
    $$(".lang button").forEach(function (b) { b.classList.toggle("is-active", b.dataset.lang === lang); });
    renderCalendar(); tick(true);
    var pe = $("#personal");
    if (guestTo) { pe.textContent = (lang === "ru" ? "Дорогой гость, " : "Құрметті ") + guestTo + "!"; pe.hidden = false; }
    if (!$("#rsvpThanks").hidden && lastAnswer) showThanks(lastAnswer, true);
  }
  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { lang = b.dataset.lang; store.set("wd_lang", lang); applyLang(); }); });

  /* ---------- Открытие ---------- */
  var screen = $("#sealScreen"), hero = $("#hero"), opened = false;
  function heroIn() { setTimeout(function () { hero.classList.add("is-in"); }, 80); }
  function finishOpen(instant) {
    document.body.classList.remove("is-locked");
    screen.classList.add("is-gone");
    setTimeout(function () { screen.style.display = "none"; }, instant ? 0 : 1900);
    heroIn(); startReveal();
  }
  function openInvite() {
    if (opened) return; opened = true;
    playMusic();
    screen.classList.add("is-opening");
    setTimeout(function () { finishOpen(false); store.set("wd_opened", "1"); }, 1500);
  }
  $(".ss-content").addEventListener("click", openInvite);
  screen.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") openInvite(); });
  if (store.get("wd_opened") && params.get("open") !== "1") { opened = true; finishOpen(true); }
  $("#replayBtn").addEventListener("click", function () { store.del("wd_opened"); location.href = location.pathname + "?open=1"; });

  /* ---------- Лепестки ---------- */
  (function petals() {
    var box = $("#petals"); if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (var i = 0; i < 16; i++) {
      var p = document.createElement("i"); p.className = "petal";
      var s = 0.6 + Math.random() * 0.9;
      p.style.left = (Math.random() * 100) + "%";
      p.style.width = (12 * s) + "px"; p.style.height = (9 * s) + "px";
      p.style.setProperty("--dx", (Math.random() * 160 - 60) + "px");
      p.style.animationDuration = (9 + Math.random() * 9) + "s";
      p.style.animationDelay = (-Math.random() * 18) + "s";
      box.appendChild(p);
    }
  })();

  /* ---------- Музыка ---------- */
  var audio = $("#bgMusic"), mBtn = $("#musicBtn");
  if (C.music) {
    audio.src = C.music; mBtn.hidden = false;
    mBtn.addEventListener("click", function () { audio.paused ? playMusic() : (audio.pause(), mBtn.classList.remove("is-playing")); });
  }
  function playMusic() {
    if (!C.music) return;
    var p = audio.play();
    if (p && p.then) p.then(function () { mBtn.classList.add("is-playing"); }).catch(function () {});
  }

  /* ---------- Календарь ---------- */
  var target = new Date(C.dateISO || "2027-03-23T18:00:00+05:00").getTime();
  function renderCalendar() {
    $("#calHead").innerHTML = t("week").map(function (d) { return "<span>" + d + "</span>"; }).join("");
    var first = new Date(Date.UTC(2027, 2, 1)).getUTCDay(), offset = (first + 6) % 7, days = 31, html = "";
    for (var i = 0; i < offset; i++) html += "<span></span>";
    for (var d = 1; d <= days; d++) {
      var col = (offset + d - 1) % 7;
      if (d === 23) html += '<span class="is-day"><svg viewBox="0 0 100 90"><use href="#heart"/></svg>' + d + "</span>";
      else html += '<span class="' + (col >= 5 ? "is-weekend" : "") + '">' + d + "</span>";
    }
    $("#calGrid").innerHTML = html;
  }
  $("#icsBtn").addEventListener("click", function () {
    var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ZhA Wedding//KZ", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      "UID:zhanibek-aruzhan-20270323@wedding", "DTSTAMP:20261129T000000Z", "DTSTART:20270323T130000Z", "DTEND:20270323T190000Z",
      "SUMMARY:" + t("ics"), "LOCATION:Kuanysh Grand Hall\\, " + t("venueAddr").replace(/,/g, "\\,"), "DESCRIPTION:" + (C.twoGisUrl || ""),
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:" + t("ics"), "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" })); a.download = "Zhanibek-Aruzhan-2027.ics";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------- Обратный отсчёт ---------- */
  var cdEls = { d: $("#cdD"), h: $("#cdH"), m: $("#cdM"), s: $("#cdS") }, prev = {};
  function pad(n) { n = String(n); return n.length < 2 ? "0" + n : n; }
  function tick(force) {
    var diff = target - Date.now();
    if (diff <= 0) { $("#countdownBox").hidden = true; $("#cdDone").hidden = false; return; }
    var s = Math.floor(diff / 1000);
    var v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    Object.keys(v).forEach(function (k) {
      var txt = k === "d" ? String(v.d) : pad(v[k]);
      if (prev[k] !== txt) { cdEls[k].textContent = txt; if (!force) { cdEls[k].classList.remove("tick"); void cdEls[k].offsetWidth; cdEls[k].classList.add("tick"); } prev[k] = txt; }
      $('[data-unit="' + k + '"]').textContent = lang === "ru" ? ruPlural(v[k], RU_UNITS[k]) : T.kz.units[k];
    });
  }
  setInterval(tick, 1000);

  /* ---------- Появление при прокрутке ---------- */
  var io;
  function startReveal() {
    if (io) return;
    if (!("IntersectionObserver" in window)) { $$(".reveal,.gallery figure").forEach(function (e) { e.classList.add("is-in"); }); return; }
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    $$(".reveal, .gallery figure").forEach(function (e) { io.observe(e); });
  }

  var photos = [];
  var lb = $("#lightbox"), lbImg = $("img", lb), lbIdx = 0;
  function openLb(i) { lbIdx = i; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  function showLb() { lbImg.src = photos[lbIdx]; $(".lb-count", lb).textContent = (lbIdx + 1) + " / " + photos.length; }
  function stepLb(d) { lbIdx = (lbIdx + d + photos.length) % photos.length; showLb(); }
  $(".lb-close", lb).addEventListener("click", closeLb);
  $(".lb-prev", lb).addEventListener("click", function (e) { e.stopPropagation(); stepLb(-1); });
  $(".lb-next", lb).addEventListener("click", function (e) { e.stopPropagation(); stepLb(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) { if (lb.hidden) return; if (e.key === "Escape") closeLb(); else if (e.key === "ArrowLeft") stepLb(-1); else if (e.key === "ArrowRight") stepLb(1); });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 40) stepLb(dx < 0 ? 1 : -1); });

  if (C.twoGisUrl) $("#routeBtn").href = C.twoGisUrl;

  /* ---------- Ответы гостей (RSVP) → Google Таблица ---------- */
  var form = $("#rsvpForm"), status = $("#rsvpStatus"), thanks = $("#rsvpThanks");
  var kidsField = $("#kidsField"), kidsBox = $("#kidsBox"), kidsInput = form.elements.kids, withKids = $("#withKids");
  var R = C.rsvp || {};

  $$(".stepper button", form).forEach(function (b) {
    b.addEventListener("click", function () { var v = parseInt(kidsInput.value, 10) || 1; kidsInput.value = Math.min(10, Math.max(1, v + parseInt(b.dataset.step, 10))); });
  });
  withKids.addEventListener("change", function () { kidsBox.hidden = !withKids.checked; });
  function syncAttend() { kidsField.style.display = form.elements.attend.value === "no" ? "none" : ""; }
  $$('input[name="attend"]', form).forEach(function (r) {
    r.addEventListener("change", function () { syncAttend(); r.closest(".field").classList.remove("has-err"); });
  });
  form.elements.name.addEventListener("input", function () { this.closest(".field").classList.remove("has-err"); });

  function waLink(a) {
    var w = t("wa");
    var lines = ["💍 " + w.title + " · Жәнібек & Аружан", w.name + ": " + a.name,
      a.attend === "no" ? "❌ " + w.no : "✅ " + (a.attend === "spouse" ? w.spouse : w.yes) + (a.kids ? " + " + w.kids + ": " + a.kids : "") + " (" + w.guests + ": " + a.guests + ")"];
    if (a.phone) lines.push(w.phone + ": " + a.phone);
    if (a.wish) lines.push(w.wish + ": " + a.wish);
    return "https://wa.me/" + String(R.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(lines.join("\n"));
  }
  function showThanks(a, silent) {
    form.hidden = true; thanks.hidden = false;
    var onlyWa = !R.endpoint && R.whatsapp;
    $("#thanksText").textContent = onlyWa ? t("thanksWa") : (a.attend !== "no" ? t("thanksYes") : t("thanksNo"));
    var wa = $("#waBtn");
    if (R.whatsapp && (onlyWa || R.offerWhatsapp)) { wa.hidden = false; wa.href = waLink(a); } else wa.hidden = true;
    if (!silent) thanks.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  $("#rsvpAgain").addEventListener("click", function () {
    thanks.hidden = true; form.hidden = false;
    if (lastAnswer) {
      form.elements.name.value = lastAnswer.name || "";
      $$('input[name="attend"]', form).forEach(function (r) { r.checked = r.value === lastAnswer.attend; });
      withKids.checked = !!lastAnswer.kids; kidsBox.hidden = !lastAnswer.kids; kidsInput.value = lastAnswer.kids || 1;
      form.elements.phone.value = lastAnswer.phone || "";
      form.elements.wish.value = lastAnswer.wish || "";
      syncAttend();
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true, name = form.elements.name.value.trim(), attend = form.elements.attend.value;
    if (!name) { form.elements.name.closest(".field").classList.add("has-err"); ok = false; }
    if (!attend) { $('input[name="attend"]', form).closest(".field").classList.add("has-err"); ok = false; }
    if (!ok) return;
    var a = {
      name: name, attend: attend,
      spouse: attend === "spouse" ? "1" : "",
      kids: attend !== "no" && withKids.checked ? Math.min(10, Math.max(1, parseInt(kidsInput.value, 10) || 1)) : 0,
      guests: 0,
      phone: form.elements.phone.value.trim(), wish: form.elements.wish.value.trim(),
      lang: lang, edit: lastAnswer ? "да" : "", invitedAs: guestTo, guestNo: guestNo
    };
    if (attend !== "no") a.guests = (attend === "spouse" ? 2 : 1) + a.kids;
    function done() { lastAnswer = a; store.set("wd_rsvp", JSON.stringify(a)); form.classList.remove("is-sending"); status.textContent = ""; showThanks(a); }
    if (R.endpoint) {
      form.classList.add("is-sending"); status.textContent = t("sending");
      var body = new URLSearchParams(); Object.keys(a).forEach(function (k) { body.append(k, a[k]); });
      fetch(R.endpoint, { method: "POST", mode: "no-cors", body: body })
        .then(done)
        .catch(function () { form.classList.remove("is-sending"); status.textContent = t("sendErr"); });
    } else if (R.whatsapp) {
      window.open(waLink(a), "_blank", "noopener"); done();
    } else done();
  });
  if (guestTo && !form.elements.name.value) form.elements.name.value = guestTo;

  applyLang();
  if (lastAnswer) showThanks(lastAnswer, true);
})();

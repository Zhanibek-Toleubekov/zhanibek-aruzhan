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
      next0: "Төменге сырғытыңыз",
      next1: "Той туралы",
      next2: "Күнтізбе",
      next3: "Тойға дейін",
      next4: "Мекенжай",
      next5: "Жауап беру",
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
      next0: "Листайте вниз",
      next1: "Детали торжества",
      next2: "Календарь",
      next3: "До свадьбы",
      next4: "Место проведения",
      next5: "Ответить на приглашение",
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
    updateMusicControl();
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
    if (!instant) hero.querySelector(".next-step").focus({ preventScroll: true });
  }
  function openInvite() {
    if (opened) return; opened = true;
    screen.inert = true;
    if (!musicPausedByGuest && audio.paused) playMusic();
    screen.classList.add("is-opening");
    setTimeout(function () { finishOpen(false); store.set("wd_opened", "1"); }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1100);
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
  var musicPausedByGuest = false;
  if (C.music) {
    audio.src = C.music;
    mBtn.hidden = false;
    audio.addEventListener("play", updateMusicControl);
    audio.addEventListener("pause", updateMusicControl);
    audio.addEventListener("error", updateMusicControl);
    mBtn.addEventListener("click", function () {
      musicPausedByGuest = !audio.paused;
      if (musicPausedByGuest) audio.pause();
      else playMusic();
    });
    playMusic();
  }
  function updateMusicControl() {
    var playing = !audio.paused && !audio.error;
    var action = lang === "ru"
      ? (playing ? "Выключить музыку" : "Включить музыку")
      : (playing ? "Музыканы өшіру" : "Музыканы қосу");
    mBtn.classList.toggle("is-playing", playing);
    mBtn.setAttribute("aria-label", action);
    $("#musicLabel").textContent = action;
  }
  function playMusic() {
    if (!C.music) return;
    var attempt = audio.play();
    if (attempt) attempt.catch(updateMusicControl);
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
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { threshold: 0.01, rootMargin: "0px 0px -30px 0px" });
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
  var submit = $("#rsvpSubmit"), flight = $("#rsvpFlight");
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setRsvpBusy(busy) {
    submit.disabled = busy;
    form.classList.toggle("is-sending", busy);
    form.setAttribute("aria-busy", String(busy));
  }

  function animateRsvp(onFinish) {
    if (motion.matches) { onFinish(); return; }
    var group = $(".rsvp-flight__group", flight);
    var fallback;
    function finish() {
      clearTimeout(fallback);
      group.removeEventListener("animationend", onAnimationEnd);
      flight.hidden = true;
      onFinish();
    }
    function onAnimationEnd(event) {
      if (event.target === group && event.animationName === "rsvp-takeoff") finish();
    }
    group.addEventListener("animationend", onAnimationEnd);
    flight.hidden = false;
    fallback = setTimeout(finish, 1750);
  }

  $$(".stepper button", form).forEach(function (b) {
    b.addEventListener("click", function () { var v = parseInt(kidsInput.value, 10) || 1; kidsInput.value = Math.min(10, Math.max(1, v + parseInt(b.dataset.step, 10))); });
  });
  withKids.addEventListener("change", function () { kidsBox.hidden = !withKids.checked; });
  function syncAttend() { kidsField.style.display = form.elements.attend.value === "no" ? "none" : ""; }
  $$('input[name="attend"]', form).forEach(function (r) {
    r.addEventListener("change", function () {
      syncAttend();
      r.closest(".field").classList.remove("has-err");
      var previousBurst = $(".answer-burst");
      if (previousBurst) previousBurst.remove();
      if (motion.matches || (r.value !== "yes" && r.value !== "spouse")) return;

      var bounds = r.closest("label").getBoundingClientRect();
      var burst = document.createElement("div");
      burst.className = "answer-burst";
      burst.setAttribute("aria-hidden", "true");
      document.body.appendChild(burst);

      var palette = ["#ad2255", "#db477b", "#c48315", "#7856ac", "#168277", "#315eb6"];
      var inset = Math.min(innerWidth * .25, 154);
      var spread = Math.min(114, innerWidth * .25, innerHeight * .20);
      var height = Math.min(Math.max(bounds.top - 90, 74), innerHeight - 88);
      var volleys = [
        [Math.max(12, bounds.left), inset, height, 0, 1, 0],
        [Math.min(innerWidth - 12, bounds.right), innerWidth - inset, Math.max(64, height - 35), 115, .91, 2],
        [bounds.left + bounds.width * .5, innerWidth * .5, Math.max(48, height - 98), 400, .67, 3]
      ];
      volleys.forEach(function (volley) {
        var origin = volley[0], x = volley[1], y = volley[2], delay = volley[3];
        var radius = spread * volley[4];
        var shell = document.createElement("div");
        shell.className = "firework-shell";
        shell.style.left = x + "px";
        shell.style.top = y + "px";
        shell.style.setProperty("--wait", delay + "ms");
        shell.style.setProperty("--rise-x", (origin - x) + "px");
        shell.style.setProperty("--rise-y", (bounds.top + bounds.height / 2 - y) + "px");

        var comet = document.createElement("i");
        comet.className = "firework-comet";
        shell.appendChild(comet);
        for (var index = 0; index < 32; index++) {
          var spark = document.createElement("i");
          var degrees = (index % 16) * 22.5 + (index >= 16 ? 9 : 0);
          var angle = degrees * Math.PI / 180;
          var reach = radius * (index < 16 ? 1 : .64) * (1 - index % 3 * .09);
          spark.className = index < 16 ? "firework-ray" : "firework-star";
          spark.style.setProperty("--x", Math.cos(angle) * reach + "px");
          spark.style.setProperty("--y", Math.sin(angle) * reach + "px");
          spark.style.setProperty("--angle", degrees + "deg");
          spark.style.setProperty("--tint", palette[(index + volley[5]) % palette.length]);
          spark.style.setProperty("--spark-delay", index % 4 * 19 + "ms");
          shell.appendChild(spark);
        }
        burst.appendChild(shell);
      });
      window.setTimeout(function () { burst.remove(); }, 2250);
    });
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
    if (!silent) {
      thanks.focus({ preventScroll: true });
      thanks.scrollIntoView({ behavior: motion.matches ? "instant" : "smooth", block: "center" });
    }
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
    if (submit.disabled) return;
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
    function done() {
      lastAnswer = a;
      store.set("wd_rsvp", JSON.stringify(a));
      status.textContent = "";
      animateRsvp(function () {
        showThanks(a);
        setRsvpBusy(false);
      });
    }
    setRsvpBusy(true);
    if (R.endpoint) {
      status.textContent = t("sending");
      var body = new URLSearchParams(); Object.keys(a).forEach(function (k) { body.append(k, a[k]); });
      fetch(R.endpoint, { method: "POST", mode: "no-cors", body: body })
        .then(done)
        .catch(function () {
          setRsvpBusy(false);
          status.textContent = t("sendErr");
        });
    } else {
      done();
    }
  });
  if (guestTo && !form.elements.name.value) form.elements.name.value = guestTo;

  applyLang();
  if (lastAnswer) showThanks(lastAnswer, true);
})();

(function () {
  const track = document.querySelector('.day-path');
  const heart = track.querySelector('.day-heart');
  const ink = track.querySelector('.day-ink');
  const rows = Array.from(document.querySelectorAll('#details .det'));
  let progress = 0;
  let pointer = null;
  let offset = 0;
  let frame = 0;

  rows.forEach((row, index) => {
    const dot = document.createElement('i');
    dot.className = 'day-dot';
    dot.style.top = index * 100 / 3 + '%';
    dot.style.left = index % 2 ? '10%' : '90%';
    track.append(dot);
  });

  function draw(value) {
    progress = Math.min(3, Math.max(0, value));
    const segment = Math.min(2, Math.floor(progress));
    const y = progress - segment;
    // Invert the vertical coordinate of the cubic curve.
    let low = 0, high = 1;
    for (let i = 0; i < 16; i++) {
      const t = (low + high) / 2;
      if (t * (1.26 + t * (-.78 + .52 * t)) < y) low = t;
      else high = t;
    }
    const mix = high * high * (3 - 2 * high);
    heart.style.left = (segment % 2 ? 10 + 80 * mix : 90 - 80 * mix) + '%';
    heart.style.top = progress * 100 / 3 + '%';
    ink.style.clipPath = 'inset(-1% -10% ' + (100 - progress * 100 / 3) + '% -10%) view-box';
    const index = Math.round(progress);
    heart.setAttribute('aria-valuenow', index);
    heart.setAttribute('aria-valuetext', rows[index].textContent.trim());
    rows.forEach((row, i) => row.classList.toggle('current', i === index));
  }
  function sync() {
    frame = 0;
    if (pointer !== null) return;
    const box = track.getBoundingClientRect();
    if (box.height) draw(3 * (innerHeight * .5 - box.top) / box.height);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(sync);
  }
  heart.addEventListener('pointerdown', event => {
    if (pointer !== null || event.button !== 0) return;
    pointer = event.pointerId;
    heart.setPointerCapture(pointer);
    offset = event.clientY - heart.getBoundingClientRect().top - heart.offsetHeight / 2;
  });
  heart.addEventListener('pointermove', event => {
    if (pointer !== event.pointerId) return;
    const box = track.getBoundingClientRect();
    draw(3 * (event.clientY - offset - box.top) / box.height);
  });
  heart.addEventListener('lostpointercapture', () => { pointer = null; });
  heart.addEventListener('keydown', event => {
    const n = Math.round(progress);
    const keys = { ArrowDown:n+1, ArrowRight:n+1, ArrowUp:n-1, ArrowLeft:n-1, Home:0, End:3 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    draw(keys[event.key]);
    rows[Math.round(progress)].scrollIntoView({ block:'center', behavior:'instant' });
  });
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(document.querySelector('main'));
  sync();
})();

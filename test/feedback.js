/* Comments for the test copy. Only the test folder loads this file (last line of test/config.js); the live app never does.
   A tester opens the link Ted sends (…/test/#c=KEY). The KEY names a private board, so it is never written in this file.
   Comments go to the same Firebase project as the app, on that board only, through a sign-in of their own. They never touch a trip. */
(function () {
  "use strict";
  var API = "AIzaSyCpwoH0yvH76aRyKnY4JaCP2mcXffzDqmw", PROJECT = "triptab-a23ec"; // the app's public web settings, same as ../config.js
  var DB = "https://firestore.googleapis.com/v1/projects/" + PROJECT + "/databases/(default)/documents/trips/";
  var P = "tt-test:fb-";
  function get(k, d) { try { var v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function newId() { var a = crypto.getRandomValues(new Uint8Array(16)), c = "abcdefghjkmnpqrstuvwxyz23456789", s = ""; for (var i = 0; i < 16; i++) s += c[a[i] % c.length]; return s; }

  /* ---------- Talking to the board ---------- */
  var signing = null;
  function token() {
    var a = get("auth", null);
    if (a && a.until > Date.now() + 60000) return Promise.resolve(a);
    if (signing) return signing;
    var keep = function (id, refresh, uid, secs) { var n = { id: id, refresh: refresh, uid: uid, until: Date.now() + secs * 1000 }; set("auth", n); return n; };
    var fresh = function () { return post("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + API, { returnSecureToken: true }).then(function (r) { return keep(r.idToken, r.refreshToken, r.localId, +r.expiresIn); }); };
    signing = (a && a.refresh
      ? post("https://securetoken.googleapis.com/v1/token?key=" + API, { grant_type: "refresh_token", refresh_token: a.refresh }).then(function (r) { return keep(r.id_token, r.refresh_token, r.user_id, +r.expires_in); }, function (e) { if (e.status === 400) return fresh(); throw e; })
      : fresh());
    signing.then(function () { signing = null; }, function () { signing = null; });
    return signing;
  }
  function call(url, opt) {
    return fetch(url, opt).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (r.ok) return j; var e = new Error((j.error && j.error.message) || "HTTP " + r.status); e.status = r.status; throw e; }); });
  }
  function post(url, body, auth) { var h = { "Content-Type": "application/json" }; if (auth) h.Authorization = "Bearer " + auth; return call(url, { method: "POST", headers: h, body: JSON.stringify(body) }); }
  function fields(o) { var f = {}; Object.keys(o).forEach(function (k) { var v = o[k]; f[k] = typeof v === "number" ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : typeof v === "boolean" ? { booleanValue: v } : { stringValue: String(v) }; }); return { fields: f }; }
  function plain(d) { var o = { id: d.name.split("/").pop() }; Object.keys(d.fields || {}).forEach(function (k) { var v = d.fields[k]; o[k] = "integerValue" in v ? +v.integerValue : "doubleValue" in v ? v.doubleValue : "booleanValue" in v ? v.booleanValue : v.stringValue; }); return o; }
  function already(e) { if (e.status === 409) return; throw e; }  // a retry of something that did arrive

  var api = window.TTFeedback = {
    get: get, set: set,
    readKey: function () { var m = /[#&]c=([A-Za-z0-9]{16,40})/.exec(location.hash); if (m) set("key", m[1]); return m ? m[1] : get("key", ""); },
    list: function (key) {
      return token().then(function (a) {
        var out = [];
        var page = function (t) { return call(DB + key + "/expenses?pageSize=300" + (t ? "&pageToken=" + encodeURIComponent(t) : ""), { headers: { Authorization: "Bearer " + a.id } }).then(function (r) { (r.documents || []).forEach(function (d) { out.push(plain(d)); }); return r.nextPageToken ? page(r.nextPageToken) : out; }); };
        return page();
      });
    },
    picture: function (key, id) { return token().then(function (a) { return call(DB + key + "/receipts/" + id, { headers: { Authorization: "Bearer " + a.id } }); }).then(function (d) { return plain(d).img; }); }
  };
  // One comment onto the board. Any page in the test folder may use this: load feedback.js with window.TT_READER = true, then
  // TTFeedback.send(TTFeedback.readKey(), { id: TTFeedback.newId(), who, kind, text, at, topic: "Sound", sound, set, tags, heard, look, place }).
  api.newId = newId;
  api.send = function (key, c) {
    return token().then(function (a) {
      // The board uses the shape of an expense of zero, which the database already accepts, so no rules change was needed
      var d = { amount: 0, currency: "USD", category: "Feedback", description: c.kind || "Comment", note: c.text || "", createdBy: a.uid, createdAt: c.at, who: c.who, place: c.place || "", look: c.look || "", trip: c.trip || "", point: c.point || "", x: c.x == null ? -1 : c.x, y: c.y == null ? -1 : c.y, w: c.w || 0, h: c.h || 0, phone: c.phone || "", version: c.version || "", hasPic: !!c.pic, topic: c.topic || "Screen", sound: c.sound || "", tags: c.tags || "", heard: c.heard || "", set: c.set || "", lang: c.lang || "en" };
      return post(DB + key + "/expenses?documentId=" + c.id, fields(d), a.id).catch(already)
        .then(function () { if (c.pic) return post(DB + key + "/receipts?documentId=" + c.id, fields({ img: c.pic }), a.id).catch(already); });
    });
  };
  if (window.TT_READER) return;   // comments.html only needs the part above

  /* ---------- Sending, with a waiting list for no signal ---------- */
  var KEY = api.readKey(), busy = false, state = "";
  function flush() {
    var q = get("out", []);
    if (busy || !KEY || !q.length) return Promise.resolve();
    busy = true;
    return api.send(KEY, q[0]).then(function () {
      set("out", get("out", []).filter(function (c) { return c.id !== q[0].id; }));
      busy = false; state = ""; mine(q[0].id, { sent: true }); return flush();
    }, function (e) { busy = false; state = e.status === 403 ? "refused" : "waiting"; console.warn("Comment not sent yet:", e.message); paint(); });
  }
  function mine(id, ch) { set("mine", get("mine", []).map(function (m) { return m.id === id ? Object.assign(m, ch) : m; })); paint(); }
  function remove(m) {
    var drop = function () { set("mine", get("mine", []).filter(function (x) { return x.id !== m.id; })); set("out", get("out", []).filter(function (x) { return x.id !== m.id; })); paint(); };
    if (!m.sent) return Promise.resolve(drop());
    return token().then(function (a) {
      var h = { method: "DELETE", headers: { Authorization: "Bearer " + a.id } };
      return call(DB + KEY + "/expenses/" + m.id, h).then(function () { if (m.pic) return call(DB + KEY + "/receipts/" + m.id, h).catch(function () {}); });
    }).then(drop);
  }
  addEventListener("online", flush); setInterval(flush, 30000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) flush(); });

  /* ---------- Sounds ----------
     Every look has the general choices below. A game can also name the sound it just played, so testers can pick it and hear it again:
       dispatchEvent(new CustomEvent("tt-sound", { detail: { id: "tokyo-pin", name: "Ball hits a pin", play: function () {}, set: "wood", setName: "Wooden pegs" } }))
     play, set and setName are optional. set says which version of the sound it was. */
  var heard = [], TAGS = ["Soothing", "Fun", "Too loud", "Too quiet", "Too sharp", "Annoying", "Gets old fast", "Doesn't fit"];
  addEventListener("tt-sound", function (e) { var d = e.detail || {}; if (!d.id || !d.name) return;
    var h = { look: here().look, key: d.id + "/" + (d.set || ""), set: String(d.set || "").slice(0, 40), play: d.play, name: (String(d.name).slice(0, 60) + (d.setName ? ", " + String(d.setName).slice(0, 40) : "")) };
    heard = [h].concat(heard.filter(function (o) { return o.key !== h.key; })).slice(0, 12); });
  function choices(place, look) {   // the last five from the game they are looking at
    var named = heard.filter(function (h) { return h.look === look; }).slice(0, 5).map(function (h) { return h.name; });
    return named.concat(/game/.test(place) ? ["All of this game's sounds", "While it plays", "The moment it picks", "Winner tune"] : ["App sounds", "Roast voice", "Spoken sign"], ["No sound at all"]);
  }

  /* ---------- Their own name on the sample trips ----------
     The sample trips call this phone's person Ted, Lexi or Jules. Only the samples have a person with the id p0, so a trip the tester
     started is never touched, and neither is a name somebody changed by hand. Runs before the app opens its data. */
  function useName() {
    var who = get("who", "").slice(0, 14).trim(), raw, db, n = 0;
    if (!who) return 0;
    try { raw = localStorage.getItem("tt-test:localdb"); db = JSON.parse(raw); } catch (e) { return 0; }
    if (!db) return 0;
    Object.keys(db).forEach(function (k) {
      var m = /^trips\/([^/]+)\/people\/p0$/.exec(k);
      if (!m || m[1] === "CAMPFR" || ["Ted", "Lexi", "Jules"].indexOf(db[k].name) < 0 || db[k].name === who) return;
      var base = "trips/" + m[1] + "/people/", taken = Object.keys(db).some(function (o) { return o !== k && o.indexOf(base) === 0 && String(db[o].name).toLowerCase() === who.toLowerCase(); });
      if (!taken) { db[k].name = who; n++; }
    });
    if (n) try { localStorage.setItem("tt-test:localdb", JSON.stringify(db)); } catch (e) { return 0; }
    return n;
  }
  useName();   // also covers sample trips that arrive later with an update

  /* ---------- Spanish ----------
     The app sets the page's language; these words follow it. Answers are saved in English either way, so the tallies stay together. */
  var ES = {
    "Try it and tell us what you think": "Pruébala y dinos qué te parece",
    "This is a test copy with made-up trips. You can't break anything, and no real money is involved.": "Es una copia de prueba con viajes inventados. No puedes estropear nada y no hay dinero real.",
    "Open a trip. You are one of the people on it.": "Abre un viaje. Eres una de las personas del grupo.",
    "Tap the plus, add an expense and split it.": "Toca el signo más, agrega un gasto y divídelo.",
    "Tap Settle to see who pays whom.": "Toca Saldar para ver quién le paga a quién.",
    "Tap Spin to see who buys next. Every trip has its own game.": "Toca Girar para ver a quién le toca invitar. Cada viaje tiene su propio juego.",
    "Turn your sound on and silent mode off. Try it out loud and with headphones.": "Activa el sonido y quita el modo silencio. Pruébala con el altavoz y con audífonos.",
    "Tap <b>Comment</b> on the right edge of any screen, any time. Slide it up or down if it is in the way.": "Toca <b>Comentar</b> en el borde derecho de cualquier pantalla, cuando quieras. Deslízalo hacia arriba o abajo si estorba.",
    "Your first name": "Tu nombre",
    "Start": "Empezar",
    "Comment": "Comentar",
    "Comment on this screen": "Comentar esta pantalla",
    "Close": "Cerrar",
    "About:": "Sobre:",
    "The screen": "La pantalla",
    "The sounds": "Los sonidos",
    "Which sound?": "¿Qué sonido?",
    "Hear it again": "Escucharlo otra vez",
    "Love it": "Me encanta",
    "It's OK": "Está bien",
    "Not for me": "No es para mí",
    "Tap any that fit": "Toca las que correspondan",
    "How did you listen?": "¿Cómo lo escuchaste?",
    "Phone speaker": "Altavoz",
    "Headphones": "Audífonos",
    "Soothing": "Relajante",
    "Fun": "Divertido",
    "Too loud": "Muy fuerte",
    "Too quiet": "Muy bajo",
    "Too sharp": "Muy agudo",
    "Annoying": "Molesto",
    "Gets old fast": "Cansa rápido",
    "Doesn't fit": "No combina",
    "All of this game's sounds": "Todos los sonidos del juego",
    "While it plays": "Mientras juega",
    "The moment it picks": "Cuando elige",
    "Winner tune": "Melodía final",
    "App sounds": "Sonidos de la app",
    "Roast voice": "Voz de la burla",
    "Spoken sign": "Letrero hablado",
    "No sound at all": "No se oye nada",
    "What would you change, or what did you like?": "¿Qué cambiarías o qué te gustó?",
    "Point somewhere else": "Señalar otra parte",
    "Point at it": "Señalarlo",
    "Change screenshot": "Cambiar captura",
    "Add a screenshot": "Agregar captura",
    "Pointing at:": "Señalaste:",
    "Remove": "Quitar",
    "Send": "Enviar",
    "See my comments": "Ver mis comentarios",
    "My comments": "Mis comentarios",
    "Delete": "Borrar",
    "Sent": "Enviado",
    "Waiting to send": "Esperando para enviar",
    "Nothing yet.": "Todavía no hay nada.",
    "The comment board turned this down. Please tell whoever sent you the link.": "No se aceptó el comentario. Avísale a quien te envió el enlace.",
    "To send comments, open the full link you were texted. Until then they wait on this phone.": "Para enviar comentarios, abre el enlace completo que recibiste. Mientras tanto se guardan en este teléfono.",
    "That picture could not be opened. Try a screenshot instead.": "No se pudo abrir la imagen. Prueba con una captura de pantalla.",
    "Tap the part you mean": "Toca la parte que quieres señalar",
    "Cancel": "Cancelar",
    "Pick which sound you mean.": "Elige qué sonido es.",
    "Tell us what you think of it: tap one or write something.": "Dinos qué te parece: toca una opción o escribe algo.",
    "Pick one of the three buttons or write something first.": "Primero toca uno de los tres botones o escribe algo.",
    "Add your first name so we know who said it.": "Escribe tu nombre para saber quién lo dijo.",
    "This phone is out of space for the screenshot. Remove it and send again.": "No hay espacio para la captura en este teléfono. Quítala y vuelve a enviar.",
    "Saved. It will send when there is signal.": "Guardado. Se enviará cuando haya señal.",
    "Sent. Thank you.": "Enviado. Gracias.",
    "Could not delete it. Check your signal and try again.": "No se pudo borrar. Revisa la señal e inténtalo otra vez.",
    "Who's buying game": "Juego de quién invita",
    "All trips": "Todos los viajes",
    "Form": "Formulario",
    "Trip": "Viaje",
    "the background": "el fondo",
    "the game": "el juego",
    "the picture": "la imagen",
    "sound: ": "sonido: "
    };
  function spanish() { return document.documentElement.lang === "es"; }
  function tr(t) { return spanish() && ES[t] || t; }

  /* ---------- Which screen are they on ---------- */
  function text(el, n) { return el ? (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, n || 80) : ""; }
  function here() {
    var app = document.getElementById("app"), look = (app && app.dataset.skin) || "", trip = text(app && app.querySelector(".hero-cap h1, .bar-top b"));
    var sheets = document.querySelectorAll("#sheets .sheet"), top = sheets[sheets.length - 1], tab = text(app && app.querySelector('nav [aria-current="page"]'));
    var iv = document.getElementById("iv");   // the setup questions and Game night cover the whole screen without being a sheet
    var place = document.querySelector(".play3d") ? "Who's buying game" : document.getElementById("gm") ? "Game night" : iv && !top ? "Start, " + (text(iv.querySelector("h1"), 50) || "setup") : top ? (text(top.querySelector("h2, h1, h3")) || "Form") : look ? (tab || "Trip") : "All trips";
    return { look: look, trip: look ? trip : "", place: place };
  }
  function phone() {
    var u = navigator.userAgent, m;
    if (/iPhone/.test(u)) return "iPhone" + ((m = /OS (\d+)_(\d+)/.exec(u)) ? ", iOS " + m[1] + "." + m[2] : "");
    if (/iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return "iPad";
    if ((m = /Android ([\d.]+)(?:; ([^;)]+))?/.exec(u))) return "Android " + m[1] + (m[2] && m[2] !== "K" ? ", " + m[2] : "");
    return /Windows/.test(u) ? "Windows" : /Mac/.test(u) ? "Mac" : "Other";
  }

  /* ---------- The tab, the form and the pointer ---------- */
  var CSS = ":host{all:initial}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}" +
    ".r{font:500 16px/1.4 'Hanken Grotesk',-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#15171c}" +
    "button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation}button:focus-visible,textarea:focus-visible,input:focus-visible{outline:3px solid #2f6fed;outline-offset:2px}" +
    ".tab{position:fixed;right:0;top:46%;z-index:50;width:20px;height:84px;border-radius:8px 0 0 8px;touch-action:none;background:#15171c;color:#fff;box-shadow:0 0 0 1.5px rgba(255,255,255,.75),0 4px 14px rgba(0,0,0,.35);display:grid;place-items:center}" +
    ".tab span{writing-mode:vertical-rl;transform:rotate(180deg);font-weight:700;font-size:12px}" +
    ".scrim{position:fixed;inset:0;z-index:80;background:rgba(10,12,18,.5);display:flex;align-items:flex-end;justify-content:center}" +
    ".box{width:100%;max-width:560px;max-height:92vh;max-height:92dvh;overflow:auto;overscroll-behavior:contain;background:#fff;border-radius:26px 26px 0 0;padding:18px 18px calc(20px + env(safe-area-inset-bottom,0px))}" +
    ".top{display:flex;justify-content:space-between;align-items:center;gap:12px}h2{font-size:22px;line-height:1.2;margin:0;font-weight:700}.x{min-width:44px;min-height:44px;font-weight:600;color:#5d616a;margin-right:-6px}" +
    "p{margin:8px 0 0}.muted{color:#5d616a;font-size:14px}.kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 0}" +
    ".kinds button{min-height:48px;border-radius:14px;background:#f0f0f3;font-weight:600;font-size:15px;padding:0 4px}.kinds button[aria-pressed=true]{background:#15171c;color:#fff}" +
    ".seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:12px;background:#f0f0f3;border-radius:14px;padding:4px}.seg button{min-height:44px;border-radius:11px;font-weight:600;font-size:15px}.seg button[aria-pressed=true]{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}" +
    ".chips{display:flex;flex-wrap:wrap;gap:8px}.chips button{min-height:44px;padding:0 14px;border-radius:22px;border:1.5px solid #c9ccd3;font-weight:600;font-size:15px}.chips button[aria-pressed=true]{background:#15171c;border-color:#15171c;color:#fff}.lab{margin:14px 0 6px;font-weight:600;font-size:14px}" +
    "label{display:block;margin:14px 0 6px;font-weight:600;font-size:14px}textarea,input[type=text]{width:100%;font:inherit;font-size:16px;color:inherit;background:#fff;border:1.5px solid #8b8f99;border-radius:14px;padding:12px}textarea{min-height:96px;resize:vertical;display:block}" +
    ".two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.quiet{min-height:48px;border-radius:14px;border:1.5px solid #c9ccd3;font-weight:600;font-size:15px;padding:4px 8px}" +
    ".go{width:100%;min-height:54px;border-radius:16px;background:#15171c;color:#fff;font-weight:700;margin-top:14px}.err{color:#b3261e;font-weight:600;font-size:14px}" +
    ".pic{display:flex;gap:12px;align-items:center;margin-top:10px}.pic img{width:56px;height:80px;object-fit:cover;border-radius:8px;border:1px solid #c9ccd3}.link{min-height:44px;font-weight:600;text-decoration:underline;text-underline-offset:3px;font-size:15px}" +
    ".list{margin-top:8px;border-top:1px solid #e6e6ea}.item{border-bottom:1px solid #e6e6ea;padding:12px 0;display:flex;gap:12px;justify-content:space-between;align-items:flex-start}.item div{min-width:0;overflow-wrap:anywhere}" +
    ".aim{position:fixed;inset:0;z-index:80;cursor:crosshair;touch-action:none;box-shadow:inset 0 0 0 4px #2f6fed}.hint{position:absolute;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));background:#15171c;color:#fff;border-radius:16px;padding:10px 8px 10px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-weight:600}.hint button{min-height:44px;padding:0 12px;text-decoration:underline}" +
    ".dot{position:fixed;z-index:81;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%;border:4px solid #2f6fed;background:rgba(255,255,255,.5);pointer-events:none}" +
    ".say{position:fixed;z-index:90;left:16px;right:16px;bottom:calc(96px + env(safe-area-inset-bottom,0px));margin:0 auto;max-width:420px;background:#15171c;color:#fff;border-radius:18px;padding:12px 16px;text-align:center;font-weight:600;box-shadow:0 0 0 1.5px rgba(255,255,255,.6)}" +
    "ol{margin:10px 0 0;padding-left:22px}li{margin:6px 0}[hidden]{display:none!important}";
  var host, root, wrap, draft = null, view = "", inHist = false, swallow = false;
  function $(q) { return wrap.querySelector(q); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function where(c) { return [c.trip, tr(c.place), c.sound && tr("sound: ") + tr(c.sound)].filter(Boolean).join(", "); }

  // The phone's Back button closes this form first, and the app underneath never notices
  addEventListener("popstate", function (e) {
    if (swallow) { swallow = false; e.stopImmediatePropagation(); return; }
    if (inHist) { inHist = false; e.stopImmediatePropagation(); keepText(); view = ""; paint(); }
  }, true);
  function open(v) { view = v; if (!inHist) { history.pushState({ ttfb: 1 }, ""); inHist = true; } paint(); }
  function close() { view = ""; paint(); if (inHist) { inHist = false; swallow = true; history.back(); } }
  function say(t) { var d = document.createElement("div"); d.className = "say"; d.setAttribute("role", "status"); d.textContent = tr(t); wrap.append(d); setTimeout(function () { d.remove(); }, 3200); }
  function keepText() { if (draft && $("#t")) draft.text = $("#t").value; var n = wrap && $("#n"); if (n && n.value.trim()) set("who", n.value.trim().slice(0, 40)); }

  function paint() {
    if (!root) return;
    if (view === "" || view === "aim") { var old = $(".scrim"); if (old) old.remove(); }
    $(".tab").hidden = view !== "";
    if (view === "hello") sheet("<div class='top'><h2>" + tr("Try it and tell us what you think") + "</h2></div><p>" + tr("This is a test copy with made-up trips. You can't break anything, and no real money is involved.") + "</p>" +
      "<ol>" + ["Open a trip. You are one of the people on it.", "Tap the plus, add an expense and split it.", "Tap Settle to see who pays whom.", "Tap Spin to see who buys next. Every trip has its own game.", "Turn your sound on and silent mode off. Try it out loud and with headphones."].map(function (t) { return "<li>" + tr(t) + "</li>"; }).join("") + "</ol>" +
      "<p>" + tr("Tap <b>Comment</b> on the right edge of any screen, any time. Slide it up or down if it is in the way.") + "</p><label for='n'>" + tr("Your first name") + "</label><input id='n' type='text' maxlength='40' autocomplete='given-name' value='" + esc(get("who", "")) + "'>" + noKey() + "<button class='go' data-f='start'>" + tr("Start") + "</button>");
    if (view === "form") {
      var snd = draft.topic === "Sound", again = heard.filter(function (h) { return h.play && h.name === draft.sound; })[0];
      sheet("<div class='top'><h2>" + tr("Comment") + "</h2><button class='x' data-f='close'>" + tr("Close") + "</button></div><p class='muted'>" + tr("About:") + " " + esc([draft.trip, tr(draft.place)].filter(Boolean).join(", ")) + "</p>" +
        "<div class='seg' role='group' aria-label='What is this about'><button data-topic='Screen' aria-pressed='" + !snd + "'>" + tr("The screen") + "</button><button data-topic='Sound' aria-pressed='" + snd + "'>" + tr("The sounds") + "</button></div>" +
        (snd ? "<p class='lab'>" + tr("Which sound?") + "</p>" + chips("sound", choices(draft.place, draft.look), [draft.sound]) + (again ? "<button class='link' data-f='again'>" + tr("Hear it again") + "</button>" : "") : "") +
        "<div class='kinds' role='group' aria-label='How do you feel about it'>" + ["Love it", "It's OK", "Not for me"].map(function (k) { return "<button data-k=\"" + k + "\" aria-pressed='" + (draft.kind === k) + "'>" + tr(k) + "</button>"; }).join("") + "</div>" +
        (snd ? "<p class='lab'>" + tr("Tap any that fit") + "</p>" + chips("tag", TAGS, draft.tags) + "<p class='lab'>" + tr("How did you listen?") + "</p>" + chips("heard", ["Phone speaker", "Headphones"], [draft.heard]) : "") +
        "<label for='t'>" + tr("What would you change, or what did you like?") + "</label><textarea id='t' maxlength='900'>" + esc(draft.text) + "</textarea>" +
        (get("who", "") ? "" : "<label for='n'>" + tr("Your first name") + "</label><input id='n' type='text' maxlength='40'>") +
        (snd ? "" : "<div class='two'><button class='quiet' data-f='aim'>" + tr(draft.point ? "Point somewhere else" : "Point at it") + "</button><button class='quiet' data-f='pic'>" + tr(draft.pic ? "Change screenshot" : "Add a screenshot") + "</button></div><input id='file' type='file' accept='image/*' hidden>") +
        (!snd && draft.point ? "<p class='muted'>" + tr("Pointing at:") + " " + esc(tr(draft.point)) + "</p>" : "") +
        (!snd && draft.pic ? "<div class='pic'><img alt='Your screenshot' src='" + draft.pic + "'><button class='link' data-f='nopic'>" + tr("Remove") + "</button></div>" : "") +
        "<p class='err' role='alert' hidden></p>" + noKey() + "<button class='go' data-f='send'>" + tr("Send") + "</button>" + (get("mine", []).length ? "<button class='link' data-f='mine' style='margin-top:8px'>" + tr("See my comments") + " (" + get("mine", []).length + ")</button>" : ""));
    }
    if (view === "mine") sheet("<div class='top'><h2>" + tr("My comments") + "</h2><button class='x' data-f='close'>" + tr("Close") + "</button></div>" + noKey() + (state === "refused" ? "<p class='err'>" + tr("The comment board turned this down. Please tell whoever sent you the link.") + "</p>" : "") + "<div class='list'>" +
      (get("mine", []).slice().reverse().map(function (m) { return "<div class='item'><div><b>" + esc(tr(m.kind || "Comment")) + "</b>" + (m.tags && m.tags.length ? "<br>" + esc(m.tags.split(", ").map(tr).join(", ")) : "") + (m.text ? "<br>" + esc(m.text) : "") + "<br><span class='muted'>" + esc(where(m)) + ". " + tr(m.sent ? "Sent" : "Waiting to send") + "</span></div><button class='link' data-del='" + m.id + "'>" + tr("Delete") + "</button></div>"; }).join("") || "<p class='muted'>" + tr("Nothing yet.") + "</p>") + "</div>");
  }
  function chips(kind, list, on) { return "<div class='chips' role='group'>" + list.map(function (t) { return "<button data-" + kind + "=\"" + esc(t) + "\" aria-pressed='" + (on.indexOf(t) >= 0) + "'>" + esc(tr(t)) + "</button>"; }).join("") + "</div>"; }
  function noKey() { return KEY ? "" : "<p class='err'>" + tr("To send comments, open the full link you were texted. Until then they wait on this phone.") + "</p>"; }
  function sheet(html) {
    var s = $(".scrim"), y = s ? s.firstChild.scrollTop : 0;
    if (!s) { s = document.createElement("div"); s.className = "scrim"; s.innerHTML = "<div class='box' role='dialog' aria-modal='true' aria-label='Comment'></div>"; wrap.append(s); }
    s.firstChild.innerHTML = html; s.firstChild.scrollTop = y;
    var f = $("#file"); if (f) f.onchange = function () { if (f.files[0]) shrink(f.files[0]); };
  }
  function err(t) { var e = $(".err[role=alert]"); if (e) { e.textContent = tr(t); e.hidden = false; } }

  function shrink(file) {
    keepText();
    var img = new Image(), u = URL.createObjectURL(file), d = draft;
    img.onload = function () {
      var side = 1400, q = .8, out = "";
      for (var i = 0; i < 6; i++) {
        var k = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
        var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        out = c.toDataURL("image/jpeg", q); if (out.length < 700000) break; side *= .8; q -= .06;
      }
      URL.revokeObjectURL(u); d.pic = out; paint();
    };
    img.onerror = function () { URL.revokeObjectURL(u); err("That picture could not be opened. Try a screenshot instead."); };
    img.src = u;
  }

  function aim() {
    keepText(); view = "aim"; paint();
    var a = document.createElement("div"); a.className = "aim"; a.innerHTML = "<div class='hint'><span>" + tr("Tap the part you mean") + "</span><button>" + tr("Cancel") + "</button></div>"; wrap.append(a);
    a.onclick = function (e) {
      var cancel = e.target.closest("button"); a.remove();
      if (!cancel) {
        host.style.pointerEvents = "none"; var el = document.elementFromPoint(e.clientX, e.clientY); host.style.pointerEvents = "";
        var n = el, t = "";
        while (n && n !== document.body && !t) { t = (n.getAttribute("aria-label") || text(n, 60) || (n.tagName === "CANVAS" ? "the game" : n.tagName === "IMG" ? (n.alt || "the picture") : "")); if (t.length > 58) t = t.slice(0, 57) + "..."; n = n.parentElement; }
        draft.point = t || "the background"; draft.x = Math.round(e.clientX / innerWidth * 100); draft.y = Math.round(e.clientY / innerHeight * 100);
        var dot = document.createElement("div"); dot.className = "dot"; dot.style.left = e.clientX + "px"; dot.style.top = e.clientY + "px"; wrap.append(dot);
        setTimeout(function () { dot.remove(); if (view === "aim") { view = "form"; paint(); } }, 450);
      } else { view = "form"; paint(); }
    };
  }

  function send() {
    keepText();
    var t = draft.text.trim();
    var snd = draft.topic === "Sound";
    if (snd && !draft.sound) return err("Pick which sound you mean.");
    if (snd && !t && !draft.kind && !draft.tags.length && draft.sound !== "No sound at all") return err("Tell us what you think of it: tap one or write something.");
    if (!snd && !t && !draft.kind && !draft.pic) return err("Pick one of the three buttons or write something first.");
    if (!get("who", "")) return err("Add your first name so we know who said it.");
    var c = Object.assign({}, draft, { id: newId(), text: t, who: get("who", ""), at: Date.now(), lang: spanish() ? "es" : "en", w: innerWidth, h: innerHeight, phone: phone(), version: window.TT_TEST_BUILD || "", tags: snd ? draft.tags.join(", ") : "", sound: snd ? draft.sound : "", heard: snd ? draft.heard : "", set: snd ? draft.set || "" : "" }, snd ? { pic: "", point: "", x: -1, y: -1 } : {});
    if (!set("out", get("out", []).concat([c]))) return err("This phone is out of space for the screenshot. Remove it and send again.");
    var m = Object.assign({}, c, { pic: !!c.pic, sent: false }); set("mine", get("mine", []).concat([m]));
    draft = null; close(); 
    flush().then(function () { var w = get("out", []).some(function (o) { return o.id === c.id; }); say(w ? "Saved. It will send when there is signal." : "Sent. Thank you."); });
  }

  function start() {
    host = document.createElement("div"); host.id = "tt-feedback"; root = host.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + CSS + "</style><div class='r'><button class='tab' aria-label='" + tr("Comment on this screen") + "'><span>" + tr("Comment") + "</span></button></div>"; wrap = root.querySelector(".r");
    document.documentElement.append(host);   // outside body, so the app never redraws over it
    // Slide the tab up or down when it covers something
    var tab = $(".tab"), from = null, slid = false, put = function (y) { tab.style.top = Math.max(60, Math.min(innerHeight - 170, y)) + "px"; };
    if (get("tabY", 0)) put(get("tabY", 0) * innerHeight);
    tab.addEventListener("pointerdown", function (e) { from = { y: e.clientY, top: tab.getBoundingClientRect().top }; slid = false; tab.setPointerCapture(e.pointerId); });
    tab.addEventListener("pointermove", function (e) { if (from && (slid || Math.abs(e.clientY - from.y) > 8)) { slid = true; put(from.top + e.clientY - from.y); } });
    tab.addEventListener("pointerup", function () { if (slid) set("tabY", tab.getBoundingClientRect().top / innerHeight); from = null; });
    tab.addEventListener("pointercancel", function () { from = null; });
    wrap.addEventListener("click", function (e) {
      if (slid) { slid = false; if (e.target.closest(".tab")) return; }
      var b = e.target.closest("button"), f = b && b.dataset.f;
      if (!b) { if (e.target.className === "scrim" && view !== "hello") { keepText(); close(); } return; }
      if (b.className === "tab") { var h = here(); if (!draft || draft.place !== h.place || draft.trip !== h.trip) draft = Object.assign({ topic: "Screen", sound: "", tags: [], heard: get("heard", ""), kind: "", text: draft ? draft.text : "", point: "", x: -1, y: -1, pic: "" }, h); return open("form"); }
      if (b.dataset.k) { keepText(); draft.kind = draft.kind === b.dataset.k ? "" : b.dataset.k; return paint(); }
      if (b.dataset.topic) { keepText(); draft.topic = b.dataset.topic; return paint(); }
      if (b.dataset.sound) { keepText(); draft.sound = draft.sound === b.dataset.sound ? "" : b.dataset.sound; var hs = heard.filter(function (h) { return h.name === draft.sound; })[0]; draft.set = hs ? hs.set : ""; return paint(); }
      if (b.dataset.tag) { keepText(); var i = draft.tags.indexOf(b.dataset.tag); if (i < 0) draft.tags.push(b.dataset.tag); else draft.tags.splice(i, 1); return paint(); }
      if (b.dataset.heard) { keepText(); draft.heard = b.dataset.heard; set("heard", draft.heard); return paint(); }
      if (f === "again") { heard.forEach(function (h) { if (h.play && h.name === draft.sound) try { h.play(); } catch (x) {} }); return; }
      if (b.dataset.del) { b.disabled = true; var m = get("mine", []).find(function (x) { return x.id === b.dataset.del; }); return m && remove(m).catch(function () { b.disabled = false; say("Could not delete it. Check your signal and try again."); }); }
      if (f === "close") { keepText(); close(); }
      if (f === "start") { keepText(); if (!get("who", "")) return $("#n").focus(); set("hello", 1); close(); if (useName()) setTimeout(function () { location.reload(); }, 150); }
      if (f === "aim") aim();
      if (f === "pic") $("#file").click();
      if (f === "nopic") { keepText(); draft.pic = ""; paint(); }
      if (f === "mine") { keepText(); view = "mine"; paint(); }
      if (f === "send") send();
    });
    // Typing here must not reach the app's own keyboard shortcuts
    ["keydown", "keyup", "keypress", "input", "change"].forEach(function (n) { host.addEventListener(n, function (e) { e.stopPropagation(); }); });
    if (!get("hello", 0)) open("hello"); else paint();
    flush();
  }
  // On an iPhone, "Add to Home Screen" starts with empty storage. Without the manifest it keeps the full link, so comments still work.
  if (/iPhone|iPad|Macintosh/.test(navigator.userAgent) && KEY) { var ml = document.querySelector('link[rel="manifest"]'); if (ml) ml.remove(); }
  // The app tidies the address when it opens, so put the key back: saving to the Home Screen or sharing the page then keeps it
  var tries = 0, back = setInterval(function () { if (KEY && location.hash !== "#c=" + KEY) history.replaceState(history.state, "", location.pathname + location.search + "#c=" + KEY); if (++tries > 20) clearInterval(back); }, 500);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

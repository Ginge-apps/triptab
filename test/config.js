// Skins test copy. No keys and no sync: everything stays on this phone, apart from the live app and its trips.
// The same index.html as the live app reads this file, so what works here works there.
window.TRIPTAB_CONFIG = { appName: "Ted's Tab Test", space: "test", simple: true, games: "../games/", firebase: {}, claudeProxy: "", appKey: "" };
// The name an iPhone offers under the icon, so the test copy is never mistaken for the live app.
(function () { var m = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if (m) m.content = "Ted's Tab Test"; document.title = "Ted's Tab Test"; })();

// Sample trips, one per look, written once. The crew are made up. A newer copy adds its new trips and leaves the ones on the phone alone.
(function () {
  var SEED = "5", P = "tt-test:";
  try { if (localStorage.getItem(P + "seed") === SEED) return; } catch (e) { return; }
  var CREW = ["Ted", "Mack", "Rory", "Duke", "Sal", "Hank", "Gus", "Nate", "Vince", "Walt", "Cal", "Ozzy"];
  var GIRLS = ["Lexi", "Dana", "Mo", "Bea", "Tess", "Kim", "Josie", "Carmen", "Pam", "Ruth", "Nell", "Viv"];
  var FAMILIES = ["The Bakers", "The Garcias", "The Larsens", "The Murphys", "The Patels", "The Kims", "The Webers", "The Rossis", "The Novaks", "The Carters", "The Dunns", "The Reeds"];
  var SINGLES = ["Jules", "Nico", "Tasha", "Andre", "Priya", "Luca", "Simone", "Kai", "Zoe", "Marco", "Ines", "Remy"];
  var CREWS = { girls: GIRLS, camping: FAMILIES, singles: SINGLES };
  var COLORS = ["#e4572e", "#2e86ab", "#7a9e2b", "#8e44ad", "#d35f8d", "#c08a1e", "#16a085", "#5d6d7e", "#c0392b", "#2c7be5", "#9b6a3c", "#0f8b8d"];
  // code, look, name, from, to, first day, last day, currency, crew size, bills: [day, category, what, amount, who paid]
  var T = [
    ["ABACUS", "abacus", "Slow Weekend", "", "", "2026-11-06", "2026-11-08", "USD", 7, [[0, "Lodging", "Cottage, two nights", 392, 0], [0, "Groceries", "Soup, bread, firewood", 94, 2], [1, "Drinks", "One bottle, very good", 48, 4], [1, "Food", "Pie, the whole pie", 36, 1], [2, "Drinks", "Coffee to go", 27.5, 5]]],
    ["PLAINS", "plain", "Just a Trip", "DTW", "BNA", "2026-08-13", "2026-08-16", "USD", 7, [[0, "Lodging", "House, three nights", 1260, 1], [0, "Groceries", "Breakfast things", 118.4, 2], [1, "Food", "Barbecue for everybody", 236, 0], [1, "Drinks", "Two rounds", 142, 4], [2, "Activities", "Show tickets", 455, 3]]],
    ["SANDYS", "sand", "Nothing Planned", "", "", "2026-09-18", "2026-09-22", "USD", 7, [[0, "Lodging", "The house by the dunes", 840, 3], [1, "Food", "Breakfast until noon", 148, 0], [1, "Drinks", "Iced tea on the porch", 31.5, 6], [2, "Activities", "Two kayaks, one hour", 70, 4], [3, "Drinks", "Sunset, second glass", 64, 1]]],
    ["CAMPFR", "camping", "Teton Weekend", "", "", "2026-09-04", "2026-09-07", "USD", 7, [[0, "Lodging", "Two lakeside sites, three nights", 432, 0], [0, "Groceries", "Pancakes, bacon, camp coffee", 252, 1], [1, "Food", "Camp breakfast", 41.5, 3], [1, "Activities", "Canoes, two hours", 168, 2], [2, "Food", "Camp breakfast", 38, 5]]],
    ["SINGLE", "singles", "Plus None", "DTW", "AUS", "2026-02-12", "2026-02-15", "USD", 7, [[0, "Transport", "Cabs from the airport", 88, 3], [1, "Drinks", "Rooftop bar, all of it", 742, 0], [1, "Food", "Tacos at two in the morning", 294, 4], [2, "Activities", "Dance class, two left feet", 210, 1], [2, "Drinks", "One more place", 96, 2]]],
    ["TROPIC", "tropical", "Shore Thing", "DTW", "SJU", "2026-01-15", "2026-01-20", "USD", 7, [[0, "Transport", "Van to the beach", 120, 1], [1, "Activities", "Boat to the reef, masks and all", 595, 0], [1, "Drinks", "Coconuts, round three", 189, 4], [2, "Food", "Fish on the sand", 312, 2], [3, "Drinks", "The last night", 148, 5]]],
    ["MCARLO", "montecarlo", "Monte Carlo Weekend", "DTW", "NCE", "2026-05-21", "2026-05-24", "EUR", 7, [[0, "Transport", "Water taxi", 210, 2], [0, "Drinks", "Welcome round", 126, 1], [1, "Lodging", "Two suites", 2940, 3], [2, "Food", "Dinner on the port", 986, 0], [2, "Drinks", "Casino terrace", 214, 5]]],
    ["VEGASB", "vegas", "Vegas, Baby", "DTW", "LAS", "2025-06-04", "2025-06-07", "USD", 8, [[0, "Transport", "Cabs from the airport", 94.5, 4], [0, "Drinks", "Lobby bar", 188, 2], [1, "Food", "Steakhouse dinner", 1212.4, 0], [1, "Activities", "Pool cabana", 692, 1], [2, "Drinks", "Bottle service", 860, 6]]],
    ["LONDON", "london", "London Calling", "DTW", "LHR", "2024-09-10", "2024-09-14", "GBP", 6, [[0, "Transport", "Train into town", 150, 1], [1, "Drinks", "Pub, first round", 48.6, 3], [2, "Food", "Sunday roast, early", 318.6, 0], [2, "Activities", "Theatre tickets", 424, 5], [3, "Drinks", "Pub, last round", 61.2, 2]]],
    ["POOLUP", "girls", "Pool Club", "ORD", "PSP", "2024-04-09", "2024-04-12", "USD", 7, [[0, "Lodging", "The pink house", 1960, 2], [1, "Drinks", "Pool bar", 408, 4], [2, "Activities", "Boat for the day", 980, 0], [2, "Food", "Tacos for everybody", 187.5, 1], [2, "Drinks", "Champagne, obviously", 264, 5]]],
    ["CABINS", "guys", "Cabin Weekend", "DTW", "TVC", "2023-10-16", "2023-10-18", "USD", 7, [[0, "Lodging", "Cabin, two nights", 750, 6], [0, "Groceries", "Steaks and ice", 346.35, 0], [0, "Drinks", "Beer run", 118.2, 3], [1, "Drinks", "Second beer run", 96.4, 1], [1, "Activities", "Pontoon", 280, 4]]],
    ["GOLFIN", "golf", "The Buddies Cup", "DTW", "MYR", "2023-03-12", "2023-03-15", "USD", 8, [[0, "Lodging", "Villa on the 18th", 2240, 1], [1, "Activities", "Greens fees", 1995, 0], [1, "Food", "Turn dogs and beers", 315, 4], [1, "Drinks", "The 19th hole", 176, 2], [2, "Drinks", "Closest to the pin", 142, 7]]],
    ["MOTORS", "detroit", "Detroit Muscle", "", "DTW", "2022-08-14", "2022-08-16", "USD", 5, [[0, "Food", "Coney dogs, late", 163.8, 0], [0, "Drinks", "Dive bar", 88, 2], [1, "Activities", "Riverfront seats", 1000, 4], [1, "Transport", "Parking, twice", 60, 1], [2, "Drinks", "One for the road", 74, 3]]],
    ["TOKYOS", "tokyo", "Tokyo After Dark", "DTW", "HND", "2022-04-02", "2022-04-09", "JPY", 7, [[0, "Transport", "Train passes", 98000, 3], [1, "Drinks", "Highballs", 14700, 2], [2, "Food", "Yakitori counter", 61600, 0], [2, "Activities", "Karaoke box", 33000, 1], [3, "Drinks", "One more place", 21000, 5]]],
    ["ROADIE", "roadtrip", "Route to Nowhere", "ORD", "LAX", "2021-07-10", "2021-07-18", "USD", 4, [[0, "Transport", "Gas and jerky", 142.18, 0], [1, "Lodging", "Motel, two rooms", 260, 2], [2, "Food", "Diner breakfast", 58.4, 1], [2, "Drinks", "Roadhouse", 72, 3], [3, "Transport", "Gas again", 88.7, 1]]],
    ["POWDER", "alpine", "Powder Week", "DTW", "GVA", "2021-01-23", "2021-01-30", "CHF", 9, [[0, "Lodging", "Chalet", 5400, 3], [1, "Drinks", "Apres, day one", 162, 6], [2, "Activities", "Lift passes", 1620, 0], [2, "Food", "Fondue, too much", 580, 4], [3, "Drinks", "Apres, day three", 198, 1]]],
    ["WHEELS", "passport", "Wheels Up", "DTW", "CDG", "2020-10-03", "2020-10-17", "USD", 6, [[0, "Transport", "Six seats, one stop", 2700, 0], [0, "Food", "Lounge, three hours", 330, 5], [1, "Lodging", "First two nights", 1480, 2], [1, "Drinks", "Wine by the river", 96, 1], [2, "Drinks", "Wine, again", 112, 4]]],
    ["DOLCEV", "riviera", "La Dolce Vita", "JFK", "NAP", "2020-06-18", "2020-06-25", "EUR", 6, [[0, "Lodging", "Villa with the view", 3300, 1], [1, "Drinks", "Aperitivo", 84, 2], [2, "Activities", "Boat to the grotto", 980, 0], [2, "Food", "Lunch into dinner", 552, 5], [3, "Drinks", "Last limoncello", 66, 3]]],
    ["FISHIN", "fishing", "Gone Fishin'", "DTW", "MQT", "2020-05-14", "2020-05-17", "USD", 5, [[0, "Lodging", "Lake cabin", 700, 3], [1, "Groceries", "Bait, ice and beer", 184.2, 0], [1, "Drinks", "Dockside", 64, 1], [2, "Transport", "Boat gas", 92, 4], [2, "Drinks", "The one that got away", 71.5, 2]]],
    ["DEERCP", "hunting", "Deer Camp", "", "", "2019-11-13", "2019-11-16", "USD", 7, [[0, "Lodging", "Cabin, three nights", 720, 0], [0, "Groceries", "Chili and beer", 164.5, 5], [1, "Food", "Diner at 4 a.m.", 98.6, 2], [2, "Drinks", "The local tavern", 134, 1], [2, "Drinks", "The local tavern, again", 88, 6]]],
    ["SAFARI", "safari", "Out of Office", "DTW", "JRO", "2019-08-08", "2019-08-17", "USD", 6, [[0, "Lodging", "Camp, three nights", 3960, 1], [1, "Drinks", "Sundowners", 438, 4], [3, "Activities", "Dawn game drive", 1440, 0], [3, "Tips", "Guides", 240, 2], [3, "Drinks", "Campfire", 96, 3]]],
    ["ARCADE", "arcade", "Insert Coin", "DTW", "ORD", "2019-02-19", "2019-02-21", "USD", 7, [[0, "Lodging", "Hotel by the arcade", 780, 2], [1, "Activities", "All-night passes", 420, 0], [1, "Food", "Pizza at 1 a.m.", 311.4, 4], [1, "Drinks", "Round one", 98, 3], [1, "Drinks", "Bonus round", 112, 1]]],
    ["GAMEDY", "gameday", "The Away Game", "DTW", "CHI", "2018-04-09", "2018-04-11", "USD", 7, [[0, "Transport", "Van and a driver", 480, 5], [1, "Activities", "Dugout seats", 735, 0], [1, "Food", "Hot dogs and nachos", 311, 6], [1, "Drinks", "First inning", 91, 2], [1, "Drinks", "Extra innings", 119, 1]]],
    ["CRUISE", "cruise", "Seas the Day", "DTW", "MIA", "2018-03-06", "2018-03-13", "USD", 12, [[0, "Transport", "Cabs to the port", 132, 7], [2, "Activities", "Catamaran day", 1560, 0], [2, "Drinks", "Swim-up bar", 256, 6], [3, "Food", "Dinner in port", 742, 3], [3, "Drinks", "Midnight deck", 188, 9]]]
  ];
  var db = {}, ids = [], have = function (k) { try { return JSON.parse(localStorage.getItem(P + k)); } catch (e) { return null; } }, old = have("localdb"), mine = have("trips"), uid = have("localuid") || "local-tester", put = function (k, v) { localStorage.setItem(P + k, JSON.stringify(v)); };
  if (old && mine) { db = old; ids = mine; }
  // The camping look was redone in December: a phone that has the old sample camp gets the new names on it, and keeps whatever a tester added there.
  if (db["trips/CAMPFR"] && db["trips/CAMPFR"].name === "Camp Wanna-Buy") T.forEach(function (t) {
    if (t[0] !== "CAMPFR") return; var c = db["trips/CAMPFR"], was = ["Two lake sites, three nights", "S'mores, hot dogs, ice", "Ice cream", "Canoes, two hours", "Ice cream"], at = new Date(t[5] + "T12:00:00Z").getTime(); c.name = t[2]; c.start = t[5]; c.end = t[6]; c.createdAt = at;
    t[9].forEach(function (b, j) { var e = db["trips/CAMPFR/expenses/e" + j]; if (e && e.description === was[j]) { e.description = b[2]; e.date = new Date(at + b[0] * 864e5).toISOString().slice(0, 10); e.createdAt = at + b[0] * 864e5 + j * 6e4; } });
  });
  T.forEach(function (t) {
    if (db["trips/" + t[0]]) return;
    var id = t[0], base = "trips/" + id, names = CREWS[t[1]] || CREW, n = t[8], split = {}, at = new Date(t[5] + "T12:00:00Z").getTime();
    ids.push(id); put("me:" + id, "p0");
    db[base] = { name: t[2], from: t[3], to: t[4], start: t[5], end: t[6], currency: t[7], skin: t[1], createdBy: uid, createdAt: at, settleMode: "fewest", hub: null, rates: {}, rateMode: "daily", multiCurrency: false, picker: "wheel", roast: { heat: 0, pack: "A" } };
    for (var i = 0; i < n; i++) { split["p" + i] = 1; db[base + "/people/p" + i] = { name: names[i], nickname: /^The /.test(names[i]) ? names[i] : "", household: "", order: i, color: COLORS[i], venmo: "", revolut: "", zelle: "", paypal: "", other: "", cards: "", uid: i ? null : uid, away: [], weight: 1 }; }
    t[9].forEach(function (b, j) {
      var day = new Date(at + b[0] * 864e5).toISOString().slice(0, 10);
      db[base + "/expenses/e" + j] = { description: b[2], amount: b[3], currency: t[7], rate: null, date: day, category: b[1], paidBy: "p" + b[4], payers: null, split: split, mode: "even", items: null, refund: false, note: "", source: "manual", hasReceipt: false, createdAt: at + b[0] * 864e5 + j * 6e4, createdBy: uid };
    });
  });
  try { put("localuid", uid); put("localdb", db); put("trips", ids); if (!old) put("lastTrip", null); localStorage.setItem(P + "seed", SEED); } catch (e) {}
})();


// COMMENT TOOL (carry this block over when config.js is rebuilt). The Comment tab on the right edge, for testers.
// A separate file, so index.html stays exactly the release build. Written in place so it is ready before the app starts.
document.write('<script src="feedback.js"><\/script>');

// Three more sample trips, for Square Before You Leave (First Chair), The Buck and The Daily Tab (Still Driving) and Found Money (Back from Vegas).
// Their dates move along by themselves: First Chair always leaves in 12 days, and Still Driving always had a good night last night.
// Only these three trips are touched. The other sample trips, and anything a tester added there, stay as they are.
(function () {
  var P = "tt-test:", SEED = "1", MINE = ["CHAIRS", "DRIVIN", "VEGASX"], DAY = 864e5;
  function iso(d) { return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }
  function plus(day, n) { var d = new Date(day + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); }
  function get(k) { try { return JSON.parse(localStorage.getItem(P + k)); } catch (e) { return null; } }
  function put(k, v) { localStorage.setItem(P + k, JSON.stringify(v)); }
  function mine(k) { return MINE.some(function (id) { return k === "trips/" + id || k.indexOf("trips/" + id + "/") === 0; }); }
  function move(v, n) {
    if (typeof v === "string") return /^\d{4}-\d\d-\d\d$/.test(v) ? plus(v, n) : v;
    if (typeof v === "number") return v > 1.6e12 && v < 2.6e12 ? v + n * DAY : v;
    if (!v || typeof v !== "object") return v; if (Array.isArray(v)) return v.map(function (x) { return move(x, n); });
    var o = {}; Object.keys(v).forEach(function (k) { var m = /^([dc])(\d{4})(\d\d)(\d\d)$/.exec(k); o[m ? m[1] + plus(m[2] + "-" + m[3] + "-" + m[4], n).replace(/-/g, "") : k] = move(v[k], n); }); return o;
  }
  var today = iso(new Date(Date.now() - 5 * 36e5)), was = get("fourDay"), db = get("localdb"), ids = get("trips"), uid = get("localuid") || "local-tester";  // until 5 AM it is still last night, as in the app
  if (!db || !Array.isArray(ids)) return;
  try {
    if (get("four") === SEED && was) {
      var n = Math.round((new Date(today + "T12:00:00") - new Date(was + "T12:00:00")) / DAY); if (!n) return;
      Object.keys(db).filter(mine).forEach(function (k) { db[k] = move(db[k], n); });
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf(P) || !MINE.some(function (id) { return k.slice(-7) === ":" + id; })) return; var v = get(k.slice(P.length)); if (v !== null) put(k.slice(P.length), move(v, n)); });
      put("localdb", db); return put("fourDay", today);
    }
  } catch (e) { return; }

  var GIRLS = ["Lexi", "Dana", "Mo", "Bea", "Tess", "Kim"], MIXED = ["Jules", "Nico", "Tasha", "Andre", "Priya", "Luca"], CREW = ["Ted", "Mack", "Rory", "Duke", "Sal", "Hank", "Gus", "Nate"];
  var COLORS = ["#e4572e", "#2e86ab", "#7a9e2b", "#8e44ad", "#d35f8d", "#c08a1e", "#16a085", "#5d6d7e"];
  function d(n) { return plus(today, n); }
  function at(n, h) { return new Date(d(n) + "T" + (h || "12:00") + ":00").getTime(); }
  // bills: [day, category, what, amount, who paid, who shares it if not everyone]
  function trip(id, look, name, from, to, first, last, crew, bills, more) {
    var base = "trips/" + id, all = []; if (ids.indexOf(id) < 0) ids.push(id); put("me:" + id, "p0");
    db[base] = Object.assign({ name: name, from: from, to: to, start: d(first), end: d(last), currency: "USD", skin: look, createdBy: uid, createdAt: at(Math.min(first, 0) - 21), settleMode: "fewest", hub: null, rates: {}, rateMode: "daily", multiCurrency: false, picker: "wheel", roast: { heat: 0, pack: "A" } }, more);
    crew.forEach(function (who, i) { all.push(i); db[base + "/people/p" + i] = { name: who, nickname: "", household: "", order: i, color: COLORS[i], venmo: "", revolut: "", zelle: "", paypal: "", other: "", cards: "", uid: i ? null : uid, away: [], weight: 1 }; });
    bills.forEach(function (b, j) {
      var split = {}; (b[5] || all).forEach(function (i) { split["p" + i] = 1; });
      db[base + "/expenses/e" + j] = { description: b[2], amount: b[3], currency: "USD", rate: null, date: d(b[0]), category: b[1], paidBy: "p" + b[4], payers: null, split: split, mode: "even", items: null, refund: false, note: "", source: "manual", hasReceipt: false, createdAt: at(b[0]) + j * 6e4, createdBy: uid };
    });
  }

  trip("DRIVIN", "roadtrip", "Still Driving", "ORD", "LAX", -3, 4, MIXED, [
    [-3, "Lodging", "Motel, three rooms", 540, 1], [-3, "Transport", "Gas and jerky", 142.18, 2], [-3, "Food", "Tacos by the highway", 88, 3],
    [-2, "Food", "Diner breakfast", 96.4, 4], [-2, "Transport", "Gas again", 58.1, 1], [-2, "Food", "Steakhouse", 318, 1],
    [-1, "Food", "Pancake house", 74.5, 5], [-1, "Activities", "Bowling", 132, 1], [-1, "Drinks", "Rooftop bar", 310, 4], [-1, "Drinks", "The Broken Taillight", 48, 4, [0, 4, 5]]]);
  trip("CHAIRS", "alpine", "First Chair", "DTW", "SLC", 12, 17, GIRLS, [
    [-20, "Lodging", "Chalet, five nights", 2640, 1], [-14, "Transport", "Van and chains", 320, 1], [-9, "Activities", "Lift passes", 1480, 2]],
    { settle: { status: "adding", at: at(-8) }, before: { ids: ["e0", "e1", "e2"], by: d(9), at: at(-8), skip: [] } });
  db["trips/CHAIRS/payments/k0"] = { from: "p4", to: "p1", amount: 740, date: d(-4), createdAt: at(-4), createdBy: "local-tess", via: "fewest" };
  db["trips/CHAIRS/payments/k1"] = { from: "p5", to: "p2", amount: 0, claimed: 740, due: 740, kind: "claim", date: d(-1), createdAt: at(-1), createdBy: "local-kim", via: "fewest" };
  trip("VEGASX", "vegas", "Back from Vegas", "DTW", "LAS", -8, -5, CREW, [
    [-8, "Transport", "Cabs from the airport", 94.5, 4], [-8, "Lodging", "Two suites, three nights", 2880, 3], [-8, "Drinks", "Lobby bar", 188, 2],
    [-7, "Activities", "Pool cabana", 692, 1], [-7, "Food", "Steakhouse dinner", 1212.4, 0], [-6, "Food", "Breakfast buffet", 236, 0], [-6, "Drinks", "Bottle service", 860, 6]],
    { settle: { status: "checking", at: at(-4) } });

  // The front page of the day before, as Nico printed it, with its case already closed by Luca. It never names the tester's own person, whose name changes.
  var key = d(-2).replace(/-/g, "");
  db["trips/DRIVIN/people/p1"].daily = {}; db["trips/DRIVIN/people/p1"].daily["d" + key] = { at: at(-1, "08:12"), k: "record", src: "claude",
    head: "One steakhouse, most of the money", sub: "The old record of {m6} is gone. Nobody has come forward to apologize.",
    lead: "The crew spent {m1} across three bills, {m2} a head, and most of it went through one steakhouse. Nico covered that one alone, {m3}, and has been described since as generous and quiet. Luca attended all three bills and gave each one high marks.",
    briefs: [{ h: "Business", t: "Priya opened the day by buying breakfast for {m7}. Early investors rarely see it come back, and this paper salutes the attitude." }, { h: "Personals", t: "Seeking whoever ordered the last basket of fries. Nobody is angry. Somebody is still hungry." }],
    cas: { k: "coffee", c: "Food", h: "Who bought the coffee?", t: "It came, it was drunk, and it is not on the tab." }, fore: "Clear, with a strong chance that somebody else pays. The Buck arrives by lunch.",
    m: { m1: 472.5, m2: 78.75, m3: 318, m4: 376.1, m5: 207.11, m6: 230.18, m7: 96.4, m8: 58.1 } };
  db["trips/DRIVIN/people/p5"].daily = {}; db["trips/DRIVIN/people/p5"].daily["c" + key] = "own";
  try { put("localuid", uid); put("localdb", db); put("trips", ids); put("fourDay", today); put("four", SEED); } catch (e) {}
})();

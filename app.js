(function () {
  const DATA = window.MUNDAUN;
  const Route = window.MundaunRoute;
  const ORIGINAL_MENUS = {};
  const ORIGINAL_LINKS = DATA.links.map((link) => Object.assign({}, link));
  const ORIGINAL_PLACES = JSON.parse(JSON.stringify(DATA.places));
  for (const place of Object.values(DATA.places)) {
    if (place.restaurant) ORIGINAL_MENUS[place.id] = JSON.parse(JSON.stringify(place.menu));
  }
  let adminPlace = "triel";
  let adminNote = "";
  let adminPage = "huts";
  const STR = {
    en: {
      title: "Huts",
      locate: "Use my location",
      locating: "Looking for you…",
      gpsOn: "Location is on",
      easy: "Easy pace",
      fast: "Faster",
      tabMap: "Map",
      tabHungry: "Hungry",
      tabList: "Huts",
      where: "Where are you?",
      tapLift: "Tap the lift you are standing at, or use your location.",
      outside: "You are outside the ski area. Ski times start once you are on the hill.",
      secure: "This browser only shares location on a secure page. Pick the lift you are standing at.",
      denied: "Location is blocked. Pick the lift you are standing at.",
      unavailable: "No location fix. Pick the lift you are standing at.",
      closest: "Closest",
      chosen: "Chosen",
      closestBar: "Closest stop",
      meals: "Meals only",
      here: "You are here",
      min: "min",
      down: "down",
      up: "up",
      menu: "Menu",
      map: "On the map",
      call: "Call",
      site: "Website",
      close: "Close",
      noPrice: "Price at the hut",
      noMenu: "No priced menu is published. Call them, or ask at the board.",
      rough: "The line is a sketch along the lifts, not the painted piste. A queue can add longer than the ride.",
      crossing: "The crossing between valleys is approximate.",
      qLabel: "What do you want to eat?",
      qPlaceholder: "french fries, burger, soup, rösti…",
      closestRank: "Closest",
      cheapestRank: "Cheapest",
      cheapest: "Cheapest published",
      noPublished: "No hut publishes a price for this. The closest place that names it is below.",
      alsoCloser: "Closer, but no published price",
      side: "Side",
      with: "Comes with it",
      empty: "Nothing in the saved menus matches. Try fries, burger, soup, coffee or beer. Several huts have not put a menu online.",
      you: "You",
      mode_ski: "Ski",
      mode_lift: "Chair",
      mode_traverse: "Cross",
      mode_hike: "Walk",
      onRun: "On the run",
      fit: "Fit the route",
      winter: "Winter",
      veg: "Veg",
      source: "Places © OpenStreetMap contributors. Heights from the EU terrain model. This is not the official piste map.",
      admin: "Admin",
      adminOut: "Log out",
      adminLogin: "Admin login",
      password: "Password",
      signIn: "Sign in",
      badLogin: "That password does not match. On the Pi it is the line in admin.password.",
      noServer: "Start server.py on the Pi. The plain preview server cannot save.",
      saved: "Saved. Every phone that reloads this address gets it.",
      addDish: "Add a dish",
      dishName: "Dish name",
      price: "Price CHF",
      save: "Save",
      add: "Add",
      clearTime: "Estimate",
      twoPace: "Length is in metres. An empty field uses the estimated length. Easy and fast are calculated from it.",
      lifts: "Lift ride up",
      slopes: "Pistes",
      pisteSource: "Number and difficulty from the winter sports report, 9 Dec 2026. Open or closed is not listed.",
      lengthM: "Length m",
      columnEasy: "Easy",
      columnFast: "Fast",
      estimated: "estimated",
      lengthNote: "Length is in metres. An empty field uses the estimated length. Easy and fast are calculated from it.",
      levelEasy: "Easy",
      levelMedium: "Medium",
      levelHard: "Hard",
      addSlope: "Add a slope",
      hutsAdmin: "Restaurants",
      addPlace: "Add a restaurant",
      placeName: "Name",
      latitude: "Latitude",
      longitude: "Longitude",
      altitude: "Altitude m",
      phone: "Phone",
      kitchen: "Has a kitchen",
      hiddenPlaces: "Hidden",
      restore: "Put back",
      placeHint: "Then add a slope from a nearby lift, so the ski time can reach it. Add dishes in the menu above.",
      placeWhere: "Use a point in the ski area: latitude 46.65–46.82, longitude 9.05–9.22, altitude 1000–2400 m.",
      placeTaken: "That name is already used.",
      noHuts: "No restaurants are listed.",
      fromPlace: "From",
      toPlace: "To",
      samePlace: "Pick two different places.",
      remove: "Remove",
      minutesLabel: "Minutes",
      menuOf: "Menu",
      mealsOnly: "Hide the bar when a kitchen is a bit further",
      altAbout: "You are at about",
      testPin: "Test pin",
      tapPin: "Tap the map to stand there.",
      dropLine: "Height change",
      tabGame: "Game",
      trackNote: "Counts while this page is open and location is on. A lift adds no downhill meters. A gap in the signal is left out.",
      trackReset: "Reset my day",
      yourName: "Your name",
      teamName: "Team, optional",
      countBy: "What counts",
      countDescent: "Downhill meters",
      countDistance: "Distance",
      countBoth: "Both",
      gameCode: "Code from the group",
      joinGame: "Join",
      newGame: "Start a game",
      leaveGame: "Leave the game",
      gameMissing: "No game with that code today.",
      gameNeedName: "Add your name.",
      noGameServer: "Start server.py on the Pi so the others can see the score.",
      skiers: "Skiers",
      teams: "Teams",
      todayLine: "Today",
      pocket: "Pocket",
      pocketHint: "Touches do nothing. Hold two fingers to come back. Lower the brightness first.",
      pocketHold: "Keep holding…"
    },
    de: {
      title: "Hütten",
      locate: "Meinen Standort",
      locating: "Suche dich…",
      gpsOn: "Standort ist an",
      easy: "Gemütlich",
      fast: "Zügiger",
      tabMap: "Karte",
      tabHungry: "Hunger",
      tabList: "Hütten",
      where: "Wo stehst du?",
      tapLift: "Tippe den Lift an, bei dem du stehst, oder nimm deinen Standort.",
      outside: "Du bist ausserhalb des Skigebiets. Die Fahrzeit gilt erst am Hang.",
      secure: "Dieser Browser gibt den Standort nur auf einer sicheren Seite frei. Wähl den Lift, an dem du stehst.",
      denied: "Standort ist gesperrt. Wähl den Lift, an dem du stehst.",
      unavailable: "Kein Standort. Wähl den Lift, an dem du stehst.",
      closest: "Am nächsten",
      chosen: "Gewählt",
      closestBar: "Nächster Halt",
      meals: "Nur Küche",
      here: "Du bist da",
      min: "Min.",
      down: "runter",
      up: "rauf",
      menu: "Speisekarte",
      map: "Auf der Karte",
      call: "Anrufen",
      site: "Website",
      close: "Schliessen",
      noPrice: "Preis an der Hütte",
      noMenu: "Keine Preisliste veröffentlicht. Anrufen oder an der Tafel schauen.",
      rough: "Die Linie ist eine Skizze entlang der Lifte, nicht die markierte Piste. Eine Warteschlange dauert oft länger als die Fahrt.",
      crossing: "Der Wechsel zwischen den Tälern ist ungefähr.",
      qLabel: "Was möchtest du essen?",
      qPlaceholder: "Pommes, Burger, Suppe, Rösti…",
      closestRank: "Am nächsten",
      cheapestRank: "Am günstigsten",
      cheapest: "Günstigster veröffentlichter Preis",
      noPublished: "Keine Hütte veröffentlicht einen Preis dafür. Der nächste Ort, der es nennt, steht unten.",
      alsoCloser: "Näher, aber ohne veröffentlichten Preis",
      side: "Beilage",
      with: "Gibt es dazu",
      empty: "Nichts in den gespeicherten Karten passt. Versuch Pommes, Burger, Suppe, Kaffee oder Bier. Mehrere Hütten haben keine Karte online.",
      you: "Du",
      mode_ski: "Abfahrt",
      mode_lift: "Sesselbahn",
      mode_traverse: "Queren",
      mode_hike: "Zu Fuss",
      onRun: "Auf der Piste",
      fit: "Route zeigen",
      winter: "Winter",
      veg: "Vegi",
      source: "Orte © OpenStreetMap-Mitwirkende. Höhen aus dem EU-Geländemodell. Das ist nicht der offizielle Pistenplan.",
      admin: "Admin",
      adminOut: "Abmelden",
      adminLogin: "Admin-Anmeldung",
      password: "Passwort",
      signIn: "Anmelden",
      badLogin: "Das Passwort stimmt nicht. Auf dem Pi steht es in der Datei admin.password.",
      noServer: "server.py auf dem Pi starten. Der einfache Vorschauserver speichert nichts.",
      saved: "Gespeichert. Jedes Handy sieht es nach dem Neuladen.",
      addDish: "Gericht hinzufügen",
      dishName: "Name des Gerichts",
      price: "Preis CHF",
      save: "Speichern",
      add: "Hinzu",
      clearTime: "Schätzung",
      twoPace: "Länge in Metern. Ein leeres Feld nimmt die geschätzte Länge. Gemütlich und zügig werden daraus gerechnet.",
      lifts: "Sesselbahn rauf",
      slopes: "Pisten",
      pisteSource: "Nummer und Schwierigkeit aus dem Wintersportbericht, 9. Dez. 2026. Offen oder geschlossen steht nicht dabei.",
      lengthM: "Länge m",
      columnEasy: "Gemütlich",
      columnFast: "Zügig",
      estimated: "geschätzt",
      lengthNote: "Länge in Metern. Ein leeres Feld nimmt die geschätzte Länge. Gemütlich und zügig werden daraus gerechnet.",
      levelEasy: "Leicht",
      levelMedium: "Mittel",
      levelHard: "Schwer",
      addSlope: "Abfahrt hinzufügen",
      hutsAdmin: "Restaurants",
      addPlace: "Restaurant hinzufügen",
      placeName: "Name",
      latitude: "Breite",
      longitude: "Länge",
      altitude: "Höhe m",
      phone: "Telefon",
      kitchen: "Hat eine Küche",
      hiddenPlaces: "Ausgeblendet",
      restore: "Wieder zeigen",
      placeHint: "Danach eine Abfahrt von einem nahen Lift hinzufügen, damit die Fahrzeit hinkommt. Gerichte oben in der Karte ergänzen.",
      placeWhere: "Ein Punkt im Skigebiet: Breite 46.65–46.82, Länge 9.05–9.22, Höhe 1000–2400 m.",
      placeTaken: "Dieser Name ist schon vergeben.",
      noHuts: "Keine Restaurants in der Liste.",
      fromPlace: "Von",
      toPlace: "Nach",
      samePlace: "Zwei verschiedene Orte wählen.",
      remove: "Entfernen",
      minutesLabel: "Minuten",
      menuOf: "Karte",
      mealsOnly: "Die Bar ausblenden, wenn eine Küche etwas weiter ist",
      altAbout: "Du stehst auf etwa",
      testPin: "Testpunkt",
      tapPin: "Tippe auf die Karte, um dort zu stehen.",
      dropLine: "Höhenunterschied",
      tabGame: "Spiel",
      trackNote: "Zählt, solange diese Seite offen ist und der Standort an ist. Eine Bahn gibt keine Höhenmeter nach unten. Eine Lücke im Signal zählt nicht.",
      trackReset: "Meinen Tag zurücksetzen",
      yourName: "Dein Name",
      teamName: "Team, frei lassen geht auch",
      countBy: "Was zählt",
      countDescent: "Höhenmeter",
      countDistance: "Strecke",
      countBoth: "Beides",
      gameCode: "Code der Gruppe",
      joinGame: "Mitmachen",
      newGame: "Spiel starten",
      leaveGame: "Spiel verlassen",
      gameMissing: "Kein Spiel mit diesem Code heute.",
      gameNeedName: "Name eintragen.",
      noGameServer: "server.py auf dem Pi starten, sonst sehen die anderen den Stand nicht.",
      skiers: "Fahrer",
      teams: "Teams",
      todayLine: "Heute",
      pocket: "Tasche",
      pocketHint: "Berührungen tun nichts. Mit zwei Fingern halten, um zurückzukommen. Vorher die Helligkeit senken.",
      pocketHold: "Halten…"
    }
  };

  const HELP = {
    en: {
      title: "How to play",
      playTitle: "The game",
      play: [
        "Everyone uses this same page. Each phone counts only its own run, and everyone in the game can see every count.",
        "Open the secure address and tap Use my location. Allow location.",
        "Enter your name. Choose what counts: downhill meters, distance, or both. The first person to start the game chooses this for everyone.",
        "One person taps Start a game and reads the four-letter code aloud. Everyone else types that code and taps Join.",
        "Alone: leave the team empty. Your line is only your own count. You still see the other people.",
        "As a team: type the same team name on each phone that belongs together. Each person still has their own line. The team line adds those counts together.",
        "One game can be both. Some people share a team name, others leave it empty.",
        "The list is only for today and clears after midnight. A lift adds no downhill meters. If the screen locks or the signal jumps, that stretch is left out."
      ],
      awakeTitle: "Keep the phone counting",
      awake: [
        "The phone only counts while this page is open and the screen is on.",
        "Lower the brightness, then tap Pocket. The screen goes dark and ignores touches, so a jacket does not press the buttons.",
        "To see the page again, hold two fingers on the glass for about two seconds.",
        "iPhone: the side button can still lock the phone. Turn on Settings, Accessibility, Guided Access. On this page, triple-click the side button, then turn off Touch and Side Button. Triple-click again when you want the phone back.",
        "Android: set the screen timeout as long as it will go, then tap Pocket. The side button can still lock the phone, so turn that button away from your body."
      ]
    },
    de: {
      title: "So geht das Spiel",
      playTitle: "Das Spiel",
      play: [
        "Alle benutzen dieselbe Seite. Jedes Handy zählt nur die eigene Fahrt, und jeder im Spiel sieht jede Zählung.",
        "Die sichere Adresse öffnen und auf Meinen Standort tippen. Standort erlauben.",
        "Deinen Namen eintragen. Wählen, was zählt: Höhenmeter, Strecke oder beides. Wer das Spiel startet, wählt das für alle.",
        "Eine Person tippt auf Spiel starten und liest den Code aus vier Zeichen vor. Alle anderen tippen den Code ein und dann Mitmachen.",
        "Alleine: das Team leer lassen. Deine Zeile ist nur deine eigene Zählung. Die anderen siehst du trotzdem.",
        "Als Team: auf jedem Handy, das zusammengehört, denselben Teamnamen eintragen. Jede Person hat weiter eine eigene Zeile. Die Teamzeile zählt diese zusammen.",
        "Ein Spiel kann beides sein. Manche teilen einen Teamnamen, andere lassen ihn leer.",
        "Die Liste gilt nur für heute und ist nach Mitternacht leer. Eine Bahn gibt keine Höhenmeter nach unten. Sperrt sich der Bildschirm oder springt das Signal, fehlt dieses Stück."
      ],
      awakeTitle: "Damit das Handy weiterzählt",
      awake: [
        "Das Handy zählt nur, solange diese Seite offen ist und der Bildschirm an ist.",
        "Helligkeit senken, dann auf Tasche tippen. Der Bildschirm wird dunkel und ignoriert Berührungen, damit die Jacke keine Knöpfe drückt.",
        "Um die Seite wieder zu sehen, zwei Finger etwa zwei Sekunden auf dem Glas halten.",
        "iPhone: der Seitentaster kann das Telefon trotzdem sperren. Einstellungen, Bedienungshilfen, Geführter Zugriff einschalten. Auf dieser Seite den Seitentaster dreimal drücken, dann Berührung und Seitentaste ausschalten. Nochmal dreimal drücken, wenn du das Telefon zurückwillst.",
        "Android: die Bildschirmzeit so lang wie möglich stellen, dann auf Tasche tippen. Der Seitentaster kann das Telefon trotzdem sperren. Dreh ihn vom Körper weg."
      ]
    }
  };

  const SUGGEST = {
    en: ["French fries", "Burger", "Soup", "Rösti", "Coffee", "Beer"],
    de: ["Pommes", "Burger", "Suppe", "Rösti", "Kaffee", "Bier"]
  };

  const PHRASES = [
    ["french fries", "pommes"], ["pommes frites", "pommes"], ["hot dog", "hotdog"],
    ["käsespätzli", "spaetzli"], ["kasespatzli", "spaetzli"], ["glühwein", "gluhwein"],
    ["green mountain", "burger"]
  ];
  const WORDS = {
    fries: "pommes", frites: "pommes", chips: "pommes", pommes: "pommes",
    burger: "burger", hamburger: "burger",
    soup: "suppe", suppe: "suppe",
    coffee: "kaffee", kaffee: "kaffee", cafe: "kaffee", cappuccino: "kaffee", espresso: "kaffee",
    beer: "bier", bier: "bier",
    sausage: "wurst", wurst: "wurst",
    cheese: "kaese", kase: "kaese", kaese: "kaese",
    salad: "salat", salat: "salat",
    roesti: "roesti", rosti: "roesti",
    schnitzel: "schnitzel",
    spaetzli: "spaetzli", spatzli: "spaetzli",
    water: "wasser", wasser: "wasser",
    wine: "wein", wein: "wein",
    tea: "tee", tee: "tee",
    kids: "kids", kinder: "kids",
    nuggets: "nuggets",
    hotdog: "hotdog",
    steak: "steak",
    grill: "grill",
    capuns: "capuns",
    chocolate: "schokolade", schokolade: "schokolade", kakao: "schokolade",
    cola: "cola",
    ravioli: "ravioli",
    bowl: "bowl", bowls: "bowl"
  };

  const CATS = ["soup", "salad", "anytime", "specialty", "main", "kids", "side", "drink", "beer", "wine", "hot"];
  const CAT_LABEL = {
    en: { soup: "Soups", salad: "Salads", anytime: "Any time", specialty: "House", main: "Mains", kids: "Kids", side: "Sides", drink: "Soft drinks", beer: "Beer", wine: "Wine", hot: "Hot drinks" },
    de: { soup: "Suppen", salad: "Salate", anytime: "Zwischendurch", specialty: "Haus", main: "Hauptgerichte", kids: "Kinder", side: "Beilagen", drink: "Süssgetränke", beer: "Bier", wine: "Wein", hot: "Heissgetränke" }
  };

  const browserDe = (navigator.language || "").toLowerCase().startsWith("de");
  const state = {
    lang: localStorage.getItem("mundaun-lang") || (browserDe ? "de" : "en"),
    tab: "map",
    pace: localStorage.getItem("mundaun-pace") || "easy",
    mealsOnly: localStorage.getItem("mundaun-meals") !== "0",
    user: null,
    gps: "idle",
    focusId: null,
    menuSide: null,
    query: "",
    rank: "closest",
    preset: null
  };
  function todayKey() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  }
  function loadTrack() {
    try {
      const saved = JSON.parse(localStorage.getItem("mundaun-track") || "null");
      if (saved && saved.day === todayKey()) {
        return { day: saved.day, distanceM: Number(saved.distanceM) || 0, descentM: Number(saved.descentM) || 0 };
      }
    } catch (error) {
      /* A new day starts at zero. */
    }
    return { day: todayKey(), distanceM: 0, descentM: 0 };
  }
  let track = loadTrack();
  let game = null;
  try { game = JSON.parse(localStorage.getItem("mundaun-game") || "null"); } catch (error) { game = null; }
  let gameBoard = null;
  let gameNote = "";
  let scoreTimer = null;
  function playerId() {
    let id = localStorage.getItem("mundaun-player");
    if (!/^[a-z0-9]{8,32}$/.test(id || "")) {
      id = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + "skigame").replace(/[^a-z0-9]/g, "").slice(0, 16);
      localStorage.setItem("mundaun-player", id);
    }
    return id;
  }
  function saveTrack() {
    track.day = todayKey();
    localStorage.setItem("mundaun-track", JSON.stringify(track));
  }
  function saveGame() {
    if (game) localStorage.setItem("mundaun-game", JSON.stringify(game));
    else localStorage.removeItem("mundaun-game");
  }
  const view = { x: 0, y: 0, w: 8000, h: 8000, ready: false, moved: false };
  const flakes = Array.from({ length: 42 }, (_, i) => world(
    46.704 + ((i * 37) % 100) / 100 * 0.062,
    9.092 + ((i * 61) % 100) / 100 * 0.082
  ));
  let watchId = null;
  let lastFetch = "";

  const svg = document.getElementById("map");
  const detail = document.getElementById("detail");

  function t(key) { return STR[state.lang][key] || key; }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function norm(value) {
    return String(value || "")
      .toLowerCase()
      .replaceAll("ä", "ae")
      .replaceAll("ö", "oe")
      .replaceAll("ü", "ue")
      .replaceAll("ß", "ss")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function tokensOf(query) {
    let text = norm(query);
    const phrases = PHRASES.map(([from, to]) => [norm(from), to]).sort((a, b) => b[0].length - a[0].length);
    for (const [from, to] of phrases) text = text.replaceAll(from, " " + to + " ");
    const stop = new Set(["i", "want", "to", "eat", "a", "the", "some", "please", "me", "of", "and", "with", "for", "my", "at", "what", "is", "cheapest", "closest", "option", "ich", "moechte", "will", "essen", "habe", "hunger", "auf", "bitte", "was", "ist", "das", "die", "der", "ein", "eine", "zum", "zur", "mit", "guenstig", "guenstigste", "guenstigsten", "billig", "billigste", "naechste", "naechsten", "nachste", "nachsten", "am"]);
    return [...new Set(text.split(/[^a-z0-9]+/).filter(Boolean).map((word) => WORDS[word] || word))].filter((word) => !stop.has(word));
  }

  function chf(amount) {
    if (amount == null) return t("noPrice");
    return new Intl.NumberFormat("de-CH", { style: "currency", currency: "CHF" }).format(amount);
  }

  function meters(amount) {
    return Math.round(amount).toLocaleString("de-CH") + " m";
  }

  function distanceLabel(amount) {
    const n = Math.round(amount);
    if (Math.abs(n) < 1000) return meters(n);
    return (n / 1000).toLocaleString("de-CH", { maximumFractionDigits: 1 }) + " km";
  }

  function mins(amount) {
    if (amount < 0.8) return t("here");
    const n = Math.max(1, Math.round(amount));
    return state.lang === "de" ? `ca. ${n} Min.` : `about ${n} min`;
  }

  function world(lat, lon) {
    const lat0 = 46.735 * Math.PI / 180;
    return {
      x: (lon - 9.13) * 111320 * Math.cos(lat0),
      y: -(lat - 46.735) * 111320
    };
  }

  function restaurants() {
    return Object.values(DATA.places).filter((place) => place.restaurant);
  }

  function currentPlan() {
    if (!state.user) return null;
    return Route.plan(state.user, state.pace);
  }

  function suggestionRows(plan) {
    const top = plan.rows.slice(0, 3);
    if (state.focusId) {
      const chosen = plan.rows.find((row) => row.place.id === state.focusId);
      if (chosen && !top.some((row) => row.place.id === chosen.place.id)) top.push(chosen);
    }
    return top;
  }

  function focusedRow(plan) {
    if (!plan) return null;
    if (state.focusId) {
      const chosen = plan.rows.find((row) => row.place.id === state.focusId);
      if (chosen) return chosen;
    }
    return plan.rows[0] || null;
  }

  function outside() {
    if (!state.user) return false;
    return Route.distanceM(state.user, DATA.places.stein) > 20000;
  }

  function setUser(user) {
    state.user = user;
    localStorage.setItem("mundaun-pin", JSON.stringify({ lat: user.lat, lon: user.lon, alt: user.alt, source: user.source, preset: state.preset }));
    if (!view.moved) frame();
    refineAlt(user);
    paint();
  }

  async function refineAlt(user) {
    if (user.source === "preset") return;
    const key = user.lat.toFixed(3) + "," + user.lon.toFixed(3);
    if (key === lastFetch) return;
    lastFetch = key;
    try {
      const cache = JSON.parse(localStorage.getItem("mundaun-alts") || "{}");
      let alt = cache[key];
      if (alt == null) {
        const response = await fetch("https://api.opentopodata.org/v1/eudem25m?locations=" + user.lat + "," + user.lon);
        const json = await response.json();
        alt = json.results && json.results[0] && json.results[0].elevation;
        if (alt == null) return;
        alt = Math.round(alt);
        cache[key] = alt;
        localStorage.setItem("mundaun-alts", JSON.stringify(cache));
      }
      if (!state.user || state.user.source === "preset") return;
      if (Math.abs(state.user.lat - user.lat) > 0.002) return;
      state.user = { ...state.user, alt };
      paint();
    } catch (error) {
      /* The sketch still uses the height of the nearest run. */
    }
  }

  function stopWatch() {
    if (watchId == null) return;
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  function dropPin(event) {
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const p = point.matrixTransform(ctm.inverse());
    const lat0 = 46.735 * Math.PI / 180;
    const lon = p.x / (111320 * Math.cos(lat0)) + 9.13;
    const lat = 46.735 - p.y / 111320;
    if (!(lat >= 46.6 && lat <= 46.9 && lon >= 9.0 && lon <= 9.3)) return;
    stopWatch();
    state.preset = null;
    state.gps = "pin";
    state.focusId = null;
    view.moved = false;
    setUser({ lat, lon, alt: Route.estimateAlt(lat, lon), source: "pin" });
  }

  function locate() {
    if (!("geolocation" in navigator) || !window.isSecureContext) {
      state.gps = "insecure";
      paintStatus();
      return;
    }
    state.gps = "locating";
    paintStatus();
    navigator.geolocation.getCurrentPosition(applyFix, geoError, { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 });
  }

  function applyFix(pos) {
    state.preset = null;
    state.gps = "on";
    const next = {
      lat: pos.coords.latitude,
      lon: pos.coords.longitude,
      alt: Route.estimateAlt(pos.coords.latitude, pos.coords.longitude),
      source: "gps"
    };
    setUser(next);
    if (watchId == null) {
      watchId = navigator.geolocation.watchPosition((update) => {
        const next = {
          lat: update.coords.latitude,
          lon: update.coords.longitude,
          alt: Route.estimateAlt(update.coords.latitude, update.coords.longitude),
          source: "gps"
        };
        const leg = Route.scoreLeg(state.user, next);
        if (!leg) return;
        state.preset = null;
        if (track.day !== todayKey()) {
          track.distanceM = 0;
          track.descentM = 0;
        }
        track.distanceM = Math.min(80000, track.distanceM + leg.distanceM);
        track.descentM = Math.min(12000, track.descentM + leg.descentM);
        saveTrack();
        setUser(next);
        pushScore();
      }, () => {}, { enableHighAccuracy: true, maximumAge: 8000 });
    }
  }

  function geoError(error) {
    state.gps = error && error.code === 1 ? "denied" : "unavailable";
    paintStatus();
  }

  function usePreset(id) {
    state.preset = id;
    state.focusId = null;
    if (id === "run") {
      const a = DATA.places.stein;
      const b = DATA.places.kartitscha;
      const lat = a.lat + (b.lat - a.lat) * 0.45;
      const lon = a.lon + (b.lon - a.lon) * 0.45;
      setUser({ lat, lon, alt: Route.estimateAlt(lat, lon), source: "preset" });
      return;
    }
    const place = DATA.places[id];
    setUser({ lat: place.lat, lon: place.lon, alt: place.alt, source: "preset" });
  }

  function frame() {
    const plan = currentPlan();
    const row = focusedRow(plan);
    const pts = restaurants().map((place) => world(place.lat, place.lon));
    if (state.user && row && !outside()) {
      pts.length = 0;
      pts.push(world(state.user.lat, state.user.lon));
      pts.push(world(row.place.lat, row.place.lon));
      for (const seg of row.route.segments) {
        const place = DATA.places[seg.to];
        if (place) pts.push(world(place.lat, place.lon));
      }
    }
    if (!pts.length) return;
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const rect = svg.getBoundingClientRect();
    if (rect.width < 40 || rect.height < 40) return;
    const card = document.getElementById("closest").getBoundingClientRect();
    let cover = 0;
    if (card.width > 0 && card.left < rect.right && card.right > rect.left && card.top < rect.bottom) {
      cover = Math.min(0.72, Math.max(0, (rect.bottom - card.top) / rect.height));
    }
    const visible = 1 - cover;
    const aspect = rect.width / rect.height;
    const spanX = Math.max(520, (maxX - minX) * 1.2);
    const spanY = Math.max(520, (maxY - minY) * 1.2);
    let h = Math.max(spanY / visible, spanX / aspect);
    let w = h * aspect;
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    view.x = midX - w / 2;
    view.y = midY - (h * visible) / 2;
    view.w = w;
    view.h = h;
    view.ready = true;
  }

  function zoomBy(factor) {
    const cx = view.x + view.w / 2;
    const cy = view.y + view.h / 2;
    view.w = Math.min(20000, Math.max(600, view.w * factor));
    view.h = Math.min(20000, Math.max(600, view.h * factor));
    view.x = cx - view.w / 2;
    view.y = cy - view.h / 2;
    view.moved = true;
    paintMap();
  }

  function paintChrome() {
    document.documentElement.lang = state.lang === "de" ? "de" : "en";
    document.getElementById("title").textContent = t("title");
    document.getElementById("lang").textContent = state.lang === "de" ? "EN" : "DE";
    document.getElementById("season").innerHTML = esc(DATA.season[state.lang]).replace(
      "obersaxen-mundaun.ch",
      '<a href="https://www.obersaxen-mundaun.ch/de" target="_blank" rel="noopener">obersaxen-mundaun.ch</a>'
    );
    const locate = document.getElementById("locate");
    locate.textContent = state.gps === "locating" ? t("locating") : t("locate");
    locate.disabled = state.gps === "locating";
    document.querySelector('[data-pace="easy"]').textContent = t("easy");
    document.querySelector('[data-pace="fast"]').textContent = t("fast");
    document.querySelector('[data-pace="easy"]').setAttribute("aria-pressed", String(state.pace === "easy"));
    document.querySelector('[data-pace="fast"]').setAttribute("aria-pressed", String(state.pace === "fast"));
    document.querySelector('[data-tab="map"]').textContent = t("tabMap");
    document.querySelector('[data-tab="hungry"]').textContent = t("tabHungry");
    document.querySelector('[data-tab="list"]').textContent = t("tabList");
    document.querySelector('[data-tab="game"]').textContent = t("tabGame");
    document.querySelectorAll("nav button").forEach((button) => {
      if (button.dataset.tab === state.tab) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    document.getElementById("view-map").hidden = state.tab !== "map";
    document.getElementById("view-hungry").hidden = state.tab !== "hungry";
    document.getElementById("view-list").hidden = state.tab !== "list";
    document.getElementById("view-game").hidden = state.tab !== "game";
    document.getElementById("q-label").textContent = t("qLabel");
    document.getElementById("q").placeholder = t("qPlaceholder");
    document.querySelector('[data-rank="closest"]').textContent = t("closestRank");
    document.querySelector('[data-rank="cheapest"]').textContent = t("cheapestRank");
    document.querySelector('[data-rank="closest"]').setAttribute("aria-pressed", String(state.rank === "closest"));
    document.querySelector('[data-rank="cheapest"]').setAttribute("aria-pressed", String(state.rank === "cheapest"));
    document.getElementById("meals-label").textContent = t("mealsOnly");
    document.getElementById("meals-only").checked = state.mealsOnly;
    document.getElementById("fit").setAttribute("aria-label", t("fit"));
    document.getElementById("admin-open").textContent = t("admin");
    const pinHint = document.getElementById("pin-hint");
    pinHint.hidden = !adminToken();
    pinHint.textContent = t("tapPin");
    svg.style.cursor = adminToken() ? "crosshair" : "";
    paintStatus();
    paintPresets();
    paintSuggestions();
  }

  function paintStatus() {
    const el = document.getElementById("loc-status");
    if (state.gps === "insecure") el.textContent = t("secure");
    else if (state.gps === "denied") el.textContent = t("denied");
    else if (state.gps === "unavailable") el.textContent = t("unavailable");
    else if (state.gps === "locating") el.textContent = t("locating");
    else if (state.user && state.user.source === "pin") el.textContent = t("testPin") + " · " + t("altAbout") + " " + meters(state.user.alt);
    else if (state.user && state.user.source === "gps") el.textContent = t("gpsOn") + " · " + t("altAbout") + " " + meters(state.user.alt);
    else if (state.user) el.textContent = t("altAbout") + " " + meters(state.user.alt);
    else el.textContent = t("where");
  }

  function paintPresets() {
    const ids = ["stein", "kartitscha", "wali", "leos", "sezner", "triel", "pizmundaun", "valata", "run"];
    document.getElementById("presets").innerHTML = ids.map((id) => {
      const label = id === "run" ? t("onRun") : (DATA.places[id].short || DATA.places[id].name);
      const pressed = state.preset === id ? "true" : "false";
      return `<button type="button" data-preset="${id}" aria-pressed="${pressed}">${esc(label)}</button>`;
    }).join("");
  }

  function paintSuggestions() {
    document.getElementById("suggestions").innerHTML = SUGGEST[state.lang].map((label) =>
      `<button type="button" data-suggest="${esc(label)}">${esc(label)}</button>`
    ).join("");
  }

  function paintMap() {
    if (!view.ready) frame();
    if (!view.ready) return;
    svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    const fs = view.w / 38;
    const plan = currentPlan();
    const row = focusedRow(plan);
    const parts = [];
    parts.push(`<rect x="${view.x}" y="${view.y}" width="${view.w}" height="${view.h}" fill="#c5dff0"/>`);
    for (const hill of [
      ["stein", 2600, 1700],
      ["hitzeggen", 2400, 1600],
      ["pizmundaun", 2800, 1800]
    ]) {
      const place = DATA.places[hill[0]];
      if (!place) continue;
      const p = world(place.lat, place.lon);
      const rx = hill[1];
      const ry = hill[2];
      parts.push(`<ellipse cx="${p.x}" cy="${p.y + ry * 0.35}" rx="${rx}" ry="${ry}" fill="#7eb4d6" opacity="0.55"/>`);
      parts.push(`<ellipse cx="${p.x}" cy="${p.y}" rx="${rx * 0.62}" ry="${ry * 0.55}" fill="#f4fafd" opacity="0.9"/>`);
    }
    for (const blob of [
      [46.732, 9.112, "Obersaxen"],
      [46.752, 9.148, "Mundaun"],
      [46.728, 9.15, "Val Lumnezia"]
    ]) {
      const p = world(blob[0], blob[1]);
      parts.push(`<text x="${p.x}" y="${p.y}" text-anchor="middle" fill="#5d8eaf" font-size="${fs * 1.15}" font-family="Palatino, Georgia, serif">${esc(blob[2])}</text>`);
    }
    for (const id of ["pizmundaun", "hitzeggen", "stein"]) {
      const place = DATA.places[id];
      if (!place) continue;
      const p = world(place.lat, place.lon);
      const w = 260 + (place.alt - 1800) * 0.12;
      const h = w * 0.7;
      parts.push(`<polygon points="${p.x},${p.y - h} ${p.x - w},${p.y + 36} ${p.x + w * 0.7},${p.y + 18}" fill="#ffffff" stroke="#9ec3da" stroke-width="8"/>`);
      parts.push(`<polygon points="${p.x + w * 0.12},${p.y - h * 0.42} ${p.x - w * 0.08},${p.y + 28} ${p.x + w * 0.78},${p.y + 8}" fill="#d4e8f4" stroke="#9ec3da" stroke-width="6"/>`);
      if (!place.restaurant) parts.push(`<text x="${p.x}" y="${p.y - h - fs * 0.35}" text-anchor="middle" fill="#1d4e78" font-size="${fs * 0.72}" font-family="Palatino, Georgia, serif" font-weight="700">${esc(place.name)}</text>`);
    }
    for (let i = 0; i < flakes.length; i++) {
      const flake = flakes[i];
      const r = view.w / (900 + (i % 5) * 220);
      parts.push(`<circle cx="${flake.x}" cy="${flake.y}" r="${r}" fill="#ffffff" opacity="${0.55 + (i % 3) * 0.15}"/>`);
    }
    for (const link of DATA.links) {
      const a = world(DATA.places[link.from].lat, DATA.places[link.from].lon);
      const b = world(DATA.places[link.to].lat, DATA.places[link.to].lon);
      const dash = link.mode === "lift" ? ' stroke-dasharray="70 46"' : link.mode === "hike" ? ' stroke-dasharray="16 28"' : "";
      const color = link.mode === "lift" ? "#8eb0c8" : "#ffffff";
      if (link.mode === "ski") parts.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#9ec3da" stroke-width="${view.w / 200}" stroke-linecap="round"/>`);
      parts.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${color}" stroke-width="${view.w / 380}"${dash}/>`);
    }
    if (state.user && row && !outside() && !row.route.here) {
      let cursor = world(state.user.lat, state.user.lon);
      for (const seg of row.route.segments) {
        const place = DATA.places[seg.to];
        if (!place) continue;
        const next = world(place.lat, place.lon);
        parts.push(`<line x1="${cursor.x}" y1="${cursor.y}" x2="${next.x}" y2="${next.y}" stroke="#e25b1a" stroke-width="${view.w / 160}" stroke-linecap="round"/>`);
        cursor = next;
      }
    }
    for (const place of Object.values(DATA.places)) {
      if (place.restaurant || place.removed) continue;
      const p = world(place.lat, place.lon);
      parts.push(`<circle cx="${p.x}" cy="${p.y}" r="${view.w / 180}" fill="#5d7c94"/>`);
    }
    const listed = restaurants();
    const center = listed.reduce((sum, place) => {
      const p = world(place.lat, place.lon);
      return { x: sum.x + p.x, y: sum.y + p.y };
    }, { x: 0, y: 0 });
    if (listed.length) {
      center.x /= listed.length;
      center.y /= listed.length;
    }
    for (const place of listed) {
      const p = world(place.lat, place.lon);
      const selected = row && row.place.id === place.id;
      const fill = place.kitchen ? "#1d4e78" : "#d4652a";
      const r = selected ? view.w / 70 : view.w / 95;
      const dx = p.x - center.x;
      const dy = p.y - center.y;
      const len = Math.hypot(dx, dy) || 1;
      const lx = p.x + (dx / len) * fs * 1.15;
      const ly = p.y + (dy / len) * fs * 1.15;
      parts.push(`<g data-pin="${place.id}" style="cursor:pointer">`);
      parts.push(`<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${fill}" stroke="#ffffff" stroke-width="${view.w / 280}"/>`);
      parts.push(`<text x="${lx}" y="${ly}" text-anchor="middle" fill="#163044" font-size="${fs * 0.72}" font-family="Segoe UI, sans-serif" font-weight="700">${esc(place.short || place.name)}</text>`);
      parts.push("</g>");
    }
    if (state.user) {
      const p = world(state.user.lat, state.user.lon);
      parts.push(`<circle cx="${p.x}" cy="${p.y}" r="${view.w / 55}" fill="none" stroke="#e23d3d" stroke-width="${view.w / 300}"/>`);
      parts.push(`<circle cx="${p.x}" cy="${p.y}" r="${view.w / 110}" fill="#e23d3d" stroke="#fff" stroke-width="${view.w / 400}"/>`);
    }
    svg.innerHTML = `<title id="map-title">${esc(t("tabMap"))}</title>` + parts.join("");
    const rect = svg.getBoundingClientRect();
    const px = rect.width / view.w;
    let bar = 500;
    if (px * bar < 70) bar = 1000;
    if (px * bar < 70) bar = 2000;
    document.getElementById("scale").textContent = distanceLabel(bar);
  }

  function paintClosest() {
    const el = document.getElementById("closest");
    const plan = currentPlan();
    if (!plan) {
      el.innerHTML = `<p class="kicker">${esc(t("where"))}</p><h2>${esc(t("title"))}</h2><p class="meta">${esc(t("tapLift"))}</p>`;
      return;
    }
    if (outside()) {
      el.innerHTML = `<p class="kicker">${esc(t("where"))}</p><p>${esc(t("outside"))}</p>`;
      return;
    }
    const rows = suggestionRows(plan);
    const selected = focusedRow(plan);
    if (!rows.length || !selected) {
      el.innerHTML = `<p class="kicker">${esc(t("closest"))}</p><p>${esc(t("noHuts"))}</p>`;
      return;
    }
    const topIds = new Set(plan.rows.slice(0, 3).map((row) => row.place.id));
    const lines = rows.map((row) => {
      const on = row.place.id === selected.place.id;
      const when = row.route.here ? t("here") : Math.max(1, Math.round(row.route.minutes)) + " " + t("min");
      const extra = row.place.id === state.focusId && !topIds.has(row.place.id);
      return `<button type="button" class="near${on ? " on" : ""}" data-focus="${row.place.id}" aria-pressed="${on ? "true" : "false"}">
        <strong>${esc(row.place.short || row.place.name)}${extra ? ` <em>${esc(t("chosen"))}</em>` : ""}</strong>
        <span>${esc(when)}</span>
      </button>`;
    }).join("");
    const place = selected.place;
    const route = selected.route;
    const drop = route.drop || 0;
    const dropText = Math.abs(drop) < 40 ? "" : `${meters(Math.abs(drop))} ${drop > 0 ? t("down") : t("up")}`;
    const call = place.phone ? `<a class="ghost" href="tel:${place.phone}">${esc(t("call"))}</a>` : "";
    el.innerHTML = `
      <p class="kicker">${esc(t("closest"))}</p>
      <div class="near-list">${lines}</div>
      <p class="meta">${esc(distanceLabel(route.distanceM))} · ${esc(place.showAlt.toLocaleString("de-CH"))} m${dropText ? " · " + esc(dropText) : ""}</p>
      <div class="actions">
        ${menuButtons(place)}
        ${call}
      </div>
      ${route.rough ? `<p class="warn">${esc(t("crossing"))}</p>` : ""}`;
  }

  function matches() {
    const tokens = tokensOf(state.query);
    if (!tokens.length) return [];
    const plan = currentPlan();
    const timeOf = {};
    if (plan) for (const row of plan.rows) timeOf[row.place.id] = row.route.minutes;
    const found = [];
    for (const place of restaurants()) {
      for (const item of place.menu) {
        const hay = norm([item.name, item.en, sideLabel(place, item), ...(item.tags || []), ...(item.with || [])].join(" "));
        if (!tokens.every((token) => hay.includes(token))) continue;
        const kind = item.portion === "side" ? "side" : (item.with || []).some((tag) => tokens.includes(tag) || tokens.includes(norm(tag))) ? "with" : "dish";
        found.push({
          place,
          item,
          kind,
          minutes: timeOf[place.id] ?? null,
          price: item.price
        });
      }
    }
    return found;
  }

  function paintResults() {
    const el = document.getElementById("results");
    const found = matches();
    if (!state.query.trim()) {
      el.innerHTML = "";
      return;
    }
    if (!found.length) {
      el.innerHTML = `<p class="warn">${esc(t("empty"))}</p>`;
      return;
    }
    const priced = found.filter((hit) => hit.price != null).sort((a, b) => a.price - b.price || (a.minutes ?? 1e9) - (b.minutes ?? 1e9));
    const byTime = [...found].sort((a, b) => (a.minutes ?? 1e9) - (b.minutes ?? 1e9) || (a.price ?? 1e9) - (b.price ?? 1e9));
    const cheapest = priced[0];
    const closest = byTime[0];
    const cards = [];
    if (closest) cards.push(card(t("closestRank"), closest));
    if (cheapest) cards.push(card(t("cheapest"), cheapest));
    else cards.push(`<article class="pick"><p class="kicker">${esc(t("cheapest"))}</p><p>${esc(t("noPublished"))}</p></article>`);
    let note = "";
    if (cheapest) {
      const nearer = found.find((hit) => hit.price == null && hit.minutes != null && hit.minutes + 1 < cheapest.minutes);
      if (nearer) note = `<p class="warn">${esc(t("alsoCloser"))}: ${esc(nearer.place.name)} · ${esc(nearer.item.name)} · ${esc(mins(nearer.minutes))}</p>`;
    }
    const list = (state.rank === "cheapest" ? [...priced, ...found.filter((hit) => hit.price == null)] : byTime).map(hitRow).join("");
    el.innerHTML = `<div class="picks">${cards.join("")}</div>${note}<div class="hit-list">${list}</div>`;
  }

  function card(kicker, hit) {
    const kind = hit.kind === "side" ? t("side") : hit.kind === "with" ? t("with") : "";
    const when = hit.minutes == null ? "" : mins(hit.minutes);
    return `<article class="pick">
      <p class="kicker">${esc(kicker)}</p>
      <h3>${esc(state.lang === "en" && hit.item.en ? hit.item.en : hit.item.name)}</h3>
      <p class="price">${esc(chf(hit.price))}</p>
      <p class="meta">${esc(hit.place.name)}${when ? " · " + esc(when) : ""}${kind ? " · " + esc(kind) : ""}${sideLabel(hit.place, hit.item) ? " · " + esc(sideLabel(hit.place, hit.item)) : ""}</p>
      <div class="actions">
        <button type="button" data-focus="${hit.place.id}">${esc(t("map"))}</button>
        <button type="button" class="ghost" data-menu="${hit.place.id}"${hit.item.side ? ` data-side="${esc(hit.item.side)}"` : ""}>${esc(t("menu"))}</button>
      </div>
    </article>`;
  }

  function hitRow(hit) {
    const when = hit.minutes == null ? "—" : mins(hit.minutes);
    return `<button type="button" class="hit" data-menu="${hit.place.id}"${hit.item.side ? ` data-side="${esc(hit.item.side)}"` : ""}>
      <strong>${esc(hit.item.name)}</strong>
      <strong>${esc(chf(hit.price))}</strong>
      <span class="who">${esc(hit.place.short || hit.place.name)}${sideLabel(hit.place, hit.item) ? " · " + esc(sideLabel(hit.place, hit.item)) : ""} · ${esc(when)}</span>
    </button>`;
  }

  function paintList() {
    const plan = currentPlan();
    const rows = plan ? plan.rows : restaurants().map((place) => ({ place, route: null }));
    const visible = rows.filter((row) => !state.mealsOnly || row.place.kitchen);
    document.getElementById("list").innerHTML = visible.map((row) => {
      const time = row.route ? (row.route.here ? t("here") : mins(row.route.minutes)) : "";
      const priced = row.place.menu.some((item) => item.price != null);
      return `<article class="hut">
        <h3>${esc(row.place.name)}</h3>
        <p class="who">${esc(row.place.area)} · ${esc(row.place.showAlt.toLocaleString("de-CH"))} m${time ? " · " + esc(time) : ""}</p>
        <p>${esc(row.place.blurb[state.lang])}</p>
        <div class="actions">
          ${menuButtons(row.place)}
          <button type="button" class="ghost" data-focus="${row.place.id}">${esc(t("map"))}</button>
        </div>
      </article>`;
    }).join("") + `<p class="fine">${esc(t("source"))}</p>`;
  }

  function menuButtons(place, side) {
    if (!place.menuSides) {
      return `<button type="button" data-menu="${place.id}">${esc(t("menu"))}</button>`;
    }
    return place.menuSides.map((entry) => {
      const ghost = side && entry.id !== side;
      return `<button type="button"${ghost ? ` class="ghost"` : ""} data-menu="${place.id}" data-side="${esc(entry.id)}">${esc(entry[state.lang])}</button>`;
    }).join("");
  }

  function menuNav(place, side) {
    if (!place.menuSides) return "";
    return `<div class="menu-nav" role="tablist" aria-label="${esc(t("menu"))}">${place.menuSides.map((entry) =>
      `<button type="button" role="tab" data-side="${esc(entry.id)}" aria-selected="${entry.id === side ? "true" : "false"}">${esc(entry[state.lang])}</button>`
    ).join("")}</div>`;
  }

  function openDetail(id, side) {
    const place = DATA.places[id];
    if (!place || !place.restaurant) return;
    state.focusId = id;
    if (place.menuSides) {
      const known = place.menuSides.some((entry) => entry.id === side);
      state.menuSide = known ? side : (place.menuSides.some((entry) => entry.id === state.menuSide) ? state.menuSide : place.menuSides[0].id);
    } else {
      state.menuSide = null;
    }
    const plan = currentPlan();
    const row = plan && plan.rows.find((item) => item.place.id === id);
    const route = row ? row.route : null;
    const steps = route && route.segments.length
      ? `<ol class="steps">${route.segments.map((seg) => {
          const name = DATA.places[seg.to] ? (DATA.places[seg.to].short || DATA.places[seg.to].name) : t("you");
          return `<li><span>${esc(t("mode_" + seg.mode))} → ${esc(name)}</span><strong>${esc(mins(seg.minutes))}</strong></li>`;
        }).join("")}</ol>`
      : "";
    const profile = route ? profileSvg(route, place) : "";
    const groups = menuHtml(place, state.menuSide);
    detail.innerHTML = `
      <div class="detail-head">
        <h2>${esc(place.name)}</h2>
        <button type="button" id="close-detail" aria-label="${esc(t("close"))}">×</button>
      </div>
      <div class="detail-body">
        <p class="meta">${esc(place.area)} · ${esc(place.showAlt.toLocaleString("de-CH"))} m</p>
        <p>${esc(place.blurb[state.lang])}</p>
        ${route ? `<p class="time">${route.here ? esc(t("here")) : Math.max(1, Math.round(route.minutes))}<span>${route.here ? "" : esc(t("min"))}</span></p>` : ""}
        ${profile}
        ${steps}
        ${route && route.rough ? `<p class="warn">${esc(t("crossing"))}</p>` : ""}
        <p class="warn">${esc(t("rough"))}</p>
        <div class="menu-actions">
          ${place.phone ? `<a href="tel:${esc(place.phone)}">${esc(t("call"))}</a>` : ""}
          ${place.web ? `<a class="ghost" href="${esc(place.web)}" target="_blank" rel="noopener">${esc(t("site"))}</a>` : ""}
        </div>
        ${place.hours[state.lang] ? `<p class="note">${esc(place.hours[state.lang])}</p>` : ""}
        ${menuNav(place, state.menuSide)}
        <div class="menu">${groups || `<p>${esc(t("noMenu"))}</p>`}</div>
        <p class="note">${esc(place.menuNote[state.lang])}</p>
        <p class="fine">${esc(t("source"))}</p>
      </div>`;
    if (!detail.open) detail.showModal();
    paintMap();
    paintClosest();
  }

  function profileSvg(route, place) {
    if (!state.user) return "";
    const pts = [{ alt: state.user.alt }];
    for (const seg of route.segments) {
      if (DATA.places[seg.to]) pts.push({ alt: DATA.places[seg.to].alt });
    }
    if (pts.length < 2) return "";
    const alts = pts.map((p) => p.alt);
    const min = Math.min(...alts) - 30;
    const max = Math.max(...alts) + 30;
    const w = 320;
    const h = 84;
    const coords = pts.map((p, i) => {
      const x = (i / (pts.length - 1)) * (w - 16) + 8;
      const y = h - 12 - ((p.alt - min) / (max - min)) * (h - 24);
      return `${x},${y}`;
    }).join(" ");
    return `<svg class="profile" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(place.name)}"><polyline points="${coords}" fill="none" stroke="#1d4e78" stroke-width="3"/>${pts.map((p, i) => {
      const x = (i / (pts.length - 1)) * (w - 16) + 8;
      const y = h - 12 - ((p.alt - min) / (max - min)) * (h - 24);
      return `<circle cx="${x}" cy="${y}" r="4" fill="#e25b1a"/>`;
    }).join("")}</svg>`;
  }

  function paint() {
    paintChrome();
    if (state.tab === "map") {
      paintMap();
      paintClosest();
      if (!view.moved) {
        const before = view.h;
        frame();
        if (view.ready && Math.abs(view.h - before) > 8) paintMap();
      }
    }     else if (state.tab === "hungry") paintResults();
    else if (state.tab === "game") paintGame();
    else paintList();
  }

  function scoreText(row, count) {
    const bits = [];
    if (count !== "distance") bits.push(meters(row.descentM) + " " + t("down"));
    if (count !== "descent") bits.push(distanceLabel(row.distanceM));
    return bits.join(" · ");
  }

  function helpList(title, steps) {
    return `<h3>${esc(title)}</h3><ol>${steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>`;
  }

  function paintGame() {
    const help = HELP[state.lang] || HELP.en;
    document.getElementById("game-help-title").textContent = help.title;
    document.getElementById("game-help-body").innerHTML = helpList(help.playTitle, help.play) + helpList(help.awakeTitle, help.awake);
    document.getElementById("track-line").textContent = t("todayLine") + " " + distanceLabel(track.distanceM) + " · " + meters(track.descentM) + " " + t("down");
    document.getElementById("track-note").textContent = t("trackNote");
    document.getElementById("track-reset").textContent = t("trackReset");
    document.getElementById("pocket-open").textContent = t("pocket");
    if (!document.getElementById("pocket").hidden) {
      document.getElementById("pocket-score").textContent = distanceLabel(track.distanceM) + " · " + meters(track.descentM) + " " + t("down");
    }
    document.getElementById("game-name").placeholder = t("yourName");
    document.getElementById("game-team").placeholder = t("teamName");
    document.getElementById("game-code").placeholder = t("gameCode");
    document.getElementById("game-join").textContent = t("joinGame");
    document.getElementById("game-create").textContent = t("newGame");
    document.getElementById("game-leave").textContent = t("leaveGame");
    document.querySelector('#game-count [value="descent"]').textContent = t("countDescent");
    document.querySelector('#game-count [value="distance"]').textContent = t("countDistance");
    document.querySelector('#game-count [value="both"]').textContent = t("countBoth");
    document.getElementById("game-form").hidden = !!game;
    document.getElementById("game-live").hidden = !game;
    const note = document.getElementById("game-note");
    note.hidden = !gameNote;
    note.textContent = gameNote;
    if (!game) {
      document.getElementById("game-board").textContent = "";
      document.getElementById("game-code-line").textContent = "";
      return;
    }
    document.getElementById("game-code-line").textContent = game.code;
    const count = (gameBoard && gameBoard.count) || "both";
    const me = playerId();
    const teamRows = ((gameBoard && gameBoard.teams) || []).map((row) =>
      `<div class="board-row"><span>${esc(row.name)}</span><span>${esc(scoreText(row, count))}</span></div>`
    ).join("");
    const playerRows = ((gameBoard && gameBoard.players) || []).map((row) =>
      `<div class="board-row${row.id === me ? " me" : ""}"><span>${esc(row.name)}${row.team ? ` · ${esc(row.team)}` : ""}</span><span>${esc(scoreText(row, count))}</span></div>`
    ).join("");
    document.getElementById("game-board").innerHTML =
      (teamRows ? `<div class="board"><h3>${esc(t("teams"))}</h3>${teamRows}</div>` : "") +
      `<div class="board"><h3>${esc(t("skiers"))}</h3>${playerRows}</div>`;
  }

  async function postGame(body) {
    try {
      const response = await fetch("./api/game", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        gameNote = payload.error === "code" ? t("gameMissing") : payload.error === "name" ? t("gameNeedName") : t("noGameServer");
        if (response.status === 404 && body.action === "score") {
          game = null;
          saveGame();
        }
        paintGame();
        return;
      }
      gameNote = "";
      gameBoard = payload;
      if (body.action === "leave") {
        game = null;
        gameBoard = null;
      } else if (body.action === "create" || body.action === "join") {
        game = { code: payload.code, name: body.name, team: body.team || "" };
      }
      saveGame();
      paintGame();
    } catch (error) {
      gameNote = t("noGameServer");
      paintGame();
    }
  }

  function pushScore() {
    if (!game || !game.code) return;
    clearTimeout(scoreTimer);
    scoreTimer = setTimeout(() => {
      postGame({
        action: "score",
        code: game.code,
        playerId: playerId(),
        distanceM: Math.round(track.distanceM),
        descentM: Math.round(track.descentM)
      });
    }, 500);
  }

  document.getElementById("lang").addEventListener("click", () => {
    state.lang = state.lang === "de" ? "en" : "de";
    localStorage.setItem("mundaun-lang", state.lang);
    paint();
    if (detail.open && state.focusId) openDetail(state.focusId, state.menuSide);
  });
  document.getElementById("locate").addEventListener("click", locate);
  let wakeLock = null;
  let pocketHold = null;
  async function holdAwake() {
    if (!("wakeLock" in navigator)) return;
    try {
      wakeLock = await navigator.wakeLock.request("screen");
    } catch (error) {
      wakeLock = null;
    }
  }
  function openPocket() {
    const cover = document.getElementById("pocket");
    cover.hidden = false;
    document.getElementById("pocket-hint").textContent = t("pocketHint");
    document.getElementById("pocket-score").textContent = distanceLabel(track.distanceM) + " · " + meters(track.descentM) + " " + t("down");
    holdAwake();
  }
  function closePocket() {
    clearTimeout(pocketHold);
    pocketHold = null;
    document.getElementById("pocket").hidden = true;
    if (wakeLock) wakeLock.release().catch(() => {});
    wakeLock = null;
  }
  document.getElementById("pocket-open").addEventListener("click", openPocket);
  const cover = document.getElementById("pocket");
  cover.addEventListener("touchstart", (event) => {
    event.preventDefault();
    if (event.touches.length >= 2) {
      clearTimeout(pocketHold);
      document.getElementById("pocket-hint").textContent = t("pocketHold");
      pocketHold = setTimeout(closePocket, 1600);
    }
  }, { passive: false });
  cover.addEventListener("touchend", (event) => {
    event.preventDefault();
    if (event.touches.length < 2) {
      clearTimeout(pocketHold);
      if (!cover.hidden) document.getElementById("pocket-hint").textContent = t("pocketHint");
    }
  }, { passive: false });
  cover.addEventListener("touchmove", (event) => event.preventDefault(), { passive: false });
  cover.addEventListener("contextmenu", (event) => event.preventDefault());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && !document.getElementById("pocket").hidden) holdAwake();
  });
  document.getElementById("track-reset").addEventListener("click", () => {
    track = { day: todayKey(), distanceM: 0, descentM: 0 };
    saveTrack();
    gameNote = "";
    pushScore();
    paintGame();
  });
  document.getElementById("game-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("game-name").value.trim();
    const team = document.getElementById("game-team").value.trim();
    const code = document.getElementById("game-code").value.trim().toUpperCase();
    if (!name) {
      gameNote = t("gameNeedName");
      paintGame();
      return;
    }
    postGame({ action: "join", code, name, team, playerId: playerId() });
  });
  document.getElementById("game-create").addEventListener("click", () => {
    const name = document.getElementById("game-name").value.trim();
    const team = document.getElementById("game-team").value.trim();
    if (!name) {
      gameNote = t("gameNeedName");
      paintGame();
      return;
    }
    postGame({
      action: "create",
      name,
      team,
      count: document.getElementById("game-count").value,
      playerId: playerId()
    });
  });
  document.getElementById("game-leave").addEventListener("click", () => {
    if (!game) return;
    postGame({ action: "leave", code: game.code, playerId: playerId() });
  });
  document.querySelectorAll("[data-pace]").forEach((button) => {
    button.addEventListener("click", () => {
      state.pace = button.dataset.pace;
      localStorage.setItem("mundaun-pace", state.pace);
      paint();
    });
  });
  document.querySelectorAll("nav button").forEach((button) => {
    button.addEventListener("click", () => {
      state.tab = button.dataset.tab;
      paint();
    });
  });
  document.getElementById("meals-only").addEventListener("change", (event) => {
    state.mealsOnly = event.target.checked;
    localStorage.setItem("mundaun-meals", state.mealsOnly ? "1" : "0");
    paint();
  });
  document.getElementById("search").addEventListener("submit", (event) => event.preventDefault());
  document.getElementById("q").addEventListener("input", (event) => {
    state.query = event.target.value;
    paintResults();
  });
  document.querySelectorAll("[data-rank]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rank = button.dataset.rank;
      paint();
    });
  });
  document.getElementById("zoom-in").addEventListener("click", () => zoomBy(0.8));
  document.getElementById("zoom-out").addEventListener("click", () => zoomBy(1.25));
  document.getElementById("fit").addEventListener("click", () => {
    view.moved = false;
    frame();
    paintMap();
  });

  document.body.addEventListener("click", (event) => {
    const preset = event.target.closest("[data-preset]");
    if (preset) {
      view.moved = false;
      usePreset(preset.dataset.preset);
      return;
    }
    const suggest = event.target.closest("[data-suggest]");
    if (suggest) {
      const input = document.getElementById("q");
      input.value = suggest.dataset.suggest;
      state.query = suggest.dataset.suggest;
      state.tab = "hungry";
      paint();
      input.focus();
      return;
    }
    const menu = event.target.closest("[data-menu]");
    if (menu) {
      openDetail(menu.dataset.menu, menu.dataset.side);
      return;
    }
    const focus = event.target.closest("[data-focus]");
    if (focus) {
      state.focusId = focus.dataset.focus;
      state.tab = "map";
      view.moved = false;
      frame();
      paint();
    }
  });

  detail.addEventListener("click", (event) => {
    if (event.target.id === "close-detail") detail.close();
    const tab = event.target.closest(".menu-nav [data-side]");
    if (tab && state.focusId) {
      openDetail(state.focusId, tab.dataset.side);
      const nav = detail.querySelector(".menu-nav");
      if (nav) nav.scrollIntoView({ block: "start" });
    }
  });

  let drag = null;
  svg.addEventListener("pointerdown", (event) => {
    svg.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY, vx: view.x, vy: view.y, moved: false };
  });
  svg.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) drag.moved = true;
    const rect = svg.getBoundingClientRect();
    view.x = drag.vx - (dx / rect.width) * view.w;
    view.y = drag.vy - (dy / rect.height) * view.h;
    if (drag.moved) {
      view.moved = true;
      paintMap();
    }
  });
  svg.addEventListener("pointerup", (event) => {
    const pin = event.target.closest && event.target.closest("[data-pin]");
    if (drag && !drag.moved && pin) openDetail(pin.dataset.pin);
    else if (drag && !drag.moved && adminToken()) dropPin(event);
    drag = null;
  });
  svg.addEventListener("wheel", (event) => {
    event.preventDefault();
    zoomBy(event.deltaY > 0 ? 1.12 : 0.88);
  }, { passive: false });

  function menuKey(placeId, item) {
    const side = item.side ? item.side + "|" : "";
    return placeId + "|" + side + (item.cat || "main") + "|" + item.name;
  }

  function sideLabel(place, item) {
    if (!place || !place.menuSides || !item || !item.side) return "";
    const side = place.menuSides.find((entry) => entry.id === item.side);
    return side ? side[state.lang] : "";
  }

  function menuRows(items) {
    return CATS.map((cat) => {
      const group = items.filter((item) => item.cat === cat);
      if (!group.length) return "";
      return `<h3>${esc(CAT_LABEL[state.lang][cat])}</h3>` + group.map((item) => {
        const badges = [
          item.winter ? `<span class="badge">${esc(t("winter"))}</span>` : "",
          item.veg ? `<span class="badge">${esc(t("veg"))}</span>` : ""
        ].join("");
        const gloss = state.lang === "en" && item.en ? `<span class="gloss">${esc(item.en)}</span>` : "";
        return `<div class="menu-row"><div><strong>${esc(item.name)}</strong>${badges}${gloss}</div><strong>${esc(chf(item.price))}</strong></div>`;
      }).join("");
    }).join("");
  }

  function itemsForSide(place, sideId) {
    const sided = place.menu.some((item) => item.side);
    if (!sided) return place.menu;
    return place.menu.filter((item) => (item.side || "served") === sideId);
  }

  function menuHtml(place, sideId) {
    if (!place.menuSides) return menuRows(place.menu);
    const side = place.menuSides.find((entry) => entry.id === sideId) || place.menuSides[0];
    const items = itemsForSide(place, side.id);
    if (!items.length) return "";
    return `<h2 class="menu-side">${esc(side[state.lang])}</h2>` + menuRows(items);
  }

  function placeIdFromName(name) {
    return name.toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 24);
  }

  function addedPlace(raw) {
    const id = String(raw.id || "");
    const name = String(raw.name || "").trim();
    const lat = Number(raw.lat);
    const lon = Number(raw.lon);
    const alt = Number(raw.alt);
    if (!/^[a-z0-9]{1,40}$/.test(id) || !name) return null;
    if (!(lat >= 46.65 && lat <= 46.82 && lon >= 9.05 && lon <= 9.22 && alt >= 1000 && alt <= 2400)) return null;
    const area = ["Obersaxen", "Mundaun", "Val Lumnezia"].includes(raw.area) ? raw.area : "Obersaxen";
    const phone = String(raw.phone || "").replace(/[^\d+]/g, "").slice(0, 16);
    return {
      id,
      name,
      short: String(raw.short || name).slice(0, 24),
      area,
      lat,
      lon,
      alt,
      showAlt: Math.round(alt),
      restaurant: true,
      kitchen: raw.kitchen !== false,
      phone,
      web: "",
      added: true,
      blurb: { en: "Added in the admin.", de: "Im Admin hinzugefügt." },
      hours: { en: "", de: "" },
      menuNote: { en: "Dishes added in the admin.", de: "Gerichte aus dem Admin." },
      menu: []
    };
  }

  function applyOverrides(data) {
    const prices = (data && data.prices) || {};
    const added = (data && data.added) || {};
    const times = (data && data.times) || {};
    const slopes = Array.isArray(data && data.slopes) ? data.slopes : [];
    const removed = Array.isArray(data && data.removed) ? data.removed : [];
    const extraPlaces = Array.isArray(data && data.places) ? data.places : [];
    for (const id of Object.keys(DATA.places)) {
      if (!ORIGINAL_PLACES[id]) delete DATA.places[id];
    }
    for (const [id, place] of Object.entries(ORIGINAL_PLACES)) {
      DATA.places[id] = JSON.parse(JSON.stringify(place));
    }
    for (const id of removed) {
      if (DATA.places[id] && ORIGINAL_PLACES[id] && ORIGINAL_PLACES[id].restaurant) {
        DATA.places[id].restaurant = false;
        DATA.places[id].removed = true;
      }
    }
    for (const raw of extraPlaces) {
      const place = addedPlace(raw);
      if (place && !ORIGINAL_PLACES[place.id]) DATA.places[place.id] = place;
    }
    if (state.focusId && (!DATA.places[state.focusId] || !DATA.places[state.focusId].restaurant)) state.focusId = null;
    DATA.links.splice(0, DATA.links.length, ...ORIGINAL_LINKS.map((link) => Object.assign({}, link)));
    for (const slope of slopes) {
      const from = String(slope.from || "");
      const to = String(slope.to || "");
      if (!DATA.places[from] || !DATA.places[to] || from === to) continue;
      const entered = Number(slope.length);
      const hasLength = Number.isFinite(entered) && entered > 0;
      let link = DATA.links.find((item) => item.mode === "ski" && ((item.from === from && item.to === to) || (item.from === to && item.to === from)));
      if (!link) {
        link = { from, to, mode: "ski", added: true };
        DATA.links.push(link);
      }
      if (hasLength) {
        link.enteredLength = entered;
        link.slopeLength = entered;
      }
    }
    DATA.lengths = Object.assign({}, (data && data.lengths) || {});
    for (const piste of DATA.pistes || []) {
      if (!piste.from || DATA.lengths[piste.no] == null || DATA.lengths[piste.no] === "") continue;
      const entered = Number(DATA.lengths[piste.no]);
      if (!Number.isFinite(entered)) continue;
      const link = DATA.links.find((item) => item.mode === "ski" && ((item.from === piste.from && item.to === piste.to) || (item.from === piste.to && item.to === piste.from)));
      if (link) link.slopeLength = entered;
    }
    for (const place of Object.values(DATA.places)) {
      if (!place.restaurant) continue;
      const menu = JSON.parse(JSON.stringify(ORIGINAL_MENUS[place.id] || []));
      for (const item of menu) {
        const key = menuKey(place.id, item);
        if (Object.prototype.hasOwnProperty.call(prices, key)) item.price = prices[key];
      }
      for (const item of added[place.id] || []) {
        const copy = Object.assign({}, item);
        const key = menuKey(place.id, copy);
        if (Object.prototype.hasOwnProperty.call(prices, key)) copy.price = prices[key];
        menu.push(copy);
      }
      place.menu = menu;
    }
    for (const link of DATA.links) {
      delete link.upMinutes;
      delete link.downMinutes;
      delete link.downFastMinutes;
      const key = link.mode + "|" + link.from + "|" + link.to;
      const reverse = link.mode + "|" + link.to + "|" + link.from;
      const chosen = Object.prototype.hasOwnProperty.call(times, key) ? key : reverse;
      if (Object.prototype.hasOwnProperty.call(times, chosen)) {
        if (link.mode === "lift") link.upMinutes = times[chosen];
        if (link.mode === "ski") link.downMinutes = times[chosen];
      }
      if (link.mode === "ski") {
        const fastKey = "ski-fast|" + link.from + "|" + link.to;
        const fastReverse = "ski-fast|" + link.to + "|" + link.from;
        const fastChosen = Object.prototype.hasOwnProperty.call(times, fastKey) ? fastKey : fastReverse;
        if (Object.prototype.hasOwnProperty.call(times, fastChosen)) link.downFastMinutes = times[fastChosen];
      }
    }
  }

  async function loadOverrides() {
    try {
      const response = await fetch("./api/overrides", { cache: "no-store" });
      if (!response.ok) return;
      applyOverrides(await response.json());
      paint();
      if (document.getElementById("admin").open) renderAdmin();
    } catch (error) {
      /* Opening the files directly has no save server. */
    }
  }

  function adminToken() {
    return sessionStorage.getItem("mundaun-admin") || "";
  }

  async function adminPost(path, body) {
    let response;
    try {
      response = await fetch(path, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + adminToken()
        },
        body: JSON.stringify(body)
      });
    } catch (error) {
      adminNote = t("noServer");
      renderAdmin();
      return;
    }
    if (response.status === 401 && path !== "/api/login") {
      sessionStorage.removeItem("mundaun-admin");
      adminNote = t("badLogin");
      renderAdmin();
      return;
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      adminNote = path === "/api/login" ? t("badLogin") : t("noServer");
      renderAdmin();
      return;
    }
    if (path === "/api/login") {
      sessionStorage.setItem("mundaun-admin", data.token);
      adminNote = "";
      paintChrome();
      renderAdmin();
      return;
    }
    applyOverrides(data);
    adminNote = t("saved");
    paint();
    renderAdmin();
  }

  function placeLabel(id) {
    const place = DATA.places[id];
    return place ? (place.short || place.name) : id;
  }

  function renderAdmin() {
    const dialog = document.getElementById("admin");
    const token = adminToken();
    let body;
    if (!token) {
      body = `<form id="admin-login" class="stack">
        <h2>${esc(t("adminLogin"))}</h2>
        <label>${esc(t("password"))}<input id="admin-password" type="password" autocomplete="current-password"></label>
        <button class="primary" type="submit">${esc(t("signIn"))}</button>
        ${adminNote ? `<p class="admin-error">${esc(adminNote)}</p>` : ""}
      </form>`;
    } else {
      const openPlaces = restaurants();
      const place = openPlaces.find((item) => item.id === adminPlace) || openPlaces[0] || null;
      if (place) adminPlace = place.id;
      const options = openPlaces.map((item) =>
        `<option value="${esc(item.id)}"${place && item.id === place.id ? " selected" : ""}>${esc(item.name)}</option>`
      ).join("");
      const rows = place ? place.menu.map((item) => `<div class="admin-row">
        <span>${esc(item.name)}${sideLabel(place, item) ? " · " + esc(sideLabel(place, item)) : ""}</span>
        <input type="number" min="0" max="500" step="0.01" inputmode="decimal" value="${item.price == null ? "" : esc(item.price)}" data-price-cat="${esc(item.cat || "main")}" data-price-name="${esc(item.name)}" data-price-side="${esc(item.side || "")}" aria-label="${esc(item.name)}">
        <button type="button" data-save-price="${esc(item.side || "")}|${esc(item.cat || "main")}|${esc(item.name)}">${esc(t("save"))}</button>
      </div>`).join("") : "";
      const timeRow = (link) => {
        const a = DATA.places[link.from];
        const b = DATA.places[link.to];
        if (!a || !b) return "";
        const up = link.mode === "lift";
        const from = up ? (a.alt <= b.alt ? a : b) : (a.alt >= b.alt ? a : b);
        const to = from === a ? b : a;
        const value = up ? link.upMinutes : link.downMinutes;
        const remove = link.added ? `<button type="button" class="ghost" data-remove-slope="${esc(link.from)}|${esc(link.to)}">${esc(t("remove"))}</button>` : "";
        return `<div class="admin-row">
          <span>${esc(placeLabel(from.id))} → ${esc(placeLabel(to.id))}</span>
          <input type="number" min="1" max="180" step="1" inputmode="numeric" value="${value == null ? "" : esc(value)}" data-time-mode="${link.mode}" data-time-from="${esc(link.from)}" data-time-to="${esc(link.to)}" aria-label="${esc(t("minutesLabel"))}">
          <span class="admin-actions"><button type="button" data-save-time="${link.mode}|${esc(link.from)}|${esc(link.to)}">${esc(t("save"))}</button>${remove}</span>
        </div>`;
      };
      const lifts = DATA.links.filter((link) => link.mode === "lift").map(timeRow).join("");
      const timed = new Set();
      const levelName = { easy: t("levelEasy"), medium: t("levelMedium"), hard: t("levelHard") };
      const roundMin = (amount) => amount == null ? "—" : Math.max(1, Math.round(amount)) + " " + t("min");
      const pisteEstimate = (fromId, toId) => {
        const a = DATA.places[fromId];
        const b = DATA.places[toId];
        if (!a || !b) return null;
        const hi = a.alt >= b.alt ? a : b;
        const lo = hi === a ? b : a;
        return Route.estimatedSlopeLength(hi, lo);
      };
      const pisteLine = (row) => {
        const estimate = row.from ? pisteEstimate(row.from, row.to) : null;
        const used = row.saved != null ? row.saved : estimate;
        const easy = used == null ? "—" : roundMin(Route.slopeMinutes(used, "easy"));
        const fast = used == null ? "—" : roundMin(Route.slopeMinutes(used, "fast"));
        const estimated = row.saved == null && estimate != null;
        return `<div class="admin-piste">
          <strong>${esc(row.no || "")}</strong>
          <span class="piste-name">${esc(row.name)}</span>
          ${row.level ? `<em class="level level-${esc(row.level)}">${esc(levelName[row.level] || row.level)}</em>` : "<span></span>"}
          <label class="piste-len"><span>${esc(t("lengthM"))}${estimated ? ` <em>${esc(t("estimated"))}</em>` : ""}</span><input type="number" min="50" max="20000" step="10" inputmode="numeric" data-length value="${row.saved == null ? "" : esc(row.saved)}" placeholder="${estimate == null ? "" : esc(Math.round(estimate))}" aria-label="${esc(t("lengthM"))}"></label>
          <span class="piste-time">${esc(easy)}</span>
          <span class="piste-time">${esc(fast)}</span>
          <span class="admin-actions"><button type="button" ${row.saveAttr}>${esc(t("save"))}</button>${row.remove || ""}</span>
        </div>`;
      };
      const slopes = (DATA.pistes || []).map((piste) => {
        if (piste.from) timed.add([piste.from, piste.to].sort().join("|"));
        const raw = DATA.lengths && DATA.lengths[piste.no];
        const saved = raw == null || raw === "" || !Number.isFinite(Number(raw)) ? null : Number(raw);
        return pisteLine({
          no: piste.no,
          name: piste.name,
          level: piste.level,
          from: piste.from,
          to: piste.to,
          saved,
          saveAttr: `data-save-length="${esc(piste.no)}"`
        });
      }).join("");
      const extraSlopes = DATA.links.filter((link) => link.mode === "ski" && link.added && !timed.has([link.from, link.to].sort().join("|"))).map((link) => {
        const a = DATA.places[link.from];
        const b = DATA.places[link.to];
        if (!a || !b) return "";
        const from = a.alt >= b.alt ? a : b;
        const to = from === a ? b : a;
        return pisteLine({
          name: placeLabel(from.id) + " → " + placeLabel(to.id),
          from: link.from,
          to: link.to,
          saved: link.enteredLength == null ? null : link.enteredLength,
          saveAttr: `data-save-slope="${esc(link.from)}|${esc(link.to)}"`,
          remove: `<button type="button" class="ghost" data-remove-slope="${esc(link.from)}|${esc(link.to)}">${esc(t("remove"))}</button>`
        });
      }).join("");
      const placeOptions = Object.values(DATA.places)
        .filter((item) => !item.removed)
        .sort((a, b) => placeLabel(a.id).localeCompare(placeLabel(b.id), state.lang))
        .map((item) => `<option value="${esc(item.id)}">${esc(placeLabel(item.id))}</option>`)
        .join("");
      const hutRows = openPlaces.map((item) => `<div class="admin-row">
        <span>${esc(item.name)}</span>
        <span></span>
        <button type="button" class="ghost" data-hide-place="${esc(item.id)}" data-added-place="${item.added ? "1" : ""}">${esc(t("remove"))}</button>
      </div>`).join("");
      const hiddenRows = Object.values(DATA.places).filter((item) => item.removed).map((item) => `<div class="admin-row">
        <span>${esc(item.name)}</span>
        <span></span>
        <button type="button" data-restore-place="${esc(item.id)}">${esc(t("restore"))}</button>
      </div>`).join("");
      const note = adminNote ? `<p class="warn">${esc(adminNote)}</p>` : "";
      const hutsPage = `<div class="stack">
        ${note}
        <div>${hutRows || `<p>${esc(t("noHuts"))}</p>`}</div>
        ${hiddenRows ? `<h3>${esc(t("hiddenPlaces"))}</h3><div>${hiddenRows}</div>` : ""}
        <h3>${esc(t("addPlace"))}</h3>
        <form id="admin-place-add" class="stack">
          <input id="place-name" required maxlength="80" placeholder="${esc(t("placeName"))}">
          <select id="place-area">
            <option>Obersaxen</option>
            <option>Mundaun</option>
            <option>Val Lumnezia</option>
          </select>
          <input id="place-lat" required type="number" min="46.65" max="46.82" step="0.0001" inputmode="decimal" placeholder="${esc(t("latitude"))}">
          <input id="place-lon" required type="number" min="9.05" max="9.22" step="0.0001" inputmode="decimal" placeholder="${esc(t("longitude"))}">
          <input id="place-alt" required type="number" min="1000" max="2400" step="1" inputmode="numeric" placeholder="${esc(t("altitude"))}">
          <input id="place-phone" maxlength="20" inputmode="tel" placeholder="${esc(t("phone"))}">
          <label class="check"><input id="place-kitchen" type="checkbox" checked> <span>${esc(t("kitchen"))}</span></label>
          <button class="primary" type="submit">${esc(t("add"))}</button>
        </form>
        <p class="note">${esc(t("placeHint"))}</p>
        ${place ? `<label>${esc(t("menuOf"))}<select id="admin-place">${options}</select></label>` : `<p>${esc(t("noHuts"))}</p>`}
        <div>${rows || `<p>${esc(t("noMenu"))}</p>`}</div>
        <h3>${esc(t("addDish"))}</h3>
        <form id="admin-add" class="stack">
          <input id="new-name" required placeholder="${esc(t("dishName"))}" maxlength="80">
          <input id="new-price" type="number" min="0" max="500" step="0.01" inputmode="decimal" placeholder="${esc(t("price"))}">
          <select id="new-cat">
            <option value="main">${esc(CAT_LABEL[state.lang].main)}</option>
            <option value="side">${esc(CAT_LABEL[state.lang].side)}</option>
            <option value="soup">${esc(CAT_LABEL[state.lang].soup)}</option>
            <option value="drink">${esc(CAT_LABEL[state.lang].drink)}</option>
            <option value="kids">${esc(CAT_LABEL[state.lang].kids)}</option>
            <option value="specialty">${esc(CAT_LABEL[state.lang].specialty)}</option>
          </select>
          ${place && place.menuSides ? `<select id="new-side">${place.menuSides.map((side) => `<option value="${esc(side.id)}">${esc(side[state.lang])}</option>`).join("")}</select>` : ""}
          <button class="primary" type="submit">${esc(t("add"))}</button>
        </form>
      </div>`;
      const liftsPage = `<div class="stack">
        ${note}
        <p class="note">${esc(t("clearTime"))}: ${esc(state.lang === "de" ? "Feld leeren und speichern." : "Clear the field and save.")}</p>
        <div>${lifts}</div>
      </div>`;
      const slopesPage = `<div class="stack">
        ${note}
        <p class="note">${esc(t("pisteSource"))} <a href="https://www.obersaxen-mundaun.ch/de/betriebszeiten-berichte/wintersportbericht?tab=slopes#wintersportbericht" target="_blank" rel="noopener">obersaxen-mundaun.ch</a></p>
        <p class="note">${esc(t("lengthNote"))}</p>
        <div class="piste-table">
          <div class="piste-head"><span></span><span></span><span></span><span></span><span>${esc(t("columnEasy"))}</span><span>${esc(t("columnFast"))}</span><span></span></div>
          ${slopes}${extraSlopes}
        </div>
        <h3>${esc(t("addSlope"))}</h3>
        <form id="admin-slope" class="stack">
          <label>${esc(t("fromPlace"))}<select id="slope-from">${placeOptions}</select></label>
          <label>${esc(t("toPlace"))}<select id="slope-to">${placeOptions}</select></label>
          <input id="slope-length" type="number" min="50" max="20000" step="10" inputmode="numeric" placeholder="${esc(t("lengthM"))}" aria-label="${esc(t("lengthM"))}">
          <button class="primary" type="submit">${esc(t("add"))}</button>
        </form>
      </div>`;
      body = adminPage === "lifts" ? liftsPage : adminPage === "slopes" ? slopesPage : hutsPage;
    }
    const pages = [["huts", t("hutsAdmin")], ["lifts", t("lifts")], ["slopes", t("slopes")]];
    const nav = token ? `<div class="admin-nav" role="tablist">${pages.map(([id, label]) => `<button type="button" role="tab" data-admin-page="${id}" aria-pressed="${adminPage === id ? "true" : "false"}">${esc(label)}</button>`).join("")}</div>` : "";
    const logout = token ? `<button type="button" id="admin-logout">${esc(t("adminOut"))}</button>` : "";
    dialog.innerHTML = `<div class="admin-top"><div class="detail-head"><h2>${esc(t("admin"))}</h2><div class="head-actions">${logout}<button type="button" id="admin-close" aria-label="${esc(t("close"))}">×</button></div></div>${nav}</div><div class="detail-body">${body}</div>`;
    if (!dialog.open) dialog.showModal();
  }

  document.getElementById("admin-open").addEventListener("click", () => {
    adminNote = "";
    renderAdmin();
  });
  document.getElementById("admin").addEventListener("click", (event) => {
    if (event.target.id === "admin-close") document.getElementById("admin").close();
    const pageButton = event.target.closest("[data-admin-page]");
    if (pageButton) {
      adminPage = pageButton.dataset.adminPage;
      adminNote = "";
      renderAdmin();
      return;
    }
    if (event.target.id === "admin-logout") {
      sessionStorage.removeItem("mundaun-admin");
      adminNote = "";
      paintChrome();
      renderAdmin();
    }
    const priceButton = event.target.closest("[data-save-price]");
    if (priceButton) {
      const input = priceButton.parentElement.querySelector("input");
      const rawPrice = priceButton.dataset.savePrice;
      const first = rawPrice.indexOf("|");
      const second = rawPrice.indexOf("|", first + 1);
      const side = rawPrice.slice(0, first);
      const cat = rawPrice.slice(first + 1, second);
      const name = rawPrice.slice(second + 1);
      adminPost("/api/price", {
        placeId: adminPlace,
        side,
        cat,
        name,
        price: input.value === "" ? null : Number(input.value)
      });
    }
    const timeButton = event.target.closest("[data-save-time]");
    if (timeButton) {
      const box = timeButton.closest(".admin-row");
      const [mode, from, to] = timeButton.dataset.saveTime.split("|");
      const input = box.querySelector("input");
      adminPost("/api/time", {
        mode,
        from,
        to,
        minutes: input.value === "" ? null : Number(input.value)
      });
    }
    const lengthButton = event.target.closest("[data-save-length]");
    if (lengthButton) {
      const input = lengthButton.closest(".admin-piste").querySelector("[data-length]");
      adminPost("/api/length", {
        piste: lengthButton.dataset.saveLength,
        length: input.value === "" ? null : Number(input.value)
      });
    }
    const slopeLengthButton = event.target.closest("[data-save-slope]");
    if (slopeLengthButton) {
      const input = slopeLengthButton.closest(".admin-piste").querySelector("[data-length]");
      const [from, to] = slopeLengthButton.dataset.saveSlope.split("|");
      adminPost("/api/slope", {
        from,
        to,
        length: input.value === "" ? null : Number(input.value)
      });
    }
    const removeSlope = event.target.closest("[data-remove-slope]");
    if (removeSlope) {
      const [from, to] = removeSlope.dataset.removeSlope.split("|");
      adminPost("/api/slope", { from, to, remove: true });
    }
    const hidePlace = event.target.closest("[data-hide-place]");
    if (hidePlace) {
      const id = hidePlace.dataset.hidePlace;
      adminPost("/api/place", hidePlace.dataset.addedPlace === "1" ? { id, remove: true } : { id, hide: true });
    }
    const restorePlace = event.target.closest("[data-restore-place]");
    if (restorePlace) adminPost("/api/place", { id: restorePlace.dataset.restorePlace, restore: true });
  });
  document.getElementById("admin").addEventListener("change", (event) => {
    if (event.target.id === "admin-place") {
      adminPlace = event.target.value;
      adminNote = "";
      renderAdmin();
    }
  });
  document.getElementById("admin").addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.target.id === "admin-login") {
      adminPost("/api/login", { password: document.getElementById("admin-password").value });
    }
    if (event.target.id === "admin-add") {
      const name = document.getElementById("new-name").value.trim();
      const priceRaw = document.getElementById("new-price").value;
      const tags = [...new Set(norm(name).split(/[^a-z0-9]+/).filter((word) => word.length > 2).flatMap((word) => WORDS[word] ? [word, WORDS[word]] : [word]))];
      const sideBox = document.getElementById("new-side");
      adminPost("/api/item", {
        placeId: adminPlace,
        name,
        cat: document.getElementById("new-cat").value,
        side: sideBox ? sideBox.value : "",
        price: priceRaw === "" ? null : Number(priceRaw),
        tags
      });
    }
    if (event.target.id === "admin-place-add") {
      const name = document.getElementById("place-name").value.trim();
      const id = placeIdFromName(name);
      const lat = Number(document.getElementById("place-lat").value);
      const lon = Number(document.getElementById("place-lon").value);
      const alt = Number(document.getElementById("place-alt").value);
      if (!id || DATA.places[id]) {
        adminNote = t("placeTaken");
        renderAdmin();
        return;
      }
      if (!(lat >= 46.65 && lat <= 46.82 && lon >= 9.05 && lon <= 9.22 && alt >= 1000 && alt <= 2400)) {
        adminNote = t("placeWhere");
        renderAdmin();
        return;
      }
      adminPost("/api/place", {
        id,
        name,
        area: document.getElementById("place-area").value,
        lat,
        lon,
        alt,
        phone: document.getElementById("place-phone").value,
        kitchen: document.getElementById("place-kitchen").checked
      });
    }
    if (event.target.id === "admin-slope") {
      const from = document.getElementById("slope-from").value;
      const to = document.getElementById("slope-to").value;
      if (from === to) {
        adminNote = t("samePlace");
        renderAdmin();
        return;
      }
      const lengthRaw = document.getElementById("slope-length").value;
      adminPost("/api/slope", {
        from,
        to,
        length: lengthRaw === "" ? null : Number(lengthRaw)
      });
    }
  });

  const saved = localStorage.getItem("mundaun-pin");
  if (saved) {
    try {
      const pin = JSON.parse(saved);
      state.preset = pin.preset || null;
      state.user = { lat: pin.lat, lon: pin.lon, alt: pin.alt, source: pin.source || "preset" };
    } catch (error) {
      localStorage.removeItem("mundaun-pin");
    }
  }

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => {
      if (view.moved) return;
      view.ready = false;
      paintMap();
    }).observe(document.querySelector(".map-wrap"));
  }

  setInterval(() => {
    if (!game || !game.code || state.tab !== "game") return;
    fetch("./api/game?code=" + encodeURIComponent(game.code), { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((board) => {
        if (!board) return;
        gameBoard = board;
        if (state.tab === "game") paintGame();
      })
      .catch(() => {});
  }, 15000);

  paint();
  loadOverrides();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();

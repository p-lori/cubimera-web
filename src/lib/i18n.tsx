import { useSyncExternalStore } from "react";

export type Lang = "hu" | "en";

const hu = {
  meta: { title: "Cubimera — Fotózd le. Kapd meg a pontos térfogatot." },
  a11y: {
    home: "Cubimera — vissza a tetejére",
    openMenu: "Menü megnyitása",
    closeMenu: "Menü bezárása",
    mobileNav: "Mobil navigáció",
    mainNav: "Fő navigáció",
    restart: "Újraindítás",
    solidsTabs: "Testek",
    physicsTabs: "Fizikai törvények",
    switchLang: "Nyelv váltása",
    lightMode: "Világos mód",
    darkMode: "Sötét mód",
  },
  nav: {
    cta: "Értesítést kérek",
    links: [
      { href: "#hogyan", label: "Hogyan működik" },
      { href: "#labor", label: "Labor" },
      { href: "#fizika", label: "Fizika" },
      { href: "#bizonyitek", label: "Bizonyíték" },
      { href: "#kinek", label: "Kinek" },
      { href: "#gyik", label: "GYIK" },
    ],
  },
  hero: {
    eyebrow: "Cubimera · iOS-alkalmazás",
    title: "Fotózd le. Kapd meg a pontos térfogatot.",
    sub: "A Cubimera felismeri a tárgyat a képen, és megadja a térfogatát meg a méreteit — olyan matekkal, ami szól, ha valami nem stimmel.",
    micro: "Ingyenes · iOS 17+ · magyarul",
    fig1: "Henger a képen: r = 2,5 cm, m = 5 cm.",
    figAnswer: "Az app válasza:",
    figValue: "V = 98,2 cm³",
  },
  how: {
    eyebrow: "Hogyan működik",
    tag: "3 LÉPÉS",
    title: "Három lépés, fél perc alatt megvagy.",
    steps: [
      {
        title: "Fotózd le",
        text: "Egy kép a tárgyról. Az app megmondja, mit lát rajta: kocka, henger, gúla — és azt is, mennyire biztos benne.",
        alt: "Fotó mód: fókuszkeret a tárgyon",
      },
      {
        title: "Járd körbe",
        text: "Nyomva tartod a gombot, és körbesétálod. Csak akkor ment képet, ha tényleg mozdultál — így lesz pontos a modell.",
        alt: "3D szken: 12 mentett kép, körbejárási útmutatóval",
      },
      {
        title: "Megkapod a számokat",
        text: "Térfogat, felszín, méretek centiben vagy milliméterben. Ha a szenzor mást mér, mint amit beállítottál, az app szól.",
        alt: "Eredmény: henger, térfogat 98,2 köbcenti",
      },
    ],
  },
  lab: {
    eyebrow: "Labor",
    tag: "6 TEST",
    titleA: "Forgasd meg.",
    titleB: "Mérd meg.",
    intro:
      "Válassz testet, húzd a csúszkákat — a térfogat és a felszín élőben számolódik, ugyanazokkal a képletekkel, mint az appban. A modellt megfoghatod és körbeforgathatod.",
    tabsAria: "Testek",
    hint: "húzd a forgatáshoz",
    volume: "Térfogat",
    surface: "Felszín",
    cm: "cm",
    formula: "V ≈ {V} cm³ · A ≈ {A} cm²",
    names: {
      cube: "Kocka",
      cuboid: "Téglatest",
      cylinder: "Henger",
      pyramid: "Gúla",
      cone: "Kúp",
      sphere: "Gömb",
    },
    params: {
      a: "él a",
      b: "él b",
      c: "él c",
      h: "magasság m",
      r: "sugár r",
      R: "alsó sugár R",
    },
  },
  physics: {
    eyebrow: "Fizika",
    tag: "3 TÖRVÉNY",
    titleA: "A fizika is",
    titleB: "megmérhető.",
    intro:
      "Három törvény, három játék. Állítsd a paramétereket, indítsd el — minden szám valós időben, a valódi képletekből jön.",
    tabs: ["Hajítás", "Inga", "Szabadesés"],
    start: "Indítás",
    pause: "Szünet",
    v0: "kezdősebesség v₀",
    angle: "kilövési szög α",
    len: "fonálhossz l",
    height: "ejtési magasság h",
    time: "idő",
    speed: "sebesség",
    distance: "távolság",
    heightNow: "magasság",
    period: "lengésidő",
    deflection: "kitérés",
    elapsed: "eltelt idő",
    swings: "lengés",
    swingsUnit: "db",
    fallTime: "esési idő",
    impact: "becsapódás",
    instant: "pill. sebesség",
    landed: "Földet ért · {v} m/s",
    formulaFlight: "R = v₀² · sin2α / g = {R} m",
    formulaFlightT: "T = 2v₀ · sinα / g = {T} s · g = 9,81 m/s²",
    formulaPendulum: "T = 2π · √(l / g) = {T} s",
    formulaPendulumNote: "kis kitérésre, csillapítás nélkül · g = 9,81 m/s²",
    formulaFall: "s = ½ · g · t² → t = √(2h / g) = {T} s",
    formulaFallNote: "v = g · t · g = 9,81 m/s² · légellenállás nélkül",
  },
  proof: {
    eyebrow: "Bizonyíték",
    tag: "ELLENŐRZÉS",
    title: "Nem tippel. Ellenőriz.",
    intro:
      "Az app összeveti a beállított méretet a szenzoros méréssel. Ha 15% felett térnek el, nem fogadja el a számokat. Próbáld ki itt — ez a logika fut az appban is.",
    hLabel: "Beállított magasság",
    mLabel: "Szenzoros mérés",
    noMeasure: "0 = még nincs mérés",
    clearBtn: "mérés törlése",
    badBtn: "elrontott mérés",
    devLabel: "Eltérés",
    pillUnique: "✓ Egyértelmű — elfogadva",
    pillUnder: "… Hiányos — mérj rá",
    pillBad: "⚠ Ellentmondó adatok — mérd újra",
    noteUnique: "A két szám összhangban van. Ilyenkor menti el az app a mérést.",
    noteUnder: "Mérés nélkül nincs mit összevetni. Az app ilyenkor megkér: mérj rá a szenzorral.",
    noteBad:
      "Valamelyik adat rossz: rossz testet választottál, vagy bemozdult a mérés. Az app nem találgat tovább.",
  },
  audience: {
    eyebrow: "Kinek szól",
    tag: "3 HELYZET",
    title: "Aki tárgyakkal dolgozik vagy tanul róluk.",
    cases: [
      {
        title: "Térgeometria-házi",
        text: "Lefotózod a testet a padon, és ellenőrzöd a saját számításod, mielőtt beadod a füzetet.",
      },
      {
        title: "Makett és barkácsolás",
        text: "Doboz, henger, cső: anyagmennyiséget számolsz belőle térfogat alapján, nem saccolsz ránézésre.",
      },
      {
        title: "Tanterem",
        text: "Kézzelfogható példa térfogatra: a tanár lefotózza, ami a padon van, és abból lesz a feladat.",
      },
    ],
  },
  faq: {
    eyebrow: "Kérdések",
    tag: "GYIK",
    title: "Amit mindenki megkérdez.",
    items: [
      {
        q: "Mennyire pontos?",
        a: "A méreteket a telefon szenzora méri meg, a térfogatot képlet számolja. Ha a szenzor mást mér, mint amit beállítottál, és 15% felett tér el, az app nem fogadja el az eredményt — újra kell mérni. Vagy stimmel, vagy szól. Köztes állapot nincs.",
      },
      {
        q: "Melyik iPhone kell hozzá?",
        a: "Fotó módban bármelyik iPhone. A 3D körbeszkenneléshez AR-képes telefon kell, ilyen az iPhone 6s és minden újabb. Ha LiDAR van a telefonodban, a szenzoros mérés pontosabb.",
      },
      {
        q: "Mi történik a fotóimmal?",
        a: "A szkenképek a telefonodon maradnak, és csak az utolsó őrződik meg — a többit az app törli. A mentett méréseid a saját fiókodba kerülnek, más nem látja őket.",
      },
      {
        q: "Mennyibe kerül?",
        a: "Ingyenes.",
      },
      {
        q: "Kell hozzá fiók?",
        a: "Igen, egy emailes fiók. Így a méréseid megmaradnak akkor is, ha telefont váltasz.",
      },
    ],
  },
  final: {
    eyebrow: "Feliratkozás",
    tag: "1 LEVÉL",
    title: "Szólsz, ha kész.",
    text: "Iratkozz fel, és egy levelet kapsz, amikor megjelenik az app. Add meg az emailed, a többit a leveleződ intézi.",
    rights: "Cubimera © 2026",
    privacy: "A fotóid a telefonodon maradnak. A mentett méréseid csak a saját fiókodban látszanak.",
    contact: "Kapcsolat:",
  },
  signup: {
    label: "Emailcímed",
    placeholder: "te@sulid.hu",
    button: "Értesíts",
    subject: "Cubimera: értesítést kérek",
    body: "Sziasztok!\n\nÉrtesítsetek, ha megjelenik a Cubimera.\n\nEmailcímem: {email}\n",
    error: "Ez nem néz ki emailcímnek. Nézd át még egyszer.",
    done: "Megnyitottuk a leveleződet egy kész üzenettel. Ha elküldöd, felírtunk — egy levél jön majd, amikor megjelenik az app.",
    note: "Egy levél jön, amikor megjelenik az app. Semmi más, leiratkozás egy kattintással.",
  },
};

export type Strings = typeof hu;

const en: Strings = {
  meta: { title: "Cubimera — Snap it. Get the exact volume." },
  a11y: {
    home: "Cubimera — back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileNav: "Mobile navigation",
    mainNav: "Main navigation",
    restart: "Restart",
    solidsTabs: "Solids",
    physicsTabs: "Laws of physics",
    switchLang: "Switch language",
    lightMode: "Light mode",
    darkMode: "Dark mode",
  },
  nav: {
    cta: "Notify me",
    links: [
      { href: "#hogyan", label: "How it works" },
      { href: "#labor", label: "Lab" },
      { href: "#fizika", label: "Physics" },
      { href: "#bizonyitek", label: "Proof" },
      { href: "#kinek", label: "For whom" },
      { href: "#gyik", label: "FAQ" },
    ],
  },
  hero: {
    eyebrow: "Cubimera · iOS app",
    title: "Snap it. Get the exact volume.",
    sub: "Cubimera recognizes the object in the photo and gives you its volume and dimensions — with math that tells you when something is off.",
    micro: "Free · iOS 17+",
    fig1: "Cylinder in the photo: r = 2.5 cm, h = 5 cm.",
    figAnswer: "The app answers:",
    figValue: "V = 98.2 cm³",
  },
  how: {
    eyebrow: "How it works",
    tag: "3 STEPS",
    title: "Three steps, done in half a minute.",
    steps: [
      {
        title: "Snap it",
        text: "One photo of the object. The app tells you what it sees — cube, cylinder, pyramid — and how sure it is.",
        alt: "Photo mode: focus reticle on the object",
      },
      {
        title: "Walk around it",
        text: "Hold the button and walk around it. It only saves a frame when you actually moved — that is what makes the model exact.",
        alt: "3D scan: 12 saved frames with walkaround guidance",
      },
      {
        title: "Get the numbers",
        text: "Volume, surface, dimensions in cm or mm. If the sensor disagrees with your input, the app says so.",
        alt: "Result: cylinder, volume 98.2 cubic cm",
      },
    ],
  },
  lab: {
    eyebrow: "Lab",
    tag: "6 SOLIDS",
    titleA: "Spin it.",
    titleB: "Measure it.",
    intro:
      "Pick a solid, drag the sliders — volume and surface update live, from the same formulas as the app. You can grab the model and rotate it.",
    tabsAria: "Solids",
    hint: "drag to rotate",
    volume: "Volume",
    surface: "Surface",
    cm: "cm",
    formula: "V ≈ {V} cm³ · A ≈ {A} cm²",
    names: {
      cube: "Cube",
      cuboid: "Cuboid",
      cylinder: "Cylinder",
      pyramid: "Pyramid",
      cone: "Cone",
      sphere: "Sphere",
    },
    params: {
      a: "edge a",
      b: "edge b",
      c: "edge c",
      h: "height m",
      r: "radius r",
      R: "base radius R",
    },
  },
  physics: {
    eyebrow: "Physics",
    tag: "3 LAWS",
    titleA: "Physics you",
    titleB: "can measure.",
    intro:
      "Three laws, three toys. Set the parameters, press start — every number comes live, from the real formulas.",
    tabs: ["Projectile", "Pendulum", "Free fall"],
    start: "Start",
    pause: "Pause",
    v0: "initial speed v₀",
    angle: "launch angle α",
    len: "string length l",
    height: "drop height h",
    time: "time",
    speed: "speed",
    distance: "distance",
    heightNow: "height",
    period: "period",
    deflection: "deflection",
    elapsed: "elapsed",
    swings: "swings",
    swingsUnit: "",
    fallTime: "fall time",
    impact: "impact",
    instant: "speed now",
    landed: "Landed · {v} m/s",
    formulaFlight: "R = v₀² · sin2α / g = {R} m",
    formulaFlightT: "T = 2v₀ · sinα / g = {T} s · g = 9.81 m/s²",
    formulaPendulum: "T = 2π · √(l / g) = {T} s",
    formulaPendulumNote: "small angles, no damping · g = 9.81 m/s²",
    formulaFall: "s = ½ · g · t² → t = √(2h / g) = {T} s",
    formulaFallNote: "v = g · t · g = 9.81 m/s² · no air resistance",
  },
  proof: {
    eyebrow: "Proof",
    tag: "CHECK",
    title: "It doesn't guess. It checks.",
    intro:
      "The app compares your set dimension against the sensor reading. Past 15% deviation, it rejects the numbers. Try it here — this logic runs in the app too.",
    hLabel: "Set height",
    mLabel: "Sensor reading",
    noMeasure: "0 = no reading yet",
    clearBtn: "clear reading",
    badBtn: "bad reading",
    devLabel: "Deviation",
    pillUnique: "✓ Clear — accepted",
    pillUnder: "… Incomplete — take a reading",
    pillBad: "⚠ Contradictory data — remeasure",
    noteUnique: "The two numbers agree. This is when the app saves the measurement.",
    noteUnder: "Nothing to compare yet. The app asks you to take a sensor reading.",
    noteBad:
      "One of the inputs is wrong: you picked the wrong solid, or the reading moved. The app stops guessing here.",
  },
  audience: {
    eyebrow: "For whom",
    tag: "3 CASES",
    title: "For people who work with objects — or learn about them.",
    cases: [
      {
        title: "Geometry homework",
        text: "Photograph the solid on your desk and check your own calculation before you hand it in.",
      },
      {
        title: "Models and DIY",
        text: "Boxes, cylinders, pipes: you compute material needs from volume instead of eyeballing it.",
      },
      {
        title: "Classroom",
        text: "A tangible volume example: the teacher photographs what is on the desk, and that becomes the exercise.",
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    tag: "FAQ",
    title: "What everyone asks.",
    items: [
      {
        q: "How accurate is it?",
        a: "Dimensions come from the phone sensor, volume from a formula. If the sensor disagrees with your input by more than 15%, the app rejects the result — you have to remeasure. It either adds up, or it tells you. There is no in-between.",
      },
      {
        q: "Which iPhone do I need?",
        a: "Any iPhone for photo mode. 3D walkaround scanning needs an AR-capable phone — iPhone 6s and newer qualify. With LiDAR, the sensor reading is more exact.",
      },
      {
        q: "What happens to my photos?",
        a: "Scan frames stay on your phone, and only the last one is kept — the app deletes the rest. Saved measurements go to your own account, nobody else sees them.",
      },
      {
        q: "How much does it cost?",
        a: "Free.",
      },
      {
        q: "Do I need an account?",
        a: "Yes, an email account. That way your measurements survive even if you switch phones.",
      },
    ],
  },
  final: {
    eyebrow: "Signup",
    tag: "1 EMAIL",
    title: "Tell me when it's ready.",
    text: "Sign up and you get one email when the app launches. Enter your address, your mail app handles the rest.",
    rights: "Cubimera © 2026",
    privacy: "Your photos stay on your phone. Saved measurements are visible only in your own account.",
    contact: "Contact:",
  },
  signup: {
    label: "Your email",
    placeholder: "you@school.edu",
    button: "Notify me",
    subject: "Cubimera: notify me",
    body: "Hi!\n\nLet me know when Cubimera launches.\n\nMy email: {email}\n",
    error: "That doesn't look like an email address. Check it once more.",
    done: "We opened your mail app with a ready message. Send it and you're signed up — one email coming when the app launches.",
    note: "One email when the app launches. Nothing else, one-click unsubscribe.",
  },
};

function get(): Lang {
  if (typeof window === "undefined") return "hu";
  return window.localStorage.getItem("cubimera-lang") === "en" ? "en" : "hu";
}

let current: Lang = get();
const listeners = new Set<() => void>();

export function setLang(l: Lang) {
  if (l === current) return;
  current = l;
  document.documentElement.setAttribute("lang", l);
  document.title = STRINGS[l].meta.title;
  try {
    window.localStorage.setItem("cubimera-lang", l);
  } catch {
    /* privát mód: nem perzisztálunk */
  }
  listeners.forEach((fn) => fn());
}

export function useLang(): { lang: Lang; t: Strings; setLang: (l: Lang) => void } {
  const lang = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    },
    () => current,
    (): Lang => "hu",
  );
  return { lang, t: STRINGS[lang], setLang };
}

export const STRINGS: Record<Lang, Strings> = { hu, en };

export function fill(template: string, vars: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

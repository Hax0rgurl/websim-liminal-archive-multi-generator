/* ...existing code... */
const TYPES = ["Horror File", "Backrooms Fragment", "Theory Scroll", "Social Echo", "Lost Record"];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const glitch = () => pick(["▮", "█", "�", "⧗", "⟟", "⟊"]);
const stamp = () => new Date().toISOString().replace("T", " ").replace("Z", " UTC");

function nextType(last) {
  const options = TYPES.filter(t => t !== last);
  return pick(options);
}

function redact(text) {
  const parts = text.split(/\b/);
  for (let i = 0; i < parts.length; i++) {
    if (Math.random() < 0.08 && parts[i].length > 3) {
      parts[i] = "[REDACTED]";
    }
  }
  return parts.join("");
}

function hf() {
  const headers = [
    "Broadcast Interruption Report 3A-Δ",
    "Containment Log: Unit-ORACLE/Glass",
    "Unauthorized Anti-Piracy Screen Capture",
    "VHS Recovery: Channel 7 Nightly"
  ];
  const segs = [
    "[00:" + String(10 + Math.floor(Math.random() * 40)).padStart(2, "0") + "] Signal distortion escalates. Faces appear in static, looking away.",
    "Operator notes: Do NOT address the voice when it uses your first name.",
    "Audio layer contains reversed lullaby. Last two notes replaced with tone at 19kHz.",
    "Frame counter loops at 666 frames. Loop persists after power cycle."
  ];
  return {
    type: "Horror File",
    title: pick(headers),
    body: [
      "Timestamp: " + stamp(),
      "",
      ">> SOURCE: Tower-" + (100 + Math.floor(Math.random() * 900)),
      ">> STATUS: PARTIAL CAPTURE " + glitch() + glitch(),
      "",
      redact(segs.join("\n\n")),
      "",
      "Footer: If you can read this, you are on the wrong frequency.",
      "Checksum: " + (Math.random().toString(16).slice(2, 10)).toUpperCase()
    ].join("\n"),
    meta: "Recovered file | integrity: unstable",
    monospace: true
  };
}

function bf() {
  const level = "Level " + (Math.floor(Math.random() * 999) + 1) + " — " + pick(["Grey Gallery", "Lattice Verge", "Palette Drain", "Quiet Conveyor"]);
  const hazards = [
    "- Acoustic Lag: sounds arrive 4–7 seconds late; use silence to predict impact.",
    "- Linewalkers: entities that patrol chalked boundaries; do not step over faint lines.",
    "- Ceiling hum misguides; follow the hum's absence, not its peak."
  ];
  const survival = [
    "Carry three key types: metal, cardboard, and a word you've forgotten.",
    "If the windows show noon twice, sleep immediately.",
    "Water drips clockwise. Drink only counterclockwise."
  ];
  return {
    type: "Backrooms Fragment",
    title: level,
    body: [
      "Geometry: Endless parallel hallways with mismatched doorframes; floor tiles repeat in primes.",
      "Entry: Stairwell landing that you never remember climbing.",
      "",
      "Hazards:",
      ...hazards,
      "",
      "Entities:",
      "- Archivists-in-Reverse: they take notes on things you haven't done yet.",
      "- The Polite: it knocks for hours; answering makes it rude.",
      "",
      "Survival Notes:",
      ...survival,
      "",
      "Exit: A red " + glitch() + " handset in a blue room. Pick it up only when it's ringing in another room."
    ].join("\n"),
    meta: "Fragment index " + (Math.random().toString(36).slice(2, 6)).toUpperCase(),
    monospace: false
  };
}

function ts() {
  const bullets = [
    "Surface tier: The logo blinks 13 times per minute because the building has 13 floors missing.",
    "Mid tier: The janitor is always in photographs, even before he was hired.",
    "Deep tier: The mascot's shadow doesn't rotate with the sun.",
    "Abyssal: The founder's birthday is the evacuation drill date in three cities.",
    "Forgotten: The elevators stopped at Floor 0 only during lunar eclipses.",
  ];
  return {
    type: "Theory Scroll",
    title: "The Thirteenth Floor That Isn't There",
    body: [
      "Premise: They hid a floor by teaching you how to count wrong.",
      "",
      "Evidence:",
      "- Elevator button panels skip 13, but emergency maps list a service corridor labeled 'M'.",
      "- Lease agreements forbid orange paint; archival footage shows orange on every door.",
      "- Maintenance logs redact entire weeks during 'unreal occupancy'.",
      "",
      "Iceberg Notes:",
      ...bullets.map(b => "• " + redact(b)),
      "",
      "Conclusion: If you never arrive, you are already there. " + glitch() + " " + glitch()
    ].join("\n"),
    meta: "Scroll fragment | compiled " + stamp(),
    monospace: false
  };
}

function se() {
  const posts = [
    {
      title: "[r/TrueOffMyChest] My apartment numbers repeat every 12 doors. Landlord says it's 'for morale'.",
      body: [
        "I thought it was a dumb design thing until I counted the neighbors.",
        "We have three apartments labeled 204. Mail cycles between them like it's a game.",
        "Last night a fourth 204 appeared. The door was warm. I don't think it was installed.",
        "Edit: Landlord replied 'We'll handle it during the Thursday that will occur twice this week.'"
      ]
    },
    {
      title: ">> 4chan /x/: Be me, deliver pizza. Building has no first floor.",
      body: [
        "> be me",
        "> stairs go from B1 to 2, signs say 'floor 1 temporarily nonpresent'",
        "> drop order at 2B",
        "> customer tips with a coin that has my year of death stamped on it",
        "> feelsgoodman " + glitch()
      ]
    },
    {
      title: "The Onion (Parody): Company Announces 'Optional Emergency' To Improve Engagement",
      body: [
        "Executives confirm emergencies will now be user-configurable to reduce panic fatigue.",
        "Beta testers report improved morale after selecting 'crying in the stairwell' between 4–5 PM."
      ]
    }
  ];
  const p = pick(posts);
  return {
    type: "Social Echo",
    title: p.title,
    body: redact(p.body.join("\n\n")),
    meta: "Snapshot cached " + stamp(),
    monospace: false
  };
}

function lr() {
  const timeline = [
    "[1997-06-14] Pilot airs once at 3:23 AM. No listings, no credits.",
    "[1998-10-02] Network denies knowledge; archivist finds partial schedule with 'show about stairs'.",
    "[2003-01-19] Fan tape surfaces; audio replaced by distant breathing and a lullaby that stops before the final note.",
    "[2011-09-07] Building used in show demolished; new lobby has more exits than entrances.",
    "[2022-05-31] Production assistant posts a receipt: '1200 steps, delivered.'"
  ];
  return {
    type: "Lost Record",
    title: "Lost Media: The Staircase That Ends Below",
    body: [
      "Status: Partially recovered " + glitch(),
      "",
      ...timeline,
      "",
      "Article Notes:",
      "- The protagonist never descends; camera does.",
      "- Every rerun reportedly starts on a different step count.",
      "",
      "See also: 'Elevator That Arrives Before You Call' [link removed]"
    ].join("\n"),
    meta: "Archive entry " + (Math.random().toString(36).slice(2, 7)).toUpperCase(),
    monospace: true
  };
}

export function generateArtifact(lastType) {
  const type = nextType(lastType);
  switch (type) {
    case "Horror File": return hf();
    case "Backrooms Fragment": return bf();
    case "Theory Scroll": return ts();
    case "Social Echo": return se();
    case "Lost Record": return lr();
    default: return hf();
  }
}
/* ...existing code... */
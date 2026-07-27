// Korean Vocab Lock Screen Widget
// A Scriptable widget that shows a new useful Korean word each day.
//
// Works on the iOS Lock Screen (accessoryRectangular / accessoryInline /
// accessoryCircular) and on the Home Screen (small / medium).
//
// Setup instructions are in the repo README.
// -----------------------------------------------------------------------------

// URL to the vocab list. Point this at wherever vocab.json lives (raw GitHub).
// Defaults to the `main` branch of this repo.
const VOCAB_URL =
  "https://raw.githubusercontent.com/flodyssey/spicy_page_test/main/vocab.json";

// Offline fallback — used if the network is unavailable and nothing is cached.
const FALLBACK = [
  { hangul: "안녕하세요", romanization: "annyeonghaseyo", meaning: "hello (polite)", pos: "phrase", example: "안녕하세요, 만나서 반가워요.", example_en: "Hello, nice to meet you." },
  { hangul: "감사합니다", romanization: "gamsahamnida", meaning: "thank you", pos: "phrase", example: "도와주셔서 감사합니다.", example_en: "Thank you for helping me." },
  { hangul: "사랑", romanization: "sarang", meaning: "love", pos: "noun", example: "가족의 사랑은 소중해요.", example_en: "A family's love is precious." },
  { hangul: "물", romanization: "mul", meaning: "water", pos: "noun", example: "물 한 잔 주세요.", example_en: "Please give me a glass of water." },
  { hangul: "친구", romanization: "chingu", meaning: "friend", pos: "noun", example: "친구랑 영화를 봤어요.", example_en: "I watched a movie with a friend." },
  { hangul: "오늘", romanization: "oneul", meaning: "today", pos: "noun", example: "오늘 날씨가 좋아요.", example_en: "The weather is nice today." },
  { hangul: "행복", romanization: "haengbok", meaning: "happiness", pos: "noun", example: "작은 행복이 중요해요.", example_en: "Small happiness matters." },
];

// ---- Load vocab (network → cache → fallback) --------------------------------

async function loadVocab() {
  const fm = FileManager.local();
  const cachePath = fm.joinPath(fm.cacheDirectory(), "korean-vocab-cache.json");

  try {
    const req = new Request(VOCAB_URL);
    req.timeoutInterval = 8;
    const data = await req.loadJSON();
    if (Array.isArray(data) && data.length > 0) {
      try { fm.writeString(cachePath, JSON.stringify(data)); } catch (e) {}
      return data;
    }
  } catch (e) {
    // fall through to cache
  }

  try {
    if (fm.fileExists(cachePath)) {
      const cached = JSON.parse(fm.readString(cachePath));
      if (Array.isArray(cached) && cached.length > 0) return cached;
    }
  } catch (e) {}

  return FALLBACK;
}

// Deterministic "word of the day" — advances by one every day, wraps around.
function wordOfTheDay(list) {
  const dayIndex = Math.floor(Date.now() / 86400000);
  return list[((dayIndex % list.length) + list.length) % list.length];
}

// ---- Rendering --------------------------------------------------------------

function isAccessory(family) {
  return (
    family === "accessoryRectangular" ||
    family === "accessoryInline" ||
    family === "accessoryCircular"
  );
}

function buildWidget(word, family) {
  const w = new ListWidget();

  if (isAccessory(family)) {
    // Lock Screen: monochrome, compact. The system tints the text.
    if (family === "accessoryInline") {
      w.addText(`${word.hangul} · ${word.meaning}`);
      return w;
    }
    if (family === "accessoryCircular") {
      w.addSpacer();
      const h = w.addText(word.hangul);
      h.font = Font.boldSystemFont(16);
      h.centerAlignText();
      h.minimumScaleFactor = 0.5;
      w.addSpacer();
      return w;
    }
    // accessoryRectangular
    const hangul = w.addText(word.hangul);
    hangul.font = Font.boldSystemFont(17);
    hangul.minimumScaleFactor = 0.6;
    const rom = w.addText(word.romanization);
    rom.font = Font.systemFont(11);
    const meaning = w.addText(word.meaning);
    meaning.font = Font.mediumSystemFont(12);
    meaning.minimumScaleFactor = 0.7;
    return w;
  }

  // Home Screen: full color card.
  const bg = new LinearGradient();
  bg.colors = [new Color("#1e3a8a"), new Color("#3b0764")];
  bg.locations = [0, 1];
  w.backgroundGradient = bg;
  w.setPadding(14, 16, 14, 16);

  const label = w.addText("KOREAN WORD OF THE DAY");
  label.font = Font.semiboldSystemFont(9);
  label.textColor = new Color("#a5b4fc");
  label.textOpacity = 0.9;

  w.addSpacer(6);

  const hangul = w.addText(word.hangul);
  hangul.font = Font.boldSystemFont(family === "medium" ? 34 : 30);
  hangul.textColor = Color.white();
  hangul.minimumScaleFactor = 0.5;

  const rom = w.addText(word.romanization);
  rom.font = Font.systemFont(13);
  rom.textColor = new Color("#c7d2fe");

  w.addSpacer(4);

  const meaning = w.addText(word.meaning);
  meaning.font = Font.mediumSystemFont(15);
  meaning.textColor = Color.white();
  meaning.minimumScaleFactor = 0.7;

  if (family === "medium" && word.example) {
    w.addSpacer(6);
    const ex = w.addText(word.example);
    ex.font = Font.systemFont(12);
    ex.textColor = new Color("#e0e7ff");
    ex.minimumScaleFactor = 0.7;
    ex.lineLimit = 1;
    const exEn = w.addText(word.example_en || "");
    exEn.font = Font.italicSystemFont(11);
    exEn.textColor = new Color("#c7d2fe");
    exEn.lineLimit = 1;
  }

  w.addSpacer();
  return w;
}

// ---- Main -------------------------------------------------------------------

const vocab = await loadVocab();
const word = wordOfTheDay(vocab);
const family = config.widgetFamily || "accessoryRectangular";
const widget = buildWidget(word, family);

// Refresh roughly once an hour so the day rolls over promptly around midnight.
widget.refreshAfterDate = new Date(Date.now() + 60 * 60 * 1000);

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  // Tapped/run inside the app — preview a medium card so you can see it.
  const preview = buildWidget(word, "medium");
  await preview.presentMedium();
}

Script.complete();

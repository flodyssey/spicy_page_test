# Korean Vocab Lock Screen 🇰🇷

A tiny app that shows a **new, useful Korean vocabulary word every day** on your
iPhone **Lock Screen** (and Home Screen). It rotates automatically — a different
word each day — with the Hangul, romanization, and English meaning.

No Mac, no Xcode, no Apple Developer account. It runs inside the free
[**Scriptable**](https://scriptable.app) app.

<img width="180" alt="preview" src="https://img.shields.io/badge/lock%20screen-widget-1e3a8a?style=for-the-badge">

---

## What's in here

| File | Purpose |
|------|---------|
| `korean-vocab-widget.js` | The Scriptable widget script (the "app"). |
| `vocab.json` | The word list (79 everyday words). Edit/add freely. |

The widget fetches `vocab.json` from this repo, caches it on your phone, and
shows the **word of the day**. Because it fetches from GitHub, you can add words
to `vocab.json` and the widget updates itself — no need to re-paste anything.

---

## Setup (about 3 minutes)

### 1. Install Scriptable
Get **Scriptable** from the App Store (free): https://scriptable.app

### 2. Add the script
1. Open Scriptable and tap the **➕** in the top-right.
2. Delete the placeholder code.
3. Open [`korean-vocab-widget.js`](./korean-vocab-widget.js), copy **all** of it,
   and paste it in.
4. Tap the settings icon (bottom bar) → rename it to **Korean Vocab**, then
   **Done**.

> Tip: tap the ▶️ play button once to preview the card and confirm it works.

### 3. Add it to your Lock Screen
1. Lock your phone, then **long-press the Lock Screen** → **Customize** →
   **Lock Screen**.
2. Tap the widget area (below the time) → **Add Widgets**.
3. Scroll to **Scriptable** and pick a shape:
   - **Rectangular** (recommended) — shows Hangul + romanization + meaning.
   - **Inline** (the thin strip above the clock) — shows `word · meaning`.
   - **Circular** — shows just the Hangul.
4. Tap the placed widget → choose **Script: Korean Vocab**.
5. **Done** → **Set as Wallpaper Pair**.

### (Optional) Home Screen widget
Long-press the Home Screen → **➕** → **Scriptable** → choose **Small** or
**Medium** → add it → long-press the placed widget → **Edit Widget** → pick the
**Korean Vocab** script. The Medium size also shows an example sentence.

---

## How the "word of the day" works

The word is chosen deterministically from the number of days since the Unix
epoch, so:
- Everyone sees the **same word on the same day**.
- It **advances by one each day** and wraps around when it reaches the end of the
  list.

iOS refreshes Lock Screen widgets on its own schedule; the script asks for an
hourly refresh so the word rolls over promptly after midnight.

---

## Customizing the words

Edit `vocab.json`. Each entry looks like:

```json
{
  "hangul": "행복",
  "romanization": "haengbok",
  "meaning": "happiness",
  "pos": "noun",
  "example": "작은 행복이 중요해요.",
  "example_en": "Small happiness matters."
}
```

Commit your changes and the widget picks them up (after its cache refreshes).

If you fork this repo or move `vocab.json`, update the `VOCAB_URL` constant at
the top of `korean-vocab-widget.js` to point at your own raw file. The script
falls back to a small built-in list and an on-device cache if it can't reach the
network, so it keeps working offline.

---

## Ideas / roadmap

- Tap-through to a dictionary (e.g. open Naver/Papago for the current word).
- Difficulty levels (beginner → advanced word packs).
- Audio pronunciation via a Shortcuts hand-off.

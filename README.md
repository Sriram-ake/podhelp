# PodHelp v3.0

**The live terminology companion for YouTube videos and podcasts — works with *and* without captions.**

![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4f46e5?style=flat-square)
![Version](https://img.shields.io/github/v/release/Sriram-ake/podhelp?include_prereleases&style=flat-square&label=version)
![Stars](https://img.shields.io/github/stars/Sriram-ake/podhelp?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-fbbf24?style=flat-square)
![Zero API Key](https://img.shields.io/badge/API%20Keys-None%20Required-6366f1?style=flat-square)

PodHelp floats a sleek, obsidian glass card beside any YouTube video or web podcast player. As speakers talk, PodHelp filters out everyday fluff using a **Complexity Scorer (0–100)**, isolates genuinely **heavy terminology, jargon, and acronyms**, translates them into **simple everyday English**, and saves every term — along with the exact sentence you heard — into your personal dictionary inside the extension.

---

## Key Features

- **Works WITH & WITHOUT Captions**
  - **Caption Mode (`CC`)** — Instantly watches YouTube captions, HTML5 `<video>`/`<audio>` text tracks, and podcast subtitle containers. Includes a one-click **Turn on CC** helper on YouTube.
  - **Live Voice Mode (`🎙 Voice`)** — Uses Chrome's built-in Web Speech API so you can listen & translate **even on podcasts or videos with NO captions at all**.
  - **Highlight or Type Anytime** — Select any word on a webpage or type into the search bar for an instant explanation.
- **No Simple Fluff — Complexity Scorer (0–100)**
  - Ignores everyday words and casual adverbs (`actually`, `basically`, `completely`, etc.).
  - Scores length, Greek/Latin academic roots (`neuro-`, `epistem-`, `macro-`, `hegemon-`, `amortiz-`), technical suffixes (`-ology`, `-nomics`, `-cracy`, `-ization`, `-osis`), and ALL-CAPS acronyms (`EBITDA`, `CPI`, `ESG`, `ROI`, `LLM`, `RAG`).
  - Switch thresholds anytime: **Heavy Only** (default), **Elite** (ultra-tough terms only), or **Broad**.
- **3-Tier Simple-Language Translation**
  1. Built-in starter dictionary (`dictionary/terms.json` — **235+** curated podcast terms)
  2. Live lookup chain: `dictionaryapi.dev` → **Wiktionary REST** → **Wikipedia 1-sentence summary**
  3. Automatically simplifies formal definitions and saves them permanently to your local dictionary.
- **Elite Spatial-Glass UI**
  - Isolated Shadow DOM overlay (never breaks YouTube or Spotify styles).
  - Phonetic pronunciation + **🔊 Speak aloud** button.
  - Draggable header, collapsible corner pill, live amber-highlighted **"Hearing now"** ticker, and clickable session history chips.
  - Export your personal dictionary anytime as `podhelp-dictionary.json`.

---

## How It Works

```
  [ YouTube / Podcast ]
     ├── CC Captions ────────┐
     ├── Live Voice (Mic) ───┼──► Complexity Scorer (0–100) ──► Heavy Terms Only
     └── Text Highlight ─────┘                                         │
                                                                       ▼
                                   Built-in Dict (235+) ─► Dictionary API ─► Wiktionary ─► Wikipedia
                                                                       │
                                                                       ▼
                                      Floating Glass Side Card  +  Local Saved Dictionary (JSON Export)
```

---

## Installation (Chrome / Edge / Brave)

1. Clone this repository or download `podhelp-extension.zip` from [Releases](https://github.com/Sriram-ake/podhelp/releases):
   ```bash
   git clone https://github.com/Sriram-ake/podhelp.git
   ```
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Pin **PodHelp** from the extensions menu.
6. Open any YouTube video or podcast, click **PodHelp**, and flip it **ON** — or press **🎙 Voice** if the video has no captions.

---

## Project Structure

```
podhelp/
├── manifest.json            # Chrome Extension Manifest V3 (v3.0.0)
├── background.js            # Service worker: 3-tier translator, auto-injection & storage
├── dictionary/
│   └── terms.json           # 235+ curated heavy podcast/YouTube terms in plain English
├── content/
│   ├── content.js           # Shadow DOM overlay, CC + Voice modes, Complexity Scorer
│   └── overlay.css          # Spatial-glass side popup styling
├── popup/
│   ├── popup.html           # Dashboard popup & dictionary manager
│   ├── popup.css            # Obsidian glass dashboard styling
│   └── popup.js             # Controls, threshold filter, search, custom terms & export
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── LICENSE                  # MIT License
├── TODO.md                  # Roadmap & publishing checklist
├── .gitignore               # Git ignore rules
└── README.md
```

---

## Roadmap

See [TODO.md](TODO.md) for the upcoming checklist, testing notes, and v3.x / v4.0 feature ideas.

## License

Released under the [MIT License](LICENSE) by [@Sriram-ake](https://github.com/Sriram-ake).

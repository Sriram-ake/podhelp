<div align="center">

# PodHelp

**Understand heavy words in podcasts and YouTube videos — live, in simple English.**

[![Chrome Extension](https://img.shields.io/badge/Chrome-Manifest%20V3-34d399?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/Sriram-ake/podhelp)
[![Version](https://img.shields.io/badge/Version-3.1.0-f5b942?style=for-the-badge)](https://github.com/Sriram-ake/podhelp/releases)
[![API Keys](https://img.shields.io/badge/API%20Keys-Not%20Required-1f2937?style=for-the-badge)](#-how-it-works)
[![License: MIT](https://img.shields.io/badge/License-MIT-6b7280?style=for-the-badge)](LICENSE)

</div>

---

## What is PodHelp?

When you watch a podcast, interview, or educational video on YouTube, speakers often drop complex words or acronyms (`epistemology`, `amortization`, `EBITDA`, `paradigm shift`) and keep moving.

**PodHelp** sits quietly beside your video as a sleek glass card. Whenever a heavy term is spoken, PodHelp instantly shows its **plain, everyday meaning** — and saves it to your personal dictionary so you can review it later.

> **No fluff.** Everyday words like `actually`, `basically`, and `important` are ignored. Only genuinely tough terminology, academic jargon, and acronyms pop up.

---

## Features

| Feature | What it does for you |
| :--- | :--- |
| **Live CC Mode** | Reads YouTube captions, HTML5 `<video>`/`<audio>` text tracks, and podcast subtitle containers automatically. |
| **Live Mic Mode** | Uses your browser’s built-in Speech Recognition to listen **even when a video has no captions**. |
| **Seamless CC + Mic** | Captions and Mic work together at the same time — turning on the mic never pauses captions. |
| **Fullscreen Focus HUD** | Automatically minimizes the big panel when you enter fullscreen. When a heavy word appears, a compact card slides into the bottom-right corner and fades away after 7 seconds. |
| **Complexity Filter (0–100)** | Switch anytime between **Heavy Only** (default), **Elite** (ultra-tough terms only), or **Broad**. |
| **3-Tier Simple Translation** | Checks the built-in **235+ term dictionary**, then **Dictionary API**, **Wiktionary**, and **Wikipedia** — and simplifies the definition into easy English. |
| **Highlight or Search Anytime** | Highlight any word on a webpage or type into the search bar for an instant explanation. |
| **Personal Dictionary & Export** | Automatically saves every detected word along with the sentence you heard. Export everything as `podhelp-dictionary.json` anytime. |
| **Clean Obsidian Glass UI** | Isolated Shadow DOM overlay (won’t break YouTube/Spotify layouts), draggable header with saved position, pronounce & copy buttons, and `Esc` to minimize. |

---

## How It Works

```text
  YouTube / Podcast / Any Webpage
     ├── CC Captions ────────┐
     ├── Start Mic (Voice) ──┼──► Complexity Scorer (0–100) ──► Filters out simple words
     └── Highlight / Search ─┘                                          │
                                                                        ▼
                                   Built-in (235+) ─► Dictionary API ─► Wiktionary ─► Wikipedia
                                                                        │
                                                                        ▼
                          Floating Side Card  /  Fullscreen Compact HUD  +  Saved Dictionary
```

### Quick Guide: Which Mode Should I Use?

| Situation | Best Mode |
| :--- | :--- |
| Video has captions (`CC`) | **CC Live** — works silently with no microphone needed |
| Video has **no** captions | **Start Mic** — listens through your microphone live |
| You want maximum coverage | **CC + Mic** — both run smoothly together |
| Watching in **Fullscreen** | Automatic — big panel collapses into a tiny pill and only shows a compact popup when a heavy term is heard |
| Just want to look up one word | **Highlight** it on the page or **type** it in the search box |

---

## Installation (Chrome / Edge / Brave)

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/Sriram-ake/podhelp.git
   ```
2. Open **`chrome://extensions`** in your browser.
3. Turn on **Developer mode** (top-right corner).
4. Click **Load unpacked** and select the `podhelp` folder (the one containing `manifest.json`).
5. Pin **PodHelp** to your toolbar for quick access.

### Updating Later
When you pull or download a newer version, just go to `chrome://extensions` and click **Reload (`↻`)** on PodHelp — this keeps all your saved words and settings.

---

## Controls at a Glance

- **Toolbar Popup** — Master ON/OFF switch, **Start Mic / Stop Mic** button, **Preview** button, filter level (`Heavy Only` / `Elite` / `Broad`), custom word creator, and JSON export.
- **Floating Side Card** — Drag by the header to place it anywhere (position is remembered), click **`–`** or press **`Esc`** to minimize into a corner pill, or click **`Copy`**, **`Listen`**, or **`+ Save`**.
- **Fullscreen Mode** — Enters automatically on YouTube/video fullscreen; hover over a popup card to pause its 7-second auto-hide timer.

---

## Project Structure

```text
podhelp/
├── manifest.json            # Chrome Extension Manifest V3 (v3.1.0)
├── background.js            # Service worker: 3-tier lookup, auto-injection & storage
├── dictionary/
│   └── terms.json           # 235+ curated heavy terms in plain English
├── content/
│   ├── content.js           # Shadow DOM overlay, CC + Mic engine, Fullscreen HUD & scorer
│   └── overlay.css          # Obsidian-glass side card & compact HUD styling
├── popup/
│   ├── popup.html           # Extension dashboard & dictionary manager
│   ├── popup.css            # Matching obsidian-glass dashboard styling
│   └── popup.js             # Controls, live Mic status sync, search, custom terms & export
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── LICENSE                  # MIT License
├── TODO.md                  # Roadmap & ideas
└── README.md
```

---

## Privacy

- All saved terms, custom entries, and UI preferences stay **locally in your browser** (`chrome.storage.local`).
- No accounts, no tracking, and **no API keys** required.
- Microphone audio is processed only by your browser’s built-in Speech Recognition when you explicitly press **Start Mic**.

---

## Roadmap

See [TODO.md](TODO.md) for upcoming features — including direct tab audio capture (`chrome.tabCapture`), dictionary import, flashcard review, and multi-language simple meanings.

## License

Released under the [MIT License](LICENSE) by [@Sriram-ake](https://github.com/Sriram-ake).

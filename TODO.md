# PodHelp — TODO & Roadmap

A clear checklist for publishing and evolving **PodHelp** (`Sriram-ake/podhelp`).

---

## Publish to GitHub
- [ ] Create the repository `podhelp` under [`Sriram-ake`](https://github.com/Sriram-ake) on GitHub
- [ ] Push local `main` branch (`git push -u origin main`)
- [ ] Create a **v3.0.0 Release** on GitHub and attach `podhelp-extension.zip`
- [ ] Add GitHub repository topics: `chrome-extension`, `manifest-v3`, `podcast`, `youtube`, `vocabulary`, `dictionary`, `speech-recognition`
- [ ] Add 2–3 screenshots/GIFs of the floating side card & toolbar dashboard to `README.md`

---

## Testing & Polish
- [ ] Test **CC Mode** on captioned YouTube videos (verify auto-detection & amber highlighting)
- [ ] Test **Voice Mode** (`🎙 Voice`) on a podcast/video with **no captions**
- [ ] Test **Filter** levels (`Heavy Only`, `Elite`, `Broad`) and fine-tune `BASIC_WORDS` if any common word slips through
- [ ] Test **Export JSON** and verify `podhelp-dictionary.json` opens cleanly

---

## Future Ideas (v3.x / v4.0)
- [ ] **System Tab Audio Capture** (`chrome.tabCapture`) so Voice Mode reads tab audio directly even when wearing headphones
- [ ] **Import Dictionary JSON** button alongside Export so users can restore or share custom word packs
- [ ] **Spaced-Repetition Review Mode** — quick flashcard quiz inside the popup for your saved heavy terms
- [ ] **Multi-language Simple Translations** — optionally translate heavy English terms into Hindi, Telugu, Tamil, Spanish, etc.
- [ ] **Keyboard Shortcut** (e.g. `Alt+P`) to toggle the floating side card instantaneously
- [ ] **Chrome Web Store Packaging** — store promo tiles and privacy policy page

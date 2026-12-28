# Privacy Policy — PodHelp

**Last updated:** December 28, 2026

PodHelp (“the extension”) is designed to help users understand complex terminology in YouTube videos, podcasts, and web pages. Your privacy is important, and PodHelp is built to run locally with no accounts, no analytics, and no tracking.

## Data Storage
- **Local only:** Saved terms, custom vocabulary entries, difficulty filter settings, and overlay position preferences are stored exclusively in your browser using `chrome.storage.local`.
- **No external accounts or cloud sync:** PodHelp does not collect names, email addresses, browsing history, or personal identifiers.

## Network Requests
When a term is not found in the built-in offline dictionary (`dictionary/terms.json`), PodHelp may send **only the single word or short phrase being looked up** to:
- `https://api.dictionaryapi.dev` (Dictionary API)
- `https://en.wiktionary.org` (Wiktionary REST API)
- `https://en.wikipedia.org` (Wikipedia REST API)

No page URLs, video titles, full transcripts, or personal data are transmitted to these services.

## Microphone Access (Optional)
- Live Mic mode uses your browser’s built-in **Web Speech API** (`SpeechRecognition`) **only when you explicitly click “Start Mic”**.
- You can stop microphone listening at any time by clicking **“Stop Mic”** or turning PodHelp off.
- PodHelp does not record, store, or upload audio files.

## Data Sharing & Selling
- PodHelp does **not** sell, rent, or transfer user data to third parties or data brokers.
- PodHelp does **not** use user data for advertising, profiling, or creditworthiness.

## Changes & Contact
If this policy is updated, changes will be posted in this repository. For questions or feedback, open an issue at:
https://github.com/Sriram-ake/podhelp/issues

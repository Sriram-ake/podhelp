// PodHelp v2.0 Background Service Worker (Manifest V3)

let builtInCache = null;
const notFoundCache = new Map(); // key -> timestamp

async function loadBuiltInDictionary() {
  if (builtInCache) return builtInCache;
  try {
    const url = chrome.runtime.getURL("dictionary/terms.json");
    const res = await fetch(url);
    const data = await res.json();
    const map = {};
    for (const entry of data.terms || []) {
      map[entry.term.toLowerCase().trim()] = {
        term: entry.term,
        category: entry.category || "General",
        meaning: entry.meaning,
        example: entry.example || "",
        source: "built-in"
      };
    }
    builtInCache = map;
    return map;
  } catch (err) {
    console.error("[PodHelp] Failed to load built-in dictionary:", err);
    return {};
  }
}

async function getStorage(keys) {
  return chrome.storage.local.get(keys);
}

async function updateBadge(enabled) {
  try {
    if (enabled) {
      await chrome.action.setBadgeText({ text: "ON" });
      await chrome.action.setBadgeBackgroundColor({ color: "#10b981" });
    } else {
      await chrome.action.setBadgeText({ text: "" });
    }
  } catch (_) {}
}

chrome.runtime.onInstalled.addListener(async () => {
  const existing = await getStorage(["enabled", "autoLookup", "difficulty", "savedTerms", "customTerms"]);
  const updates = {};
  if (typeof existing.enabled !== "boolean") updates.enabled = false;
  if (typeof existing.autoLookup !== "boolean") updates.autoLookup = true;
  if (!existing.difficulty) updates.difficulty = "heavy";
  if (!existing.savedTerms) updates.savedTerms = {};
  if (!existing.customTerms) updates.customTerms = {};
  if (Object.keys(updates).length > 0) {
    await chrome.storage.local.set(updates);
  }
  await loadBuiltInDictionary();
  await updateBadge(Boolean(existing.enabled));
});

chrome.runtime.onStartup.addListener(async () => {
  const { enabled } = await getStorage(["enabled"]);
  await updateBadge(Boolean(enabled));
});

// Simplify formal dictionary definitions into plain, easy-to-scan English
function simplifyDefinition(raw) {
  if (!raw) return "";
  let text = String(raw)
    .replace(/\s+/g, " ")
    .replace(/\([^)]{0,40}\b(archaic|obsolete|rare|dated|formal|informal|literary|chiefly|usually|especially)\b[^)]{0,40}\)/gi, "")
    .replace(/^To\s+/i, "To ")
    .replace(/\s*;\s*[^.;]{18,}$/, "") // drop trailing secondary clauses
    .trim();

  // Keep it concise and easy to read while listening
  if (text.length > 165) {
    const firstSentence = text.split(/(?<=[.!?])\s+/)[0];
    if (firstSentence && firstSentence.length >= 25 && firstSentence.length <= 165) {
      text = firstSentence;
    } else {
      text = text.slice(0, 160).replace(/\s+\S*$/, "") + "…";
    }
  }
  return text.trim();
}

function firstClearSentence(paragraph) {
  if (!paragraph) return "";
  const clean = String(paragraph).replace(/\s+/g, " ").trim();
  const sentences = clean.split(/(?<=[.!?])\s+/);
  let out = sentences[0] || clean;
  if (out.length < 40 && sentences[1]) {
    out = `${out} ${sentences[1]}`;
  }
  if (out.length > 190) {
    out = out.slice(0, 185).replace(/\s+\S*$/, "") + "…";
  }
  return out;
}

async function fetchFromDictionaryApi(word) {
  const clean = word.toLowerCase().replace(/[^a-z-]/g, "").trim();
  if (!clean || clean.length < 3) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`, {
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json) || !json[0]) return null;

    const first = json[0];
    const meanings = first.meanings || [];

    // Pick the clearest, most readable modern definition (preferring shorter plain ones)
    let best = null;
    for (const block of meanings) {
      for (const def of block.definitions || []) {
        const text = (def && def.definition) || "";
        if (!text || /\b(obsolete|archaic|spelling of|plural of|past tense of)\b/i.test(text)) continue;
        const score = Math.abs(text.length - 75);
        if (!best || score < best.score) {
          best = {
            partOfSpeech: block.partOfSpeech || "",
            definition: text,
            example: def.example || "",
            score
          };
        }
      }
    }

    if (!best) return null;
    const simple = simplifyDefinition(best.definition);
    if (!simple) return null;

    const tag = best.partOfSpeech ? `(${best.partOfSpeech}) ` : "";
    const phonetic = first.phonetic || ((first.phonetics || []).find((p) => p && p.text) || {}).text || "";
    return {
      term: first.word || clean,
      phonetic,
      category: "Simple Translation",
      meaning: `${tag}${simple}`,
      example: best.example || "",
      source: "api"
    };
  } catch (_) {
    return null;
  }
}

async function fetchFromWikipediaSummary(term) {
  const clean = term.trim().replace(/\s+/g, "_");
  if (!clean || clean.length < 2) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(clean)}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" }
    });
    clearTimeout(timeout);

    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.type === "disambiguation" || !data.extract) return null;

    const simple = firstClearSentence(data.extract);
    if (!simple || simple.length < 20) return null;

    return {
      term: data.title || term,
      category: data.description ? data.description.slice(0, 26) : "Concept",
      meaning: simple,
      example: "",
      source: "wiki"
    };
  } catch (_) {
    return null;
  }
}

async function fetchFromWiktionary(word) {
  const clean = word.toLowerCase().replace(/[^a-z-]/g, "").trim();
  if (!clean || clean.length < 3) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(clean)}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" }
    });
    clearTimeout(timeout);

    if (!res.ok) return null;
    const data = await res.json();
    const enBlocks = data && data.en;
    if (!Array.isArray(enBlocks) || enBlocks.length === 0) return null;

    for (const block of enBlocks) {
      for (const def of block.definitions || []) {
        const raw = (def && def.definition) ? String(def.definition).replace(/<[^>]+>/g, "").trim() : "";
        if (!raw || raw.length < 8) continue;
        const simple = simplifyDefinition(raw);
        if (!simple) continue;
        const tag = block.partOfSpeech ? `(${block.partOfSpeech.toLowerCase()}) ` : "";
        return {
          term: clean,
          category: "Simple Translation",
          meaning: `${tag}${simple}`,
          example: "",
          source: "wiktionary"
        };
      }
    }
    return null;
  } catch (_) {
    return null;
  }
}

async function sendToTabWithAutoInject(tabId, message) {
  try {
    return await chrome.tabs.sendMessage(tabId, message);
  } catch (_) {
    // Tab was already open before install/reload: inject content script dynamically
    try {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ["content/content.js"]
      });
      await new Promise((r) => setTimeout(r, 120));
      return await chrome.tabs.sendMessage(tabId, message);
    } catch (err) {
      return null;
    }
  }
}

async function lookupTerm(rawTerm, allowApi = true, contextMeta = null) {
  const key = (rawTerm || "").toLowerCase().trim();
  if (!key) return null;

  const { customTerms = {}, savedTerms = {} } = await getStorage(["customTerms", "savedTerms"]);

  if (customTerms[key]) {
    return { ...customTerms[key], saved: true };
  }
  if (savedTerms[key]) {
    return { ...savedTerms[key], saved: true };
  }

  const builtIn = await loadBuiltInDictionary();
  if (builtIn[key]) {
    return { ...builtIn[key], saved: false };
  }

  if (!allowApi) return null;

  // Avoid repeatedly querying words that weren't found recently
  const lastMiss = notFoundCache.get(key) || 0;
  if (Date.now() - lastMiss < 10 * 60 * 1000) return null;

  // Try Dictionary API first (great for vocabulary words)
  let result = await fetchFromDictionaryApi(key);

  // Fallback 1: Wiktionary REST definition (catches rare & domain vocabulary)
  if (!result) {
    result = await fetchFromWiktionary(key);
  }

  // Fallback 2: Wikipedia summary (great for modern jargon, concepts & acronyms)
  if (!result) {
    result = await fetchFromWikipediaSummary(rawTerm);
  }

  if (!result) {
    notFoundCache.set(key, Date.now());
    return null;
  }

  // Save directly into the extension's persistent dictionary
  const savedEntry = {
    ...result,
    savedAt: Date.now(),
    contextTitle: (contextMeta && contextMeta.title) || "",
    contextUrl: (contextMeta && contextMeta.url) || "",
    contextSentence: (contextMeta && contextMeta.sentence) || ""
  };
  savedTerms[key] = savedEntry;
  await chrome.storage.local.set({ savedTerms });
  return { ...savedEntry, saved: true };
}

async function saveTerm(entry) {
  if (!entry || !entry.term) return { ok: false };
  const key = entry.term.toLowerCase().trim();
  const isCustom = Boolean(entry.isCustom);

  const { savedTerms = {}, customTerms = {} } = await getStorage(["savedTerms", "customTerms"]);
  const record = {
    term: entry.term.trim(),
    category: (entry.category || "General").trim(),
    meaning: (entry.meaning || "").trim(),
    example: (entry.example || "").trim(),
    source: isCustom ? "custom" : (entry.source || "built-in"),
    savedAt: Date.now(),
    contextTitle: entry.contextTitle || "",
    contextUrl: entry.contextUrl || "",
    contextSentence: entry.contextSentence || ""
  };

  if (isCustom) {
    customTerms[key] = record;
    await chrome.storage.local.set({ customTerms });
  } else {
    savedTerms[key] = record;
    await chrome.storage.local.set({ savedTerms });
  }
  return { ok: true, entry: record };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    switch (message && message.type) {
      case "GET_BUILT_IN_DICTIONARY": {
        const map = await loadBuiltInDictionary();
        sendResponse({ ok: true, dictionary: map });
        break;
      }

      case "LOOKUP_TERM": {
        const result = await lookupTerm(message.term, message.allowApi !== false, message.context);
        sendResponse({ ok: Boolean(result), entry: result });
        break;
      }

      case "SAVE_TERM": {
        const res = await saveTerm(message.entry);
        sendResponse(res);
        break;
      }

      case "DELETE_TERM": {
        const key = (message.term || "").toLowerCase().trim();
        const { savedTerms = {}, customTerms = {} } = await getStorage(["savedTerms", "customTerms"]);
        delete savedTerms[key];
        delete customTerms[key];
        await chrome.storage.local.set({ savedTerms, customTerms });
        sendResponse({ ok: true });
        break;
      }

      case "SET_ENABLED": {
        const enabled = Boolean(message.enabled);
        await chrome.storage.local.set({ enabled });
        await updateBadge(enabled);
        const tabs = await chrome.tabs.query({});
        for (const tab of tabs) {
          if (tab.id && tab.url && /^https?:\/\//i.test(tab.url)) {
            if (tab.active) {
              await sendToTabWithAutoInject(tab.id, { type: "PODHELP_STATE", enabled });
            } else {
              chrome.tabs.sendMessage(tab.id, { type: "PODHELP_STATE", enabled }).catch(() => {});
            }
          }
        }
        sendResponse({ ok: true, enabled });
        break;
      }

      case "PREVIEW_ON_TAB": {
        const tabId = message.tabId;
        if (tabId) {
          await chrome.storage.local.set({ enabled: true });
          await updateBadge(true);
          const res = await sendToTabWithAutoInject(tabId, {
            type: "PODHELP_DEMO_TERM",
            entry: message.entry
          });
          sendResponse({ ok: Boolean(res) });
        } else {
          sendResponse({ ok: false });
        }
        break;
      }

      case "SET_AUTO_LOOKUP": {
        const autoLookup = Boolean(message.autoLookup);
        await chrome.storage.local.set({ autoLookup });
        const tabs = await chrome.tabs.query({});
        for (const tab of tabs) {
          if (tab.id) {
            chrome.tabs.sendMessage(tab.id, { type: "PODHELP_AUTO_LOOKUP", autoLookup }).catch(() => {});
          }
        }
        sendResponse({ ok: true, autoLookup });
        break;
      }

      case "SET_DIFFICULTY": {
        const difficulty = ["all", "heavy", "elite"].includes(message.difficulty) ? message.difficulty : "heavy";
        await chrome.storage.local.set({ difficulty });
        const tabs = await chrome.tabs.query({});
        for (const tab of tabs) {
          if (tab.id) {
            chrome.tabs.sendMessage(tab.id, { type: "PODHELP_DIFFICULTY", difficulty }).catch(() => {});
          }
        }
        sendResponse({ ok: true, difficulty });
        break;
      }

      case "TOGGLE_VOICE_ON_TAB": {
        const tabId = message.tabId;
        if (tabId) {
          await chrome.storage.local.set({ enabled: true });
          await updateBadge(true);
          const res = await sendToTabWithAutoInject(tabId, { type: "PODHELP_TOGGLE_VOICE" });
          sendResponse({ ok: Boolean(res), listening: res ? Boolean(res.listening) : false });
        } else {
          sendResponse({ ok: false, listening: false });
        }
        break;
      }

      case "GET_VOICE_STATUS": {
        const tabId = message.tabId;
        if (tabId) {
          try {
            const res = await chrome.tabs.sendMessage(tabId, { type: "PODHELP_GET_VOICE_STATUS" });
            sendResponse({ ok: Boolean(res), listening: res ? Boolean(res.listening) : false });
          } catch (_) {
            sendResponse({ ok: false, listening: false });
          }
        } else {
          sendResponse({ ok: false, listening: false });
        }
        break;
      }

      case "GET_STATE": {
        const { enabled = false, autoLookup = true, difficulty = "heavy", savedTerms = {}, customTerms = {} } =
          await getStorage(["enabled", "autoLookup", "difficulty", "savedTerms", "customTerms"]);
        const builtIn = await loadBuiltInDictionary();
        sendResponse({
          ok: true,
          enabled,
          autoLookup,
          difficulty,
          counts: {
            builtIn: Object.keys(builtIn).length,
            saved: Object.keys(savedTerms).length,
            custom: Object.keys(customTerms).length
          }
        });
        break;
      }

      default:
        sendResponse({ ok: false, error: "Unknown message type" });
    }
  })();

  return true;
});

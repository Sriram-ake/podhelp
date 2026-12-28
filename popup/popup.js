const toggleEnabled = document.getElementById("toggle-enabled");
const toggleAuto = document.getElementById("toggle-auto");
const statusDot = document.getElementById("status-dot");
const statusText = document.getElementById("status-text");
const btnVoice = document.getElementById("btn-voice");
const btnPreview = document.getElementById("btn-preview");
const btnToggleAdd = document.getElementById("btn-toggle-add");
const btnCancelAdd = document.getElementById("btn-cancel-add");
const btnExport = document.getElementById("btn-export");
const addForm = document.getElementById("add-form");
const searchInput = document.getElementById("search-input");
const termList = document.getElementById("term-list");
const footerMsg = document.getElementById("footer-msg");

const countSavedEl = document.getElementById("count-saved");
const countCustomEl = document.getElementById("count-custom");
const countBuiltinEl = document.getElementById("count-builtin");

let activeTab = "saved";
let builtInTerms = [];
let savedTerms = {};
let customTerms = {};
let currentDifficulty = "heavy";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let isMicListening = false;

function updateStatusUI(enabled, listening = isMicListening) {
  isMicListening = Boolean(listening);
  toggleEnabled.checked = Boolean(enabled);
  if (isMicListening) {
    statusDot.classList.add("is-on", "is-voice");
    statusText.textContent = "Mic + CC active";
    btnVoice.classList.add("is-listening");
    btnVoice.textContent = "■ Stop Mic";
  } else if (enabled) {
    statusDot.classList.add("is-on");
    statusDot.classList.remove("is-voice");
    statusText.textContent = "Active — watching heavy terms";
    btnVoice.classList.remove("is-listening");
    btnVoice.textContent = "Start Mic";
  } else {
    statusDot.classList.remove("is-on", "is-voice");
    statusText.textContent = "Off — toggle on to start";
    btnVoice.classList.remove("is-listening");
    btnVoice.textContent = "Start Mic";
  }
}

async function syncMicStatus() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) return;
    const res = await chrome.runtime.sendMessage({ type: "GET_VOICE_STATUS", tabId: tab.id });
    if (res && res.ok) {
      updateStatusUI(toggleEnabled.checked, Boolean(res.listening));
    }
  } catch (_) {}
}

function updateDifficultyUI(diff) {
  currentDifficulty = diff || "heavy";
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-diff") === currentDifficulty);
  });
}

async function loadData() {
  const storage = await chrome.storage.local.get(["enabled", "autoLookup", "difficulty", "savedTerms", "customTerms"]);
  updateStatusUI(Boolean(storage.enabled));
  toggleAuto.checked = storage.autoLookup !== false;
  updateDifficultyUI(storage.difficulty || "heavy");
  savedTerms = storage.savedTerms || {};
  customTerms = storage.customTerms || {};

  const resp = await chrome.runtime.sendMessage({ type: "GET_BUILT_IN_DICTIONARY" });
  if (resp && resp.ok && resp.dictionary) {
    builtInTerms = Object.values(resp.dictionary).sort((a, b) => a.term.localeCompare(b.term));
  }

  countSavedEl.textContent = String(Object.keys(savedTerms).length);
  countCustomEl.textContent = String(Object.keys(customTerms).length);
  countBuiltinEl.textContent = String(builtInTerms.length);

  renderList();
  syncMicStatus();
}

function getCurrentEntries() {
  if (activeTab === "saved") {
    return Object.values(savedTerms).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  }
  if (activeTab === "custom") {
    return Object.values(customTerms).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  }
  return builtInTerms;
}

function renderList() {
  const q = (searchInput.value || "").toLowerCase().trim();
  const entries = getCurrentEntries().filter((e) => {
    if (!q) return true;
    return (
      (e.term || "").toLowerCase().includes(q) ||
      (e.category || "").toLowerCase().includes(q) ||
      (e.meaning || "").toLowerCase().includes(q)
    );
  });

  if (entries.length === 0) {
    if (q) {
      termList.innerHTML = `<div class="empty-msg">No terms matched "<strong>${escapeHtml(q)}</strong>".</div>`;
    } else if (activeTab === "saved") {
      termList.innerHTML = `<div class="empty-msg">No saved heavy terms yet.<br/>Turn PodHelp <strong>ON</strong> while watching — or click <strong>Start Mic</strong> to listen live!</div>`;
    } else if (activeTab === "custom") {
      termList.innerHTML = `<div class="empty-msg">No custom terms yet.<br/>Click <strong>+ Add</strong> above to add your own jargon.</div>`;
    } else {
      termList.innerHTML = `<div class="empty-msg">No built-in terms loaded.</div>`;
    }
    return;
  }

  const canDelete = activeTab === "saved" || activeTab === "custom";
  termList.innerHTML = entries
    .map(
      (item) => `
      <article class="term-item">
        <div class="term-top">
          <span class="term-title">${escapeHtml(item.term)}</span>
          <div class="term-right">
            <span class="term-cat">${escapeHtml(item.category || "Term")}</span>
            ${canDelete ? `<button type="button" class="del-btn" data-delete="${escapeHtml(item.term)}" title="Remove">×</button>` : ""}
          </div>
        </div>
        <div class="term-meaning">${escapeHtml(item.meaning)}</div>
        ${item.example ? `<div class="term-example">"${escapeHtml(item.example)}"</div>` : ""}
        ${item.contextSentence ? `<div class="term-heard">Heard: "${escapeHtml(item.contextSentence)}"</div>` : ""}
      </article>
    `
    )
    .join("");

  if (canDelete) {
    termList.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const term = btn.getAttribute("data-delete");
        await chrome.runtime.sendMessage({ type: "DELETE_TERM", term });
        await loadData();
        notifyActiveTabRefresh();
      });
    });
  }
}

async function notifyActiveTabRefresh() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab && tab.id) {
    chrome.tabs.sendMessage(tab.id, { type: "PODHELP_REFRESH_DICT" }).catch(() => {});
  }
}

function flashFooter(text) {
  footerMsg.textContent = text;
  setTimeout(() => {
    footerMsg.textContent = "CC & Mic work seamlessly together.";
  }, 2800);
}

toggleEnabled.addEventListener("change", async () => {
  const enabled = toggleEnabled.checked;
  updateStatusUI(enabled, enabled ? isMicListening : false);
  await chrome.runtime.sendMessage({ type: "SET_ENABLED", enabled });
  flashFooter(enabled ? "PodHelp v3.1 is ON — side card active!" : "PodHelp turned off.");
});

toggleAuto.addEventListener("change", async () => {
  const autoLookup = toggleAuto.checked;
  await chrome.runtime.sendMessage({ type: "SET_AUTO_LOOKUP", autoLookup });
  flashFooter(autoLookup ? "Auto-translate heavy terms enabled." : "Built-in dictionary only.");
});

document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const diff = btn.getAttribute("data-diff");
    updateDifficultyUI(diff);
    await chrome.runtime.sendMessage({ type: "SET_DIFFICULTY", difficulty: diff });
    const desc = diff === "elite" ? "Elite (ultra-heavy words only)" : diff === "all" ? "Broad jargon mode" : "Heavy terms only";
    flashFooter(`Filter set to: ${desc}`);
  });
});

btnVoice.addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) return;
  try {
    const res = await chrome.runtime.sendMessage({ type: "TOGGLE_VOICE_ON_TAB", tabId: tab.id });
    if (res && res.ok) {
      updateStatusUI(true, Boolean(res.listening));
      flashFooter(res.listening ? "Live Mic + CC listening started!" : "Mic listening paused.");
    } else {
      flashFooter("Open a normal webpage to start Mic mode.");
    }
  } catch (_) {
    flashFooter("Open a normal webpage to start Mic mode.");
  }
});

btnPreview.addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) return;

  const sample =
    builtInTerms.find((t) => t.term.toLowerCase() === "paradigm shift") ||
    builtInTerms[0] || {
      term: "paradigm shift",
      category: "Science & Health",
      meaning: "A fundamental change in how an entire field thinks about a problem or understands reality.",
      example: "The smartphone caused a massive paradigm shift in personal computing."
    };

  try {
    const res = await chrome.runtime.sendMessage({
      type: "PREVIEW_ON_TAB",
      tabId: tab.id,
      entry: sample
    });
    if (res && res.ok) {
      updateStatusUI(true);
      flashFooter("Preview popup shown on the page!");
    } else {
      flashFooter("Open a normal webpage (like YouTube) to preview.");
    }
  } catch (_) {
    flashFooter("Open a normal webpage (like YouTube) to preview.");
  }
});

document.querySelectorAll(".tab").forEach((tabBtn) => {
  tabBtn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("is-active"));
    tabBtn.classList.add("is-active");
    activeTab = tabBtn.getAttribute("data-tab");
    renderList();
  });
});

searchInput.addEventListener("input", renderList);

btnToggleAdd.addEventListener("click", () => {
  addForm.classList.toggle("hidden");
  if (!addForm.classList.contains("hidden")) {
    document.getElementById("add-term").focus();
  }
});

btnCancelAdd.addEventListener("click", () => {
  addForm.classList.add("hidden");
  addForm.reset();
});

addForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const term = document.getElementById("add-term").value.trim();
  const category = document.getElementById("add-category").value.trim() || "Custom";
  const meaning = document.getElementById("add-meaning").value.trim();
  const example = document.getElementById("add-example").value.trim();
  if (!term || !meaning) return;

  await chrome.runtime.sendMessage({
    type: "SAVE_TERM",
    entry: { term, category, meaning, example, isCustom: true }
  });

  addForm.reset();
  addForm.classList.add("hidden");
  activeTab = "custom";
  document.querySelectorAll(".tab").forEach((t) => {
    t.classList.toggle("is-active", t.getAttribute("data-tab") === "custom");
  });
  await loadData();
  notifyActiveTabRefresh();
  flashFooter(`Saved "${term}" to your dictionary!`);
});

btnExport.addEventListener("click", () => {
  const payload = {
    exportedAt: new Date().toISOString(),
    savedTerms,
    customTerms
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "podhelp-dictionary.json";
  a.click();
  URL.revokeObjectURL(url);
  flashFooter("Exported podhelp-dictionary.json");
});

loadData();

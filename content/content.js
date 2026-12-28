(() => {
  if (window.__podhelpLoaded) return;
  window.__podhelpLoaded = true;

  // Comprehensive everyday basic English words — NEVER treated as heavy terminology
  const BASIC_WORDS = new Set([
    "about","above","absolutely","across","actually","after","afternoon","again","against","agree",
    "ahead","allow","almost","alone","along","already","also","although","always","amazing","among",
    "amount","another","answer","anyone","anything","anyway","anywhere","apparently","appear","around",
    "arrive","asking","assume","attempt","attention","available","basically","beautiful","because","become",
    "becomes","before","began","begin","beginning","behind","believe","belong","below","besides","better",
    "between","beyond","biggest","billion","birthday","bottom","bought","breaking","bring","bringing",
    "brother","brought","build","building","built","business","called","calling","cannot","careful",
    "carrying","caught","cause","center","certain","certainly","chance","change","changed","changes",
    "changing","channel","check","chicken","child","children","choice","choose","choosing","chosen",
    "christmas","circle","cities","clearly","close","closed","closer","coffee","college","coming","comment",
    "common","community","company","compare","complete","completely","computer","concern","consider",
    "continue","continued","control","conversation","corner","correct","could","country","couple","course",
    "cover","covered","create","created","creating","current","currently","customer","decide","decided",
    "decision","definitely","degree","deliver","depend","depends","describe","design","detail","details",
    "develop","developing","development","didn","differ","difference","different","difficult","dinner",
    "direct","directly","discuss","dollar","dollars","done","double","drawing","dream","driven","driving",
    "during","earlier","early","easier","easily","eating","education","effect","effort","either","element",
    "empty","energy","enjoy","enough","entire","entirely","episode","escape","especially","even","evening",
    "event","events","ever","every","everybody","everyday","everyone","everything","everywhere","exact",
    "exactly","example","except","excited","exciting","expect","expected","experience","explain","express",
    "extra","facing","factor","failed","falling","family","famous","father","favorite","feeling","feelings",
    "fellow","female","fewer","field","fields","fifteen","fifth","fifty","fight","fighting","figure","figured",
    "figures","filled","final","finally","finding","finger","finish","finished","first","floor","focus",
    "follow","followed","following","forgot","forgotten","forward","found","frequently","friend","friends",
    "front","future","garden","general","generally","getting","girls","given","giving","global","going",
    "google","government","great","greater","greatest","green","ground","group","groups","growing","growth",
    "guess","habit","habits","handle","happen","happened","happening","happens","happy","harder","hardly",
    "having","health","healthy","heard","hearing","heart","heavy","hello","helpful","helping","herself",
    "higher","highest","himself","history","holding","holiday","honest","hopefully","hospital","hotel",
    "hours","house","however","human","humans","hundred","husband","ideas","imagine","impact","important",
    "improve","include","including","income","increase","indeed","indian","information","inside","instead",
    "interest","interested","interesting","internet","interview","invite","involved","island","issue","issues",
    "itself","joined","joining","journey","keeping","killed","kitchen","knowing","known","knows","language",
    "large","larger","largest","lasted","later","latest","laugh","launch","leader","leaders","learn","learned",
    "learning","least","leave","leaving","length","lesson","letter","level","levels","likely","limit","limited",
    "lines","listen","listened","listening","literally","little","lived","lives","living","local","longer",
    "longest","looked","looking","looks","losing","loved","lovely","lower","lucky","machine","mainly","major",
    "making","manage","manager","market","marketing","married","matter","matters","maybe","meaning","means",
    "meant","measure","media","medical","medium","meeting","member","members","memory","mental","mention",
    "mentioned","message","method","middle","might","million","millions","minute","minutes","missing",
    "mistake","mistakes","mobile","model","models","modern","moment","moments","money","month","months",
    "morning","mother","mostly","movie","movies","moving","music","myself","nation","national","natural",
    "nature","nearly","necessary","needed","needs","neither","never","newer","newest","night","nobody",
    "normal","normally","nothing","notice","noticed","number","numbers","object","obviously","offer","offered",
    "office","often","older","online","opened","opening","opinion","option","options","order","originally",
    "other","others","otherwise","ought","ourselves","outside","overall","owner","pages","paper","parent",
    "parents","particular","particularly","partner","parts","party","passed","passing","past","patient",
    "pattern","paying","payment","peace","people","percent","perfect","perform","perhaps","period","person",
    "personal","phone","photo","photos","physical","pick","picked","picking","picture","piece","pieces",
    "place","places","plain","planned","planning","plans","plant","played","player","playing","please",
    "plenty","pocket","podcast","podcasts","point","points","police","policy","popular","position","positive",
    "possible","possibly","posting","power","powerful","practice","prefer","prepare","present","president",
    "pretty","price","prices","print","private","probably","problem","problems","process","produce","product",
    "products","program","project","projects","promise","proper","protect","provide","public","pulling",
    "purpose","pushed","pushing","putting","quality","quarter","question","questions","quick","quickly",
    "quiet","quite","radio","raise","raised","random","range","rather","reach","reached","react","reading",
    "ready","reality","realize","realized","really","reason","reasons","receive","recent","recently","record",
    "records","reduce","refer","reflect","region","regular","related","release","remain","remember","remembered",
    "remove","repeat","replace","reply","report","reports","request","require","research","respect","respond",
    "response","result","results","return","review","right","river","running","safety","salary","saying","scale",
    "scene","school","science","score","screen","script","search","season","second","seconds","secret","section",
    "seeing","seems","select","selling","sending","sense","series","serious","seriously","serve","service",
    "services","session","setting","seven","several","shadow","shape","share","shared","sharing","short",
    "shorter","should","shouldn","showing","shown","shows","sides","signal","signed","silent","similar","simple",
    "simply","since","single","sister","sitting","situation","sixty","skills","sleep","sleeping","slightly",
    "slowly","small","smaller","smart","smile","social","society","software","solid","solution","solve",
    "somebody","somehow","someone","something","sometimes","somewhere","sorry","sound","sounds","source",
    "south","space","speak","speaker","speaking","special","specific","specifically","speech","speed","spend",
    "spending","spent","spirit","sport","sports","spring","square","stage","stand","standard","standing",
    "start","started","starting","starts","state","stated","states","station","status","staying","step","steps",
    "stick","still","stock","stone","stood","stopped","store","stories","story","straight","strange","street",
    "strength","stress","strong","struck","student","students","studied","studies","studio","study","studying",
    "stuff","style","subject","subscribe","success","successful","sudden","suddenly","suffer","suggest",
    "summer","sunday","support","suppose","supposed","surface","surprise","surprised","switch","system",
    "systems","table","taken","takes","taking","talked","talking","talks","target","taste","teach","teacher",
    "teaching","teams","technology","telling","tells","terms","thank","thanks","their","theirs","themselves",
    "there","therefore","these","thing","things","think","thinking","thinks","third","thirty","those","though",
    "thought","thoughts","thousand","three","through","throughout","throw","times","today","together","tomorrow",
    "tonight","topic","total","totally","touch","toward","towards","track","trade","train","training","travel",
    "treat","treated","trends","tried","tries","trouble","truck","truly","trust","truth","trying","turned",
    "turning","turns","twelve","twenty","twice","twitter","types","typical","under","understand","understanding",
    "unique","united","unless","until","unusual","update","upper","useful","users","using","usual","usually",
    "value","values","various","version","video","videos","viewed","views","village","visit","voice","waiting",
    "walking","wanted","wants","warm","watch","watched","watching","water","wealth","wear","wearing","website",
    "weekly","weeks","weight","welcome","western","whatever","wheel","whenever","where","whether","which",
    "while","white","whole","whose","wider","window","winner","winning","winter","wishes","within","without",
    "woman","women","wonder","wonderful","word","words","worked","worker","working","works","world","worried",
    "worry","worse","worst","worth","would","wouldn","write","writer","writing","written","wrong","wrote",
    "years","yellow","yesterday","young","younger","yourself","youtube"
  ]);

  // Greek/Latin roots & academic suffixes strongly linked to genuinely HEAVY terminology
  const HEAVY_SUFFIX_RE = /(ology|nomics|graphy|metry|cracy|phobia|philia|osis|itis|ectomy|ization|ification|escence|alism|esque|aceous|istic|matic|atory|itory|ality|icity|ibility|ability|ention|ption|ction|ssion|xion|ence|ance|ism|ity)$/i;
  const HEAVY_ROOT_RE = /^(neuro|psycho|macro|micro|crypto|hyper|omni|poly|pseudo|quasi|thermo|quantum|stochast|asymmetr|epistem|ontolog|hegemon|sovereig|jurisdict|amortiz|arbitrag|fiduciar|plutocr|oligarch|dichotom|juxtapos|ubiquit|esoter|ephemer|quintess|pragmat|dogmat|bureaucr|meritocr|paradigm|catastroph|synchr|decentral|bioethic|geopolit|neuroplas|metacogn|homeosta|circadia|autophag|epigenet|algorithm)/i;
  const SIMPLE_ADV_RE = /ly$/i;

  const IGNORED_ACRONYMS = new Set([
    "THE","AND","FOR","BUT","NOT","YOU","ARE","YES","NOW","NEW","OUT","ALL","CAN","HAD","HER","WAS",
    "ONE","OUR","WHO","GET","HAS","HIM","HIS","HOW","MAN","OLD","SEE","TWO","WAY","DAY","DID","LET",
    "PUT","SAY","SHE","TOO","USE","JUST","LIKE","VERY","GOOD","REAL","THIS","THAT","WITH","FROM","HAVE",
    "WHAT","WHEN","WILL","YOUR","HERE","MORE","MAKE","TIME","STOP","LIVE","PLAY","FULL","HIGH","BACK"
  ]);

  const DIFFICULTY_THRESHOLDS = {
    all: 35,
    heavy: 55,
    elite: 75
  };

  let enabled = false;
  let autoLookup = true;
  let difficulty = "heavy"; // "all" | "heavy" | "elite"

  let dictionaryMap = {};
  let multiWordKeys = [];
  let singleWordKeys = new Set();

  let shadowHost = null;
  let shadowRoot = null;
  let panelEl = null;
  let pillEl = null;
  let fsCardEl = null;
  let fsHideTimer = null;
  let isMinimized = false;
  let isFullscreen = false;
  let wasMinimizedBeforeFs = false;
  let dragListenersBound = false;
  let savedPanelPos = { right: 20, top: 76 };

  let currentEntry = null;
  let lastRenderedTermKey = "";
  let recentEntries = [];
  let detectedKeysSet = new Set();
  let liveCaptionLine = "";
  let liveSource = "captions"; // "captions" | "voice"
  let captionsLiveAt = 0;
  let seenCooldown = new Map();
  let lastScannedCaption = "";
  let lookupQueue = [];
  let lookupInFlight = false;

  let captionObserver = null;
  let scanInterval = null;
  let mutationTimer = null;
  let toastTimer = null;
  let activeToast = "";

  // Live Voice / Speech-to-Text engine (works WITHOUT captions!)
  let recognition = null;
  let isVoiceListening = false;
  let voiceRestartTimer = null;
  let voiceBufferWords = [];
  let voiceConsecutiveErrors = 0;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isYouTube() {
    return /(^|\.)youtube\.com$/i.test(window.location.hostname);
  }

  function isYouTubeCaptionsOff() {
    if (!isYouTube()) return false;
    const btn = document.querySelector(".ytp-subtitles-button");
    return Boolean(btn && btn.getAttribute("aria-pressed") === "false");
  }

  function enableYouTubeCaptions() {
    const btn = document.querySelector(".ytp-subtitles-button");
    if (btn && btn.getAttribute("aria-pressed") === "false") {
      btn.click();
      showToast("Turned on YouTube CC captions");
      setTimeout(() => renderPanel(), 350);
    } else {
      showToast("No CC button found — try Mic mode");
    }
  }

  function getContextMeta(sentence = "") {
    const title = (document.title || "").replace(/\s*-\s*YouTube\s*$/i, "").trim();
    return {
      title,
      url: window.location.href,
      sentence: (sentence || liveCaptionLine || "").trim().slice(0, 180)
    };
  }

  // Real Complexity Scorer (0-100): ensures only genuinely heavy terminology triggers
  function scoreTermComplexity(rawToken) {
    const clean = rawToken.replace(/[^a-zA-Z-]/g, "");
    if (!clean || clean.length < 3) return { score: 0, tier: "basic" };

    // 1. ALL-CAPS domain acronym (EBITDA, CPI, ESG, ROI, LLM, etc.)
    if (clean.length >= 2 && clean.length <= 6 && clean === clean.toUpperCase() && /^[A-Z]+$/.test(clean)) {
      if (!IGNORED_ACRONYMS.has(clean)) {
        return { score: 90, tier: "acronym" };
      }
      return { score: 0, tier: "basic" };
    }

    const lower = clean.toLowerCase();
    if (BASIC_WORDS.has(lower)) return { score: 0, tier: "basic" };

    // Reject common casual adverbs like "actually", "completely", "honestly"
    if (SIMPLE_ADV_RE.test(lower) && lower.length <= 12) return { score: 0, tier: "basic" };

    let score = 0;
    if (lower.length >= 12) score += 45;
    else if (lower.length >= 10) score += 35;
    else if (lower.length >= 8) score += 20;
    else if (lower.length >= 6) score += 10;

    if (HEAVY_ROOT_RE.test(lower)) score += 40;
    if (HEAVY_SUFFIX_RE.test(lower)) score += 30;

    // Academic / Greek-Latin spelling clusters
    if (/(ph|ch|gn|pn|ps|rh|sq|xh|xy|zz|qu)/i.test(lower)) score += 15;

    const tier = score >= 75 ? "expert" : score >= 55 ? "heavy" : "basic";
    return { score, tier };
  }

  function rebuildIndexes() {
    multiWordKeys = [];
    singleWordKeys = new Set();
    for (const key of Object.keys(dictionaryMap)) {
      if (key.includes(" ") || key.includes("-")) {
        multiWordKeys.push(key);
      } else {
        singleWordKeys.add(key);
      }
    }
    multiWordKeys.sort((a, b) => b.length - a.length);
  }

  async function loadDictionary() {
    try {
      const resp = await chrome.runtime.sendMessage({ type: "GET_BUILT_IN_DICTIONARY" });
      if (resp && resp.ok && resp.dictionary) {
        dictionaryMap = { ...resp.dictionary };
      }
    } catch (_) {
      try {
        const res = await fetch(chrome.runtime.getURL("dictionary/terms.json"));
        const data = await res.json();
        dictionaryMap = {};
        for (const item of data.terms || []) {
          dictionaryMap[item.term.toLowerCase().trim()] = {
            ...item,
            source: "built-in"
          };
        }
      } catch (_) {}
    }

    try {
      const { savedTerms = {}, customTerms = {} } = await chrome.storage.local.get(["savedTerms", "customTerms"]);
      for (const [k, v] of Object.entries(savedTerms)) {
        dictionaryMap[k] = { ...v, saved: true };
      }
      for (const [k, v] of Object.entries(customTerms)) {
        dictionaryMap[k] = { ...v, saved: true };
      }
    } catch (_) {}

    rebuildIndexes();
  }

  function canTriggerTerm(key, cooldownMs = 50000) {
    const last = seenCooldown.get(key) || 0;
    const now = Date.now();
    if (now - last < cooldownMs) return false;
    seenCooldown.set(key, now);
    return true;
  }

  function pushRecent(entry) {
    if (!entry || !entry.term) return;
    const key = entry.term.toLowerCase().trim();
    detectedKeysSet.add(key);
    recentEntries = [entry, ...recentEntries.filter((e) => e.term.toLowerCase().trim() !== key)].slice(0, 14);
  }

  function showToast(text, durationMs = 3200) {
    activeToast = text || "";
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    updateToastSlot();
    if (activeToast && durationMs > 0) {
      toastTimer = setTimeout(() => {
        activeToast = "";
        updateToastSlot();
      }, durationMs);
    }
  }

  function showEntry(entry, toastText = "") {
    if (!entry) return;
    currentEntry = entry;
    pushRecent(entry);
    ensureOverlay();
    if (toastText) showToast(toastText);
    renderPanel();
    if (pillEl) {
      const countEl = pillEl.querySelector(".ph-pill-count");
      if (countEl) countEl.textContent = String(recentEntries.length);
    }
    if (enabled && (isFullscreen || isMinimized)) {
      showCompactTermCard(entry);
    }
  }

  async function saveEntryToDictionary(entry) {
    const meta = getContextMeta(entry.contextSentence || "");
    const payload = {
      ...entry,
      contextTitle: entry.contextTitle || meta.title,
      contextUrl: entry.contextUrl || meta.url,
      contextSentence: entry.contextSentence || meta.sentence
    };
    const resp = await chrome.runtime.sendMessage({ type: "SAVE_TERM", entry: payload });
    if (resp && resp.ok) {
      const key = entry.term.toLowerCase().trim();
      dictionaryMap[key] = { ...resp.entry, saved: true };
      rebuildIndexes();
      if (currentEntry && currentEntry.term.toLowerCase().trim() === key) {
        currentEntry = { ...currentEntry, saved: true };
      }
      recentEntries = recentEntries.map((item) =>
        item.term.toLowerCase().trim() === key ? { ...item, saved: true } : item
      );
      showToast("Saved to your dictionary");
      renderPanel();
    }
  }

  function saveQuietly(entry, sentence) {
    if (!entry) return;
    const meta = getContextMeta(sentence);
    chrome.runtime.sendMessage({
      type: "SAVE_TERM",
      entry: {
        ...entry,
        contextTitle: meta.title,
        contextUrl: meta.url,
        contextSentence: meta.sentence
      }
    }).then((resp) => {
      if (resp && resp.ok) {
        const key = entry.term.toLowerCase().trim();
        if (dictionaryMap[key]) dictionaryMap[key].saved = true;
        if (currentEntry && currentEntry.term.toLowerCase().trim() === key) {
          currentEntry.saved = true;
          renderPanel();
        }
      }
    }).catch(() => {});
  }

  async function handleManualLookup(rawQuery) {
    const query = (rawQuery || "").trim();
    if (!query) return;
    showToast(`Translating "${query}"…`, 0);
    const resp = await chrome.runtime.sendMessage({
      type: "LOOKUP_TERM",
      term: query,
      allowApi: true,
      context: getContextMeta(liveCaptionLine)
    });
    if (resp && resp.ok && resp.entry) {
      const key = resp.entry.term.toLowerCase().trim();
      const tier = scoreTermComplexity(resp.entry.term).tier;
      const enriched = { ...resp.entry, tier: tier === "basic" ? "heavy" : tier };
      dictionaryMap[key] = enriched;
      rebuildIndexes();
      showEntry(enriched, enriched.source === "api" || enriched.source === "wiktionary" || enriched.source === "wiki" ? "Translated & saved" : "");
    } else {
      showToast(`No simple translation found for "${query}"`);
    }
  }

  function enqueueSmartLookup(rawWord, sentence, tier) {
    const key = rawWord.toLowerCase().trim();
    if (lookupQueue.some((item) => item.key === key)) return;
    if (lookupQueue.length >= 8) return;
    lookupQueue.push({ key, rawWord, sentence, tier });
    processLookupQueue();
  }

  async function processLookupQueue() {
    if (lookupInFlight || lookupQueue.length === 0) return;
    lookupInFlight = true;
    const item = lookupQueue.shift();

    try {
      const resp = await chrome.runtime.sendMessage({
        type: "LOOKUP_TERM",
        term: item.rawWord,
        allowApi: true,
        context: getContextMeta(item.sentence)
      });
      if (resp && resp.ok && resp.entry) {
        const enriched = { ...resp.entry, tier: item.tier || "heavy" };
        dictionaryMap[item.key] = enriched;
        rebuildIndexes();
        showEntry(enriched, "Translated & auto-saved");
      }
    } catch (_) {} finally {
      lookupInFlight = false;
      if (lookupQueue.length > 0) setTimeout(processLookupQueue, 350);
    }
  }

  function scanCaptionText(rawText, source = "captions") {
    if (!enabled || !rawText) return;
    const cleanText = rawText.replace(/\s+/g, " ").trim();
    if (cleanText.length < 3) return;

    if (source === "captions") {
      captionsLiveAt = Date.now();
    }

    const changed = cleanText !== lastScannedCaption;
    liveCaptionLine = cleanText;
    liveSource = source;
    if (!changed) {
      updateLiveTickerOnly();
      return;
    }
    lastScannedCaption = cleanText;

    const lower = cleanText.toLowerCase();
    const threshold = DIFFICULTY_THRESHOLDS[difficulty] || 55;

    // 1. Multi-word heavy phrases in built-in / saved dictionary
    for (const phrase of multiWordKeys) {
      if (lower.includes(phrase) && canTriggerTerm(phrase, 50000)) {
        const entry = { ...dictionaryMap[phrase], tier: "heavy", contextSentence: cleanText };
        showEntry(entry, "Heavy term detected");
        saveQuietly(entry, cleanText);
        break;
      }
    }

    const rawTokens = cleanText.split(/[^a-zA-Z0-9-]+/).filter(Boolean);

    // 2. Known heavy single terms in dictionary
    for (const tok of rawTokens) {
      const k = tok.toLowerCase();
      if (k.length >= 3 && singleWordKeys.has(k) && canTriggerTerm(k, 50000)) {
        const entry = {
          ...dictionaryMap[k],
          tier: scoreTermComplexity(tok).tier === "acronym" ? "acronym" : "heavy",
          contextSentence: cleanText
        };
        showEntry(entry, "Heavy term detected");
        saveQuietly(entry, cleanText);
        break;
      }
    }

    // 3. Open-world Complexity Scorer: catches ANY tough term beyond our starter dictionary!
    if (autoLookup) {
      for (const tok of rawTokens) {
        const k = tok.toLowerCase();
        if (singleWordKeys.has(k)) continue;
        const { score, tier } = scoreTermComplexity(tok);
        if (score >= threshold && canTriggerTerm(k, 65000)) {
          enqueueSmartLookup(tok, cleanText, tier);
        }
      }
    }

    updateLiveTickerOnly();
  }

  function speakWord(word) {
    if (!word || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(word);
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast("Copied definition to clipboard");
      }).catch(() => {});
    }
  }

  // Built-in Live Voice Listening (Web Speech API) — works alongside OR without captions!
  function stopVoiceListening(toastText = "") {
    isVoiceListening = false;
    voiceBufferWords = [];
    voiceConsecutiveErrors = 0;
    if (voiceRestartTimer) {
      clearTimeout(voiceRestartTimer);
      voiceRestartTimer = null;
    }
    if (recognition) {
      const rec = recognition;
      recognition = null;
      try { rec.onend = null; rec.stop(); } catch (_) {}
    }
    if (toastText) showToast(toastText);
    renderPanel();
  }

  function scheduleVoiceRestart() {
    if (!isVoiceListening || !enabled) return;
    if (voiceRestartTimer) clearTimeout(voiceRestartTimer);
    voiceRestartTimer = setTimeout(() => {
      voiceRestartTimer = null;
      if (!isVoiceListening || !enabled) return;
      startVoiceRecognitionInstance();
    }, 250);
  }

  function startVoiceRecognitionInstance() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      stopVoiceListening("Live Mic isn't supported in this browser");
      return false;
    }

    try {
      const rec = new SpeechRec();
      recognition = rec;
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";

      rec.onstart = () => {
        voiceConsecutiveErrors = 0;
        isVoiceListening = true;
        liveSource = "voice";
        renderPanel();
      };

      rec.onresult = (event) => {
        let interim = "";
        let finalized = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript || "";
          if (event.results[i].isFinal) finalized += piece + " ";
          else interim += piece + " ";
        }
        if (finalized.trim()) {
          voiceBufferWords = [...voiceBufferWords, ...finalized.trim().split(/\s+/)].slice(-18);
        }
        const combined = [...voiceBufferWords.slice(-10), interim.trim()].filter(Boolean).join(" ").trim();
        const displayLine = combined.split(/\s+/).slice(-18).join(" ");
        if (displayLine) scanCaptionText(displayLine, "voice");
      };

      rec.onerror = (event) => {
        const err = event && event.error;
        if (err === "not-allowed" || err === "service-not-allowed") {
          stopVoiceListening("Mic permission blocked — allow microphone access");
          return;
        }
        if (err === "audio-capture") {
          stopVoiceListening("No microphone detected on this device");
          return;
        }
        if (err === "no-speech" || err === "aborted") {
          return;
        }
        voiceConsecutiveErrors += 1;
        if (voiceConsecutiveErrors >= 4) {
          stopVoiceListening("Mic paused after connection errors");
        }
      };

      rec.onend = () => {
        if (recognition === rec) recognition = null;
        if (isVoiceListening && enabled) {
          scheduleVoiceRestart();
        }
      };

      rec.start();
      return true;
    } catch (_) {
      stopVoiceListening("Could not start Mic mode");
      return false;
    }
  }

  function toggleVoiceListening() {
    if (isVoiceListening || recognition) {
      stopVoiceListening("Mic listening paused");
      return false;
    }
    isVoiceListening = true;
    voiceBufferWords = [];
    voiceConsecutiveErrors = 0;
    const started = startVoiceRecognitionInstance();
    if (started) {
      showToast("Listening live via Mic");
    }
    renderPanel();
    return started;
  }

  function formatLiveLineHtml(line) {
    if (!line) return "";
    const threshold = DIFFICULTY_THRESHOLDS[difficulty] || 55;
    return line
      .split(/(\s+)/)
      .map((part) => {
        if (/^\s+$/.test(part)) return part;
        const clean = part.toLowerCase().replace(/[^a-z0-9-]/g, "");
        const isKnown = clean && (singleWordKeys.has(clean) || detectedKeysSet.has(clean));
        const isHeavy = scoreTermComplexity(part).score >= threshold;
        if (isKnown || isHeavy) {
          return `<span class="ph-live-word" data-lookup="${escapeHtml(clean || part)}" title="Click to translate">${escapeHtml(part)}</span>`;
        }
        return escapeHtml(part);
      })
      .join("");
  }

  function updateLiveTickerOnly() {
    if (!panelEl) return;
    const labelEl = panelEl.querySelector(".ph-live-source-label");
    const hasFreshCaptions = Date.now() - captionsLiveAt < 5000;
    if (labelEl) {
      labelEl.textContent = isVoiceListening && hasFreshCaptions
        ? "CC + Mic live"
        : isVoiceListening
          ? "Live microphone"
          : "Hearing now";
    }
    const textEl = panelEl.querySelector(".ph-live-text");
    if (textEl) {
      textEl.innerHTML =
        formatLiveLineHtml(liveCaptionLine) ||
        (isVoiceListening
          ? "Listening to spoken audio… heavy terms will appear automatically."
          : "Enable CC or tap Mic above to translate without captions.");
      textEl.querySelectorAll(".ph-live-word").forEach((el) => {
        el.addEventListener("click", () => {
          const word = el.getAttribute("data-lookup");
          if (word) handleManualLookup(word);
        });
      });
    }
    const badgeEl = panelEl.querySelector(".ph-live-badge");
    if (badgeEl) {
      if (isVoiceListening) {
        badgeEl.className = "ph-live-badge is-voice";
        badgeEl.textContent = hasFreshCaptions ? "● CC + Mic" : "● Mic live";
      } else if (hasFreshCaptions || liveCaptionLine) {
        badgeEl.className = "ph-live-badge";
        badgeEl.textContent = "● CC live";
      } else {
        badgeEl.className = "ph-live-badge is-standby";
        badgeEl.textContent = "Standby";
      }
    }
  }

  function updateToastSlot() {
    if (!panelEl) return;
    const slot = panelEl.querySelector(".ph-toast-slot");
    if (!slot) return;
    slot.innerHTML = activeToast ? `<div class="ph-toast">${escapeHtml(activeToast)}</div>` : "";
  }

  function readVisibleCaptions() {
    const ytSegs = document.querySelectorAll(".ytp-caption-segment");
    if (ytSegs.length > 0) {
      return Array.from(ytSegs).map((el) => el.textContent).join(" ");
    }

    const selectors = [
      "[data-testid='captions-line']",
      "[data-testid*='subtitle']",
      "[data-testid*='caption']",
      ".vjs-text-track-display",
      ".caption-window",
      ".player-timedtext-text-container",
      ".captions-display",
      ".subtitle-text",
      ".ytd-transcript-segment-renderer.active"
    ];
    for (const sel of selectors) {
      const nodes = document.querySelectorAll(sel);
      if (nodes.length > 0) {
        const joined = Array.from(nodes).map((el) => el.textContent).join(" ").trim();
        if (joined) return joined;
      }
    }

    const mediaEls = document.querySelectorAll("video, audio");
    for (const media of mediaEls) {
      if (!media.textTracks) continue;
      for (const track of media.textTracks) {
        if (track.mode === "showing" && track.activeCues && track.activeCues.length > 0) {
          return Array.from(track.activeCues).map((cue) => cue.text || "").join(" ");
        }
      }
    }
    return "";
  }

  function startWatchingCaptions() {
    if (captionObserver) return;
    const check = () => {
      if (!enabled) return;
      const text = readVisibleCaptions();
      // Always allow live CC captions even if Mic is active (seamless dual-mode!)
      if (text) scanCaptionText(text, "captions");
    };
    const throttledCheck = () => {
      if (mutationTimer) return;
      mutationTimer = setTimeout(() => {
        mutationTimer = null;
        check();
      }, 160);
    };
    captionObserver = new MutationObserver(throttledCheck);
    captionObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
    scanInterval = setInterval(check, 600);
    check();
    document.addEventListener("mouseup", handleTextSelection, true);
    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("fullscreenchange", handleFullscreenChange, true);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange, true);
    handleFullscreenChange();
  }

  function stopWatchingCaptions() {
    if (captionObserver) {
      captionObserver.disconnect();
      captionObserver = null;
    }
    if (scanInterval) {
      clearInterval(scanInterval);
      scanInterval = null;
    }
    if (mutationTimer) {
      clearTimeout(mutationTimer);
      mutationTimer = null;
    }
    hideCompactTermCard();
    stopVoiceListening();
    document.removeEventListener("mouseup", handleTextSelection, true);
    document.removeEventListener("keydown", handleKeyDown, true);
    document.removeEventListener("fullscreenchange", handleFullscreenChange, true);
    document.removeEventListener("webkitfullscreenchange", handleFullscreenChange, true);
  }

  function getFullscreenEl() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function mountOverlayIntoCorrectRoot() {
    if (!shadowHost) return;
    const fsEl = getFullscreenEl();
    const targetParent = fsEl || document.body;
    if (shadowHost.parentNode !== targetParent) {
      targetParent.appendChild(shadowHost);
    }
  }

  function handleFullscreenChange() {
    const nowFs = Boolean(getFullscreenEl());
    if (nowFs === isFullscreen) {
      mountOverlayIntoCorrectRoot();
      return;
    }
    isFullscreen = nowFs;
    mountOverlayIntoCorrectRoot();
    if (nowFs) {
      wasMinimizedBeforeFs = isMinimized;
      isMinimized = true;
      updateVisibility();
      if (pillEl) pillEl.classList.add("is-compact");
    } else {
      hideCompactTermCard();
      if (pillEl) pillEl.classList.remove("is-compact");
      isMinimized = wasMinimizedBeforeFs;
      updateVisibility();
    }
  }

  function hideCompactTermCard() {
    if (fsHideTimer) {
      clearTimeout(fsHideTimer);
      fsHideTimer = null;
    }
    if (fsCardEl) {
      fsCardEl.classList.add("ph-hidden");
    }
  }

  function scheduleCompactCardHide(delayMs = 7000) {
    if (fsHideTimer) clearTimeout(fsHideTimer);
    fsHideTimer = setTimeout(() => {
      fsHideTimer = null;
      if (fsCardEl) fsCardEl.classList.add("ph-hidden");
    }, delayMs);
  }

  function showCompactTermCard(entry) {
    if (!entry || !fsCardEl) return;
    const tier = entry.tier || "heavy";
    const tierBadge = tier === "acronym" ? "ACRONYM" : tier === "expert" ? "EXPERT" : "HEAVY";
    fsCardEl.innerHTML = `
      <div class="ph-fs-head">
        <div class="ph-meta-left">
          <span class="ph-badge">${escapeHtml(entry.category || "Term")}</span>
          <span class="ph-tier ${tier === "heavy" ? "is-heavy" : ""}">${tierBadge}</span>
        </div>
        <button type="button" class="ph-icon-btn" data-fs="close" title="Hide">×</button>
      </div>
      <div class="ph-fs-term">${escapeHtml(entry.term)}</div>
      <div class="ph-fs-meaning">${escapeHtml(entry.meaning)}</div>
      <div class="ph-fs-actions">
        <button type="button" class="ph-save-btn ${entry.saved ? "is-saved" : ""}" data-fs="save">${entry.saved ? "✓ Saved" : "+ Save"}</button>
        <button type="button" class="ph-action-btn" data-fs="expand" title="Open full panel">Open</button>
      </div>
      <div class="ph-fs-progress"></div>
    `;

    // Restart progress bar animation cleanly
    const bar = fsCardEl.querySelector(".ph-fs-progress");
    if (bar) {
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    }

    fsCardEl.querySelector("[data-fs='close']")?.addEventListener("click", hideCompactTermCard);
    fsCardEl.querySelector("[data-fs='save']")?.addEventListener("click", () => {
      saveEntryToDictionary(entry);
      const btn = fsCardEl.querySelector("[data-fs='save']");
      if (btn) {
        btn.textContent = "✓ Saved";
        btn.classList.add("is-saved");
      }
    });
    fsCardEl.querySelector("[data-fs='expand']")?.addEventListener("click", () => {
      hideCompactTermCard();
      isMinimized = false;
      updateVisibility();
    });

    fsCardEl.classList.remove("ph-hidden");
    scheduleCompactCardHide(7000);
  }

  function handleKeyDown(e) {
    if (!enabled || isMinimized) return;
    if (e.key === "Escape" && shadowHost && e.composedPath().includes(shadowHost)) {
      isMinimized = true;
      updateVisibility();
    }
  }

  function handleTextSelection() {
    if (!enabled) return;
    const selection = window.getSelection();
    if (!selection) return;
    const text = selection.toString().trim();
    if (shadowHost && selection.anchorNode && shadowHost.contains(selection.anchorNode)) return;
    if (!text || text.length < 2 || text.length > 44) return;
    if (text.split(/\s+/).length <= 3) handleManualLookup(text);
  }

  function applyPanelPosition() {
    const right = Math.max(8, Math.min(window.innerWidth - 180, savedPanelPos.right ?? 20));
    const top = Math.max(8, Math.min(window.innerHeight - 80, savedPanelPos.top ?? 76));
    if (panelEl) {
      panelEl.style.right = `${right}px`;
      panelEl.style.top = `${top}px`;
    }
    if (pillEl) {
      pillEl.style.right = `${right}px`;
      pillEl.style.top = `${top}px`;
    }
  }

  function bindDraggable(header, panel) {
    if (dragListenersBound || !header || !panel) return;
    dragListenersBound = true;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origRight = savedPanelPos.right;
    let origTop = savedPanelPos.top;

    header.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      const rect = panel.getBoundingClientRect();
      origRight = window.innerWidth - rect.right;
      origTop = rect.top;
      e.preventDefault();
    });

    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      savedPanelPos = {
        right: Math.max(8, Math.min(window.innerWidth - 180, origRight - dx)),
        top: Math.max(8, Math.min(window.innerHeight - 80, origTop + dy))
      };
      applyPanelPosition();
    });

    window.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      chrome.storage.local.set({ panelPos: savedPanelPos }).catch(() => {});
    });
  }

  function buildPanelShell() {
    panelEl.innerHTML = `
      <div class="ph-header">
        <div class="ph-brand">
          <span class="ph-wave"><span></span><span></span><span></span></span>
          <span class="ph-title">PodHelp</span>
          <span class="ph-ver">v3.1</span>
          <span class="ph-live-dot" title="Active"></span>
        </div>
        <div class="ph-controls">
          <button type="button" class="ph-icon-btn" data-action="minimize" title="Minimize (Esc)">–</button>
          <button type="button" class="ph-icon-btn" data-action="close" title="Turn off PodHelp">×</button>
        </div>
      </div>

      <div class="ph-mode-bar">
        <button type="button" class="ph-mode-btn" data-action="cc-mode"></button>
        <button type="button" class="ph-mode-btn" data-action="voice-mode"></button>
        <button type="button" class="ph-diff-btn" data-action="difficulty" title="Change heavy word threshold"></button>
      </div>

      <div class="ph-search-wrap">
        <form class="ph-search-form">
          <input type="text" class="ph-search-input" placeholder="Explain any heavy word or acronym…" />
          <button type="submit" class="ph-search-btn">Explain</button>
        </form>
      </div>

      <div class="ph-body">
        <div class="ph-live-box">
          <div class="ph-live-head">
            <span class="ph-live-source-label">Hearing now</span>
            <span class="ph-live-badge is-standby">Standby</span>
          </div>
          <div class="ph-live-text">Enable CC or tap Mic above to translate without captions.</div>
        </div>
        <div class="ph-toast-slot"></div>
        <div class="ph-card-slot"></div>
        <div class="ph-recent-slot"></div>
        <div class="ph-status"></div>
      </div>
    `;

    bindDraggable(panelEl.querySelector(".ph-header"), panelEl);

    panelEl.querySelector("[data-action='minimize']")?.addEventListener("click", () => {
      isMinimized = true;
      updateVisibility();
    });

    panelEl.querySelector("[data-action='close']")?.addEventListener("click", () => {
      chrome.runtime.sendMessage({ type: "SET_ENABLED", enabled: false }).catch(() => {});
      setEnabled(false);
    });

    panelEl.querySelector("[data-action='cc-mode']")?.addEventListener("click", () => {
      if (isYouTubeCaptionsOff()) {
        enableYouTubeCaptions();
      } else {
        showToast("Watching captions live");
        renderPanel();
      }
    });

    panelEl.querySelector("[data-action='voice-mode']")?.addEventListener("click", toggleVoiceListening);
    panelEl.querySelector("[data-action='difficulty']")?.addEventListener("click", cycleDifficulty);

    panelEl.querySelector(".ph-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = panelEl.querySelector(".ph-search-input");
      if (input && input.value.trim()) handleManualLookup(input.value.trim());
    });
  }

  function ensureOverlay() {
    if (shadowHost && shadowHost.isConnected) {
      mountOverlayIntoCorrectRoot();
      return;
    }
    shadowHost = document.createElement("div");
    shadowHost.id = "podhelp-root";
    shadowRoot = shadowHost.attachShadow({ mode: "open" });

    const styleLink = document.createElement("link");
    styleLink.rel = "stylesheet";
    styleLink.href = chrome.runtime.getURL("content/overlay.css");
    shadowRoot.appendChild(styleLink);

    panelEl = document.createElement("div");
    panelEl.className = "ph-panel ph-hidden";
    shadowRoot.appendChild(panelEl);
    buildPanelShell();

    pillEl = document.createElement("button");
    pillEl.type = "button";
    pillEl.className = "ph-pill ph-hidden";
    pillEl.innerHTML = `
      <span class="ph-wave"><span></span><span></span><span></span></span>
      <span>PodHelp</span>
      <span class="ph-pill-count">${recentEntries.length}</span>
    `;
    pillEl.addEventListener("click", () => {
      hideCompactTermCard();
      isMinimized = false;
      updateVisibility();
    });
    shadowRoot.appendChild(pillEl);

    fsCardEl = document.createElement("div");
    fsCardEl.className = "ph-fs-card ph-hidden";
    fsCardEl.addEventListener("mouseenter", () => {
      if (fsHideTimer) {
        clearTimeout(fsHideTimer);
        fsHideTimer = null;
      }
    });
    fsCardEl.addEventListener("mouseleave", () => {
      if (!fsCardEl.classList.contains("ph-hidden")) {
        scheduleCompactCardHide(3000);
      }
    });
    shadowRoot.appendChild(fsCardEl);

    applyPanelPosition();
    mountOverlayIntoCorrectRoot();
    renderPanel();
  }

  function updateVisibility() {
    ensureOverlay();
    if (!enabled) {
      panelEl.classList.add("ph-hidden");
      pillEl.classList.add("ph-hidden");
      hideCompactTermCard();
      return;
    }
    if (isMinimized) {
      panelEl.classList.add("ph-hidden");
      pillEl.classList.remove("ph-hidden");
    } else {
      hideCompactTermCard();
      panelEl.classList.remove("ph-hidden");
      pillEl.classList.add("ph-hidden");
    }
  }

  function sourceLabel(src) {
    if (src === "api") return "Dictionary API";
    if (src === "wiktionary") return "Wiktionary";
    if (src === "wiki") return "Wikipedia";
    if (src === "custom") return "Custom";
    return "Built-in";
  }

  function cycleDifficulty() {
    const order = ["heavy", "elite", "all"];
    const next = order[(order.indexOf(difficulty) + 1) % order.length];
    difficulty = next;
    chrome.runtime.sendMessage({ type: "SET_DIFFICULTY", difficulty: next }).catch(() => {});
    const label = next === "elite" ? "Elite (ultra-heavy only)" : next === "all" ? "Broad jargon" : "Heavy terms only";
    showToast(`Filter: ${label}`);
    renderPanel();
  }

  function renderPanel(toastText = "") {
    if (!panelEl) return;
    if (toastText) showToast(toastText);

    const diffLabel = difficulty === "elite" ? "Elite" : difficulty === "all" ? "Broad" : "Heavy";
    const ccOff = isYouTubeCaptionsOff();
    const hasFreshCaptions = Date.now() - captionsLiveAt < 5000;

    // Header wave & live dot
    const waveEl = panelEl.querySelector(".ph-header .ph-wave");
    const liveDotEl = panelEl.querySelector(".ph-header .ph-live-dot");
    if (waveEl) waveEl.className = `ph-wave ${isVoiceListening ? "is-voice" : ""}`;
    if (liveDotEl) {
      liveDotEl.className = `ph-live-dot ${isVoiceListening ? "is-voice" : ""}`;
      liveDotEl.title = isVoiceListening ? "Mic listening" : "Active";
    }
    const pillWaveEl = pillEl?.querySelector(".ph-wave");
    if (pillWaveEl) pillWaveEl.className = `ph-wave ${isVoiceListening ? "is-voice" : ""}`;

    // Mode bar buttons
    const ccBtn = panelEl.querySelector("[data-action='cc-mode']");
    if (ccBtn) {
      ccBtn.className = `ph-mode-btn ${ccOff ? "is-cc-off" : hasFreshCaptions || !isVoiceListening ? "is-active" : ""}`;
      ccBtn.textContent = ccOff ? "Enable CC" : "CC Live";
    }
    const voiceBtn = panelEl.querySelector("[data-action='voice-mode']");
    if (voiceBtn) {
      voiceBtn.className = `ph-mode-btn ${isVoiceListening ? "is-recording" : ""}`;
      voiceBtn.textContent = isVoiceListening ? "■ Stop Mic" : "Start Mic";
    }
    const diffBtn = panelEl.querySelector("[data-action='difficulty']");
    if (diffBtn) diffBtn.textContent = diffLabel;

    // Live ticker & toast
    updateLiveTickerOnly();
    updateToastSlot();

    // Term card slot (animate only when the term actually changes!)
    const cardSlot = panelEl.querySelector(".ph-card-slot");
    if (cardSlot) {
      const nextTermKey = currentEntry ? currentEntry.term.toLowerCase().trim() : "";
      const isNewTerm = Boolean(nextTermKey && nextTermKey !== lastRenderedTermKey);
      lastRenderedTermKey = nextTermKey;

      if (currentEntry) {
        const tier = currentEntry.tier || "heavy";
        const tierBadge = tier === "acronym" ? "ACRONYM" : tier === "expert" ? "EXPERT" : "HEAVY";
        cardSlot.innerHTML = `
          <div class="ph-card ${isNewTerm ? "is-entering" : ""}">
            <div class="ph-card-meta">
              <div class="ph-meta-left">
                <span class="ph-badge">${escapeHtml(currentEntry.category || "Term")}</span>
                <span class="ph-tier ${tier === "heavy" ? "is-heavy" : ""}">${tierBadge}</span>
              </div>
              <span class="ph-source-tag">${sourceLabel(currentEntry.source)}</span>
            </div>
            <div class="ph-term-row">
              <div class="ph-term">${escapeHtml(currentEntry.term)}</div>
              ${currentEntry.phonetic ? `<span class="ph-phonetic">${escapeHtml(currentEntry.phonetic)}</span>` : ""}
            </div>
            <div class="ph-meaning-box">
              <div class="ph-simple-label">In simple words</div>
              <div class="ph-meaning">${escapeHtml(currentEntry.meaning)}</div>
            </div>
            ${currentEntry.example ? `<div class="ph-example">"${escapeHtml(currentEntry.example)}"</div>` : ""}
            ${currentEntry.contextSentence ? `<div class="ph-context"><strong>Heard:</strong> "${escapeHtml(currentEntry.contextSentence)}"</div>` : ""}
            <div class="ph-card-actions">
              <button type="button" class="ph-save-btn ${currentEntry.saved ? "is-saved" : ""}" data-action="save">
                ${currentEntry.saved ? "✓ Saved" : "+ Save"}
              </button>
              <button type="button" class="ph-action-btn" data-action="copy" title="Copy simple meaning">Copy</button>
              <button type="button" class="ph-action-btn" data-action="speak" title="Pronounce word">Listen</button>
              <button type="button" class="ph-action-btn" data-action="dismiss" title="Clear card">×</button>
            </div>
          </div>
        `;

        cardSlot.querySelector("[data-action='save']")?.addEventListener("click", () => {
          if (currentEntry) saveEntryToDictionary(currentEntry);
        });
        cardSlot.querySelector("[data-action='copy']")?.addEventListener("click", () => {
          if (currentEntry) copyText(`${currentEntry.term}: ${currentEntry.meaning}`);
        });
        cardSlot.querySelector("[data-action='speak']")?.addEventListener("click", () => {
          if (currentEntry) speakWord(currentEntry.term);
        });
        cardSlot.querySelector("[data-action='dismiss']")?.addEventListener("click", () => {
          currentEntry = null;
          lastRenderedTermKey = "";
          renderPanel();
        });
      } else {
        cardSlot.innerHTML = `
          <div class="ph-empty">
            <div class="ph-empty-title">No fluff — only heavy terms</div>
            <div class="ph-empty-sub">
              Works seamlessly with <strong>CC captions</strong> or <strong>Mic mode</strong>. Highlight or type any tough word anytime.
            </div>
          </div>
        `;
      }
    }

    // Recent chips slot
    const recentSlot = panelEl.querySelector(".ph-recent-slot");
    if (recentSlot) {
      if (recentEntries.length) {
        recentSlot.innerHTML = `
          <div class="ph-recent-section">
            <div class="ph-recent-label">Session history (${recentEntries.length})</div>
            <div class="ph-chips">
              ${recentEntries
                .map((item) => {
                  const active = currentEntry && item.term.toLowerCase() === currentEntry.term.toLowerCase();
                  return `<button type="button" class="ph-chip ${active ? "is-active" : ""}" data-term="${escapeHtml(item.term)}">${escapeHtml(item.term)}</button>`;
                })
                .join("")}
            </div>
          </div>
        `;
        recentSlot.querySelectorAll(".ph-chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            const term = chip.getAttribute("data-term");
            const found = recentEntries.find((e) => e.term === term);
            if (found) {
              currentEntry = found;
              renderPanel();
            }
          });
        });
      } else {
        recentSlot.innerHTML = "";
      }
    }

    // Footer status
    const statusEl = panelEl.querySelector(".ph-status");
    if (statusEl) {
      const modeText = isVoiceListening && hasFreshCaptions ? "CC + Mic" : isVoiceListening ? "Mic" : "CC";
      statusEl.innerHTML = `
        <span>${Object.keys(dictionaryMap).length} terms cached</span>
        <span>${modeText} · ${diffLabel}</span>
      `;
    }
  }

  function setEnabled(nextState) {
    enabled = Boolean(nextState);
    if (enabled) {
      isMinimized = false;
      ensureOverlay();
      updateVisibility();
      startWatchingCaptions();
    } else {
      stopWatchingCaptions();
      updateVisibility();
    }
  }

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!message) return;
    if (message.type === "PODHELP_STATE") {
      setEnabled(message.enabled);
      sendResponse({ ok: true });
    } else if (message.type === "PODHELP_AUTO_LOOKUP") {
      autoLookup = Boolean(message.autoLookup);
      renderPanel();
      sendResponse({ ok: true });
    } else if (message.type === "PODHELP_DIFFICULTY") {
      difficulty = message.difficulty || "heavy";
      renderPanel();
      sendResponse({ ok: true });
    } else if (message.type === "PODHELP_TOGGLE_VOICE") {
      if (!enabled) setEnabled(true);
      const listening = toggleVoiceListening();
      sendResponse({ ok: true, listening });
    } else if (message.type === "PODHELP_GET_VOICE_STATUS") {
      sendResponse({ ok: true, listening: isVoiceListening });
    } else if (message.type === "PODHELP_DEMO_TERM") {
      const sample = message.entry || dictionaryMap["paradigm shift"] || Object.values(dictionaryMap)[0];
      if (sample) {
        if (!enabled) setEnabled(true);
        isMinimized = false;
        updateVisibility();
        liveCaptionLine = "That epistemology argument highlights a huge paradigm shift in modern macroeconomics.";
        showEntry({ ...sample, tier: "expert", contextSentence: liveCaptionLine }, "Live translation preview");
      }
      sendResponse({ ok: true });
    } else if (message.type === "PODHELP_REFRESH_DICT") {
      loadDictionary().then(() => renderPanel());
      sendResponse({ ok: true });
    }
  });

  (async () => {
    await loadDictionary();
    const state = await chrome.storage.local.get(["enabled", "autoLookup", "difficulty", "panelPos"]);
    autoLookup = state.autoLookup !== false;
    difficulty = state.difficulty || "heavy";
    if (state.panelPos && typeof state.panelPos.right === "number" && typeof state.panelPos.top === "number") {
      savedPanelPos = state.panelPos;
    }
    if (state.enabled) setEnabled(true);
  })();
})();

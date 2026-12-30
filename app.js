(function () {
  "use strict";

  const STORAGE_KEY = "dsa500-progress-v1";
  const THEME_KEY = "dsa500-theme";
  const SYNC_CFG_KEY = "dsa500-sync-cfg-v1";
  const IDB_NAME = "DSA500DB";
  const IDB_STORE = "progress";
  const IDB_KEY = "main";

  const topics = Array.isArray(window.DSA_TOPICS) ? window.DSA_TOPICS : [];
  const problems = Array.isArray(window.DSA_PROBLEMS) ? window.DSA_PROBLEMS : [];

  const problemById = new Map();
  for (const p of problems) {
    problemById.set(p.id, p);
  }

  let state = loadStateSync();
  let syncCfg = loadSyncCfg();
  let activeModalProblemId = null;
  let lastHighlightedRow = null;
  let linkedFileHandle = null;
  let autoSyncTimer = null;

  const filters = {
    query: "",
    difficulty: "All",
    status: "All",
    confidence: "All"
  };

  // DOM References
  const dom = {
    accordion: document.getElementById("curriculum-accordion"),
    searchInput: document.getElementById("search-input"),
    diffFilters: document.getElementById("difficulty-filters"),
    statusFilters: document.getElementById("status-filters"),
    confFilters: document.getElementById("confidence-filters"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    randomBtn: document.getElementById("random-btn"),
    toggleAllBtn: document.getElementById("toggle-all-btn"),
    statusBanner: document.getElementById("status-banner"),
    visibleCount: document.getElementById("visible-count"),
    totalCount: document.getElementById("total-count"),
    globalSolvedCount: document.getElementById("global-solved-count"),
    globalPct: document.getElementById("global-pct"),
    globalProgressBar: document.getElementById("global-progress-bar"),
    globalProgressFill: document.getElementById("global-progress-fill"),
    countEasy: document.getElementById("count-easy"),
    countMedium: document.getElementById("count-medium"),
    countHard: document.getElementById("count-hard"),
    countStarred: document.getElementById("count-starred"),
    countR: document.getElementById("count-r"),
    countY: document.getElementById("count-y"),
    countG: document.getElementById("count-g"),
    saveIndicatorText: document.getElementById("save-indicator-text"),
    themeToggle: document.getElementById("theme-toggle"),
    themeLabel: document.getElementById("theme-label"),

    // Solution Dialog
    dialog: document.getElementById("solution-dialog"),
    modalId: document.getElementById("modal-id"),
    modalConcept: document.getElementById("modal-concept"),
    modalSubtopic: document.getElementById("modal-subtopic"),
    modalDifficulty: document.getElementById("modal-difficulty"),
    modalTitle: document.getElementById("modal-title"),
    modalLcLink: document.getElementById("modal-lc-link"),
    modalDescription: document.getElementById("modal-description"),
    modalIntuition: document.getElementById("modal-intuition"),
    modalApproach: document.getElementById("modal-approach"),
    modalTime: document.getElementById("modal-time"),
    modalSpace: document.getElementById("modal-space"),
    modalCode: document.getElementById("modal-code"),
    codeCard: document.getElementById("code-card"),
    codeLangLabel: document.getElementById("code-lang-label"),
    langSwitcher: document.getElementById("lang-switcher"),
    wrapToggleBtn: document.getElementById("wrap-toggle-btn"),
    copyCodeBtn: document.getElementById("copy-code-btn"),
    copyIconDefault: document.getElementById("copy-icon-default"),
    copyIconDone: document.getElementById("copy-icon-done"),
    sectionIntuition: document.getElementById("section-intuition"),
    sectionApproach: document.getElementById("section-approach"),
    sectionCode: document.getElementById("section-code"),
    revealIntuitionBtn: document.getElementById("reveal-intuition-btn"),
    revealApproachBtn: document.getElementById("reveal-approach-btn"),
    revealCodeBtn: document.getElementById("reveal-code-btn"),
    revealAllBtn: document.getElementById("reveal-all-btn"),
    modalSolvedCheckbox: document.getElementById("modal-solved-checkbox"),
    modalStarBtn: document.getElementById("modal-star-btn"),
    modalStarText: document.getElementById("modal-star-text"),

    // Backup & Sync Dialog
    syncOpenBtn: document.getElementById("sync-open-btn"),
    syncDialog: document.getElementById("sync-dialog"),
    syncLocalStats: document.getElementById("sync-local-stats"),
    exportBtn: document.getElementById("export-btn"),
    importInput: document.getElementById("import-input"),
    linkFileBtn: document.getElementById("link-file-btn"),
    linkedFileStatus: document.getElementById("linked-file-status"),
    gistTokenInput: document.getElementById("gist-token-input"),
    gistIdInput: document.getElementById("gist-id-input"),
    gistPushBtn: document.getElementById("gist-push-btn"),
    gistPullBtn: document.getElementById("gist-pull-btn"),
    gistAutosyncCb: document.getElementById("gist-autosync-cb"),
    gistStatusMsg: document.getElementById("gist-status-msg"),
    lcCopyScriptBtn: document.getElementById("lc-copy-script-btn"),
    lcIdsInput: document.getElementById("lc-ids-input"),
    lcImportIdsBtn: document.getElementById("lc-import-ids-btn"),
    lcImportStatus: document.getElementById("lc-import-status")
  };

  const rowRefs = new Map();
  const topicRefs = new Map();

  // ==========================================================================
  // STATE & DUAL LOCAL PERSISTENCE (localStorage + IndexedDB + File Handle)
  // ==========================================================================
  function defaultState() {
    return {
      solved: {},
      starred: {},
      confidence: {},
      openTopics: {},
      preferredLang: "python",
      codeWrap: false,
      seededLcPublic: false,
      updatedAt: 0
    };
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== "object") return defaultState();
    return {
      solved: raw.solved && typeof raw.solved === "object" ? raw.solved : {},
      starred: raw.starred && typeof raw.starred === "object" ? raw.starred : {},
      confidence: raw.confidence && typeof raw.confidence === "object" ? raw.confidence : {},
      openTopics: raw.openTopics && typeof raw.openTopics === "object" ? raw.openTopics : {},
      preferredLang: raw.preferredLang === "cpp" ? "cpp" : "python",
      codeWrap: Boolean(raw.codeWrap),
      seededLcPublic: Boolean(raw.seededLcPublic),
      updatedAt: typeof raw.updatedAt === "number" ? raw.updatedAt : 0
    };
  }

  function loadStateSync() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function openIDB() {
    return new Promise(function (resolve, reject) {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function () {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function writeIDB(snapshot) {
    return openIDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(snapshot, IDB_KEY);
        tx.oncomplete = function () { db.close(); resolve(); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      });
    }).catch(function () {});
  }

  function readIDB() {
    return openIDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = function () { db.close(); resolve(req.result || null); };
        req.onerror = function () { db.close(); reject(req.error); };
      });
    }).catch(function () { return null; });
  }

  function stateScore(s) {
    return Object.keys(s.solved).length + Object.keys(s.starred).length + Object.keys(s.confidence).length;
  }

  function recoverFromIDBIfNeeded() {
    readIDB().then(function (idbRaw) {
      if (!idbRaw) {
        if (stateScore(state) > 0) writeIDB(state);
        return;
      }
      const idbState = normalizeState(idbRaw);
      const localHasData = stateScore(state) > 0;
      const idbHasMore = idbState.updatedAt > state.updatedAt || (!localHasData && stateScore(idbState) > 0);
      if (idbHasMore) {
        state = idbState;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
        syncAllRowsFromState();
        updateAllStats();
        applyFilters();
        updateSyncStatsDisplay();
        flashSaveIndicator("RECOVERED");
      }
    });
  }

  function flashSaveIndicator(label) {
    if (!dom.saveIndicatorText) return;
    dom.saveIndicatorText.textContent = label || "SAVED";
    if (label && label !== "SAVED") {
      setTimeout(function () {
        dom.saveIndicatorText.textContent = "SAVED";
      }, 1600);
    }
  }

  function saveState(triggerAutoSync) {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    writeIDB(state);
    flashSaveIndicator("SAVED");

    if (linkedFileHandle) {
      writeLinkedFile().catch(function () {});
    }

    if (triggerAutoSync !== false && syncCfg.autoSync && syncCfg.token && syncCfg.gistId) {
      clearTimeout(autoSyncTimer);
      autoSyncTimer = setTimeout(function () {
        pushToGist(true);
      }, 1800);
    }
  }

  // ==========================================================================
  // THEME MANAGEMENT
  // ==========================================================================
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

  function getRenderedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return darkMedia.matches ? "dark" : "light";
  }

  function applyTheme(storedValue) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (storedValue === "light" || storedValue === "dark") {
      if (meta) meta.content = storedValue;
      document.documentElement.setAttribute("data-theme", storedValue);
    } else {
      if (meta) meta.content = "light dark";
      document.documentElement.removeAttribute("data-theme");
    }
    updateThemeLabel();
  }

  function updateThemeLabel() {
    const current = getRenderedTheme();
    dom.themeLabel.textContent = current === "dark" ? "LIGHT" : "DARK";
    dom.themeToggle.setAttribute(
      "aria-label",
      current === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  function toggleTheme() {
    const current = getRenderedTheme();
    const target = current === "dark" ? "light" : "dark";
    const system = darkMedia.matches ? "dark" : "light";
    try {
      if (target === system) {
        localStorage.removeItem(THEME_KEY);
        applyTheme(null);
      } else {
        localStorage.setItem(THEME_KEY, target);
        applyTheme(target);
      }
    } catch (e) {
      applyTheme(target);
    }
  }

  darkMedia.addEventListener("change", updateThemeLabel);
  window.addEventListener("storage", function (e) {
    if (e.key === THEME_KEY) {
      applyTheme(e.newValue);
    } else if (e.key === STORAGE_KEY) {
      state = loadStateSync();
      syncAllRowsFromState();
      updateAllStats();
      applyFilters();
    }
  });

  // ==========================================================================
  // C++ & PYTHON SYNTAX HIGHLIGHTING TOKENIZER (Safe DOM node construction)
  // ==========================================================================
  const CPP_KEYWORDS = new Set([
    "alignas", "alignof", "and", "and_eq", "asm", "auto", "bitand", "bitor",
    "bool", "break", "case", "catch", "char", "char16_t", "char32_t", "class",
    "compl", "const", "constexpr", "const_cast", "continue", "decltype", "default",
    "delete", "do", "double", "dynamic_cast", "else", "enum", "explicit", "export",
    "extern", "false", "float", "for", "friend", "goto", "if", "inline", "int",
    "long", "mutable", "namespace", "new", "noexcept", "not", "not_eq", "nullptr",
    "operator", "or", "or_eq", "private", "protected", "public", "register",
    "reinterpret_cast", "return", "short", "signed", "sizeof", "static",
    "static_assert", "static_cast", "struct", "switch", "template", "this",
    "thread_local", "throw", "true", "try", "typedef", "typeid", "typename",
    "union", "unsigned", "using", "virtual", "void", "volatile", "wchar_t",
    "while", "xor", "xor_eq", "size_t"
  ]);

  const PY_KEYWORDS = new Set([
    "False", "None", "True", "and", "as", "assert", "async", "await", "break",
    "class", "continue", "def", "del", "elif", "else", "except", "finally",
    "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal",
    "not", "or", "pass", "raise", "return", "try", "while", "with", "yield",
    "self"
  ]);

  function renderHighlightedCode(codeEl, sourceText, lang) {
    codeEl.textContent = "";
    const kwSet = lang === "cpp" ? CPP_KEYWORDS : PY_KEYWORDS;
    const isCpp = lang === "cpp";
    const frag = document.createDocumentFragment();

    const len = sourceText.length;
    let i = 0;

    function emit(cls, text) {
      if (!cls) {
        frag.appendChild(document.createTextNode(text));
        return;
      }
      const span = document.createElement("span");
      span.className = cls;
      span.textContent = text;
      frag.appendChild(span);
    }

    while (i < len) {
      const ch = sourceText[i];

      // Whitespace
      if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") {
        let j = i + 1;
        while (j < len && (sourceText[j] === " " || sourceText[j] === "\t" || sourceText[j] === "\n" || sourceText[j] === "\r")) {
          j++;
        }
        emit(null, sourceText.slice(i, j));
        i = j;
        continue;
      }

      // Comments
      if (isCpp && ch === "/" && sourceText[i + 1] === "/") {
        let j = i + 2;
        while (j < len && sourceText[j] !== "\n") j++;
        emit("tok-comment", sourceText.slice(i, j));
        i = j;
        continue;
      }
      if (isCpp && ch === "/" && sourceText[i + 1] === "*") {
        const end = sourceText.indexOf("*/", i + 2);
        const j = end === -1 ? len : end + 2;
        emit("tok-comment", sourceText.slice(i, j));
        i = j;
        continue;
      }
      if (!isCpp && ch === "#") {
        let j = i + 1;
        while (j < len && sourceText[j] !== "\n") j++;
        emit("tok-comment", sourceText.slice(i, j));
        i = j;
        continue;
      }

      // Strings
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let j = i + 1;
        while (j < len) {
          if (sourceText[j] === "\\") {
            j += 2;
          } else if (sourceText[j] === quote) {
            j++;
            break;
          } else {
            j++;
          }
        }
        emit("tok-str", sourceText.slice(i, j));
        i = j;
        continue;
      }

      // Numbers
      if ((ch >= "0" && ch <= "9")) {
        let j = i + 1;
        while (j < len && /[0-9a-fA-FxXoObB._eE]/.test(sourceText[j])) j++;
        emit("tok-num", sourceText.slice(i, j));
        i = j;
        continue;
      }

      // Identifiers & Keywords
      if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z") || ch === "_") {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_]/.test(sourceText[j])) j++;
        const word = sourceText.slice(i, j);
        emit(kwSet.has(word) ? "tok-kw" : "tok-ident", word);
        i = j;
        continue;
      }

      // Coral-tinted operators matching reference screenshot (<, >, &, =, +, -, *, /, !, |, ^, %, ~)
      if ("<>+-*/=&|!^%~?".includes(ch)) {
        emit("tok-kw", ch);
        i++;
        continue;
      }

      // Crisp off-white punctuation: ( ) { } [ ] ; : , .
      emit("tok-punct", ch);
      i++;
    }

    codeEl.appendChild(frag);
  }

  // ==========================================================================
  // SVG HELPER ELEMENTS
  // ==========================================================================
  function createSvg(width, height, pathNodes) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.25");
    svg.setAttribute("aria-hidden", "true");
    for (const nodeSpec of pathNodes) {
      const el = document.createElementNS(ns, nodeSpec.tag);
      for (const [k, v] of Object.entries(nodeSpec.attrs)) {
        el.setAttribute(k, v);
      }
      svg.appendChild(el);
    }
    return svg;
  }

  function createChevronIcon() {
    const svg = createSvg(14, 14, [
      { tag: "polyline", attrs: { points: "6 3 11 8 6 13" } }
    ]);
    svg.classList.add("topic-chevron");
    return svg;
  }

  function createStarIcon() {
    return createSvg(13, 13, [
      {
        tag: "polygon",
        attrs: {
          points: "8 1.5 10 5.6 14.5 6.2 11.2 9.4 12 13.9 8 11.8 4 13.9 4.8 9.4 1.5 6.2 6 5.6"
        }
      }
    ]);
  }

  function createExternalIcon() {
    return createSvg(11, 11, [
      { tag: "path", attrs: { d: "M6 3H3v10h10v-3" } },
      { tag: "polyline", attrs: { points: "9 2 14 2 14 7" } },
      { tag: "line", attrs: { x1: "7", y1: "9", x2: "14", y2: "2" } }
    ]);
  }

  // ==========================================================================
  // RENDER CURRICULUM
  // ==========================================================================
  function renderCurriculum() {
    dom.accordion.textContent = "";
    rowRefs.clear();
    topicRefs.clear();

    const grouped = new Map();
    for (const t of topics) {
      grouped.set(t.topic, []);
    }
    for (const p of problems) {
      if (!grouped.has(p.concept)) {
        grouped.set(p.concept, []);
      }
      grouped.get(p.concept).push(p);
    }

    const fragment = document.createDocumentFragment();

    for (const t of topics) {
      const topicProblems = grouped.get(t.topic) || [];
      const details = document.createElement("details");
      details.className = "topic-details";
      details.dataset.topicId = t.id;
      if (state.openTopics[t.id]) {
        details.open = true;
      }

      const summary = document.createElement("summary");
      summary.className = "topic-summary";

      const left = document.createElement("div");
      left.className = "topic-left";
      left.appendChild(createChevronIcon());

      const idSpan = document.createElement("span");
      idSpan.className = "topic-id mono";
      idSpan.textContent = t.id;
      left.appendChild(idSpan);

      const nameWrap = document.createElement("div");
      nameWrap.className = "topic-name-wrap";

      const nameSpan = document.createElement("span");
      nameSpan.className = "topic-name";
      nameSpan.textContent = t.topic;
      nameWrap.appendChild(nameSpan);

      const subtopicsSpan = document.createElement("span");
      subtopicsSpan.className = "topic-subtopics mono";
      subtopicsSpan.textContent = t.subtopics.join(" · ");
      nameWrap.appendChild(subtopicsSpan);

      left.appendChild(nameWrap);
      summary.appendChild(left);

      const right = document.createElement("div");
      right.className = "topic-right";

      const countSpan = document.createElement("span");
      countSpan.className = "topic-count mono";
      const countStrong = document.createElement("strong");
      countStrong.textContent = "0";
      const countTotal = document.createTextNode(" / " + topicProblems.length);
      countSpan.appendChild(countStrong);
      countSpan.appendChild(countTotal);
      right.appendChild(countSpan);

      const miniBar = document.createElement("div");
      miniBar.className = "topic-mini-bar";
      const miniFill = document.createElement("div");
      miniFill.className = "topic-mini-fill";
      miniFill.style.width = "0%";
      miniBar.appendChild(miniFill);
      right.appendChild(miniBar);

      summary.appendChild(right);
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "topic-body";

      const tableHead = document.createElement("div");
      tableHead.className = "problem-table-head mono";
      const headLabels = ["DONE", "LC #", "PROBLEM", "SUBTOPIC", "LEVEL", "RECALL", "ACTIONS"];
      for (const lbl of headLabels) {
        const cell = document.createElement("span");
        cell.textContent = lbl;
        if (lbl === "ACTIONS") cell.style.textAlign = "right";
        tableHead.appendChild(cell);
      }
      body.appendChild(tableHead);

      for (const p of topicProblems) {
        const row = createProblemRow(p);
        body.appendChild(row);
      }

      details.appendChild(body);
      fragment.appendChild(details);

      topicRefs.set(t.id, {
        topic: t,
        details: details,
        countStrong: countStrong,
        miniFill: miniFill,
        problems: topicProblems
      });
    }

    const emptyState = document.createElement("div");
    emptyState.id = "empty-state";
    emptyState.className = "empty-state mono";
    emptyState.hidden = true;
    emptyState.textContent = "NO PROBLEMS MATCH ACTIVE SEARCH OR FILTERS.";
    fragment.appendChild(emptyState);

    dom.accordion.appendChild(fragment);
    dom.totalCount.textContent = String(problems.length);
    dom.globalProgressBar.setAttribute("aria-valuemax", String(problems.length || 500));
  }

  function createProblemRow(p) {
    const row = document.createElement("div");
    row.className = "problem-row";
    row.dataset.id = String(p.id);

    const cbLabel = document.createElement("label");
    cbLabel.className = "checkbox-control";
    cbLabel.title = "Mark #" + p.id + " as solved";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.dataset.action = "toggle-solve";
    cb.dataset.id = String(p.id);
    cb.setAttribute("aria-label", "Mark " + p.title + " as solved");
    const cbBox = document.createElement("span");
    cbBox.className = "checkbox-box";
    cbBox.setAttribute("aria-hidden", "true");
    cbLabel.appendChild(cb);
    cbLabel.appendChild(cbBox);
    row.appendChild(cbLabel);

    const idEl = document.createElement("span");
    idEl.className = "problem-id mono";
    idEl.textContent = "#" + String(p.id).padStart(4, "0");
    row.appendChild(idEl);

    const titleCell = document.createElement("div");
    titleCell.className = "problem-title-cell";
    const link = document.createElement("a");
    link.className = "problem-title-link";
    link.href = p.leetcode_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const linkText = document.createElement("span");
    linkText.className = "problem-title-text";
    linkText.textContent = p.title;
    link.appendChild(linkText);
    link.appendChild(createExternalIcon());
    titleCell.appendChild(link);
    row.appendChild(titleCell);

    const subtopicEl = document.createElement("span");
    subtopicEl.className = "problem-subtopic-cell mono";
    subtopicEl.textContent = p.subtopic;
    subtopicEl.title = p.subtopic;
    row.appendChild(subtopicEl);

    const diffEl = document.createElement("span");
    diffEl.className = "diff-badge mono";
    diffEl.dataset.diff = p.difficulty;
    diffEl.textContent = p.difficulty;
    row.appendChild(diffEl);

    const confGroup = document.createElement("div");
    confGroup.className = "confidence-group";
    confGroup.setAttribute("role", "group");
    confGroup.setAttribute("aria-label", "Spaced repetition confidence for " + p.title);

    const confMeta = [
      { key: "R", label: "[R]", title: "Red: Review in 2-3 days" },
      { key: "Y", label: "[Y]", title: "Yellow: Review in 1 week" },
      { key: "G", label: "[G]", title: "Green: Review in 3-4 weeks" }
    ];
    const confButtons = {};
    for (const c of confMeta) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "conf-btn";
      btn.dataset.action = "set-conf";
      btn.dataset.id = String(p.id);
      btn.dataset.conf = c.key;
      btn.title = c.title;
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = c.label;
      confGroup.appendChild(btn);
      confButtons[c.key] = btn;
    }
    row.appendChild(confGroup);

    const actionsEl = document.createElement("div");
    actionsEl.className = "row-actions";

    const starBtn = document.createElement("button");
    starBtn.type = "button";
    starBtn.className = "star-btn";
    starBtn.dataset.action = "toggle-star";
    starBtn.dataset.id = String(p.id);
    starBtn.setAttribute("aria-pressed", "false");
    starBtn.setAttribute("aria-label", "Star " + p.title);
    starBtn.title = "Bookmark for later revision";
    starBtn.appendChild(createStarIcon());
    actionsEl.appendChild(starBtn);

    const solBtn = document.createElement("button");
    solBtn.type = "button";
    solBtn.className = "btn-outline btn-sm mono";
    solBtn.dataset.action = "open-solution";
    solBtn.dataset.id = String(p.id);
    solBtn.textContent = "SOLUTION";
    actionsEl.appendChild(solBtn);

    row.appendChild(actionsEl);

    rowRefs.set(p.id, {
      problem: p,
      row: row,
      checkbox: cb,
      starBtn: starBtn,
      confButtons: confButtons,
      link: link
    });

    syncRowState(p.id);
    return row;
  }

  function syncRowState(id) {
    const ref = rowRefs.get(id);
    if (!ref) return;
    const isSolved = Boolean(state.solved[id]);
    const isStarred = Boolean(state.starred[id]);
    const conf = state.confidence[id] || null;

    ref.checkbox.checked = isSolved;
    ref.row.classList.toggle("is-solved", isSolved);
    ref.starBtn.setAttribute("aria-pressed", isStarred ? "true" : "false");
    for (const k of ["R", "Y", "G"]) {
      ref.confButtons[k].setAttribute("aria-pressed", conf === k ? "true" : "false");
    }
  }

  function syncAllRowsFromState() {
    for (const id of rowRefs.keys()) {
      syncRowState(id);
    }
    for (const [topicId, tRef] of topicRefs.entries()) {
      tRef.details.open = Boolean(state.openTopics[topicId]);
    }
    syncCodeControlsUI();
    updateExpandAllButtonState();
  }

  // ==========================================================================
  // STATS & PROGRESS COUNTERS
  // ==========================================================================
  function updateAllStats() {
    let solvedTotal = 0;
    let easyTotal = 0, easySolved = 0;
    let medTotal = 0, medSolved = 0;
    let hardTotal = 0, hardSolved = 0;
    let starredTotal = 0;
    let rCount = 0, yCount = 0, gCount = 0;

    for (const p of problems) {
      const isSolved = Boolean(state.solved[p.id]);
      if (isSolved) solvedTotal++;
      if (state.starred[p.id]) starredTotal++;

      const conf = state.confidence[p.id];
      if (conf === "R") rCount++;
      else if (conf === "Y") yCount++;
      else if (conf === "G") gCount++;

      if (p.difficulty === "Easy") {
        easyTotal++;
        if (isSolved) easySolved++;
      } else if (p.difficulty === "Medium") {
        medTotal++;
        if (isSolved) medSolved++;
      } else if (p.difficulty === "Hard") {
        hardTotal++;
        if (isSolved) hardSolved++;
      }
    }

    const total = problems.length;
    const pct = total > 0 ? ((solvedTotal / total) * 100).toFixed(1) : "0.0";

    dom.globalSolvedCount.textContent = solvedTotal + " / " + total;
    dom.globalPct.textContent = "(" + pct + "%)";
    dom.globalProgressBar.setAttribute("aria-valuenow", String(solvedTotal));
    dom.globalProgressFill.style.width = pct + "%";

    dom.countEasy.textContent = easySolved + "/" + easyTotal;
    dom.countMedium.textContent = medSolved + "/" + medTotal;
    dom.countHard.textContent = hardSolved + "/" + hardTotal;
    dom.countStarred.textContent = String(starredTotal);
    dom.countR.textContent = String(rCount);
    dom.countY.textContent = String(yCount);
    dom.countG.textContent = String(gCount);

    for (const tRef of topicRefs.values()) {
      let tSolved = 0;
      for (const p of tRef.problems) {
        if (state.solved[p.id]) tSolved++;
      }
      tRef.countStrong.textContent = String(tSolved);
      const tTotal = tRef.problems.length;
      const tPct = tTotal > 0 ? (tSolved / tTotal) * 100 : 0;
      tRef.miniFill.style.width = tPct.toFixed(1) + "%";
      tRef.details.classList.toggle("is-complete", tTotal > 0 && tSolved === tTotal);
    }
  }

  // ==========================================================================
  // SEARCH & FILTERS
  // ==========================================================================
  function hasActiveFilters() {
    return (
      filters.query.trim() !== "" ||
      filters.difficulty !== "All" ||
      filters.status !== "All" ||
      filters.confidence !== "All"
    );
  }

  function matchesFilters(p) {
    if (filters.difficulty !== "All" && p.difficulty !== filters.difficulty) {
      return false;
    }
    const isSolved = Boolean(state.solved[p.id]);
    const isStarred = Boolean(state.starred[p.id]);
    if (filters.status === "Solved" && !isSolved) return false;
    if (filters.status === "Unsolved" && isSolved) return false;
    if (filters.status === "Starred" && !isStarred) return false;

    if (filters.confidence !== "All" && state.confidence[p.id] !== filters.confidence) {
      return false;
    }

    const q = filters.query.trim().toLowerCase();
    if (q !== "") {
      const cleanQ = q.startsWith("#") ? q.slice(1) : q;
      const idStr = String(p.id);
      const hit =
        idStr.includes(cleanQ) ||
        p.title.toLowerCase().includes(q) ||
        p.subtopic.toLowerCase().includes(q) ||
        p.concept.toLowerCase().includes(q);
      if (!hit) return false;
    }
    return true;
  }

  function applyFilters() {
    const filtering = hasActiveFilters();
    dom.resetFiltersBtn.hidden = !filtering;

    let visibleTotal = 0;

    for (const [topicId, tRef] of topicRefs.entries()) {
      let topicMatches = 0;
      for (const p of tRef.problems) {
        const ref = rowRefs.get(p.id);
        const match = matchesFilters(p);
        ref.row.hidden = !match;
        if (match) {
          topicMatches++;
          visibleTotal++;
        }
      }
      tRef.details.hidden = topicMatches === 0;
      if (filtering && topicMatches > 0) {
        tRef.details.open = true;
      } else if (!filtering) {
        tRef.details.open = Boolean(state.openTopics[topicId]);
      }
    }

    dom.visibleCount.textContent = String(visibleTotal);
    const emptyEl = document.getElementById("empty-state");
    if (emptyEl) {
      emptyEl.hidden = visibleTotal > 0;
    }
    updateExpandAllButtonState();
  }

  // ==========================================================================
  // RANDOM PROBLEM GENERATOR
  // ==========================================================================
  function pickRandomProblem() {
    const candidates = problems.filter(function (p) {
      return !state.solved[p.id] && matchesFilters(p);
    });

    if (candidates.length === 0) {
      showBanner("NO UNSOLVED PROBLEMS MATCH THE CURRENT FILTERS.");
      return;
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    const topicObj = topics.find(function (t) { return t.topic === chosen.concept; });
    if (topicObj && topicRefs.has(topicObj.id)) {
      const tRef = topicRefs.get(topicObj.id);
      tRef.details.hidden = false;
      tRef.details.open = true;
      state.openTopics[topicObj.id] = true;
      saveState(false);
    }

    const ref = rowRefs.get(chosen.id);
    if (ref) {
      if (lastHighlightedRow) {
        lastHighlightedRow.classList.remove("is-highlighted");
      }
      ref.row.hidden = false;
      ref.row.classList.add("is-highlighted");
      lastHighlightedRow = ref.row;
      ref.row.scrollIntoView({ behavior: "smooth", block: "center" });
      ref.link.focus({ preventScroll: true });
    }

    showRandomBanner(chosen);
  }

  function showBanner(text) {
    dom.statusBanner.textContent = "";
    const msg = document.createElement("span");
    msg.textContent = text;
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "link-btn mono";
    dismiss.textContent = "DISMISS";
    dismiss.addEventListener("click", function () {
      dom.statusBanner.hidden = true;
    });
    dom.statusBanner.appendChild(msg);
    dom.statusBanner.appendChild(dismiss);
    dom.statusBanner.hidden = false;
  }

  function showRandomBanner(p) {
    dom.statusBanner.textContent = "";
    const msg = document.createElement("span");
    msg.textContent = "RANDOM PICK: #" + p.id + " " + p.title + " [" + p.difficulty.toUpperCase() + " · " + p.concept.toUpperCase() + "]";

    const actions = document.createElement("span");
    actions.style.display = "inline-flex";
    actions.style.gap = "8px";
    actions.style.alignItems = "center";

    const lcLink = document.createElement("a");
    lcLink.href = p.leetcode_url;
    lcLink.target = "_blank";
    lcLink.rel = "noopener noreferrer";
    lcLink.className = "btn-solid btn-sm mono";
    lcLink.style.textDecoration = "none";
    lcLink.textContent = "OPEN LEETCODE";

    const solBtn = document.createElement("button");
    solBtn.type = "button";
    solBtn.className = "btn-outline btn-sm mono";
    solBtn.textContent = "SOLUTION";
    solBtn.addEventListener("click", function () {
      openSolutionModal(p.id);
    });

    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "link-btn mono";
    dismiss.textContent = "DISMISS";
    dismiss.addEventListener("click", function () {
      dom.statusBanner.hidden = true;
    });

    actions.appendChild(lcLink);
    actions.appendChild(solBtn);
    actions.appendChild(dismiss);
    dom.statusBanner.appendChild(msg);
    dom.statusBanner.appendChild(actions);
    dom.statusBanner.hidden = false;
  }

  // ==========================================================================
  // SOLUTION MODAL (ACTIVE RECALL + C++/PYTHON SYNTAX HIGHLIGHTING)
  // ==========================================================================
  function getSolutionCode(p, lang) {
    const sol = p && p.solution ? p.solution : {};
    if (lang === "cpp") {
      return sol.code_cpp || "// C++ solution not available.";
    }
    return sol.code || "# Python solution not available.";
  }

  function syncCodeControlsUI() {
    const lang = state.preferredLang === "cpp" ? "cpp" : "python";
    dom.codeLangLabel.textContent = lang === "cpp" ? "C++" : "Python";
    for (const btn of dom.langSwitcher.querySelectorAll("[data-lang]")) {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }
    dom.codeCard.classList.toggle("is-wrapped", Boolean(state.codeWrap));
    dom.wrapToggleBtn.setAttribute("aria-pressed", state.codeWrap ? "true" : "false");
  }

  function renderModalCode() {
    if (activeModalProblemId === null) return;
    const p = problemById.get(activeModalProblemId);
    if (!p) return;
    const lang = state.preferredLang === "cpp" ? "cpp" : "python";
    syncCodeControlsUI();
    renderHighlightedCode(dom.modalCode, getSolutionCode(p, lang), lang);
  }

  function resetModalRecallGates() {
    dom.sectionIntuition.hidden = true;
    dom.sectionApproach.hidden = true;
    dom.sectionCode.hidden = true;
    dom.revealIntuitionBtn.setAttribute("aria-expanded", "false");
    dom.revealApproachBtn.setAttribute("aria-expanded", "false");
    dom.revealCodeBtn.setAttribute("aria-expanded", "false");
    dom.copyIconDefault.hidden = false;
    dom.copyIconDone.hidden = true;
    dom.copyCodeBtn.classList.remove("is-copied");
  }

  function toggleRevealSection(sectionEl, btnEl) {
    const willShow = sectionEl.hidden;
    sectionEl.hidden = !willShow;
    btnEl.setAttribute("aria-expanded", willShow ? "true" : "false");
  }

  function openSolutionModal(id) {
    const p = problemById.get(id);
    if (!p) return;
    activeModalProblemId = id;

    dom.modalId.textContent = "#" + String(p.id).padStart(4, "0");
    dom.modalConcept.textContent = p.concept.toUpperCase();
    dom.modalSubtopic.textContent = p.subtopic.toUpperCase();
    dom.modalDifficulty.dataset.diff = p.difficulty;
    dom.modalDifficulty.textContent = p.difficulty.toUpperCase();
    dom.modalTitle.textContent = p.title;
    dom.modalLcLink.href = p.leetcode_url;
    dom.modalDescription.textContent = p.description_summary;

    const sol = p.solution || {};
    dom.modalIntuition.textContent = sol.intuition || "";
    dom.modalApproach.textContent = sol.approach || "";
    dom.modalTime.textContent = sol.time_complexity || "";
    dom.modalSpace.textContent = sol.space_complexity || "";

    renderModalCode();
    resetModalRecallGates();
    syncModalFooterState();
    dom.dialog.showModal();
  }

  function syncModalFooterState() {
    if (activeModalProblemId === null) return;
    const id = activeModalProblemId;
    dom.modalSolvedCheckbox.checked = Boolean(state.solved[id]);
    const isStarred = Boolean(state.starred[id]);
    dom.modalStarBtn.setAttribute("aria-pressed", isStarred ? "true" : "false");
    dom.modalStarText.textContent = isStarred ? "STARRED" : "STAR";

    const conf = state.confidence[id] || null;
    for (const btn of dom.dialog.querySelectorAll("[data-modal-conf]")) {
      btn.setAttribute("aria-pressed", btn.dataset.modalConf === conf ? "true" : "false");
    }
  }

  function attachLightDismissFallback(dialogEl) {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const outside = function (e) {
      const r = dialogEl.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialogEl.addEventListener("pointerdown", function (e) {
      pressedOutside = outside(e);
    });
    dialogEl.addEventListener("pointerup", function (e) {
      if (pressedOutside && outside(e)) {
        dialogEl.close();
      }
    });
  }

  attachLightDismissFallback(dom.dialog);
  attachLightDismissFallback(dom.syncDialog);

  dom.dialog.addEventListener("close", function () {
    dom.dialog.returnValue = "";
    activeModalProblemId = null;
  });

  dom.syncDialog.addEventListener("close", function () {
    dom.syncDialog.returnValue = "";
  });

  // ==========================================================================
  // MUTATION HELPERS
  // ==========================================================================
  function setSolved(id, val) {
    if (val) state.solved[id] = true;
    else delete state.solved[id];
    saveState();
    syncRowState(id);
    if (activeModalProblemId === id) syncModalFooterState();
    updateAllStats();
    if (filters.status === "Solved" || filters.status === "Unsolved") {
      applyFilters();
    }
  }

  function toggleStar(id) {
    if (state.starred[id]) delete state.starred[id];
    else state.starred[id] = true;
    saveState();
    syncRowState(id);
    if (activeModalProblemId === id) syncModalFooterState();
    updateAllStats();
    if (filters.status === "Starred") {
      applyFilters();
    }
  }

  function toggleConfidence(id, confKey) {
    if (state.confidence[id] === confKey) delete state.confidence[id];
    else state.confidence[id] = confKey;
    saveState();
    syncRowState(id);
    if (activeModalProblemId === id) syncModalFooterState();
    updateAllStats();
    if (filters.confidence !== "All") {
      applyFilters();
    }
  }

  function updateExpandAllButtonState() {
    const visibleTopics = Array.from(topicRefs.values()).filter(function (t) { return !t.details.hidden; });
    const allOpen = visibleTopics.length > 0 && visibleTopics.every(function (t) { return t.details.open; });
    dom.toggleAllBtn.setAttribute("aria-expanded", allOpen ? "true" : "false");
    dom.toggleAllBtn.textContent = allOpen ? "COLLAPSE ALL" : "EXPAND ALL";
  }

  // ==========================================================================
  // BACKUP, FILE SYSTEM LINK & GITHUB GIST CLOUD SYNC
  // ==========================================================================
  function buildExportPayload() {
    return {
      app: "dsa500-roadmap",
      version: 2,
      exportedAt: new Date().toISOString(),
      theme: localStorage.getItem(THEME_KEY) || "system",
      progress: state
    };
  }

  function applyImportedPayload(parsed) {
    const incoming = parsed && parsed.progress ? parsed.progress : parsed;
    if (!incoming || typeof incoming !== "object") {
      throw new Error("Invalid backup shape");
    }
    state = normalizeState(incoming);
    saveState(false);
    if (parsed && (parsed.theme === "light" || parsed.theme === "dark")) {
      localStorage.setItem(THEME_KEY, parsed.theme);
      applyTheme(parsed.theme);
    }
    syncAllRowsFromState();
    updateAllStats();
    applyFilters();
    updateSyncStatsDisplay();
  }

  function exportBackup() {
    const payload = buildExportPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ayva-dsa500-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showBanner("JSON BACKUP EXPORTED.");
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(String(reader.result));
        applyImportedPayload(parsed);
        showBanner("BACKUP IMPORTED: " + Object.keys(state.solved).length + " SOLVED PROBLEMS RESTORED.");
      } catch (err) {
        showBanner("IMPORT FAILED: INVALID JSON BACKUP FILE.");
      }
    };
    reader.readAsText(file);
  }

  function writeLinkedFile() {
    if (!linkedFileHandle) return Promise.resolve();
    const payload = JSON.stringify(buildExportPayload(), null, 2);
    return linkedFileHandle.createWritable().then(function (writable) {
      return writable.write(payload).then(function () {
        return writable.close();
      });
    });
  }

  function linkAutoSaveFile() {
    if (typeof window.showSaveFilePicker !== "function") return;
    window.showSaveFilePicker({
      suggestedName: "dsa500-progress.json",
      types: [{ description: "JSON Progress Backup", accept: { "application/json": [".json"] } }]
    }).then(function (handle) {
      linkedFileHandle = handle;
      return writeLinkedFile();
    }).then(function () {
      dom.linkedFileStatus.hidden = false;
      dom.linkedFileStatus.className = "sync-feedback mono is-ok";
      dom.linkedFileStatus.textContent = "AUTO-SAVING TO LOCAL FILE: " + linkedFileHandle.name;
    }).catch(function () {});
  }

  function loadSyncCfg() {
    try {
      const raw = localStorage.getItem(SYNC_CFG_KEY);
      if (!raw) return { token: "", gistId: "", autoSync: false, lastSyncAt: "" };
      const parsed = JSON.parse(raw);
      return {
        token: typeof parsed.token === "string" ? parsed.token : "",
        gistId: typeof parsed.gistId === "string" ? parsed.gistId : "",
        autoSync: Boolean(parsed.autoSync),
        lastSyncAt: typeof parsed.lastSyncAt === "string" ? parsed.lastSyncAt : ""
      };
    } catch (e) {
      return { token: "", gistId: "", autoSync: false, lastSyncAt: "" };
    }
  }

  function saveSyncCfg() {
    try {
      localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(syncCfg));
    } catch (e) {}
  }

  function setGistFeedback(text, ok) {
    dom.gistStatusMsg.hidden = false;
    dom.gistStatusMsg.className = "sync-feedback mono " + (ok ? "is-ok" : "is-err");
    dom.gistStatusMsg.textContent = text;
  }

  function pushToGist(silent) {
    const token = dom.gistTokenInput.value.trim();
    const gistId = dom.gistIdInput.value.trim();
    if (!token) {
      if (!silent) setGistFeedback("ERROR: ENTER A GITHUB TOKEN WITH 'gist' SCOPE.", false);
      return;
    }
    syncCfg.token = token;
    syncCfg.gistId = gistId;
    saveSyncCfg();

    const body = {
      description: "Ayva — DSA 500 Roadmap Progress Backup",
      files: {
        "dsa500-progress.json": {
          content: JSON.stringify(buildExportPayload(), null, 2)
        }
      }
    };
    if (!gistId) {
      body.public = false;
    }

    const endpoint = gistId ? "https://api.github.com/gists/" + encodeURIComponent(gistId) : "https://api.github.com/gists";
    const method = gistId ? "PATCH" : "POST";

    if (!silent) setGistFeedback("PUSHING TO GITHUB GIST...", true);

    fetch(endpoint, {
      method: method,
      headers: {
        "Authorization": "Bearer " + token,
        "Accept": "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        syncCfg.gistId = data.id;
        syncCfg.lastSyncAt = new Date().toLocaleTimeString();
        dom.gistIdInput.value = data.id;
        saveSyncCfg();
        flashSaveIndicator("SYNCED");
        if (!silent) {
          setGistFeedback("SYNCED TO GIST " + data.id + " AT " + syncCfg.lastSyncAt, true);
        }
      })
      .catch(function (err) {
        if (!silent) setGistFeedback("GIST PUSH FAILED (" + err.message + "). CHECK TOKEN SCOPE.", false);
      });
  }

  function pullFromGist() {
    const token = dom.gistTokenInput.value.trim();
    const gistId = dom.gistIdInput.value.trim();
    if (!gistId) {
      setGistFeedback("ERROR: ENTER A GIST ID TO PULL FROM.", false);
      return;
    }
    syncCfg.token = token;
    syncCfg.gistId = gistId;
    saveSyncCfg();

    const headers = { "Accept": "application/vnd.github+json" };
    if (token) headers["Authorization"] = "Bearer " + token;

    setGistFeedback("PULLING FROM GITHUB GIST...", true);

    fetch("https://api.github.com/gists/" + encodeURIComponent(gistId), { headers: headers })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        const fileObj = data.files && data.files["dsa500-progress.json"];
        if (!fileObj || !fileObj.content) {
          throw new Error("Missing dsa500-progress.json in Gist");
        }
        const parsed = JSON.parse(fileObj.content);
        applyImportedPayload(parsed);
        syncCfg.lastSyncAt = new Date().toLocaleTimeString();
        saveSyncCfg();
        flashSaveIndicator("PULLED");
        setGistFeedback("PULLED " + Object.keys(state.solved).length + " SOLVED PROBLEMS AT " + syncCfg.lastSyncAt, true);
      })
      .catch(function (err) {
        setGistFeedback("GIST PULL FAILED (" + err.message + ").", false);
      });
  }

  function updateSyncStatsDisplay() {
    const solvedN = Object.keys(state.solved).length;
    const starN = Object.keys(state.starred).length;
    const confN = Object.keys(state.confidence).length;
    const ts = state.updatedAt ? new Date(state.updatedAt).toLocaleString() : "NOT YET MODIFIED";
    dom.syncLocalStats.textContent =
      "SOLVED: " + solvedN + " · STARRED: " + starN + " · RATED: " + confN +
      " · LANG: " + state.preferredLang.toUpperCase() + " · LAST SAVED: " + ts;
  }

  function openSyncDialog() {
    updateSyncStatsDisplay();
    dom.gistTokenInput.value = syncCfg.token;
    dom.gistIdInput.value = syncCfg.gistId;
    dom.gistAutosyncCb.checked = syncCfg.autoSync;
    if (typeof window.showSaveFilePicker === "function") {
      dom.linkFileBtn.hidden = false;
    }
    dom.syncDialog.showModal();
  }

  // ==========================================================================
  // EVENT BINDINGS
  // ==========================================================================
  function bindEvents() {
    dom.themeToggle.addEventListener("click", toggleTheme);
    dom.syncOpenBtn.addEventListener("click", openSyncDialog);

    dom.searchInput.addEventListener("input", function () {
      filters.query = dom.searchInput.value;
      applyFilters();
    });

    dom.diffFilters.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-diff]");
      if (!btn) return;
      filters.difficulty = btn.dataset.diff;
      for (const b of dom.diffFilters.querySelectorAll("[data-diff]")) {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      }
      applyFilters();
    });

    dom.statusFilters.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-status]");
      if (!btn) return;
      filters.status = btn.dataset.status;
      for (const b of dom.statusFilters.querySelectorAll("[data-status]")) {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      }
      applyFilters();
    });

    dom.confFilters.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-conf]");
      if (!btn) return;
      filters.confidence = btn.dataset.conf;
      for (const b of dom.confFilters.querySelectorAll("[data-conf]")) {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      }
      applyFilters();
    });

    dom.resetFiltersBtn.addEventListener("click", function () {
      filters.query = "";
      filters.difficulty = "All";
      filters.status = "All";
      filters.confidence = "All";
      dom.searchInput.value = "";
      for (const group of [dom.diffFilters, dom.statusFilters, dom.confFilters]) {
        const buttons = group.querySelectorAll(".seg-btn");
        buttons.forEach(function (b, idx) {
          b.classList.toggle("active", idx === 0);
          b.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
        });
      }
      applyFilters();
    });

    dom.randomBtn.addEventListener("click", pickRandomProblem);

    dom.toggleAllBtn.addEventListener("click", function () {
      const expand = dom.toggleAllBtn.getAttribute("aria-expanded") !== "true";
      for (const [topicId, tRef] of topicRefs.entries()) {
        if (!tRef.details.hidden) {
          tRef.details.open = expand;
          if (!hasActiveFilters()) {
            if (expand) state.openTopics[topicId] = true;
            else delete state.openTopics[topicId];
          }
        }
      }
      if (!hasActiveFilters()) saveState(false);
      updateExpandAllButtonState();
    });

    dom.accordion.addEventListener("change", function (e) {
      const cb = e.target.closest('input[data-action="toggle-solve"]');
      if (!cb) return;
      setSolved(Number(cb.dataset.id), cb.checked);
    });

    dom.accordion.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const id = Number(btn.dataset.id);
      const action = btn.dataset.action;
      if (action === "toggle-star") {
        toggleStar(id);
      } else if (action === "set-conf") {
        toggleConfidence(id, btn.dataset.conf);
      } else if (action === "open-solution") {
        openSolutionModal(id);
      }
    });

    dom.accordion.addEventListener("toggle", function (e) {
      const details = e.target;
      if (!(details instanceof HTMLDetailsElement) || !details.classList.contains("topic-details")) return;
      if (!hasActiveFilters()) {
        const topicId = details.dataset.topicId;
        if (details.open) state.openTopics[topicId] = true;
        else delete state.openTopics[topicId];
        saveState(false);
      }
      updateExpandAllButtonState();
    }, { capture: true });

    // Active Recall gates
    dom.revealIntuitionBtn.addEventListener("click", function () {
      toggleRevealSection(dom.sectionIntuition, dom.revealIntuitionBtn);
    });
    dom.revealApproachBtn.addEventListener("click", function () {
      toggleRevealSection(dom.sectionApproach, dom.revealApproachBtn);
    });
    dom.revealCodeBtn.addEventListener("click", function () {
      toggleRevealSection(dom.sectionCode, dom.revealCodeBtn);
    });
    dom.revealAllBtn.addEventListener("click", function () {
      dom.sectionIntuition.hidden = false;
      dom.sectionApproach.hidden = false;
      dom.sectionCode.hidden = false;
      dom.revealIntuitionBtn.setAttribute("aria-expanded", "true");
      dom.revealApproachBtn.setAttribute("aria-expanded", "true");
      dom.revealCodeBtn.setAttribute("aria-expanded", "true");
    });

    // Language switcher (strictly C++ & Python)
    dom.langSwitcher.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      const lang = btn.dataset.lang === "cpp" ? "cpp" : "python";
      if (state.preferredLang !== lang) {
        state.preferredLang = lang;
        saveState(false);
      }
      renderModalCode();
    });

    // Line-wrap toggle inside code card
    dom.wrapToggleBtn.addEventListener("click", function () {
      state.codeWrap = !state.codeWrap;
      saveState(false);
      syncCodeControlsUI();
    });

    // Copy code button
    dom.copyCodeBtn.addEventListener("click", function () {
      if (activeModalProblemId === null) return;
      const p = problemById.get(activeModalProblemId);
      const raw = getSolutionCode(p, state.preferredLang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(raw).then(function () {
          dom.copyIconDefault.hidden = true;
          dom.copyIconDone.hidden = false;
          dom.copyCodeBtn.classList.add("is-copied");
          setTimeout(function () {
            dom.copyIconDefault.hidden = false;
            dom.copyIconDone.hidden = true;
            dom.copyCodeBtn.classList.remove("is-copied");
          }, 1500);
        });
      }
    });

    dom.modalSolvedCheckbox.addEventListener("change", function () {
      if (activeModalProblemId !== null) {
        setSolved(activeModalProblemId, dom.modalSolvedCheckbox.checked);
      }
    });

    dom.modalStarBtn.addEventListener("click", function () {
      if (activeModalProblemId !== null) {
        toggleStar(activeModalProblemId);
      }
    });

    dom.dialog.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-modal-conf]");
      if (!btn || activeModalProblemId === null) return;
      toggleConfidence(activeModalProblemId, btn.dataset.modalConf);
    });

    // Export / Import / Link File / Gist Sync
    dom.exportBtn.addEventListener("click", exportBackup);
    dom.importInput.addEventListener("change", function () {
      if (dom.importInput.files && dom.importInput.files[0]) {
        importBackup(dom.importInput.files[0]);
        dom.importInput.value = "";
      }
    });
    dom.linkFileBtn.addEventListener("click", linkAutoSaveFile);
    dom.gistPushBtn.addEventListener("click", function () { pushToGist(false); });
    dom.gistPullBtn.addEventListener("click", pullFromGist);
    dom.gistAutosyncCb.addEventListener("change", function () {
      syncCfg.token = dom.gistTokenInput.value.trim();
      syncCfg.gistId = dom.gistIdInput.value.trim();
      syncCfg.autoSync = dom.gistAutosyncCb.checked;
      saveSyncCfg();
    });

    if (dom.lcCopyScriptBtn) {
      dom.lcCopyScriptBtn.addEventListener("click", function () {
        const snippet = "fetch('/api/problems/all/').then(r=>r.json()).then(d=>console.log(JSON.stringify(d.stat_status_pairs.filter(p=>p.status==='ac').map(p=>p.stat.frontend_question_id))))";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(snippet).then(function () {
            dom.lcImportStatus.hidden = false;
            dom.lcImportStatus.className = "sync-feedback mono is-ok";
            dom.lcImportStatus.textContent = "SCRIPT COPIED! RUN IT IN DEVTOOLS CONSOLE ON LEETCODE.COM, THEN PASTE THE OUTPUT BELOW.";
          });
        }
      });
    }

    if (dom.lcImportIdsBtn) {
      dom.lcImportIdsBtn.addEventListener("click", function () {
        const raw = dom.lcIdsInput.value.trim();
        if (!raw) {
          dom.lcImportStatus.hidden = false;
          dom.lcImportStatus.className = "sync-feedback mono is-err";
          dom.lcImportStatus.textContent = "PASTE A LIST OF LEETCODE PROBLEM NUMBERS FIRST.";
          return;
        }
        const nums = raw.match(/\d+/g) || [];
        let matched = 0;
        let newlyMarked = 0;
        for (const nStr of nums) {
          const id = Number(nStr);
          if (problemById.has(id)) {
            matched++;
            if (!state.solved[id]) {
              state.solved[id] = true;
              newlyMarked++;
            }
          }
        }
        saveState();
        syncAllRowsFromState();
        updateAllStats();
        applyFilters();
        updateSyncStatsDisplay();
        dom.lcImportStatus.hidden = false;
        dom.lcImportStatus.className = "sync-feedback mono is-ok";
        dom.lcImportStatus.textContent = "FOUND " + matched + " IN ROADMAP (" + newlyMarked + " NEWLY MARKED SOLVED).";
      });
    }
  }

  function seedVerifiedPublicSolved() {
    if (state.seededLcPublic) return;
    // Publicly visible recent AC matches from leetcode.com/u/BhavyaMakadia/
    const verifiedRecentIds = [27, 88, 104, 128, 169, 215];
    let changed = false;
    for (const id of verifiedRecentIds) {
      if (problemById.has(id) && !state.solved[id]) {
        state.solved[id] = true;
        changed = true;
      }
    }
    state.seededLcPublic = true;
    if (changed || state.updatedAt === 0) {
      saveState(false);
    }
  }

  // ==========================================================================
  // INIT
  // ==========================================================================
  seedVerifiedPublicSolved();
  updateThemeLabel();
  renderCurriculum();
  syncCodeControlsUI();
  updateAllStats();
  applyFilters();
  bindEvents();
  recoverFromIDBIfNeeded();
})();

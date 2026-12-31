const THEME_META = {
  blossom:   { label: "浅樱晴空", color: "#e4e8fc" },
  glacier:   { label: "冰川海盐", color: "#dbeffc" },
  peach:     { label: "蜜桃晨雾", color: "#fce8e0" },
  mint:      { label: "薄荷青柠", color: "#daf5eb" },
  lilac:     { label: "丁香晚霞", color: "#eae2fc" },
  champagne: { label: "香槟奶杏", color: "#faeed6" },
};

const ENGINES = [
  { id: "bing", label: "Bing", domain: "bing.com", url: (q) => "https://www.bing.com/search?q=" + encodeURIComponent(q) },
  { id: "google", label: "Google", domain: "google.com", url: (q) => "https://www.google.com/search?q=" + encodeURIComponent(q) },
  { id: "baidu", label: "百度", domain: "baidu.com", url: (q) => "https://www.baidu.com/s?wd=" + encodeURIComponent(q) },
  { id: "github", label: "GitHub", domain: "github.com", url: (q) => "https://github.com/search?q=" + encodeURIComponent(q) },
  { id: "bilibili", label: "Bilibili", domain: "bilibili.com", url: (q) => "https://search.bilibili.com/all?keyword=" + encodeURIComponent(q) },
];

const DOCK_ITEMS = [
  { name: "DeepSeek", url: "https://www.deepseek.com/", domain: "deepseek.com" },
  { name: "ChatGPT", url: "https://chatgpt.com/", domain: "chatgpt.com" },
  { name: "Gemini", url: "https://gemini.google.com/", domain: "gemini.google.com" },
  { name: "Claude", url: "https://claude.ai/", domain: "claude.ai" },
  { name: "Kimi", url: "https://www.kimi.com/", domain: "kimi.com" },
  { name: "GitHub", url: "https://github.com/", domain: "github.com" },
  { name: "Hugging Face", url: "https://huggingface.co/", domain: "huggingface.co" },
  { name: "Bilibili", url: "https://www.bilibili.com/", domain: "bilibili.com" },
  { name: "YouTube", url: "https://www.youtube.com/", domain: "youtube.com" },
];

// Clean public fallback data shown when previewed outside the browser extension or when no bookmarks exist yet.
const SAMPLE_DATA = [
  {
    category: "AI 对话",
    archived: false,
    groups: [
      {
        group: "常用助手",
        items: [
          { name: "DeepSeek", url: "https://www.deepseek.com/", domain: "deepseek.com" },
          { name: "ChatGPT", url: "https://chatgpt.com/", domain: "chatgpt.com" },
          { name: "Gemini", url: "https://gemini.google.com/", domain: "gemini.google.com" },
          { name: "Claude", url: "https://claude.ai/", domain: "claude.ai" },
          { name: "Kimi", url: "https://www.kimi.com/", domain: "kimi.com" },
          { name: "Qwen", url: "https://chat.qwen.ai/", domain: "chat.qwen.ai" },
        ],
      },
      {
        group: "开放平台",
        items: [
          { name: "OpenRouter", url: "https://openrouter.ai/", domain: "openrouter.ai" },
          { name: "Hugging Face", url: "https://huggingface.co/", domain: "huggingface.co" },
          { name: "ModelScope", url: "https://modelscope.cn/", domain: "modelscope.cn" },
          { name: "Google AI Studio", url: "https://aistudio.google.com/", domain: "aistudio.google.com" },
        ],
      },
    ],
  },
  {
    category: "开发文档",
    archived: false,
    groups: [
      {
        group: "前端与 Web",
        items: [
          { name: "MDN Web Docs", url: "https://developer.mozilla.org/", domain: "developer.mozilla.org" },
          { name: "GitHub", url: "https://github.com/", domain: "github.com" },
          { name: "Can I Use", url: "https://caniuse.com/", domain: "caniuse.com" },
        ],
      },
      {
        group: "AI 与后端",
        items: [
          { name: "PyTorch Docs", url: "https://pytorch.org/docs/", domain: "pytorch.org" },
          { name: "vLLM Docs", url: "https://docs.vllm.ai/", domain: "docs.vllm.ai" },
          { name: "ArXiv", url: "https://arxiv.org/", domain: "arxiv.org" },
        ],
      },
    ],
  },
  {
    category: "实用工具",
    archived: false,
    groups: [
      {
        group: "在线工具",
        items: [
          { name: "SVG Repo", url: "https://www.svgrepo.com/", domain: "svgrepo.com" },
          { name: "Excalidraw", url: "https://excalidraw.com/", domain: "excalidraw.com" },
          { name: "JSON Formatter", url: "https://jsonformatter.org/", domain: "jsonformatter.org" },
        ],
      },
    ],
  },
];

const CAT_ICON_PATHS = {
  "AI 对话": "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z",
  "大模型开发": "M16 18l6-6-6-6M8 6l-6 6 6 6",
  "开发文档": "M16 18l6-6-6-6M8 6l-6 6 6 6",
  "学习与论文": "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
  "实用工具": "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
  "ALL": "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
};
const FOLDER_PATH = "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z";

function sGet(k, d) { try { return localStorage.getItem(k) || d; } catch { return d; } }
function sSet(k, v) { try { localStorage.setItem(k, v); } catch {} }

let currentEngine = sGet("sh_engine", "bing");
if (!ENGINES.some((e) => e.id === currentEngine)) currentEngine = "bing";

let bookmarksData = SAMPLE_DATA;
let showArchived = false;
let activeCat = "";
let kw = "";

function extractDomain(url) {
  try { return new URL(url).hostname; } catch { return ""; }
}

function shortHost(domain) {
  return (domain || "").replace(/^www\./, "");
}

function makeSvgIcon(pathD) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.9");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", pathD);
  svg.appendChild(path);
  return svg;
}

function buildIconEl(name, domain, cls) {
  const span = document.createElement("span");
  span.className = cls;
  const ch = (name || domain || "?").trim().slice(0, 1).toUpperCase();
  if (!domain || domain === "localhost" || /^\d+\.\d+/.test(domain)) {
    span.textContent = ch;
    return span;
  }
  const img = document.createElement("img");
  img.alt = "";
  img.loading = "lazy";
  let triedFallback = false;
  img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
  img.addEventListener("error", () => {
    if (!triedFallback) {
      triedFallback = true;
      img.src = `https://favicon.im/${encodeURIComponent(domain)}`;
    } else {
      span.textContent = ch;
    }
  });
  span.appendChild(img);
  return span;
}

// Convert Chrome/Edge live bookmark tree into Start Hub's 2-level category -> groups -> items model
function collectUrlsFlat(node, out) {
  if (node.url) {
    out.push({ name: node.title || extractDomain(node.url) || node.url, url: node.url, domain: extractDomain(node.url) });
  } else if (node.children) {
    for (const c of node.children) collectUrlsFlat(c, out);
  }
}

function parseFolderAsCategory(folder, archived = false) {
  const groups = [];
  const directUrls = [];
  for (const child of folder.children || []) {
    if (child.url) {
      directUrls.push({
        name: child.title || extractDomain(child.url) || child.url,
        url: child.url,
        domain: extractDomain(child.url),
      });
    } else if (child.children && child.children.length) {
      const items = [];
      collectUrlsFlat(child, items);
      if (items.length) groups.push({ group: child.title || "未命名目录", items });
    }
  }
  if (directUrls.length) {
    groups.unshift({ group: groups.length ? "常用" : (folder.title || "书签"), items: directUrls });
  }
  return groups.length ? { category: folder.title || "未分类", archived, groups } : null;
}

async function loadBrowserBookmarks() {
  if (typeof chrome === "undefined" || !chrome.bookmarks || !chrome.bookmarks.getTree) {
    return SAMPLE_DATA;
  }
  try {
    const tree = await chrome.bookmarks.getTree();
    const roots = (tree[0] && tree[0].children) || [];
    const categories = [];
    const looseItems = [];

    for (const root of roots) {
      for (const node of root.children || []) {
        if (node.url) {
          looseItems.push({
            name: node.title || extractDomain(node.url) || node.url,
            url: node.url,
            domain: extractDomain(node.url),
          });
          continue;
        }
        const title = (node.title || "").trim();
        const isArchiveRoot = /^(归档|archive|archived|隐藏)/i.test(title);
        if (isArchiveRoot) {
          // Expand subfolders inside "归档" as archived categories
          const subFolders = (node.children || []).filter((c) => !c.url);
          if (subFolders.length) {
            for (const sf of subFolders) {
              const cat = parseFolderAsCategory(sf, true);
              if (cat) categories.push(cat);
            }
          } else {
            const cat = parseFolderAsCategory(node, true);
            if (cat) categories.push(cat);
          }
        } else {
          const cat = parseFolderAsCategory(node, false);
          if (cat) categories.push(cat);
        }
      }
    }

    if (looseItems.length) {
      categories.push({
        category: "未分类",
        archived: false,
        groups: [{ group: "根目录书签", items: looseItems }],
      });
    }

    return categories.length ? categories : SAMPLE_DATA;
  } catch (err) {
    console.warn("Unable to read browser bookmarks, using sample data:", err);
    return SAMPLE_DATA;
  }
}

function applyTheme(k) {
  const key = THEME_META[k] ? k : "blossom";
  const meta = THEME_META[key];
  document.documentElement.setAttribute("data-theme", key);
  document.getElementById("themeName").textContent = meta.label;
  const m = document.getElementById("meta-theme-color");
  if (m) m.setAttribute("content", meta.color);
  document.querySelectorAll(".swatch").forEach((b) => {
    b.classList.toggle("active", b.dataset.theme === key);
  });
  sSet("sh_pastel_theme", key);
}

function tick() {
  const d = new Date();
  const h = d.getHours();
  document.getElementById("clock").textContent =
    String(h).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  const days = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  let period = "午后";
  let greet = "保持专注，慢慢来";
  if (h < 6) { period = "凌晨"; greet = "夜深了，早点休息"; }
  else if (h < 11) { period = "上午"; greet = "早安，开启清醒的一天"; }
  else if (h < 14) { period = "正午"; greet = "午安，顺便歇口气"; }
  else if (h < 18) { period = "午后"; greet = "下午好，从容推进"; }
  else { period = "夜晚"; greet = "晚上好，轻松收尾"; }
  document.getElementById("ambientDate").textContent =
    `${d.getMonth() + 1}月${d.getDate()}日 ${days[d.getDay()]} · ${period}`;
  document.getElementById("greetLine").textContent = greet;
}

function visibleCats() {
  return bookmarksData.filter((c) => showArchived || !c.archived);
}

function renderEnginePicker() {
  const picker = document.getElementById("enginePicker");
  const trigger = document.getElementById("engineTrigger");
  const iconSlot = document.getElementById("engineIcon");
  const labelSlot = document.getElementById("engineLabel");
  const menu = document.getElementById("engineMenu");

  const active = ENGINES.find((e) => e.id === currentEngine) || ENGINES[0];
  iconSlot.innerHTML = "";
  iconSlot.appendChild(buildIconEl(active.label, active.domain, "engine-dot"));
  labelSlot.textContent = active.label;

  menu.innerHTML = "";
  for (const eng of ENGINES) {
    const opt = document.createElement("button");
    opt.type = "button";
    opt.className = "engine-opt" + (eng.id === active.id ? " active" : "");
    opt.setAttribute("role", "option");
    opt.setAttribute("aria-selected", String(eng.id === active.id));
    opt.appendChild(buildIconEl(eng.label, eng.domain, "engine-dot"));
    const span = document.createElement("span");
    span.textContent = eng.label;
    opt.appendChild(span);
    opt.addEventListener("click", () => {
      currentEngine = eng.id;
      sSet("sh_engine", eng.id);
      picker.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      renderEnginePicker();
      document.getElementById("searchInput").focus();
    });
    menu.appendChild(opt);
  }
}

function renderDock() {
  const dock = document.getElementById("dock");
  dock.innerHTML = "";
  for (const it of DOCK_ITEMS) {
    const a = document.createElement("a");
    a.className = "dock-item";
    a.href = it.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.appendChild(buildIconEl(it.name, it.domain, "dock-ico"));
    const span = document.createElement("span");
    span.className = "dock-name";
    span.textContent = it.name;
    a.appendChild(span);
    dock.appendChild(a);
  }
}

function renderTabs() {
  const cats = visibleCats();
  const archivedCount = bookmarksData.filter((c) => c.archived).length;
  if (activeCat !== "ALL" && !cats.some((c) => c.category === activeCat)) {
    activeCat = cats[0] ? cats[0].category : "ALL";
  }

  const el = document.getElementById("tabs");
  el.innerHTML = "";
  const allList = [...cats.map((c) => ({ id: c.category, label: c.category })), { id: "ALL", label: "全部" }];
  for (const item of allList) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab" + (activeCat === item.id ? " active" : "");
    btn.appendChild(makeSvgIcon(CAT_ICON_PATHS[item.id] || FOLDER_PATH));
    const lbl = document.createElement("span");
    lbl.textContent = item.label;
    btn.appendChild(lbl);
    btn.addEventListener("click", () => {
      activeCat = item.id;
      renderTabs();
      renderBm();
    });
    el.appendChild(btn);
  }

  const ab = document.getElementById("archiveBtn");
  if (archivedCount > 0) {
    ab.classList.remove("hidden");
    ab.classList.toggle("on", showArchived);
    ab.textContent = showArchived ? "收起归档" : `归档 (${archivedCount})`;
  } else {
    ab.classList.add("hidden");
  }
}

function renderBm() {
  const q = kw.trim().toLowerCase();
  const root = document.getElementById("bmRoot");
  root.innerHTML = "";
  const cats = q ? bookmarksData : visibleCats();
  const colsWrap = document.createElement("div");
  colsWrap.className = "dir-columns";
  let countGroups = 0;

  for (const cat of cats) {
    if (!q && activeCat !== "ALL" && cat.category !== activeCat) continue;
    for (const g of cat.groups) {
      const matched = g.items.filter(
        (it) =>
          !q ||
          it.name.toLowerCase().includes(q) ||
          it.domain.toLowerCase().includes(q) ||
          g.group.toLowerCase().includes(q) ||
          cat.category.toLowerCase().includes(q)
      );
      if (!matched.length) continue;
      countGroups++;

      const groupDiv = document.createElement("div");
      groupDiv.className = "dir-group";

      const titleDiv = document.createElement("div");
      titleDiv.className = "dir-group-title";
      const leftWrap = document.createElement("span");
      leftWrap.className = "dir-group-left";
      leftWrap.appendChild(makeSvgIcon(FOLDER_PATH));
      const tSpan = document.createElement("span");
      tSpan.textContent = q || activeCat === "ALL" ? `${cat.category} / ${g.group}` : g.group;
      leftWrap.appendChild(tSpan);
      const cSpan = document.createElement("span");
      cSpan.className = "dir-count";
      cSpan.textContent = String(matched.length);
      titleDiv.appendChild(leftWrap);
      titleDiv.appendChild(cSpan);
      groupDiv.appendChild(titleDiv);

      const listDiv = document.createElement("div");
      listDiv.className = "dir-list";
      for (const it of matched) {
        const a = document.createElement("a");
        a.className = "bm-row";
        a.href = it.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.title = it.url;
        a.appendChild(buildIconEl(it.name, it.domain, "row-ico"));

        const nameEl = document.createElement("span");
        nameEl.className = "row-name";
        nameEl.textContent = it.name;
        a.appendChild(nameEl);

        const hostEl = document.createElement("span");
        hostEl.className = "row-host";
        hostEl.textContent = shortHost(it.domain);
        a.appendChild(hostEl);

        listDiv.appendChild(a);
      }
      groupDiv.appendChild(listDiv);
      colsWrap.appendChild(groupDiv);
    }
  }

  if (countGroups > 0) {
    root.appendChild(colsWrap);
  } else {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "没有找到匹配的书签";
    root.appendChild(empty);
  }
}

async function init() {
  applyTheme(sGet("sh_pastel_theme", "blossom"));
  tick();
  setInterval(tick, 15000);
  renderEnginePicker();
  renderDock();

  bookmarksData = await loadBrowserBookmarks();
  renderTabs();
  renderBm();

  const picker = document.getElementById("enginePicker");
  const trigger = document.getElementById("engineTrigger");
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = picker.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (!picker.contains(e.target)) {
      picker.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });

  document.querySelectorAll(".swatch").forEach((b) => {
    b.addEventListener("click", () => applyTheme(b.dataset.theme));
  });
  document.getElementById("archiveBtn").addEventListener("click", () => {
    showArchived = !showArchived;
    if (showArchived) {
      const firstArch = bookmarksData.find((c) => c.archived);
      if (firstArch) activeCat = firstArch.category;
    }
    renderTabs();
    renderBm();
  });
  document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("searchInput").value.trim();
    const eng = ENGINES.find((item) => item.id === currentEngine) || ENGINES[0];
    if (q) window.open(eng.url(q), "_blank", "noopener");
  });
  const flt = document.getElementById("filter");
  flt.addEventListener("input", () => {
    kw = flt.value;
    renderBm();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      picker.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    } else if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
      e.preventDefault();
      flt.focus();
    }
  });
}

init();

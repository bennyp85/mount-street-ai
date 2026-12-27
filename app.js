/* ==========================================================================
   Mount Street Neighbourhood House — Everyday AI Interactive Script
   Pure vanilla JavaScript, zero build step, works offline (file://) & online.
   ========================================================================== */

(function () {
  "use strict";

  const data = window.MSNH_DATA;
  if (!data) return;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      /* Ignore storage errors in restricted browsing modes */
    }
  }

  /* ------------------------------------------------------------------------
     1. Reading Comfort Settings (Font Size, High Contrast, Print)
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const sizeButtons = Array.from(document.querySelectorAll("[data-set-size]"));
  const contrastToggle = document.getElementById("contrast-toggle");
  const printBtn = document.getElementById("print-btn");

  function applyFontSize(size) {
    const valid = ["normal", "large", "xlarge"].includes(size) ? size : "normal";
    htmlEl.setAttribute("data-font-size", valid);
    sizeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setSize === valid));
    });
    safeStorageSet("msnh-font-size", valid);
  }

  function applyContrast(isHigh) {
    htmlEl.setAttribute("data-contrast", isHigh ? "high" : "standard");
    if (contrastToggle) {
      contrastToggle.setAttribute("aria-pressed", String(isHigh));
    }
    safeStorageSet("msnh-contrast", isHigh ? "high" : "standard");
  }

  applyFontSize(safeStorageGet("msnh-font-size") || "normal");
  applyContrast(safeStorageGet("msnh-contrast") === "high");

  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFontSize(btn.dataset.setSize));
  });

  if (contrastToggle) {
    contrastToggle.addEventListener("click", () => {
      const currentHigh = htmlEl.getAttribute("data-contrast") === "high";
      applyContrast(!currentHigh);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Prompt Builder
     ------------------------------------------------------------------------ */
  const presetsWrap = document.getElementById("prompt-presets");
  const goalInput = document.getElementById("prompt-goal");
  const audienceInput = document.getElementById("prompt-audience");
  const styleInput = document.getElementById("prompt-style");
  const outputBox = document.getElementById("prompt-output");
  const followUpEl = document.getElementById("prompt-followup");
  const copyBtn = document.getElementById("copy-prompt-btn");
  const resetBtn = document.getElementById("reset-prompt-btn");
  const copyStatus = document.getElementById("copy-status");

  let activePresetId = null;

  function buildPromptText() {
    const goal = (goalInput.value || "").trim() || "[what you want to do]";
    const audience = (audienceInput.value || "").trim() || "[who it is for]";
    const style = (styleInput.value || "").trim() || "[the tone, length, or format]";
    return `I want to ${goal}. It is for ${audience}. Please make it ${style}. Ask me if you need more information.`;
  }

  function updatePromptPreview() {
    if (!outputBox) return;
    outputBox.textContent = buildPromptText();
  }

  function selectPreset(preset) {
    activePresetId = preset.id;
    goalInput.value = preset.goal;
    audienceInput.value = preset.audience;
    styleInput.value = preset.style;
    updatePromptPreview();

    if (preset.followUp) {
      followUpEl.textContent = preset.followUp;
      followUpEl.hidden = false;
    } else {
      followUpEl.hidden = true;
    }

    if (presetsWrap) {
      presetsWrap.querySelectorAll(".preset-btn").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.presetId === preset.id));
      });
    }
    copyStatus.textContent = "";
  }

  if (presetsWrap && goalInput && audienceInput && styleInput) {
    presetsWrap.innerHTML = data.promptPresets
      .map(
        (preset) =>
          `<button type="button" class="preset-btn" data-preset-id="${escapeHtml(preset.id)}" aria-pressed="false">${escapeHtml(preset.label)}</button>`
      )
      .join("");

    presetsWrap.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = data.promptPresets.find((p) => p.id === btn.dataset.presetId);
        if (found) selectPreset(found);
      });
    });

    [goalInput, audienceInput, styleInput].forEach((input) => {
      input.addEventListener("input", () => {
        activePresetId = null;
        presetsWrap.querySelectorAll(".preset-btn").forEach((btn) => {
          btn.setAttribute("aria-pressed", "false");
        });
        updatePromptPreview();
        copyStatus.textContent = "";
      });
    });

    if (data.promptPresets.length > 0) {
      selectPreset(data.promptPresets[0]);
    } else {
      updatePromptPreview();
    }

    resetBtn.addEventListener("click", () => {
      activePresetId = null;
      goalInput.value = "";
      audienceInput.value = "";
      styleInput.value = "";
      followUpEl.hidden = true;
      presetsWrap.querySelectorAll(".preset-btn").forEach((btn) => {
        btn.setAttribute("aria-pressed", "false");
      });
      updatePromptPreview();
      copyStatus.textContent = "Cleared. Type your own idea or choose an example above.";
      goalInput.focus();
    });

    copyBtn.addEventListener("click", () => {
      const text = buildPromptText();

      function fallbackCopy() {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        let ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (_err) {
          ok = false;
        }
        document.body.removeChild(temp);
        return ok;
      }

      const announceSuccess = () => {
        copyStatus.textContent = "Prompt copied! Paste it into Gemini, ChatGPT, or Kimi.";
        const origLabel = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        window.setTimeout(() => {
          copyBtn.textContent = origLabel;
        }, 2000);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard
          .writeText(text)
          .then(announceSuccess)
          .catch(() => {
            if (fallbackCopy()) {
              announceSuccess();
            } else {
              copyStatus.textContent = "Please highlight the prompt text above and copy it manually.";
            }
          });
      } else if (fallbackCopy()) {
        announceSuccess();
      } else {
        copyStatus.textContent = "Please highlight the prompt text above and copy it manually.";
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Everyday Tips Grid + Filter
     ------------------------------------------------------------------------ */
  const tipsGrid = document.getElementById("tips-grid");
  const tipsCount = document.getElementById("tips-count");
  const tipFilterBtns = Array.from(document.querySelectorAll("[data-tip-filter]"));

  function renderTips(filter) {
    if (!tipsGrid) return;
    const list =
      filter === "all"
        ? data.tips
        : data.tips.filter((item) => item.category === filter);

    if (tipsCount) {
      tipsCount.textContent = `Showing ${list.length} of ${data.tips.length} tips`;
    }

    tipsGrid.innerHTML = list
      .map(
        (tip) => `
        <article class="card">
          <div class="card__meta">
            <span class="badge ${tip.category === "staying-safe" ? "badge--warm" : ""}">${escapeHtml(tip.categoryLabel)}</span>
          </div>
          <h4>${escapeHtml(tip.title)}</h4>
          <p class="card__summary">${escapeHtml(tip.summary)}</p>
          <ul class="card__list">
            ${tip.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ul>
          ${tip.note ? `<p class="card__note">${escapeHtml(tip.note)}</p>` : ""}
        </article>`
      )
      .join("");
  }

  tipFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.tipFilter;
      tipFilterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderTips(value);
    });
  });

  renderTips("all");

  /* ------------------------------------------------------------------------
     5. AI Tools Directory + Comparison Table
     ------------------------------------------------------------------------ */
  const toolsGrid = document.getElementById("tools-grid");
  const toolsCount = document.getElementById("tools-count");
  const toolFilterBtns = Array.from(document.querySelectorAll("[data-tool-filter]"));

  function renderTools(filter) {
    if (!toolsGrid) return;
    const list =
      filter === "all"
        ? data.tools
        : data.tools.filter((tool) => tool.category === filter);

    if (toolsCount) {
      toolsCount.textContent = `Showing ${list.length} of ${data.tools.length} tools`;
    }

    toolsGrid.innerHTML = list
      .map(
        (tool) => `
        <article class="card">
          <div class="card__meta">
            <span class="badge ${tool.category === "safety" ? "badge--warm" : ""}">${escapeHtml(tool.categoryLabel)}</span>
            <span class="badge badge--neutral">${escapeHtml(tool.cost)}</span>
          </div>
          <h3>${escapeHtml(tool.name)}</h3>
          <p class="card__summary">${escapeHtml(tool.summary)}</p>
          <p class="card__class-note"><strong>In our sessions:</strong> ${escapeHtml(tool.classUse)}</p>
          <div class="card__actions">
            <a class="btn btn--primary" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(tool.urlLabel)}
              <span aria-hidden="true">↗</span>
              <span class="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </article>`
      )
      .join("");
  }

  toolFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.toolFilter;
      toolFilterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderTools(value);
    });
  });

  renderTools("all");

  const compareTbody = document.getElementById("comparison-tbody");
  if (compareTbody && Array.isArray(data.toolComparison)) {
    compareTbody.innerHTML = data.toolComparison
      .map(
        (row) => `
        <tr>
          <th scope="row">${escapeHtml(row.app)}</th>
          <td>${escapeHtml(row.bestFor)}</td>
          <td>${escapeHtml(row.freeVersion)}</td>
          <td>${escapeHtml(row.connectedApps)}</td>
          <td>${escapeHtml(row.standout)}</td>
        </tr>`
      )
      .join("");
  }

  const homeworkList = document.getElementById("homework-questions");
  if (homeworkList && Array.isArray(data.homeworkQuestions)) {
    homeworkList.innerHTML = data.homeworkQuestions
      .map((q) => `<li>${escapeHtml(q)}</li>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     6. AI News & Expandable Articles
     ------------------------------------------------------------------------ */
  const newsList = document.getElementById("news-list");
  const newsCount = document.getElementById("news-count");
  const newsFilterBtns = Array.from(document.querySelectorAll("[data-news-filter]"));

  function renderNews(filter) {
    if (!newsList) return;
    const list =
      filter === "all"
        ? data.news
        : data.news.filter((item) => item.category === filter);

    if (newsCount) {
      newsCount.textContent = `Showing ${list.length} of ${data.news.length} articles`;
    }

    newsList.innerHTML = list
      .map((item) => {
        const panelId = `news-detail-${escapeHtml(item.id)}`;
        return `
        <article class="news-card">
          <div class="news-card__meta">
            <span class="badge ${item.category === "scam-alerts" ? "badge--warm" : ""}">${escapeHtml(item.categoryLabel)}</span>
            <span class="news-card__date">${escapeHtml(item.date)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p class="news-card__summary">${escapeHtml(item.summary)}</p>
          <button type="button" class="btn btn--secondary news-card__toggle" aria-expanded="false" aria-controls="${panelId}">
            Read Full Guide &amp; Discussion Questions
          </button>

          <div id="${panelId}" class="news-details" hidden>
            <ul class="news-details__list">
              ${item.details.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>

            <h4>Three Questions to Ask Ourselves</h4>
            <div class="lenses-grid">
              <div class="lens-box">
                <strong>Me</strong>
                <p>${escapeHtml(item.lenses.me)}</p>
              </div>
              <div class="lens-box lens-box--younger">
                <strong>Younger Generations</strong>
                <p>${escapeHtml(item.lenses.younger)}</p>
              </div>
              <div class="lens-box lens-box--society">
                <strong>Society</strong>
                <p>${escapeHtml(item.lenses.society)}</p>
              </div>
            </div>

            <div class="sources-row">
              <strong>Official sources:</strong>
              ${item.sources
                .map(
                  (src) =>
                    `<a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.label)} ↗</a>`
                )
                .join("")}
            </div>
          </div>
        </article>`;
      })
      .join("");

    newsList.querySelectorAll(".news-card__toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("aria-controls"));
        if (!target) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        target.hidden = expanded;
        btn.textContent = expanded
          ? "Read Full Guide & Discussion Questions"
          : "Hide Full Guide";
      });
    });
  }

  newsFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.newsFilter;
      newsFilterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderNews(value);
    });
  });

  renderNews("all");

  /* ------------------------------------------------------------------------
     7. Sessions Tabs & Content Rendering
     ------------------------------------------------------------------------ */
  const s1Panel = document.getElementById("panel-session1");
  const s2Panel = document.getElementById("panel-session2");
  const wkPanel = document.getElementById("panel-workshop");

  if (s1Panel && data.sessions.session1) {
    const s1 = data.sessions.session1;
    s1Panel.innerHTML = `
      <p class="eyebrow">${escapeHtml(s1.eyebrow)}</p>
      <h3>${escapeHtml(s1.title)}</h3>
      <p>${escapeHtml(s1.intro)}</p>
      <div class="session-motto">
        <p>${escapeHtml(s1.motto)}</p>
        <p>${escapeHtml(s1.mottoPath)}</p>
      </div>
      <div class="session-columns">
        <div class="session-box">
          <h4>Schedule</h4>
          <ol>${s1.schedule.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
        </div>
        <div class="session-box">
          <h4>Questions to Ask Ourselves</h4>
          <ul>${s1.lenses.map((l) => `<li><strong>${escapeHtml(l.label)}:</strong> ${escapeHtml(l.text)}</li>`).join("")}</ul>
          <p class="card__note" style="margin-top:1rem;">${escapeHtml(s1.wrapUp)}</p>
        </div>
      </div>
      <div class="demo-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
        ${s1.highlights
          .map(
            (h) => `
          <div class="demo-card">
            <h4>${escapeHtml(h.title)}</h4>
            <p>${escapeHtml(h.body)}</p>
          </div>`
          )
          .join("")}
      </div>`;
  }

  if (s2Panel && data.sessions.session2) {
    const s2 = data.sessions.session2;
    s2Panel.innerHTML = `
      <p class="eyebrow">${escapeHtml(s2.eyebrow)}</p>
      <h3>${escapeHtml(s2.title)}</h3>
      <p>${escapeHtml(s2.intro)}</p>
      <div class="lenses-grid">
        ${s2.pillars
          .map(
            (p, idx) => `
          <div class="lens-box ${idx === 1 ? "lens-box--younger" : idx === 2 ? "lens-box--society" : ""}">
            <strong>${escapeHtml(p.num)} · ${escapeHtml(p.title)}</strong>
            <p>${escapeHtml(p.text)}</p>
          </div>`
          )
          .join("")}
      </div>
      <h4 style="margin-top:1.5rem;">Eight Group-Voted Demos</h4>
      <div class="demo-grid">
        ${s2.demos
          .map(
            (d) => `
          <div class="demo-card">
            <span class="demo-card__num">Demo ${escapeHtml(d.num)}</span>
            <h4>${escapeHtml(d.title)}</h4>
            <p>${escapeHtml(d.text)}</p>
          </div>`
          )
          .join("")}
      </div>`;
  }

  if (wkPanel && data.sessions.workshop) {
    const wk = data.sessions.workshop;
    wkPanel.innerHTML = `
      <p class="eyebrow">${escapeHtml(wk.eyebrow)}</p>
      <h3>${escapeHtml(wk.title)}</h3>
      <p>${escapeHtml(wk.intro)}</p>
      <div class="topic-stack">
        ${wk.topics
          .map(
            (t) => `
          <article class="topic-card">
            <span class="demo-card__num">${escapeHtml(t.num)}</span>
            <h4>${escapeHtml(t.title)}</h4>
            <div class="topic-card__cols">
              <div class="topic-sub">
                <strong>What to Try</strong>
                <ul>${t.whatHelps.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              </div>
              <div class="topic-sub topic-sub--habits">
                <strong>Smart Habits</strong>
                <ul>${t.smartHabits.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
              </div>
            </div>
          </article>`
          )
          .join("")}
      </div>`;
  }

  const tabButtons = Array.from(document.querySelectorAll("[data-session-tab]"));
  const tabPanels = {
    session1: s1Panel,
    session2: s2Panel,
    workshop: wkPanel
  };

  function activateTab(key, focusTab) {
    tabButtons.forEach((btn) => {
      const selected = btn.dataset.sessionTab === key;
      btn.setAttribute("aria-selected", String(selected));
      btn.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected && focusTab) btn.focus();
    });

    Object.entries(tabPanels).forEach(([panelKey, el]) => {
      if (el) el.hidden = panelKey !== key;
    });
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.sessionTab, false));
    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = tabButtons[(idx + 1) % tabButtons.length];
        activateTab(next.dataset.sessionTab, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev = tabButtons[(idx - 1 + tabButtons.length) % tabButtons.length];
        activateTab(prev.dataset.sessionTab, true);
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Glossary
     ------------------------------------------------------------------------ */
  const glossaryGrid = document.getElementById("glossary-grid");
  if (glossaryGrid && Array.isArray(data.glossary)) {
    glossaryGrid.innerHTML = data.glossary
      .map(
        (entry) => `
        <div class="glossary-item">
          <dt>${escapeHtml(entry.term)}</dt>
          <dd>${escapeHtml(entry.meaning)}</dd>
        </div>`
      )
      .join("");
  }
})();

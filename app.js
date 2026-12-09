(function () {
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Inline SVG brand marks for every model family (crisp at all DPIs, light/dark native)
  const LOGOS = {
    claude: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><g stroke="#D97757" stroke-width="2.1" stroke-linecap="round"><line x1="12" y1="2.5" x2="12" y2="21.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/><line x1="5.3" y1="5.3" x2="18.7" y2="18.7"/><line x1="18.7" y1="5.3" x2="5.3" y2="18.7"/><line x1="8.4" y1="3.2" x2="15.6" y2="20.8"/><line x1="20.8" y1="8.4" x2="3.2" y2="15.6"/></g><circle cx="12" cy="12" r="2.6" fill="#D97757"/></svg>`,
    gemini: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M12 2C12.8 7.5 16.5 11.2 22 12C16.5 12.8 12.8 16.5 12 22C11.2 16.5 7.5 12.8 2 12C7.5 11.2 11.2 7.5 12 2Z"/><path fill="#9B72CB" opacity="0.7" d="M12 2C12.8 7.5 16.5 11.2 22 12C16.5 12.8 12.8 16.5 12 22V2Z"/></svg>`,
    gemma: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M12 2.5L21 12L12 21.5L3 12Z" opacity="0.22"/><path fill="#4285F4" d="M12 2.5L16.5 12L12 12Z"/><path fill="#34A853" d="M12 2.5L7.5 12L12 12Z"/><path fill="#FBBC05" d="M12 21.5L7.5 12L12 12Z"/><path fill="#EA4335" d="M12 21.5L16.5 12L12 12Z"/><path fill="none" stroke="#4285F4" stroke-width="1.4" stroke-linejoin="round" d="M12 2.5L21 12L12 21.5L3 12Z"/></svg>`,
    qwen: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><polygon fill="#615CED" fill-opacity="0.18" stroke="#615CED" stroke-width="1.8" stroke-linejoin="round" points="12,2.5 20.2,7.25 20.2,16.75 12,21.5 3.8,16.75 3.8,7.25"/><path fill="#615CED" d="M12 6.2L14 10L17.8 12L14 14L12 17.8L10 14L6.2 12L10 10Z"/></svg>`,
    amazon: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="13.5" text-anchor="middle" font-family="-apple-system,sans-serif" font-weight="800" font-size="11.5" fill="currentColor">a</text><path fill="none" stroke="#FF9900" stroke-width="2.1" stroke-linecap="round" d="M4.5 16.8C8.5 19.6 14.8 19.8 19.2 17"/><path fill="none" stroke="#FF9900" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M16.8 15.8L19.8 16.7L18.4 19.5"/></svg>`,
    openai: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="#10A37F" stroke-width="1.85" stroke-linejoin="round"><circle cx="12" cy="7.5" r="4.2"/><circle cx="15.9" cy="9.75" r="4.2"/><circle cx="15.9" cy="14.25" r="4.2"/><circle cx="12" cy="16.5" r="4.2"/><circle cx="8.1" cy="14.25" r="4.2"/><circle cx="8.1" cy="9.75" r="4.2"/></g></svg>`,
    nvidia: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="3.5" fill="#76B900" fill-opacity="0.18" stroke="#76B900" stroke-width="1.7"/><path fill="none" stroke="#76B900" stroke-width="2" stroke-linecap="round" d="M5.5 12C7.8 8.5 14.2 8.2 17.8 12C15.2 15.2 9.8 15.6 7.5 12.6C9.2 10.6 13.2 10.6 15 12.2"/></svg>`,
    grok: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="38 14" stroke-dashoffset="4"/><path fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" d="M5.5 18.5L19 5"/></svg>`,
    flint: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#F97316" d="M12.6 2.5C15.5 6.4 18.5 9.2 18.5 13.6C18.5 17.5 15.6 20.5 12 20.5C8.4 20.5 5.5 17.5 5.5 13.6C5.5 11.2 6.8 9.1 8.4 7.6C8.3 9.7 9.4 10.8 10.4 11C9.8 7.8 11 4.8 12.6 2.5Z"/><path fill="#FACC15" d="M12 11.4C13.6 13.2 14.6 14.6 14.6 16.4C14.6 17.9 13.4 19 12 19C10.6 19 9.4 17.9 9.4 16.4C9.4 14.6 10.5 13.2 12 11.4Z"/></svg>`,
    muse: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EC4899" d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6Z"/><circle cx="18.5" cy="5.5" r="1.6" fill="#F472B6"/><circle cx="6" cy="18" r="1.3" fill="#F472B6"/></svg>`,
    inkling: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#38BDF8" d="M12 2.5C12 2.5 18.5 9.5 18.5 14.2C18.5 17.9 15.6 21 12 21C8.4 21 5.5 17.9 5.5 14.2C5.5 9.5 12 2.5 12 2.5Z"/><circle cx="10" cy="14" r="1.8" fill="#E0F2FE" opacity="0.85"/></svg>`,
    mistral: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="4" height="4" fill="#F59E0B"/><rect x="17" y="4" width="4" height="4" fill="#F59E0B"/><rect x="3" y="8" width="8" height="4" fill="#F97316"/><rect x="13" y="8" width="8" height="4" fill="#F97316"/><rect x="3" y="12" width="18" height="4" fill="#EA580C"/><rect x="3" y="16" width="4" height="4" fill="#DC2626"/><rect x="10" y="16" width="4" height="4" fill="#DC2626"/><rect x="17" y="16" width="4" height="4" fill="#DC2626"/></svg>`,
    laguna: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#14B8A6" stroke-width="2.2" stroke-linecap="round" d="M3 10C5.5 7.5 8.5 7.5 11 10C13.5 12.5 16.5 12.5 21 9.5"/><path fill="none" stroke="#06B6D4" stroke-width="2.2" stroke-linecap="round" d="M3 15.5C5.5 13 8.5 13 11 15.5C13.5 18 16.5 18 21 15"/></svg>`,
    lfm: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round" d="M3.5 12C5.5 6 8.5 6 10.5 12C12.5 18 15.5 18 17.5 12C18.8 8.5 20 8.5 20.8 11"/><circle cx="12" cy="12" r="2.2" fill="#A78BFA"/></svg>`,
    glm: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4.5" fill="#2563EB" fill-opacity="0.16" stroke="#3B82F6" stroke-width="1.8"/><path fill="none" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7.5 8H16.5L7.5 16H16.5"/></svg>`,
    default: `<svg class="model-logo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  };

  function modelLogo(slug) {
    const s = String(slug || "").toLowerCase();
    if (s.startsWith("claude")) return LOGOS.claude;
    if (s.startsWith("gemini")) return LOGOS.gemini;
    if (s.startsWith("gemma")) return LOGOS.gemma;
    if (s.startsWith("qwen")) return LOGOS.qwen;
    if (s.startsWith("amazon") || s.includes("ergo")) return LOGOS.amazon;
    if (s.startsWith("gpt")) return LOGOS.openai;
    if (s.startsWith("nemotron")) return LOGOS.nvidia;
    if (s.startsWith("grok")) return LOGOS.grok;
    if (s.startsWith("flint")) return LOGOS.flint;
    if (s.startsWith("muse")) return LOGOS.muse;
    if (s.startsWith("inkling")) return LOGOS.inkling;
    if (s.startsWith("ministral") || s.startsWith("mistral")) return LOGOS.mistral;
    if (s.startsWith("laguna")) return LOGOS.laguna;
    if (s.startsWith("lfm")) return LOGOS.lfm;
    if (s.startsWith("glm")) return LOGOS.glm;
    return LOGOS.default;
  }

  function modelBadge(slug) {
    return `<span class="model-id">${modelLogo(slug)}<span class="model-id-text">${esc(slug)}</span></span>`;
  }

  // Theme toggle
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("aoc-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  toggleBtn.addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme;
    const next = cur === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("aoc-theme", next);
  });

  // Accessible tabs with arrow-key support + beforematch support
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function selectTab(tab) {
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
    });
    panels.forEach((p) => {
      if (p.id === tab.getAttribute("aria-controls")) {
        p.removeAttribute("hidden");
      } else {
        p.setAttribute("hidden", "until-found");
      }
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = tabs[(idx + 1) % tabs.length];
        selectTab(next);
        next.focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        selectTab(prev);
        prev.focus();
      }
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener("beforematch", () => {
      const tab = tabs.find((t) => t.getAttribute("aria-controls") === panel.id);
      if (tab) selectTab(tab);
    });
  });

  function renderDiff(diffText) {
    if (!diffText || !diffText.trim()) return "<span class='muted'>(no changes)</span>";
    return diffText
      .split("\n")
      .map((line) => {
        if (line.startsWith("+++") || line.startsWith("---")) return `<span class="diff-line muted">${esc(line)}</span>`;
        if (line.startsWith("@@")) return `<span class="diff-line diff-hunk">${esc(line)}</span>`;
        if (line.startsWith("+")) return `<span class="diff-line diff-add">${esc(line)}</span>`;
        if (line.startsWith("-")) return `<span class="diff-line diff-del">${esc(line)}</span>`;
        return `<span class="diff-line">${esc(line)}</span>`;
      })
      .join("");
  }

  function inferTier(m) {
    if (m?.tier === "local" || m?.tier === "cloud") return m.tier;
    return m?.runner === "pi" && !m?.provider ? "local" : "cloud";
  }

  function inferWeights(m) {
    if (m?.weights === "open" || m?.weights === "closed") return m.weights;
    return inferTier(m) === "local" ? "open" : "closed";
  }

  function tierPill(tier) {
    return tier === "local"
      ? `<span class="tier-badge tier-local">Local</span>`
      : `<span class="tier-badge tier-cloud">Cloud</span>`;
  }

  function computeOverall(data, onlyDay = "all") {
    const bySlug = {};
    for (const m of data.models) {
      bySlug[m.slug] = {
        slug: m.slug,
        name: m.name,
        tier: inferTier(m),
        weights: inferWeights(m),
        language: m.language || "—",
        days_count: 0,
        total: 0,
        stars: 0,
        fixes: 0,
        out_tok: 0,
        in_tok: 0,
        rts: [],
        gens: [],
        loc_codes: [],
        loc_totals: [],
      };
    }
    for (const [dk, dayEntries] of Object.entries(data.days || {})) {
      if (onlyDay !== "all" && dk !== onlyDay) continue;
      for (const [slug, e] of Object.entries(dayEntries)) {
        const t = bySlug[slug];
        if (!t) continue;
        t.days_count += 1;
        t.total += e.scores?.total || 0;
        t.stars += (e.p1_ok ? 1 : 0) + (e.p2_ok ? 1 : 0);
        t.fixes += e.judge_fixes || 0;
        t.out_tok += e.output_tokens || 0;
        t.in_tok += e.input_tokens || 0;
        if (e.median_ms != null) t.rts.push(e.median_ms);
        if (e.gen_wall_s != null) t.gens.push(e.gen_wall_s);
        if (e.loc_code != null) t.loc_codes.push(e.loc_code);
        if (e.loc_total != null) t.loc_totals.push(e.loc_total);
      }
    }
    return Object.values(bySlug)
      .filter((r) => r.days_count > 0)
      .sort((a, b) => b.total - a.total);
  }

  function renderApp(data) {
    const updated = new Date(data.generated_at);
    document.getElementById("updated-at").textContent =
      `Updated ${updated.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}`;

    const dayKeys = Object.keys(data.days || {}).sort();
    const overall = computeOverall(data, "all");
    const tierBySlug = Object.fromEntries(overall.map((r) => [r.slug, r.tier]));
    const langBySlug = Object.fromEntries(overall.map((r) => [r.slug, r.language]));
    const cloudRowsAll = overall.filter((r) => r.tier === "cloud");
    const localRowsAll = overall.filter((r) => r.tier === "local");

    // Global filters (synced across all tabs)
    const filters = { day: "all", tier: "all", lang: "all" };
    const filterDayEl = document.getElementById("filter-day");
    const filterTierEl = document.getElementById("filter-tier");
    const filterLangEl = document.getElementById("filter-lang");
    const filterSummaryEl = document.getElementById("filter-summary");
    const filterResetEl = document.getElementById("filter-reset");

    filterDayEl.innerHTML =
      `<option value="all">All Days (${dayKeys.length})</option>` +
      dayKeys.map((dk) => `<option value="${esc(dk)}">${esc(dk.toUpperCase())}</option>`).join("");

    const uniqueLangs = Array.from(new Set(overall.map((r) => r.language).filter((l) => l && l !== "—"))).sort();
    filterLangEl.innerHTML =
      `<option value="all">All Languages</option>` +
      uniqueLangs.map((l) => `<option value="${esc(l)}">${esc(l)}</option>`).join("");

    function matchesModel(slug) {
      if (filters.tier !== "all" && (tierBySlug[slug] || "cloud") !== filters.tier) return false;
      if (filters.lang !== "all" && (langBySlug[slug] || "—") !== filters.lang) return false;
      return true;
    }

    // Split Podium: Top 3 Cloud + Top 3 Local
    function renderPodiumGroup(title, badgeHtml, rows) {
      const items = rows
        .slice(0, 3)
        .map((row, i) => {
          const avgRt = row.rts.length ? `${(row.rts.reduce((a, b) => a + b, 0) / row.rts.length).toFixed(1)} ms` : "—";
          const avgGen = row.gens.length ? `${(row.gens.reduce((a, b) => a + b, 0) / row.gens.length).toFixed(1)}s` : "manual";
          return `
            <div class="podium-mini rank-${i + 1}">
              <div class="podium-mini-rank">#${i + 1}</div>
              <div class="podium-mini-name">
                ${modelBadge(row.slug)}
                <div class="podium-mini-sub">${esc(row.language)} · <span class="stars">${row.stars} ★</span> · Gen ${avgGen} · ${avgRt}</div>
              </div>
              <div class="podium-mini-score">${row.total.toFixed(1)}</div>
            </div>
          `;
        })
        .join("");
      return `
        <article class="podium-group">
          <div class="podium-group-head"><span>${esc(title)}</span>${badgeHtml}</div>
          <div class="podium-mini-list">${items}</div>
        </article>
      `;
    }

    const podium = document.getElementById("podium");
    podium.innerHTML =
      renderPodiumGroup("Cloud Leaders", `<span class="tier-badge tier-cloud">${cloudRowsAll.length} models</span>`, cloudRowsAll) +
      renderPodiumGroup("Local Leaders (Apple M5 Max)", `<span class="tier-badge tier-local">${localRowsAll.length} models</span>`, localRowsAll);

    // Overall tables (Split Cloud vs Local + Combined)
    function renderStandingsRows(rows, includeTier) {
      return rows
        .map((row, i) => {
          const avgRt = row.rts.length ? `${(row.rts.reduce((a, b) => a + b, 0) / row.rts.length).toFixed(1)} ms` : "—";
          const avgGen = row.gens.length ? `${(row.gens.reduce((a, b) => a + b, 0) / row.gens.length).toFixed(1)}s` : "—";
          const inTokStr = row.in_tok ? row.in_tok.toLocaleString() : "—";
          const outTokStr = row.out_tok ? row.out_tok.toLocaleString() : "—";
          const avgLc = row.loc_codes.length ? Math.round(row.loc_codes.reduce((a, b) => a + b, 0) / row.loc_codes.length) : "—";
          const avgLt = row.loc_totals.length ? Math.round(row.loc_totals.reduce((a, b) => a + b, 0) / row.loc_totals.length) : "—";
          return `
            <tr>
              <td class="num">#${i + 1}</td>
              <th scope="row">${modelBadge(row.slug)}</th>
              <td><span class="lang-pill">${esc(row.language)}</span></td>
              <td class="stars">${row.stars} ★</td>
              <td class="num score-badge">${row.total.toFixed(1)}</td>
              ${includeTier ? `<td>${tierPill(row.tier)}</td>` : ""}
              <td class="num">${row.fixes}</td>
              <td class="num">${avgGen}</td>
              <td class="num">${inTokStr}</td>
              <td class="num">${outTokStr}</td>
              <td class="num">${avgLc}</td>
              <td class="num">${avgLt}</td>
              <td class="num">${avgRt}</td>
            </tr>
          `;
        })
        .join("");
    }

    function renderStandings() {
      const scoped = computeOverall(data, filters.day).filter((r) => matchesModel(r.slug));
      document.querySelector("#overall-table tbody").innerHTML =
        scoped.length ? renderStandingsRows(scoped, true) : `<tr><td colspan="13" class="muted">No matching models.</td></tr>`;
    }

    // Charts tab (Trends Over Time & Snapshot Bars)

    function renderSingleBarChart(elId, rows, fillClass, formatVal, subtitleFn) {
      const el = document.getElementById(elId);
      const valid = rows.filter((r) => r.value != null && r.value > 0);
      const maxVal = valid.reduce((m, r) => Math.max(m, r.value), 0) || 1;
      el.innerHTML = rows
        .map((r) => {
          const pct = r.value != null ? Math.max(2, (r.value / maxVal) * 100) : 0;
          const valHtml = r.value != null ? `<strong>${esc(formatVal(r.value))}</strong>` : "—";
          const langTag = subtitleFn ? `<span class="bar-lang">${esc(subtitleFn(r))}</span>` : "";
          const title = r.tooltip ? ` title="${esc(r.tooltip)}"` : "";
          return `
            <div class="bar-row"${title}>
              <div class="bar-label" title="${esc(r.slug)}">${modelLogo(r.slug)}<span class="model-id-text">${esc(r.slug)}</span>${langTag}</div>
              <div class="bar-track">
                ${r.value != null ? `<div class="bar-fill ${fillClass}" style="width:${pct.toFixed(1)}%"></div>` : ""}
              </div>
              <div class="bar-val">${valHtml}</div>
            </div>
          `;
        })
        .join("");
    }

    function renderTokenChart(elId, rows) {
      const el = document.getElementById(elId);
      const maxIn = rows.reduce((m, r) => Math.max(m, r.in_tok || 0), 0) || 1;
      const maxOut = rows.reduce((m, r) => Math.max(m, r.out_tok || 0), 0) || 1;
      const maxTok = Math.max(maxIn, maxOut);
      el.innerHTML = rows
        .map((r) => {
          const hasData = (r.in_tok || 0) > 0 || (r.out_tok || 0) > 0;
          if (!hasData) {
            return `
              <div class="dual-bar-row" title="${esc(r.slug)}: token counts unavailable">
                <div class="bar-label">${modelLogo(r.slug)}<span class="model-id-text">${esc(r.slug)}</span></div>
                <div class="muted" style="font-size:0.78rem">— (not reported)</div>
              </div>
            `;
          }
          const inPct = Math.max(2, ((r.in_tok || 0) / maxTok) * 100);
          const outPct = Math.max(2, ((r.out_tok || 0) / maxTok) * 100);
          return `
            <div class="dual-bar-row" title="${esc(r.slug)}: ${(r.in_tok || 0).toLocaleString()} in / ${(r.out_tok || 0).toLocaleString()} out">
              <div class="bar-label">${modelLogo(r.slug)}<span class="model-id-text">${esc(r.slug)}</span></div>
              <div class="dual-tracks">
                <div class="dual-line">
                  <div class="bar-track"><div class="bar-fill bar-fill-in" style="width:${inPct.toFixed(1)}%"></div></div>
                  <div class="bar-val">${(r.in_tok || 0).toLocaleString()}</div>
                </div>
                <div class="dual-line">
                  <div class="bar-track"><div class="bar-fill bar-fill-out" style="width:${outPct.toFixed(1)}%"></div></div>
                  <div class="bar-val">${(r.out_tok || 0).toLocaleString()}</div>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    function renderCharts() {
      const chartScope = filters.day === "all" ? "overall" : filters.day;
      let items;
      if (chartScope === "overall") {
        items = overall.map((row) => ({
          slug: row.slug,
          tier: row.tier,
          language: row.language,
          score: row.total,
          gen: row.gens.length ? row.gens.reduce((a, b) => a + b, 0) / row.gens.length : null,
          rt: row.rts.length ? row.rts.reduce((a, b) => a + b, 0) / row.rts.length : null,
          in_tok: row.in_tok || 0,
          out_tok: row.out_tok || 0,
          tooltip: `${row.slug} (${row.tier}): ${row.total.toFixed(1)} pts`,
        }));
      } else {
        const dayEntries = data.days[chartScope] || {};
        items = Object.entries(dayEntries).map(([slug, e]) => ({
          slug,
          tier: tierBySlug[slug] || "cloud",
          language: e.language || langBySlug[slug] || "?",
          score: e.scores?.total ?? 0,
          gen: e.gen_wall_s ?? null,
          rt: e.median_ms ?? null,
          in_tok: e.input_tokens || 0,
          out_tok: e.output_tokens || 0,
          tooltip: `${slug}: C ${e.scores?.correctness ?? 0}/40 · F ${e.scores?.fixes ?? 0}/20 · Cl ${e.scores?.cleanliness ?? 0}/15 · G ${e.scores?.gen_speed ?? 0}/15 · R ${e.scores?.runtime ?? 0}/10`,
        }));
      }
      items = items.filter((x) => matchesModel(x.slug));

      // 1. Score (high -> low)
      renderSingleBarChart(
        "chart-score",
        items.slice().sort((a, b) => b.score - a.score).map((x) => ({ slug: x.slug, value: x.score, tooltip: x.tooltip })),
        "bar-fill-score",
        (v) => v.toFixed(1)
      );

      // 2. Gen time (fast -> slow; nulls last)
      renderSingleBarChart(
        "chart-gen",
        items
          .slice()
          .sort((a, b) => (a.gen ?? 1e9) - (b.gen ?? 1e9))
          .map((x) => ({ slug: x.slug, value: x.gen, tooltip: `${x.slug}: ${x.gen != null ? x.gen.toFixed(1) + "s" : "—"}` })),
        "bar-fill-gen",
        (v) => `${v.toFixed(1)}s`
      );

      // 3. Tokens In / Out (sorted by total tokens ascending for efficiency, nulls last)
      renderTokenChart(
        "chart-tokens",
        items
          .slice()
          .sort((a, b) => {
            const ta = a.in_tok + a.out_tok;
            const tb = b.in_tok + b.out_tok;
            if (!ta && !tb) return 0;
            if (!ta) return 1;
            if (!tb) return -1;
            return ta - tb;
          })
      );

      // 4. Runtime (fast -> slow; nulls last)
      renderSingleBarChart(
        "chart-runtime",
        items
          .slice()
          .sort((a, b) => (a.rt ?? 1e9) - (b.rt ?? 1e9))
          .map((x) => ({
            slug: x.slug,
            language: x.language,
            value: x.rt,
            tooltip: `${x.slug} (${x.language}): ${x.rt != null ? x.rt.toFixed(1) + " ms" : "—"}`,
          })),
        "bar-fill-rt",
        (v) => `${v.toFixed(1)} ms`,
        (r) => (r.language.startsWith("Go") ? "Go" : "Py")
      );
    }

    const chartModePills = document.getElementById("chart-mode-pills");
    const chartsTrendsEl = document.getElementById("charts-trends");
    const chartsBarsEl = document.getElementById("charts-bars");
    const trendLegendEl = document.getElementById("trend-legend");
    const trendClearBtn = document.getElementById("trend-clear");
    const trendTokPills = document.getElementById("trend-tok-pills");

    let chartMode = "trends";
    let trendTokMetric = "in";
    const pinnedSlugs = new Set();
    let hoveredSlug = null;

    const SERIES_COLORS = [
      "#38bdf8", "#f97316", "#a855f7", "#22c55e", "#eab308",
      "#ec4899", "#14b8a6", "#f43f5e", "#6366f1", "#84cc16",
      "#06b6d4", "#fb923c", "#c084fc", "#4ade80", "#facc15",
    ];
    const colorBySlug = Object.fromEntries(
      overall.map((row, i) => [row.slug, SERIES_COLORS[i % SERIES_COLORS.length]])
    );

    function applyTrendHighlight() {
      const activeSet = hoveredSlug ? new Set([hoveredSlug]) : pinnedSlugs.size ? pinnedSlugs : null;
      trendLegendEl.querySelectorAll(".legend-chip").forEach((chip) => {
        const s = chip.dataset.slug;
        chip.classList.toggle("pinned", pinnedSlugs.has(s));
        chip.classList.toggle("dimmed", Boolean(activeSet && !activeSet.has(s)));
      });
      chartsTrendsEl.querySelectorAll(".trend-series").forEach((g) => {
        const s = g.dataset.slug;
        g.classList.toggle("dimmed", Boolean(activeSet && !activeSet.has(s)));
        g.classList.toggle("highlighted", Boolean(activeSet && activeSet.has(s)));
      });
      trendClearBtn.hidden = pinnedSlugs.size === 0;
    }

    function renderLineChart(elId, slugs, valueFn, formatVal, formatTick, opts = {}) {
      const el = document.getElementById(elId);
      const W = 520;
      const H = 250;
      const pad = { top: 18, right: 24, bottom: 32, left: 54 };
      const plotW = W - pad.left - pad.right;
      const plotH = H - pad.top - pad.bottom;

      const series = slugs.map((slug) => {
        const pts = dayKeys.map((dk, di) => {
          const entry = data.days?.[dk]?.[slug];
          const val = entry ? valueFn(entry) : null;
          return { dk, di, val };
        });
        return { slug, color: colorBySlug[slug] || "#38bdf8", pts };
      });

      const allVals = series.flatMap((s) => s.pts.map((p) => p.val)).filter((v) => v != null && Number.isFinite(v));
      if (!allVals.length) {
        el.innerHTML = `<p class="muted">No data yet for this metric.</p>`;
        return;
      }

      let minV = opts.minZero ? 0 : Math.min(...allVals);
      let maxV = Math.max(...allVals);
      if (minV === maxV) {
        minV = opts.minZero ? 0 : Math.max(0, minV * 0.85);
        maxV = maxV === 0 ? 10 : maxV * 1.15;
      } else {
        const span = maxV - minV;
        if (!opts.minZero) minV = Math.max(0, minV - span * 0.12);
        maxV = maxV + span * 0.1;
      }

      const xFor = (di) =>
        dayKeys.length === 1 ? pad.left + plotW / 2 : pad.left + (di / (dayKeys.length - 1)) * plotW;
      const yFor = (v) => pad.top + plotH - ((v - minV) / (maxV - minV)) * plotH;

      // Horizontal grid lines (5 ticks)
      const ticks = 4;
      let gridHtml = "";
      for (let i = 0; i <= ticks; i++) {
        const v = minV + (i / ticks) * (maxV - minV);
        const y = yFor(v);
        gridHtml += `<line class="trend-grid-line" x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" />`;
        gridHtml += `<text class="trend-axis-label" x="${pad.left - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end">${esc(formatTick(v))}</text>`;
      }

      // X-axis day labels
      let xHtml = "";
      dayKeys.forEach((dk, di) => {
        const x = xFor(di);
        xHtml += `<text class="trend-axis-label" x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(dk.toUpperCase())}</text>`;
      });

      // Series paths + dots
      const seriesHtml = series
        .map((s) => {
          const validPts = s.pts.filter((p) => p.val != null);
          if (!validPts.length) return "";
          const pathD = validPts
            .map((p, idx) => `${idx === 0 ? "M" : "L"}${xFor(p.di).toFixed(1)},${yFor(p.val).toFixed(1)}`)
            .join(" ");
          const dots = validPts
            .map((p, idx) => {
              const prev = idx > 0 ? validPts[idx - 1].val : null;
              let deltaTxt = "";
              if (prev != null) {
                const diff = p.val - prev;
                const sign = diff > 0 ? "+" : "";
                deltaTxt = ` (${sign}${formatVal(diff)} vs prev)`;
              }
              return `<circle cx="${xFor(p.di).toFixed(1)}" cy="${yFor(p.val).toFixed(1)}" r="4.2" fill="${s.color}" stroke="var(--surface)" stroke-width="1.5"><title>${esc(s.slug)} · ${esc(p.dk.toUpperCase())}: ${esc(formatVal(p.val))}${esc(deltaTxt)}</title></circle>`;
            })
            .join("");
          return `<g class="trend-series" data-slug="${esc(s.slug)}">${validPts.length > 1 ? `<path d="${pathD}" stroke="${s.color}" />` : ""}${dots}</g>`;
        })
        .join("");

      const singleDayNote =
        dayKeys.length < 2
          ? `<p class="trend-note">Day 1 baseline plotted — trend lines &amp; day-over-day deltas connect automatically as Day 2+ results land.</p>`
          : "";

      el.innerHTML = `<svg class="trend-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(elId)}">${gridHtml}${xHtml}${seriesHtml}</svg>${singleDayNote}`;
    }

    function renderTrends() {
      const visibleRows = overall.filter((r) => matchesModel(r.slug));
      const slugs = visibleRows.map((r) => r.slug);

      // Legend chips with score delta when 2+ days exist
      const lastDay = dayKeys[dayKeys.length - 1];
      const prevDay = dayKeys.length >= 2 ? dayKeys[dayKeys.length - 2] : null;
      trendLegendEl.innerHTML = visibleRows
        .map((row) => {
          let deltaHtml = "";
          if (prevDay && data.days?.[lastDay]?.[row.slug]?.exists && data.days?.[prevDay]?.[row.slug]?.exists) {
            const d = (data.days[lastDay][row.slug].scores?.total ?? 0) - (data.days[prevDay][row.slug].scores?.total ?? 0);
            const cls = d > 0.05 ? "delta-up" : d < -0.05 ? "delta-down" : "delta-flat";
            const sign = d > 0 ? "+" : "";
            deltaHtml = `<span class="${cls}">${sign}${d.toFixed(1)}</span>`;
          }
          return `<button type="button" class="legend-chip" data-slug="${esc(row.slug)}"><span class="chip-dot" style="background:${colorBySlug[row.slug]}"></span>${modelLogo(row.slug)}<span>${esc(row.slug)}</span>${deltaHtml}</button>`;
        })
        .join("");

      renderLineChart(
        "trend-score",
        slugs,
        (e) => (e.exists ? (e.scores?.total ?? null) : null),
        (v) => `${v.toFixed(1)} pts`,
        (v) => v.toFixed(0),
        { minZero: false }
      );
      renderLineChart(
        "trend-gen",
        slugs,
        (e) => e.gen_wall_s ?? null,
        (v) => `${v.toFixed(1)}s`,
        (v) => `${v.toFixed(0)}s`,
        { minZero: true }
      );
      renderLineChart(
        "trend-tokens",
        slugs,
        (e) => {
          const inp = e.input_tokens || 0;
          const out = e.output_tokens || 0;
          if (!inp && !out) return null;
          if (trendTokMetric === "in") return inp;
          if (trendTokMetric === "out") return out;
          return inp + out;
        },
        (v) => Math.round(v).toLocaleString(),
        (v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${Math.round(v)}`),
        { minZero: true }
      );
      renderLineChart(
        "trend-runtime",
        slugs,
        (e) => e.median_ms ?? null,
        (v) => `${v.toFixed(1)} ms`,
        (v) => `${v.toFixed(0)}ms`,
        { minZero: true }
      );

      applyTrendHighlight();
    }

    trendLegendEl.addEventListener("mouseover", (e) => {
      const chip = e.target.closest(".legend-chip");
      if (!chip) return;
      hoveredSlug = chip.dataset.slug;
      applyTrendHighlight();
    });
    trendLegendEl.addEventListener("mouseout", (e) => {
      if (e.target.closest(".legend-chip")) {
        hoveredSlug = null;
        applyTrendHighlight();
      }
    });
    trendLegendEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".legend-chip");
      if (!chip) return;
      const s = chip.dataset.slug;
      if (pinnedSlugs.has(s)) pinnedSlugs.delete(s);
      else pinnedSlugs.add(s);
      applyTrendHighlight();
    });
    trendClearBtn.addEventListener("click", () => {
      pinnedSlugs.clear();
      hoveredSlug = null;
      applyTrendHighlight();
    });
    trendTokPills.addEventListener("click", (e) => {
      if (!e.target.matches(".mini-pill")) return;
      trendTokMetric = e.target.dataset.tok;
      Array.from(trendTokPills.children).forEach((b) => b.classList.toggle("active", b.dataset.tok === trendTokMetric));
      renderTrends();
    });

    function syncChartsView() {
      Array.from(chartModePills.children).forEach((b) => b.classList.toggle("active", b.dataset.mode === chartMode));
      chartsTrendsEl.hidden = chartMode !== "trends";
      chartsBarsEl.hidden = chartMode !== "bars";
      renderTrends();
      renderCharts();
    }

    chartModePills.addEventListener("click", (e) => {
      if (!e.target.matches(".day-pill")) return;
      chartMode = e.target.dataset.mode;
      syncChartsView();
    });

    // Daily breakdown
    const dayPills = document.getElementById("day-pills");
    const dayTbody = document.querySelector("#day-table tbody");
    let currentDayKey = dayKeys[dayKeys.length - 1] || "";

    function renderDay() {
      const activeDay = filters.day !== "all" ? filters.day : currentDayKey;
      Array.from(dayPills.children).forEach((b) => b.classList.toggle("active", b.dataset.day === activeDay));
      let entries = Object.entries(data.days[activeDay] || {}).sort(
        (a, b) => (b[1].scores?.total || 0) - (a[1].scores?.total || 0)
      );
      entries = entries.filter(([slug]) => matchesModel(slug));
      dayTbody.innerHTML = entries
        .map(([slug, e], i) => {
          const stars = (e.p1_ok ? "★" : "·") + (e.p2_ok ? "★" : "·");
          const gen = e.gen_wall_s != null ? `${e.gen_wall_s}s` : "—";
          const rt = e.median_ms != null ? `${e.median_ms} ms` : "—";
          const inTokStr = e.input_tokens ? e.input_tokens.toLocaleString() : "—";
          const outTokStr = e.output_tokens ? e.output_tokens.toLocaleString() : "—";
          const lcStr = e.loc_code != null ? String(e.loc_code) : "—";
          const ltStr = e.loc_total != null ? String(e.loc_total) : "—";
          return `
            <tr>
              <td class="num">#${i + 1}</td>
              <th scope="row">${modelBadge(slug)}</th>
              <td><span class="lang-pill">${esc(e.language || "?")}</span></td>
              <td class="stars">${stars}</td>
              <td class="num score-badge">${(e.scores?.total ?? 0).toFixed(1)}</td>
              <td>${tierPill(tierBySlug[slug] || "cloud")}</td>
              <td class="num">${e.judge_fixes} (+${e.self_fixes})</td>
              <td class="num">${gen}</td>
              <td class="num">${inTokStr}</td>
              <td class="num">${outTokStr}</td>
              <td class="num">${lcStr}</td>
              <td class="num">${ltStr}</td>
              <td class="num">${rt}</td>
              <td class="num">${e.scores?.cleanliness ?? "—"}/15</td>
            </tr>
          `;
        })
        .join("");
    }

    dayPills.innerHTML = dayKeys
      .map((dk) => `<button type="button" class="day-pill" data-day="${esc(dk)}">${esc(dk.toUpperCase())}</button>`)
      .join("");
    dayPills.addEventListener("click", (e) => {
      if (e.target.matches(".day-pill")) {
        currentDayKey = e.target.dataset.day;
        filters.day = currentDayKey;
        filterDayEl.value = currentDayKey;
        renderAllTabs();
      }
    });

    // Code Similarity tab (same-language comparisons only)
    const sim = data.similarity || { models: [], by_language: {}, days: [], matrix: {}, top_pairs: [], twins: {} };
    const simTopPairsEl = document.getElementById("sim-top-pairs");
    const simTwinsEl = document.getElementById("sim-twins");
    const simMatricesEl = document.getElementById("sim-matrices");

    function simVal(a, b, scope) {
      const cell = sim.matrix?.[a]?.[b];
      if (!cell) return null;
      return scope === "overall" ? cell.avg : (cell.by_day?.[scope] ?? null);
    }

    function renderSimilarity() {
      const simScope = filters.day === "all" ? "overall" : filters.day;
      const slugs = (sim.models || []).filter((s) => matchesModel(s));
      if (!slugs.length) {
        simTopPairsEl.innerHTML = `<p class="muted">No matching models.</p>`;
        simTwinsEl.innerHTML = `<p class="muted">No matching models.</p>`;
        simMatricesEl.innerHTML = "";
        return;
      }

      // Top same-language pairs for active scope
      const pairs = [];
      for (let i = 0; i < slugs.length; i++) {
        for (let j = i + 1; j < slugs.length; j++) {
          const v = simVal(slugs[i], slugs[j], simScope);
          if (v != null) {
            const cell = sim.matrix[slugs[i]][slugs[j]];
            pairs.push({ a: slugs[i], b: slugs[j], score: v, by_day: cell.by_day || {} });
          }
        }
      }
      pairs.sort((x, y) => y.score - x.score);
      simTopPairsEl.innerHTML = pairs
        .slice(0, 10)
        .map((p, idx) => {
          const dayStr = Object.entries(p.by_day)
            .sort()
            .map(([dk, v]) => `${dk.toUpperCase()}: ${(v * 100).toFixed(0)}%`)
            .join(" · ");
          return `
            <div class="sim-pair-row">
              <span class="muted">#${idx + 1}</span>
              <div>
                <div class="sim-pair-names">${modelBadge(p.a)} <span class="muted">↔</span> ${modelBadge(p.b)}</div>
                <div class="sim-pair-sub">${esc(dayStr)}</div>
              </div>
              <span class="sim-pct">${(p.score * 100).toFixed(1)}%</span>
            </div>
          `;
        })
        .join("");

      // Closest same-language twin per model
      simTwinsEl.innerHTML = slugs
        .map((sa) => {
          let best = null;
          let bestV = -1;
          for (const sb of slugs) {
            if (sb === sa) continue;
            const v = simVal(sa, sb, simScope);
            if (v != null && v > bestV) {
              bestV = v;
              best = sb;
            }
          }
          if (!best) return "";
          return `
            <div class="sim-twin-card" title="${esc(sa)} is most similar to ${esc(best)} (${(bestV * 100).toFixed(1)}%)">
              <span class="model-id">${modelLogo(sa)}<span>${esc(sa)}</span></span>
              <span class="muted">→</span>
              <span class="model-id">${modelLogo(best)}<span>${esc(best)}</span></span>
              <strong style="color:var(--accent)">${(bestV * 100).toFixed(0)}%</strong>
            </div>
          `;
        })
        .join("");

      // Separate heatmap matrix per language (filtered by Tier & Language)
      const shortName = (s) => s.replace("nemotron-3.5-lightning", "nemotron-3.5").replace("qwen3.8-flash-next", "qwen3.8-fl");
      const langGroups = Object.entries(sim.by_language || {})
        .map(([lang, arr]) => [lang, arr.filter((s) => matchesModel(s))])
        .filter(([, arr]) => arr.length >= 2);
      simMatricesEl.innerHTML = langGroups
        .map(([lang, groupSlugs]) => {
          const headCols = groupSlugs.map((s) => `<th title="${esc(s)}">${esc(shortName(s))}</th>`).join("");
          const bodyRows = groupSlugs
            .map((sa) => {
              const cells = groupSlugs
                .map((sb) => {
                  if (sa === sb) return `<td class="sim-cell-self">—</td>`;
                  const v = simVal(sa, sb, simScope);
                  if (v == null) return `<td class="muted">·</td>`;
                  const alpha = Math.min(0.65, Math.max(0.05, v * 0.78)).toFixed(2);
                  const pct = `${(v * 100).toFixed(0)}%`;
                  return `<td style="background:rgba(56,189,248,${alpha})" title="${esc(sa)} ↔ ${esc(sb)}: ${(v * 100).toFixed(1)}%">${pct}</td>`;
                })
                .join("");
              return `<tr><th class="row-head">${modelBadge(sa)}</th>${cells}</tr>`;
            })
            .join("");
          return `
            <article class="chart-card">
              <div class="chart-head">
                <h3>${esc(lang)} — Code Similarity Matrix</h3>
                <span class="chart-sub">${groupSlugs.length} models compared head-to-head</span>
              </div>
              <div class="table-wrap">
                <table class="sim-matrix"><thead><tr><th class="row-head">Model</th>${headCols}</tr></thead><tbody>${bodyRows}</tbody></table>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Strengths & Weaknesses profiles
    const profilesGrid = document.getElementById("profiles-grid");
    function renderProfiles() {
      const visible = overall
        .filter((r) => matchesModel(r.slug))
        .slice()
        .sort((a, b) => (a.name || a.slug).localeCompare(b.name || b.slug, undefined, { sensitivity: "base" }));
      profilesGrid.innerHTML = visible.length
        ? visible
            .map((row) => {
              const p = data.profiles?.[row.slug] || {};
              const strs = (p.strengths || []).map((s) => `<li>${esc(s)}</li>`).join("") || "<li>—</li>";
              const wks = (p.weaknesses || []).map((w) => `<li>${esc(w)}</li>`).join("") || "<li>—</li>";
              return `
                <article class="profile-card">
                  <h3>${modelBadge(row.slug)}<span class="lang-pill">${esc(row.language)}</span></h3>
                  <h4 class="str">Strengths</h4>
                  <ul>${strs}</ul>
                  <h4 class="wk">Weaknesses</h4>
                  <ul>${wks}</ul>
                </article>
              `;
            })
            .join("")
        : `<p class="muted">No matching models.</p>`;
    }

    // Agent Playbooks (AGENTS.md + judge daily learning summaries + revision diffs)
    const playbooksList = document.getElementById("playbooks-list");
    function renderPlaybooks() {
      const visible = overall
        .filter((r) => matchesModel(r.slug))
        .slice()
        .sort((a, b) => (a.name || a.slug).localeCompare(b.name || b.slug, undefined, { sensitivity: "base" }));
      playbooksList.innerHTML = visible.length
        ? visible
            .map((row, idx) => {
              const info = data.agents_md?.[row.slug] || { exists: false, current: "", revisions: [] };
              const modelLearnings = data.learnings?.[row.slug] || {};
              let learningDays = Object.keys(modelLearnings).sort();
              if (filters.day !== "all") {
                learningDays = learningDays.filter((dk) => dk === filters.day);
              }
              const revCount = info.revisions.length;
              const badge = revCount
                ? `${revCount} revision${revCount === 1 ? "" : "s"}`
                : "not created yet";

              const learningsHtml = learningDays.length
                ? `
                  <div>
                    <h4 style="margin:0 0 0.45rem">Judge's Evolution Summary (Day-by-Day Learnings)</h4>
                    <div class="learnings-list">
                      ${learningDays
                        .slice()
                        .reverse()
                        .map(
                          (dk) => `
                          <div class="learning-entry">
                            <span class="learning-day">${esc(dk.toUpperCase())}</span>${esc(modelLearnings[dk])}
                          </div>
                        `
                        )
                        .join("")}
                    </div>
                  </div>
                `
                : "";

              const bodyHtml = !info.exists
                ? `${learningsHtml}<p class="muted">This agent has not created <code>solutions/${esc(row.slug)}/AGENTS.md</code> yet.</p>`
                : `
                  ${learningsHtml}
                  <div>
                    <h4 style="margin:0 0 0.4rem">Current <code>solutions/${esc(row.slug)}/AGENTS.md</code></h4>
                    <pre class="code-block">${esc(info.current)}</pre>
                  </div>
                  <details class="raw-diffs">
                    <summary>Raw Git Diff History (${revCount} ${revCount === 1 ? "revision" : "revisions"})</summary>
                    <div class="accordion-stack" style="margin-top:0.5rem">
                      ${info.revisions
                        .slice()
                        .reverse()
                        .map(
                          (rev) => `
                          <div class="rev-card">
                            <div class="rev-head">
                              <span><span class="rev-sha">${esc(rev.sha)}</span> · ${esc(rev.message)}</span>
                              <span class="muted">${new Date(rev.date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })} (${esc(rev.source)})</span>
                            </div>
                            <pre class="diff-block">${renderDiff(rev.diff)}</pre>
                          </div>
                        `
                        )
                        .join("")}
                    </div>
                  </details>
                `;

              return `
                <details class="playbook-item" ${idx === 0 && info.exists ? "open" : ""}>
                  <summary>
                    <span class="playbook-title">${modelBadge(row.slug)}</span>
                    <span class="meta-pill">${esc(badge)}</span>
                  </summary>
                  <div class="playbook-body">${bodyHtml}</div>
                </details>
              `;
            })
            .join("")
        : `<p class="muted">No matching models.</p>`;
    }

    document.getElementById("expand-all").addEventListener("click", () => {
      playbooksList.querySelectorAll("details").forEach((d) => (d.open = true));
    });
    document.getElementById("collapse-all").addEventListener("click", () => {
      playbooksList.querySelectorAll("details").forEach((d) => (d.open = false));
    });

    function renderAllTabs() {
      const visibleCount = overall.filter((r) => matchesModel(r.slug)).length;
      const dayLabel = filters.day === "all" ? `All ${dayKeys.length} days` : filters.day.toUpperCase();
      filterSummaryEl.textContent = `${visibleCount} model${visibleCount === 1 ? "" : "s"} · ${dayLabel}`;
      filterResetEl.hidden = filters.day === "all" && filters.tier === "all" && filters.lang === "all";

      renderStandings();
      syncChartsView();
      if (currentDayKey) renderDay();
      renderSimilarity();
      renderProfiles();
      renderPlaybooks();
    }

    filterDayEl.addEventListener("change", () => {
      filters.day = filterDayEl.value;
      if (filters.day !== "all") currentDayKey = filters.day;
      renderAllTabs();
    });
    filterTierEl.addEventListener("change", () => {
      filters.tier = filterTierEl.value;
      renderAllTabs();
    });
    filterLangEl.addEventListener("change", () => {
      filters.lang = filterLangEl.value;
      renderAllTabs();
    });
    filterResetEl.addEventListener("click", () => {
      filters.day = "all";
      filters.tier = "all";
      filters.lang = "all";
      filterDayEl.value = "all";
      filterTierEl.value = "all";
      filterLangEl.value = "all";
      renderAllTabs();
    });

    renderAllTabs();
  }

  fetch("data.json", { cache: "no-cache" })
    .then((r) => r.json())
    .then(renderApp)
    .catch((err) => {
      document.getElementById("updated-at").textContent = "Failed to load data.json";
      console.error(err);
    });
})();

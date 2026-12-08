/**
 * 世界茶葉歷史年表 — 頂端全固定 ＋ 左古右今互動橫移時期軌道核心邏輯
 */
(function () {
  'use strict';

  const DATA = window.TEA_TIMELINE_DATA || [];
  const REGIONS = window.TEA_REGIONS || [];
  const ERAS = window.TEA_ERAS || [];

  const REGION_MAP = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
  const ERA_MAP = Object.fromEntries(ERAS.map((e) => [e.id, e]));
  const ERA_INDEX_MAP = Object.fromEntries(ERAS.map((e, idx) => [e.id, idx]));

  const state = {
    themeMode: localStorage.getItem('tea_timeline_theme') || 'system', // 'day' | 'night' | 'system'
    viewMode: 'single', // 'single' | 'swimlane'
    sortOrder: 'asc',   // 'asc' (古→今) | 'desc' (今→古)
    selectedRegions: new Set(),
    searchQuery: '',
    searchOpen: false,
    activeSheet: null,  // 'settings' | 'help' | null
    currentEraId: ERAS[0] ? ERAS[0].id : 'origin',
    chronologyRatio: 0, // 0 = 最古（最左），1 = 最近代（最右）
  };

  // 快取目前畫面渲染的時間區塊節點，供捲動時 O(log N) 二分搜尋判讀時期
  let renderedEraBlocks = [];
  let currentFilteredCount = 0;

  const dom = {
    root: document.documentElement,
    body: document.body,
    probe: document.getElementById('font-scale-probe'),
    pinnedZone: document.getElementById('top-pinned-zone'),

    // 頂端三顆圓形按鈕
    searchToggleBtn: document.getElementById('search-toggle-btn'),
    searchActiveDot: document.getElementById('search-active-dot'),
    helpOpenBtn: document.getElementById('help-open-btn'),
    settingsOpenBtn: document.getElementById('settings-open-btn'),
    settingsActiveDot: document.getElementById('settings-active-dot'),

    // 按需展開的搜尋列
    searchDrawer: document.getElementById('search-drawer'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    searchCloseBtn: document.getElementById('search-close-btn'),

    // 國家篩選、常駐筆數列與橫移時期軌道
    regionTrack: document.getElementById('region-filter-track'),
    pinnedEraZone: document.getElementById('pinned-era-zone'),
    statusText: document.getElementById('status-text'),
    resetAllBtn: document.getElementById('reset-all-btn'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),

    eraScrubber: document.getElementById('era-scrubber'),
    eraRailFill: document.getElementById('era-rail-fill'),
    eraScrubberTrack: document.getElementById('era-scrubber-track'),
    eraSlidingPill: document.getElementById('era-sliding-pill'),
    eraPillTitle: document.getElementById('era-pill-title'),
    eraPillRange: document.getElementById('era-pill-range'),

    // 時間軸視圖容器
    singleView: document.getElementById('single-timeline-view'),
    swimlaneView: document.getElementById('swimlane-timeline-view'),
    swimlaneStickyHead: document.getElementById('swimlane-sticky-head'),
    swimlaneHeadScroller: document.getElementById('swimlane-head-scroller'),
    swimlaneHeadGrid: document.getElementById('swimlane-head-grid'),
    swimlaneBodyScroller: document.getElementById('swimlane-body-scroller'),
    swimlaneBodyInner: document.getElementById('swimlane-body-inner'),
    emptyState: document.getElementById('empty-state'),
    backToTop: document.getElementById('back-to-top'),

    // 底部抽屜與系統設定控制項
    backdrop: document.getElementById('sheet-backdrop'),
    settingsSheet: document.getElementById('settings-sheet'),
    helpSheet: document.getElementById('help-sheet'),
    themeBtns: Array.from(document.querySelectorAll('[data-theme-select]')),
    modeBtns: Array.from(document.querySelectorAll('[data-view-mode]')),
    sortBtns: Array.from(document.querySelectorAll('[data-sort-select]')),
    eraTrack: document.getElementById('era-track'),
  };

  /* ========================================================================
     1. 強制維持比例 ＆ 防手機系統字體放大跑版校正
     ======================================================================== */
  function calibrateTypographyAndLayout() {
    const vw = dom.root.clientWidth || window.innerWidth || 390;

    let basePx = 16;
    if (vw <= 480) {
      basePx = Math.min(16.6, Math.max(14.0, (vw / 390) * 16));
    }
    dom.root.style.setProperty('--base-rem-px', basePx.toFixed(3) + 'px');

    if (dom.probe) {
      const measured = parseFloat(window.getComputedStyle(dom.probe).fontSize);
      if (measured && measured > 0 && Math.abs(measured - 100) > 0.5) {
        dom.root.style.setProperty('--font-comp', (100 / measured).toFixed(4));
      } else {
        dom.root.style.setProperty('--font-comp', '1');
      }
    }

    updatePinnedHeight();
    syncScrubberFromScroll();
  }

  function updatePinnedHeight() {
    if (dom.pinnedZone) {
      const h = dom.pinnedZone.offsetHeight || 146;
      dom.root.style.setProperty('--pinned-height', h + 'px');
    }
  }

  /* ========================================================================
     2. 底部抽屜（系統設定 ＆ 圓框問號說明）開關管理
     ======================================================================== */
  function openSheet(type) {
    state.activeSheet = type;
    dom.backdrop.hidden = false;
    dom.settingsSheet.hidden = type !== 'settings';
    dom.helpSheet.hidden = type !== 'help';
    dom.settingsOpenBtn.classList.toggle('is-active', type === 'settings');
    dom.helpOpenBtn.classList.toggle('is-active', type === 'help');
    dom.body.classList.add('is-sheet-open');
  }

  function closeSheet() {
    if (!state.activeSheet) return;
    state.activeSheet = null;
    dom.backdrop.hidden = true;
    dom.settingsSheet.hidden = true;
    dom.helpSheet.hidden = true;
    dom.settingsOpenBtn.classList.remove('is-active');
    dom.helpOpenBtn.classList.remove('is-active');
    dom.body.classList.remove('is-sheet-open');
  }

  /* ========================================================================
     3. 日／夜／跟隨系統 三段式主題管理
     ======================================================================== */
  const darkMediaQuery = window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

  function applyTheme(mode) {
    state.themeMode = mode;
    try {
      localStorage.setItem('tea_timeline_theme', mode);
    } catch (e) {
      // 忽略瀏覽器儲存限制
    }

    const prefersDark = darkMediaQuery ? darkMediaQuery.matches : false;
    const resolved = mode === 'system' ? (prefersDark ? 'night' : 'day') : mode;

    dom.root.setAttribute('data-theme-mode', mode);
    dom.root.setAttribute('data-theme', resolved);

    // 同步切換瀏覽器分頁圖示與行動裝置狀態列色調
    const activeFavicon = document.getElementById('active-favicon');
    if (activeFavicon) {
      activeFavicon.setAttribute(
        'href',
        resolved === 'night' ? './icons/icon-night-256.png' : './icons/icon-day-256.png'
      );
    }
    const activeThemeMeta = document.getElementById('active-theme-color');
    if (activeThemeMeta) {
      activeThemeMeta.setAttribute('content', resolved === 'night' ? '#101F32' : '#F5EEE2');
    }

    dom.themeBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-theme-select') === mode;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-checked', isMatch ? 'true' : 'false');
    });
  }

  /* ========================================================================
     4. 安全 HTML 跳脫與關鍵字高亮（100% 不改動原文與年份）
     ======================================================================== */
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightText(rawText, query) {
    if (!query) return escapeHtml(rawText);
    const trimmed = query.trim();
    if (!trimmed) return escapeHtml(rawText);

    const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
    return rawText
      .split(regex)
      .map((part, idx) =>
        idx % 2 === 1
          ? `<mark class="kw-hit">${escapeHtml(part)}</mark>`
          : escapeHtml(part)
      )
      .join('');
  }

  /* ========================================================================
     5. 資料篩選與排序
     ======================================================================== */
  function matchesSearch(item, q) {
    if (!q) return true;
    const lower = q.toLowerCase();
    if (item.year.toLowerCase().includes(lower)) return true;
    if (item.text.toLowerCase().includes(lower)) return true;
    return item.regions.some((rId) => {
      const r = REGION_MAP[rId];
      return r && r.label.toLowerCase().includes(lower);
    });
  }

  function getFilteredAndSorted() {
    const q = state.searchQuery.trim();
    const searchMatched = DATA.filter((item) => matchesSearch(item, q));

    const finalItems =
      state.selectedRegions.size === 0
        ? searchMatched.slice()
        : searchMatched.filter((item) =>
            item.regions.some((rId) => state.selectedRegions.has(rId))
          );

    if (state.sortOrder === 'desc') {
      finalItems.reverse();
    }

    return finalItems;
  }

  /* ========================================================================
     6. 渲染國家篩選列、系統設定內時期清單與常駐狀態列
     ======================================================================== */
  function renderRegionFilters() {
    const isAll = state.selectedRegions.size === 0;
    let html = `
      <button type="button" class="region-chip ${isAll ? 'is-active' : ''}" data-region="all" role="radio" aria-checked="${isAll}">
        <span>全部</span>
      </button>
    `;

    REGIONS.forEach((r) => {
      const active = state.selectedRegions.has(r.id);
      html += `
        <button type="button" class="region-chip ${active ? 'is-active' : ''}" data-region="${r.id}" role="radio" aria-checked="${active}">
          <span class="region-dot" aria-hidden="true"></span>
          <span>${escapeHtml(r.label)}</span>
        </button>
      `;
    });

    dom.regionTrack.innerHTML = html;
  }

  function renderEraGrid(availableEras) {
    const orderedEras = state.sortOrder === 'desc' ? ERAS.slice().reverse() : ERAS;
    dom.eraTrack.innerHTML = orderedEras
      .map((era) => {
        const hasItems = availableEras.has(era.id);
        const isCurrent = hasItems && state.currentEraId === era.id;
        return `
          <button
            type="button"
            class="era-chip ${isCurrent ? 'is-current' : ''} ${!hasItems ? 'is-disabled' : ''}"
            data-era-jump="${era.id}"
            ${!hasItems ? 'disabled' : ''}
          >
            <span class="era-chip-title">${escapeHtml(era.label)}</span>
            <span class="era-chip-range">${escapeHtml(era.range)}</span>
          </button>
        `;
      })
      .join('');
  }

  function updateStatusAndDots(totalFiltered) {
    const hasSearch = state.searchQuery.trim() !== '';
    const hasRegionFilter = state.selectedRegions.size > 0;
    const hasCustomSetting = state.viewMode !== 'single' || state.sortOrder !== 'asc';

    dom.searchActiveDot.hidden = !hasSearch;
    dom.settingsActiveDot.hidden = !hasCustomSetting;

    // 常駐顯示筆數列以維持頂端高度絕對穩定不跳動
    if (!hasSearch && !hasRegionFilter) {
      dom.statusText.textContent = `全部（${totalFiltered} 筆）`;
      dom.resetAllBtn.hidden = true;
    } else {
      const parts = [];
      if (hasRegionFilter) {
        parts.push(
          REGIONS.filter((r) => state.selectedRegions.has(r.id))
            .map((r) => r.label)
            .join('、')
        );
      } else {
        parts.push('全部');
      }
      if (hasSearch) {
        parts.push(`「${state.searchQuery.trim()}」`);
      }
      dom.statusText.textContent = `${parts.join('・')}（${totalFiltered} 筆）`;
      dom.resetAllBtn.hidden = false;
    }
  }

  /* ========================================================================
     7. 渲染單軸時間軸 ＆ 多國並排泳道（不重複插入時期標題，全留給卡片）
     ======================================================================== */
  function pickPrimaryRegion(item) {
    if (state.selectedRegions.size > 0) {
      const matched = item.regions.find((rId) => state.selectedRegions.has(rId));
      if (matched) return matched;
    }
    return item.regions[0] || 'other';
  }

  function renderBadges(regionIds) {
    return regionIds
      .map((rId) => {
        const r = REGION_MAP[rId];
        if (!r) return '';
        return `<span class="region-badge" data-region="${rId}">${escapeHtml(r.label)}</span>`;
      })
      .join('');
  }

  function renderSingleTimeline(items) {
    const q = state.searchQuery;
    const seenEras = new Set();

    dom.singleView.innerHTML = items
      .map((item) => {
        // 為每個時期的第一張卡片掛上錨點 ID，供系統設定內的「快速跳轉時期」定位使用
        let anchorAttr = '';
        let anchorClass = '';
        if (!seenEras.has(item.era)) {
          seenEras.add(item.era);
          anchorAttr = `id="era-anchor-${item.era}"`;
          anchorClass = 'era-first-anchor';
        }

        const primary = pickPrimaryRegion(item);
        return `
          <article class="event-item ${anchorClass}" ${anchorAttr} data-primary="${primary}" data-era-item="${item.era}" data-entry-id="${item.id}">
            <span class="event-node" aria-hidden="true"></span>
            <div class="event-card">
              <div class="event-meta">
                <time class="event-year">${highlightText(item.year, q)}</time>
                <div class="badge-list">${renderBadges(item.regions)}</div>
              </div>
              <p class="event-text">${highlightText(item.text, q)}</p>
            </div>
          </article>
        `;
      })
      .join('');

    renderedEraBlocks = Array.from(dom.singleView.querySelectorAll('[data-era-item]'));
  }

  function renderSwimlaneTimeline(items) {
    const q = state.searchQuery;
    const involvedRegions = new Set();
    items.forEach((item) => item.regions.forEach((rId) => involvedRegions.add(rId)));

    const activeLanes =
      state.selectedRegions.size === 0
        ? REGIONS
        : REGIONS.filter((r) => state.selectedRegions.has(r.id) || involvedRegions.has(r.id));

    const laneCount = Math.max(1, activeLanes.length);
    dom.root.style.setProperty('--lane-count', String(laneCount));
    dom.root.style.setProperty('--lane-min-w', laneCount <= 2 ? '8.2rem' : '9.5rem');

    const laneTotals = Object.fromEntries(activeLanes.map((r) => [r.id, 0]));
    items.forEach((item) => {
      item.regions.forEach((rId) => {
        if (laneTotals[rId] !== undefined) laneTotals[rId]++;
      });
    });

    dom.swimlaneHeadGrid.innerHTML = activeLanes
      .map(
        (lane) => `
          <div class="lane-col-head" data-region="${lane.id}">
            <span>${escapeHtml(lane.label)}</span>
            <span class="lane-col-count">${laneTotals[lane.id]}</span>
          </div>
        `
      )
      .join('');

    const yearGroups = [];
    items.forEach((item) => {
      const prev = yearGroups[yearGroups.length - 1];
      if (prev && prev.year === item.year) {
        prev.entries.push(item);
      } else {
        yearGroups.push({
          year: item.year,
          era: item.era,
          entries: [item],
        });
      }
    });

    const seenEras = new Set();
    dom.swimlaneBodyInner.innerHTML = yearGroups
      .map((group) => {
        let anchorAttr = '';
        let anchorClass = '';
        if (!seenEras.has(group.era)) {
          seenEras.add(group.era);
          anchorAttr = `id="era-anchor-${group.era}"`;
          anchorClass = 'era-first-anchor';
        }

        const cellsHtml = activeLanes
          .map((lane) => {
            const cellEntries = group.entries.filter((e) => e.regions.includes(lane.id));
            if (cellEntries.length === 0) {
              return `<div class="lane-cell is-empty" aria-hidden="true"></div>`;
            }

            const cards = cellEntries
              .map((entry) => {
                const otherTags = entry.regions.filter((rId) => rId !== lane.id);
                const crossHtml =
                  otherTags.length > 0
                    ? `<div class="lane-cross-tags">${renderBadges(otherTags)}</div>`
                    : '';
                return `
                  <article class="lane-card" data-lane="${lane.id}" data-entry-id="${entry.id}">
                    <p class="lane-card-text">${highlightText(entry.text, q)}</p>
                    ${crossHtml}
                  </article>
                `;
              })
              .join('');

            return `<div class="lane-cell">${cards}</div>`;
          })
          .join('');

        return `
          <div class="swimlane-year-group ${anchorClass}" ${anchorAttr} data-era-item="${group.era}">
            <time class="swimlane-year-banner">${highlightText(group.year, q)}</time>
            <div class="swimlane-row-grid">${cellsHtml}</div>
          </div>
        `;
      })
      .join('');

    renderedEraBlocks = Array.from(dom.swimlaneBodyInner.querySelectorAll('[data-era-item]'));
  }

  /* ========================================================================
     8. 左古右今橫移時期膠囊計算、O(log N) 捲動偵測與手指拖曳快轉
     ======================================================================== */
  function getMaxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  // 以二分搜尋快速找出目前固定頂端下方正在閱讀的卡片所屬時期
  function detectCurrentEraByViewport(scrollY, maxScroll) {
    const len = renderedEraBlocks.length;
    if (len === 0) return state.currentEraId;
    if (maxScroll > 4 && scrollY >= maxScroll - 6) {
      return renderedEraBlocks[len - 1].getAttribute('data-era-item');
    }
    if (scrollY <= 4) {
      return renderedEraBlocks[0].getAttribute('data-era-item');
    }

    const readingLine = (dom.pinnedZone ? dom.pinnedZone.offsetHeight : 146) + 28;
    let lo = 0;
    let hi = len - 1;
    let chosen = 0;

    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const top = renderedEraBlocks[mid].getBoundingClientRect().top;
      if (top <= readingLine) {
        chosen = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return renderedEraBlocks[chosen].getAttribute('data-era-item');
  }

  // 更新膠囊文字與水平位移（chronologyRatio: 0 = 最左最古, 1 = 最右最近代）
  function applyScrubberVisual(chronologyRatio, eraId) {
    const clamped = Math.min(1, Math.max(0, chronologyRatio));
    state.chronologyRatio = clamped;

    if (eraId && ERA_MAP[eraId]) {
      const eraObj = ERA_MAP[eraId];
      if (dom.eraPillTitle.textContent !== eraObj.label) {
        dom.eraPillTitle.textContent = eraObj.label;
        dom.eraPillRange.textContent = eraObj.range;
      }
      if (state.currentEraId !== eraId) {
        state.currentEraId = eraId;
        dom.eraTrack.querySelectorAll('[data-era-jump]').forEach((chip) => {
          chip.classList.toggle('is-current', chip.getAttribute('data-era-jump') === eraId);
        });
      }
      dom.eraScrubber.setAttribute('aria-valuetext', `${eraObj.label}（${eraObj.range}）`);
    }

    const trackW = dom.eraScrubberTrack ? dom.eraScrubberTrack.clientWidth : 0;
    const pillW = dom.eraSlidingPill ? dom.eraSlidingPill.offsetWidth : 0;
    const maxTravel = Math.max(0, trackW - pillW);
    const x = clamped * maxTravel;

    dom.eraSlidingPill.style.transform = `translate3d(${x.toFixed(2)}px, -50%, 0)`;
    dom.eraRailFill.style.width = `${(clamped * 100).toFixed(2)}%`;
    dom.eraScrubber.setAttribute('aria-valuenow', String(Math.round(clamped * 100)));
  }

  function syncScrubberFromScroll(overrideChronologyRatio) {
    if (currentFilteredCount === 0 || renderedEraBlocks.length === 0) {
      return;
    }

    const maxScroll = getMaxScrollY();
    const scrollY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);

    let chronologyRatio;
    if (typeof overrideChronologyRatio === 'number') {
      chronologyRatio = overrideChronologyRatio;
    } else if (maxScroll <= 4) {
      // 單頁即可顯示完畢（無須捲動）時，直接依該筆史料所屬時期落於左古右今對應位置
      const firstEra = renderedEraBlocks[0].getAttribute('data-era-item');
      const idx = ERA_INDEX_MAP[firstEra] ?? 0;
      chronologyRatio = ERAS.length > 1 ? idx / (ERAS.length - 1) : 0;
    } else {
      const scrollRatio = Math.min(1, Math.max(0, scrollY / maxScroll));
      // 恆定「左古右今」座標：古→今 為 0→1；今→古 為 1→0
      chronologyRatio = state.sortOrder === 'asc' ? scrollRatio : 1 - scrollRatio;
    }

    const activeEra = detectCurrentEraByViewport(scrollY, maxScroll);
    applyScrubberVisual(chronologyRatio, activeEra);
  }

  // 手指拖曳與點擊軌道即時快轉互動
  let isScrubDragging = false;
  let grabOffsetX = 0;

  function scrubToClientX(clientX) {
    if (currentFilteredCount === 0) return;
    const trackRect = dom.eraScrubberTrack.getBoundingClientRect();
    const pillW = dom.eraSlidingPill.offsetWidth;
    const maxTravel = Math.max(0, trackRect.width - pillW);

    const rawX = clientX - trackRect.left - grabOffsetX;
    const clampedX = Math.min(maxTravel, Math.max(0, rawX));
    const targetChronology = maxTravel > 0 ? clampedX / maxTravel : 0;

    const maxScroll = getMaxScrollY();
    if (maxScroll > 0) {
      const targetScrollRatio =
        state.sortOrder === 'asc' ? targetChronology : 1 - targetChronology;
      window.scrollTo(0, targetScrollRatio * maxScroll);
    }

    syncScrubberFromScroll(targetChronology);
  }

  dom.eraScrubber.addEventListener('pointerdown', (e) => {
    if (currentFilteredCount === 0) return;
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();

    isScrubDragging = true;
    dom.eraScrubber.classList.add('is-dragging');
    try {
      dom.eraScrubber.setPointerCapture(e.pointerId);
    } catch (err) {
      // 忽略部分舊瀏覽器 capture 差異
    }

    const pillRect = dom.eraSlidingPill.getBoundingClientRect();
    const hitPill = e.clientX >= pillRect.left && e.clientX <= pillRect.right;
    // 點在膠囊上則維持手指抓取相對位置不跳動；點在軌道空白處則讓膠囊中心直接對準手指
    grabOffsetX = hitPill ? e.clientX - pillRect.left : pillRect.width / 2;

    scrubToClientX(e.clientX);
  });

  dom.eraScrubber.addEventListener('pointermove', (e) => {
    if (!isScrubDragging) return;
    e.preventDefault();
    scrubToClientX(e.clientX);
  });

  function endScrubDrag(e) {
    if (!isScrubDragging) return;
    isScrubDragging = false;
    dom.eraScrubber.classList.remove('is-dragging');
    try {
      if (e && e.pointerId !== undefined) {
        dom.eraScrubber.releasePointerCapture(e.pointerId);
      }
    } catch (err) {
      // 忽略
    }
    syncScrubberFromScroll();
  }

  dom.eraScrubber.addEventListener('pointerup', endScrubDrag);
  dom.eraScrubber.addEventListener('pointercancel', endScrubDrag);

  // 支援鍵盤左右方向鍵無障礙操作軌道
  dom.eraScrubber.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 0.08 : -0.08;
    const targetChronology = Math.min(1, Math.max(0, state.chronologyRatio + delta));
    const maxScroll = getMaxScrollY();
    if (maxScroll > 0) {
      const targetScrollRatio =
        state.sortOrder === 'asc' ? targetChronology : 1 - targetChronology;
      window.scrollTo({ top: targetScrollRatio * maxScroll, behavior: 'smooth' });
    }
  });

  /* ========================================================================
     9. 總渲染與並排橫滑同步
     ======================================================================== */
  function renderAll() {
    const items = getFilteredAndSorted();
    currentFilteredCount = items.length;
    const availableEras = new Set(items.map((i) => i.era));

    if (items.length > 0 && !availableEras.has(state.currentEraId)) {
      state.currentEraId = items[0].era;
    }

    renderRegionFilters();
    renderEraGrid(availableEras);
    updateStatusAndDots(items.length);

    if (items.length === 0) {
      renderedEraBlocks = [];
      dom.singleView.hidden = true;
      dom.swimlaneView.hidden = true;
      dom.swimlaneStickyHead.hidden = true;
      dom.eraScrubber.hidden = true;
      dom.emptyState.hidden = false;
      updatePinnedHeight();
      return;
    }

    dom.emptyState.hidden = true;
    dom.eraScrubber.hidden = false;

    if (state.viewMode === 'single') {
      dom.singleView.hidden = false;
      dom.swimlaneView.hidden = true;
      dom.swimlaneStickyHead.hidden = true;
      renderSingleTimeline(items);
    } else {
      dom.singleView.hidden = true;
      dom.swimlaneView.hidden = false;
      dom.swimlaneStickyHead.hidden = false;
      renderSwimlaneTimeline(items);
      dom.swimlaneHeadScroller.scrollLeft = dom.swimlaneBodyScroller.scrollLeft;
    }

    updatePinnedHeight();
    requestAnimationFrame(() => {
      syncScrubberFromScroll();
    });
  }

  // 雙向同步並排表頭與內容區的橫向捲動
  let syncingFromHead = false;
  let syncingFromBody = false;

  dom.swimlaneHeadScroller.addEventListener(
    'scroll',
    () => {
      if (syncingFromBody) return;
      syncingFromHead = true;
      dom.swimlaneBodyScroller.scrollLeft = dom.swimlaneHeadScroller.scrollLeft;
      requestAnimationFrame(() => {
        syncingFromHead = false;
      });
    },
    { passive: true }
  );

  dom.swimlaneBodyScroller.addEventListener(
    'scroll',
    () => {
      if (syncingFromHead) return;
      syncingFromBody = true;
      dom.swimlaneHeadScroller.scrollLeft = dom.swimlaneBodyScroller.scrollLeft;
      requestAnimationFrame(() => {
        syncingFromBody = false;
      });
    },
    { passive: true }
  );

  /* ========================================================================
     10. 事件綁定
     ======================================================================== */
  function toggleSearchDrawer(forceState) {
    state.searchOpen = typeof forceState === 'boolean' ? forceState : !state.searchOpen;
    dom.searchDrawer.hidden = !state.searchOpen;
    dom.searchToggleBtn.classList.toggle('is-active', state.searchOpen);
    dom.searchToggleBtn.setAttribute('aria-expanded', state.searchOpen ? 'true' : 'false');
    updatePinnedHeight();
    if (state.searchOpen) {
      dom.searchInput.focus();
    }
  }

  dom.searchToggleBtn.addEventListener('click', () => toggleSearchDrawer());
  dom.searchCloseBtn.addEventListener('click', () => toggleSearchDrawer(false));

  dom.helpOpenBtn.addEventListener('click', () => {
    state.activeSheet === 'help' ? closeSheet() : openSheet('help');
  });

  dom.settingsOpenBtn.addEventListener('click', () => {
    state.activeSheet === 'settings' ? closeSheet() : openSheet('settings');
  });

  dom.backdrop.addEventListener('click', closeSheet);
  document.querySelectorAll('[data-close-sheet]').forEach((btn) => {
    btn.addEventListener('click', closeSheet);
  });
  document.querySelectorAll('[data-open-help]').forEach((btn) => {
    btn.addEventListener('click', () => openSheet('help'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.activeSheet) {
      closeSheet();
    }
  });

  // 主題切換
  dom.themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.getAttribute('data-theme-select'));
    });
  });

  if (darkMediaQuery) {
    const onSysChange = () => {
      if (state.themeMode === 'system') applyTheme('system');
    };
    if (darkMediaQuery.addEventListener) {
      darkMediaQuery.addEventListener('change', onSysChange);
    } else if (darkMediaQuery.addListener) {
      darkMediaQuery.addListener(onSysChange);
    }
  }

  // 檢視模式切換
  dom.modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-view-mode');
      if (mode === state.viewMode) return;
      state.viewMode = mode;
      dom.modeBtns.forEach((b) => {
        const active = b.getAttribute('data-view-mode') === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      window.scrollTo(0, 0);
      renderAll();
    });
  });

  // 排序切換
  dom.sortBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const order = btn.getAttribute('data-sort-select');
      if (order === state.sortOrder) return;
      state.sortOrder = order;
      dom.sortBtns.forEach((b) => {
        const active = b.getAttribute('data-sort-select') === order;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      window.scrollTo(0, 0);
      renderAll();
    });
  });

  // 國家單選快速切換（點選即單獨聚焦該國；再次點選已選國家或點「全部」即恢復總覽）
  dom.regionTrack.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-region]');
    if (!chip) return;
    const regionId = chip.getAttribute('data-region');

    if (regionId === 'all' || state.selectedRegions.has(regionId)) {
      state.selectedRegions.clear();
    } else {
      state.selectedRegions.clear();
      state.selectedRegions.add(regionId);
    }
    window.scrollTo(0, 0);
    renderAll();
  });

  // 系統設定內的時期快速跳轉
  dom.eraTrack.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-era-jump]');
    if (!chip || chip.disabled) return;
    const eraId = chip.getAttribute('data-era-jump');
    closeSheet();
    requestAnimationFrame(() => {
      const anchor = document.getElementById(`era-anchor-${eraId}`);
      if (anchor) {
        anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 搜尋輸入與清除
  let searchTimer = null;
  dom.searchInput.addEventListener('input', () => {
    const val = dom.searchInput.value;
    dom.searchClear.hidden = val.length === 0;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.searchQuery = val;
      window.scrollTo(0, 0);
      renderAll();
    }, 100);
  });

  dom.searchClear.addEventListener('click', () => {
    dom.searchInput.value = '';
    dom.searchClear.hidden = true;
    state.searchQuery = '';
    window.scrollTo(0, 0);
    renderAll();
    dom.searchInput.focus();
  });

  function resetAllFilters() {
    state.selectedRegions.clear();
    state.searchQuery = '';
    dom.searchInput.value = '';
    dom.searchClear.hidden = true;
    window.scrollTo(0, 0);
    renderAll();
  }

  dom.resetAllBtn.addEventListener('click', resetAllFilters);
  dom.emptyResetBtn.addEventListener('click', resetAllFilters);

  // 捲動監聽：即時驅動時期膠囊平滑橫移與回到頂端按鈕
  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (isScrubDragging || scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        dom.backToTop.hidden = y < 420;
        syncScrubberFromScroll();
        scrollTicking = false;
      });
    },
    { passive: true }
  );

  dom.backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('resize', calibrateTypographyAndLayout, { passive: true });
  window.addEventListener('orientationchange', () => {
    setTimeout(calibrateTypographyAndLayout, 120);
  });

  /* ========================================================================
     11. 初始化啟動
     ======================================================================== */
  calibrateTypographyAndLayout();
  applyTheme(state.themeMode);
  renderAll();
})();

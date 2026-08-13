/* 知识大陆 · 种草热榜 v5 */
(function () {
  "use strict";
  var S = window.SEED;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];
    });
  }
  function initial(name) {
    var m = name.match(/[A-Za-z0-9\u4e00-\u9fa5]/);
    return m ? m[0].toUpperCase() : "·";
  }
  function rc(r) { return r <= 3 ? "r" + r : ""; }

  /* ---- 商品榜：以单商品为核心的卡片 ---- */
  function renderGoods() {
    var html = '<div class="goods-list">';
    S.goods.forEach(function (g, i) {
      var r = g.rank;
      var stagger = "animation-delay:" + (i * 0.045) + "s";
      var badge = r === 1 ? '<span class="gl-badge streak">🔥 连续上榜</span>'
                : r === 2 ? '<span class="gl-badge top2">TOP 2</span>'
                : r === 3 ? '<span class="gl-badge top3">TOP 3</span>'
                : '';

      // 种草标签 — 已移除，字段不存在

      // 价格
      var priceHtml = g.price === 0
        ? '<span class="gl-price free">免费</span>'
        : '<span class="gl-price">¥<strong>' + esc(g.price) + '</strong></span>';

      html +=
        '<div class="gl-row" style="' + stagger + '">' +
          /* 商品图 */
          '<div class="gl-prod-img">' +
            (g.img ? '<img src="' + esc(g.img) + '" alt="' + esc(g.productName) + '" loading="lazy"/>' : '') +
            (badge ? '<div class="gl-img-badge">' + badge + '</div>' : '') +
          '</div>' +
          /* 右：信息区 */
          '<div class="gl-info">' +
            /* 1. 商品名称（主角）*/
            '<div class="gl-product-name-main">' + esc(g.productName) + '</div>' +
            /* 2. 价格 + 想要数 */
            '<div class="gl-price-row">' +
              priceHtml +
              '<span class="gl-wants-count"><strong>' + esc(g.wants) + '</strong> 人想要</span>' +
            '</div>' +
            /* 3. 发布人 */
            '<div class="gl-publisher-row">' +
              (g.sellerAvatar
                ? '<img class="gl-pub-avatar gl-pub-avatar-img" src="' + esc(g.sellerAvatar) + '" alt=""/>'
                : '<span class="gl-pub-avatar" style="background:' + esc(g.sellerColor) + '">' + esc(initial(g.seller)) + '</span>') +
              '<span class="gl-pub-name">' + esc(g.seller) + '</span>' +
            '</div>' +
            /* 4. 来源笔记模块 */
            '<div class="gl-source-note">' +
              '<span class="gl-source-label">' + (g.sourceType === "telegraph" ? "📡 种草电报" : "📝 种草笔记") + '</span>' +
              '<div class="gl-source-body">' +
                (g.sellerAvatar
                  ? '<img class="gl-source-avatar gl-source-avatar-img" src="' + esc(g.sellerAvatar) + '" alt=""/>'
                  : '<span class="gl-source-avatar" style="background:' + esc(g.sellerColor) + '">' + esc(initial(g.seller)) + '</span>') +
                '<span class="gl-source-author">' + esc(g.seller) + '</span>' +
                '<span class="gl-source-title">' + esc(g.postTitle) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    });
    html += '</div>';
    return html;
  }

  /* ---- 笔记榜：作者、标题、描述、附件、商品条 ---- */
  function renderNotes() {
    var html = '<div class="notes-list">';
    S.notes.forEach(function (n, i) {
      var r = n.rank;
      var stagger = "animation-delay:" + (i * 0.05) + "s";

      // 附件 badge
      var extIcons = { pdf:"📄", zip:"🗜", yaml:"⚙", js:"📜", md:"📝" };
      var attHtml = n.attachment
        ? '<div class="nc-attachment">' +
            '<span class="nc-att-icon">' + (extIcons[n.attachment.type] || "📎") + '</span>' +
            '<span class="nc-att-name">' + esc(n.attachment.name) + '</span>' +
            '<span class="nc-att-size">' + esc(n.attachment.size) + '</span>' +
          '</div>'
        : '';

      // 商品条
      var prod = n.product
        ? '<div class="note-prod-strip">' +
            '<img class="nps-img" src="' + esc(n.product.img) + '" alt="" loading="lazy"/>' +
            '<span class="nps-name">' + esc(n.product.name) + '</span>' +
            '<span class="nps-price">¥' + esc(n.product.price) + '</span>' +
          '</div>' : '';

      html +=
        '<div class="nc-row" style="' + stagger + '">' +
          '<div class="nc-rank-col"><span class="nc-rank-num ' + rc(r) + '">' + (r <= 3 ? r : '') + '</span></div>' +
          '<div class="nc-body">' +
            /* 作者行 */
            '<div class="nc-author-row">' +
              (n.authorAvatar
                ? '<img class="nc-avatar nc-avatar-img" src="' + esc(n.authorAvatar) + '" alt=""/>'
                : '<div class="nc-avatar" style="background:' + esc(n.authorColor || '#05D2C4') + '">' + esc(initial(n.author)) + '</div>') +
              '<div class="nc-author-info">' +
                '<span class="nc-author">' + esc(n.author) + '</span>' +
                '<span class="nc-author-tag">' + esc(n.aTag) + '</span>' +
              '</div>' +
            '</div>' +
            /* 标题 */
            '<h3 class="nc-title">' + esc(n.title) + '</h3>' +
            /* 描述 */
            '<p class="nc-excerpt">' + esc(n.excerpt) + '</p>' +
            /* 附件 */
            attHtml +
            /* 互动 */
            '<div class="nc-stats">' +
              '<span class="nc-stat"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M15.5 6a3.5 3.5 0 0 0-6-2.5A3.5 3.5 0 0 0 2.5 6C2.5 10 9 14 9 14s6.5-4 6.5-8Z" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>' + esc(n.like) + '</span>' +
              '<span class="nc-stat"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="m9 2 1.8 4 4.2.4-3.1 2.8.9 4.1L9 11.2l-3.8 2.1.9-4.1L3 6.4l4.2-.4Z" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>' + esc(n.star) + '</span>' +
              '<span class="nc-stat"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M15 9a6 6 0 0 1-8 5.6L4 15.5l.8-3A6 6 0 1 1 15 9Z" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>' + esc(n.cmt) + '</span>' +
            '</div>' +
            /* 商品条 */
            prod +
          '</div>' +
        '</div>';
    });
    html += '</div>';
    return html;
  }

  /* ---- 电报榜：封面图(3:4)、标题、描述、作者、商品条 ---- */
  function renderTelegraph() {
    var html = '<div class="tele-feed">';
    var allItems = [];
    S.telegraph.forEach(function (grp) {
      grp.items.forEach(function (it) {
        allItems.push({ day: grp.day, item: it });
      });
    });

    var lastDay = "";
    allItems.forEach(function (entry, i) {
      var it = entry.item;
      var r = it.rank || (i + 1);
      var stagger = "animation-delay:" + (i * 0.05) + "s";

      // 去掉日期分组标签

      var prod = it.product
        ? '<div class="note-prod-strip">' +
            '<img class="nps-img" src="' + esc(it.product.img) + '" alt="" loading="lazy"/>' +
            '<span class="nps-name">' + esc(it.product.name) + '</span>' +
            '<span class="nps-price">¥' + esc(it.product.price) + '</span>' +
          '</div>' : '';

      html +=
        '<div class="tc-row" style="' + stagger + '">' +
          /* 封面图 3:4，排名 badge 叠在左上角 */
          '<div class="tc-cover">' +
            (it.cover ? '<img src="' + esc(it.cover) + '" alt="" loading="lazy"/>' : '') +
            '<span class="tc-rank-tag ' + rc(r) + '">' + r + '</span>' +
          '</div>' +
          /* 右侧内容 */
          '<div class="tc-info">' +
            /* 标题 */
            '<h3 class="tc-title">' + esc(it.title) + '</h3>' +
            /* 描述 */
            '<p class="tc-desc">' + esc(it.desc) + '</p>' +
            /* 作者行 */
            '<div class="tc-author-row">' +
              (it.authorAvatar
                ? '<img class="tc-author-avatar tc-author-avatar-img" src="' + esc(it.authorAvatar) + '" alt=""/>'
                : '<span class="tc-author-avatar" style="background:' + esc(it.authorColor || "#999") + '">' + esc(initial(it.author)) + '</span>') +
              '<span class="tc-author">' + esc(it.author) + '</span>' +
            '</div>' +
            /* 商品条 */
            prod +
          '</div>' +
        '</div>';
    });
    html += '</div>';
    return html;
  }

  var renderers = { goods: renderGoods, notes: renderNotes, telegraph: renderTelegraph };
  var current = "goods";
  var listEl   = document.getElementById("list");
  var scrollEl = document.getElementById("scroll");
  var catRow   = document.getElementById("catRow");

  function render(tab) {
    current = tab;
    listEl.innerHTML = renderers[tab]();
    scrollEl.scrollTop = 0;
  }

  /* ---- Tab 切换 ---- */
  var segs = Array.from(document.querySelectorAll(".seg"));
  var bar  = document.getElementById("segBar");

  function moveBar(el) {
    var barW = 48;
    bar.style.left  = (el.offsetLeft + (el.offsetWidth - barW) / 2) + "px";
    bar.style.bottom = "-1px";
  }

  segs.forEach(function (seg) {
    seg.addEventListener("click", function () {
      segs.forEach(function (s) { s.classList.remove("is-active"); s.setAttribute("aria-selected","false"); });
      seg.classList.add("is-active");
      seg.setAttribute("aria-selected","true");
      moveBar(seg);
      render(seg.dataset.tab);
    });
  });

  /* ---- 周期 ---- */
  document.querySelectorAll(".period-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".period-btn").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      render(current);
    });
  });

  /* ---- 品类 chips ---- */
  document.querySelectorAll(".cat-chip").forEach(function (c) {
    c.addEventListener("click", function () {
      document.querySelectorAll(".cat-chip").forEach(function (x) { x.classList.remove("is-active"); });
      c.classList.add("is-active");
      render("goods");
    });
  });

  /* ---- Tweaks ---- */
  var tweaksBtn = document.getElementById("tweaksBtn");
  if (tweaksBtn) {
    tweaksBtn.addEventListener("click", function () {
      var b = document.getElementById("tweaksBody");
      b.hidden = !b.hidden;
    });
  }
  var twTheme = document.getElementById("twTheme");
  if (twTheme) {
    twTheme.addEventListener("change", function (e) {
      document.getElementById("canvas").setAttribute("data-kl-theme", e.target.value);
    });
  }
  var twDensity = document.getElementById("twDensity");
  if (twDensity) {
    twDensity.addEventListener("change", function (e) {
      var compact = e.target.value === "compact";
      var root = document.documentElement.style;
      root.setProperty("--kl-space-24", compact ? "16px" : "24px");
      root.setProperty("--kl-space-32", compact ? "20px" : "32px");
      render(current);
    });
  }

  /* ---- 画布 letterbox ---- */
  var CANVAS_W = 750, CANVAS_H = 1624, MARGIN = 40, COMFORT = 0.94;
  var canvasEl = document.getElementById("canvas");
  function fitCanvas() {
    // 在 blob: iframe 里由外层负责缩放，内层保持 scale(1)
    if (location.protocol === "blob:") {
      canvasEl.style.transform = "scale(1)";
      return;
    }
    var vw = window.innerWidth  - MARGIN * 2;
    var vh = window.innerHeight - MARGIN * 2;
    var scale = Math.min(vw / CANVAS_W, vh / CANVAS_H) * COMFORT;
    if (scale > 1) scale = 1;
    if (scale < 0.1) scale = 0.1;
    canvasEl.style.transform = "scale(" + scale + ")";
  }
  window.addEventListener("resize", fitCanvas);

  /* ---- 初始化 ---- */
  render("goods");
  fitCanvas();
  requestAnimationFrame(function () { moveBar(segs[0]); });

  /* ---- 发布 Action Sheet ---- */
  var fabBtn   = document.getElementById("fabPublish");
  var mask     = document.getElementById("publishMask");
  var sheet    = document.getElementById("publishSheet");

  function openSheet() {
    mask.classList.add("is-open");
    sheet.classList.add("is-open");
  }
  function closeSheet() {
    mask.classList.remove("is-open");
    sheet.classList.remove("is-open");
  }

  if (fabBtn) fabBtn.addEventListener("click", openSheet);
  if (mask)   mask.addEventListener("click", closeSheet);

  var psNote      = document.getElementById("psNote");
  var psTelegraph = document.getElementById("psTelegraph");
  function navigateTo(page) {
    closeSheet();
    setTimeout(function () {
      if (location.protocol === "blob:") {
        window.parent.postMessage({ navigate: page }, "*");
      } else {
        location.href = "./" + page + ".html";
      }
    }, 220); /* 等 sheet 收起动画完成再跳转 */
  }

  if (psNote)      psNote.addEventListener("click",      function () { navigateTo("compose-note"); });
  if (psTelegraph) psTelegraph.addEventListener("click", function () { navigateTo("compose-telegraph"); });
})();

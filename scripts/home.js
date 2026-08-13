/* 知识大陆 · 种草电报 一级页面 home.js  — Figma 1:1 card */
(function () {
  "use strict";
  var S = window.SEED;

  /* Figma localhost 资产 */
  var ASSETS = {
    tagZc:   "./assets/22df8efe67dad1033b9a94e43d98d79d1d7099aa.svg",
    likeIcon:"./assets/1ed50db785806559cd451752b75decbff718de18.svg"
  };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c];
    });
  }
  function initial(name) {
    var m = String(name).match(/[A-Za-z0-9\u4e00-\u9fa5]/);
    return m ? m[0].toUpperCase() : "·";
  }

  /* ---- 种草热榜：取前3条 ---- */
  function renderScoreItems() {
    var el = document.getElementById("hScoreItems");
    if (!el || !S || !S.goods) return;
    /* 模拟"正在逛"人数：用价格数值做种子生成合理数字 */
    var html = "";
    S.goods.slice(0, 3).forEach(function (g, i) {
      var r = i + 1;
      var cls = r === 1 ? "r1" : r === 2 ? "r2" : "r3";
      var browsing = (Math.floor(parseFloat(g.price) * 1.7 + 38 + i * 23) || 128);
      html +=
        '<div class="h-score-item">' +
          '<span class="h-score-rank ' + cls + '">' + r + '</span>' +
          '<img class="h-score-thumb" src="' + esc(g.img) + '" alt=""/>' +
          '<div class="h-score-info">' +
            '<div class="h-score-name">' + esc(g.productName) + '</div>' +
            '<div class="h-score-price">¥' + esc(g.price) + ' · ' + browsing + '人想要</div>' +
          '</div>' +
        '</div>';
    });
    el.innerHTML = html;
  }

  /* ---- 电报卡片数据（封面/头像循环复用，仅 5 张图）---- */
  var _CC = [
    "./assets/54bb8c6d824e7412367c15e3e84a6dd1e89d7a90.png",
    "./assets/6cf4e27956fe2ab1f86137d89c80e13107389a3e.png",
    "./images/cover-04.jpg",
    "./images/cover-05.jpg"
  ];
  var _CA = ["./images/avatar-1.png","./images/avatar-2.png"];

  var CARDS = [
    { cover:_CC[0], title:"自得其乐是一种能力——漏洞挖掘路上踩过的坑和方法论", avatar:_CA[0], author:"You-",           likes:"290", showTag:true  },
    { cover:_CC[1], title:"Win 驱动开发必备资料整理，少走两年弯路",             avatar:_CA[1], author:"谢公子的小黑屋", likes:"826", showTag:false },
    { cover:_CC[2], title:"HackerMind 本地模型实测：离线渗透助手体验报告",      avatar:_CA[0], author:"T00ls 知识铺",  likes:"512", showTag:true  },
    { cover:_CC[3], title:"Ghidra 11.2 逆向 Rust 二进制完整工作流演示",        avatar:_CA[1], author:"逆向茶馆",      likes:"389", showTag:false, desc:"用 Ghidra 脚本自动化分析 Rust 特有的 mangling 规则，还原函数签名，附工程模板。" },
    { cover:_CC[2], title:"ATT&CK 框架实战：IOC 到 TTPs 自动化映射",           avatar:_CA[0], author:"K.Chen 情报站", likes:"228", showTag:true  },
    { cover:_CC[3], title:"求推荐：系统讲 Frida iOS hook 的中文课程",           avatar:_CA[1], author:"阿哲的红队笔记",likes:"76",  showTag:false },
    { cover:_CC[0], title:"Burp Suite Intruder 爆破技巧精讲——6种姿势",        avatar:_CA[0], author:"洛白安全",      likes:"163", showTag:true  },
    { cover:_CC[1], title:"移动安全 2025：最新加固绕过方案汇总",                avatar:_CA[1], author:"mochi_sec",    likes:"141", showTag:false }
  ];

  /* ---- 渲染瀑布流：讨论面板只展示普通电报（showTag:false）---- */
  function renderWaterfall() {
    var el = document.getElementById("hWaterfall");
    if (!el) return;
    var html = "";

    /* 过滤掉种草电报（showTag:true），只保留普通电报 */
    CARDS.filter(function(c){ return !c.showTag; }).forEach(function (c) {
      /* cover */
      var coverHtml = c.cover
        ? '<img class="tc-cover-img" src="' + esc(c.cover) + '" alt="" loading="lazy"/>'
        : '<div class="tc-cover-placeholder">📡</div>';

      /* tag badge — only on 种草电报 type */
      var tagHtml = c.showTag
        ? '<div class="tc-tag-badge"><img src="' + ASSETS.tagZc + '" alt="种草电报"/></div>'
        : '';

      /* avatar */
      var avatarHtml = c.avatar
        ? '<img class="tc-avatar" src="' + esc(c.avatar) + '" alt=""/>'
        : '<span class="tc-avatar-ph" style="background:#05D2C4">' + esc(initial(c.author)) + '</span>';

      html +=
        '<div class="tc-card">' +
          /* 图片区 */
          '<div class="tc-cover-wrap">' +
            coverHtml +
            tagHtml +
          '</div>' +
          /* 内容区 */
          '<div class="tc-body">' +
            '<p class="tc-title">' + esc(c.title) + '</p>' +
            (c.desc ? '<p class="tc-desc">' + esc(c.desc) + '</p>' : '') +
            '<div class="tc-footer">' +
              /* 作者 */
              '<div class="tc-author">' +
                avatarHtml +
                '<span class="tc-author-name">' + esc(c.author) + '</span>' +
              '</div>' +
              /* 点赞 */
              '<div class="tc-likes">' +
                '<img class="tc-like-icon" src="' + ASSETS.likeIcon + '" alt=""/>' +
                '<span class="tc-like-count">' + esc(c.likes) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    });

    el.innerHTML = html;
  }

  /* ---- Tab 切换 ---- */
  var tabs = Array.from(document.querySelectorAll(".h-tab"));
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("is-active"); });
      t.classList.add("is-active");
    });
  });

  /* ---- 进入种草热榜 ---- */
  var enterEl = document.getElementById("enterRanking");
  if (enterEl) {
    enterEl.addEventListener("click", function () {
      /* blob: standalone iframe → postMessage；其他 → 直接跳转 */
      if (location.protocol === "blob:") {
        window.parent.postMessage({ navigate: "ranking" }, "*");
      } else {
        location.href = "./ranking.html";
      }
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

  /* ---- init ---- */
  renderScoreItems();
  renderWaterfall();
  fitCanvas();

})();

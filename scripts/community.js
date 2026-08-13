/* 知识大陆 · 社区 — community.js */
(function () {
  "use strict";

  /* ---- 资产路径 ---- */
  var A = {
    likeIcon:    "./assets/c3919707860821558a382a8632a02164e15a2ae4.svg",  /* Figma 456:9475 */
    commentIcon: "./assets/f6946dd16231606752e8ad370be72bd7d9be3233.svg",  /* Figma 458:11857 评论 */
    collectIcon: "./assets/db4462c2ab0623c54ef2069c8823ccb34ea5b0b7.svg",  /* Figma 456:9503 收藏 */
    shareIcon:   "./assets/44311f2a52bc3772038a76c445f9770fe96c244d.svg",  /* Figma 456:9475 */
    pdfIcon:     "./assets/701efc9a781d26dc4bcd51e38cc456cea86f09ef.svg",  /* Figma 456:9475 */
    tagZc:       "./assets/22df8efe67dad1033b9a94e43d98d79d1d7099aa.svg",
    viewIcon:    "./assets/4cdf2bb3b522c980000ae319d00d3e838d12f344.svg",
  };
  var _P = ["./images/prod-03.webp","./images/prod-04.jpg","./images/prod-08.jpg","./images/prod-05.png","./images/prod-07.jpg"];
  var _C = ["./images/cover-01.png","./images/cover-02.png","./images/cover-03.png","./images/cover-04.jpg","./images/cover-05.jpg"];
  var _AV= ["./images/avatar-1.png","./images/avatar-2.png","./images/avatar-3.png","./images/avatar-4.png"];

  /* ---- 工具 ---- */
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }

  /* ============================================================
     种草笔记数据
  ============================================================ */
  var NOTES = [
    { avatar:_AV[0], author:"谢公子的小黑屋", views:"9888", guild:{name:"渗透测试帮会",avatar:"./assets/guild_avatar.png"}, likes:"290", comments:"290",
      text:"用了半年 HackerMind，最大的感受是它真的懂渗透测试语境。Payload 建议不是照搬模板，而是结合目标环境给方向，配合本地模型跑更稳，不怕数据出去。",
      file:{name:"HackerMind 本地部署与使用手册.pdf"},
      product:{img:_P[0], name:"【一天试用】HackerMind-V3.5 本地模型安全测试助手", price:"999", wants:"2.1k"} },
    { avatar:_AV[1], author:"T00ls 知识铺", views:"5321", guild:{name:"逆向工程帮会",avatar:"./assets/guild_avatar.png"}, likes:"512", comments:"138",
      text:"Ghidra 逆向 Rust 二进制一直是个难题，符号被 mangle 之后基本靠猜。这本手册把数据结构重建那一套讲透了，还配了真实样本复盘，跟着练一遍收获巨大。",
      file:{name:"Ghidra 实战 Rust 逆向分析手册.pdf"},
      product:{img:_P[1], name:"Ghidra 实战：Rust 二进制逆向分析完全手册", price:"399", wants:"1.3k"} },
    { avatar:_AV[2], author:"逆向茶馆", views:"3102", guild:{name:"情报分析帮会",avatar:"./assets/guild_avatar.png"}, likes:"228", comments:"64",
      text:"做威胁情报最头疼的是 IOC 收集完不知道怎么用。这套 ATT&CK 映射模板直接帮你把 IOC 对应到 TTPs，还有 Obsidian 知识库可以直接导入，省了我很多整理时间。",
      file:{name:"ATT&CK 实战映射模板包（含 Obsidian 知识库）.pdf"},
      product:{img:_P[2], name:"ATT&CK 框架实战映射模板包", price:"199", wants:"876"} },
    { avatar:_AV[3], author:"K.Chen 情报站", views:"2841", guild:{name:"红队攻防帮会",avatar:"./assets/guild_avatar.png"}, likes:"185", comments:"47",
      text:"yakit 热加载脚本这次 Vol.3 重点补了 DNSlog 联动，配合被动扫描用起来效率高了不少。脚本都有注释，改起来不费劲，适合想二次定制的人直接上手。",
      file:{name:"yakit 热加载脚本使用与二次开发指南.pdf"},
      product:{img:_P[3], name:"yakit 热加载脚本合集 Vol.3（含 DNSlog 联动方案）", price:"129", wants:"654"} },
    { avatar:_AV[0], author:"阿哲的红队笔记", views:"1960", guild:{name:"移动安全帮会",avatar:"./assets/guild_avatar.png"}, likes:"141", comments:"33",
      text:"Android 加固绕过每隔几个月就有新变种，维护一套通用方案很麻烦。这本手册覆盖了 2025 年主流加固厂商的绕过思路，Frida 脚本库跟着更新，买了就能直接用。",
      file:{name:"移动安全加固绕过实战手册 2025版.pdf"},
      product:{img:_P[4], name:"移动安全实战手册 2025版（Android + iOS 双平台）", price:"249", wants:"512"} }
  ];

  /* ============================================================
     种草电报数据
  ============================================================ */
  var TELEGRAPHS = [
    { cover:_C[0], title:"强推：Nuclei 3.4 的 JS 协议支持真的改变了玩法", desc:"模板里能直接写 JS 逻辑，复杂检测场景再也不用硬凑 DSL。社区已经贡献了 200+ 新模板，覆盖主流 CMS 和框架，直接拿来用。", avatar:_AV[0], author:"谢公子的小黑屋", likes:"290", product:{img:_P[0],name:"Nuclei 实战模板合集 Pro 版",price:"199",wants:"1.8k"} },
    { cover:_C[1], title:"18 个月 SRC 挖洞复盘：那些让我少走弯路的方法论", desc:"从资产发现到漏洞提交，把踩过的坑整理成了可复用的流程。工具链选型有争议的地方也说了，不只是列清单。", avatar:_AV[1], author:"You-", likes:"826", product:{img:_P[1],name:"SRC 挖洞方法论精讲",price:"199",wants:"3.2k"} },
    { cover:_C[2], title:"HackerMind 离线版实测：断网环境下的渗透助手体验", desc:"在隔离网段里跑了一周，Payload 建议准确率比我预期高，提权路径分析也有参考价值。适合对数据出境敏感的场景。", avatar:_AV[2], author:"T00ls 知识铺", likes:"512", product:{img:_P[2],name:"【一天试用】HackerMind-V3.5 本地版",price:"999",wants:"2.1k"} },
    { cover:_C[3], title:"Burp Suite 2025.4 更新了什么：HTTP/2 降级测试终于好用了", desc:"之前 HTTP/2 的测试体验一直差强人意，这次更新后流量拦截稳多了。新的响应流分析视图对调试异步请求很有帮助。", avatar:_AV[3], author:"洛白安全", likes:"163", product:{img:_P[3],name:"Burp Suite 高级用法实战手册",price:"149",wants:"987"} },
    { cover:_C[4], title:"供应链安全新威胁：一个近似域名就能劫持你的 CI/CD", desc:"攻击者用近似域名托管恶意 GitHub Actions，已有 300+ 开源仓库中招。文章附了检测脚本和 workflow 加固方案，可直接落地。", avatar:_AV[0], author:"供应链观察", likes:"228", product:{img:_P[4],name:"供应链安全实践指南 2025",price:"179",wants:"756"} }
  ];

  /* ============================================================
     统一商品挂件构建函数
     字段：封面、标题、价格、想要数、种草标签
  ============================================================ */
  function buildWidget(p) {
    if (!p) return "";
    return '<div class="note-widget-product">' +
      '<img class="note-widget-product-img" src="' + esc(p.img) + '" alt=""/>' +
      '<div class="note-widget-product-inner">' +
        '<span class="note-widget-product-name">' + esc(p.name) + '</span>' +
        '<div class="note-widget-product-meta">' +
          (p.price ? '<span class="note-widget-price"><span>¥</span>' + esc(p.price) + '</span>' : '') +
          '<img class="note-widget-tag-zc" src="' + A.tagZc + '" alt="种草"/>' +
          '<span class="note-widget-meta-spacer"></span>' +
          (p.wants ? '<span class="note-widget-wants">' + esc(p.wants) + '人想要</span>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ============================================================
     渲染种草笔记  1:1 Figma 456:9475
  ============================================================ */
  function renderNotes() {
    var el = document.getElementById("zcNotesFeed");
    if (!el) return;
    var html = "";
    NOTES.forEach(function(n){
      html +=
        '<div class="note-card">' +
          /* 作者行 */
          '<div class="note-author-row">' +
            '<img class="note-avatar" src="' + esc(n.avatar) + '" alt=""/>' +
            '<div class="note-author-info">' +
              '<div class="note-author-name">' + esc(n.author) + '</div>' +
              '<div class="note-view-count">' +
                '<img class="note-view-icon" src="' + A.viewIcon + '" alt=""/>' +
                esc(n.views) + '&nbsp;围观' +
              '</div>' +
            '</div>' +
          '</div>' +
          /* 正文区 */
          '<div class="note-body">' +
            '<div class="note-content-block">' +
              '<p class="note-text">' + esc(n.text) + '</p>' +
              /* PDF 挂件 */
              (n.file ?
                '<div class="note-widget-pdf-row">' +
                  '<img class="note-widget-pdf-icon" src="' + A.pdfIcon + '" alt=""/>' +
                  '<span class="note-widget-pdf-name">' + esc(n.file.name) + '</span>' +
                '</div>' : '') +
              /* 商品挂件（统一 buildWidget）*/
              buildWidget(n.product) +
            '</div>' +
            /* 底部：帮会 + 操作 */
            '<div class="note-footer">' +
              '<div class="note-guild-badge">' +
                '<img class="note-guild-avatar" src="' + esc(n.guild.avatar) + '" alt=""/>' +
                '<span class="note-guild-name">' + esc(n.guild.name) + '</span>' +
              '</div>' +
              '<div class="note-actions">' +
                '<button class="note-action-btn">' +
                  '<img class="note-action-icon" src="' + A.collectIcon + '" alt=""/>' +
                  '<span class="note-action-count">' + esc(n.comments) + '</span>' +
                '</button>' +
                '<button class="note-action-btn">' +
                  '<img class="note-action-icon" src="' + A.likeIcon + '" alt=""/>' +
                  '<span class="note-action-count">' + esc(n.likes) + '</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    });
    el.innerHTML = html;
  }

  /* ============================================================
     渲染种草电报
  ============================================================ */
  function renderTelegraphs() {
    var el = document.getElementById("zcTeleFeed");
    if (!el) return;
    var html = "";
    TELEGRAPHS.forEach(function(t){
      var widgetHtml = buildWidget(t.product);
      html +=
        '<div class="tele-card">' +
          '<img class="tele-cover" src="' + esc(t.cover) + '" alt=""/>' +
          '<div class="tele-content">' +
            '<div class="tele-meta">' +
              '<p class="tele-title">' + esc(t.title) + '</p>' +
              '<p class="tele-desc">' + esc(t.desc) + '</p>' +
              '<div class="tele-footer">' +
                '<div class="tele-author-row">' +
                  '<img class="tele-author-avatar" src="' + esc(t.avatar) + '" alt=""/>' +
                  '<span class="tele-author-name">' + esc(t.author) + '</span>' +
                '</div>' +
                '<div class="tele-likes">' +
                  '<button class="note-action-btn">' +
                    '<img class="note-action-icon" src="' + A.commentIcon + '" alt=""/>' +
                    '<span class="note-action-count">' + esc(t.comments || "评论") + '</span>' +
                  '</button>' +
                  '<button class="note-action-btn">' +
                    '<img class="tele-like-icon" src="' + A.likeIcon + '" alt=""/>' +
                    '<span class="tele-like-count">' + esc(t.likes) + '</span>' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            widgetHtml +
          '</div>' +
        '</div>';
    });
    el.innerHTML = html;
  }

  /* ============================================================
     电报热议数据
  ============================================================ */
  var HOT_DISCUSS = [
    { rank:1, title:"CVE-2025-3184 POC 公开" },
    { rank:2, title:"Nuclei 支持 JS 协议" },
    { rank:3, title:"伪造 GitHub Actions 劫持流水线" },
    { rank:4, title:"OSCP 备考 90 天" },
    { rank:5, title:"Jenkins RCE 复现" },
    { rank:6, title:"Frida 16 插桩实测" },
    { rank:7, title:"Burp HTTP/2 降级好用了" },
    { rank:8, title:"加固绕过汇总 2025" },
  ];

  function renderHotDiscuss() {
    var el = document.getElementById("disHotList");
    if (!el) return;
    var html = "";
    HOT_DISCUSS.forEach(function(item){
      var rankCls = item.rank <= 3 ? "r" + item.rank : "rn";
      html +=
        '<div class="dis-hot-item">' +
          '<span class="dis-hot-rank ' + rankCls + '">' + item.rank + '</span>' +
          '<div class="dis-hot-content">' +
            '<div class="dis-hot-item-title">' + esc(item.title) + '</div>' +
          '</div>' +
        '</div>';
    });
    el.innerHTML = html;
  }

  /* ============================================================
     最新种草 — 笔记+电报混合，按时间权重排序
     type: 'note' | 'tele'
  ============================================================ */
  var LATEST_MIXED = [
    { type:"tele", ts:"10分钟前",  cover:_C[0], title:"实测：用 Nuclei JS 协议写一个完整的 RCE 检测模板", desc:"JS 协议让模板逻辑能力大幅扩展，这篇把整个开发过程走了一遍，附可直接使用的模板文件。", avatar:_AV[0], author:"谢公子的小黑屋", likes:"826", product:{img:_P[0],name:"Nuclei 实战模板合集 Pro 版",price:"199",wants:"4.2k"} },
    { type:"note", ts:"32分钟前",  avatar:_AV[1], author:"T00ls 知识铺",    views:"5321", likes:"512", comments:"138", guild:{name:"逆向工程帮会",  avatar:"./assets/guild_avatar.png"}, text:"Rust 二进制逆向的核心难点是符号恢复，手册里那套基于类型签名的半自动方案真的很实用，配合 Ghidra 新版 Decompiler 效果比以前好很多。", file:{name:"Ghidra 实战 Rust 逆向分析手册.pdf"}, product:{img:_P[1],name:"Ghidra 实战：Rust 二进制逆向分析完全手册",price:"399",wants:"1.3k"} },
    { type:"tele", ts:"1小时前",   cover:_C[1], title:"从零到一：我是怎么靠 SRC 挖洞养成系统性思维的", desc:"不是天赋，是方法。把 18 个月的踩坑经历拆成可复用的模块，资产发现、漏洞链构造、提交策略都有覆盖。", avatar:_AV[2], author:"You-", likes:"512", product:{img:_P[1],name:"SRC 挖洞方法论精讲",price:"199",wants:"3.2k"} },
    { type:"note", ts:"2小时前",   avatar:_AV[2], author:"逆向茶馆",        views:"3102", likes:"228", comments:"64",  guild:{name:"情报分析帮会",  avatar:"./assets/guild_avatar.png"}, text:"ATT&CK 映射做起来最烦的是手动对齐，这套模板把常见 IOC 类型都预设好了分类逻辑，Python 脚本跑一遍就能出结果，直接导入 Obsidian 用。", file:{name:"ATT&CK 实战映射模板包（含 Obsidian 知识库）.pdf"}, product:{img:_P[2],name:"ATT&CK 框架实战映射模板包",price:"199",wants:"876"} },
    { type:"tele", ts:"3小时前",   cover:_C[2], title:"断网环境下跑 HackerMind：隔离网段渗透辅助实测", desc:"敏感项目不能联网，用本地模型跑了一周。Payload 建议没想象中差，提权分析对不熟悉的系统很有参考价值。", avatar:_AV[3], author:"T00ls 知识铺", likes:"389", product:{img:_P[2],name:"【一天试用】HackerMind-V3.5 本地版",price:"999",wants:"2.1k"} },
    { type:"note", ts:"4小时前",   avatar:_AV[3], author:"K.Chen 情报站",   views:"2841", likes:"185", comments:"47",  guild:{name:"红队攻防帮会",  avatar:"./assets/guild_avatar.png"}, text:"yakit Vol.3 脚本里 DNSlog 联动那套方案是亮点，和被动扫描配合起来发现的资产比主动扫多了一截。脚本注释写得清楚，改起来不费劲。", file:{name:"yakit 热加载脚本使用与二次开发指南.pdf"}, product:{img:_P[3],name:"yakit 热加载脚本合集 Vol.3",price:"129",wants:"654"} },
    { type:"tele", ts:"5小时前",   cover:_C[3], title:"Burp 2025.4 上手体验：HTTP/2 降级测试终于顺了", desc:"以前 H2 流量拦截老出问题，这次更新后稳定多了。新的响应流视图对调试 SSE 接口特别有用，插件 API 也跟着升级了。", avatar:_AV[0], author:"洛白安全", likes:"228", product:{img:_P[3],name:"Burp Suite 高级用法实战手册",price:"149",wants:"987"} },
    { type:"note", ts:"6小时前",   avatar:_AV[0], author:"阿哲的红队笔记", views:"1960", likes:"141", comments:"33",  guild:{name:"移动安全帮会",  avatar:"./assets/guild_avatar.png"}, text:"2025 年加固厂商更新很频繁，自己维护脚本太累了。这本手册把主流方案整理好了，Frida 脚本库会跟着更新，订一次用很久。", file:{name:"移动安全加固绕过实战手册 2025版.pdf"}, product:{img:_P[4],name:"移动安全实战手册 2025版（Android + iOS）",price:"249",wants:"512"} },
  ];

  function renderLatest() {
    var el = document.getElementById("zcLatestFeed");
    if (!el) return;
    var html = "";
    LATEST_MIXED.forEach(function(item){
      if (item.type === "tele") {
        /* 电报改版：note-card 排版 — 用户行→标题→描述→配图→商品→操作 */
        var widgetHtml = buildWidget(item.product);
        html +=
          '<div class="note-card">' +
            /* 用户行 */
            '<div class="note-author-row">' +
              '<img class="note-avatar" src="' + esc(item.avatar) + '" alt=""/>' +
              '<div class="note-author-info">' +
                '<div class="note-author-name">' + esc(item.author) + '</div>' +
                '<div class="note-view-count">' +
                  '<img class="note-view-icon" src="' + A.viewIcon + '" alt=""/>' +
                  esc(item.likes) + '&nbsp;围观' +
                '</div>' +
              '</div>' +
            '</div>' +
            /* 正文：左文右图 — 标题+描述 | 3:4配图，商品挂件全宽独行 */
            '<div class="note-body">' +
              '<div class="lt-tele-row">' +
                '<div class="lt-tele-text">' +
                  '<p class="lt-tele-title">' + esc(item.title) + '</p>' +
                  '<p class="note-text">' + esc(item.desc) + '</p>' +
                '</div>' +
                (item.cover ? '<img class="lt-tele-cover" src="' + esc(item.cover) + '" alt=""/>' : '') +
              '</div>' +
              widgetHtml +
              /* 操作行 */
              '<div class="note-footer">' +
                '<div></div>' +
                '<div class="note-actions">' +
                  '<button class="note-action-btn">' +
                    '<img class="note-action-icon" src="' + A.commentIcon + '" alt=""/>' +
                    '<span class="note-action-count">评论</span>' +
                  '</button>' +
                  '<button class="note-action-btn">' +
                    '<img class="note-action-icon" src="' + A.likeIcon + '" alt=""/>' +
                    '<span class="note-action-count">' + esc(item.likes) + '</span>' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';
      } else {
        /* 种草笔记卡片 + 时间戳 */
        var wHtml = "";
        if (item.file)    wHtml += '<div class="note-widget-pdf-row"><img class="note-widget-pdf-icon" src="' + A.pdfIcon + '" alt=""/><span class="note-widget-pdf-name">' + esc(item.file.name) + '</span></div>';
        if (item.product) wHtml += buildWidget(item.product);
        html +=
          '<div class="note-card">' +
            '<div class="note-author-row">' +
              '<img class="note-avatar" src="' + esc(item.avatar) + '" alt=""/>' +
              '<div class="note-author-info">' +
                '<div class="note-author-name">' + esc(item.author) + '</div>' +
                '<div class="note-view-count"><img class="note-view-icon" src="' + A.viewIcon + '" alt=""/>' + esc(item.views) + ' 围观</div>' +
              '</div>' +
            '</div>' +
            '<div class="note-body">' +
              '<p class="note-text">' + esc(item.text) + '</p>' +
              wHtml +
              '<div class="note-footer">' +
                (item.guild ?
                  '<div class="note-guild-badge">' +
                    '<img class="note-guild-avatar" src="' + esc(item.guild.avatar) + '" alt=""/>' +
                    '<span class="note-guild-name">' + esc(item.guild.name) + '</span>' +
                  '</div>'
                  : '<div></div>') +
                '<div class="note-actions">' +
                  '<button class="note-action-btn">' +
                    '<img class="note-action-icon" src="' + A.collectIcon + '" alt=""/>' +
                    '<span class="note-action-count">' + esc(item.comments || "0") + '</span>' +
                  '</button>' +
                  '<button class="note-action-btn">' +
                    '<img class="note-action-icon" src="' + A.likeIcon + '" alt=""/>' +
                    '<span class="note-action-count">' + esc(item.likes || "0") + '</span>' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';
      }
    });
    el.innerHTML = html;
  }


  var TAG_ASSETS = {
    1: "./assets/tag_top1.svg",
    2: "./assets/tag_top2.svg",
    3: "./assets/tag_top3.svg"
  };
  var _GP = ["./images/prod-03.webp","./images/prod-04.jpg","./images/prod-08.jpg"];
  var GOODS3 = [
    { rank:1, img:_GP[0], name:"Windows 驱动开发专辑-2026新版.pdf", price:290,  wants:"3.2k" },
    { rank:2, img:_GP[1], name:"HackerMind-V3.5 本地模型",           price:999,  wants:"2.1k" },
    { rank:3, img:_GP[2], name:"Ghidra 实战：Rust 逆向分析",         price:399,  wants:"1.3k" }
  ];
  function renderScoreFull() {
    var el = document.getElementById("hScoreRowFull");
    if (!el) return;
    var html = "";
    GOODS3.forEach(function(g){
      var tagSrc = TAG_ASSETS[g.rank] || "";
      html +=
        '<div class="h-score-col-item">' +
          '<div class="h-score-col-thumb-wrap">' +
            '<img class="h-score-col-thumb" src="' + esc(g.img) + '" alt=""/>' +
            '<div class="h-score-col-tag">' +
              '<img class="h-score-col-tag-bg" src="' + esc(tagSrc) + '" alt=""/>' +
              '<span class="h-score-col-tag-text">top' + g.rank + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="h-score-col-name">' + esc(g.name) + '</div>' +
          '<div class="h-score-col-meta">' +
            '<div class="h-score-col-price">¥' + g.price + '</div>' +
            '<div class="h-score-col-wants">' + esc(g.wants) + '人想要</div>' +
          '</div>' +
        '</div>';
    });
    el.innerHTML = html;
  }

  /* ============================================================
     交互：段落切换 + 子 Tab 切换
  ============================================================ */
  function initSegment() {
    var btns = document.querySelectorAll(".h-appbar-tab");
    var panels = document.querySelectorAll(".com-panel");
    btns.forEach(function(btn){
      btn.addEventListener("click", function(){
        var target = btn.dataset.panel;
        btns.forEach(function(b){ b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        panels.forEach(function(p){
          p.classList.toggle("is-active", p.id === target);
        });
      });
    });
  }

  function initSubTabs() {
    var btns = document.querySelectorAll(".zc-sub-btn");
    btns.forEach(function(btn){
      btn.addEventListener("click", function(){
        var target = btn.dataset.sub;
        btns.forEach(function(b){ b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        document.querySelectorAll(".zc-sub-panel").forEach(function(p){
          p.style.display = p.id === target ? "" : "none";
        });
      });
    });
  }

  function initDisTabs() {
    var tabs = document.querySelectorAll(".h-tab");
    var hotWrap = document.querySelector(".dis-hot-wrap");
    tabs.forEach(function(t){
      t.addEventListener("click", function(){
        tabs.forEach(function(x){ x.classList.remove("is-active"); });
        t.classList.add("is-active");
        /* 电报热议模块仅在「推荐」Tab 显示 */
        if (hotWrap) {
          hotWrap.style.display = t.dataset.tab === "recommend" ? "" : "none";
        }
      });
    });
  }

  /* 种草热榜进入 */
  var enterEl = document.getElementById("enterRankingFull");
  if (enterEl) {
    enterEl.addEventListener("click", function(){
      location.href = "./ranking.html";
    });
  }

  /* ---- letterbox ---- */
  var CANVAS_W = 750, CANVAS_H = 1624, MARGIN = 40, COMFORT = 0.94;
  var canvasEl = document.getElementById("canvas");
  function fitCanvas() {
    if (location.protocol === "blob:") { canvasEl.style.transform = "scale(1)"; return; }
    var vw = window.innerWidth  - MARGIN * 2;
    var vh = window.innerHeight - MARGIN * 2;
    var scale = Math.min(vw / CANVAS_W, vh / CANVAS_H) * COMFORT;
    if (scale > 1) scale = 1;
    if (scale < 0.1) scale = 0.1;
    canvasEl.style.transform = "scale(" + scale + ")";
  }
  window.addEventListener("resize", fitCanvas);

  /* ---- init ---- */
  renderNotes();
  renderTelegraphs();
  renderLatest();
  renderScoreFull();
  renderHotDiscuss();
  initSegment();
  initSubTabs();
  initDisTabs();
  fitCanvas();

  /* ---- 方案切换 Tweaks 面板 ---- */
  (function initTweaks() {
    var panel = document.getElementById("tweaksPanel");
    var toggle = document.getElementById("tweaksToggle");
    var options = document.querySelectorAll(".tweaks-opt");
    if (!panel || !toggle) return;

    /* 打开/关闭面板 */
    toggle.addEventListener("click", function(e) {
      e.stopPropagation();
      panel.classList.toggle("is-open");
    });
    /* 点击外部关闭 */
    document.addEventListener("click", function(e) {
      if (!panel.contains(e.target)) {
        panel.classList.remove("is-open");
      }
    });

    /* 读取已保存的方案 */
    var saved = localStorage.getItem("kl-scheme") || "1";
    applyScheme(saved);

    options.forEach(function(opt) {
      opt.addEventListener("click", function(e) {
        e.stopPropagation();
        var scheme = opt.dataset.scheme;
        applyScheme(scheme);
        localStorage.setItem("kl-scheme", scheme);
        panel.classList.remove("is-open");
      });
    });

    function applyScheme(scheme) {
      var html = document.documentElement;
      if (scheme === "2") {
        html.classList.add("scheme-2");
      } else {
        html.classList.remove("scheme-2");
      }
      /* 更新按钮选中态 */
      options.forEach(function(o) {
        o.classList.toggle("is-active", o.dataset.scheme === scheme);
      });
    }
  })();

})();

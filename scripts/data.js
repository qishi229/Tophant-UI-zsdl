/* 知识大陆 · 种草热榜 — 示意数据 v3（图片精简为8张循环）*/

/* 循环图片池：3产品图 + 2封面 + 2头像 */
var _P = ["./images/prod-03.webp","./images/prod-04.jpg","./images/prod-08.jpg"];
var _C = ["./images/cover-04.jpg","./images/cover-05.jpg","./assets/6cf4e27956fe2ab1f86137d89c80e13107389a3e.png"];
var _A = ["./images/avatar-1.png","./images/avatar-2.png"];

window.SEED = {

  /* ---- 商品榜 ---- */
  goods: [
    { rank:1,  img:_P[0], productName:"Windows 驱动开发专辑-2026新版.pdf",     price:290, tags:["PDF资料","逆向开发"],   wants:"800+", seller:"谢公子的小黑屋", sellerColor:"#E4572E", sellerAvatar:_A[0], postTitle:"从第三方公司岗位规范到完整服务安全体系，系统化提升渗透测试能力" },
    { rank:2,  img:_P[1], productName:"【一天试用】HackerMind-V3.5 本地模型",   price:999, tags:["AI 模型","帮会专享"],   wants:"536",  seller:"T00ls 知识铺",  sellerColor:"#05D2C4", sellerAvatar:_A[1], sourceType:"telegraph", postTitle:"自得其乐是一种能力——漏洞挖掘路上踩过的坑和方法论，工具链实战验证" },
    { rank:3,  img:_P[2], productName:"Ghidra 实战：Rust 二进制逆向分析",       price:399, tags:["课程","逆向分析"],     wants:"312",  seller:"逆向茶馆",      sellerColor:"#7B4FBF", sellerAvatar:_A[0], postTitle:"新增 Rust 二进制逆向专题，配合 Ghidra 11.2 食用效果最佳" },
    { rank:4,  img:_P[0], productName:"ATT&CK 框架实战映射模板包",              price:259, tags:["情报","模板"],         wants:"228",  seller:"K.Chen 情报站", sellerColor:"#1668B8", sellerAvatar:_A[1], postTitle:"IOC 采集到 TTPs 分析，附自动化脚本和 Obsidian 知识库模板" },
    { rank:5,  img:_P[1], productName:"yakit 热加载脚本合集 Vol.3",             price:188, tags:["安全工具","红队"],     wants:"185",  seller:"阿哲的红队笔记", sellerColor:"#04BCB9", sellerAvatar:_A[0], postTitle:"热加载脚本合集、内置 DNSlog 联动方案，附视频讲解和源码" },
    { rank:6,  img:_P[2], productName:"Burp Suite 高级用法实战手册",            price:149, tags:["课程","Web安全"],      wants:"163",  seller:"洛白安全",      sellerColor:"#E4572E", sellerAvatar:_A[1], postTitle:"从插件管理到 Intruder 爆破技巧，手把手讲透 Burp 核心工作流" },
    { rank:7,  img:_P[0], productName:"移动安全实战手册 2025版",                price:129, tags:["移动安全","Android"],  wants:"141",  seller:"mochi_sec",     sellerColor:"#7B4FBF", sellerAvatar:_A[0], postTitle:"覆盖 Android/iOS 双平台，含 Frida 脚本库和最新加固绕过方案" },
    { rank:8,  img:_P[1], productName:"Nuclei 模板合集 Pro 版",                 price:199, tags:["安全工具","扫描"],     wants:"128",  seller:"b1t_sec",       sellerColor:"#05D2C4", sellerAvatar:_A[1], postTitle:"3000+ 高质量模板，覆盖 CVE/CMS/API 泄露，持续更新维护" },
    { rank:9,  img:_P[2], productName:"漏洞利用技术精讲.pdf",                   price:299, tags:["PDF资料","漏洞利用"],  wants:"116",  seller:"漏洞情报组",    sellerColor:"#E8391A", sellerAvatar:_A[0], postTitle:"从栈溢出到 Heap Spray，涵盖 2024 年最新公开漏洞利用技术" },
    { rank:10, img:_P[0], productName:"供应链安全实践指南 2025",                 price:179, tags:["情报","供应链"],      wants:"98",   seller:"供应链观察",    sellerColor:"#4B5563", sellerAvatar:_A[1], postTitle:"软件物料清单 SBOM 实践，附国内主流包管理器漏洞检测脚本" },
    { rank:11, img:_P[1], productName:"云原生安全攻防全景图 2025",               price:349, tags:["课程","云安全"],      wants:"87",   seller:"K8s 守卫",      sellerColor:"#1668B8", sellerAvatar:_A[0], postTitle:"容器逃逸到 IAM 横向移动，完整 Kill Chain 演示" },
    { rank:12, img:_P[2], productName:"威胁情报实战营 第四期",                   price:599, tags:["训练营","情报"],      wants:"74",   seller:"威胁情报组",    sellerColor:"#E8391A", sellerAvatar:_A[1], postTitle:"12 周在线训练营，从情报采集到 APT 归因分析全流程" },
  ],

  /* ---- 种草笔记（flat array — renderNotes 直接 forEach）---- */
  notes: [
    { rank:1,  badge:{t:"精华",c:"top"}, time:"22:10", title:"Frida iOS Hook 入门：从环境搭建到第一个脚本",  desc:"手把手带你配置 Frida 环境，bypass 常见越狱检测，附完整脚本。",           author:"阿哲的红队笔记", authorColor:"#04BCB9", authorAvatar:_A[0], read:"6.8k", product:{img:_P[1],name:"移动安全实战手册 2025版",price:129} },
    { rank:2,  badge:{t:"推荐",c:"rel"}, time:"20:33", title:"用 Ghidra 逆向分析混淆后的 Android DEX",      desc:"实战案例：反混淆、还原类名、定位关键逻辑，配合 jadx 对比验证。",          author:"逆向茶馆",      authorColor:"#7B4FBF", authorAvatar:_A[1], read:"5.1k", product:{img:_P[2],name:"Ghidra 实战：Rust 二进制逆向分析",price:399} },
    { rank:3,  badge:{t:"新帖",c:"vuln"},time:"19:04", title:"CVE-2025-XXXX：某 OA 系统 RCE 漏洞分析",      desc:"漏洞成因、PoC 复现流程，附修复建议和 Nuclei 检测模板。",                  author:"漏洞情报组",    authorColor:"#E8391A", authorAvatar:_A[0], read:"4.4k", product:{img:_P[0],name:"Nuclei 模板合集 Pro 版",price:199} },
    { rank:4,  badge:{t:"精华",c:"top"}, time:"17:22", title:"ATT&CK T1055：进程注入技术全景梳理",          desc:"涵盖 DLL 注入、Shellcode 注入、APC 队列注入等 7 种姿势，含 C2 联动示例。", author:"K.Chen 情报站", authorColor:"#1668B8", authorAvatar:_A[1], read:"3.9k", product:{img:_P[1],name:"ATT&CK 框架实战映射模板包",price:259} },
    { rank:5,  badge:{t:"推荐",c:"rel"}, time:"15:48", title:"Burp Suite Intruder 爆破技巧精讲",            desc:"6 种爆破模式深度对比，配合 turbo intruder 实现高并发测试。",               author:"洛白安全",      authorColor:"#E4572E", authorAvatar:_A[0], read:"3.2k", product:{img:_P[2],name:"Burp Suite 高级用法实战手册",price:149} },
    { rank:6,  badge:{t:"情报",c:"intel"},time:"14:05",title:"Log4Shell 2025 变种：绕过最新 WAF 规则",       desc:"新型 Payload 混淆方案，附 PoC 和 JNDI 注入检测脚本。",                    author:"b1t_sec",       authorColor:"#05D2C4", authorAvatar:_A[1], read:"2.8k", product:{img:_P[0],name:"漏洞利用技术精讲.pdf",price:299} },
    { rank:7,  badge:{t:"新帖",c:"vuln"},time:"12:31", title:"供应链攻击实战：npm 包投毒复盘",               desc:"真实案例还原，从发布恶意包到 C2 回连全流程，附检测工具清单。",               author:"供应链观察",    authorColor:"#4B5563", authorAvatar:_A[0], read:"2.3k", product:{img:_P[1],name:"供应链安全实践指南 2025",price:179} },
    { rank:8,  badge:{t:"精华",c:"top"}, time:"10:55", title:"Windows 驱动开发：IOCTL 通信机制详解",        desc:"Ring3 与 Ring0 通信原理，附完整驱动框架代码和调试技巧。",                   author:"谢公子的小黑屋",authorColor:"#E4572E", authorAvatar:_A[1], read:"2.0k", product:{img:_P[2],name:"Windows 驱动开发专辑-2026新版.pdf",price:290} },
    { rank:9,  badge:{t:"推荐",c:"rel"}, time:"09:20", title:"HackerMind 实测：离线渗透助手使用体验",        desc:"本地模型推理速度测评，对比 ChatGPT 在漏洞分析场景下的表现。",               author:"T00ls 知识铺",  authorColor:"#05D2C4", authorAvatar:_A[0], read:"1.7k", product:{img:_P[0],name:"HackerMind-V3.5 本地模型",price:999} },
    { rank:10, badge:{t:"新帖",c:"vuln"},time:"08:10", title:"K8s 横向移动：从容器逃逸到集群接管",           desc:"真实云环境靶场演示，附 RBAC 配置加固 Checklist。",                        author:"K8s 守卫",      authorColor:"#1668B8", authorAvatar:_A[1], read:"1.4k", product:{img:_P[1],name:"云原生安全攻防全景图 2025",price:349} },
    { rank:11, badge:{t:"情报",c:"intel"},time:"07:05",title:"APT 组织 TTPs 追踪：某 APT-41 变种分析",       desc:"基于 ATT&CK 框架还原攻击链，附 IOC 列表和 YARA 规则。",                   author:"威胁情报组",    authorColor:"#E8391A", authorAvatar:_A[0], read:"1.1k", product:{img:_P[2],name:"威胁情报实战营 第四期",price:599} },
    { rank:12, badge:{t:"推荐",c:"rel"}, time:"06:00", title:"yakit 热加载脚本：自定义 Fuzz 字典生成器",     desc:"动态生成高质量 Fuzz 字典，提升 Web 漏洞挖掘命中率。",                      author:"阿哲的红队笔记", authorColor:"#04BCB9", authorAvatar:_A[1], read:"0.9k", product:{img:_P[0],name:"yakit 热加载脚本合集 Vol.3",price:188} },
  ],

  /* ---- 种草电报 ---- */
  telegraph: [{ tab:"telegraph", label:"种草电报", items:[
    { rank:1,  badge:{t:"漏洞",c:"vuln"}, time:"23:00", cover:_C[0], title:"Apache Struts2 新 RCE：CVE-2025-20017 PoC 已公开",  desc:"影响 Struts 6.4.0 以下，附临时缓解措施和 WAF 规则。",          author:"漏洞情报组",    authorColor:"#E8391A", authorAvatar:_A[0], read:"9.2k", product:{img:_P[0],name:"Nuclei 模板合集 Pro 版",price:199} },
    { rank:2,  badge:{t:"工具",c:"rel"},  time:"21:45", cover:_C[1], title:"Nuclei 3.4 发布：新增 JavaScript 协议支持",           desc:"支持在模板中直接运行 JS 代码，大幅扩展检测能力。",              author:"b1t_sec",       authorColor:"#05D2C4", authorAvatar:_A[1], read:"7.8k", product:{img:_P[1],name:"Nuclei 模板合集 Pro 版",price:199} },
    { rank:3,  badge:{t:"情报",c:"intel"},time:"20:30", cover:_C[2], title:"Lazarus 组织新 TTPs：滥用 CI/CD 管道投递木马",         desc:"攻击者向开源仓库 PR 中植入恶意代码，已有企业受害。",            author:"K.Chen 情报站", authorColor:"#1668B8", authorAvatar:_A[0], read:"6.5k", product:{img:_P[2],name:"威胁情报实战营 第四期",price:599} },
    { rank:4,  badge:{t:"漏洞",c:"vuln"}, time:"19:10", cover:_C[0], title:"Chrome V8 越界读漏洞已在野利用",                       desc:"Google 紧急发布 124.0.6367.82，建议立即更新浏览器。",          author:"漏洞情报组",    authorColor:"#E8391A", authorAvatar:_A[1], read:"5.9k", product:{img:_P[0],name:"漏洞利用技术精讲.pdf",price:299} },
    { rank:5,  badge:{t:"工具",c:"rel"},  time:"18:00", cover:_C[1], title:"Frida 17.0 重大更新：原生支持 iOS 18",                  desc:"新版解决旧版在最新 iOS 上的 crash 问题，附迁移指南。",          author:"阿哲的红队笔记", authorColor:"#04BCB9", authorAvatar:_A[0], read:"5.1k", product:{img:_P[1],name:"移动安全实战手册 2025版",price:129} },
    { rank:6,  badge:{t:"情报",c:"intel"},time:"16:45", cover:_C[2], title:"RansomHub 勒索组织：新型间歇性加密策略分析",            desc:"仅加密文件前 20% 内容，传统行为检测难以捕获，附 YARA。",       author:"威胁情报组",    authorColor:"#E8391A", authorAvatar:_A[1], read:"4.6k", product:{img:_P[2],name:"ATT&CK 框架实战映射模板包",price:259} },
    { rank:7,  badge:{t:"漏洞",c:"vuln"}, time:"15:20", cover:_C[0], title:"GitLab CE/EE 身份绕过漏洞（CVE-2025-1814）",           desc:"未授权用户可通过特制请求访问私有仓库，CVSS 9.6。",             author:"漏洞情报组",    authorColor:"#E8391A", authorAvatar:_A[0], read:"4.0k", product:{img:_P[0],name:"Nuclei 模板合集 Pro 版",price:199} },
    { rank:8,  badge:{t:"工具",c:"rel"},  time:"14:05", cover:_C[1], title:"Burp Suite 2025.4：HTTP/2 支持全面增强",               desc:"改进降级测试能力，新增响应流式传输分析视图，推荐更新。",        author:"洛白安全",      authorColor:"#E4572E", authorAvatar:_A[1], read:"3.4k", product:{img:_P[1],name:"Burp Suite 高级用法实战手册",price:149} },
    { rank:9,  badge:{t:"情报",c:"intel"},time:"12:50", cover:_C[2], title:"供应链攻击新手法：伪造 GitHub Actions 官方 Action",     desc:"攻击者注册近似域名托管恶意 Action，已影响 300+ 仓库。",        author:"供应链观察",    authorColor:"#4B5563", authorAvatar:_A[0], read:"2.9k", product:{img:_P[2],name:"供应链安全实践指南 2025",price:179} },
    { rank:10, badge:{t:"漏洞",c:"vuln"}, time:"11:30", cover:_C[0], title:"Jenkins 未授权命令执行漏洞（CVE-2025-2201）",           desc:"攻击者可通过 /cli 端点执行任意 Groovy 脚本，CVSS 9.8。",      author:"漏洞情报组",    authorColor:"#E8391A", authorAvatar:_A[1], read:"2.5k", product:{img:_P[0],name:"漏洞利用技术精讲.pdf",price:299} },
    { rank:11, badge:{t:"情报",c:"intel"},time:"10:15", cover:_C[1], title:"勒索软件新变种采用间歇性加密策略",                      desc:"仅加密文件前 20% 内容以提升速度，传统行为检测难以捕获。",      author:"漏洞情报组",    authorColor:"#E8391A", authorAvatar:_A[0], read:"2.1k", product:{img:_P[1],name:"漏洞利用技术精讲.pdf",price:299} },
    { rank:12, badge:{t:"工具",c:"rel"},  time:"09:00", cover:_C[2], title:"Burp Suite 2025.4 更新：HTTP/2 支持增强",               desc:"改进 HTTP/2 降级测试能力，新增响应流式传输分析视图。",          author:"洛白",          authorColor:"#E4572E", authorAvatar:_A[1], read:"1.8k", product:{img:_P[2],name:"Burp Suite 高级用法实战手册",price:149} },
  ]}],
};

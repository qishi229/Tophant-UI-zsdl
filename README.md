# 知识大陆 · 种草笔记模块

**版本日期**：2026-08-13  
**设计工具**：TophantAI Design Studio  
**原型类型**：高保真可交互 App Prototype

---

## 文件说明

### `知识大陆-种草笔记-standalone.html`
**主交付文件** — 自包含单 HTML，无需服务器，双击浏览器直接打开。

包含内容：
- 全部 5 个页面（含完整交互）
- 方案一 / 方案二 双方案切换（右下角「切换方案」按钮）
- 所有切图、配图（98 张，已压缩）
- 完整导航流程

覆盖页面：
| 页面 | 说明 |
|------|------|
| 首页（种草社区） | 信息流 + Tab 导航 |
| 种草热议 | 热门话题讨论页 |
| 种草热榜 | 三 Tab：热榜 / 笔记 / 电报 |
| 发布种草笔记 | 图文发布页 |
| 发布种草电报 | 快讯发布页 |

### `source/`
原始设计源文件，可在本地静态服务器预览：
```bash
cd source
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

### `export_standalone.py`
生成 `standalone.html` 的 Python 打包脚本。需要 Python 3.8+ 和 Pillow：
```bash
pip install Pillow
python3 export_standalone.py
```

---

## 技术说明

- Standalone 文件采用 **图片 Blob URL 架构**：98 张图片 data URI 存于 `IMG_DATA` 对象，启动时转为 blob URL，页面模板仅含占位符（~100KB/页 vs 旧版 ~1.7MB/页），页面切换速度提升约 5-8 倍
- 方案切换通过 `html.scheme-2` class 驱动 CSS 变量，不重载资源
- 所有页面运行于独立 iframe blob URL，JS/CSS 上下文完全隔离


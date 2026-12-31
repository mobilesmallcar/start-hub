# Start Hub

> 清透浅色弥散渐变 + 毛玻璃新标签页扩展，自动整理展示你的浏览器书签，并附带 6 套同色系 Chrome / Edge 顶部渐变主题包。

![Manifest V3](https://img.shields.io/badge/Manifest-V3-4f46e5?style=flat-square)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-10b981?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-6366f1?style=flat-square)

## 特性一览

- **6 套浅色丝绸弥散渐变主题**：`浅樱晴空`、`冰川海盐`、`蜜桃晨雾`、`薄荷青柠`、`丁香晚霞`、`香槟奶杏`，支持微动态光场呼吸与纸感柔化。
- **自动读取浏览器书签**：通过官方 `chrome.bookmarks` API 自动按你的二级目录分组展示，无框多栏排版，零冗余嵌套卡片；名为 `归档 / Archive` 的目录自动收纳到折叠开关里。
- **配套 2560px 浏览器顶部渐变主题包**：`themes/` 内置 6 套同款渐变 PNG 主题，加载后 Chrome / Edge 的标签栏、工具栏与首页背景自然衔接。
- **自定义毛玻璃搜索栏**：内置 Bing / Google / 百度 / GitHub / Bilibili 自定义磨砂下拉菜单，支持 `/` 快捷键秒搜全部书签。
- **零依赖、本地运行、无隐私追踪**：纯原生 HTML / CSS / JS，Manifest V3 CSP 严格合规，数据完全留在本地。

## 快速安装（30 秒）

### 1. 加载新标签页扩展
1. 下载或克隆本仓库：
   ```bash
   git clone https://github.com/mobilesmallcar/start-hub.git
   ```
2. 在 Chrome 打开 `chrome://extensions`（或 Edge 打开 `edge://extensions`）。
3. 打开右上角 **开发者模式** → 点击 **加载未打包的扩展程序** → 选择仓库中的 [`extension/`](./extension) 目录。
4. 按 `Ctrl + T` 新建标签页即可体验。

### 2. 加载配套顶部渐变主题（可选）
同样在扩展管理页点击 **加载未打包的扩展程序**，从 [`themes/`](./themes) 目录任选一套：

| 主题目录 | 名称 | 色调 |
| :--- | :--- | :--- |
| `themes/blossom` | 浅樱晴空 | 天蓝 · 樱粉 · 薰衣草 · 暖杏 |
| `themes/glacier` | 冰川海盐 | 冰蓝 · 雾紫 · 薄荷青 |
| `themes/peach` | 蜜桃晨雾 | 暖桃 · 浅玫 · 淡紫 |
| `themes/mint` | 薄荷青柠 | 青柠 · 晴蓝 · 浅薄荷 |
| `themes/lilac` | 丁香晚霞 | 丁香紫 · 粉霞 · 天蓝 |
| `themes/champagne` | 香槟奶杏 | 香槟金 · 暖杏 · 浅粉 |

> 小提示：在 Chrome 中可将常用书签移至「其他书签」并按 `Ctrl + Shift + B` 隐藏原生书签栏，搭配 Start Hub 获得最通透的极简观感。

## 目录结构

```text
start-hub/
├── extension/              # Chrome / Edge Manifest V3 新标签页扩展
│   ├── icons/              # 16 / 32 / 48 / 128px 弥散渐变星芒图标
│   ├── index.html          # 新标签页入口
│   ├── styles.css          # 6 套浅色渐变主题与毛玻璃样式
│   ├── app.js              # 书签树解析、自定义下拉搜索与交互逻辑
│   └── manifest.json       # MV3 扩展清单
├── themes/                 # 6 套同色系浏览器顶部 2560px 渐变主题包
│   ├── blossom/
│   ├── glacier/
│   ├── peach/
│   ├── mint/
│   ├── lilac/
│   └── champagne/
├── scripts/                # 零依赖 Python 资源生成脚本
│   ├── generate_icons.py   # 4x 超采样圆角星芒图标生成
│   └── generate_themes.py  # 2560px 横向渐变主题包生成
├── .gitignore
├── LICENSE
└── README.md
```

## 自定义与二次开发

- 修改默认 Dock 快捷方式或搜索引擎：编辑 `extension/app.js` 顶部的 `DOCK_ITEMS` 与 `ENGINES`。
- 重新生成图标或微调顶部渐变色带：直接运行零依赖 Python 脚本：
  ```bash
  python scripts/generate_icons.py
  python scripts/generate_themes.py
  ```

## License

[MIT](./LICENSE)

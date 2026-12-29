# 猫猫在线简历

零依赖、纯前端的在线简历编辑器：左侧编辑、右侧 A4 实时预览，改完一键导出 PDF。数据自动保存在浏览器本地，无需注册登录。

## 在线体验

- GitHub Pages：https://chrisquella.github.io/cat-resume-studio/
- WorkBuddy 在线体验：https://cat-resume-studio.app.workbuddy.host/?sharecode=PIIKRT2XG5

## 主要功能

- **结构化编辑**：基本信息、教育经历、工作经历、项目经历、专业技能、荣誉证书与自定义模块
- **灵活调整**：条目增删改与上下排序，模块显示/隐藏与顺序调整
- **4 套简洁模板**：极简白猫、经典分栏、清爽时间线、一页紧凑
- **4 套猫猫配色**：奶油橘、抹茶奶猫、布偶粉、奶牛墨，可与任意模板自由叠加
- **头像**：4 款内置猫咪 SVG 头像，支持上传自定义图片（≤ 1MB）
- **实时预览与导出**：A4 版式、缩放与页数提示；打印样式自动隐藏编辑界面，一键导出 PDF
- **数据安全**：localStorage 自动保存、JSON 备份导入/导出、简历完整度评分
- **响应式**：移动端可在「编辑 / 预览」间切换

## 本地运行

直接用浏览器打开 `index.html` 即可使用；如需本地服务：

```bash
python3 -m http.server 8080
# 打开 http://localhost:8080
```

无需安装依赖或构建步骤。

## 目录结构

| 文件 | 说明 |
| --- | --- |
| `index.html` | 页面结构与内联 SVG 图标 |
| `styles.css` | 编辑器界面、4 套模板排版与 A4 打印样式 |
| `app.js` | 数据模型、实时渲染、自动保存、JSON 导入导出 |

## 数据隐私

简历内容仅保存在当前浏览器的 `localStorage`（键名 `cat-resume-studio:v1`），不会上传到任何服务器。换设备或清理浏览器数据前，请点击顶部「备份」导出 JSON 文件。

## 开启 GitHub Pages

本项目为纯静态站点：在仓库 **Settings → Pages → Build and deployment** 中，将 Source 设为 `main` 分支根目录即可通过 `https://<用户名>.github.io/cat-resume-studio/` 访问。

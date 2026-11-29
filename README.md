# SYNTAX · 编程语言全书

一个静态的编程课程站：49 门语言、8 条开发方向、2,893 节语言课 + 38 节计算机基础 + 17 节 AI/Agent 专项，内置 AI 助教与在线编译。
纯 HTML / CSS / 原生 JS，无构建步骤，可直接部署到任意静态托管。

## 本地运行

```bash
cd /workspace
python3 -m http.server 8080
# 打开 http://localhost:8080
```

也可以直接双击 `index.html`（所有资源为相对路径，`file://` 下功能正常）。

## 目录结构

```
/workspace
├── index.html            首页：方向、精选课、教学法、AI 专区
├── catalog.html          课程目录：搜索 + 方向/难度筛选 + 网格/列表
├── language.html         课程详情：?lang=python（数据驱动）
├── paths.html            8 条学习路径（hash 路由）
├── ai.html               AI / Agent 工程专项
├── method.html           教学法长文
├── syllabus.html         全部课时总表（可打印）
└── assets
    ├── css/main.css      设计系统：色板、字体、网格、组件
    └── js
        ├── app.js        高亮、搜索面板、进度、复制、动效
        ├── page-*.js     各页面渲染逻辑
        └── data/
            ├── langs-web.js / mobile / systems / backend / data / script
            └── meta.js   分类、学习路径、AI 模块
```

## 内容模型

每门语言是一个对象，新增语言只需在任一 `langs-*.js` 中 `push` 一项：

```js
{
  id: 'go', name: 'Go', cn: '云原生默认语言',
  cats: ['backend', 'systems'], tags: ['后端', '云原生'],
  difficulty: 2, depth: 'full', version: '1.24',
  year: 2009, typing: '静态强类型', paradigm: '接口组合',
  positioning: '一句话定位', blurb: '教师视角补充',
  teacherNote: '讲师按（可含简单 HTML 标签）',
  useCases: ['微服务'],
  official: [{ label, url, note }],
  video: [{ label, url, note }],
  curriculum: [{
    no: '01', title: '阶段名', goal: '阶段目标',
    lessons: [{
      title, meta: '120 MIN',
      points: ['要点'],
      code: { lang: 'go', src: '...' },
      pitfall: '常见坑', homework: '作业',
      ref: { label, url }
    }]
  }],
  extensions: [{ tag: '课外扩展', title, desc }],
  projects: [{ level: 'L1', title, desc, weeks, stack }],
  ecosystem: [{ name, desc }]
}
```

注意：数据里不要出现反引号（JS 模板字符串会断），代码示例统一用单/双引号。

## 设计

- 纸张底色 `#f7f4ed`、油墨 `#17160f`、朱砂 `#b03a1c`、松墨绿 `#1d4a40`
- 衬线标题（Iowan / Palatino / 宋体）+ 无衬线正文 + 等宽索引
- 细线网格、编号章节、mono 小标签；不使用渐变球、玻璃拟态与 emoji
- 断点：1080 / 860 / 560；支持 `prefers-reduced-motion`

## 功能

- `⌘K` / `Ctrl+K` 搜索面板，支持方向、语言、页面，回车直达
- 目录筛选、关键词搜索、网格/列表切换，URL 参数 `?cat=`、`?q=` 可分享
- 课程进度保存在 `localStorage`（键 `syntax.progress.v1`）
- 课程折叠、代码一键复制、路径 hash 路由、总览页打印样式

## 部署

线上地址：<https://qiao123-hub.github.io/syntax-atlas/>

仓库 `qiao123-hub/syntax-atlas` 的 `main` 分支每次推送，都会由 `.github/workflows/deploy.yml` 自动发布到 GitHub Pages，不需要构建步骤，也没有环境变量。

手动重新部署：

```bash
GH_TOKEN=ghp_xxx bash scripts/deploy.sh syntax-atlas qiao123-hub
```

也可以换成 Cloudflare Pages、Vercel、Railway（Static Site）、Nginx 直接托管。

## 内容说明

- 版本基线写在每门课的 `version` 字段，示例代码按该版本编写，建议按季度对照官方发布说明校对。
- 官方文档与视频链接指向语言官网、MDN、freeCodeCamp、MIT OCW 等公开资源。
- 「精讲课」为 3–6 节的核心课，配套项目阶梯与扩展清单；「深度课」为 8–14 节。
- Kotlin 为移动端主线深度课（13 节 / 4 阶段）：语言核心 → Android 与 Compose → 数据与架构 → 性能、测试与发布。

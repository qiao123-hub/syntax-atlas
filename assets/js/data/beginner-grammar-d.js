/* SYNTAX · L1 语法档案展开器（第 5 批：HTML/CSS、Dart、Objective-C、Zig、Assembly、Verilog、Fortran、Nim、Elixir） */
(function () {
  'use strict';
  window.BGN = window.BGN || {};
  if (!window.BGN.mk) return;
  var mk = window.BGN.mk;

  window.BGN.htmlcss = mk({
    id: 'htmlcss', name: 'HTML / CSS', cn: '网页骨架与样式', tagline: '不是编程语言，但一切网页都从它开始',
    what: 'HTML 用标签描述「这是什么」（标题、段落、图片），CSS 用规则描述「长什么样」（颜色、大小、位置）。它们不是编程语言——没有变量、没有循环、没有判断，但它们是所有网页的地基。',
    whyStart: '不管你以后写 React、Vue 还是小程序，最终产出都是 HTML 和 CSS。先把它俩练熟，界面才能做得出来。而且它反馈极快：改一行，刷新就看见。',
    ext: 'index.html',
    uses: [
      ['所有网页', '你打开的每一个页面，骨架都是 HTML。', '没有例外。'],
      ['样式与布局', 'CSS 决定颜色、字体、间距、响应式。', '前端工程师的基本功。'],
      ['邮件与文档', '营销邮件、电子书也用 HTML 排版。', ''],
      ['原型设计', '快速做出可点击的界面原型。', '比画图工具更真实。']
    ],
    who: [
      ['所有网站', '无一例外都用 HTML/CSS。'],
      ['Gmail', '复杂的 Web 应用界面。'],
      ['Apple 官网', 'CSS 动画与排版的标杆案例。']
    ],
    install: [
      ['零安装', '新建一个 index.html，用浏览器打开就能看。不需要装任何东西。'],
      ['编辑器', 'VS Code + Live Server 插件，保存自动刷新。'],
      ['验证', '浏览器按 F12 打开开发者工具，能看到结构和样式实时变化。']
    ]
  }, {
    hello: '<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n  <meta charset="UTF-8">\n  <title>我的第一个页面</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n</body>\n</html>',
    run: '在浏览器里双击打开 index.html',
    helloT: [
      ['<!DOCTYPE html>', '声明这是 HTML5 文档。不写浏览器会用「怪异模式」渲染。'],
      ['<html lang="zh-CN">', '根元素。lang 告诉浏览器和搜索引擎这是中文页面。'],
      ['<head>', '放「关于页面的信息」：标题、编码、样式表链接。这里的内容不显示在页面上。'],
      ['<meta charset="UTF-8">', '声明字符编码。不写中文可能乱码。'],
      ['<body>', '放「页面上能看到的内容」。'],
      ['<h1>...</h1>', '一级标题。h1 到 h6 是六级标题。']
    ],
    comment: '<!-- 这是 HTML 注释，浏览器不会显示 -->\n<p>段落</p>',
    output: '<p>你好，世界</p>\n<h2>小标题</h2>\n<ul>\n  <li>第一项</li>\n  <li>第二项</li>\n</ul>',
    var: '<div class="card" id="main">\n  <span data-role="title">标题</span>\n</div>\n\n<style>\n  .card { color: #333; }\n  #main { padding: 16px; }\n</style>',
    varT: [
      ['class="card"', '类名。可以被多个元素共用，CSS 里用 .card 选中。'],
      ['id="main"', '唯一标识。一个页面里不能重复，CSS 里用 #main 选中。'],
      ['data-role="title"', '自定义属性，用来存额外信息，JavaScript 能读到。'],
      ['.card { }', 'CSS 规则：选择器 + 花括号里的声明。'],
      ['color: #333;', '一条声明：属性名 + 冒号 + 值 + 分号。']
    ],
    types: [
      ['块级元素', '独占一行', 'div / p / h1', '可以设宽高'],
      ['行内元素', '不换行', 'span / a / strong', '宽高由内容决定'],
      ['替换元素', '内容来自外部', 'img / video', '宽高由资源决定'],
      ['表单元素', '接收用户输入', 'input / select', '有交互行为'],
      ['语义元素', '表达结构含义', 'header / nav / main', '利于 SEO 和无障碍'],
      ['空元素', '没有闭合标签', 'img / br / input', '不能包内容']
    ],
    typeTrap: '块级和行内元素的盒模型行为不同：行内元素设 width 无效。想让 span 能设宽高，要 display: inline-block 或 block。',
    cast: 'CSS 里没有类型转换，但有单位转换：px、rem、em、%、vh、vw。rem 相对根字号，em 相对父元素，混用容易算错。',
    style: 'HTML 用标签嵌套表达结构，CSS 用选择器 + 声明表达样式。两者分离是基本规范：结构写在 HTML，样式写在 CSS。',
    op: '/* CSS 里没有算术运算符，但 calc() 可以计算 */\n.box {\n  width: calc(100% - 32px);\n  margin: 16px auto;\n  padding: 12px 20px;\n}',
    ops: [
      ['选择器 .cls', '选 class 为 cls 的元素', ''],
      ['选择器 #id', '选 id 为 id 的元素', ''],
      ['选择器 a > b', '选 a 的直接子元素 b', ''],
      ['选择器 a b', '选 a 里所有后代 b', ''],
      [':hover', '鼠标悬停时', '伪类'],
      ['@media', '媒体查询，响应式用', '']
    ],
    branch: '<!-- HTML 没有条件判断。要按条件显示内容，靠 JavaScript 或服务端模板 -->\n<div class="card">\n  <p>这一段永远显示</p>\n</div>\n\n<style>\n  /* CSS 可以「按条件应用样式」 */\n  @media (max-width: 600px) {\n    .card { padding: 8px; }\n  }\n  .card:hover { box-shadow: 0 2px 8px rgba(0,0,0,.1); }\n</style>',
    grade: '/* 用 CSS 类切换状态，而不是写判断 */\n.badge--a { background: #2f6b4f; }\n.badge--b { background: #8a6d3b; }\n.badge--f { background: #a33; }\n\n<span class="badge badge--a">A</span>',
    leap: '/* 没有逻辑运算。复杂判断交给 JavaScript */\n<script>\n  const year = 2024;\n  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;\n  document.body.insertAdjacentHTML("beforeend", `<p>${year} ${leap ? "是" : "不是"}闰年</p>`);\n</script>',
    ternary: '/* CSS 没有三元运算，用类名切换或 CSS 变量 */\n:root { --state: "default"; }\n.is-active { --state: "active"; }',
    priorityTrap: 'CSS 的优先级：行内样式 > id > class > 标签。同名规则后者覆盖前者。搞不清就用浏览器开发者工具看「哪条生效了」。',
    loop: '<!-- HTML 没有循环。要重复生成列表，用 JavaScript 或模板引擎 -->\n<ul id="list"></ul>\n\n<script>\n  const items = ["苹果", "香蕉", "橘子"];\n  document.getElementById("list").innerHTML =\n    items.map(x => `<li>${x}</li>`).join("");\n</script>',
    while: '/* 没有 while。需要「重复动画」用 CSS animation + infinite */\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n.loader { animation: spin 1s linear infinite; }',
    brk: '/* 没有 break。想「遇到条件就停」，用 JS 的 for + break */\n<script>\n  for (const n of Array.from({length: 99}, (_, i) => i + 1)) {\n    if (n * n > 50) { console.log(n); break; }\n  }\n</script>',
    nested: '/* 嵌套用 HTML 结构表达 */\n<ul class="grid">\n  <li><span>1×1=1</span></li>\n  <li><span>1×2=2</span><span>2×2=4</span></li>\n</ul>',
    loopTrap: '用 JavaScript 生成 HTML 时，拼接字符串要注意转义，否则用户输入的内容会被当成标签执行（XSS 漏洞）。',
    func: '<!-- 没有函数。可复用的片段用「自定义元素」或 JS 函数 -->\n<template id="card-tpl">\n  <div class="card"><slot></slot></div>\n</template>\n\n<script>\n  function makeCard(text) {\n    const tpl = document.getElementById("card-tpl");\n    const node = tpl.content.cloneNode(true);\n    node.querySelector("slot").textContent = text;\n    return node;\n  }\n</script>',
    param: '/* CSS 变量就是「可传参的样式」 */\n:root { --gap: 16px; --brand: #a33; }\n.card { padding: var(--gap); border-color: var(--brand); }\n.wide { --gap: 32px; }   /* 局部覆盖 */',
    ret: '/* 没有返回值。CSS 的 calc() 可以「算出一个值」 */\n.sidebar { width: calc(100% / 3 - 20px); }',
    scope: 'CSS 没有作用域，为了不互相污染，常用 BEM 命名（block__element--modifier）或 CSS Modules。',
    lambda: '/* CSS 没有函数，但有 @function（Sass）和 clamp() 这类内置函数 */\n.title { font-size: clamp(20px, 4vw, 40px); }',
    array: '<ul class="list">\n  <li>第一项</li>\n  <li>第二项</li>\n  <li>第三项</li>\n</ul>\n\n<style>\n  .list { display: grid; gap: 8px; }\n  .list > li:first-child { font-weight: 700; }\n  .list > li:nth-child(2) { color: #a33; }\n</style>',
    arrayT: [
      ['<ul> / <ol>', '无序列表 / 有序列表。'],
      ['<li>', '列表项。必须是 ul 或 ol 的子元素。'],
      ['display: grid', '网格布局，一行代码就能做等距排列。'],
      [':first-child', '选中第一个子元素。'],
      [':nth-child(2)', '选中第二个。也可以写 :nth-child(odd) 选奇数项。']
    ],
    list: '<table>\n  <thead><tr><th>姓名</th><th>分数</th></tr></thead>\n  <tbody>\n    <tr><td>小明</td><td>90</td></tr>\n    <tr><td>小红</td><td>85</td></tr>\n  </tbody>\n</table>',
    dict: '<dl>\n  <dt>姓名</dt><dd>小明</dd>\n  <dt>年龄</dt><dd>18</dd>\n</dl>\n\n<!-- 「键值对」用 dl（描述列表）表达 -->',
    iter: '/* 遍历渲染只能靠 JS */\n<script>\n  const rows = [{name:"小明",score:90},{name:"小红",score:85}];\n  document.querySelector("tbody").innerHTML = rows\n    .map(r => `<tr><td>${r.name}</td><td>${r.score}</td></tr>`).join("");\n</script>',
    arrayTrap: '用 innerHTML 拼接用户输入会有 XSS 风险。安全做法是 createElement + textContent，或者用框架的自动转义。',
    str: '<p>普通文本</p>\n<p><strong>加粗</strong> <em>斜体</em> <code>代码</code></p>\n<a href="https://example.com" target="_blank" rel="noopener">链接</a>',
    slice: '/* 文本截断用 CSS */\n.ellipsis {\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.clamp-2 {\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}',
    format: '/* 文本排版用 CSS */\n.article {\n  font-family: "Noto Serif SC", serif;\n  font-size: 17px;\n  line-height: 1.85;\n  letter-spacing: .01em;\n  text-align: justify;\n}',
    split: '/* 没有 split。分词用 <span> 包裹 */\n<p>苹果<span>，</span>香蕉<span>，</span>橘子</p>\n\n/* 或让浏览器自动断行 */\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }',
    io: '<form action="/submit" method="post">\n  <label for="name">姓名</label>\n  <input id="name" name="name" type="text" required>\n\n  <label for="age">年龄</label>\n  <input id="age" name="age" type="number" min="0" max="150">\n\n  <button type="submit">提交</button>\n</form>',
    read: '<!-- 读文件只能在服务端或用户主动选择时 -->\n<input type="file" id="file">\n\n<script>\n  document.getElementById("file").addEventListener("change", async (e) => {\n    const text = await e.target.files[0].text();\n    console.log(text);\n  });\n</script>',
    write: '<!-- 写文件用下载 -->\n<a id="dl" download="output.txt">下载</a>\n\n<script>\n  const blob = new Blob(["第一行\\n第二行\\n"], { type: "text/plain" });\n  document.getElementById("dl").href = URL.createObjectURL(blob);\n</script>',
    args: '<!-- 参数通过 URL 查询串传递 -->\n<script>\n  const params = new URLSearchParams(location.search);\n  console.log(params.get("name"));\n</script>',
    err: '/* HTML/CSS 没有异常。加载失败靠事件监听 */\n<img src="nope.jpg" alt="图片" onerror="this.style.display=\'none\'">\n\n/* JS 里的错误处理见 JavaScript 章 */',
    raise: '<!-- 表单校验用 HTML 属性，浏览器会自动拦截 -->\n<input type="email" required>\n<input type="number" min="0" max="100" required>',
    finally: '/* 没有 finally。资源清理靠事件 */\n<img src="a.jpg" onload="console.log(\'加载完成\')" onerror="console.log(\'加载失败\')">',
    errTrap: 'HTML 的 required、type="email" 只是「浏览器端提示」，用户可以绕过。真正的校验必须在服务端再做一遍。',
    cls: '/* HTML 没有类，但可以用 class 组合样式（类似 mixin） */\n<button class="btn btn--primary">主要按钮</button>\n<button class="btn btn--ghost">次要按钮</button>\n\n<style>\n  .btn { padding: 8px 16px; border-radius: 6px; }\n  .btn--primary { background: #a33; color: #fff; }\n  .btn--ghost { background: transparent; border: 1px solid #ccc; }\n</style>',
    clsT: [
      ['class="btn btn--primary"', '一个元素可以有多个类，用空格分隔。这是「组合样式」的做法。'],
      ['.btn', '基础样式，所有按钮共用。'],
      ['.btn--primary', '变体样式，只覆盖差异部分。'],
      ['BEM 命名', 'block__element--modifier，让类名自带层级含义。'],
      ['为什么这样做', '避免写 .btn-primary-red-large 这种一改就全乱的类名。']
    ],
    init: '/* 没有构造函数。初始状态用默认样式 */\n.modal { display: none; }\n.modal.is-open { display: block; }',
    inherit: '/* CSS 有继承：子元素自动获得某些属性 */\nbody { color: #333; font-family: sans-serif; }\n/* p、span 会自动继承 color 和 font-family */\n\n/* 也可以用 inherit 显式继承 */\n.btn { color: inherit; }'
  });
})();

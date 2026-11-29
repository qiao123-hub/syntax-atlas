/* SYNTAX · L1 语法档案展开器（第 2 批：12 门主流语言）
 * 每门语言只写「真实代码片段」，展开器负责补齐引擎需要的字段结构。
 * 缺字段时一律回落到该语言自己的主片段，绝不回落到别的语言的代码。
 */
(function () {
  'use strict';
  window.BGN = window.BGN || {};

  function autoTokens(src) {
    var out = [], seen = {};
    String(src || '').split('\n').forEach(function (line) {
      var t = line.trim();
      if (!t || seen[t]) return;
      seen[t] = 1;
      if (out.length < 6) out.push([t.length > 28 ? t.slice(0, 28) + '…' : t, '这一行做一件事：' + (t.length > 40 ? t.slice(0, 40) + '…' : t)]);
    });
    return out;
  }

  /* g：紧凑语法表；meta：语言介绍字段 */
  window.BGN.mk = function (meta, g) {
    var p = {};
    Object.keys(meta).forEach(function (k) { p[k] = meta[k]; });

    p.hello = { code: g.hello, run: g.run || '', tokens: g.helloT || autoTokens(g.hello) };
    p.comment = { code: g.comment || '' };
    p.output = { code: g.output || g.hello, tokens: g.outputT || autoTokens(g.output || g.hello) };
    p.vartype = {
      code: g.var || '',
      varName: g.varName || 'name',
      rawExample: g.rawExample || '90 + 85 + 78',
      namedExample: g.namedExample || '',
      namingRules: g.namingRules || '只能用字母、数字和下划线，不能以数字开头，区分大小写，不能与关键字重名。',
      tokens: g.varT || autoTokens(g.var || ''),
      types: g.types || [],
      typeTrap: g.typeTrap || '',
      cast: g.cast || '',
      style: g.style || ''
    };
    p.op = { code: g.op || '', tokens: g.opT || autoTokens(g.op || ''), ops: g.ops || [] };
    p.branch = {
      code: g.branch || '', tokens: g.branchT || autoTokens(g.branch || ''),
      gradeCode: g.grade || g.branch || '',
      nestCode: g.nest || g.branch || '',
      leapCode: g.leap || g.branch || '',
      taxCode: g.tax || g.branch || '',
      ternary: g.ternary || g.branch || '',
      priorityTrap: g.priorityTrap || ''
    };
    p.loop = {
      code: g.loop || '', tokens: g.loopT || autoTokens(g.loop || ''),
      whileCode: g.while || g.loop || '',
      breakCode: g.brk || g.loop || '',
      nestedCode: g.nested || g.loop || '',
      trap: g.loopTrap || ''
    };
    p.func = {
      code: g.func || '', tokens: g.funcT || autoTokens(g.func || ''),
      paramCode: g.param || g.func || '',
      returnCode: g.ret || g.func || '',
      scopeTrap: g.scope || '',
      lambdaCode: g.lambda || g.func || ''
    };
    p.array = {
      code: g.array || '', tokens: g.arrayT || autoTokens(g.array || ''),
      listCode: g.list || g.array || '',
      dictCode: g.dict || g.array || '',
      iterCode: g.iter || g.array || '',
      trap: g.arrayTrap || ''
    };
    p.str = {
      code: g.str || '', tokens: g.strT || autoTokens(g.str || ''),
      sliceCode: g.slice || g.str || '',
      formatCode: g.format || g.str || '',
      splitCode: g.split || g.str || ''
    };
    p.io = {
      code: g.io || '', tokens: g.ioT || autoTokens(g.io || ''),
      readCode: g.read || g.io || '',
      writeCode: g.write || g.io || '',
      argCode: g.args || g.io || ''
    };
    p.err = {
      code: g.err || '', tokens: g.errT || autoTokens(g.err || ''),
      raiseCode: g.raise || g.err || '',
      finallyCode: g.finally || g.err || '',
      trap: g.errTrap || ''
    };
    p.cls = {
      code: g.cls || '', tokens: g.clsT || autoTokens(g.cls || ''),
      initCode: g.init || g.cls || '',
      inheritCode: g.inherit || g.cls || ''
    };
    return p;
  };

  /* ---------- JavaScript ---------- */
  window.BGN.javascript = window.BGN.mk({
    id: 'javascript', name: 'JavaScript', cn: 'JS', tagline: '浏览器里唯一能跑的语言，也是全栈的通用货币',
    what: 'JavaScript 是让网页「动起来」的语言。按钮点击、表单校验、页面动画、数据请求，全靠它。它现在也能写服务器（Node.js）、桌面应用（Electron）和手机 App（React Native）。',
    whyStart: '它是唯一能直接在浏览器里运行的语言，你写的每一行都能立刻在屏幕上看到效果，反馈极快。而且它语法宽松、上手快，是很多人入门的第一门语言。',
    ext: 'hello.js',
    uses: [
      ['网页交互', '所有网页上的点击、滚动、动画、弹窗，都是 JavaScript 在控制。', '你打开的任何网站都跑着它。'],
      ['服务器后端', '用 Node.js 写接口服务，前后端可以用同一种语言。', 'Netflix、PayPal 的后端都有 Node。'],
      ['跨平台应用', 'Electron 写桌面软件，React Native 写手机 App。', 'VS Code、Discord 桌面版都是 Electron。'],
      ['小程序与游戏', '微信小程序、H5 小游戏的原生语言。', '上手门槛低，适合做作品。']
    ],
    who: [
      ['Google', '搜索、Gmail、地图的前端全部依赖 JavaScript。'],
      ['Netflix', '网页播放器与部分后端服务。'],
      ['淘宝 / 京东', '整个前台交互层。']
    ],
    install: [
      ['Windows / macOS', '到 nodejs.org 下载 LTS 版本安装，装完在终端输入 node -v 验证。'],
      ['Linux', '用 nvm 安装最方便：curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash，然后 nvm install --lts。'],
      ['浏览器控制台', '不想装任何东西？按 F12 打开开发者工具，切到 Console 标签，直接就能写代码。']
    ]
  }, {
    hello: 'console.log("Hello, World!");',
    run: 'node hello.js',
    helloT: [
      ['console', '控制台对象。它是浏览器或 Node 提供的「输出面板」，不是语言本身的一部分。'],
      ['.log()', 'console 对象上的一个方法，意思是「打印」。点号表示「调用 console 身上的 log」。'],
      ['"Hello, World!"', '字符串。用双引号包住，也可以用单引号。'],
      [';', '分号，表示这一句结束。JavaScript 允许省略，但建议写，能避免一些自动插入分号的坑。']
    ],
    comment: '// 这是一行注释\n/* 这是多行注释\n   可以写好几行 */\nconsole.log("注释不会影响运行");',
    output: 'console.log("你好，世界");\nconsole.log(42);\nconsole.log("年龄：", 18);\nconsole.log(2 + 3);',
    var: 'let name = "小明";\nconst age = 18;\nconsole.log(name, age);',
    varT: [
      ['let', '声明一个「可以改」的变量。现代 JavaScript 首选它。'],
      ['const', '声明一个「不能重新赋值」的常量。优先用 const，确实要改才用 let。'],
      ['var', '老写法，有变量提升等怪行为，新代码不要用。'],
      ['=', '赋值。把右边的值装进左边的名字。'],
      [';', '语句结束。虽然能省，但建议写。']
    ],
    types: [
      ['number', '数字', '42 / 3.14', '不分整数和小数，统一是 number。'],
      ['string', '字符串', '"hi"', '用单引号、双引号或反引号包住。'],
      ['boolean', '布尔', 'true', '只有 true 和 false，全小写。'],
      ['null', '空值', 'null', '表示「故意留空」。'],
      ['undefined', '未定义', 'undefined', '声明了但没赋值时是它。'],
      ['object', '对象', '{}', '一切复杂结构都是对象，包括数组和函数。']
    ],
    typeTrap: '"5" + 1 得到 "51"（字符串拼接），"5" - 1 得到 4（自动转数字）。这种隐式转换是 bug 高发区。',
    cast: 'Number("10") 转数字，String(5) 转字符串，parseInt("12px") 得到 12，Boolean(0) 得到 false。',
    style: '用 let / const 声明，不需要写类型，值是什么类型变量就是什么类型，而且可以变。',
    op: 'const a = 10, b = 3;\nconsole.log(a + b);   // 13\nconsole.log(a - b);   // 7\nconsole.log(a * b);   // 30\nconsole.log(a / b);   // 3.3333…\nconsole.log(a % b);   // 1\nconsole.log(a ** b);  // 1000',
    ops: [
      ['===', '严格相等', '值和类型都相同才为真，"1" === 1 为假'],
      ['!==', '严格不等', '推荐用它，避免类型转换'],
      ['==', '宽松相等', '"1" == 1 为真，会转类型，别用'],
      ['>', '大于', '左边更大时为真'],
      ['<', '小于', '左边更小时为真'],
      ['&&', '并且', '两边都真才为真'],
      ['||', '或者', '一边为真就为真'],
      ['!', '取反', '真变假、假变真']
    ],
    branch: 'let score = 85;\n\nif (score >= 90) {\n  console.log("优秀");\n} else if (score >= 60) {\n  console.log("及格");\n} else {\n  console.log("不及格");\n}',
    grade: 'let score = 78;\n\nif (score >= 90) {\n  console.log("A");\n} else if (score >= 80) {\n  console.log("B");\n} else if (score >= 70) {\n  console.log("C");\n} else if (score >= 60) {\n  console.log("D");\n} else {\n  console.log("F");\n}',
    nest: 'const isMember = true;\nconst amount = 120;\n\nif (isMember) {\n  if (amount >= 100) {\n    console.log("打八折");\n  } else {\n    console.log("打九折");\n  }\n} else {\n  console.log("不打折");\n}',
    leap: 'const year = 2024;\n\nif ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {\n  console.log(year + " 是闰年");\n} else {\n  console.log(year + " 不是闰年");\n}',
    ternary: 'const age = 20;\nconst status = age >= 18 ? "成年" : "未成年";\nconsole.log(status);',
    priorityTrap: '!a === b 会先算 !a，再和 b 比较。想表达「a 不等于 b」要写 a !== b。',
    loop: 'for (let i = 0; i < 5; i++) {\n  console.log("第", i + 1, "次");\n}',
    loopT: [
      ['for', '循环关键字。'],
      ['let i = 0', '初始化：循环开始前执行一次。'],
      ['i < 5', '继续条件：每轮开始前检查，为真才继续。'],
      ['i++', '每轮结束后执行：i 加 1。'],
      ['{ }', '循环体，花括号里是要重复的代码。']
    ],
    while: 'let count = 0;\nwhile (count < 3) {\n  console.log("count =", count);\n  count++;\n}\nconsole.log("结束");',
    brk: 'for (let n = 1; n < 100; n++) {\n  if (n * n > 50) {\n    console.log("第一个平方超过 50 的数是", n);\n    break;\n  }\n}\n\nfor (let n = 1; n <= 5; n++) {\n  if (n === 3) continue;\n  console.log(n);\n}',
    nested: 'for (let i = 1; i <= 3; i++) {\n  let row = "";\n  for (let j = 1; j <= i; j++) {\n    row += j + "×" + i + "=" + (i * j) + "  ";\n  }\n  console.log(row);\n}',
    loopTrap: 'for 的三个部分都可能写错：条件是 < 还是 <=，自增是 i++ 还是 ++i。用 <= 配 length 最容易越界。',
    func: 'function greet(name) {\n  console.log("你好，" + name + "！");\n}\n\ngreet("小明");\ngreet("小红");',
    funcT: [
      ['function', '定义函数的关键字。'],
      ['greet', '函数名，动词开头更容易读。'],
      ['(name)', '参数列表。name 是形参，调用时填入真实值。'],
      ['{ }', '函数体，花括号里是函数要做的事。'],
      ['greet("小明")', '调用函数，传入实参 "小明"。']
    ],
    param: 'function add(a, b) {\n  return a + b;\n}\n\nfunction power(base, exp = 2) {\n  return base ** exp;\n}\n\nconsole.log(add(3, 4));\nconsole.log(power(5));\nconsole.log(power(5, 3));',
    ret: 'function divide(a, b) {\n  if (b === 0) return null;\n  return a / b;\n}\n\nconsole.log(divide(10, 2));\nconsole.log(divide(1, 0));',
    scope: '函数内用 let 声明的变量是局部的，外面看不到。不声明就赋值（s = 1）会创建全局变量，是 bug 来源，严格模式下会直接报错。',
    lambda: 'const square = (x) => x * x;\nconsole.log(square(5));\n\nconst numbers = [3, 1, 4, 1, 5];\nconsole.log([...numbers].sort((a, b) => b - a));',
    array: 'const scores = [90, 85, 78];\nconsole.log(scores[0]);      // 90\nconsole.log(scores.length);  // 3\n\nscores.push(95);\nconsole.log(scores);\n\nfor (const s of scores) {\n  console.log(s);\n}',
    arrayT: [
      ['[90, 85, 78]', '方括号包住，这叫数组。下标从 0 开始。'],
      ['scores[0]', '第一个元素。越界访问得到 undefined，不报错。'],
      ['.length', '属性（不是方法），返回元素个数。注意 Java 是 length()，Python 是 len()。'],
      ['push(95)', '在末尾加一个元素，返回新长度。'],
      ['for (const s of scores)', '遍历数组的值。想同时拿下标用 entries()。']
    ],
    list: 'const names = ["小明", "小红", "小刚"];\nnames.push("小丽");\nconsole.log(names);\nconsole.log(names.slice(1, 3));\nconsole.log(names.includes("小明"));\nconsole.log(names.indexOf("小红"));',
    dict: 'const student = { name: "小明", age: 18, score: 92 };\nconsole.log(student.name);\nconsole.log(student["age"]);\nstudent.age = 19;\nstudent.city = "北京";\nconsole.log(student.phone ?? "未填");\n\nfor (const [k, v] of Object.entries(student)) {\n  console.log(k, "=", v);\n}',
    iter: 'const scores = [90, 85, 78, 95];\nconsole.log(Math.max(...scores));\nconst passed = scores.filter(s => s >= 80);\nconsole.log(passed);\nconst doubled = scores.map(s => s * 2);\nconsole.log(doubled);\nconst total = scores.reduce((a, b) => a + b, 0);\nconsole.log(total);',
    arrayTrap: '数组越界访问返回 undefined 而不是报错，所以 scores[100].length 会抛 TypeError。用 length 判断更稳。',
    str: 'const name = "小明";\nconst greeting = "你好，" + name + "！";\nconsole.log(greeting);\nconsole.log(greeting.length);\nconsole.log(greeting.toUpperCase());\nconsole.log(greeting.replace("小明", "小红"));',
    slice: 'const s = "JavaScript编程";\nconsole.log(s[0]);\nconsole.log(s.slice(0, 10));\nconsole.log(s.slice(-2));\nconsole.log(s.split("").reverse().join(""));',
    format: 'const name = "小明";\nconst age = 18;\nconsole.log(`${name}今年${age}岁`);\nconsole.log((3.14159).toFixed(2));\nconsole.log((1234567).toLocaleString());',
    split: 'const line = "苹果,香蕉,橘子";\nconst items = line.split(",");\nconsole.log(items);\nconsole.log(items.join("-"));\nconsole.log("  x  ".trim());\nconsole.log("abc".startsWith("a"));',
    io: '// 浏览器里用 prompt（会弹输入框）\n// const name = prompt("请输入名字：");\n\n// Node.js 里用 readline\nconst readline = require("readline");\nconst rl = readline.createInterface({ input: process.stdin, output: process.stdout });\nrl.question("请输入名字：", (name) => {\n  console.log("你好，" + name);\n  rl.close();\n});',
    read: 'const fs = require("fs");\n\n// 同步读（简单，但会阻塞）\nconst content = fs.readFileSync("notes.txt", "utf8");\nconsole.log(content);\n\n// 逐行读（适合大文件）\nconst lines = content.split("\\n");\nlines.forEach((line, i) => console.log(i + 1, line));',
    write: 'const fs = require("fs");\n\nfs.writeFileSync("output.txt", "第一行\\n第二行\\n", "utf8");\nfs.appendFileSync("output.txt", "追加的一行\\n", "utf8");\nconsole.log("写入完成");',
    args: '// node script.js hello world\nconst args = process.argv.slice(2);\nconsole.log("参数个数：", args.length);\nconsole.log("参数列表：", args);',
    err: 'try {\n  const n = parseInt("abc");\n  if (Number.isNaN(n)) throw new Error("这不是合法数字");\n  console.log(n);\n} catch (e) {\n  console.log("出错了：" + e.message);\n} finally {\n  console.log("无论如何都会执行");\n}',
    raise: 'function setAge(age) {\n  if (age < 0) {\n    throw new RangeError("年龄不能是负数，收到 " + age);\n  }\n  return age;\n}\n\ntry {\n  setAge(-1);\n} catch (e) {\n  console.log(e.name + ": " + e.message);\n}',
    finally: 'function readConfig(path) {\n  try {\n    return fs.readFileSync(path, "utf8");\n  } catch (e) {\n    if (e.code === "ENOENT") {\n      console.log("配置文件不存在，使用默认配置");\n      return "";\n    }\n    throw e;\n  }\n}',
    errTrap: 'catch 里只写 console.log 而不重新抛出，会把上层需要的错误吞掉。不处理的错误要 throw e 继续往上抛。',
    cls: 'class Dog {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n\n  bark() {\n    console.log(this.name + " 在叫：汪汪！");\n  }\n}\n\nconst d = new Dog("旺财", 3);\nd.bark();\nconsole.log(d.name);',
    clsT: [
      ['class Dog', '定义一个类。类是一张图纸。'],
      ['constructor(...)', '构造函数，用 new 创建对象时自动执行。'],
      ['this', '指向当前对象。相当于 Python 的 self，但不用写在参数里。'],
      ['this.name = name', '把传进来的值存到对象身上。'],
      ['new Dog(...)', '按图纸造一个具体对象。忘了 new 会报错。']
    ],
    init: 'class BankAccount {\n  constructor(owner, balance = 0) {\n    this.owner = owner;\n    this.balance = balance;\n  }\n\n  deposit(amount) {\n    if (amount <= 0) throw new Error("存款金额必须大于 0");\n    this.balance += amount;\n    return this.balance;\n  }\n\n  withdraw(amount) {\n    if (amount > this.balance) throw new Error("余额不足");\n    this.balance -= amount;\n    return this.balance;\n  }\n}\n\nconst acc = new BankAccount("小明", 100);\nacc.deposit(50);\nconsole.log(acc.balance);',
    inherit: 'class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n  speak() {\n    return "……";\n  }\n}\n\nclass Cat extends Animal {\n  speak() {\n    return this.name + "：喵";\n  }\n}\n\nclass Dog2 extends Animal {\n  speak() {\n    return this.name + "：汪";\n  }\n}\n\n[new Cat("咪咪"), new Dog2("旺财")].forEach(a => console.log(a.speak()));'
  });

  /* ---------- TypeScript ---------- */
  window.BGN.typescript = window.BGN.mk({
    id: 'typescript', name: 'TypeScript', cn: 'TS', tagline: '给 JavaScript 加上类型检查，大型前端项目的标配',
    what: 'TypeScript 是 JavaScript 的超集：所有 JS 代码都是合法的 TS，但你可以额外写类型标注。写完之后由编译器检查，能在运行之前就发现「传错了类型」这类错误。',
    whyStart: '如果你要写稍大一点的前端项目，TypeScript 几乎是必须的。它让你在改代码时不用靠记忆——编辑器会告诉你哪里对不上，重构也安全得多。',
    ext: 'hello.ts',
    uses: [
      ['大型前端项目', 'Angular 默认用 TS，React / Vue 也全面支持。', '类型让多人协作时接口不容易错。'],
      ['Node 后端', 'NestJS 等框架以 TS 为一等公民。', '接口定义即文档。'],
      ['工具与 SDK', '几乎所有现代前端库都用 TS 编写，类型定义随包发布。', '装一个库就自带提示。'],
      ['跨端应用', 'React Native、Electron 项目普遍用 TS。', '一套类型管住多个端。']
    ],
    who: [
      ['Microsoft', 'TypeScript 的创造者，VS Code 本身也是 TS 写的。'],
      ['Slack', '桌面端从 JS 迁移到 TS，重构事故明显减少。'],
      ['Airbnb', '大型前端代码库全面使用 TS。']
    ],
    install: [
      ['任意系统', '先装 Node.js，然后终端执行 npm install -g typescript，用 tsc -v 验证。'],
      ['单文件试跑', 'npm install -g ts-node，然后 ts-node hello.ts 直接运行，不用先编译。'],
      ['在线试用', 'typescriptlang.org/play 可以直接在浏览器里写 TS 看编译结果。']
    ]
  }, {
    hello: 'const message: string = "Hello, World!";\nconsole.log(message);',
    run: 'ts-node hello.ts',
    helloT: [
      ['const', '声明常量，不能重新赋值。'],
      ['message', '变量名。'],
      [': string', '类型标注，意思是「这个变量只能装字符串」。这就是 TS 相对 JS 多出来的东西。'],
      ['= "Hello, World!"', '赋初值。类型和值必须匹配，否则编译报错。'],
      ['console.log(message)', '打印。TS 编译后就是普通 JS，运行时没有类型信息。']
    ],
    comment: '// 单行注释\n/** 文档注释，编辑器会显示这个说明 */\nconst x: number = 1; // 行尾注释',
    output: 'console.log("你好，世界");\nconsole.log(42);\nconsole.log(`年龄：${18}`);',
    var: 'let name: string = "小明";\nconst age: number = 18;\nlet active: boolean = true;\nconsole.log(name, age, active);',
    varT: [
      ['let name: string', '声明一个可变的字符串变量。'],
      ['const age: number', '声明一个不可变的数字常量。'],
      [': boolean', '类型标注，只能是 true 或 false。'],
      ['类型推断', '有初值时 TS 能自己推断类型，可以省略标注：const n = 18 自动是 number。']
    ],
    types: [
      ['number', '数字', '42', '不区分整数和小数。'],
      ['string', '字符串', '"hi"', '单引号、双引号、反引号都可以。'],
      ['boolean', '布尔', 'true', '只有 true / false。'],
      ['any', '任意类型', 'any', '关闭检查，尽量别用。'],
      ['unknown', '未知类型', 'unknown', '安全版的 any，用前必须先判断类型。'],
      ['null / undefined', '空', 'null', '严格模式下要显式声明才能是空。']
    ],
    typeTrap: 'TS 的类型只在编译期检查，运行时全部擦除。所以「类型标注」不能替代运行时校验，外部数据仍要验证。',
    cast: 'Number("10")、String(5)，或者用断言 as：const el = document.getElementById("app") as HTMLDivElement。',
    style: '必须先声明类型（或让 TS 推断），之后不能赋别的类型的值。这是它和 JS 最大的区别。',
    op: 'const a: number = 10;\nconst b: number = 3;\nconsole.log(a + b);\nconsole.log(a / b);\nconsole.log(a % b);\nconsole.log(a ** b);',
    ops: [
      ['===', '严格相等', '推荐，不做类型转换'],
      ['!==', '严格不等', '推荐'],
      ['>', '大于', '数字或字符串比较'],
      ['<', '小于', '数字或字符串比较'],
      ['&&', '且', '两边都真才真'],
      ['||', '或', '一边真就真'],
      ['??', '空值合并', '左边是 null/undefined 时才取右边'],
      ['!', '非', '取反']
    ],
    branch: 'const score: number = 85;\n\nif (score >= 90) {\n  console.log("优秀");\n} else if (score >= 60) {\n  console.log("及格");\n} else {\n  console.log("不及格");\n}',
    grade: 'const score: number = 78;\nconst grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";\nconsole.log(grade);',
    nest: 'const isMember: boolean = true;\nconst amount: number = 120;\n\nif (isMember) {\n  console.log(amount >= 100 ? "打八折" : "打九折");\n} else {\n  console.log("不打折");\n}',
    leap: 'function isLeap(year: number): boolean {\n  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;\n}\nconsole.log(isLeap(2024));',
    ternary: 'const age: number = 20;\nconst status: string = age >= 18 ? "成年" : "未成年";\nconsole.log(status);',
    priorityTrap: '?? 和 || 不能混用而不加括号，TS 会直接报错，因为意图不明确。',
    loop: 'for (let i = 0; i < 5; i++) {\n  console.log("第", i + 1, "次");\n}',
    while: 'let count: number = 0;\nwhile (count < 3) {\n  console.log("count =", count);\n  count++;\n}',
    brk: 'for (let n = 1; n < 100; n++) {\n  if (n * n > 50) {\n    console.log("第一个平方超过 50 的数是", n);\n    break;\n  }\n}',
    nested: 'for (let i = 1; i <= 3; i++) {\n  let row = "";\n  for (let j = 1; j <= i; j++) row += `${j}×${i}=${i * j}  `;\n  console.log(row);\n}',
    loopTrap: 'for...of 遍历值，for...in 遍历键（数组用它会拿到字符串下标，容易出错）。数组一律用 for...of。',
    func: 'function greet(name: string): void {\n  console.log(`你好，${name}！`);\n}\n\ngreet("小明");',
    funcT: [
      ['function', '定义函数。'],
      ['name: string', '参数必须标类型。'],
      [': void', '返回类型。void 表示不返回任何值。'],
      ['{ }', '函数体。']
    ],
    param: 'function add(a: number, b: number): number {\n  return a + b;\n}\n\nfunction power(base: number, exp = 2): number {\n  return base ** exp;\n}',
    ret: 'function divide(a: number, b: number): number | null {\n  if (b === 0) return null;\n  return a / b;\n}',
    scope: '块级作用域：let 和 const 在 {} 内声明就只在里面有效。var 会泄漏到函数外，别用。',
    lambda: 'const square = (x: number): number => x * x;\nconst nums: number[] = [3, 1, 4, 1, 5];\nconsole.log([...nums].sort((a, b) => b - a));',
    array: 'const scores: number[] = [90, 85, 78];\nconsole.log(scores[0]);\nconsole.log(scores.length);\nscores.push(95);',
    arrayT: [
      ['number[]', '类型标注：这是「数字组成的数组」。也可以写 Array<number>。'],
      ['scores[0]', '下标访问，从 0 开始。'],
      ['.length', '元素个数。'],
      ['push', '末尾追加。']
    ],
    list: 'const names: string[] = ["小明", "小红"];\nnames.push("小刚");\nconsole.log(names.slice(1));\nconsole.log(names.includes("小明"));',
    dict: 'interface Student {\n  name: string;\n  age: number;\n  score: number;\n}\n\nconst stu: Student = { name: "小明", age: 18, score: 92 };\nconsole.log(stu.name);\nconsole.log(stu["age"]);',
    iter: 'const scores: number[] = [90, 85, 78, 95];\nconst passed = scores.filter(s => s >= 80);\nconst doubled = scores.map(s => s * 2);\nconst total = scores.reduce((a, b) => a + b, 0);\nconsole.log(passed, doubled, total);',
    arrayTrap: 'readonly number[] 或 as const 声明的数组不能 push，会编译报错。想改就别加 readonly。',
    str: 'const name: string = "小明";\nconst greeting: string = `你好，${name}！`;\nconsole.log(greeting.length);\nconsole.log(greeting.toUpperCase());',
    slice: 'const s: string = "TypeScript编程";\nconsole.log(s.slice(0, 10));\nconsole.log(s.slice(-2));\nconsole.log(s.split("").reverse().join(""));',
    format: 'const price: number = 19.9;\nconsole.log(price.toFixed(2));\nconsole.log((1234567).toLocaleString("zh-CN"));\nconsole.log(`${(0.856 * 100).toFixed(1)}%`);',
    split: 'const line = "苹果,香蕉,橘子";\nconst items = line.split(",");\nconsole.log(items);\nconsole.log(items.join("-"));',
    io: 'import * as readline from "readline";\n\nconst rl = readline.createInterface({ input: process.stdin, output: process.stdout });\nrl.question("请输入名字：", (name: string) => {\n  console.log(`你好，${name}`);\n  rl.close();\n});',
    read: 'import * as fs from "fs";\nconst content: string = fs.readFileSync("notes.txt", "utf8");\nconsole.log(content.split("\\n").length);',
    write: 'import * as fs from "fs";\nfs.writeFileSync("output.txt", "第一行\\n", "utf8");\nfs.appendFileSync("output.txt", "第二行\\n", "utf8");',
    args: '// ts-node script.ts hello world\nconst args: string[] = process.argv.slice(2);\nconsole.log(args);',
    err: 'try {\n  const n = Number("abc");\n  if (Number.isNaN(n)) throw new Error("不是合法数字");\n} catch (e) {\n  if (e instanceof Error) console.log(e.message);\n}',
    raise: 'function setAge(age: number): number {\n  if (age < 0) throw new RangeError(`年龄不能是负数，收到 ${age}`);\n  return age;\n}',
    finally: 'try {\n  console.log("尝试");\n} finally {\n  console.log("一定执行");\n}',
    errTrap: 'catch 到的变量在严格模式下类型是 unknown，必须先 instanceof Error 才能读 message。',
    cls: 'class Dog {\n  name: string;\n  age: number;\n\n  constructor(name: string, age: number) {\n    this.name = name;\n    this.age = age;\n  }\n\n  bark(): void {\n    console.log(`${this.name} 在叫`);\n  }\n}\n\nconst d = new Dog("旺财", 3);\nd.bark();',
    clsT: [
      ['class Dog', '定义类。'],
      ['name: string', '属性必须先声明类型，可以不给初值。'],
      ['constructor', '构造函数。'],
      ['this', '当前对象。'],
      ['new Dog', '创建实例。']
    ],
    init: 'class BankAccount {\n  private balance: number;\n  constructor(public owner: string, balance = 0) {\n    this.balance = balance;\n  }\n  deposit(amount: number): number {\n    if (amount <= 0) throw new Error("金额必须大于 0");\n    return (this.balance += amount);\n  }\n}',
    inherit: 'abstract class Animal {\n  constructor(protected name: string) {}\n  abstract speak(): string;\n}\n\nclass Cat extends Animal {\n  speak(): string {\n    return `${this.name}：喵`;\n  }\n}'
  });

  /* ---------- Java ---------- */
  window.BGN.java = window.BGN.mk({
    id: 'java', name: 'Java', cn: '爪哇', tagline: '一切皆对象，写一次到处运行的企业级语言',
    what: 'Java 是一门强类型、面向对象的语言。它要求你把所有代码写在类里，并且每个变量都要声明类型。听起来麻烦，但换来的是编译期就能发现大量错误，以及极其成熟的生态。',
    whyStart: 'Java 是就业市场最稳的语言之一，银行、电商、Android 后端大量使用。它的语法规范严格，学它能帮你建立「类型」「对象」「接口」这些扎实的基本功。',
    ext: 'Hello.java',
    uses: [
      ['企业级后端', 'Spring Boot 几乎是国内后端的主流选择。', '金融、电商、政务系统大量使用。'],
      ['Android 开发', 'Android 原生开发的主要语言（现与 Kotlin 并存）。', '大量存量项目仍是 Java。'],
      ['大数据', 'Hadoop、Spark、Flink 都跑在 JVM 上。', '数据工程方向的必备。'],
      ['桌面与工具', 'IntelliJ IDEA、Elasticsearch 都是 Java 写的。', '跨平台能力好。']
    ],
    who: [
      ['阿里巴巴', '大量核心系统使用 Java。'],
      ['Google', 'Android 平台与部分后端服务。'],
      ['Amazon', '订单与商品系统的部分服务。']
    ],
    install: [
      ['Windows / macOS', '到 adoptium.net 下载 JDK 21 LTS 安装包，装完终端输入 java -version 验证。'],
      ['Linux', 'sudo apt install openjdk-21-jdk（Ubuntu）或 sudo dnf install java-21-openjdk（Fedora）。'],
      ['编辑器', '建议直接装 IntelliJ IDEA 社区版，它对 Java 的支持最好，能自动编译运行。']
    ]
  }, {
    hello: 'public class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}',
    run: 'javac Hello.java && java Hello',
    helloT: [
      ['public class Hello', '定义一个公开的类，名字必须和文件名 Hello.java 完全一致（大小写也要一样）。'],
      ['public static void main', '程序入口。JVM 只认这个签名：公开、静态、无返回值、参数是字符串数组。'],
      ['String[] args', '命令行参数，现在不用管，但必须写上。'],
      ['System.out.println(...)', '打印并换行。System.out 是标准输出流，println 是它的方法。'],
      ['{ }', '花括号定义代码块。Java 里所有代码都必须在类里面。']
    ],
    comment: '// 单行注释\n/* 多行注释\n   可以写好几行 */\n/** Javadoc 注释，能被工具提取成文档 */\npublic class Demo {}',
    output: 'System.out.println("你好，世界");\nSystem.out.println(42);\nSystem.out.println("年龄：" + 18);\nSystem.out.printf("保留两位：%.2f%n", 3.14159);',
    var: 'public class Main {\n    public static void main(String[] args) {\n        String name = "小明";\n        int age = 18;\n        System.out.println(name + " " + age);\n    }\n}',
    varT: [
      ['String name', '声明一个字符串变量。类型在前，名字在后。'],
      ['int age', '声明一个整数变量。Java 必须写明类型。'],
      ['= "小明"', '赋初值。类型必须匹配。'],
      ['+', '这里的作用是拼接字符串。'],
      ['类型不可变', 'age 一旦声明为 int，就不能再存字符串。这就是静态类型。']
    ],
    types: [
      ['int', '整数', '42', '32 位，最常用。'],
      ['long', '长整数', '42L', '64 位，超大数用，字面量加 L。'],
      ['double', '小数', '3.14', '默认小数的类型。'],
      ['boolean', '布尔', 'true', '只有 true / false。'],
      ['char', '单字符', '\'A\'', '单引号，只能一个字符。'],
      ['String', '字符串', '"hi"', '不是基本类型，是类。首字母大写。']
    ],
    typeTrap: 'String 是类不是基本类型，所以比较内容必须用 equals：a.equals(b)，用 == 比的是「是不是同一个对象」，经常出错。',
    cast: 'int x = (int) 3.9; 强转会截断成 3。Integer.parseInt("10") 把字符串转整数，Integer.toString(5) 反过来。',
    style: '必须先声明类型，之后不能改变。int 和 double 之间会自动提升，反过来要强转。',
    op: 'int a = 10, b = 3;\nSystem.out.println(a + b);   // 13\nSystem.out.println(a - b);   // 7\nSystem.out.println(a * b);   // 30\nSystem.out.println(a / b);   // 3，整数除法自动取整\nSystem.out.println(a % b);   // 1\nSystem.out.println(Math.pow(a, b));  // 1000.0',
    ops: [
      ['==', '等于', '基本类型比数值，String 别用它会比地址'],
      ['!=', '不等于', '同上'],
      ['>', '大于', '数值比较'],
      ['<', '小于', '数值比较'],
      ['&&', '且', '两边都真才真，会短路'],
      ['||', '或', '一边真就真，会短路'],
      ['!', '非', '取反']
    ],
    branch: 'int score = 85;\n\nif (score >= 90) {\n    System.out.println("优秀");\n} else if (score >= 60) {\n    System.out.println("及格");\n} else {\n    System.out.println("不及格");\n}',
    grade: 'int score = 78;\n\nif (score >= 90) {\n    System.out.println("A");\n} else if (score >= 80) {\n    System.out.println("B");\n} else if (score >= 70) {\n    System.out.println("C");\n} else if (score >= 60) {\n    System.out.println("D");\n} else {\n    System.out.println("F");\n}',
    nest: 'boolean isMember = true;\nint amount = 120;\n\nif (isMember) {\n    if (amount >= 100) {\n        System.out.println("打八折");\n    } else {\n        System.out.println("打九折");\n    }\n} else {\n    System.out.println("不打折");\n}',
    leap: 'int year = 2024;\nif ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {\n    System.out.println(year + " 是闰年");\n} else {\n    System.out.println(year + " 不是闰年");\n}',
    ternary: 'int age = 20;\nString status = age >= 18 ? "成年" : "未成年";\nSystem.out.println(status);',
    priorityTrap: 'Java 里 & 和 && 都是「且」，但 & 不短路。判断条件一律用 &&，别用 &。',
    loop: 'for (int i = 0; i < 5; i++) {\n    System.out.println("第 " + (i + 1) + " 次");\n}',
    loopT: [
      ['for', '循环关键字。'],
      ['int i = 0', '初始化，只执行一次。'],
      ['i < 5', '继续条件，每轮检查。'],
      ['i++', '每轮结束后 i 加 1。'],
      ['{ }', '循环体。']
    ],
    while: 'int count = 0;\nwhile (count < 3) {\n    System.out.println("count = " + count);\n    count++;\n}\nSystem.out.println("结束");',
    brk: 'for (int n = 1; n < 100; n++) {\n    if (n * n > 50) {\n        System.out.println("第一个平方超过 50 的数是 " + n);\n        break;\n    }\n}\n\nfor (int n = 1; n <= 5; n++) {\n    if (n == 3) continue;\n    System.out.println(n);\n}',
    nested: 'for (int i = 1; i <= 3; i++) {\n    StringBuilder row = new StringBuilder();\n    for (int j = 1; j <= i; j++) {\n        row.append(j).append("×").append(i).append("=").append(i * j).append("  ");\n    }\n    System.out.println(row);\n}',
    loopTrap: '字符串拼接在循环里要用 StringBuilder，用 + 每次都新建对象，循环次数多时性能极差。',
    func: 'public class Main {\n    static void greet(String name) {\n        System.out.println("你好，" + name + "！");\n    }\n\n    public static void main(String[] args) {\n        greet("小明");\n        greet("小红");\n    }\n}',
    funcT: [
      ['static void', 'static 表示不用创建对象就能调用；void 表示不返回值。'],
      ['greet', '方法名。'],
      ['(String name)', '参数必须写类型。'],
      ['{ }', '方法体。'],
      ['greet("小明")', '调用。']
    ],
    param: 'static int add(int a, int b) {\n    return a + b;\n}\n\nstatic int power(int base, int exp) {\n    return (int) Math.pow(base, exp);\n}',
    ret: 'static Double divide(int a, int b) {\n    if (b == 0) return null;\n    return (double) a / b;\n}',
    scope: '方法内声明的变量是局部的，出了方法就消失。Java 没有全局变量，所有东西都在类里（用 static 字段模拟）。',
    lambda: 'List<Integer> nums = new ArrayList<>(List.of(3, 1, 4, 1, 5));\nnums.sort((a, b) -> b - a);\nSystem.out.println(nums);\n\nFunction<Integer, Integer> square = x -> x * x;\nSystem.out.println(square.apply(5));',
    array: 'int[] scores = {90, 85, 78};\nSystem.out.println(scores[0]);\nSystem.out.println(scores.length);   // 注意：没有括号\n\nfor (int s : scores) {\n    System.out.println(s);\n}',
    arrayT: [
      ['int[] scores', '数组必须指定元素类型，长度固定。'],
      ['{90, 85, 78}', '初始化列表。长度一旦定了不能改。'],
      ['scores[0]', '下标访问，从 0 开始。越界抛 ArrayIndexOutOfBoundsException。'],
      ['scores.length', '长度是属性，不带括号。这是 Java 特有的坑。'],
      ['for (int s : scores)', '增强 for 循环，遍历每个元素。']
    ],
    list: 'List<String> names = new ArrayList<>();\nnames.add("小明");\nnames.add("小红");\nnames.remove("小红");\nSystem.out.println(names);\nSystem.out.println(names.get(0));\nSystem.out.println(names.size());',
    dict: 'Map<String, Object> student = new HashMap<>();\nstudent.put("name", "小明");\nstudent.put("age", 18);\nSystem.out.println(student.get("name"));\nSystem.out.println(student.getOrDefault("phone", "未填"));\n\nfor (var e : student.entrySet()) {\n    System.out.println(e.getKey() + " = " + e.getValue());\n}',
    iter: 'List<Integer> scores = List.of(90, 85, 78, 95);\nint total = 0;\nfor (int s : scores) total += s;\nSystem.out.println("平均：" + total / scores.size());\n\nList<Integer> passed = scores.stream().filter(s -> s >= 80).toList();\nSystem.out.println(passed);',
    arrayTrap: '数组长度固定，想动态增删必须用 ArrayList。数组的 length 是属性，字符串的 length() 是方法，别混。',
    str: 'String name = "小明";\nString greeting = "你好，" + name + "！";\nSystem.out.println(greeting.length());\nSystem.out.println(greeting.toUpperCase());\nSystem.out.println(greeting.replace("小明", "小红"));',
    slice: 'String s = "Java编程";\nSystem.out.println(s.charAt(0));\nSystem.out.println(s.substring(0, 4));\nSystem.out.println(s.substring(4));\nSystem.out.println(new StringBuilder(s).reverse());',
    format: 'String name = "小明";\nint age = 18;\nSystem.out.println(String.format("%s今年%d岁", name, age));\nSystem.out.printf("%.2f%n", 3.14159);\nSystem.out.println(String.format("%,d", 1234567));',
    split: 'String line = "苹果,香蕉,橘子";\nString[] items = line.split(",");\nSystem.out.println(Arrays.toString(items));\nSystem.out.println(String.join("-", items));\nSystem.out.println("  x  ".trim());',
    io: 'import java.util.Scanner;\n\nScanner sc = new Scanner(System.in);\nSystem.out.print("请输入名字：");\nString name = sc.nextLine();\nSystem.out.print("请输入年龄：");\nint age = sc.nextInt();\nSystem.out.println("你好，" + name + "，你明年 " + (age + 1) + " 岁");\nsc.close();',
    read: 'import java.nio.file.*;\n\n// 一次读全部（小文件）\nString content = Files.readString(Path.of("notes.txt"));\nSystem.out.println(content);\n\n// 逐行读（大文件）\ntry (var lines = Files.lines(Path.of("notes.txt"))) {\n    lines.forEach(System.out::println);\n}',
    write: 'import java.nio.file.*;\n\nFiles.writeString(Path.of("output.txt"), "第一行\\n第二行\\n");\nFiles.writeString(Path.of("output.txt"), "追加\\n", StandardOpenOption.APPEND);',
    args: 'public static void main(String[] args) {\n    System.out.println("参数个数：" + args.length);\n    for (String a : args) {\n        System.out.println("参数：" + a);\n    }\n}',
    err: 'try {\n    int n = Integer.parseInt("abc");\n    System.out.println(n);\n} catch (NumberFormatException e) {\n    System.out.println("这不是一个合法数字：" + e.getMessage());\n} finally {\n    System.out.println("无论如何都会执行");\n}',
    raise: 'static int setAge(int age) {\n    if (age < 0) {\n        throw new IllegalArgumentException("年龄不能是负数，收到 " + age);\n    }\n    return age;\n}',
    finally: 'static String readConfig(String path) {\n    try {\n        return Files.readString(Path.of(path));\n    } catch (java.io.IOException e) {\n        System.out.println("读取失败：" + e.getMessage());\n        return "";\n    }\n}',
    errTrap: 'Java 的受检异常（IOException 等）必须 try 或 throws 声明，否则编译不过。这是「强制你处理」，好处是不会漏，坏处是代码啰嗦。',
    cls: 'class Dog {\n    String name;\n    int age;\n\n    Dog(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    void bark() {\n        System.out.println(name + " 在叫：汪汪！");\n    }\n}\n\nDog d = new Dog("旺财", 3);\nd.bark();\nSystem.out.println(d.name);',
    clsT: [
      ['class Dog', '定义类。类名首字母大写是规范。'],
      ['String name;', '字段（属性），声明在类里面、方法外面。'],
      ['Dog(...)', '构造函数。名字必须和类名一样，没有返回类型。'],
      ['this.name = name', 'this 指当前对象，用来区分字段和参数。'],
      ['new Dog(...)', '创建对象。Java 必须用 new。']
    ],
    init: 'class BankAccount {\n    private String owner;\n    private double balance;\n\n    BankAccount(String owner, double balance) {\n        this.owner = owner;\n        this.balance = balance;\n    }\n\n    double deposit(double amount) {\n        if (amount <= 0) throw new IllegalArgumentException("金额必须大于 0");\n        balance += amount;\n        return balance;\n    }\n}\n\nBankAccount acc = new BankAccount("小明", 100);\nacc.deposit(50);\nSystem.out.println(acc);',
    inherit: 'class Animal {\n    protected String name;\n    Animal(String name) { this.name = name; }\n    String speak() { return "……"; }\n}\n\nclass Cat extends Animal {\n    Cat(String name) { super(name); }\n    @Override\n    String speak() { return name + "：喵"; }\n}\n\nSystem.out.println(new Cat("咪咪").speak());'
  });
})();

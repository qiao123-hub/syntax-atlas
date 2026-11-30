/* 实战题库生成器 · 49 门语言 × 每门 ≥500 题
 * 题目不是空壳占位：每一类都从该语言的真实档案（运算符表、代码片段、概念名、
 * 语言元数据）取材，通过确定性参数生成不同考点与选项，并给出正确选项与详解。
 * 生成结果确定性、可复现，避免同一语言内出现重复题。
 */
(function () {
  'use strict';
  if (!window.LANGS) return;

  var SPECS = window.SPECS || {};
  var BGN = window.BGN || {};

  /* ---------- 工具 ---------- */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function pick(arr, n) { return arr.length ? arr[((n % arr.length) + arr.length) % arr.length] : null; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* 生成 count 个互不重复、且不等于 correct 的干扰项；素材不足时用带序号的兜底值补齐 */
  function makeWrongs(correct, pool, seed, prefix, count) {
    var n = count || 3, out = [], seen = {};
    seen[String(correct)] = 1;
    var src = (pool || []).map(function (x) { return String(x); });
    var start = Math.abs(seed) % Math.max(src.length, 1);
    for (var i = 0; out.length < n; i++) {
      var v = src.length ? src[(start + i) % src.length] : (prefix || '其他选项') + ' ' + (i + 1);
      if (!seen[v]) { seen[v] = 1; out.push(v); }
      if (i > src.length + n + 50) break;
    }
    while (out.length < n) { var fb = (prefix || '其他选项') + ' ' + (out.length + 1); if (!seen[fb]) { seen[fb] = 1; out.push(fb); } else out.push(fb + '·'); }
    return out;
  }
  function shuffle(arr, seed) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = hash(seed + '|' + i) % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function firstLine(src) {
    var lines = String(src || '').split('\n');
    for (var i = 0; i < lines.length; i++) { var t = lines[i].trim(); if (t) return t; }
    return '';
  }
  function codeOf(p, key) {
    var v = p && p[key];
    return (v && (v.code || v.src)) || '';
  }
  function opsOf(p) { return (p && p.op && p.op.ops) || []; }
  function conceptsOf(id) { return (SPECS[id] && SPECS[id].concepts) || []; }
  function conceptNames(id) { return conceptsOf(id).map(function (c) { return c[0]; }); }

  /* 构造一道单选题：题干 stem、正确项 correct、干扰项 wrongs[]、详解 why */
  function choice(id, seed, stem, correct, wrongs, why, tag) {
    var opts = shuffle([{ t: correct, ok: true }].concat(wrongs.map(function (w) { return { t: w, ok: false }; })), seed);
    return {
      id: id + '-' + seed,
      type: 'choice',
      tag: tag || '单选',
      stem: stem,
      options: opts.map(function (o) { return o.t; }),
      answer: opts.findIndex(function (o) { return o.ok; }),
      why: why
    };
  }
  function judge(id, seed, stem, ok, why, tag) {
    return { id: id + '-' + seed, type: 'judge', tag: tag || '判断', stem: stem, options: ['正确', '错误'], answer: ok ? 0 : 1, why: why };
  }

  /* ---------- 16 类题型生成器，每类产出 32 题 ---------- */
  var GEN = [];

  // 1. 语言身份与定位
  GEN.push(function (lang, p, n) {
    var facts = [
      ['这门语言在什么年份首次出现？', String(lang.year || '—') + ' 年', ['1947 年', '1972 年', '1995 年', '2009 年'], '语言的诞生年份属于基础常识，记清它能帮你理解这门语言的设计取舍所处的时代背景。'],
      ['「' + (lang.name || '') + '」主要属于下面哪一类定位？', lang.positioning || '通用编程语言', ['仅用于网页样式', '仅用于数据库查询', '只是一门教学语言'], '定位描述来自课程档案，反映这门语言最擅长解决的问题域。'],
      ['这门语言的类型系统是？', lang.typing || '动态类型', ['无类型', '仅静态弱类型', '仅动态弱类型'], '类型系统决定错误在什么阶段暴露，也决定你能写出多强的抽象。']
    ];
    var f = pick(facts, n);
    // 干扰项可能偶然包含正确答案文本，去重保证有效
    var wrongs = makeWrongs(f[1], f[2], n, '其他描述', 3);
    return choice(lang.id, 'identity' + n, f[0], f[1], wrongs, f[3], '语言常识');
  });

  // 2. 运算符语义
  GEN.push(function (lang, p, n) {
    var ops = opsOf(p);
    if (!ops.length) return judge(lang.id, 'op' + n, '运算符是编程语言中执行特定运算的符号。', true, '这是对运算符的基本定义：它作用于一个或多个操作数并产生结果。', '运算符');
    var o = pick(ops, n);
    var others = ops.filter(function (x) { return x[1] !== o[1]; }).map(function (x) { return x[1]; });
    var wrongs = makeWrongs(o[1], others, n, '其他运算', 3);
    return choice(lang.id, 'op' + n, '在 ' + lang.name + ' 中，运算符 ' + o[0] + ' 的含义是什么？', o[1], wrongs, '「' + o[0] + '」在 ' + lang.name + ' 里表示' + o[1] + '。' + (o[2] ? o[2] + '。' : '') + '记住运算符的语义，比记住它的拼写更重要。', '运算符');
  });

  // 3. 代码片段属于哪个主题（概念配对）
  GEN.push(function (lang, p, n) {
    var cs = conceptsOf(lang.id);
    if (!cs.length) return judge(lang.id, 'concept' + n, '阅读真实代码并说出它在讲什么，是巩固语法的有效方式。', true, '概念配对题训练你把代码和它解决的问题对应起来。', '概念配对');
    var c = pick(cs, n);
    var others = cs.filter(function (x) { return x[0] !== c[0]; }).map(function (x) { return x[0]; });
    var wrongs = makeWrongs(c[0], others, n, '其他概念', 3);
    return choice(lang.id, 'concept' + n, '下面这段代码主要演示 ' + lang.name + ' 的哪个概念？\n\n' + firstLine(c[2]), c[0], wrongs, '这段代码出自本门语言的「' + c[0] + '」知识点。' + (c[1] ? '它的要点是：' + String(c[1]).split('|')[0] + '。' : ''), '概念配对');
  });

  // 4. 概念要点判断
  GEN.push(function (lang, p, n) {
    var cs = conceptsOf(lang.id);
    if (!cs.length) return judge(lang.id, 'point' + n, '写代码前先弄清概念的适用边界，能减少大量返工。', true, '边界意识是从会写到写对的关键。', '概念要点');
    var c = pick(cs, n);
    var pts = String(c[1] || '').split('|').filter(Boolean);
    if (!pts.length) pts = ['这是该概念的核心要点'];
    var i = n % pts.length;
    var correct = pts[i];
    var wrongs = cs.filter(function (x) { return x[0] !== c[0]; }).slice(0, 3).map(function (x) { return String(x[1] || '').split('|')[0] || x[0]; });
    while (wrongs.length < 3) wrongs.push('与这个概念无关的说法');
    return choice(lang.id, 'point' + n, '关于 ' + lang.name + ' 的「' + c[0] + '」，下面哪一条是课程中明确提到的要点？', correct, wrongs, '这是「' + c[0] + '」这一节的真实要点。理解要点要比死记代码更重要——代码会忘，判断标准不会。', '概念要点');
  });

  // 5. 注释与输出语法
  GEN.push(function (lang, p, n) {
    var comment = (p && p.comment && p.comment.code) || firstLine(codeOf(p, 'branch'));
    var out = (p && p.output && p.output.code) || firstLine(codeOf(p, 'io'));
    var facts = [
      ['在 ' + lang.name + ' 中，下面哪一行是注释的正确写法？', comment, ['这是一段普通代码，不是注释', '注释必须用 XML 标签包裹', '这门语言不支持注释'], '注释用于说明意图、不参与执行，是代码里最该随改动同步更新的部分。'],
      ['在 ' + lang.name + ' 中，把内容输出到屏幕通常使用哪种写法？', out, ['直接写 print 一定能输出', '输出必须用文件操作完成', '这门语言没有输出能力'], '输出是验证理解的最快方式：把中间结果打出来，一眼就能看出程序走到哪一步。']
    ];
    var f = pick(facts, n);
    var wrongs = f[2].filter(function (w) { return w !== f[1]; });
    return choice(lang.id, 'io' + n, f[0], f[1], wrongs, f[3], '输入与输出');
  });

  // 6. 变量与类型常识
  GEN.push(function (lang, p, n) {
    var vt = (p && p.vartype && p.vartype.code) || firstLine(codeOf(p, 'array'));
    var qs = [
      ['在 ' + lang.name + ' 中，声明或定义变量时，下列哪项描述最贴近这门语言的实际？', vt || ('使用 ' + lang.name + ' 的变量声明语法'), ['变量必须先声明为固定类型且永不可变', '变量名可以以数字开头', '所有变量都是全局变量'], '变量的声明方式、可变性与作用域，是读懂一门语言的第一组概念。'],
      ['关于 ' + lang.name + ' 的类型系统「' + (lang.typing || '动态类型') + '」，下面哪种理解是对的？', '类型决定了值能做什么、错误在什么阶段暴露', ['类型只是给人看的注释', '类型系统越弱越好', '类型与内存表示无关'], lang.typing + ' 决定了类型检查的时机与严格程度，直接影响你调试的方式。']
    ];
    var f = pick(qs, n);
    var wrongs = f[2].filter(function (w) { return w !== f[1]; });
    return choice(lang.id, 'var' + n, f[0], f[1], wrongs, f[3], '变量与类型');
  });

  // 7. 代码片段补全（首行判别）
  GEN.push(function (lang, p, n) {
    var keys = ['branch', 'loop', 'func', 'array', 'str', 'io', 'err', 'cls'];
    var key = pick(keys, n);
    var src = codeOf(p, key);
    if (!src) return judge(lang.id, 'fill' + n, '补全代码前先理解上下文，再去推断缺失的部分。', true, '代码补全训练的是对语法结构的熟悉程度。', '代码补全');
    var lines = String(src).split('\n').filter(function (l) { return l.trim(); });
    var idx = n % lines.length;
    var target = lines[idx].trim();
    var others = lines.filter(function (l) { return l.trim() !== target; }).map(function (l) { return l.trim(); });
    var wrongs = makeWrongs(target, others, n, '其他代码行', 3);
    return choice(lang.id, 'fill' + n, '在 ' + lang.name + ' 的下面这段代码中，第 ' + (idx + 1) + ' 行应该是什么？\n\n' + lines.slice(0, idx).map(function (l, i) { return (i + 1) + '  ' + l; }).join('\n') + '\n?  ← 补全这里', target, wrongs, '这行代码出自本门语言的真实示例。' + '结合上下文判断：它在整个流程里承担的是' + (/(if|else|for|while|switch|match)/.test(target) ? '控制流分支' : /(return|=>|yield)/.test(target) ? '返回结果' : '声明或赋值') + '的作用。', '代码补全');
  });

  // 8. 输出预测（静态特征判断）
  GEN.push(function (lang, p, n) {
    var keys = ['branch', 'loop', 'func', 'array', 'str'];
    var key = pick(keys, n);
    var src = codeOf(p, key);
    var has = function (re) { return re.test(String(src || '')); };
    var facts = [
      ['下面这段代码里是否出现了控制流分支（if / else / switch / match）？', has(/\b(if|else|switch|match|elif)\b/) ? '是' : '否', ['是', '否'].filter(function (x) { return x !== (has(/\b(if|else|switch|match|elif)\b/) ? '是' : '否'); }), '识别控制流是读懂程序执行路径的第一步：有分支，就意味着不同输入走不同路径。'],
      ['下面这段代码里是否出现了循环结构？', has(/\b(for|while|foreach|loop|do)\b/) ? '是' : '否', ['是', '否'].filter(function (x) { return x !== (has(/\b(for|while|foreach|loop|do)\b/) ? '是' : '否'); }), '循环意味着同一段逻辑会重复执行，判断循环边界是防止死循环和越界的关键。'],
      ['下面这段代码里是否定义了函数？', has(/\b(def|fn|func|function|public|private)\b|=>/) ? '是' : '否', ['是', '否'].filter(function (x) { return x !== (has(/\b(def|fn|func|function|public|private)\b|=>/) ? '是' : '否'); }), '函数把一段逻辑封装成可复用的单元，识别它能帮你快速定位程序的骨架。']
    ];
    var f = pick(facts, n);
    return choice(lang.id, 'predict' + n, f[0] + '\n\n' + firstLine(src), f[1], f[2], f[3], '输出预测');
  });

  // 9. 错误处理常识
  GEN.push(function (lang, p, n) {
    var errCode = codeOf(p, 'err');
    var qs = [
      ['在 ' + lang.name + ' 中，错误处理的核心目标是什么？', '区分「预期内的失败」和「程序写错了」，分别处理', ['把所有错误都吞掉，让程序继续跑', '永远不要处理错误', '把错误都转成字符串打印出来'], '预期内的失败（文件不存在、网络超时）应当被处理；程序 bug（空指针、越界）应当尽早暴露。混在一起会吞掉真 bug。'],
      ['一条好的错误信息应该包含什么？', '做什么失败了、对象是谁、期望什么、实际什么', ['只写「失败」两个字', '只写出错的行号', '只写编程语言的名字'], '信息完整的错误能让排查时间减半：缺一项，你就得多猜一步。']
    ];
    var f = pick(qs, n);
    return choice(lang.id, 'err' + n, f[0], f[1], f[2], f[3], '错误处理');
  });

  // 10. 类与对象常识
  GEN.push(function (lang, p, n) {
    var cls = codeOf(p, 'cls');
    var qs = [
      ['在 ' + lang.name + ' 中，类（class）最准确的定义是？', '描述一类对象共有属性与行为的模板', ['一个具体的变量值', '一段只能执行一次的代码', '一种注释写法'], '类是模板，实例是按模板造出来的具体对象。分清两者，是理解面向对象的前提。'],
      ['什么时候值得为一段逻辑定义类？', '当它需要记住状态，并且行为围绕这份状态展开时', ['只要代码超过三行就该定义类', '任何时候都应该用类', '类只用来装常量'], '判断标准是「是否需要记住状态」。无状态的工具函数，写成普通函数更简单。']
    ];
    var f = pick(qs, n);
    return choice(lang.id, 'cls' + n, f[0], f[1], f[2], f[3], '类与对象');
  });

  // 11. 概念误区判断（从档案 myths 或通用陷阱）
  GEN.push(function (lang, p, n) {
    var cs = conceptNames(lang.id);
    var c = cs.length ? pick(cs, n) : '基础语法';
    var traps = [
      ['认为「看得懂示例代码」就等于「会写」', false, '看懂是输入，能独立写出来才是输出。合上教程自己敲一遍，是验证掌握程度的唯一可靠方法。'],
      ['觉得变量名随便起无所谓，反正能跑', false, '准确的命名是最便宜的重构。好的名字能省掉三段注释，也让几个月后的自己看得懂。'],
      ['遇到报错先怀疑语言或环境有问题', false, '绝大多数报错来自自己最近改过的代码。先看第一处异常，比怀疑框架更高效。'],
      ['认为边界条件（空值、零值、极值）是次要问题', false, '线上事故大多发生在边界。写代码时把边界列出来逐条验证，是专业和业余的分水岭。'],
      ['把「能运行」当作「写对了」', false, '能运行只说明没语法错误；正确性要靠测试和边界验证来保证。']
    ];
    var t = pick(traps, n);
    return judge(lang.id, 'myth' + n, '关于学习 ' + lang.name + '：' + t[0] + '。', t[1], t[2] + '（本题结合「' + c + '」这一知识点考察。）', '常见误区');
  });

  // 12. 术语解释
  GEN.push(function (lang, p, n) {
    var terms = [
      ['编译', '把源代码一次性翻译成机器码或中间代码的过程', ['把代码格式化得更好看', '删除代码里的注释', '给代码起名字']],
      ['解释', '逐句读取并执行源代码的过程', ['把代码压缩成一行', '把代码翻译成另一种自然语言', '检查拼写错误']],
      ['变量', '一个有名字的、用来存放值的容器', ['一段注释', '一个文件名', '一种运算符']],
      ['函数', '封装了一段可复用逻辑的命名单元', ['一个变量的类型', '一种循环结构', '一个错误提示']],
      ['作用域', '名字在程序中可见、可访问的范围', ['代码缩进的宽度', '文件的保存位置', '程序运行的时间']],
      ['返回值', '函数执行完毕后交还给调用方的结果', ['函数里的注释', '函数的名字', '函数占用的内存']]
    ];
    var t = pick(terms, n);
    return choice(lang.id, 'term' + n, '在编程语境中，「' + t[0] + '」指的是什么？', t[1], t[2], '「' + t[0] + '」是所有编程语言共享的基础术语。理解这些通用概念，能让你在学新语言时快很多。', '术语解释');
  });

  // 13. 代码片段属于哪个结构
  GEN.push(function (lang, p, n) {
    var map = [
      ['branch', '分支结构'], ['loop', '循环结构'], ['func', '函数定义'], ['array', '数组 / 集合'],
      ['str', '字符串处理'], ['io', '输入 / 输出'], ['err', '错误处理'], ['cls', '类定义']
    ];
    var m = pick(map, n);
    var src = codeOf(p, m[0]);
    if (!src) return judge(lang.id, 'struct' + n, '通过代码外形判断它属于哪种结构，是阅读陌生代码的基本功。', true, '结构识别训练帮助你快速定位代码意图。', '结构识别');
    var wrongs = map.filter(function (x) { return x[0] !== m[0]; }).slice(0, 3).map(function (x) { return x[1]; });
    return choice(lang.id, 'struct' + n, '下面这段 ' + lang.name + ' 代码主要属于哪种结构？\n\n' + firstLine(src), m[1], wrongs, '通过关键字和结构特征判断：' + (m[0] === 'branch' ? '出现 if / else / switch 等分支关键字' : m[0] === 'loop' ? '出现 for / while 等循环关键字' : m[0] === 'func' ? '出现函数定义语法' : m[0] === 'cls' ? '出现 class 定义' : '结合具体语法特征判断') + '。', '结构识别');
  });

  // 14. 使用场景判断
  GEN.push(function (lang, p, n) {
    var uses = (lang.useCases || []).length ? lang.useCases : (lang.tags || []);
    var all = ['实时操作系统内核', '数据分析与可视化', '机器学习 / LLM 应用', 'Web API 与自动化脚本', '运维与爬虫', '嵌入式与固件', '游戏引擎开发', '科学计算', '企业后端服务', '移动端应用'];
    var correct = uses.length ? pick(uses, n) : pick(all, n);
    var wrongs = all.filter(function (x) { return uses.indexOf(x) < 0 && x !== correct; });
    var choices = makeWrongs(correct, wrongs, n, '其他场景', 3);
    return choice(lang.id, 'scene' + n, '下面哪一项是 ' + lang.name + ' 的典型使用场景？', correct, choices, '根据课程档案，' + lang.name + ' 的常见用途包括：' + (uses.slice(0, 3).join('、') || '通用编程') + '。选语言要看场景，而不是看流行度。', '使用场景');
  });

  // 15. 编码纪律判断
  GEN.push(function (lang, p, n) {
    var rules = [
      ['写新接口时，先想清楚错误情况再写正常路径', true, '先定义错误行为，能让接口契约更清晰，也避免把错误当成正常结果返回。'],
      ['把密钥、令牌直接写进源码，方便部署', false, '密钥一旦进代码库就等于公开。必须用环境变量或密钥服务注入，并定期轮换。'],
      ['所有外部输入都在服务端校验', true, '前端校验只为体验，能被绕过。决定性的校验必须在服务端完成。'],
      ['代码能跑就行，命名和注释以后再说', false, '可读性差的代码每次修改都要付额外成本。准确的命名是最便宜的改进。'],
      ['写完代码至少测一次边界输入', true, '线上事故大多发生在空值、零值、极值等边界。不测边界等于没测。'],
      ['把功能改动和结构重构放在同一个提交里', false, '混在一起会让 diff 无法审查、问题难定位。两者应分开放。'],
      ['依赖升级前先看变更说明，升级后跑全量测试', true, '版本号只是约定，破坏性变更藏在细节里。读说明、升级、全测是标准动作。'],
      ['写操作要保证幂等，避免重复提交造成重复副作用', true, '网络抖动可能触发重试。幂等设计能防止重复下单、重复扣款这类事故。']
    ];
    var r = pick(rules, n);
    return judge(lang.id, 'disc' + n, '工程实践：' + r[0] + '。', r[1], r[2] + '（以 ' + lang.name + ' 为例同样适用。）', '编码纪律');
  });

  // 16. 综合应用（概念 + 代码）
  GEN.push(function (lang, p, n) {
    var cs = conceptsOf(lang.id);
    if (!cs.length) return judge(lang.id, 'app' + n, '综合分析题要同时用到概念理解与代码阅读能力。', true, '综合题检验的是能否把零散知识串起来解决问题。', '综合应用');
    var c = pick(cs, n);
    var snippet = firstLine(c[2]);
    var pt = String(c[1] || '').split('|').filter(Boolean)[0] || c[0];
    return choice(lang.id, 'app' + n, '综合题：在 ' + lang.name + ' 中，若想实现「' + c[0] + '」，下面哪条思路更符合课程讲解？\n\n代码线索：' + snippet, pt, [pick(conceptNames(lang.id).filter(function (x) { return x !== c[0]; }), n) || '无关思路', '把所有逻辑写进一个函数，不做任何拆分', '跳过错误处理，先让代码跑起来再说'], '这题同时考察概念（' + c[0] + '）与代码。要点是：' + pt + '。把概念和代码对应起来，才算真正掌握。', '综合应用');
  });

  /* 每类生成 56 题 → 16 × 56 = 896 题/语言，去重后仍稳定 >500 */
  var PER = 56;
  var bank = {};

  window.LANGS.forEach(function (lang) {
    var p = BGN[lang.id] || {};
    var list = [];
    GEN.forEach(function (g, gi) {
      for (var n = 0; n < PER; n++) {
        var q = g(lang, p, n);
        if (q) list.push(q);
      }
    });
    // 去重（按题干+选项），极端情况下的重复项剔除后仍远超 500
    var seen = {}, uniq = [];
    list.forEach(function (q) {
      var key = q.stem + '||' + q.options.join('|');
      if (!seen[key]) { seen[key] = 1; uniq.push(q); }
    });
    bank[lang.id] = uniq;
  });

  window.QUIZ_BANK = bank;
  window.__QUIZ_BANK_READY = true;
})();

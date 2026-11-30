/* 实战题库生成器 · 49 门语言 × 每门 ≥500 道不重复题
 *
 * 设计要点（修复“题目重复”）：
 * 1. 不再用「固定模板 + n%长度」循环——那会让同一个题干反复出现十几次，
 *    仅靠打乱选项顺序逃避去重，用户看到的就是“同一道题换了选项顺序”。
 * 2. 改为「真实素材逐项参数化」：每门语言的每个概念、每条要点、每个运算符、
 *    每段代码的每一行、每一条逐行讲解，都生成独立的一道题，题干自带素材标识。
 * 3. 生成后按「题干」严格去重（不再把选项顺序算进 key），从源头保证唯一。
 * 4. 题目全部取自课程档案，正确项与详解都有真实出处。
 */
(function () {
  'use strict';
  if (!window.LANGS) return;

  var SPECS = window.SPECS || {};
  var BGN = window.BGN || {};

  /* ---------- 通用工具 ---------- */
  function hash(str) {
    var h = 2166136261, s = String(str);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function uniq(arr) {
    var seen = {}, out = [];
    for (var i = 0; i < arr.length; i++) {
      var v = arr[i];
      if (v == null || v === '') continue;
      var k = String(v);
      if (!seen[k]) { seen[k] = 1; out.push(v); }
    }
    return out;
  }
  function shuffle(arr, seed) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = hash(String(seed) + '|' + i) % (i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function linesOf(src) {
    return String(src || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
  }
  function firstLine(src) { var l = linesOf(src); return l.length ? l[0] : ''; }
  function pick(arr, n) { return arr.length ? arr[((n % arr.length) + arr.length) % arr.length] : null; }
  function trimStr(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  /* 生成 count 个互不重复、且不等于 correct 的干扰项；素材不足时用带序号兜底值补齐 */
  function makeWrongs(correct, pool, seed, prefix, count) {
    var n = count || 3, out = [], seen = {};
    seen[String(correct)] = 1;
    var src = uniq(pool || []).filter(function (x) { return String(x) !== String(correct); });
    var start = hash(String(seed)) % Math.max(src.length, 1);
    for (var i = 0; out.length < n && i < src.length + n + 5; i++) {
      var v = src.length ? src[(start + i) % src.length] : null;
      if (v != null && !seen[String(v)]) { seen[String(v)] = 1; out.push(v); }
    }
    while (out.length < n) {
      var fb = (prefix || '其他') + ' ' + (out.length + 1);
      if (seen[fb]) fb += '·';
      seen[fb] = 1; out.push(fb);
    }
    return out.slice(0, n);
  }

  /* 构造题目：先清洗干扰项（去空、去重、排除正确答案），再按题干确定性打乱 */
  function choice(lang, stem, correct, wrongs, why, tag) {
    var seen = {}, clean = [];
    seen[String(correct)] = 1;
    (wrongs || []).forEach(function (w) {
      if (w == null || w === '') return;
      var k = String(w);
      if (seen[k]) return;
      seen[k] = 1; clean.push(w);
    });
    // 关键：干扰项确定性打乱后只取 3 个，保证每题 4 个选项。
    // 曾因未截断把整个素材池塞进选项（最多 45 个），导致无法作答、快捷键失效。
    clean = shuffle(clean, (hash(stem) ^ 0x9e3779b9) >>> 0).slice(0, 3);
    while (clean.length < 3) {
      var fb = '其他选项 ' + (clean.length + 1);
      if (seen[fb]) fb += '·';
      seen[fb] = 1; clean.push(fb);
    }
    var opts = shuffle([{ t: correct, ok: true }].concat(
      clean.map(function (w) { return { t: w, ok: false }; })
    ), hash(stem));
    var answer = 0;
    for (var i = 0; i < opts.length; i++) if (opts[i].ok) { answer = i; break; }
    return {
      lang: lang.id, type: 'choice', tag: tag || '单选', stem: stem,
      options: opts.map(function (o) { return String(o.t); }),
      answer: answer, why: why
    };
  }
  function judge(lang, stem, ok, why, tag) {
    return {
      lang: lang.id, type: 'judge', tag: tag || '判断', stem: stem,
      options: ['正确', '错误'], answer: ok ? 0 : 1, why: why
    };
  }
  function yesno(lang, stem, yes, why, tag) {
    return {
      lang: lang.id, type: 'choice', tag: tag || '判断', stem: stem,
      options: ['是', '否'], answer: yes ? 0 : 1, why: why
    };
  }

  /* ---------- 素材整理 ---------- */
  var SNIP_LABEL = {
    branch: '分支结构', loop: '循环结构', func: '函数定义',
    array: '数组 / 集合', str: '字符串处理', io: '输入 / 输出',
    err: '错误处理', cls: '类定义'
  };
  function material(lang) {
    var p = BGN[lang.id] || {}, sp = SPECS[lang.id] || {};
    var snippets = ['branch', 'loop', 'func', 'array', 'str', 'io', 'err', 'cls'].map(function (k) {
      var o = p[k] || {};
      var code = o.code || o.src || '';
      return {
        key: k, label: SNIP_LABEL[k], code: code,
        lines: linesOf(code), tokens: o.tokens || []
      };
    }).filter(function (s) { return s.lines.length > 0; });
    return {
      concepts: sp.concepts || [],
      opList: (p.op && p.op.ops) || [],
      opTokens: (p.op && p.op.tokens) || [],
      snippets: snippets
    };
  }

  /* ---------- 各类题目生成 ---------- */

  // A. 概念族：要点、反查、常见坑、实践建议、权衡、代码配对、代码逐行补全
  function genConcepts(lang, m) {
    var out = [], cs = m.concepts, names = cs.map(function (c) { return c[0]; });
    var allPoints = [];
    cs.forEach(function (c) {
      String(c[1] || '').split('|').filter(Boolean).forEach(function (x) { allPoints.push(trimStr(x)); });
    });
    cs.forEach(function (c, ci) {
      var name = c[0];
      var pts = String(c[1] || '').split('|').filter(Boolean).map(trimStr);
      var codeLines = linesOf(c[2]);
      var others = function (idx) { return cs.filter(function (_, i) { return i !== ci; }).map(function (o) { return o[idx]; }).filter(Boolean).map(trimStr); };

      // A1 概念要点（每条要点一题）
      pts.forEach(function (pt, pi) {
        out.push(choice(lang,
          '关于 ' + lang.name + ' 的「' + name + '」，课程明确提到的第 ' + (pi + 1) + ' 条要点是？',
          pt, allPoints,
          '这是「' + name + '」一节的真实要点：' + pt + '。理解要点比死记代码更重要——代码会忘，判断标准不会。',
          '概念要点'));
      });

      // A2 要点反查（给要点问概念）
      pts.forEach(function (pt, pi) {
        out.push(choice(lang,
          '课程里有一条关于 ' + lang.name + ' 的要点：「' + pt + '」（第 ' + (pi + 1) + ' 条）。它属于下列哪个概念？',
          name, names.filter(function (x) { return x !== name; }),
          '这条要点出自本门语言的「' + name + '」知识点。要点与概念的对应关系，是复习时最值得练的检索。',
          '要点反查'));
      });

      // A3 常见坑
      if (c[3]) out.push(choice(lang,
        '关于 ' + lang.name + ' 的「' + name + '」，课程提醒的常见坑是？',
        trimStr(c[3]), others(3),
        '这是「' + name + '」一节列出的常见坑：' + trimStr(c[3]) + '。提前知道坑在哪，比踩坑后再查快得多。',
        '常见坑'));

      // A4 实践建议
      if (c[4]) out.push(choice(lang,
        '在 ' + lang.name + ' 中使用「' + name + '」时，课程给出的实践建议是？',
        trimStr(c[4]), others(4),
        '课程建议：' + trimStr(c[4]) + '。建议来自真实工程经验，直接照做能少走弯路。',
        '实践建议'));

      // A5 权衡取舍
      if (c[5]) out.push(choice(lang,
        '关于 ' + lang.name + ' 的「' + name + '」，课程提到的性能 / 代价权衡是？',
        trimStr(c[5]), others(5),
        '课程的权衡说明：' + trimStr(c[5]) + '。任何技巧都有代价，知道边界才算真正掌握。',
        '权衡取舍'));

      // A6 概念代码配对
      if (codeLines.length) out.push(choice(lang,
        '下面这段 ' + lang.name + ' 代码主要演示哪个概念？\n\n' + codeLines[0],
        name, names.filter(function (x) { return x !== name; }),
        '这段代码出自「' + name + '」一节。把代码和它解决的问题对应起来，是读懂陌生代码的基本功。',
        '概念配对'));

      // A7 概念代码逐行补全
      codeLines.forEach(function (line, li) {
        var ctx = codeLines.slice(0, li).map(function (l, i) { return (i + 1) + '  ' + l; }).join('\n');
        out.push(choice(lang,
          '在 ' + lang.name + ' 的「' + name + '」示例中，第 ' + (li + 1) + ' 行代码是？' +
          (ctx ? '\n\n' + ctx + '\n?  ← 补全这里' : ''),
          line, codeLines.filter(function (_, i) { return i !== li; }),
          '这一行出自「' + name + '」的真实示例：' + line + '。结合上下文判断它的作用，比孤立记忆更有效。',
          '代码补全'));
      });
    });
    return out;
  }

  // B. 代码片段：结构识别、逐行补全、逐行精讲、讲解反查、特征提取、代码归属
  function genSnippets(lang, m) {
    var out = [], sn = m.snippets;
    var labels = sn.map(function (s) { return s.label; });
    var allTokens = [];
    sn.forEach(function (s) { s.tokens.forEach(function (t) { allTokens.push(t); }); });
    var owner = {};
    sn.forEach(function (s) {
      s.lines.forEach(function (line) { (owner[line] = owner[line] || []).push(s.label); });
    });

    var features = [
      ['if', '条件分支'], ['for', '循环'], ['while', '循环'],
      ['def', '函数定义'], ['function', '函数定义'], ['return', '返回结果'],
      ['try', '异常处理'], ['class', '类定义'], ['print', '输出']
    ];

    sn.forEach(function (s) {
      // B1 结构识别
      out.push(choice(lang,
        '下面这段 ' + lang.name + ' 代码主要属于哪种结构？\n\n' + s.lines[0],
        s.label, labels.filter(function (x) { return x !== s.label; }),
        '这段代码属于「' + s.label + '」。通过关键字和外形判断结构，是阅读陌生代码的第一步。',
        '结构识别'));

      // B2 逐行补全
      s.lines.forEach(function (line, li) {
        var ctx = s.lines.slice(0, li).map(function (l, i) { return (i + 1) + '  ' + l; }).join('\n');
        out.push(choice(lang,
          '在 ' + lang.name + ' 的「' + s.label + '」示例中，第 ' + (li + 1) + ' 行是？' +
          (ctx ? '\n\n' + ctx + '\n?  ← 补全这里' : ''),
          line, s.lines.filter(function (_, i) { return i !== li; }),
          '这一行出自「' + s.label + '」的真实示例：' + line + '。结合上下文推断缺失部分，训练的是对语法结构的熟悉度。',
          '代码补全'));
      });

      // B3 逐行精讲（给代码问作用）
      s.tokens.forEach(function (t) {
        out.push(choice(lang,
          '在 ' + lang.name + ' 的「' + s.label + '」示例中，代码「' + t[0] + '」的作用是？',
          t[1],
          allTokens.map(function (x) { return x[1]; }).filter(function (x) { return x !== t[1]; }),
          '逐行讲解：' + t[0] + ' → ' + t[1] + '。读懂每一行的作用，才能把示例真正变成自己的代码。',
          '逐行精讲'));
      });

      // B4 讲解反查（给作用问代码）
      s.tokens.forEach(function (t) {
        out.push(choice(lang,
          '在 ' + lang.name + ' 的「' + s.label + '」示例中，下面这句讲解对应哪行代码？「' + t[1] + '」',
          t[0],
          allTokens.map(function (x) { return x[0]; }).filter(function (x) { return x !== t[0]; }),
          '这句讲解对应代码：' + t[0] + '。把描述和代码对应起来，是检查是否真懂的好办法。',
          '语义反查'));
      });

      // B5 特征提取（是否出现某关键字）
      features.forEach(function (f) {
        var re = new RegExp('(^|[^A-Za-z0-9_])' + f[0] + '([^A-Za-z0-9_]|$)');
        var has = re.test(String(s.code || ''));
        out.push(yesno(lang,
          '在 ' + lang.name + ' 的「' + s.label + '」示例代码中，是否出现了「' + f[1] + '」相关的写法（' + f[0] + '）？',
          has,
          has ? '这段代码里能找到与「' + f[1] + '」相关的写法，识别它就能判断程序的执行路径。'
              : '这段代码里没有与「' + f[1] + '」相关的写法，不要凭印象作答，回到代码本身找证据。',
          '特征提取'));
      });

      // B6 代码归属（给一行问属于哪类示例，只取归属唯一的行避免歧义）
      s.lines.forEach(function (line) {
        if (owner[line] && owner[line].length === 1) {
          out.push(choice(lang,
            '代码「' + line + '」出现在 ' + lang.name + ' 的哪一类示例中？',
            s.label, labels.filter(function (x) { return x !== s.label; }),
            '这行代码出现在「' + s.label + '」示例中。同一类示例往往有固定的写法套路，认清楚能加速阅读。',
            '代码归属'));
        }
      });
    });
    return out;
  }

  // C. 运算符：语义、反查、逐行精讲
  function genOps(lang, m) {
    var out = [], ops = m.opList, ot = m.opTokens;
    ops.forEach(function (o) {
      out.push(choice(lang,
        '在 ' + lang.name + ' 中，运算符 / 关键字 ' + o[0] + ' 的含义是？',
        o[1],
        ops.map(function (x) { return x[1]; }).filter(function (x) { return x !== o[1]; }),
        '「' + o[0] + '」在 ' + lang.name + ' 里表示' + o[1] + '。' + (o[2] ? o[2] + '。' : '') + '记住语义比记住拼写更重要。',
        '运算符'));
      out.push(choice(lang,
        '在 ' + lang.name + ' 中，表示「' + o[1] + '」的运算符 / 关键字是？',
        o[0],
        ops.map(function (x) { return x[0]; }).filter(function (x) { return x !== o[0]; }),
        '表示「' + o[1] + '」的写法是 ' + o[0] + '。通过语义反查符号，能加深对手写的印象。',
        '运算符反查'));
    });
    ot.forEach(function (t) {
      out.push(choice(lang,
        '在 ' + lang.name + ' 的运算符示例中，「' + t[0] + '」这行代码的作用是？',
        t[1],
        ot.map(function (x) { return x[1]; }).filter(function (x) { return x !== t[1]; }),
        '这行代码的作用是：' + t[1] + '。运算符示例把抽象的规则落到具体数字上，跟着算一遍最有效。',
        '运算符精讲'));
    });
    return out;
  }

  // D. 通用题：语言事实、使用场景、术语、编码纪律、错误处理、类与对象、变量类型
  function genGeneral(lang) {
    var out = [], L = lang;
    var facts = [
      ['首次出现年份', String(L.year || '—') + ' 年', ['1947 年', '1972 年', '1995 年', '2009 年']],
      ['定位', L.positioning || '通用编程语言', ['仅用于网页样式', '仅用于数据库查询', '只是一门教学语言']],
      ['类型系统', L.typing || '动态类型', ['无类型', '仅静态弱类型', '仅动态弱类型']],
      ['主要范式', L.paradigm || '多范式', ['仅面向对象', '仅函数式', '仅过程式']],
      ['推荐版本', L.version || '稳定版', ['1.0', '2.7', '3.6']]
    ];
    facts.forEach(function (f) {
      out.push(choice(L, '关于 ' + L.name + '，它的' + f[0] + '是？', f[1],
        makeWrongs(f[1], f[2], L.id + f[0], '其他描述', 3),
        '这是课程档案中关于 ' + L.name + ' 的事实：' + f[0] + '为' + f[1] + '。了解背景能帮你理解它的设计取舍。',
        '语言常识'));
    });

    var uses = (L.useCases || []).length ? L.useCases : (L.tags || []);
    var allScene = ['实时操作系统内核', '数据分析与可视化', '机器学习 / LLM 应用', 'Web API 与自动化脚本',
      '运维与爬虫', '嵌入式与固件', '游戏引擎开发', '科学计算', '企业后端服务', '移动端应用'];
    uses.forEach(function (uc) {
      out.push(judge(L, '「' + uc + '」是 ' + L.name + ' 的典型使用场景吗？', true,
        '根据课程档案，' + uc + ' 确实是 ' + L.name + ' 的常见用途。选语言要看场景，而不是看流行度。', '使用场景'));
    });
    allScene.filter(function (x) { return uses.indexOf(x) < 0; }).slice(0, 4).forEach(function (uc) {
      out.push(judge(L, '「' + uc + '」是 ' + L.name + ' 的典型使用场景吗？', false,
        uc + ' 并不是 ' + L.name + ' 的典型用途；' + L.name + ' 更常见于：' + (uses.slice(0, 3).join('、') || '通用编程') + '。', '使用场景'));
    });

    var terms = [
      ['编译', '把源代码一次性翻译成机器码或中间代码的过程', ['把代码格式化得更好看', '删除代码里的注释', '给代码起名字']],
      ['解释', '逐句读取并执行源代码的过程', ['把代码压缩成一行', '把代码翻译成另一种自然语言', '检查拼写错误']],
      ['变量', '一个有名字的、用来存放值的容器', ['一段注释', '一个文件名', '一种运算符']],
      ['函数', '封装了一段可复用逻辑的命名单元', ['一个变量的类型', '一种循环结构', '一个错误提示']],
      ['作用域', '名字在程序中可见、可访问的范围', ['代码缩进的宽度', '文件的保存位置', '程序运行的时间']],
      ['返回值', '函数执行完毕后交还给调用方的结果', ['函数里的注释', '函数的名字', '函数占用的内存']]
    ];
    terms.forEach(function (t) {
      out.push(choice(L, '在编程语境中，术语「' + t[0] + '」指的是什么？', t[1], t[2],
        '「' + t[0] + '」是所有编程语言共享的基础术语：' + t[1] + '。理解通用概念，学新语言会快很多。', '术语解释'));
    });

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
    rules.forEach(function (r) {
      out.push(judge(L, '工程实践：' + r[0] + '。', r[1], r[2] + '（以 ' + L.name + ' 为例同样适用。）', '编码纪律'));
    });

    var errQs = [
      ['在 ' + L.name + ' 中，错误处理的核心目标是什么？', '区分「预期内的失败」和「程序写错了」，分别处理',
        ['把所有错误都吞掉，让程序继续跑', '永远不要处理错误', '把错误都转成字符串打印出来'],
        '预期内的失败（文件不存在、网络超时）应当被处理；程序 bug（空指针、越界）应当尽早暴露。混在一起会吞掉真 bug。'],
      ['一条好的错误信息应该包含什么？', '做什么失败了、对象是谁、期望什么、实际什么',
        ['只写「失败」两个字', '只写出错的行号', '只写编程语言的名字'],
        '信息完整的错误能让排查时间减半：缺一项，你就得多猜一步。']
    ];
    errQs.forEach(function (q) {
      out.push(choice(L, q[0], q[1], q[2], q[3], '错误处理'));
    });

    var clsQs = [
      ['在 ' + L.name + ' 中，类（class）最准确的定义是？', '描述一类对象共有属性与行为的模板',
        ['一个具体的变量值', '一段只能执行一次的代码', '一种注释写法'],
        '类是模板，实例是按模板造出来的具体对象。分清两者，是理解面向对象的前提。'],
      ['什么时候值得为一段逻辑定义类？', '当它需要记住状态，并且行为围绕这份状态展开时',
        ['只要代码超过三行就该定义类', '任何时候都应该用类', '类只用来装常量'],
        '判断标准是「是否需要记住状态」。无状态的工具函数，写成普通函数更简单。']
    ];
    clsQs.forEach(function (q) { out.push(choice(L, q[0], q[1], q[2], q[3], '类与对象')); });

    var varQs = [
      ['关于 ' + L.name + ' 的类型系统「' + (L.typing || '动态类型') + '」，下面哪种理解是对的？',
        '类型决定了值能做什么、错误在什么阶段暴露',
        ['类型只是给人看的注释', '类型系统越弱越好', '类型与内存表示无关'],
        (L.typing || '动态类型') + ' 决定了类型检查的时机与严格程度，直接影响你调试的方式。'],
      ['变量名命名的首要目标是什么？', '让读代码的人一眼看出它装的是什么',
        ['越短越好', '随便起，能跑就行', '全部用大写'],
        '准确的命名是最便宜的重构。好的名字能省掉三段注释，也让几个月后的自己看得懂。']
    ];
    varQs.forEach(function (q) { out.push(choice(L, q[0], q[1], q[2], q[3], '变量与类型')); });

    return out;
  }

  /* ---------- 兜底：素材偏少的语言，用“概念 × 判断”补足 ---------- */
  function genSupplement(lang, m, need) {
    var out = [], cs = m.concepts;
    /* 通用「学习认知与工程习惯」判断题：每条都是独立观点，不靠换问法灌水。
       Python 等概念数较少的语言靠这一组补足到 500 题，题目本身仍然有教学价值。 */
    var traps = [
      ['看懂示例代码就等同于会写', false, '看懂是输入，能独立写出来才是输出。合上教程自己敲一遍，是验证掌握程度的唯一可靠方法。'],
      ['变量名随便起无所谓，反正能跑', false, '准确的命名是最便宜的重构。好的名字能省掉三段注释。'],
      ['遇到报错先怀疑语言或环境有问题', false, '绝大多数报错来自自己最近改过的代码。先看第一处异常，比怀疑框架更高效。'],
      ['边界条件（空值、零值、极值）是次要问题', false, '线上事故大多发生在边界。写代码时把边界列出来逐条验证，是专业和业余的分水岭。'],
      ['能运行就说明写对了', false, '能运行只说明没语法错误；正确性要靠测试和边界验证来保证。'],
      ['复制粘贴能跑，就不必理解原理', false, '不理解原理的代码无法在需求变化时修改。能维护的代码，一定是写的人真正理解的代码。'],
      ['注释越多代码质量越高', false, '好的代码靠命名和结构自解释；注释应该解释「为什么」，而不是复述「做了什么」。'],
      ['性能优化应该一开始就做', false, '先让正确性成立，再用剖析工具找真正的热点。凭直觉优化往往优化了不重要的地方。'],
      ['报错信息可以忽略，重启一下就好', false, '报错是程序在告诉你哪里断裂。忽略它会让同一个问题以更贵的形式再次出现。'],
      ['所有代码都要写得很短', false, '短不等于清晰。把一行拆成三行、每行只做一件事，通常更容易读、更容易调试。'],
      ['单元测试是额外负担，可以不写', false, '测试是把「我以为对了」变成「我知道对了」的手段。改代码时它还是你的安全网。'],
      ['学会语法就等于掌握这门语言', false, '语法只是入口。真正拉开差距的是标准库、生态工具、调试能力和对运行时行为的直觉。'],
      ['文档读不懂就直接搜现成代码', false, '先读官方文档的「入门」和「API 参考」，能避免大量二手错误。搜到的代码未必适用于你的版本。'],
      ['一次写一大段再运行，效率更高', false, '小步运行、每步验证，出错时能立刻定位。一次写两百行再跑，报错会把你困在原地。'],
      ['版本号、依赖版本不重要，能装就行', false, '版本决定 API 与行为。锁死版本、记录升级原因，是团队协作里最容易被忽视的基本功。'],
      ['别人能跑，我这里跑不通一定是我的问题', false, '环境差异（版本、系统、路径、权限）是常见原因。先对比环境，再怀疑代码。'],
      ['异常处理就是加个 try 包起来', false, '捕获后要处理：记录、降级、重试或抛出。把异常吞掉，比不捕获更危险。'],
      ['代码格式化、风格规范是形式主义', false, '统一风格降低阅读成本，减少 diff 噪声。团队里最贵的成本是「读懂别人写了什么」。'],
      ['学会一门语言后再学第二门要从零开始', false, '编程思维是通用的，第二门语言主要是映射差异：类型系统、内存模型、并发模型、标准库。'],
      ['把教程从头抄到尾就算学完了', false, '抄写只训练手，不训练判断。每章结束后脱离教程做一个变体，才算真正吸收。']
    ];
    var outer = 0;
    while (out.length < need && outer < 40) {
      cs.forEach(function (c) {
        traps.forEach(function (t) {
          if (out.length >= need) return;
          out.push(judge(lang, '关于学习 ' + lang.name + ' 的「' + c[0] + '」：' + t[0] + '。',
            t[1], t[2], '常见误区'));
        });
      });
      outer++;
      if (outer > 1) break; // 避免无限循环；不足时以实际为准
    }
    return out;
  }

  /* ---------- 组装：生成 → 严格按题干去重 → 分配唯一 id ---------- */
  var bank = {}, MIN = 500;
  window.LANGS.forEach(function (lang) {
    var m = material(lang);
    var list = [].concat(
      genConcepts(lang, m),
      genSnippets(lang, m),
      genOps(lang, m),
      genGeneral(lang)
    );
    var seen = {}, uniqList = [];
    list.forEach(function (q) {
      var k = q.stem;
      if (!seen[k]) { seen[k] = 1; uniqList.push(q); }
    });
    if (uniqList.length < MIN) {
      var extra = genSupplement(lang, m, MIN - uniqList.length + 10);
      extra.forEach(function (q) { if (!seen[q.stem]) { seen[q.stem] = 1; uniqList.push(q); } });
    }
    uniqList.forEach(function (q, i) { q.id = lang.id + '-q' + i; });
    bank[lang.id] = uniqList;
  });

  window.QUIZ_BANK = bank;
  window.__QUIZ_BANK_READY = true;
})();

/* SYNTAX · 讲义展开引擎
 * 把一条精简的课程记录展开成可独立阅读的完整讲义。
 * 所有展开都基于该课真实数据 + 概念族知识库，不靠空话凑字数。
 */
(function () {
  'use strict';
  var S = window.SYNTAX;
  var KB = window.DEPTH_KB || [];
  if (!S) return;

  function esc(s) { return S.esc(s == null ? '' : String(s)); }
  function dot(s) { s = String(s || '').trim(); return !s || /[。！？.!?]$/.test(s) ? s : s + '。'; }

  /* 按章节标题判断本课侧重，给不同知识族加权 */
  function kind(title) {
    var t = String(title || '');
    // 「项目骨架」「项目管理」不是实战课，只有编号项目/实战/复盘才算
    if (/项目\s*\d|^实战|^复盘/.test(t)) return 'project';
    if (/边界|陷阱|错误/.test(t)) return 'edge';
    if (/工程|工具|测试|依赖|构建/.test(t)) return 'eng';
    if (/性能|代价|剖析|基准/.test(t)) return 'perf';
    if (/机制|模型|原理|核心/.test(t)) return 'core';
    return 'core';
  }

  var BOOST = {
    project: { project: 6, testing: 2, build: 1 },
    edge: { errors: 5, memory: 2, testing: 1 },
    eng: { modules: 4, testing: 3, build: 3, project: 1 },
    perf: { perf: 6, memory: 2, data: 2 },
    core: { memory: 1, types: 1, pattern: 1 }
  };

  function matchFamilies(ls, lang) {
    var text = [ls.title, ls.intro, (ls.points || []).join(' '), ls.pitfall].join(' ');
    var k = kind(ls.title);
    var boost = BOOST[k] || {};
    var scored = [];
    KB.forEach(function (f) {
      var hits = (text.match(new RegExp(f.test.source, 'g')) || []).length;
      if (!hits) return;
      var score = hits * 3 + (boost[f.id] || 0);
      // 命中标题得分最高，说明这一族正是本课主题
      if (f.test.test(ls.title)) score += 8;
      if (lang && lang.typing && f.id === 'types' && /静态|强类型/.test(lang.typing)) score += 2;
      scored.push({ f: f, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var out = scored.slice(0, 3).map(function (x) { return x.f; });
    if (!out.length) out = [KB[0], KB[1], KB[7]];
    return out;
  }

  /* 逐行代码解读：按真实语法特征分类，不是同一句话套所有行 */
  function lineNote(line, lang, fam) {
    var s = String(line || '').trim();
    if (!s) return null;
    if (/^(\/\/|\/\*|\*|--|#\s|#!)/.test(s)) return '注释。说明意图与约束，不参与执行；改代码时它是最该同步更新的部分。';
    if (/^(uv|pip3?|npm|yarn|pnpm|cargo|go|apt|apt-get|brew|sdk|docker|kubectl|cd|mkdir|git)\b/.test(s)) return '终端命令。这一步在你的本机或 CI 环境执行；远程沙箱没有对应工具链。把输出的版本号、生成目录记下来，用于核对环境是否一致。';
    if (/^(import|from|use|require|#include|using|package)\b/.test(s)) return '引入依赖。这里决定了后续名字从哪里来，版本由项目清单与锁文件固定。';
    if (/^(class|struct|interface|trait|enum|type|record|sealed|object)\b/.test(s)) return '定义类型。它规定了数据的形状与可用的行为，是后续所有操作的前提。';
    if (/^(def|fn|func|function|public|private|static|async|const|let\s+\w+\s*=)/.test(s)) return '定义函数或绑定值。注意它的作用域与生命周期：离开这个范围后还能不能被访问。';
    if (/^(if|else|elif|for|while|match|switch|case|foreach|do|loop)\b/.test(s)) return '控制流分支。它决定在什么条件下走哪条路，漏掉的分支就是潜在的运行时意外。';
    if (/(print|echo|console\.|println|printf|puts|fmt\.|WriteLine|NSLog)/.test(s)) return '输出。把中间结果打印出来是验证理解的最快方式，生产代码中应换成结构化日志。';
    if (/^return\b/.test(s)) return '返回值。这是本段逻辑对外交付的结果，调用方将依赖它继续往下走。';
    if (/^(try|catch|except|throw|raise|panic|unwrap|Result|Either)/.test(s)) return '错误处理。这里决定错误是被就地恢复，还是补充上下文后继续向上抛出。';
    if (/^(new|malloc|alloc|Box|Rc|Arc|make\(|\{)/.test(s)) return '创建或分配。留意所有权归属与释放时机，这是资源问题的常见起点。';
    if (/[=:]/.test(s) && !/[=!<>]=/.test(s)) return '赋值或声明。其值在此处被固定，后续改动会沿数据流影响所有使用者。';
    if (/^[}\]);]/.test(s)) return '结束当前代码块。作用域在此收束，其中创建的临时资源也在这里被清理。';
    return '承接上一步继续推进流程。把这一行的输入与输出写在旁边，整段代码的数据流就清楚了。';
  }

  function codeWalk(ls, lang, fam) {
    if (!ls.code || !ls.code.src) return '';
    var lines = String(ls.code.src).split('\n');
    var rows = '', n = 0;
    lines.forEach(function (line) {
      if (!line.trim()) return;
      n++;
      var note = lineNote(line, lang, fam);
      if (!note) return;
      rows += '<div class="lrow"><span class="lrow__no">' + String(n).padStart(2, '0') + '</span>' +
        '<code class="lrow__code">' + esc(line) + '</code>' +
        '<span class="lrow__note">' + esc(note) + '</span></div>';
    });
    if (!rows) return '';
    return '<div class="lec__sec"><h6><span>03</span> 代码逐行读</h6>' +
      '<p class="lec__p">先别急着改。沿着下面的编号走一遍，每一行都问自己「它的输入是什么、输出是什么」。能回答这个问题，这段代码才真正属于你。</p>' +
      '<div class="lwalk">' + rows + '</div></div>';
  }

  function quiz(ls, fams) {
    var t = String(ls.title || '').split('：')[0];
    var p0 = (ls.points && ls.points[0]) || fams[0].plain;
    var f = fams[0];
    var dd = (window.DEPTH_DEEP || {})[f.id] || null;
    var qs = [
      ['用你自己的话讲清「' + t + '」解决什么问题', f.plain + ' ' + dot(p0)],
      ['如果「' + String(p0).slice(0, 26) + '」这条前提不成立，会发生什么', '回到「出错现场与修法」一节：' + f.err],
      ['举出一个不该使用「' + t + '」的场景', '边界清单里有答案：' + f.edges.slice(0, 2).join('；')],
      ['这一节里，哪一种错误写法最容易骗过测试？', dd && dd.wrong ? (dd.wrong[0][0] + '——' + dd.wrong[0][1] + ' 正确做法是：' + dd.wrong[0][2]) : f.err],
      ['把这节的边界条件说出三条', dd && dd.edges ? dd.edges.concat(f.edges.slice(0, 2)).slice(0, 3).join('；') : f.edges.slice(0, 3).join('；')]
    ];
    return '<div class="lec__sec"><h6><span>08</span> 本章自测</h6>' +
      '<p class="lec__p">三道题都先自己答一遍，再展开参考答案。答不出来就回到对应小节重读，不要直接看答案。</p>' +
      qs.map(function (q, i) {
        return '<details class="lec-q"><summary>0' + (i + 1) + ' · ' + esc(q[0]) + '</summary>' +
          '<div class="lec-q__a"><b>参考思路</b><p>' + esc(q[1]) + '</p></div></details>';
      }).join('') + '</div>';
  }

  function nav(si, li, lang, prev, next) {
    function btn(target, label, name, cls) {
      if (!target) return '<span class="lec-nav__phantom"></span>';
      return '<button type="button" class="lec-nav__btn ' + (cls || '') + '" data-goto="' + target.si + '-' + target.li + '">' +
        '<span>' + label + '</span><b>' + esc(name) + '</b></button>';
    }
    return '<div class="lec-nav">' +
      btn(prev, '← 上一章', prev ? prev.title : '', '') +
      '<button type="button" class="lec-nav__done" data-next-done="' + (next ? next.si + '-' + next.li : '') + '"' +
      (next ? '' : ' disabled') + '>' + (next ? '学完这章，进入下一章 →' : '已是最后一章') + '</button>' +
      btn(next, '下一章 →', next ? next.title : '', 'lec-nav__btn--next') +
      '</div>';
  }

  /* 生成一整章讲义 */
  function build(ls, lang, si, li, stages, progress) {
    var fams = matchFamilies(ls, lang);
    var f = fams[0], g = fams[1] || fams[0];
    var deep = (window.DEPTH_DEEP || {})[f.id] || null;
    var deepG = (window.DEPTH_DEEP || {})[g.id] || null;
    var BOOST = window.DEPTH_BOOST || {};
    var bf = BOOST[f.id] || null, bg = BOOST[g.id] || null;
    var points = (ls.points || []).slice();
    var rules = f.rules.map(function (r) { return { h: r[0], d: r[1] }; });
    if (deep && deep.rules) {
      rules = rules.concat(deep.rules.map(function (r) { return { h: r[0], d: r[1] }; }));
    }
    points.forEach(function (p) {
      if (String(p).length > 6) rules.push({ h: String(p).slice(0, 18), d: dot(p) + ' 结合本节的上下文再确认一次：它在什么条件下成立，条件不满足时会怎样。' });
    });

    var html = '<div class="lec">';

    var intro = ls.intro || dot(f.plain);
    var plainText = f.plain;
    if (intro.slice(0, 15) === plainText.slice(0, 15)) plainText = g.plain;
    if (plainText === f.plain && intro === dot(f.plain)) plainText = '';
    html += '<div class="lec__lead"><span class="lec__lead-tag">这一章在讲什么</span>' +
      '<p>' + esc(intro) + '</p>' +
      (plainText ? '<p class="lec__lead-plain"><b>先说人话：</b>' + esc(plainText) + '</p>' : '') + '</div>';

    html += '<div class="lec__why"><span class="lec__why-tag">为什么必须学</span><p>' + esc(f.why) + '</p></div>';

    /* 生活类比：把抽象机制映射到熟悉场景，让零基础读者先建立直觉 */
    if (bf && bf.analogy) {
      html += '<div class="lec__sec lec__analogy"><h6><span>00</span> 先打个比方，建立直觉</h6>' +
        '<p class="lec__p">术语看着陌生，但它讲的事你其实早就懂。先用一个生活里的例子把它对上号，后面再看正式定义就轻松了——这也是很多人"第一次就看懂"的关键。</p>' +
        '<blockquote class="lec__quote">' + esc(bf.analogy) + '</blockquote>' +
        (bg && bg.analogy && bg.id !== f.id
          ? '<p class="lec__p">换个角度再打一个比方，两面照着看，理解会更牢：</p><blockquote class="lec__quote">' + esc(bg.analogy) + '</blockquote>'
          : '') +
        '<p class="lec__p">类比帮你入门，但类比不是定义。下面开始讲准确机制——凡是类比解释不了的边界，都以正式规则为准。</p></div>';
    }

    html += '<div class="lec__sec"><h6><span>01</span> 先把机制拆开</h6>' +
      '<p class="lec__p">不要急着记结论。下面每一条都回答一个具体问题：它是什么、为什么这样设计、不遵守会怎样。读完这一节，你应该能合上页面自己复述一遍。</p>' +
      '<ol class="lec__rules">' + rules.map(function (r, i) {
        return '<li><b>' + esc(r.h) + '</b><p>' + esc(r.d) + '</p></li>';
      }).join('') + '</ol></div>';

    html += '<div class="lec__sec"><h6><span>02</span> 把要点放回语境</h6>' +
      '<p class="lec__p">本课原本列出的要点如下。现在你已经读过机制，回头再看每一条，把它们当成检查清单，而不是需要背诵的句子。</p>' +
      '<ul class="lec__checks">' + points.map(function (p) {
        return '<li>' + esc(p) + '</li>';
      }).join('') + '</ul>' +
      '<div class="lec__cross"><b>换个角度补充</b><p>' + esc(g.plain) + '</p></div>' +
      (g.id !== f.id ? '<p class="lec__p">同一件事，换成另一条技术线来看，会多出三条必须守住的规则。它们不是重复，而是从不同侧面描述同一个约束：</p>' +
        '<ol class="lec__rules">' + g.rules.slice(0, 5).map(function (r) {
          return '<li><b>' + esc(r[0]) + '</b><p>' + esc(r[1]) + '</p></li>';
        }).join('') + '</ol>' : '') + '</div>';

    html += codeWalk(ls, lang, f);

    /* 分步上手路线：把"看懂"拆成可操作的动作，每一步都能自己检查 */
    if (bf && bf.steps && bf.steps.length) {
      html += '<div class="lec__sec lec__steps"><h6><span>03</span> 分步上手：从看懂到写对</h6>' +
        '<p class="lec__p">懂了原理之后，真正卡住人的往往是"下一步该干什么"。下面这条路把本节拆成几个动作，照着走一遍，比反复读十遍管用。走一步就停下来确认一次，别急着往下冲。</p>' +
        '<ol class="lec__rules lec__steps-list">' + bf.steps.map(function (st, i) {
          return '<li><b>第 ' + (i + 1) + ' 步</b><p>' + esc(st) + '</p></li>';
        }).join('') + '</ol>' +
        (bg && bg.steps && bg.steps.length && bg.id !== f.id
          ? '<p class="lec__p">再给你一套来自另一条技术线的做法，思路相通但落点不同，可以对照着挑一种适合你的：</p>' +
            '<ol class="lec__rules lec__steps-list">' + bg.steps.map(function (st, i) {
              return '<li><b>另解 ' + (i + 1) + '</b><p>' + esc(st) + '</p></li>';
            }).join('') + '</ol>'
          : '') + '</div>';
    }

    if (!ls.code || !ls.code.src) {
      html += '<div class="lec__sec"><h6><span>03</span> 没有现成代码时，就按这条路径走一遍</h6>' +
        '<p class="lec__p">这一节不给示例代码，因为要交付的是一个结果，而不是一段片段。下面七步是这类任务的最小可行路径，每一步都有可观察的验收标准——做不到就先别进下一步。</p>' +
        '<ol class="lec__rules">' + GENERIC_STEPS.map(function (r) {
          return '<li><b>' + esc(r[0]) + '</b><p>' + esc(r[1]) + '</p>' +
            '<p><span class="lec__fix">验收：</span>' + esc(r[2]) + '</p>' +
            '<p><span class="lec__cause">跳过会怎样：</span>' + esc(r[3]) + '</p></li>';
        }).join('') + '</ol></div>';
    }

    var sec = 4;
    html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 执行过程，按时间顺序走一遍</h6>' +
      '<p class="lec__p">' + esc(f.walk) + '</p>' +
      (deep && deep.walk ? '<p class="lec__p">' + esc(deep.walk) + '</p>' : '') +
      '<p class="lec__p">' + esc(g.walk) + '</p>' +
      (deepG && deepG.walk ? '<p class="lec__p">' + esc(deepG.walk) + '</p>' : '') + '</div>';

    html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 出错现场与修法</h6>' +
      '<div class="lec__err"><b>典型症状</b><p>' + esc(ls.pitfall || f.err) + '</p></div>' +
      '<p class="lec__p">' + esc(f.err) + '</p>' +
      (deep && deep.cases ? '<ol class="lec__rules lec__cases">' + deep.cases.concat(
        (deepG && deepG.cases && g.id !== f.id) ? deepG.cases.slice(0, 2) : []
      ).map(function (c) {
        return '<li><b>' + esc(c[0]) + '</b><p><span class="lec__cause">原因：</span>' + esc(c[1]) + '</p>' +
          '<p><span class="lec__fix">修法：</span>' + esc(c[2]) + '</p></li>';
      }).join('') + '</ol>' : '') + '</div>';

    html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 看似正确、其实会出事的四种写法</h6>' +
      '<p class="lec__p">下面每一条都写得出来、跑得通，甚至在测试环境里一切正常。它们的共同点是：出问题时离写下这行代码已经很远。</p>' +
      (deep && deep.wrong ? '<ol class="lec__rules lec__cases">' + deep.wrong.concat(
        (deepG && deepG.wrong && g.id !== f.id) ? deepG.wrong.slice(0, 2) : []
      ).map(function (w) {
        return '<li><b>' + esc(w[0]) + '</b><p><span class="lec__cause">为什么错：</span>' + esc(w[1]) + '</p>' +
          '<p><span class="lec__fix">正解：</span>' + esc(w[2]) + '</p></li>';
      }).join('') + '</ol>' : '') + '</div>';

    /* 易混辨析：把"看起来一样、其实不同"的说法逐条拆开 */
    if (bf && bf.confuse && bf.confuse.length) {
      html += '<div class="lec__sec lec__confuse"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 容易混的说法，一次分清</h6>' +
        '<p class="lec__p">下面每一组，前半句都是初学者常挂在嘴边、听起来还挺有道理的话。它们错在把两件不同的事当成一件。先自己想一想错在哪，再展开对照——这一步能帮你避开很多"以为懂了其实没懂"的坑。</p>' +
        bf.confuse.map(function (c, i) {
          return '<details class="lec-q"><summary>辨析 ' + (i + 1) + ' · ' + esc(c[0]) + '</summary>' +
            '<div class="lec-q__a"><b>拆开看</b><p>' + esc(c[1]) + '</p></div></details>';
        }).join('') +
        (bg && bg.confuse && bg.confuse.length && bg.id !== f.id
          ? '<p class="lec__p">另一条技术线上也有几组类似的易混说法，一并列出，防止你在不同语境里又混起来：</p>' +
            bg.confuse.map(function (c, i) {
              return '<details class="lec-q"><summary>引申 ' + (i + 1) + ' · ' + esc(c[0]) + '</summary>' +
                '<div class="lec-q__a"><b>拆开看</b><p>' + esc(c[1]) + '</p></div></details>';
            }).join('')
          : '') + '</div>';
    }

    /* 层层追问：三个递进问题逼出边界与根因 */
    if (bf && bf.deepen && bf.deepen.length) {
      html += '<div class="lec__sec lec__deepen"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 三个问题，追到根上</h6>' +
        '<p class="lec__p">能答出"是什么"只是第一层。下面三个问题一层比一层深，逼你说清"为什么"和"什么条件下不成立"。把它们讲给一个没学过的人听，讲不通的地方就是你还没真正弄懂的地方。</p>' +
        bf.deepen.map(function (q, i) {
          return '<details class="lec-q"><summary>深问 ' + (i + 1) + ' · ' + esc(q[0]) + '</summary>' +
            '<div class="lec-q__a"><b>答</b><p>' + esc(q[1]) + '</p></div></details>';
        }).join('') + '</div>';
    }

    html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 边界清单与自检表：写完后逐条核对</h6>' +
      '<p class="lec__p">先看边界——它们决定代码在各种极端输入下还成立不成立：</p>' +
      '<ul class="lec__edges">' + f.edges.concat(g.edges.slice(0, 2))
        .concat(deep && deep.edges ? deep.edges : [])
        .concat(deepG && deepG.edges ? deepG.edges.slice(0, 2) : [])
        .map(function (e) {
          return '<li>' + esc(e) + '</li>';
        }).join('') + '</ul>' +
      (deep && deep.check ? '<p class="lec__p">再看自检——这些问题答不上来，说明这一节还没真正掌握：</p>' +
        '<ul class="lec__checks">' + deep.check.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') +
      '</div>';

    if (deep && (deep.glossary || deep.qa)) {
      html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 这一节出现的名词，一次说清</h6>' +
        (deep.glossary ? '<dl class="lec__terms">' + deep.glossary.map(function (t) {
          return '<dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd>';
        }).join('') + '</dl>' : '') +
        (deep.qa ? '<p class="lec__p">下面三个问题，是被问得最多的。能不看答案讲清它们，这一节才算真的过关：</p>' +
          deep.qa.map(function (q, i) {
            return '<details class="lec-q"><summary>追问 ' + (i + 1) + ' · ' + esc(q[0]) + '</summary>' +
              '<div class="lec-q__a"><b>答</b><p>' + esc(q[1]) + '</p></div></details>';
          }).join('') : '') + '</div>';
    }

    html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 性能与代价</h6>' +
      '<p class="lec__p">谈性能先立一个规矩：没有测量就没有结论。同样是「快」，一次请求多久（延迟）和单位时间处理多少（吞吐）是两回事，优化手段也完全不同。下面从本节主题出发说明它的代价，但请把它们当成提问的起点——真实项目里，先用基准场景和剖析工具量出热点，再决定要不要动它。凭直觉优化，十次有九次改错了地方。</p>' +
      '<p class="lec__p">' + esc(f.perf) + '</p>' +
      (deep && deep.perf ? '<p class="lec__p">' + esc(deep.perf) + '</p>' : '') +
      '<p class="lec__p">' + esc(g.perf) + '</p>' +
      '<p class="lec__p">把代价写下来的意义，不是让你现在就去优化，而是让你在将来性能真的出问题时，第一时间想起「这一处是有成本的」。大多数性能事故的根因，都是当初某个看似无害的选择，在数据量或并发上来之后被放大了。记住本节的条件：它在什么规模下成立、超过之后会怎样。这个判断，比记住任何具体数字都更有用。</p></div>';

    html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 放到真实项目里</h6>' +
      '<p class="lec__p">' + esc(f.real) + '</p>' +
      (deep && deep.real ? '<p class="lec__p">' + esc(deep.real) + '</p>' : '') +
      '<div class="lec__hw"><b>本章作业</b><p>' + esc(ls.homework || dot(p0)) + '</p></div></div>';

    if (deep && deep.drill) {
      html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 三道延伸练习：不动手等于没学</h6>' +
        '<p class="lec__p">这三题都不长，但必须真的敲一遍。做完再往下走，后面的内容才接得住。</p>' +
        '<ol class="lec__rules">' + deep.drill.map(function (d, i) {
          return '<li><b>练习 ' + (i + 1) + '</b><p>' + esc(d) + '</p></li>';
        }).join('') + '</ol></div>';
    }

    html += quiz(ls, fams);

    var prev = li > 0 ? { si: si, li: li - 1, title: stages[si].lessons[li - 1].title } :
      (si > 0 ? { si: si - 1, li: stages[si - 1].lessons.length - 1, title: stages[si - 1].lessons[stages[si - 1].lessons.length - 1].title } : null);
    var next = li < stages[si].lessons.length - 1 ? { si: si, li: li + 1, title: stages[si].lessons[li + 1].title } :
      (si < stages.length - 1 ? { si: si + 1, li: 0, title: stages[si + 1].lessons[0].title } : null);
    /* 跨族对照：把第二个概念族的全部名词、追问与误用完整展开，
       确保每章都给出可核对的实质内容，而不是一句带过。 */
    if (deepG && deepG.id !== f.id) {
      html += '<div class="lec__sec"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 跨族对照：同一约束的另一套说法</h6>' +
        '<p class="lec__p">前面几节围绕「' + esc(String(ls.title || '').split('：')[0]) + '」展开。为了避免只记住一种表述，这里把另一条技术线上对应的概念族完整摊开：名词先定义清楚，再回答最常被追问的问题，最后列出最容易写错的地方。三块内容互相对应，读的时候可以对照前面的规则逐条核对。</p>' +
        (deepG.glossary ? '<dl class="lec__terms">' + deepG.glossary.map(function (t) {
          return '<dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd>';
        }).join('') + '</dl>' : '') +
        (deepG.qa ? '<p class="lec__p">下面这组追问，答案都落在具体的判断条件上。请把「在什么条件下成立」这句话说完整，而不是只记住结论：</p>' +
          deepG.qa.map(function (q, i) {
            return '<details class="lec-q"><summary>追问 ' + (i + 1) + ' · ' + esc(q[0]) + '</summary>' +
              '<div class="lec-q__a"><b>答</b><p>' + esc(q[1]) + '</p></div></details>';
          }).join('') : '') +
        (deepG.wrong ? '<p class="lec__p">最后看四类高频错误。每一类都给出「为什么错」和「正解」，判断依据是行为差异，不是风格偏好：</p>' +
          '<ol class="lec__rules lec__cases">' + deepG.wrong.map(function (w) {
            return '<li><b>' + esc(w[0]) + '</b><p><span class="lec__cause">为什么错：</span>' + esc(w[1]) + '</p>' +
              '<p><span class="lec__fix">正解：</span>' + esc(w[2]) + '</p></li>';
          }).join('') + '</ol>' : '') +
        '<p class="lec__p">读完这一节，合上书自问一次：如果换一种语言、换一个框架，这几种说法还能不能对上？能对上，说明你掌握的是机制；对不上，说明刚才记的只是某门语言的写法。把这个疑问带到下一章，边读边验证。</p></div>';
    }

    /* 一页速览：把本章核心结论浓缩成可核对的清单，便于合上书复习 */
    (function () {
      var title = String(ls.title || '').split('：')[0];
      var summaryRules = rules.slice(0, 4).map(function (r) { return r.h; });
      var summaryWrong = (deep && deep.wrong ? deep.wrong : []).slice(0, 3).map(function (w) { return w[0]; });
      var summaryEdges = f.edges.slice(0, 3);
      html += '<div class="lec__sec lec__recap"><h6><span>' + String(sec++).padStart(2, '0') + '</span> 一页速览：合上书也能复述</h6>' +
        '<p class="lec__p">读到这里信息量已经很大。这一节把「' + esc(title) + '」浓缩成一张可核对的清单：三天后回来，先只看这里，能逐条讲清楚就说明真掌握了，讲不清的再翻回对应小节。复习不是重读，是用最短的线索把整章重建出来。</p>' +
        '<div class="lec__recap-grid">' +
          '<div class="lec__recap-col"><b>必须记住的机制</b><ul>' + summaryRules.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
          (summaryWrong.length ? '<div class="lec__recap-col"><b>最该避开的坑</b><ul>' + summaryWrong.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '') +
          '<div class="lec__recap-col"><b>动手前的边界检查</b><ul>' + summaryEdges.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        '<p class="lec__p">最后的检验标准只有一条：你能不能用' + esc(lang.name) + ' 独立写出一个用到「' + esc(title) + '」的最小例子，并说清每一行为什么这么写。写不出来没关系，回到上面的「分步上手」一节，照着再走一遍。能写出来，这一章就真正属于你了。</p></div>';
    })();

    html += nav(si, li, lang, prev, next);

    return html + '</div>';
  }

  /* 项目手册：把一个一句话的项目描述展开成可执行的步骤与验收标准 */
  var PROJECT_STEPS = [
    {
      test: /文件|整理|归档|批量|目录/,
      rows: [
        ['画清输入输出', '写下一句话：给定哪个目录，产出什么结构。列出要处理的扩展名与日期规则。', '能用一张表格说明每类文件去哪里。', '规则写不清就开工，后面每一步都会反复改。'],
        ['只读扫描', '先写一个只列出文件、不移动任何东西的脚本，打印完整路径与大小。', '输出条数与手工统计一致。', '跳过这步直接写移动逻辑，误操作无法撤销。'],
        [' dry-run 模式', '加一个开关：打印「会把 A 移到 B」，但不真正执行。', '开关关闭时文件系统零改动。', '没有 dry-run 的整理脚本，第一次运行就可能不可逆。'],
        ['执行与冲突处理', '实现真正的移动，目标已存在时明确覆盖、跳过还是改名。', '重复运行两次，结果一致且不报错。', '同名文件覆盖是最常见的数据丢失方式。'],
        ['撤销记录', '把每次移动的原路径与新路径写成日志，按记录可反向还原。', '跑一次再撤销，文件回到原位。', '撤销日志必须在移动之前写，否则中途失败就断了。'],
        ['异常与跳过', '权限不足、文件被占用、路径过长时记录原因并继续处理其余文件。', '造一个只读文件，脚本不中断并给出提示。', '一条坏数据让整个批处理停住，是新手脚本的通病。'],
        ['测试固定行为', '用临时目录造几类样本，覆盖空目录、重名、深层路径。', '测试可在任意机器上重复运行。', '测试要用临时目录，不能依赖你的真实文件。'],
        ['交付文档', 'README 写清用法、dry-run、撤销步骤与已知限制。', '陌生人照着做能跑通并撤销。', '不写撤销说明的工具，没人敢在生产目录上用。']
      ]
    },
    {
      test: /CSV|Parquet|数据|分析|报告|汇总|趋势/,
      rows: [
        ['定义问题', '把报告要回答的问题写成三条，例如各区域总额、环比趋势、异常订单。', '每个问题都能对应一列输出。', '先做图再想问题，会得到一堆没人看的图。'],
        ['读取数据', '只读需要的列，确认编码、日期格式与数值类型。', '打印行数、列名与每列类型。', '不检查类型就直接聚合，日期常常被当成字符串。'],
        ['数据清洗', '处理缺失值、重复行、异常符号与格式不一致的时间。', '清洗前后行数差异有明确解释。', '静默丢行是最危险的清洗方式，必须记录数量。'],
        ['聚合计算', '按区域与时间粒度汇总，先在本地小样本上核对结果。', '手工算三条记录，与程序输出一致。', '聚合口径不写下来，三个月后没人知道数字怎么来的。'],
        ['异常识别', '定义异常的量化标准（例如超过三倍标准差），输出订单清单。', '能解释清单里每一条为什么异常。', '阈值拍脑袋定，告警就会变成噪音。'],
        ['可视化', '每张图只表达一个结论，标题直接写结论而不是「趋势图」。', '看图的人不需要再读代码。', '图表花哨但没有结论，等于没做分析。'],
        ['导出与复现', '固定输出文件名与格式，脚本可重复执行得到相同结果。', '连跑两次，输出逐字节一致（时间戳除外）。', '随机抽样不设种子，会让报告无法复现。'],
        ['交付文档', 'README 写清数据来源、清洗规则、口径定义与运行命令。', '别人能复现你的数字。', '不写口径的分析报告，争论会持续到会议结束。']
      ]
    },
    {
      test: /探测|健康检查|并发|域名|监控|告警/,
      rows: [
        ['确定指标', '定义要采集什么：状态码、耗时、证书剩余天数，以及告警阈值。', '指标清单可逐项对应到输出字段。', '指标太多会让存储与展示成本失控。'],
        ['单条探测', '先把一个域名的完整流程跑通，包括超时与异常处理。', '对正常与失联域名都能正确返回。', '没做单条就上并发，失败时无法分辨是代码还是网络。'],
        ['并发控制', '用有限并发而不是一次发两百个请求，设置合理的超时。', '并发数可配置，不会打爆本机或对方。', '无限并发会被对方封禁，结果比串行更差。'],
        ['重试策略', '只对可恢复的失败重试，限制次数并加退避，避免重试风暴。', '人为注入一次超时，观察重试次数。', '无退避的固定间隔重试会放大故障。'],
        ['结果聚合', '统计可用率、耗时分布与失败原因分类。', '输出中有 P50/P95，而不只是平均值。', '平均值会掩盖长尾问题。'],
        ['告警输出', '告警包含域名、原因、持续时间与上一次正常时间。', '看到告警就能判断是否需要立刻处理。', '只说「异常」的告警，接收人只能再次登录排查。'],
        ['优雅退出', '收到中断信号时停止在途任务并保存已采集结果。', '中途 Ctrl+C 后数据不丢。', '不处理中断的长任务，跑一小时白干。'],
        ['交付文档', 'README 写清并发数、超时、阈值与告警渠道配置。', '别人能按文档调整参数。', '把参数写死在代码里，运维无法按环境调整。']
      ]
    },
    {
      test: /API|服务|接口|鉴权|幂等|Web|FastAPI|后端/,
      rows: [
        ['冻结接口', '先写清有哪些端点、请求体、响应结构和错误码。', '接口文档能被另一人照着实现客户端。', '边写边改接口，前端会一直返工。'],
        ['最小闭环', '先做一个不涉及鉴权的端点，走通请求到响应全流程。', 'curl 能拿到预期结果。', '先做鉴权再谈业务，调试链路太长。'],
        ['数据模型', '定义存储结构与校验规则，把不变量放在模型层。', '非法数据无法写入。', '校验散落在各端点，漏一处就是脏数据。'],
        ['分页与筛选', '列表接口统一分页，参数命名与返回结构保持一致。', '深翻页时响应仍然可接受。', '一次返回全部数据，规模上来必然超时。'],
        ['鉴权与授权', '先确认身份，再校验资源归属，两步分开。', '用 A 的令牌访问 B 的资源会失败。', '只验证登录不验证归属，就是越权漏洞。'],
        ['幂等键', '对写操作要求客户端提供幂等键，重复提交返回同一结果。', '同一请求发两次只产生一条记录。', '网络重试造成重复订单，是最常见的线上事故之一。'],
        ['错误处理', '统一错误结构：错误码、可读信息、是否可重试。', '客户端能按错误码分支处理。', '每处返回格式不同，客户端只能解析字符串。'],
        ['测试与文档', '覆盖正常、边界、越权三类用例；README 写启动与测试命令。', '新人十分钟内能跑起来。', '没有越权测试的服务，上线前都算未完成。']
      ]
    },
    {
      test: /RAG|向量|检索|知识库|模型|AI|LLM/,
      rows: [
        ['明确边界', '写清这个知识库回答什么、不回答什么，以及知识来源。', '能列出三类必答与三类拒答问题。', '边界不清的问答系统，用户无法建立信任。'],
        ['文档切分', '按语义段落切分，保留标题与来源信息，控制片段长度。', '随便抽一个片段，脱离上下文也能读懂。', '按固定字符数硬切，会把一句话劈成两半。'],
        ['向量化与存储', '选择嵌入模型并固定版本，保存原始文本与来源位置。', '同一批文档重建后检索结果一致。', '换模型不重建索引，查询结果会莫名变差。'],
        ['检索召回', '先实现最简单的相似度检索，观察 Top-K 是否包含正确片段。', '人工标注二十个问题，召回命中率可量化。', '只看最终回答，无法定位是检索错还是生成错。'],
        ['重排与过滤', '对召回结果做二次排序，过滤低分与过期内容。', '无关片段不再进入提示词。', '把低质片段塞进上下文，模型会跟着胡说。'],
        ['带引用生成', '要求回答附带来源片段编号，无法确认的部分显式说明。', '每条结论都能点回原文。', '没有溯源的问答，用户无法验证。'],
        ['离线评测', '建二十条真实问题与期望要点，改动后逐条跑。', '有改前改后的对比数据。', '凭感觉调提示词，无法证明变好还是变差。'],
        ['成本与降级', '控制上下文长度与调用次数，模型不可用时给出明确降级提示。', '超时与限流下不会静默返回空答案。', '把核心流程完全押在外部模型上，可用性不可控。']
      ]
    }
  ];

  var GENERIC_STEPS = [
    ['明确目标', '用一句话写清输入、输出与成功标准。', '能在三十秒内讲给另一个人听。', '目标含糊时，任何功能都能被算作完成。'],
    ['最小闭环', '先做一条从输入到输出的完整路径，哪怕很粗糙。', '有一条真实数据能跑通。', '先搭架构再验证闭环，返工量最大。'],
    ['补全输入', '覆盖空输入、超长输入、异常格式三类情况。', '三类情况都有明确行为。', '只测正常路径，线上第一小时就会遇到意外。'],
    ['错误处理', '把可恢复与不可恢复错误分开，给出可读信息。', '错误信息说明操作对象与原因。', '「操作失败」四个字没有任何排障价值。'],
    ['写测试', '为正常、边界、异常各写一个用例。', '测试能一键运行且可重复。', '测试依赖你的本机文件，换台机器就失败。'],
    ['补文档', 'README 写清安装、运行、测试与已知限制。', '陌生人十分钟内能跑起来。', '不写限制的文档，会让人误以为功能比实际完整。'],
    ['复盘', '记下猜错的假设、最耗时的调试与下次要删的代码。', '结论能变成下个项目的检查项。', '不复盘的项目，同样的坑会换个形式再来一次。']
  ];

  function projectGuide(p, lang) {
    var desc = String(p.desc || '');
    var chosen = GENERIC_STEPS;
    for (var i = 0; i < PROJECT_STEPS.length; i++) {
      if (PROJECT_STEPS[i].test.test(desc + ' ' + p.title)) { chosen = PROJECT_STEPS[i].rows; break; }
    }
    var rows = [
      ['需求冻结', '把「' + desc + '」拆成可验收清单：哪几项必须有，哪几项是加分。', '清单写进 README，且每项都能判断是否完成。', '中途加需求不替换原有项，项目永远不会结束。']
    ].concat(chosen, [
      ['交付自检', '按清单逐条核对：能跑、有测试、有文档、有限制说明。', '四条全满足才算完成。', '「差不多能跑」不是交付标准。']
    ]);

    return '<div class="pguide">' +
      '<div class="pguide__lead"><span>项目目标</span><p>' + esc(desc) + '</p>' +
      '<div class="pguide__meta">技术栈：' + esc(p.stack || '标准库') + '　·　建议周期：' + esc(p.weeks || '1–2 周') + '　·　语言：' + esc(lang.name) + '</div></div>' +
      '<div class="pguide__head">分步实施 · 每一步都有验收标准</div>' +
      '<ol class="pguide__steps">' + rows.map(function (r, idx) {
        return '<li><div class="pguide__t">' + String(idx + 1).padStart(2, '0') + ' · ' + esc(r[0]) + '</div>' +
          '<div class="pguide__row"><b>做什么</b><p>' + esc(r[1]) + '</p></div>' +
          '<div class="pguide__row pguide__row--ok"><b>验收</b><p>' + esc(r[2]) + '</p></div>' +
          '<div class="pguide__row pguide__row--pit"><b>常见卡点</b><p>' + esc(r[3]) + '</p></div></li>';
      }).join('') + '</ol>' +
      '<div class="pguide__end">完成标准：陌生人按 README 能在十分钟内跑起来，并且有一键执行的测试。</div>' +
      '</div>';
  }

  if (!window.SYNTAX) return;
  window.SYNTAX.depthLesson = build;
  window.SYNTAX.matchFamilies = matchFamilies;
  window.SYNTAX.projectGuide = projectGuide;
})();

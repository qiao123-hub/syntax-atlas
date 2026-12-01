/* 课程扩写器：把 SPECS 中的语言知识档案展开成 47 节补充课，使每门语言 >= 50 节 */
(function () {
  var SPECS = window.SPECS || {};
  if (!window.LANGS || !Object.keys(SPECS).length) return;

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function ref(lang) {
    var o = (lang.official && lang.official[0]) || null;
    return o ? { label: o.label, url: o.url } : null;
  }

  function lesson(title, meta, points, codeSrc, lang, pitfall, homework, intro) {
    return {
      title: title,
      intro: intro || '',
      meta: meta,
      points: points,
      code: codeSrc ? { lang: lang, src: codeSrc } : null,
      pitfall: pitfall || '',
      homework: homework || '',
      ref: ref(lang)
    };
  }

  function dot(t) {
    t = String(t || '').trim();
    return /[。！？.!?]$/.test(t) ? t : t + '。';
  }

  function conceptLessons(lang, c, i) {
    var name = lang.name;
    var pts = (c[1] || '').split('|');
    var code = c[2];
    var pit = c[3];
    var eng = c[4] || '';
    var perf = c[5] || '';
    var lv = [
      {
        t: c[0] + '：机制与模型',
        m: '60 MIN',
        i: '「' + c[0] + '」是 ' + name + ' 里最容易被略过、却最影响正确性的部分。' + pts[0] + '。' + dot(pts[1] || '') + ' 这一段先把机制讲清，再看代码怎么表达它。',
        p: pts.concat(['用自己的话讲清「' + c[0] + '」为什么这样设计：' + (pts[0] || '从本节代码讲起') + '。']),
        pit: pit,
        hw: '用 ' + name + ' 写出「' + c[0] + '」的最小可运行例子，并在注释里标出每一步发生了什么。'
      },
      {
        t: c[0] + '：边界与陷阱',
        m: '50 MIN',
        i: '会写不等于写对。' + c[0] + ' 的失败几乎都发生在边界上：' + dot(pit) + ' 这一段用反例把这个边界钉死。',
        p: [
          '「' + c[0] + '」最常见的坑是：' + (pit || '在边界条件下行为与直觉不符'),
          '对照真实代码找出「' + c[0] + '」发生作用的那一行，说明改成什么输入会跨过边界。',
          '要点「' + (pts[0] || c[0]) + '」在边界处是否仍然成立？把不成立的那一面写出来。',
          (pts[1] ? ('接着看「' + pts[1] + '」：') : '另一条要点：') + '它在空值、极值与超长输入下分别会怎样。'
        ],
        pit: pit,
        hw: '为「' + c[0] + '」写三个会让它出错的输入，并说明失败原因。'
      },
      {
        t: c[0] + '：工程落地',
        m: '50 MIN',
        i: eng ? ('放进项目之后，' + c[0] + ' 的难点从「能不能跑」变成「能不能改、能不能测」。' + eng) : ('把「' + c[0] + '」封装成边界清晰、可测试的小单元，是它进入生产环境的前提。'),
        p: [
          eng || ('把「' + c[0] + '」封装成可测试的小单元，暴露清晰的输入输出。'),
          '围绕「' + c[0] + '」的真实行为补一个断言：' + (pts[0] || '把它的期望结果写下来'),
          '当「' + c[0] + '」失败时，在错误信息里带上操作对象与原因，让排障能一眼定位。',
          '结合前面机制节的示例代码：把「' + c[0] + '」用在项目里时，哪一处最需要写测试。'
        ],
        pit: '只在本地跑通、没有测试与日志的代码，上生产就是事故倒计时。',
        hw: '为这段实现补一个测试用例，并在失败分支加一条可检索的日志。'
      },
      {
        t: c[0] + '：性能与代价',
        m: '45 MIN',
        i: perf ? ('任何抽象都有代价。' + perf) : ('这段实现的时间与内存花在哪里？先给出判断，再用测量验证，别凭直觉。'),
        p: [
          perf || ('先测量：' + c[0] + ' 这段代码的时间与内存花在哪里？'),
          '结合前面机制节的示例代码判断「' + c[0] + '」是否涉及分配、复制或加锁，指出其中可能的隐形成本。',
          '给「' + c[0] + '」设计一个可重复的基准，优化前后用同一组输入对比。',
          '当「' + c[0] + '」的可读性与性能冲突时，先保证正确，再定点优化并复测。'
        ],
        pit: '凭直觉优化，往往优化了不重要的 5%，还引入新 bug。',
        hw: '用计时或 profiler 测一次这段代码的耗时，写出「瓶颈 → 改动 → 前后数据」。'
      }
    ];
    return lv.map(function (x, idx) {
      /* 只有「机制」「边界」两层贴代码；工程/性能两层引用前面示例、不再重复贴同一份代码。
         旧写法四层都传 code，导致每个概念的同一段代码被贴 4 次，是「81% 代码重复」的主因。 */
      var src = idx < 2 ? code : null;
      return lesson(x.t, x.m, x.p, src, lang.id, x.pit, x.hw, x.i);
    });
  }

  function conceptLessonsLegacy(lang, c, i) {
    var points = (c[1] || '').split('|');
    var code = c[2];
    var pit = c[3];
    var name = lang.name;
    var concept = lesson(
      c[0],
      '60 MIN',
      points.concat([
        '先在最小可运行例子里验证，再放进项目；不要在没跑通前就抽象。',
        '写完立刻用 ' + ((SPECS[lang.id].tools && SPECS[lang.id].tools.test) || '测试') + ' 加一个断言，把行为固定下来。'
      ]),
      code, lang.id, pit,
      '用 ' + name + ' 把「' + c[0] + '」写成可运行的最小例子，然后故意改坏一处，记录报错信息与定位过程。'
    );
    var drill = lesson(
      c[0] + ' · 练习与边界',
      '45 MIN',
      [
        '任务一：把示例输入换成空值、极值与超长输入，观察行为差异。',
        '任务二：删掉一个关键修饰符或类型标注，读懂编译器/解释器的报错。',
        '任务三：把同步实现改成异步或分批处理，比较执行顺序与资源占用。',
        '验收：三个任务都能说清「为什么这样改」「不改会怎样」。'
      ],
      null, lang.id,
      '练习课最常见的失败是「跑通了就算完」。跑通只是起点，能解释边界才是掌握。',
      '整理一页笔记：三个任务的现象、原因、结论各一行。'
    );
    return [concept, drill];
  }

  var TOOLS = [
    { k: 'pm', t: '依赖与包管理', pts: ['依赖声明写进清单文件，锁文件提交到仓库', '区分直接依赖与传递依赖，升级前读 changelog', '私有源与代理在企业内网是常态，先确认网络出口'], hw: '从零建一个项目，引入一个第三方库，锁定版本并记录升级步骤。' },
    { k: 'test', t: '测试与断言', pts: ['先写一个会失败的测试，再让它通过', '测试命名描述行为，不描述实现', '边界、异常、空数据三类用例缺一不可'], hw: '为核心函数补三个用例：正常、边界、异常。' },
    { k: 'debug', t: '调试与诊断', pts: ['断点优于打印，打印优于猜测', '先复现，再缩小范围，最后才改代码', '保留一份可复现的最小输入，修完用它回归'], hw: '用调试器单步走完一次请求，记录每一步的变量变化。' },
    { k: 'fmt', t: '格式化与静态检查', pts: ['格式交给工具，评审只看逻辑', '静态检查能提前发现一半的低级错误', '规则要进 CI，否则形同虚设'], hw: '接入格式化与检查工具，修掉全部告警并写进 CI。' },
    { k: 'build', t: '构建与产物', pts: ['区分开发构建与生产构建', '产物要可复现：同源码同版本应得到同样结果', '构建时间超过一分钟就要开始找原因'], hw: '打一次生产构建，记录产物体积与耗时，找出最大的三个依赖。' },
    { k: 'repl', t: '交互式实验', pts: ['不确定的语法先在小窗口验证', '交互环境适合验证类型与边界，不适合堆业务逻辑', '把验证过的片段沉淀成测试'], hw: '在交互环境里验证五个你「以为是这样」的语法细节。' },
    { k: 'play', t: '在线环境与分享', pts: ['最小可复现例子上传到在线环境，方便求助', '分享时附带版本号与输入', '不要把密钥与隐私数据放进公开片段'], hw: '把本课的一个例子放到在线环境，生成可分享链接。' }
  ];

  function toolStages(lang, spec) {
    var tools = spec.tools || {};
    var out = [];
    TOOLS.forEach(function (d) {
      out.push(lesson(
        d.t + '：' + (tools[d.k] || '标准工具链'),
        '50 MIN',
        d.pts.concat(['本课在 ' + lang.name + ' 生态里的对应工具：' + (tools[d.k] || '见官方文档') + '。']),
        null, lang.id,
        '工具链不是可选项。团队协作时，没有统一工具的项目，代码风格与构建结果都会漂移。',
        d.hw
      ));
    });
    return out;
  }

  function projectStages(lang, spec) {
    var out = [];
    (spec.projects || []).forEach(function (p, i) {
      out.push(lesson(
        '项目 ' + (i + 1) + '：' + p[0],
        (p[2] || 3) + ' 周',
        [
          p[1],
          '交付「' + p[0] + '」：可运行代码 + README，写清怎么跑、怎么测、已知限制。',
          '验收「' + p[0] + '」：别人照 README 能在 10 分钟内跑起来并看到预期结果。',
          '加分：为「' + p[0] + '」的主流程补一条端到端测试，覆盖它的核心输出。'
        ],
        null, lang.id,
        '项目做一半换需求是常态。先把最小闭环跑通，再谈架构。',
        '按交付清单自检一遍，把没做到的三项写进下一轮计划。'
      ));
    });
    out.push(lesson(
      '复盘：把项目变成经验',
      '60 MIN',
      [
        '哪些设计是猜的？猜错的成本有多大？',
        '哪一处调试花的时间最长？下次怎么更快定位？',
        '如果重写一次，会删掉哪三分之一代码？',
        '把结论写成三条可复用的检查项，放进下一个项目。'
      ],
      null, lang.id,
      '不复盘的项目等于白做。同样的坑会以另一种形式再来一次。',
      '写一份 500 字复盘，只写事实与决策，不写感想。'
    ));
    return out;
  }

  function ecoStages(lang, spec) {
    var libs = spec.libs || [];
    var list = libs.map(function (l) { return l[0] + '：' + l[1]; });
    var out = [];
    out.push(lesson(
      '生态地图：这个方向必知的库',
      '55 MIN',
      (list.length ? list : ['见官方包索引']).concat(['选库看三点：维护活跃度、文档质量、能否替换']),
      null, lang.id,
      '一次引入五个同类库，是新手项目臃肿的主因。先选一个用透。',
      '从清单里选一个库，读它的 README 与一个 issue，写下适用边界。'
    ));
    out.push(lesson(
      '社区、版本与迁移',
      '50 MIN',
      [
        '版本号读法：主版本变更意味着破坏性修改',
        '升级策略：小步、可回滚、有测试兜底',
        '遇到问题先搜 issue，再提最小复现',
        '长期维护的项目要锁定运行时版本'
      ],
      null, lang.id,
      '永远在最新版上开发、却不上生产，是常见的团队分裂源。',
      '查一次 ' + lang.name + ' 的版本发布记录，列出最近一次破坏性变更。'
    ));
    return out;
  }

  function quizStages(lang, spec) {
    var cs = spec.concepts || [];
    var pick = cs.slice(0, 5);
    var qs = pick.map(function (c, i) { return (i + 1) + '. ' + c[0] + ' —— 它解决什么问题？边界在哪？'; });
    var out = [];
    out.push(lesson(
      '自测：五个必须能讲清的概念',
      '40 MIN',
      qs.length ? qs : ['回顾本语言的核心概念'],
      null, lang.id,
      '能背定义不等于会。不看答案，用自己的话讲一遍，再写一个反例。',
      '每个概念写一句「什么时候不该用」。'
    ));
    out.push(lesson(
      '错题本：三类高频失败模式',
      '40 MIN',
      [
        '类型/内存类：编译器或运行时已经告诉你答案，回去读第一行报错。',
        '并发类：先确认共享了什么，再确认谁负责取消。',
        '边界类：空值、超长、超时、重复调用，四个方向各测一次。',
        '把每次踩坑写成「现象 → 根因 → 检查项」，三个月后回看。'
      ],
      null, lang.id,
      '同一类错误犯三次，说明缺的不是知识，是检查清单。',
      '建一个错题本文件，本周记录至少五条。'
    ));
    out.push(lesson(
      '总复习：一张图串起整门课',
      '45 MIN',
      [
        '把语言核心、工具链、项目三块画成一张图，标出依赖关系',
        '圈出你仍然含糊的三个点，回到对应课时重做练习',
        '把这张图贴在项目 README 里，作为团队共识'
      ],
      null, lang.id,
      '复习不是重读，是重建结构。图能画出来，才算真的懂。',
      '手绘这张图，拍照存档，一个月后再画一次对比。'
    ));
    return out;
  }

  function fromLessons(lang, spec) {
    var stages = [];
    var parts = spec.parts || [];
    var all = spec.lessons || [];
    var per = parts.length ? Math.ceil(all.length / parts.length) : 8;
    var base = lang.curriculum.length + 1;

    for (var i = 0; i < all.length; i += per) {
      var chunk = all.slice(i, i + per).map(function (x) {
        return {
          title: x[0],
          intro: x[1],
          meta: x[6] || '60 MIN',
          points: String(x[2] || '').split('|'),
          code: x[3] ? { lang: lang.id, src: x[3] } : null,
          pitfall: x[4] || '',
          homework: x[5] || '',
          ref: ref(lang)
        };
      });
      var pi = Math.floor(i / per);
      stages.push({
        no: pad(base + pi),
        title: parts[pi] || ('第 ' + (pi + 1) + ' 部分'),
        goal: (spec.goals && spec.goals[pi]) || ('第 ' + (pi + 1) + ' 组知识点'),
        lessons: chunk
      });
    }

    var projs = projectStages(lang, spec);
    if (projs.length) {
      stages.push({ no: pad(base + stages.length), title: '实战 · 项目阶梯', goal: '把知识变成可展示的工程', lessons: projs });
    }
    return stages;
  }

  function build(lang, spec) {
    if (spec.lessons && spec.lessons.length >= 20) return fromLessons(lang, spec);
    var stages = [];
    var cs = spec.concepts || [];
    var base = lang.curriculum.length + 1;

    function stage(title, goal, lessons) {
      stages.push({ no: pad(base++), title: title, goal: goal, lessons: lessons });
    }

    var groups = [];
    for (var gi = 0; gi < cs.length; gi += 4) groups.push(cs.slice(gi, gi + 4));

    groups.forEach(function (g, gi) {
      var lessons = [];
      g.forEach(function (c) { lessons = lessons.concat(conceptLessons(lang, c)); });
      var first = g[0] ? g[0][0] : '语言机制';
      var titleName = g.length > 1 ? (first + ' 等 ' + g.length + ' 个机制') : first;
      stage('深入 · ' + titleName, g.map(function (c) { return c[0]; }).join(' / '), lessons);
    });
    stage('工程化 · 工具链', '依赖、构建、测试、调试：把代码变成可交付的工程', toolStages(lang, spec).slice(0, 2));
    stage('实战 · 项目阶梯', '三个项目，从可运行到可维护', projectStages(lang, spec));

    return stages;
  }

  window.LANGS.forEach(function (lang) {
    var spec = SPECS[lang.id];
    if (!spec) return;
    var extra = build(lang, spec);
    lang.curriculum = lang.curriculum.concat(extra);
    lang.depth = 'full';
  });
})();

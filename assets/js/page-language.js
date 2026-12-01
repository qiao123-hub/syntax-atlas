/* 语言详情页 */
(function () {
  'use strict';
  var S = window.SYNTAX;
  var LANGS = S.LANGS;
  var params = new URLSearchParams(location.search);
  var id = params.get('lang');
  var lang = S.langById(id);

  if (!lang) {
    var body = document.getElementById('detail');
    body.innerHTML = '<div class="empty" style="padding:100px 0"><b>没有找到这门课</b>' +
      '链接可能过期了。去 <a href="catalog.html" style="border-bottom:1px solid var(--accent);color:var(--accent)">课程目录</a> 重新选择。' +
      '</div>';
    document.title = '课程未找到 · SYNTAX';
    var h1 = document.getElementById('langName');
    if (h1) h1.textContent = '404';
    var pos = document.getElementById('langPos');
    if (pos) pos.textContent = '这门课不在目录里。可能是链接拼写有误，或者课程已合并到其他条目。';
    var crumb = document.getElementById('crumbName');
    if (crumb) crumb.textContent = '未找到';
    document.getElementById('langTags').innerHTML = '';
    document.getElementById('langMeta').innerHTML = '';
    document.querySelector('.progress-box').style.display = 'none';
    return;
  }

  /* ---------- L1 零基础入门篇由 app.js 统一注入，这里只做层级标注 ---------- */
  function levelOf(title) {
    var t = String(title || '');
    if (/实战|项目|作品/.test(t)) return 'L5 · 知识扩展与实战';
    if (/深入|机制|原理|底层/.test(t)) return 'L4 · 熟练掌握';
    if (/工程化|并发|性能|交付|上线|事务|部署|测试/.test(t)) return 'L3 · 进阶';
    return 'L2 · 基础全掌握';
  }

  lang.curriculum.forEach(function (st) {
    st.level = levelOf(st.title);
  });

  var total = S.totalLessons(lang);
  var curDone = S.progress.count(lang.id);

  /* ---------- 头部 ---------- */
  document.title = lang.name + ' 课程 · SYNTAX 编程语言全书';
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', lang.name + ' 系统课程：' + lang.positioning + '。' + total + ' 节分阶段课程，含代码、常见坑、作业与官方文档索引。');

  document.getElementById('crumbName').textContent = lang.name;
  var h1 = document.getElementById('langName');
  h1.innerHTML = S.esc(lang.name) + '<span id="langCn">' + (lang.cn ? ' / ' + S.esc(lang.cn) : '') + '</span>';
  document.getElementById('langPos').textContent = lang.positioning + '。' + lang.blurb;

  document.getElementById('langTags').innerHTML =
    lang.tags.map(function (t, i) {
      return '<span class="chip' + (i === 0 ? ' chip--accent' : '') + '">' + S.esc(t) + '</span>';
    }).join('') +
    (lang.depth === 'full'
      ? '<span class="chip chip--pine">深度课程</span>'
      : '<span class="chip">精讲课程</span>');

  function diffBars(n) {
    var out = '<span class="diff">';
    for (var i = 1; i <= 4; i++) out += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return out + '</span>';
  }

  document.getElementById('langMeta').innerHTML =
    '<div class="lang-meta__row"><dt>难度</dt><dd style="display:flex;align-items:center;gap:8px;justify-content:flex-end">' + diffBars(lang.difficulty) + ' ' + S.difficultyLabel(lang.difficulty) + '</dd></div>' +
    '<div class="lang-meta__row"><dt>版本基线</dt><dd>' + S.esc(lang.version) + '</dd></div>' +
    '<div class="lang-meta__row"><dt>类型系统</dt><dd>' + S.esc(lang.typing) + '</dd></div>' +
    '<div class="lang-meta__row"><dt>编程范式</dt><dd style="max-width:180px">' + S.esc(lang.paradigm) + '</dd></div>' +
    '<div class="lang-meta__row"><dt>首发年份</dt><dd>' + lang.year + '</dd></div>' +
    '<div class="lang-meta__row"><dt>课程体量</dt><dd>' + lang.curriculum.length + ' 阶段 / ' + total + ' 节</dd></div>';

  /* ---------- 进度 ---------- */
  function updateProgress() {
    var n = S.progress.count(lang.id);
    var pct = total ? Math.min(100, Math.round(n / total * 100)) : 0;
    document.getElementById('progressText').textContent = n + ' / ' + total + '　' + pct + '%';
    document.getElementById('progressFill').style.width = pct + '%';
    Array.prototype.forEach.call(document.querySelectorAll('[data-done]'), function (b) {
      var done = S.progress.isDone(lang.id, b.getAttribute('data-done'));
      b.classList.toggle('on', done);
      b.textContent = done ? '已完成' : '标记完成';
    });
  }

  /* ---------- 教师按 ---------- */
  var noteHtml = '';
  if (lang.teacherNote) {
    noteHtml =
      '<section class="detail-sec" id="note" style="padding-top:34px">' +
        '<div class="teacher-note">' + lang.teacherNote +
          '<span class="teacher-note__sign">— 讲师按 · ' + S.esc(lang.name) + ' 课程</span>' +
        '</div>' +
        '<div style="margin-top:22px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
          '<span class="filter-label">适用场景</span>' +
          lang.useCases.map(function (u) { return '<span class="chip">' + S.esc(u) + '</span>'; }).join('') +
        '</div>' +
      '</section>';
  }

  /* ---------- 课程 ---------- */
  var coreNote = lang.depth === 'core'
    ? '<div style="margin-top:26px;padding:14px 18px;background:var(--paper-2);border-left:2px solid var(--pine);font-size:12.5px;line-height:1.8;color:var(--ink-2);max-width:78ch">' +
      '<b style="font-family:var(--mono);font-size:9.5px;letter-spacing:.12em;color:var(--pine);text-transform:uppercase;margin-right:8px">精讲版</b>' +
      '本课用 ' + total + ' 节建立语言的核心心智模型与工程要点，配套项目阶梯与扩展清单；适合作为第二语言、选修或团队内部分享。需要逐章全覆盖时，按页末「官方文档」顺序补读。</div>'
    : '';

  var curHtml = '<section class="detail-sec" id="curriculum">' +
    '<div class="detail-sec__head"><h2>课程大纲</h2><span>' + lang.curriculum.length + ' STAGES / ' + total + ' LESSONS</span></div>';

  lang.curriculum.forEach(function (stage, si) {
    curHtml += '<div class="stage">' +
      '<div class="stage__head">' +
        '<span class="stage__no">' + String(si + 1).padStart(2, '0') + '</span>' +
        '<div><div class="stage__lvl">' + S.esc(stage.level || '') + '</div>' +
        '<div class="stage__title">' + S.esc(stage.title) + '</div>' +
        '<div class="stage__goal">' + S.esc(stage.goal) + '</div></div>' +
        '<span class="stage__count">' + stage.lessons.length + ' 节</span>' +
      '</div>';

    stage.lessons.forEach(function (ls, li) {
      var key = si + '-' + li;
      curHtml += '<details class="lesson" data-key="' + key + '"' + (si === 0 && li === 0 ? ' open' : '') + '>' +
        '<summary>' +
          '<span class="lesson__idx">' + String(si + 1).padStart(2, '0') + '.' + String(li + 1).padStart(2, '0') + '</span>' +
          '<span class="lesson__title">' + S.esc(ls.title) + '</span>' +
          '<span class="lesson__meta">' + S.esc(ls.meta || '') + '</span>' +
          '<span class="lesson__plus" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="lesson__body">' +
          '<div class="lesson__quick">' +
            (ls.intro ? '<p class="lesson__intro">' + S.esc(ls.intro) + '</p>' : '') +
            '<div class="lesson__cols">' +
              '<div class="lesson__block"><h5>本节要点</h5><ul class="lesson__points">' +
                (ls.points || []).map(function (p) { return '<li>' + S.esc(p) + '</li>'; }).join('') +
              '</ul></div>' +
              '<div class="lesson__block"><h5>讲师提醒</h5>' +
                (ls.pitfall ? '<div class="pitfall" style="margin-top:0"><b>常见坑</b>　' + S.esc(ls.pitfall) + '</div>' : '') +
                (ls.homework ? '<div class="homework"><b>作业</b>' + S.esc(ls.homework) + '</div>' : '') +
              '</div>' +
            '</div>' +
            (ls.code ? '<div class="lesson__code-wrap">' + S.codeBlock(ls.code) + '</div>' : '') +
            '<div class="lesson__foot">' +
              (ls.ref ? '<a class="ref-link" href="' + ls.ref.url + '" target="_blank" rel="noopener">官方参考 ↗ ' + S.esc(ls.ref.label) + '</a>' : '') +
              '<button class="done-btn" type="button" data-done="' + key + '">标记完成</button>' +
            '</div>' +
          '</div>' +
          '<div class="lec-slot" data-slot="' + key + '" data-si="' + si + '" data-li="' + li + '"></div>' +
        '</div>' +
      '</details>';
    });
    curHtml += '</div>';
  });
  curHtml += '</section>';

  /* ---------- 扩展 ---------- */
  var extHtml = '';
  if (lang.extensions && lang.extensions.length) {
    extHtml = '<section class="detail-sec" id="extensions">' +
      '<div class="detail-sec__head"><h2>课外扩展</h2><span>BEYOND THE SYNTAX</span></div>' +
      '<div class="ext-grid">' + lang.extensions.map(function (e) {
        return '<div class="ext-cell"><span class="ext-cell__tag">' + S.esc(e.tag) + '</span>' +
          '<h4>' + S.esc(e.title) + '</h4><p>' + S.esc(e.desc) + '</p></div>';
      }).join('') + '</div></section>';
  }

  /* ---------- 项目 ---------- */
  var projHtml = '';
  if (lang.projects && lang.projects.length) {
    projHtml = '<section class="detail-sec" id="projects">' +
      '<div class="detail-sec__head"><h2>项目阶梯</h2><span>SHIP SOMETHING</span></div>' +
      '<div class="proj-list">' + lang.projects.map(function (p, pi) {
        return '<details class="proj-item" data-proj="' + pi + '">' +
          '<summary class="proj-row">' +
            '<span class="proj-row__lvl">' + S.esc(p.level) + '</span>' +
            '<div><div class="proj-row__title">' + S.esc(p.title) + '</div>' +
            '<div class="proj-row__desc" style="margin-top:4px">' + S.esc(p.desc) + '</div></div>' +
            '<span class="proj-row__week">' + S.esc(p.weeks) + '</span>' +
            '<span class="proj-row__stack">' + S.esc(p.stack) + '</span>' +
            '<span class="proj-item__hint">展开手册</span>' +
          '</summary>' +
          '<div class="proj-slot"></div>' +
        '</details>';
      }).join('') + '</div></section>';
  }

  /* ---------- 资源 ---------- */
  var resHtml = '<section class="detail-sec" id="resources">' +
    '<div class="detail-sec__head"><h2>资源与文档</h2><span>PRIMARY SOURCES</span></div>' +
    '<div class="res-grid">' +
      '<div class="res-cell"><h4>官方文档</h4>' +
        lang.official.map(function (r) {
          return '<a href="' + r.url + '" target="_blank" rel="noopener">' + S.esc(r.label) + '<small>' + S.esc(r.note || '') + '</small></a>';
        }).join('') + '</div>' +
      '<div class="res-cell"><h4>视频与课程</h4>' +
        (lang.video || []).map(function (r) {
          return '<a href="' + r.url + '" target="_blank" rel="noopener">' + S.esc(r.label) + '<small>' + S.esc(r.note || '') + '</small></a>';
        }).join('') + '</div>' +
      '<div class="res-cell"><h4>生态工具</h4>' +
        (lang.ecosystem || []).map(function (r) {
          return '<div style="padding:6px 0;border-bottom:1px solid var(--rule)"><div style="font-size:13px">' + S.esc(r.name) + '</div>' +
            '<div style="font-size:11.5px;color:var(--ink-3);margin-top:2px">' + S.esc(r.desc) + '</div></div>';
        }).join('') + '</div>' +
    '</div></section>';

  /* ---------- 上下篇 ---------- */
  var idx = LANGS.indexOf(lang);
  var prev = idx > 0 ? LANGS[idx - 1] : null;
  var next = idx < LANGS.length - 1 ? LANGS[idx + 1] : null;
  var backLink = '<a href="catalog.html"><span class="pager__label">返回目录</span><span class="pager__name">全部 49 门课程</span></a>';
  var pager = '<nav class="pager" aria-label="课程导航">' +
    (prev ? '<a href="language.html?lang=' + prev.id + '"><span class="pager__label">← 上一门</span><span class="pager__name">' + S.esc(prev.name) + '</span></a>' : backLink) +
    (next ? '<a href="language.html?lang=' + next.id + '"><span class="pager__label">下一门 →</span><span class="pager__name">' + S.esc(next.name) + '</span></a>' : backLink) +
  '</nav>';

  var related = LANGS.filter(function (l) {
    return l.id !== lang.id && (l.cats || []).some(function (c) { return (lang.cats || []).indexOf(c) > -1; });
  }).sort(function (a, b) {
    function rank(l) {
      var cats = l.cats || [];
      var primary = (lang.cats || [])[0];
      return cats.indexOf(primary) > -1 ? 0 : 1;
    }
    return rank(a) - rank(b);
  }).slice(0, 4);
  var relHtml = related.length ? '<section class="detail-sec">' +
    '<div class="detail-sec__head"><h2>同方向课程</h2><span>KEEP GOING</span></div>' +
    '<div class="rel-grid">' + related.map(function (l) {
      return '<a class="rel-cell" href="language.html?lang=' + l.id + '">' +
        '<div><div class="rel-cell__name">' + S.esc(l.name) + '</div>' +
        '<div class="rel-cell__desc">' + S.esc(l.positioning) + '</div></div>' +
        '<span class="rel-cell__arw">↗</span></a>';
    }).join('') + '</div></section>' : '';

  document.getElementById('detail').innerHTML = noteHtml + coreNote + curHtml + extHtml + projHtml + resHtml + relHtml + pager;

  /* ---------- 讲义懒加载 ---------- */
  function flatIndex(si, li) {
    var n = 0;
    for (var i = 0; i < si; i++) n += lang.curriculum[i].lessons.length;
    return n + li;
  }
  function flatAt(n) {
    for (var i = 0; i < lang.curriculum.length; i++) {
      if (n < lang.curriculum[i].lessons.length) return [i, n, lang.curriculum[i].lessons[n]];
      n -= lang.curriculum[i].lessons.length;
    }
    return null;
  }
  /* ---------- L1 第 5–10 章：跨语言通识课的定位与「本语言对照」 ----------
     这几章讲的是循环、函数、容器、字符串、IO、错误处理等通用编程概念，
     讲义主体以 Python 作演示语言（概念最容易看清），但每门语言的页面都必须
     给出「同一概念在本语言里怎么写」，否则就成了「拿 Python 课冒充 49 门语言」。
     数据直接取该语言档案里的真实代码（BGN[langId].loop/func/array/str/io/err），
     保证标签、语言、代码三者一致。 */
  var UNIV_L1 = {
    ch5: { kind: 'loop', name: '循环' },
    ch6: { kind: 'func', name: '函数' },
    ch7: { kind: 'array', name: '列表与字典' },
    ch8: { kind: 'str', name: '字符串' },
    ch9: { kind: 'io', name: '输入、输出与文件' },
    ch10: { kind: 'err', name: '错误处理' }
  };

  function l1Note(bgn, lang) {
    var u = UNIV_L1[bgn];
    if (!u) return '';
    var nm = S.esc(lang.name || lang.id);
    return '<div class="langnote">' +
      '<b class="langnote__tag">通用通识课 · 双轨</b>' +
      '<p>本章讲<b>所有编程语言通用的「' + S.esc(u.name) + '」概念</b>。读法是：先看下面这段<b>用 ' + nm +
      ' 写的完整代码</b>（你要学的语言的真实写法），再用正文把原理吃透。' +
      '正文为了讲清概念本身，用 <b>Python</b> 作参考语言——里面每段 Python 代码都会标成「参考 · PYTHON」，' +
      '它不是把你学的 ' + nm + ' 换成了 Python，而是帮你先看懂「这件事在做什么」。</p>' +
      '</div>';
  }

  function l1Bridge(bgn, prof, lang) {
    var u = UNIV_L1[bgn];
    if (!u || !prof) return '';
    var item = prof[u.kind];
    var src = item && item.code ? item.code : '';
    if (!src) return '';
    var nm = S.esc(lang.name || lang.id);
    var body = '<div class="langbridge">' +
      '<div class="langbridge__head"><b>先看你的语言：' + nm + ' 里的「' + S.esc(u.name) + '」</b>' +
      '<span>这是完整可抄的写法，建议先扫一眼，再读下面的通用讲解</span></div>' +
      '<div class="bgn-code">' + S.codeBlock({ lang: lang.id, src: src }) + '</div>';
    if (item.tokens && item.tokens.length) {
      body += '<div class="bgn-tokens">' + item.tokens.map(function (t) {
        return '<div class="bgn-token"><code>' + S.esc(t[0]) + '</code><p>' + S.esc(t[1]) + '</p></div>';
      }).join('') + '</div>';
    }
    body += '<p class="langbridge__hint">下面正文用 Python 讲通用原理，读的时候对照这段 ' + nm +
      ' 代码看；把代码抄进练习场跑一遍、改一个数字，你就真正掌握了它在 ' + nm + ' 里的用法。</p>';
    /* 第 7 章标题是「列表与字典」，但 BGN 只给了数组/列表。键值容器的差异必须讲清楚，
       否则读者会以为「数组 == 字典」。 */
    if (bgn === 'ch7') {
      body += '<p class="langbridge__hint langbridge__hint--note">注意：上面演示的是<b>有序的列表 / 数组</b>。' +
        '键值容器（字典 / Map / Hash）各语言差异很大——有内置字典的语言（Python dict、JS Map、Java HashMap、' +
        'Go map、Ruby Hash、PHP 数组）直接用语言自带的即可；C 这类没有内置字典的，通常用结构体数组或哈希库模拟。' +
        '具体写法见该语言的专章。</p>';
    }
    body += '</div>';
    /* ch10 额外补一段「类」的对照，错误处理与类是同章两个主题 */
    if (bgn === 'ch10' && prof.cls && prof.cls.code) {
      body += '<div class="langbridge langbridge--sub">' +
        '<div class="langbridge__head"><b>用 ' + nm + ' 写「类」</b>' +
        '<span>把数据和操作打包在一起</span></div>' +
        '<div class="bgn-code">' + S.codeBlock({ lang: lang.id, src: prof.cls.code }) + '</div>' +
        '</div>';
    }
    return body;
  }

  function learnerNav(si, li) {
    var n = flatIndex(si, li);
    var p = n > 0 ? flatAt(n - 1) : null;
    var q = flatAt(n + 1);
    var prevBtn = p
      ? '<button type="button" class="lec-nav__btn" data-goto="' + p[0] + '-' + p[1] + '"><span>← 上一章</span><b>' + S.esc(p[2].title) + '</b></button>'
      : '<span class="lec-nav__phantom"></span>';
    var nextBtn = q
      ? '<button type="button" class="lec-nav__btn lec-nav__btn--next" data-goto="' + q[0] + '-' + q[1] + '"><span>下一章 →</span><b>' + S.esc(q[2].title) + '</b></button>'
      : '<span class="lec-nav__phantom"></span>';
    var doneBtn = q
      ? '<button type="button" class="lec-nav__done" data-next-done="' + q[0] + '-' + q[1] + '">学完这章，进入下一章 →</button>'
      : '<button type="button" class="lec-nav__done" disabled>全书已读完</button>';
    return '<div class="lec-nav">' + prevBtn + doneBtn + nextBtn + '</div>';
  }

  function fillLecture(d) {
    var slot = d && d.querySelector('.lec-slot');
    if (!slot || slot.getAttribute('data-filled')) return;
    var si = +slot.getAttribute('data-si'), li = +slot.getAttribute('data-li');
    var st = lang.curriculum[si];
    if (!st || !st.lessons[li]) return;
    var ls = st.lessons[li];

    if (ls.bgn) {
      var fn = S.beginnerChapters && S.beginnerChapters[ls.bgn];
      var prof = window.BGN && window.BGN[lang.id];
      if (!fn || !prof) {
        slot.setAttribute('data-filled', '1');
        slot.innerHTML = '<div class="lec"><p class="lec__p">这一章的讲义还在生成中，请先看下一章。</p></div>';
        return;
      }
      slot.setAttribute('data-filled', '1');
      var ex = S.exampleDeep ? S.exampleDeep(prof, ls.bgn, lang) : '';
      var note = l1Note(ls.bgn, lang);
      var bridge = l1Bridge(ls.bgn, prof, lang);
      /* 双轨结构：先给「本语言怎么写」（bridge），再读「通用概念的讲解」（fn，Python 作参考语言），
         最后是拓展示例。这样非 Python 读者一打开就见到自己的语言，而不是连读 90% Python。 */
      S.__curLang = lang.id;
      slot.innerHTML = '<div class="lec lec--bgn">' + note + bridge + fn(prof, lang) + ex + learnerNav(si, li) + '</div>';
      return;
    }

    if (!S.depthLesson) return;
    slot.setAttribute('data-filled', '1');
    slot.innerHTML = S.depthLesson(ls, lang, si, li, lang.curriculum) + learnerNav(si, li);
  }

  function openLesson(key) {
    var d = document.querySelector('.lesson[data-key="' + key + '"]');
    if (!d) return;
    Array.prototype.forEach.call(document.querySelectorAll('.lesson[open]'), function (x) {
      if (x !== d) x.open = false;
    });
    d.open = true;
    fillLecture(d);
    d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.addEventListener('click', function (e) {
    var goto = e.target.closest('[data-goto]');
    if (goto) { openLesson(goto.getAttribute('data-goto')); return; }

    var nd = e.target.closest('[data-next-done]');
    if (nd) {
      var cur = nd.closest('.lesson');
      if (cur && !S.progress.isDone(lang.id, cur.getAttribute('data-key'))) {
        S.progress.toggle(lang.id, cur.getAttribute('data-key'));
      }
      updateProgress();
      var nx = nd.getAttribute('data-next-done');
      if (nx) { openLesson(nx); S.toast('已标记完成，进入下一章'); }
      return;
    }

    var sum = e.target.closest('.lesson > summary');
    if (sum) { fillLecture(sum.parentElement); return; }

    var ps = e.target.closest('.proj-item > summary');
    if (ps) {
      var pd = ps.parentElement, slot = pd.querySelector('.proj-slot');
      if (slot && !slot.getAttribute('data-filled') && S.projectGuide) {
        slot.setAttribute('data-filled', '1');
        slot.innerHTML = S.projectGuide(lang.projects[+pd.getAttribute('data-proj')], lang);
      }
      return;
    }

    var b = e.target.closest('[data-done]');
    if (!b) return;
    var key = b.getAttribute('data-done');
    var nowDone = S.progress.toggle(lang.id, key);
    updateProgress();
    S.toast(nowDone ? '已标记完成' : '已取消完成');
  });

  // 默认展开的第一章直接填好，避免用户点开才看到空白
  Array.prototype.forEach.call(document.querySelectorAll('.lesson[open]'), fillLecture);
  updateProgress();
})();

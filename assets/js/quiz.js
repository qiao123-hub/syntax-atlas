/* 实战题库交互 · 语言选择、答题判题、进度与错题本
 * 数据来自 window.QUIZ_BANK（quiz-bank.js），49 门语言每门 ≥500 题。
 */
(function () {
  'use strict';
  var BANK = window.QUIZ_BANK || {};
  var LANGS = window.LANGS || [];
  var STORE_KEY = 'syntax.quiz.progress.v1';

  var state = {
    lang: 'python',
    list: [],
    idx: 0,
    answered: {},      // qid -> {pick, correct}
    filter: 'all',     // all | wrong | unanswered
    tag: 'all'
  };

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state.answered)); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\n/g, '<br>');
  }

  function root() { return document.getElementById('quizApp'); }

  function langSelect() {
    var sel = document.getElementById('quizLang');
    if (!sel) return;
    var opts = LANGS.map(function (l) {
      var n = (BANK[l.id] || []).length;
      return '<option value="' + l.id + '">' + l.name + (l.cn ? ' · ' + l.cn : '') + '（' + n + ' 题）</option>';
    }).join('');
    sel.innerHTML = opts;
    var saved = 'python';
    try { saved = localStorage.getItem('syntax.quiz.last') || 'python'; } catch (e) {}
    sel.value = BANK[saved] ? saved : 'python';
    state.lang = sel.value;
  }

  function rebuild() {
    state.list = (BANK[state.lang] || []).slice();
    state.idx = 0;
  }

  function filtered() {
    var all = state.list;
    var answered = state.answered;
    return all.filter(function (q) {
      var a = answered[q.id];
      if (state.tag !== 'all' && q.tag !== state.tag) return false;
      if (state.filter === 'wrong') return a && !a.correct;
      if (state.filter === 'unanswered') return !a;
      return true;
    });
  }

  function stats() {
    var total = state.list.length, done = 0, right = 0;
    state.list.forEach(function (q) {
      var a = state.answered[q.id];
      if (a) { done++; if (a.correct) right++; }
    });
    return { total: total, done: done, right: right, wrong: done - right };
  }

  function renderStats() {
    var box = document.getElementById('quizStats');
    if (!box) return;
    var s = stats();
    var rate = s.done ? Math.round(s.right / s.done * 100) : 0;
    box.innerHTML =
      '<div class="qstat"><b>' + s.total + '</b><span>总题数</span></div>' +
      '<div class="qstat"><b>' + s.done + '</b><span>已作答</span></div>' +
      '<div class="qstat"><b>' + s.right + '</b><span>答对</span></div>' +
      '<div class="qstat qstat--rate"><b>' + rate + '%</b><span>正确率</span></div>' +
      '<div class="qbar"><i style="width:' + (s.total ? Math.round(s.done / s.total * 100) : 0) + '%"></i></div>';
  }

  function renderTags() {
    var box = document.getElementById('quizTags');
    if (!box) return;
    var counts = {};
    state.list.forEach(function (q) { counts[q.tag] = (counts[q.tag] || 0) + 1; });
    var tags = ['all'].concat(Object.keys(counts));
    box.innerHTML = tags.map(function (t) {
      var label = t === 'all' ? '全部' : t;
      var n = t === 'all' ? state.list.length : counts[t];
      return '<button type="button" class="qtag' + (state.tag === t ? ' on' : '') + '" data-tag="' + esc(t) + '">' +
        esc(label) + '<em>' + n + '</em></button>';
    }).join('');
  }

  function renderFilters() {
    var box = document.getElementById('quizFilters');
    if (!box) return;
    var s = stats();
    var fs = [['all', '全部题目'], ['wrong', '错题（' + s.wrong + '）'], ['unanswered', '未作答']];
    box.innerHTML = fs.map(function (f) {
      return '<button type="button" class="qfilter' + (state.filter === f[0] ? ' on' : '') + '" data-filter="' + f[0] + '">' + f[1] + '</button>';
    }).join('');
  }

  function renderQuestion() {
    var box = document.getElementById('quizCard');
    if (!box) return;
    var list = filtered();
    if (!list.length) {
      box.innerHTML = '<div class="qempty">这里还没有题目。切换筛选条件或语言试试。</div>';
      updateNav(0, 0);
      return;
    }
    if (state.idx >= list.length) state.idx = 0;
    var q = list[state.idx];
    var a = state.answered[q.id];
    var opts = q.options.map(function (o, i) {
      var cls = 'qopt';
      if (a) {
        if (i === q.answer) cls += ' is-right';
        else if (i === a.pick) cls += ' is-wrong';
      }
      return '<button type="button" class="' + cls + '" data-opt="' + i + '"' + (a ? ' disabled' : '') + '>' +
        '<span class="qopt__k">' + String.fromCharCode(65 + i) + '</span>' +
        '<span class="qopt__t">' + esc(o) + '</span></button>';
    }).join('');

    var why = '';
    if (a) {
      var ansChar = String.fromCharCode(65 + q.answer);
      why = '<div class="qwhy' + (a.correct ? ' is-ok' : ' is-no') + '">' +
        '<div class="qwhy__hd">' + (a.correct ? '✓ 答对了' : '✗ 答错了') + ' · 正确答案 ' + ansChar + '</div>' +
        '<p>' + esc(q.why) + '</p></div>';
    }

    box.innerHTML =
      '<div class="qcard__top"><span class="qcard__tag">' + esc(q.tag) + '</span>' +
      '<span class="qcard__pos">第 ' + (state.idx + 1) + ' / ' + list.length + ' 题</span></div>' +
      '<div class="qcard__stem">' + esc(q.stem) + '</div>' +
      '<div class="qopts">' + opts + '</div>' + why;
    updateNav(state.idx + 1, list.length);
  }

  function updateNav(cur, total) {
    var el = document.getElementById('quizPos');
    if (el) el.textContent = total ? (cur + ' / ' + total) : '0 / 0';
  }

  function render() {
    renderStats();
    renderTags();
    renderFilters();
    renderQuestion();
  }

  function answer(idx) {
    var list = filtered();
    var q = list[state.idx];
    if (!q || state.answered[q.id]) return;
    state.answered[q.id] = { pick: idx, correct: idx === q.answer };
    saveProgress();
    renderStats();
    renderQuestion();
    renderFilters();
  }

  function move(delta) {
    var list = filtered();
    if (!list.length) return;
    state.idx = (state.idx + delta + list.length) % list.length;
    renderQuestion();
  }

  function bind() {
    var sel = document.getElementById('quizLang');
    if (sel) sel.addEventListener('change', function () {
      state.lang = sel.value;
      state.tag = 'all'; state.filter = 'all';
      try { localStorage.setItem('syntax.quiz.last', sel.value); } catch (e) {}
      rebuild(); render();
    });

    document.getElementById('quizTags').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tag]');
      if (!b) return;
      state.tag = b.getAttribute('data-tag'); state.idx = 0; render();
    });
    document.getElementById('quizFilters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      state.filter = b.getAttribute('data-filter'); state.idx = 0; render();
    });
    document.getElementById('quizCard').addEventListener('click', function (e) {
      var b = e.target.closest('[data-opt]');
      if (b) answer(+b.getAttribute('data-opt'));
    });
    var prev = document.getElementById('quizPrev');
    var next = document.getElementById('quizNext');
    if (prev) prev.addEventListener('click', function () { move(-1); });
    if (next) next.addEventListener('click', function () { move(1); });
    var reset = document.getElementById('quizReset');
    if (reset) reset.addEventListener('click', function () {
      if (!window.confirm('清空当前语言的答题记录？')) return;
      state.list.forEach(function (q) { delete state.answered[q.id]; });
      saveProgress(); state.idx = 0; render();
    });
    document.addEventListener('keydown', function (e) {
      if (!root() || document.hidden) return;
      var inQuiz = e.target.closest && e.target.closest('#quizApp');
      if (!inQuiz) return;
      if (/^[1-4]$/.test(e.key)) answer(+e.key - 1);
      else if (e.key === 'ArrowLeft') move(-1);
      else if (e.key === 'ArrowRight') move(1);
    });
  }

  function init() {
    if (!root()) return;
    state.answered = loadProgress();
    langSelect();
    rebuild();
    bind();
    render();
    window.__QUIZ_READY = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

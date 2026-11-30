/* SYNTAX · 在线运行引擎：JS / Python / HTML */
(function () {
  'use strict';

  var seq = 0;
  var pending = {};

  var RUNNABLE = { javascript: 1, js: 1, python: 1, py: 1, htmlcss: 1, html: 1 };

  function canRun(lang) {
    return !!RUNNABLE[String(lang || '').toLowerCase()];
  }

  function errText(err) {
    var m = err && err.message ? err.message : String(err);
    if (/Failed to fetch|NetworkError|ERR_CERT|ERR_CONNECTION|Load failed/i.test(m)) {
      return '✗ 无法连接编译服务。常见原因：网络不通、公司或校园代理的证书不被浏览器信任、服务临时故障。\n' +
        '请检查网络后重试；若在代理环境下，需要先让浏览器信任代理根证书。\n原始信息：' + m;
    }
    return '✗ ' + m;
  }

  /* ---------------- JavaScript ---------------- */
  function runJS(code, timeout) {
    return new Promise(function (resolve) {
      var id = 'js' + (++seq);
      var lines = [];
      var done = false;
      var timer;

      pending[id] = {
        push: function (t) { lines.push(t); },
        finish: function () {
          if (done) return;
          done = true;
          clearTimeout(timer);
          delete pending[id];
          if (frame.parentNode) frame.parentNode.removeChild(frame);
          resolve(lines.length ? lines.join('\n') : '(没有输出)');
        }
      };

      var safe = String(code).replace(/<\/script/gi, '<\\/script');
      var doc = '<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;font:12px ui-monospace,monospace;color:#e8e4d9;background:#161613}</style></head><body><script>\n' +
        '(function(){\n' +
        '  var ID=' + JSON.stringify(id) + ';\n' +
        '  function send(type,text){ parent.postMessage({__syn:1,id:ID,type:type,text:String(text)}, "*"); }\n' +
        '  function fmt(a){ try { if (typeof a === "object" && a !== null) return JSON.stringify(a); return String(a); } catch(e){ return String(a); } }\n' +
        '  ["log","info","warn","error"].forEach(function(k){\n' +
        '    var orig = console[k];\n' +
        '    console[k] = function(){ send(k === "error" ? "error" : "out", Array.prototype.map.call(arguments, fmt).join(" ")); orig.apply(console, arguments); };\n' +
        '  });\n' +
        '  window.onerror = function(m, s, l){ send("error", m + " (line " + l + ")"); send("done", ""); return true; };\n' +
        '  window.addEventListener("unhandledrejection", function(e){ send("error", "未处理的 Promise 拒绝: " + (e.reason && e.reason.message || e.reason)); });\n' +
        '  try {\n' + safe + '\n  } catch (e) { send("error", e.name + ": " + e.message); }\n' +
        '  setTimeout(function(){ send("done", ""); }, 30);\n' +
        '})();\n' +
        '<\/script></body></html>';

      var frame = document.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.setAttribute('aria-hidden', 'true');
      frame.style.cssText = 'position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none';
      frame.srcdoc = doc;
      document.body.appendChild(frame);

      timer = setTimeout(function () {
        var p = pending[id];
        if (p) { p.push('✗ 执行超时（4 秒）。检查是否有死循环。'); p.finish(); }
      }, timeout || 4000);
    });
  }

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || !d.__syn) return;
    var p = pending[d.id];
    if (!p) return;
    if (d.type === 'done') p.finish();
    else p.push((d.type === 'error' ? '✗ ' : '') + d.text);
  });

  /* ---------------- HTML ---------------- */
  function runHTML(code) {
    return Promise.resolve({ html: code });
  }

  /* ---------------- 统一入口 ---------------- */
  function run(code, lang) {
    var l = String(lang || '').toLowerCase();
    if (l === 'htmlcss' || l === 'html') return runHTML(code);
    if (l === 'javascript' || l === 'js') return runJS(code);
    if (window.SYNTAX_COMPILE) return window.SYNTAX_COMPILE.compile(code, l);
    return Promise.reject(new Error('编译服务脚本未加载'));
  }

  function renderResult(res, out) {
    if (res && res.html != null) {
      out.innerHTML = '';
      var f = document.createElement('iframe');
      f.setAttribute('sandbox', 'allow-scripts');
      f.style.cssText = 'width:100%;height:220px;border:0;background:#fff;border-radius:2px';
      f.srcdoc = res.html;
      out.appendChild(f);
      return;
    }
    if (res && res.unsupported) {
      out.innerHTML = '<div class="run-note">' + esc(res.hint || '该语言暂无在线编译服务。') +
        (res.link ? '<br><a href="' + esc(res.link) + '" target="_blank" rel="noopener">打开官方运行环境 ↗</a>' : '') + '</div>';
      return;
    }
    if (res && res.serviceFault) {
      var raw = String(res.raw || '');
      var net = /Failed to fetch|NetworkError|ERR_CERT|ERR_CONNECTION|Load failed|编译服务返回 5/i.test(raw);
      var title = net ? '⚠ 无法连接编译服务' : '⚠ 该语言的在线运行服务暂时不可用';
      var body = net
        ? '看起来是网络或代理证书的问题，并非代码写错。请检查网络后重试；在校园 / 公司代理环境下，需要让浏览器信任代理根证书。'
        : '这不是你的代码写错，而是远程编译服务当前故障或正在维护。可以稍后点「运行」重试（通常几分钟内恢复），或把代码复制到本地开发环境执行。';
      var tip = '<div class="run-note run-note--fault"><b>' + esc(title) + '</b><br>' + esc(body) +
        '<details class="run-note__raw"><summary>技术信息（可折叠）</summary><code>' + esc(raw) + '</code></details></div>';
      out.innerHTML = tip;
      return;
    }
    var parts = [];
    if (res.note) parts.push('// ' + res.note);
    if (res.out) parts.push(res.out);
    if (res.err) parts.push((res.ok === false ? '✗ 编译/运行错误\n' : '⚠ stderr\n') + res.err);
    if (res.err && /command not found|not recognized as|No such file or directory|Permission denied/i.test(res.err)) {
      parts.push('// 这段命令依赖你本机的工具链或文件（uv / cargo / sdkman / perf / 项目源码等），\n' +
        '// 远程沙箱不提供这些环境。把上面的命令复制到本机终端执行即可，这里的报错属正常现象。');
    }
    out.textContent = parts.length ? parts.join('\n\n') : '(没有输出)';
  }

  /* ---------------- 代码块按钮 ---------------- */
  function bindBlocks() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-run]');
      if (!btn) return;
      var box = btn.closest('.code');
      if (!box) return;
      var codeEl = box.querySelector('code');
      var out = box.querySelector('.code__out');
      var lang = box.getAttribute('data-lang');
      if (!codeEl || !out) return;

      out.hidden = false;
      out.textContent = '正在编译运行（首次调用需要 1–3 秒）…';
      btn.disabled = true;

      run(codeEl.textContent, lang).then(function (res) {
        renderResult(res, out);
      }).catch(function (err) {
        out.textContent = errText(err);
      }).then(function () {
        btn.disabled = false;
      });
    });
  }

  /* ---------------- 练习场 ---------------- */
  function initPlayground() {
    var root = document.getElementById('pg');
    if (!root) return;
    var ta = document.getElementById('pgCode');
    var out = document.getElementById('pgOut');
    var sel = document.getElementById('pgLang');
    var gutter = document.getElementById('pgGutter');
    var runBtn = document.getElementById('pgRun');
    var status = document.getElementById('pgStatus');

    var SAMPLES = {
      javascript: 'const nums = [3, 1, 4, 1, 5, 9, 2, 6];\n\nconst sorted = [...nums].sort((a, b) => a - b);\nconsole.log("原数组:", nums.join(","));\nconsole.log("排序后:", sorted.join(","));\n\nconst sum = sorted.reduce((a, b) => a + b, 0);\nconsole.log("总和:", sum, "平均:", (sum / sorted.length).toFixed(2));',
      python: 'from collections import Counter\n\ntext = "the quick brown fox jumps over the lazy dog"\nwords = text.split()\n\nfreq = Counter(words)\nfor word, n in freq.most_common(3):\n    print(f"{word}: {n}")\n\nprint("总词数:", len(words))',
      htmlcss: '<div class="card">\n  <h2>一张卡片</h2>\n  <p>改改样式，看看效果。</p>\n</div>\n\n<style>\n  body { margin: 24px; font-family: Georgia, serif; background: #f7f4ed; }\n  .card {\n    max-width: 320px; padding: 28px;\n    border: 1px solid #2b2a26; background: #fff;\n  }\n  h2 { margin: 0 0 8px; font-weight: 400; }\n  p { margin: 0; color: #6f6a5c; }\n</style>',
      c: '#include <stdio.h>\n\nstatic long fib(int n) {\n    return n < 2 ? n : fib(n - 1) + fib(n - 2);\n}\n\nint main(void) {\n    for (int i = 0; i < 10; i++) {\n        printf("%ld ", fib(i));\n    }\n    printf("\\n");\n    return 0;\n}',
      cpp: '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{5, 2, 8, 1, 9};\n    std::sort(v.begin(), v.end());\n    for (int x : v) std::cout << x << " ";\n    std::cout << std::endl;\n    return 0;\n}',
      rust: 'fn main() {\n    let mut v = vec![5, 2, 8, 1, 9];\n    v.sort();\n\n    let sum: i32 = v.iter().sum();\n    println!("排序后: {:?}", v);\n    println!("总和: {}, 平均: {:.1}", sum, sum as f64 / v.len() as f64);\n}',
      go: 'package main\n\nimport (\n    "fmt"\n    "sort"\n)\n\nfunc main() {\n    v := []int{5, 2, 8, 1, 9}\n    sort.Ints(v)\n    sum := 0\n    for _, x := range v {\n        sum += x\n    }\n    fmt.Println("排序后:", v)\n    fmt.Println("总和:", sum)\n}',
      java: 'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> v = new ArrayList<>(List.of(5, 2, 8, 1, 9));\n        Collections.sort(v);\n        int sum = v.stream().mapToInt(Integer::intValue).sum();\n        System.out.println("排序后: " + v);\n        System.out.println("总和: " + sum);\n    }\n}',
      kotlin: 'fun main() {\n    val v = mutableListOf(5, 2, 8, 1, 9)\n    v.sort()\n\n    println("排序后: $v")\n    println("总和: ${v.sum()}")\n    println("偶数: ${v.filter { it % 2 == 0 }}")\n}',
      csharp: 'using System;\nusing System.Linq;\n\nclass Program {\n    static void Main() {\n        var v = new[] { 5, 2, 8, 1, 9 };\n        Array.Sort(v);\n        Console.WriteLine("排序后: " + string.Join(",", v));\n        Console.WriteLine("总和: " + v.Sum());\n    }\n}',
      php: '<?php\n$v = [5, 2, 8, 1, 9];\nsort($v);\n\necho "排序后: " . implode(",", $v) . "\\n";\necho "总和: " . array_sum($v) . "\\n";',
      ruby: 'nums = [5, 2, 8, 1, 9]\nsorted = nums.sort\n\nputs "排序后: #{sorted.join(\",\")}"\nputs "总和: #{sorted.sum}"\nputs "偶数: #{sorted.select(&:even?)}"',
      swift: 'import Foundation\n\nvar v = [5, 2, 8, 1, 9]\nv.sort()\n\nprint("排序后: \\(v)")\nprint("总和: \\(v.reduce(0, +))")',
      lua: 'local v = {5, 2, 8, 1, 9}\ntable.sort(v)\n\nlocal sum = 0\nfor _, x in ipairs(v) do sum = sum + x end\n\nprint("排序后: " .. table.concat(v, ","))\nprint("总和: " .. sum)',
      sql: "CREATE TABLE orders (id INTEGER PRIMARY KEY, amount INTEGER);\nINSERT INTO orders (amount) VALUES (120), (80), (200), (50);\n\nSELECT COUNT(*) AS cnt,\n       SUM(amount) AS total,\n       ROUND(AVG(amount), 2) AS avg_amount\nFROM orders;",
      bash: '#!/usr/bin/env bash\nset -euo pipefail\n\nfor name in alice bob carol; do\n  echo "hello, ${name}"\ndone\n\necho "done"'
    };

    function paintGutter() {
      var n = ta.value.split('\n').length;
      var s = '';
      for (var i = 1; i <= Math.max(n, 14); i++) s += i + '\n';
      gutter.textContent = s;
    }

    function load(lang) {
      var saved = null;
      try { saved = localStorage.getItem('syntax.pg.' + lang); } catch (e) {}
      ta.value = saved || SAMPLES[lang] || '';
      paintGutter();
      out.innerHTML = '<span class="pg-out__hint">Ctrl / ⌘ + Enter 运行</span>';
    }

    ta.addEventListener('input', function () {
      paintGutter();
      try { localStorage.setItem('syntax.pg.' + sel.value, ta.value); } catch (e) {}
    });
    ta.addEventListener('scroll', function () { gutter.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        var s = ta.selectionStart;
        ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd);
        ta.selectionStart = ta.selectionEnd = s + 2;
        paintGutter();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); exec(); }
    });

    sel.addEventListener('change', function () { load(sel.value); });

    function exec() {
      var lang = sel.value;
      var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
      out.innerHTML = '<span class="pg-out__hint">运行中…</span>';
      status.textContent = '正在连接编译服务…';
      run(ta.value, lang).then(function (res) {
        renderResult(res, out);
        var t1 = (window.performance && performance.now) ? performance.now() : Date.now();
        var ms = Math.round(t1 - t0);
        var tag = res.cached ? '缓存命中 · ' : (ms < 1500 ? '极速 · ' : '');
        status.textContent = tag + '耗时 ' + ms + ' ms · ' + new Date().toLocaleTimeString('zh-CN', { hour12: false });
      }).catch(function (err) {
        out.textContent = errText(err);
        status.textContent = '运行失败';
      });
    }

    runBtn.addEventListener('click', exec);
    load(sel.value);
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------------- 导出 ---------------- */
  window.SYNTAX_RUN = { run: run, canRun: canRun };

  function init() {
    bindBlocks();
    initPlayground();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* SYNTAX · 远程编译：Wandbox 为主，Judge0 补充，Solidity 用 solc */
(function () {
  'use strict';

  var WB = 'https://wandbox.org/api/compile.json';
  var J0 = 'https://ce.judge0.com/submissions?base64_encoded=true&wait=true';

  /* p: wb = Wandbox 编译器名；j0 = Judge0 language_id；none = 无公开服务 */
  var MAP = {
    python: { p: 'wb', c: 'cpython-3.13.18', fb: 109 },
    javascript: { p: 'local' },
    typescript: { p: 'wb', c: 'typescript-5.6.2', fb: 101 },
    htmlcss: { p: 'local' },
    java: { p: 'wb', c: 'openjdk-jdk-22+36', fb: 91 },
    kotlin: { p: 'j0', id: 111 },
    swift: { p: 'wb', c: 'swift-6.0.1' },
    dart: { p: 'j0', id: 90, note: 'Dart 2.19 运行环境' },
    objectivec: { p: 'j0', id: 79 },
    c: { p: 'wb', c: 'gcc-head-c', fb: 103 },
    cpp: { p: 'wb', c: 'gcc-head', fb: 105, opts: '-std=c++20' },
    rust: { p: 'wb', c: 'rust-1.100.0', fb: 108 },
    go: { p: 'wb', c: 'go-1.27.4', fb: 107 },
    zig: { p: 'wb', c: 'zig-0.13.0' },
    assembly: { p: 'j0', id: 45, note: 'NASM，需自带 _start 与退出系统调用' },
    verilog: { p: 'none', link: 'https://www.edaplayground.com/', hint: 'Verilog 需要仿真器（iverilog / VCS）。公开 API 不提供，已为你准备 EDA Playground。' },
    fortran: { p: 'j0', id: 59 },
    nim: { p: 'wb', c: 'nim-2.4.2' },
    csharp: { p: 'wb', c: 'mono-6.12.0.199', fb: 51 },
    ruby: { p: 'wb', c: 'ruby-4.0.2' },
    php: { p: 'wb', c: 'php-8.3.12', fb: 98 },
    elixir: { p: 'wb', c: 'elixir-1.17.3' },
    scala: { p: 'wb', c: 'scala-3.5.1', fb: 112 },
    haskell: { p: 'wb', c: 'ghc-9.10.1' },
    clojure: { p: 'j0', id: 86 },
    ocaml: { p: 'wb', c: 'ocaml-5.2.0' },
    solidity: { p: 'solc' },
    sql: { p: 'j0', id: 82, note: 'SQLite 方言' },
    r: { p: 'wb', c: 'r-4.4.1', fb: 99 },
    julia: { p: 'wb', c: 'julia-1.10.5' },
    matlab: { p: 'j0', id: 66, note: 'GNU Octave 兼容模式，MATLAB 专有函数可能不可用' },
    mojo: { p: 'none', link: 'https://play.mojo.run/', hint: 'Mojo 暂无公开编译 API，需使用官方 Playground（需登录）。' },
    gdscript: { p: 'none', link: 'https://godotengine.org/download/', hint: 'GDScript 依赖 Godot 运行时，需在编辑器内运行。' },
    lua: { p: 'wb', c: 'lua-5.4.7' },
    bash: { p: 'wb', c: 'bash' },
    powershell: { p: 'none', link: 'https://learn.microsoft.com/powershell/scripting/learn/ps101/01-getting-started', hint: 'PowerShell 无公开在线编译服务，需本机 pwsh 运行。' },
    perl: { p: 'wb', c: 'perl-5.44.0' },
    erlang: { p: 'wb', c: 'erlang-27.1' },
    pascal: { p: 'wb', c: 'fpc-3.2.2', fb: 67 },
    vba: { p: 'none', link: 'https://learn.microsoft.com/office/vba/library-reference/concepts/getting-started-with-vba-in-office', hint: 'VBA 依附于 Office 宿主，无法独立编译。' },
    ada: { p: 'none', link: 'https://learn.adacore.com/courses/intro-to-ada/index.html', hint: 'Ada 需 GNAT 工具链，暂无公开在线编译服务。' },
    crystal: { p: 'wb', c: 'crystal-1.13.3' },
    prolog: { p: 'j0', id: 69 },
    scheme: { p: 'none', link: 'https://try.scheme.org/', hint: 'Scheme 暂无公开编译 API，可在 try.scheme.org 交互运行。' },
    groovy: { p: 'j0', id: 88 },
    vbnet: { p: 'j0', id: 84 },
    cobol: { p: 'j0', id: 77 },
    tcl: { p: 'none', link: 'https://www.tcl.tk/software/tcltk/', hint: 'Tcl 无公开在线编译服务。' },
    sas: { p: 'none', link: 'https://www.sas.com/en_us/software/on-demand-for-academics.html', hint: 'SAS 为商业软件，需授权环境。' }
  };

  function timeout(ms) {
    var c = new AbortController();
    var t = setTimeout(function () { c.abort(); }, ms);
    return { signal: c.signal, clear: function () { clearTimeout(t); } };
  }

  /* 教学片段自动补运行骨架。
     讲义里的 output/loop/func 等示例多为「裸语句片段」（如 Kotlin 的 println(...)、
     Java 的 System.out.println(...)、C 的 printf(...)），本身无法独立编译运行。
     这里在提交编译前按语言补上最小可运行骨架；若代码已是完整程序（含 main/class/
     package/#include 等标志）则原样返回，避免重复包装导致语法错误。 */
  function indentBlock(s, n) {
    var pad = new Array(n + 1).join(' ');
    return String(s).split('\n').map(function (l) { return l ? pad + l : l; }).join('\n');
  }
  function wrapSnippet(code, langId) {
    var s = String(code || '');
    if (!s.trim()) return s;
    switch (langId) {
      case 'kotlin':
        if (/^\s*(fun\s+main\s*\(|class\s|object\s|@file)/m.test(s)) return s;
        return 'fun main() {\n' + indentBlock(s, 4) + '\n}';
      case 'java':
        /* 完整程序（自带 main）直接跑，去掉顶层 public 以免与文件名 Main.java 冲突 */
        if (/\bstatic\s+void\s+main\s*\(/.test(s)) {
          return s.replace(/\bpublic\s+(class|record|interface|enum)\b/g, '$1');
        }
        /* 顶层类型声明（record / class / interface / enum）不能塞进方法体：
           改为 Main 的内部类型，再补一个空的 main，保证能编译通过。 */
        if (/^\s*(public\s+)?(record|class|interface|enum)\s+\w+/m.test(s)) {
          return 'class Main {\n' +
            indentBlock(s.replace(/\bpublic\s+(record|class|interface|enum)\b/g, '$1'), 4) +
            '\n    public static void main(String[] args) { }\n}';
        }
        return 'class Main {\n    public static void main(String[] args) {\n' + indentBlock(s, 8) + '\n    }\n}';
      case 'go':
        if (/^\s*package\s+\w+/m.test(s)) return s;
        return 'package main\n\nimport "fmt"\n\nfunc main() {\n' + indentBlock(s, 4) + '\n}';
      case 'c':
        if (/#include\s*</.test(s)) return s;
        return '#include <stdio.h>\n\nint main(void) {\n' + indentBlock(s, 4) + '\n    return 0;\n}';
      case 'cpp':
        if (/#include\s*</.test(s)) return s;
        return '#include <iostream>\n\nint main() {\n' + indentBlock(s, 4) + '\n}';
      case 'rust':
        if (/\bfn\s+main\s*\(/.test(s)) return s;
        return 'fn main() {\n' + indentBlock(s, 4) + '\n}';
      case 'csharp':
        if (/\b(class|struct)\s+\w+/.test(s)) return s;
        return 'using System;\nclass Program {\n    static void Main() {\n' + indentBlock(s, 8) + '\n    }\n}';
      case 'zig':
        if (/pub\s+fn\s+main|const\s+std\s*=/.test(s)) return s;
        return 'const std = @import("std");\npub fn main() !void {\n' + indentBlock(s, 4) + '\n}';
      case 'objectivec':
        if (/#import|#include|int\s+main\s*\(/.test(s)) return s;
        return '#import <Foundation/Foundation.h>\nint main(int argc, const char * argv[]) {\n    @autoreleasepool {\n' + indentBlock(s, 8) + '\n    }\n    return 0;\n}';
      case 'scala':
        if (/\b(object|class)\s+\w+/.test(s)) return s;
        return 'object Main extends App {\n' + indentBlock(s, 4) + '\n}';
      case 'pascal':
        if (/^\s*program\s+\w+/im.test(s)) return s;
        return 'program Main;\nbegin\n' + indentBlock(s, 2) + '\nend.';
      case 'php':
        if (/<\?php/.test(s)) return s;
        return '<?php\n' + s;
      case 'fortran':
        if (/^\s*program\s+\w+/im.test(s)) return s;
        return 'program main\n    implicit none\n' + indentBlock(s, 4) + '\nend program main';
      case 'prolog':
        if (/initialization\s*\(/.test(s)) return s;
        // 片段是多条各自以 . 结尾的查询；包进 main 要去掉句点、用逗号串起来
        var goals = s.split('\n').map(function (l) { return l.trim().replace(/\.\s*$/, ''); }).filter(Boolean).join(',\n    ');
        return ':- initialization(main).\n\nmain :-\n    ' + goals + ',\n    halt.';
      case 'cobol': {
        if (/IDENTIFICATION\s+DIVISION/i.test(s)) return s;
        /* 片段可能是「纯过程语句」（DISPLAY ...），也可能是「数据定义」（01 WS-NAME PIC X(10).）。
           数据定义不能塞进 PROCEDURE DIVISION，否则报 unknown statement '01'。
           这里按行切成「数据段」和「过程段」，分别放进 DATA DIVISION 与 PROCEDURE DIVISION。 */
        var procRe = /\b(DISPLAY|MOVE|COMPUTE|ADD|SUBTRACT|MULTIPLY|DIVIDE|IF|PERFORM|ACCEPT|CALL|EVALUATE|GO\s+TO|STOP\s+RUN)\b/i;
        var clines = s.split('\n');
        var dataLines = [], procLines = [], inProc = false;
        if (!procRe.test(s)) {
          dataLines = clines;                       // 整段都是数据定义
        } else {
          clines.forEach(function (l) {
            if (!inProc && procRe.test(l)) inProc = true;
            (inProc ? procLines : dataLines).push(l);
          });
        }
        var cob = '       IDENTIFICATION DIVISION.\n       PROGRAM-ID. MAIN.\n       DATA DIVISION.\n       WORKING-STORAGE SECTION.\n';
        var dl = dataLines.join('\n').replace(/^\s+|\s+$/g, '');
        if (dl) cob += indentBlock(dl, 7) + '\n';
        cob += '       PROCEDURE DIVISION.\n';
        var pl = procLines.join('\n').replace(/^\s+|\s+$/g, '');
        if (pl) cob += indentBlock(pl, 11) + '\n';
        cob += '           STOP RUN.';
        return cob;
      }
      case 'vbnet':
        if (/\bModule\s+\w+/i.test(s)) return s;
        return 'Imports System\n\nModule Program\n    Sub Main()\n' + indentBlock(s, 8) + '\n    End Sub\nEnd Module';
      case 'erlang':
        if (/^-module\(/m.test(s)) return s;
        return '-module(main).\n-export([start/0]).\n\nstart() ->\n' + indentBlock(s, 4) + '.';
      default:
        return s;
    }
  }

  function wb(code, compiler, note, rawOpts) {
    var tk = timeout(55000);
    return fetch(WB, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ compiler: compiler, code: code, stdin: '', 'compiler-option-raw': rawOpts || '' }),
      signal: tk.signal
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error('编译服务返回 ' + r.status + (t ? '：' + t.slice(0, 120) : '')); });
      return r.json();
    }).then(function (j) {
      tk.clear();
      var err = [j.compiler_error, j.program_error].filter(Boolean).join('\n').trim();
      var out = (j.program_output || '').trim();
      return { ok: j.status === '0', out: out, err: err, note: note || '' };
    }).catch(function (e) {
      tk.clear();
      throw e.name === 'AbortError' ? new Error('编译超时（30 秒）') : e;
    });
  }

  function b64(str) {
    try { return btoa(unescape(encodeURIComponent(str))); } catch (e) { return str; }
  }
  function unb64(str) {
    if (!str) return '';
    try { return decodeURIComponent(escape(atob(str))); } catch (e) { return str; }
  }
  /* 过滤 JVM（Java/Kotlin/Scala/Groovy）编译输出里的 WARNING 噪声块。
     Judge0 用 Java 21+ 跑这些语言，编译器自身会打印一串 java.lang.System /
     sun.misc.Unsafe 的 WARNING，把真正的错误或正常输出淹没。
     规则：连续的 WARNING: 行、以及紧随其后的说明续行（直到空行或出现源码错误行）一并剔除。 */
  function stripJvmWarnings(text) {
    if (!text) return '';
    var lines = String(text).split('\n');
    var out = [], skip = false;
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      var t = l.trim();
      if (/^WARNING:/.test(t)) { skip = true; continue; }
      if (skip) {
        // 空行结束一个 warning 块，但保留空行分隔
        if (t === '') { skip = false; if (out.length && out[out.length - 1] !== '') out.push(''); continue; }
        // 真正的编译错误行（Main.kt:1:1: error:）结束跳过
        if (/\berror\s*:/i.test(t) || /:\d+:\d+:/.test(t)) { skip = false; out.push(l); continue; }
        // 其它续行（JansiLoader / unnamed module 等）继续跳过
        continue;
      }
      out.push(l);
    }
    return out.join('\n').replace(/^\n+|\n+$/g, '').trim();
  }

  function j0(code, id, note) {
    var tk = timeout(55000);
    return fetch(J0, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source_code: b64(code), language_id: id, stdin: b64('') }),
      signal: tk.signal
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error('编译服务返回 ' + r.status + (t ? '：' + t.slice(0, 120) : '')); });
      return r.json();
    }).then(function (j) {
      tk.clear();
      var comp = stripJvmWarnings(unb64(j.compile_output) || '');
      var stderr = stripJvmWarnings(unb64(j.stderr) || '');
      var err = [comp, stderr, unb64(j.message)].filter(Boolean).join('\n').trim();
      var out = unb64(j.stdout).trim();
      return { ok: j.status && j.status.id === 3, out: out, err: err, note: note || '' };
    }).catch(function (e) {
      tk.clear();
      throw e.name === 'AbortError' ? new Error('编译超时（55 秒）') : e;
    });
  }

  var solcLoading = null;
  function loadSolc() {
    if (window.solc) return Promise.resolve(window.solc);
    if (solcLoading) return solcLoading;
    solcLoading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/solc@0.8.28/solc.js';
      s.onload = function () { window.solc ? resolve(window.solc) : reject(new Error('solc 初始化失败')); };
      s.onerror = function () { reject(new Error('无法加载 solc（CDN 不可达）')); };
      document.head.appendChild(s);
    });
    return solcLoading;
  }

  function solcRun(code) {
    return loadSolc().then(function (solc) {
      var input = {
        language: 'Solidity',
        sources: { 'main.sol': { content: code } },
        settings: { outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } } }
      };
      var out = JSON.parse(solc.compile(JSON.stringify(input)));
      var errs = (out.errors || []).filter(function (e) { return e.severity === 'error'; });
      if (errs.length) {
        return { ok: false, out: '', err: errs.map(function (e) { return e.formattedMessage; }).join('\n') };
      }
      var c = out.contracts['main.sol'];
      var lines = Object.keys(c).map(function (name) {
        var b = c[name].evm.bytecode.object || '';
        return name + '：bytecode ' + (b.length / 2) + ' 字节，ABI 条目 ' + c[name].abi.length + ' 个';
      });
      return { ok: true, out: '编译通过\n' + lines.join('\n'), err: '', note: 'solc 0.8.28 浏览器内编译' };
    });
  }

  /* ---- 提速：结果缓存 + 双服务竞速 ---- */
  var CACHE_KEY = 'syntax.compile.cache.v1';
  var memCache = {};
  try { memCache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {}; } catch (e) { memCache = {}; }
  var CACHE_MAX = 80;
  function cacheGet(key) { return Object.prototype.hasOwnProperty.call(memCache, key) ? memCache[key] : null; }
  function cacheSet(key, val) {
    memCache[key] = val;
    var keys = Object.keys(memCache);
    if (keys.length > CACHE_MAX) delete memCache[keys[0]];
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(memCache)); } catch (e) {}
  }
  /* 谁先成功返回就用谁；失败的 Promise 被吞掉，避免竞速时 unhandled rejection */
  function raceResolved(promises) {
    return new Promise(function (resolve, reject) {
      var left = promises.length, lastErr = null, settled = false;
      if (!left) return reject(new Error('没有可用的编译服务'));
      promises.forEach(function (p) {
        p.then(function (r) { if (!settled) { settled = true; resolve(r); } })
         .catch(function (e) { lastErr = e; if (--left === 0 && !settled) reject(lastErr); });
      });
    });
  }
  function candidate(code, langId, m) {
    var list = [];
    if (m.p === 'wb') {
      list.push(wb(code, m.c, m.note, m.opts));
      if (m.fb) list.push(j0(code, m.fb, m.note));       // 双通道：Wandbox 慢时 Judge0 兜底
    } else if (m.p === 'j0') {
      list.push(j0(code, m.id, m.note));
    } else if (m.p === 'solc') {
      list.push(solcRun(code));
    }
    if (!list.length) return null;
    return raceResolved(list).catch(function (e) {
      // 仅有 wb 且是「繁忙/临时不可用」时，延时重试一次
      if (m.p === 'wb' && !m.fb && /Resource temporarily unavailable|No such file|超时|繁忙/.test(e.message || '')) {
        return new Promise(function (r) { setTimeout(r, 1200); }).then(function () { return wb(code, m.c, m.note, m.opts); });
      }
      throw e;
    });
  }

  function compile(code, langId) {
    var m = MAP[langId];
    if (!m) return Promise.resolve({ unsupported: true, hint: '该语言尚未接入编译服务。', link: '' });
    if (m.p === 'none') return Promise.resolve({ unsupported: true, hint: m.hint, link: m.link });
    if (m.p === 'local') return Promise.resolve({ unsupported: true, hint: '该语言在浏览器内运行。', link: '' });

    // 教学裸片段自动补运行骨架（已是完整程序则不改）
    var runnable = wrapSnippet(code, langId);

    // 1) 缓存命中：相同代码+语言直接返回，零延迟
    var key = langId + '\u0001' + runnable;
    var hit = cacheGet(key);
    if (hit) { hit.cached = true; return Promise.resolve(hit); }

    // 2) 竞速：多个服务同时发，取最先成功者
    var run = candidate(runnable, langId, m);
    if (!run) return Promise.resolve({ unsupported: true, hint: '该语言暂不支持在线运行。', link: '' });
    /* 服务级故障（编译服务 5xx / 超时 / 容器启动失败 / 编译组件加载失败）不以裸英文 Error
       reject 给展示层，而是标记成结构化结果，交由 runner.js 给出友好中文提示。
       故障结果刻意不写入缓存——服务恢复后点「运行」重试即可成功。 */
    return run.then(function (res) { cacheSet(key, res); return res; })
              .catch(function (e) {
                return { serviceFault: true, langId: langId,
                         raw: (e && e.message) ? e.message : String(e) };
              });
  }

  window.SYNTAX_COMPILE = { compile: compile, map: MAP, wrapSnippet: wrapSnippet, stripJvmWarnings: stripJvmWarnings, clearCache: function () { memCache = {}; try { localStorage.removeItem(CACHE_KEY); } catch (e) {} } };
})();

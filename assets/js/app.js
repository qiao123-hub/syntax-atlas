/* SYNTAX · 公共脚本：高亮、搜索面板、进度、动效 */
(function () {
  'use strict';

  /* 数据脚本被 CDN 拦下时（GitHub Pages 偶发 502），页面会只剩一部分语言。
     这里做一次自愈：数据明显残缺就重载一遍，8 秒内不重复触发，避免死循环。 */
  (function selfHeal() {
    var langs = window.LANGS || [];
    if (!langs.length) return;                                  // 本页不依赖语言表
    var wantsSpecs = !!document.querySelector('script[src*="data/specs.js"]');
    var nS = Object.keys(window.SPECS || {}).length;
    if (langs.length >= 48 && (!wantsSpecs || nS >= 40)) return;
    var KEY = 'syntax.healAt', last = 0;
    try { last = parseInt(sessionStorage.getItem(KEY) || '0', 10) || 0; } catch (e) {}
    if (Date.now() - last < 8000) return;
    try { sessionStorage.setItem(KEY, String(Date.now())); } catch (e) {}
    location.reload();
  })();

  var LANGS = window.LANGS || [];
  var TRACKS = window.TRACKS || [];

  /* ---------------- L1 零基础入门篇：统一注入（幂等） ----------------
     十章零基础讲义必须对所有页面可见，否则目录/首页/大纲的节数会比详情页少 10。
     这里在公共脚本里给每门语言注入一次，打标记防止重复注入。               */
  var BGN_TOC = [
    ['认识编程，认识这门语言', 'ch1', '90 MIN', '编程到底在做什么；这门语言能做什么；装环境、跑通第一行代码。'],
    ['注释、输出与第一行代码', 'ch2', '80 MIN', '让程序说话；注释怎么写；输出的几种形式与常见错误。'],
    ['变量与数据类型', 'ch3', '100 MIN', '把数据装进盒子；数字、文字、真假；类型转换与命名规则。'],
    ['运算符与条件判断', 'ch4', '110 MIN', '算数、比较、与或非；if 让程序第一次会做选择。'],
    ['循环：让程序重复做事', 'ch5', '110 MIN', 'for 与 while；break 与 continue；四个必背的循环套路。'],
    ['函数：把代码打包成工具', 'ch6', '120 MIN', '定义与调用；参数与返回值；作用域；怎么把大问题拆成小函数。'],
    ['列表与字典：一次管一堆数据', 'ch7', '120 MIN', '按下标取、按名字取；切片、遍历、推导式；嵌套结构。'],
    ['字符串：处理所有文字', 'ch8', '120 MIN', '索引与切片；查找与替换；切分与拼接；格式化输出。'],
    ['输入、输出与文件', 'ch9', '120 MIN', '读用户输入；读写文件；CSV 与 JSON；大文件怎么处理。'],
    ['错误处理与类', 'ch10', '130 MIN', 'try/except 让程序不崩；raise 主动报错；用类把数据和操作打包。']
  ];
  function ensureL1(lang) {
    if (!lang || !lang.curriculum || lang.__l1) return lang;
    lang.__l1 = true;
    lang.curriculum.unshift({
      title: 'L1 · 零基础入门（从没写过一行代码开始）',
      goal: '十章从「编程是什么」讲到「类与对象」，每章 5000 字以上完整讲义，配可运行代码、逐词解释、常见坑与练习。走完这十章，你能独立写小工具。',
      lessons: BGN_TOC.map(function (x) {
        return {
          title: x[0], meta: x[2], bgn: x[1], intro: x[3],
          points: ['读完这一章你会知道：' + x[3], '每一节都有可运行的代码，可以边看边改。', '章末有自测与练习，做完再进入下一章。']
        };
      })
    });
    return lang;
  }
  LANGS.forEach(ensureL1);

  /* ---------------- 基础工具 ---------------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function langById(id) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === id) return LANGS[i];
    return null;
  }

  function catLabel(id) {
    var cats = window.CATEGORIES || [];
    for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i].label;
    return id;
  }

  function difficultyLabel(n) {
    return ['', '入门', '进阶', '困难', '硬核'][n] || '进阶';
  }

  function totalLessons(lang) {
    var n = 0;
    (lang.curriculum || []).forEach(function (s) { n += (s.lessons || []).length; });
    return n;
  }

  /* ---------------- 语法高亮 ---------------- */
  var KEYWORDS = {
    py: 'def class return if elif else for while in not and or import from as with try except finally raise lambda yield async await pass break continue global nonlocal assert del None True False self match case',
    js: 'function return if else for while do switch case break continue const let var new class extends super this import export from default async await try catch finally throw typeof instanceof of in delete void yield static get set null undefined true false',
    ts: 'function return if else for while do switch case break continue const let var new class extends implements super this import export from default async await try catch finally throw typeof instanceof of in keyof readonly interface type enum namespace declare abstract public private protected static get set null undefined true false satisfies as',
    java: 'public private protected class interface extends implements static final void int long double boolean char String new return if else for while switch case break continue try catch finally throw throws import package this super null true false record var sealed permits',
    c: 'int long short char float double void struct union enum typedef static const unsigned signed return if else for while do switch case break continue sizeof goto extern volatile register inline NULL',
    cpp: 'int long short char float double void struct class union enum typedef static const constexpr unsigned signed return if else for while do switch case break continue sizeof goto extern volatile register inline template typename namespace using public private protected virtual override final new delete nullptr this auto true false concept requires consteval noexcept',
    rust: 'fn let mut pub struct enum impl trait for while loop if else match return use mod crate self Self super as where dyn ref move async await unsafe const static type impl Some None Ok Err true false',
    go: 'package import func var const type struct interface map chan go defer select case switch for range if else return break continue nil true false iota string int int64 float64 bool error byte rune any',
    sql: 'select from where group by having order limit offset join left right inner outer full on as insert into values update set delete create table index view with recursive case when then else end and or not null is in exists between like distinct union all sum count avg min max over partition rows range filter returning primary key foreign references check default',
    sh: 'if then else elif fi for while do done case esac function return local export readonly set unset echo printf cd pwd read exit trap source',
    rb: 'def end if elsif else unless while until for in do return yield class module include extend prepend attr_reader attr_accessor self nil true false raise rescue ensure begin lambda proc',
    php: 'function class interface trait extends implements public private protected static final abstract return if else elseif foreach for while do switch case break continue new echo print require include namespace use try catch finally throw null true false array',
    kt: 'fun val var class object interface data sealed enum when if else for while do return try catch finally throw import package private public internal protected override open abstract companion init by lazy suspend',
    swift: 'func let var class struct enum protocol extension if else guard for while repeat switch case break continue return throw throws do catch try import public private internal fileprivate open static final init deinit self Self nil true false some any where async await actor',
    cs: 'using namespace class struct interface public private protected internal static readonly const void int long double decimal bool string var new return if else for foreach while switch case break continue try catch finally throw async await record sealed override virtual abstract get set null true false',
    dart: 'class extends implements mixin abstract final const var void int double bool String return if else for while do switch case break continue try catch finally throw import export library part async await yield required late static get set new null true false',
    scala: 'def val var class object trait case match if else for while do return import package extends with new this super sealed given using enum then yield true false null',
    hs: 'module where import data type class instance deriving let in case of if then else do return fmap pure main',
    lua: 'local function end if then else elseif for while do repeat until return nil true false and or not in break',
    ex: 'defmodule defp def do end if else case cond for with when fn import alias use require receive send spawn true false nil',
    clj: 'def defn let fn if do when cond case loop recur ns require import true false nil',
    ml: 'let rec in match with type module struct sig fun function if then else begin end val open and',
    gd: 'extends func var const signal if elif else for while match return class_name @export @onready @tool await pass break continue true false null self',
    ps: 'function param if else elseif foreach for while switch return try catch finally throw begin process end filter',
    nim: 'proc func let var const type if elif else for while case of return import from type object enum distinct template macro static echo true false nil',
    sol: 'pragma contract function modifier event constructor returns public private internal external pure view payable memory storage calldata if else for while require revert emit mapping struct enum',
    v: 'module input output logic wire reg always assign begin end if else case endcase posedge negedge parameter localparam',
    asm: 'mov lea add sub imul idiv cmp je jne jmp call ret push pop xor test inc dec syscall section global',
    jl: 'function end if else elseif for while begin let struct mutable abstract type return using import module true false nothing'
  };

  var LANG_GROUP = {
    python: 'py', javascript: 'js', typescript: 'ts', htmlcss: 'js', java: 'java',
    c: 'c', cpp: 'cpp', rust: 'rust', go: 'go', zig: 'rust', nim: 'nim',
    sql: 'sql', bash: 'sh', powershell: 'ps', ruby: 'rb', php: 'php',
    kotlin: 'kt', swift: 'swift', dart: 'dart', csharp: 'cs', scala: 'scala',
    haskell: 'hs', lua: 'lua', elixir: 'ex', clojure: 'clj', ocaml: 'ml',
    solidity: 'sol', verilog: 'v', assembly: 'asm', gdscript: 'gd', julia: 'jl',
    fortran: 'py', matlab: 'py', r: 'py', mojo: 'py', objectivec: 'c'
  };

  var COMMENT_STYLE = {
    py: '#', js: '//', ts: '//', java: '//', c: '//', cpp: '//', rust: '//',
    go: '//', sql: '--', sh: '#', rb: '#', php: '//', kt: '//', swift: '//',
    cs: '//', dart: '//', scala: '//', hs: '--', lua: '--', ex: '#', clj: ';',
    ml: '(*', gd: '#', ps: '#', nim: '#', sol: '//', v: '//', asm: ';',
    jl: '#'
  };

  function highlight(src, lang) {
    var group = LANG_GROUP[lang] || 'js';
    var kws = KEYWORDS[group] || KEYWORDS.js;
    var cs = COMMENT_STYLE[group] || '//';
    kws = kws.split(' ').filter(Boolean).join('|');

    var commentPart;
    if (cs === '(*') commentPart = '\\(\\*[\\s\\S]*?\\*\\)';
    else if (cs === '#') commentPart = '#[^\\n]*';
    else if (cs === '--') commentPart = '--[^\\n]*';
    else if (cs === ';') commentPart = ';[^\\n]*';
    else commentPart = '\\/\\/[^\\n]*';

    var block = '\\/\\*[\\s\\S]*?\\*\\/';
    var re = new RegExp(
      '(' + block + '|' + commentPart + ')' +
      '|("(?:[^"\\\\]|\\\\.)*"|\'(?:[^\'\\\\]|\\\\.)*\')' +
      '|(\\b\\d+(?:\\.\\d+)?\\b)' +
      '|\\b(' + kws + ')\\b',
      'g'
    );

    var out = '', last = 0, m;
    while ((m = re.exec(src)) !== null) {
      out += esc(src.slice(last, m.index));
      var cls = m[1] ? 'com' : m[2] ? 'str' : m[3] ? 'num' : 'key';
      out += '<span class="tk-' + cls + '">' + esc(m[0]) + '</span>';
      last = m.index + m[0].length;
    }
    out += esc(src.slice(last));
    return out;
  }

  var LANG_LABEL = {
    python: 'python', javascript: 'javascript', typescript: 'typescript',
    htmlcss: 'html', java: 'java', c: 'c', cpp: 'cpp', rust: 'rust', go: 'go',
    zig: 'zig', nim: 'nim', sql: 'sql', bash: 'bash', powershell: 'powershell',
    ruby: 'ruby', php: 'php', kotlin: 'kotlin', swift: 'swift', dart: 'dart',
    csharp: 'csharp', scala: 'scala', haskell: 'haskell', lua: 'lua',
    elixir: 'elixir', clojure: 'clojure', ocaml: 'ocaml', solidity: 'solidity',
    verilog: 'verilog', assembly: 'asm', gdscript: 'gdscript', julia: 'julia',
    fortran: 'fortran', matlab: 'matlab', r: 'r', mojo: 'mojo',
    objectivec: 'objective-c', cmake: 'cmake', dockerfile: 'dockerfile',
    css: 'css', html: 'html'
  };

  /* 在线可运行白名单：只有这些语言的讲义代码块才显示「▶ 运行」按钮。
     依据是逐语言实测——本地能跑的（JS/HTML/CSS/Solidity）+ 公开编译服务稳定可用的语言。
     其余语言（编译服务故障、无公开服务、或代码依赖本机环境）一律不显示运行按钮，
     只保留「复制」与「到本地运行」提示，避免用户点了只看到一串报错。
     若日后服务恢复，把对应语言 id 加进这个表即可重新出现运行按钮。 */
  /* 在线运行白名单：只放「包裹器 + 运行器」实测能编译通过的语言。
     以下是刻意排除的，不要因为「看起来简单」就加回来：
       sql     —— 运行器是 SQLite，课程主示例是 PostgreSQL 语法，必然报错；
       csharp  —— 运行器是 Mono 6.12（C# 9 以前），record / record struct 编译失败；
       cpp     —— 需要 -std=c++20，已由 compiler.js 传编译选项，故保留；
       java    —— 裸片段补 main、顶层 record 改为内部类型，已由 wrapSnippet 修正，故保留；
       cobol   —— 数据段与过程段分流后再包裹，已修正，故保留。
     其余语言（Swift/Dart/Zig/…）运行器版本与课程语法不匹配，统一显示「在线运行暂不可用」。 */
  var ONLINE_RUNNABLE = {
    javascript: 1, js: 1, typescript: 1, htmlcss: 1, html: 1, css: 1, solidity: 1,
    python: 1, py: 1, java: 1, kotlin: 1, c: 1, cpp: 1, rust: 1, go: 1,
    php: 1, ruby: 1, lua: 1, bash: 1, clojure: 1,
    groovy: 1, pascal: 1, fortran: 1, cobol: 1, objectivec: 1, matlab: 1,
    perl: 1, julia: 1
  };
  function canRunOnline(lang) {
    return !!ONLINE_RUNNABLE[String(lang || '').toLowerCase()];
  }

  /* 代码块级可运行性判定（语言白名单只是第一道门，这里逐块再判一次）。
     白名单语言里仍有「能点运行但根本跑不出结果」的片段，必须按内容拦截：
       deps         依赖在线沙箱未装的第三方库（pandas/fastapi/pytest/JUnit…）
       expected-fail 故意写错、用来演示编译失败的示例（如 Rust 借用冲突）
       no-entry     C/C++ 带 #include 却没有 main，wrapSnippet 不会补入口 → 链接失败
       multi-file   多文件/模块声明（module-info.java），塞进单文件必然失败
     其余片段（含可被引擎补骨架的裸语句）返回 ok，保留运行按钮。
     注意：判定只看「去掉注释后的有效代码」，否则被注释掉的示例会误伤。 */
  var RUN_STATE_NOTE = {
    deps: '需安装依赖 · 本地运行',
    'expected-fail': '预期编译失败（教学示例）',
    'no-entry': '代码片段 · 缺 main',
    'multi-file': '多文件示例 · 本地运行'
  };
  function effectiveCode(lang, src) {
    var l = String(lang || '').toLowerCase();
    return String(src || '').split('\n').map(function (line) {
      var t = line.trim();
      if (/#include\s*</.test(t)) return line; // C/C++ 预处理指令，不是注释
      if (/^(python|py|bash|sh|shell|ruby|perl|r|julia|elixir|yaml|toml|make)$/.test(l)) {
        if (/^#/.test(t)) return '';
        return line.replace(/\s+#.*$/, '');
      }
      if (/^(cpp|c|c\+\+|java|js|javascript|ts|typescript|go|rust|kotlin|swift|csharp|php|dart|scala|objectivec|groovy)$/.test(l)) {
        if (/^\/\//.test(t) || /^\/\*/.test(t) || /^\*/.test(t)) return '';
        return line.replace(/\s*\/\/.*$/, '');
      }
      if (/^(sql|lua|haskell|hs)$/.test(l)) return line.replace(/\s*--.*$/, '');
      return line;
    }).join('\n');
  }
  function snippetRunState(lang, src) {
    var l = String(lang || '').toLowerCase();
    var eff = effectiveCode(lang, src);
    /* 第三方依赖：在线沙箱只装了各语言标准库，其它包一律跑不起来。
       用语言表维护，每条 [语言匹配, 依赖特征正则]，命中即判定为 deps。
       正则锚定 import/require/using 等关键字，避免误伤普通标识符。 */
    var DEPS = [
      [/^(python|py)$/, /\b(?:import|from)\s+(pandas|numpy|fastapi|pytest|flask|django|requests|tensorflow|torch|scipy|matplotlib|seaborn|sklearn|sqlalchemy|pydantic|httpx|aiohttp|uvicorn|starlette|bs4|selenium|cv2|PIL|psycopg2|redis|celery|boto3)\b/],
      [/^java$/, /\bimport\s+(?:org\.(?:junit|mockito|assertj|springframework|hamcrest|apache)|com\.(?:google|fasterxml|squareup|typesafe))/],
      [/^(kotlin|kt)$/, /\bimport\s+(?:kotlinx\.(?:coroutines|serialization)|androidx\.|android\.|retrofit2|okhttp3|com\.squareup|io\.ktor|org\.jetbrains\.(?:exposed|compose))/],
      [/^php$/, /(?:vendor\/autoload|use\s+(?:GuzzleHttp|Symfony|Psr|Monolog|Doctrine|Illuminate|Laravel)\\)/],
      [/^(julia|jl)$/, /^\s*using\s+(?:BenchmarkTools|DataFrames|DifferentialEquations|Plots|Flux|MLJ|MLJBase|CSV|HTTP|JSON|JuMP|Gadfly|StatsBase|Distributions|ForwardDiff|Zygote)\b/m],
      [/^(perl|pl)$/, /^\s*use\s+(?:JSON(?:::XS)?|DBI|DBD::|Moose|Moo|Try::Tiny|LWP::|Text::CSV|DateTime|Mojolicious|Dancer)\b/m],
      [/^groovy$/, /\bimport\s+(?:spock|org\.spock|com\.example)/],
      [/^(ruby|rb)$/, /^\s*(?:require|require_relative)\s+['"](?:sinatra|rails|rspec|active_record|nokogiri|httparty|faraday|sidekiq|devise)/m],
      [/^scala$/, /\bimport\s+(?:akka|zio|cats\.effect|monix|play\.api|slick|doobie)/],
      [/^(elixir|ex)$/, /\b(?:import|alias|use|require)\s+(?:Ecto|Phoenix|Plug|GenServer|Supervisor)/],
      [/^(haskell|hs)$/, /\bimport\s+(?:Data\.Text|Control\.Monad\.State|Network\.HTTP|Test\.Hspec|Aeson|Conduit)/],
      [/^(objectivec|objc|m)$/, /#import\s+[<"](?:AFNetworking|SDWebImage|ReactiveObjC|Masonry|YYKit)/]
    ];
    for (var di = 0; di < DEPS.length; di++) {
      if (DEPS[di][0].test(l) && DEPS[di][1].test(eff)) return 'deps';
    }
    if (l === 'java' && /^\s*module\s+[\w.]+\s*\{/m.test(eff)) return 'deps';
    if (l === 'java' && /module-info\.java/.test(String(src || ''))) return 'multi-file';
    if (l === 'rust' && /&\w+\[0\]/.test(eff) && /\w+\.push\s*\(/.test(eff)) return 'expected-fail';
    if (/^(c|cpp|c\+\+)$/.test(l) && /#include\s*</.test(eff) && !/\bmain\s*\(/.test(eff)) return 'no-entry';
    return 'ok';
  }

  /* 终端命令序列：shell 类语言但依赖本机环境（包管理器、工具链、系统服务、本地文件），
     远程沙箱里没有这些东西，点了运行只会得到 command not found。 */
  function isTerminalSeq(lang, src) {
    var l = String(lang || '').toLowerCase();
    if (!/^(bash|sh|shell|zsh|powershell|ps1|cmd|console|terminal)$/.test(l)) return false;
    var s = String(src || '');
    if (/^#!/.test(s.trim())) return false; // 带 shebang，是可执行脚本
    // PowerShell / cmd 没有公开在线编译服务，命令一律按本机执行处理
    if (/^(powershell|ps1|cmd)$/.test(l)) return true;

    var local = /^\s*(sudo\s+)?(uv|pip3?|npm|yarn|pnpm|npx|cargo|go|apt|apt-get|brew|yum|dnf|pacman|gem|composer|sdk|dotnet|mvn|gradle|systemctl|journalctl|service|jcmd|jfr|jstack|jmap|perf|gdb|lldb|strace|ltrace|valgrind|docker|kubectl|helm|terraform|ssh|scp|rsync|curl|wget|make|cmake|gcc|cc|clang|javac|kotlinc|swiftc|rustc|ng|vite)\b/m;
    if (local.test(s)) return true;
    if (/^\s*\.\//m.test(s)) return true;       // ./app、./worker.sh 这类本地产物
    if (/^\s*\([\w-]+\)/m.test(s)) return true; // (gdb) run、 (lldb) 这类交互提示符
    return false;
  }

  /* 代码真实语言检测（保守兜底）。
     L1 讲义里跨语言概念示例的 Python 代码已在数据源头直接标注 lang='python'，
     这里只负责「AI 助教 / 外部注入」等少数场景的兜底校正。
     原则：只认 Python 独有的强特征，且必须多特征组合命中，绝不能误伤
     Ruby 的 def、Swift 的 self.、Java 的 System.out.print、Zig 的 std.debug.print 等真实代码。 */
  function detectCodeLang(lang, src) {
    var l = String(lang || '').toLowerCase();
    if (l === 'python' || l === 'py') return lang;
    var s = String(src || '');
    /* Python 独有强特征（其他语言几乎不会同时出现）：命中 2 个及以上才判 python */
    var hits = 0;
    if (/\belif\b/.test(s)) hits++;
    if (/\bexcept\b/.test(s)) hits++;
    if (/\bfrom\s+\w+\s+import\b/.test(s)) hits++;
    if (/\bin\s+range\s*\(/.test(s)) hits++;
    if (/\bdef\s+\w+\s*\([^)]*\)\s*:/.test(s)) hits++;          // def 带冒号（排除 Ruby/Elixir 的 def）
    if (/"""|'''/.test(s)) hits++;
    if (/\bwith\s+\w+\s+as\b|\bwith\s+\w+\([^)]*\)\s+as\b/.test(s)) hits++;
    if (/\[\w+\s+for\s+\w+\s+in\b/.test(s)) hits++;              // 列表推导
    if (/\bnot\s+in\b/.test(s)) hits++;
    if (/\bimport\s+(csv|json|os|sys|re|math)\b/.test(s)) hits++;
    if (/\bcsv\.(DictReader|reader|writer)\b/.test(s)) hits++;
    if (/\bjson\.(dump|load|dumps|loads)\b/.test(s)) hits++;
    if (/\bensure_ascii\b/.test(s)) hits++;
    if (/\benumerate\s*\(/.test(s)) hits++;
    if (hits >= 2) return 'python';
    /* 绝对独有的单特征：Python 的 None 字面量 / f-string / print end= 参数 */
    if (/\bprint\s*\([^)]*\bend\s*=/.test(s) || /\bf["']\w+[^"']*\{[^}]+\}/.test(s)) return 'python';
    return lang;
  }

  function codeBlock(code) {
    if (!code) return '';
    var lang = detectCodeLang(code.lang || 'js', code.src);
    var term = isTerminalSeq(lang, code.src);
    // code.refLabel：当这段是「参考语言」示例（如 L1 通用课里给非 Python 页面看的 Python 代码）时，
    // 标签显示为「参考 · PYTHON」，让读者一眼分清「这是参考」和「这是你要学的语言」。
    var label = term ? 'TERMINAL' : (code.refLabel ? String(code.refLabel) : String(lang).toUpperCase());
    var codeCls = 'code' + (code.refLabel ? ' code--ref' : '');
    var sr = snippetRunState(lang, code.src);          // 代码块级：逐块判定，不再只看语言
    var runnable = !term && canRunOnline(lang) && sr === 'ok';
    // 优先级：终端命令 > 代码块不可运行（依赖/预期失败/缺入口）> 语言不支持 > 运行按钮
    var act;
    if (term) {
      act = '<span class="code__tag">复制到本机执行</span>';
    } else if (sr !== 'ok') {
      act = '<span class="code__tag code__tag--warn" title="' + esc(RUN_STATE_NOTE[sr] || '在线运行暂不可用') + '">' + esc(RUN_STATE_NOTE[sr] || '在线运行暂不可用') + '</span>';
    } else if (runnable) {
      act = '<button class="code__run" type="button" data-run>▶ 运行</button>';
    } else {
      act = '<span class="code__tag" title="该语言的在线运行环境暂不可用">在线运行暂不可用</span>';
    }
    return '<div class="' + codeCls + '" data-lang="' + esc(lang) + '"' + (term ? ' data-term="1"' : '') + '>' +
      '<div class="code__bar"><span>' + esc(label) + '</span>' +
      '<span class="code__acts">' + act +
        '<button class="code__copy" type="button" data-copy>复制</button>' +
      '</span></div>' +
      '<pre><code>' + highlight(code.src || '', lang) + '</code></pre>' +
      (runnable ? '<div class="code__out" hidden></div>' : '') +
      '</div>';
  }

  /* ---------------- 进度 ---------------- */
  var STORE_KEY = 'syntax.progress.v1';

  function readProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function writeProgress(p) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) {}
  }
  function isDone(langId, key) {
    var p = readProgress();
    return !!(p[langId] && p[langId].indexOf(key) > -1);
  }
  function toggleDone(langId, key) {
    var p = readProgress();
    p[langId] = p[langId] || [];
    var i = p[langId].indexOf(key);
    if (i > -1) p[langId].splice(i, 1);
    else p[langId].push(key);
    writeProgress(p);
    return i === -1;
  }
  function doneCount(langId) {
    var p = readProgress();
    return (p[langId] || []).length;
  }

  /* ---------------- 提示 ---------------- */
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(10px);' +
        'background:#17160f;color:#f7f4ed;padding:9px 16px;border-radius:3px;font-size:12px;' +
        'letter-spacing:.04em;z-index:300;opacity:0;transition:all .25s ease;pointer-events:none;' +
        'font-family:var(--mono);box-shadow:0 8px 24px rgba(23,22,15,.2)';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(function () {
      el.style.opacity = '1';
      el.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-50%) translateY(10px)';
    }, 1800);
  }

  /* ---------------- 搜索面板 ---------------- */
  var paletteState = { items: [], filtered: [], index: 0, open: false };

  function buildPaletteItems() {
    var items = [];
    var pages = [
      { name: '课程目录', sub: '全部语言', url: 'catalog.html', kind: '页面' },
      { name: '学习路径', sub: '8 个开发方向', url: 'paths.html', kind: '页面' },
      { name: 'AI / Agent 工程', sub: '专项课程', url: 'ai.html', kind: '页面' },
      { name: '教学法', sub: '怎么学', url: 'method.html', kind: '页面' },
      { name: '首页', sub: 'SYNTAX', url: 'index.html', kind: '页面' }
    ];
    pages.forEach(function (p) {
      items.push({ label: p.name, sub: p.kind, meta: p.sub, url: p.url });
    });
    TRACKS.forEach(function (t) {
      items.push({
        label: t.name, sub: '方向 ' + t.no,
        meta: (t.langs || []).map(function (id) { var l = langById(id); return l ? l.name : id; }).join(' · '),
        url: 'paths.html#' + t.id
      });
    });
    LANGS.forEach(function (l, i) {
      items.push({
        label: l.name, sub: pad(i + 1),
        meta: l.positioning,
        url: 'language.html?lang=' + l.id,
        search: (l.name + ' ' + (l.cn || '') + ' ' + l.positioning + ' ' + (l.tags || []).join(' ')).toLowerCase()
      });
    });
    return items;
  }

  function ensurePalette() {
    if (document.getElementById('palette')) return;
    var wrap = document.createElement('div');
    wrap.className = 'palette';
    wrap.id = 'palette';
    wrap.innerHTML =
      '<div class="palette__scrim" data-close></div>' +
      '<div class="palette__panel" role="dialog" aria-modal="true" aria-label="搜索">' +
        '<div class="palette__top">' +
          '<span class="mono">检索</span>' +
          '<input id="paletteInput" type="text" placeholder="语言、方向或页面…" autocomplete="off" spellcheck="false">' +
          '<span class="mono">ESC</span>' +
        '</div>' +
        '<div class="palette__list" id="paletteList"></div>' +
        '<div class="palette__foot"><span>↑↓ 选择</span><span>↵ 打开</span><span>ESC 关闭</span></div>' +
      '</div>';
    document.body.appendChild(wrap);

    wrap.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close')) closePalette();
    });
    var input = document.getElementById('paletteInput');
    input.addEventListener('input', function () { renderPalette(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); movePalette(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); movePalette(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); openPaletteItem(); }
    });
  }

  function openPalette() {
    ensurePalette();
    paletteState.open = true;
    document.getElementById('palette').classList.add('open');
    var input = document.getElementById('paletteInput');
    input.value = '';
    renderPalette('');
    setTimeout(function () { input.focus(); }, 20);
    document.body.style.overflow = 'hidden';
  }
  function closePalette() {
    paletteState.open = false;
    var p = document.getElementById('palette');
    if (p) p.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderPalette(q) {
    var all = paletteState.items.length ? paletteState.items : buildPaletteItems();
    paletteState.items = all;
    var query = (q || '').trim().toLowerCase();
    function score(it) {
      var label = it.label.toLowerCase();
      if (label === query) return 100;
      if (label.indexOf(query) === 0) return 80;
      if (label.indexOf(query) > -1) return 60;
      var hay = (it.meta || '') + ' ' + (it.search || '');
      return hay.toLowerCase().indexOf(query) > -1 ? 30 : -1;
    }
    var filtered = all.map(function (it) { return { it: it, s: score(it) }; })
      .filter(function (x) { return x.s > -1; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, 12)
      .map(function (x) { return x.it; });
    paletteState.filtered = filtered;
    paletteState.index = 0;
    var list = document.getElementById('paletteList');
    if (!filtered.length) {
      list.innerHTML = '<div style="padding:26px 16px;text-align:center;color:var(--ink-3);font-size:12.5px">没有匹配项</div>';
      return;
    }
    list.innerHTML = filtered.map(function (it, i) {
      return '<div class="palette__item' + (i === 0 ? ' is-active' : '') + '" data-url="' + esc(it.url) + '">' +
        '<span class="palette__idx">' + esc(it.sub || '') + '</span>' +
        '<span class="palette__name">' + esc(it.label) + '</span>' +
        '<span class="palette__sub">' + esc(it.meta || '') + '</span>' +
      '</div>';
    }).join('');
    Array.prototype.forEach.call(list.querySelectorAll('.palette__item'), function (el) {
      el.addEventListener('click', function () { location.href = el.getAttribute('data-url'); });
    });
  }

  function movePalette(dir) {
    var items = paletteState.filtered;
    if (!items.length) return;
    paletteState.index = (paletteState.index + dir + items.length) % items.length;
    var nodes = document.querySelectorAll('#paletteList .palette__item');
    Array.prototype.forEach.call(nodes, function (n, i) {
      n.classList.toggle('is-active', i === paletteState.index);
    });
    var active = nodes[paletteState.index];
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  }

  function openPaletteItem() {
    var it = paletteState.filtered[paletteState.index];
    if (it) location.href = it.url;
  }

  /* ---------------- 初始化 ---------------- */
  function initReadBar() {
    var bar = document.createElement('div');
    bar.className = 'read-bar';
    document.body.appendChild(bar);
    var ticking = false;
    function update() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
      bar.style.width = (p * 100).toFixed(2) + '%';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  function init() {
    initReadBar();
    document.addEventListener('keydown', function (e) {
      var isK = (e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey);
      if (isK) {
        e.preventDefault();
        if (paletteState.open) closePalette(); else openPalette();
      }
      if (e.key === 'Escape' && paletteState.open) closePalette();
      if (e.key === '/' && !paletteState.open) {
        var tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          openPalette();
        }
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-search]'), function (btn) {
      btn.addEventListener('click', openPalette);
    });

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy]');
      if (!btn) return;
      var block = btn.closest('.code');
      var code = block ? block.querySelector('code') : null;
      if (!code) return;
      var text = code.innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = '已复制';
          toast('代码已复制');
          setTimeout(function () { btn.textContent = '复制'; }, 1600);
        });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); toast('代码已复制'); } catch (err) {}
        document.body.removeChild(ta);
      }
    });

    var burger = document.querySelector('.burger');
    var mnav = document.querySelector('.mnav');
    if (burger && mnav) {
      burger.addEventListener('click', function () {
        mnav.classList.toggle('open');
        burger.setAttribute('aria-expanded', mnav.classList.contains('open') ? 'true' : 'false');
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { io.observe(el); });
    } else {
      Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
    }
  }

  window.SYNTAX = {
    LANGS: LANGS,
    TRACKS: TRACKS,
    esc: esc,
    pad: pad,
    langById: langById,
    catLabel: catLabel,
    difficultyLabel: difficultyLabel,
    totalLessons: totalLessons,
    codeBlock: codeBlock,
    detectCodeLang: detectCodeLang,
    canRunOnline: canRunOnline,
    snippetRunState: snippetRunState,
    highlight: highlight,
    LANGS_LABEL: LANG_LABEL,
    toast: toast,
    progress: {
      isDone: isDone,
      toggle: toggleDone,
      count: doneCount,
      total: function (lang) { return totalLessons(lang); }
    },
    openPalette: openPalette
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

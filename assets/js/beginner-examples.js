/* SYNTAX · 示例精讲扩展
 * 把每门语言档案里已经写好的真实代码片段，逐段展开成
 * 「这段代码在做什么 → 逐行拆开看 → 动手改一改 → 这里最容易错」四层讲解。
 * 不生成新代码，只把已有真实代码讲透，因此 49 门语言同时受益。
 */
(function () {
  'use strict';
  var S = window.SYNTAX;
  if (!S) return;

  function esc(s) { return S.esc(s == null ? '' : String(s)); }

  function getPath(o, path) {
    return String(path).split('.').reduce(function (acc, k) {
      return acc && acc[k] != null ? acc[k] : '';
    }, o);
  }

  /* 逐行解释：按代码里真实出现的结构给讲解，而不是套话 */
  function explainLine(line) {
    var t = String(line).trim();
    if (!t) return null;
    if (/^(#|\/\/|\/\*|\*|--|REM\b)/i.test(t))
      return ['这是注释', '程序运行时会跳过它。它只写给读代码的人，用来说明「下面这段想干什么」。'];
    if (/<\/?[a-zA-Z][^>]*>/.test(t))
      return ['这是标签', '尖括号里的名字决定这段内容是什么。成对出现的开标签和闭标签，把中间的内容包成一个整体。'];
    if (/\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|JOIN|HAVING)\b/i.test(t))
      return ['这是查询', '这一行描述「要哪些列、从哪张表、满足什么条件」。数据库按这个描述挑出数据，顺序由你声明的部分决定。'];
    if (/\b(CREATE|INSERT|UPDATE|DELETE|DROP|ALTER)\b/i.test(t))
      return ['这是定义或改动', '这一行会改变数据结构或数据本身。执行前先想清楚它影响的是「结构」还是「数据」，两者恢复方式完全不同。'];
    if (/\b(print\s*\(|console\.log|System\.out|printf|cout|println\s*!|DISPLAY|echo\b|puts|Write-Output|\bsay\b|fmt\.Print|IO\.puts|document\.write|Response\.Write)\b/.test(t))
      return ['这是输出', '这一行把结果送到屏幕。括号或引号里的内容就是要显示的东西；如果写了变量名，程序会先算出它当前的值再显示。'];
    if (/\b(input\s*\(|readLine|scanf|cin\s*>>|readline|gets\s*\(|prompt\s*\()/i.test(t))
      return ['这是输入', '这一行接收你从键盘敲进去的内容。注意：很多语言读进来的默认是文本，做数学运算之前要先转成数字。'];
    if (/^\s*(if\b|elif\b|else\s*if\b|else\b|switch\b|case\b|when\b|unless\b|fi\b)/i.test(t))
      return ['这是分支', '这一行在问一个「是或否」的问题。条件成立就执行它下面那一段，否则跳过去接着往下走。'];
    if (/^\s*(for\b|while\b|foreach\b|do\b|loop\b|repeat\b|until\b|PERFORM VARYING|each\b)/i.test(t))
      return ['这是循环', '这一行让下面那一段重复执行。重复多少次、什么时候停，写在循环头里。'];
    if (/\breturn\b/.test(t))
      return ['这是返回', '这一行把算好的结果交还给调用它的人。函数遇到 return 就立刻结束，后面的语句不再执行。'];
    if (/\b(break|continue)\b/.test(t))
      return ['这是循环控制', 'break 直接跳出整个循环；continue 只跳过本次剩下的步骤，进入下一轮。两者别混用。'];
    if (/\b(def\s+|function\s+|fn\s+|func\s+|sub\s+|procedure\s+|static\s+|void\s+|public\s+[\w<>]+\s+\w+\s*\()/i.test(t) && /\)\s*[{:]?/.test(t))
      return ['这是定义函数', '这一行定义一个可以反复调用的動作。括号里是「参数」——调用时传进来的数据；函数把处理结果通过 return 交回去。'];
    if (/\b(class\s+|struct\s+|interface\s+|type\s+\w+\s*=|impl\s+)/i.test(t))
      return ['这是定义类型', '这一行定义一类东西「有哪些属性、能做哪些动作」。它是图纸，真正的数据要靠它造出来。'];
    if (/=/.test(t) && !/(==|<=|>=|!=|===|!==)/.test(t))
      return ['这是赋值', '这一行把右边算出来的值存进左边的变量。变量像一个贴了标签的盒子，下次用标签就能取出这个值。'];
    if (/\b(let|var|const|int|long|double|float|boolean|bool|char|String|str|local|declare)\b/.test(t))
      return ['这是声明', '这一行告诉程序「我要用一个叫这个名字的变量，它装这种类型的数据」。类型决定它能做什么运算。'];
    return ['顺序执行', '这一行按顺序执行一步操作。它依赖前面已经算好的变量，也会影响后面的步骤。'];
  }

  /* 根据代码里真实出现的结构，生成可动手验证的实验 */
  function genExperiments(src, key) {
    var s = String(src);
    var out = [];
    if (/\b(if\b|elif\b|else\s*if\b|switch\b|CASE\b|WHEN\b)/i.test(s)) {
      out.push(['把判断条件里的那个数字换成一个明显更大或更小的值，再跑一次。',
        '你会看到程序走了另一条分支。这证明分支只看条件当前的结果，不看你的「本来意图」。']);
      out.push(['故意找一个刚好等于边界值的输入（例如条件写 >=90，就输入 90）。',
        '边界是最容易出错的地方：>= 包含边界，> 不包含。跑一次就知道自己写对没有。']);
    }
    if (/\b(for\b|while\b|foreach\b|repeat\b|PERFORM VARYING|loop\b)/i.test(s)) {
      out.push(['把循环次数从 5 改成 3，数一数屏幕上出现了几行。',
        '行数会跟着变。这说明循环体执行了几次，完全由循环头控制。']);
      out.push(['在循环体里多加一句输出，打印变量本身（不是 i+1）。',
        '你会看到变量从起始值一步步变化。这是理解循环最有效的办法：把中间状态打出来看。']);
    }
    if (/\b(def\s+|function\s+|fn\s+|func\s+|static\s+|void\s+|sub\s+|procedure\s+)/i.test(s)) {
      out.push(['把函数定义里的参数改一个值，再调用它一次。',
        '同一段函数对不同参数给出不同结果，这正是函数存在的意义。']);
      out.push(['在调用处把函数名写错一个字母，运行一次看看报什么错。',
        '报错会明确告诉你「找不到这个名字」。认得这个错误，以后排查就快得多。']);
    }
    if (/=/.test(s) && !/(==|<=|>=|!=)/.test(s) && out.length < 2) {
      out.push(['把等号右边的算式改一改（例如把加法换成乘法），再跑一次。',
        '变量会存下新的结果。等号在这里是「把右边的答案放进左边的盒子」，不是数学上的相等。']);
    }
    if (out.length < 3) {
      out.push(['把这段代码原样再运行一遍，确认每次结果都一致。',
        '程序是确定性的：同样的输入必然得到同样的输出。如果两次不一样，一定是哪里读到了外部状态。']);
    }
    if (out.length < 3) {
      out.push(['在代码最前面加一行注释，写下你预测的输出，然后运行对照。',
        '先预测再运行，是最快建立「代码—结果」对应关系的方法。猜错了记得回头看是哪一步想岔了。']);
    }
    return out.slice(0, 3);
  }

  /* 按章节主题给出该主题特有的坑 */
  function trapsFor(chId) {
    var map = {
      ch1: [
        ['装环境和写代码是两回事', '环境只负责「让代码能跑起来」。第一次报错十有八九是环境没配好，不是你的代码写错了。'],
        ['别照抄全角符号', '中文输入法的冒号、引号、括号看起来像，但程序不认识。报错指向标点时先切换成英文输入法。']
      ],
      ch2: [
        ['注释不是越多越好', '注释要写「为什么」，不要复述「是什么」。把每行代码都翻译一遍，反而让真正重要的说明被淹没。'],
        ['输出的内容要能读懂', '调试时输出「第几次」「结果是多少」，比只输出一个数字有用得多——你以后要靠它定位问题。']
      ],
      ch3: [
        ['变量名区分大小写', 'Age 和 age 是两个不同的盒子。如果结果不对，先检查是不是大小写写岔了。'],
        ['数字和文本不是一回事', '「78」是文本，78 是数字。文本做加法会拼接，数字做加法才求和。看清引号有没有。']
      ],
      ch4: [
        ['赋值号与比较号写混', '一个等号通常表示「存进去」，两个等号才表示「是否相等」。写反了轻则结果错，重则直接报错。'],
        ['elif / else if 的顺序不能乱', '分支从上往下判断，第一个成立的就执行。把范围大的条件写在前面，后面的分支永远轮不到。']
      ],
      ch5: [
        ['循环条件是唯一的出口', '如果条件永远成立，循环就停不下来。写 while 之前先问自己：哪个变量会在循环里改变，最终让条件变假？'],
        ['缩进/大括号决定归属', '缩进里的语句才属于循环体。缩进错了，要么循环体是空的，要么本该重复的步骤只跑了一次。']
      ],
      ch6: [
        ['定义函数不等于执行函数', '写 def 只是造好机器，必须调用它才会运转。忘了调用，程序不会报错，但什么也不会发生。'],
        ['print 和 return 不是一回事', 'print 是显示给人看，return 是把结果交给别的代码用。需要拿结果继续计算时，必须 return。']
      ],
      ch7: [
        ['下标从 0 开始', '第 1 个元素的位置是 0，不是 1。按 1 去取，要么取错元素，要么直接越界。'],
        ['改副本还是改原物', '有些操作返回新列表，有些直接改原列表。混淆这两类，会出现「我明明改了却没变化」的情况。']
      ],
      ch8: [
        ['字符串不可修改', '大多数语言里字符串一旦建好就不能改某一个字符，看起来「改了」其实是生成了一个新字符串。'],
        ['切片不包含结束位置', '取 [1:4] 得到的是第 1、2、3 个字符，不含第 4 个。记住「含头不含尾」能省掉大量调试。']
      ],
      ch9: [
        ['从键盘读进来的都是文本', '即使你输入 78，拿到的也是字符。要参与运算必须先转数字，否则会拼成「7878」这类结果。'],
        ['打开文件用完要关', '不关文件可能导致内容没真正写入，或占用系统资源。用带自动关闭的写法最稳妥。']
      ],
      ch10: [
        ['错误分「能修」和「不能修」', '输入格式错可以提示用户重输；程序逻辑错应该直接暴露出来。把两者都吞掉，问题会藏到线上才爆。'],
        ['别用空泛的错误提示', '「操作失败」没有任何排障价值。要说清操作的是哪个对象、失败的原因、下一步该怎么办。']
      ]
    };
    return map[chId] || map.ch2;
  }

  /* 每一章取哪些真实片段来精讲 */
  var CH_FIELDS = {
    ch1: [['hello.code', '第一行代码：让屏幕说出一句话'], ['output.code', '输出的另一种写法'], ['run', '把程序真正跑起来']],
    ch2: [['comment.code', '注释怎么写'], ['output.code', '把想说的话显示出来'], ['vartype.rawExample', '不用变量直接算一次']],
    ch3: [['vartype.code', '给数据起名字'], ['vartype.namedExample', '用变量改写刚才的算式'], ['vartype.cast', '文本与数字之间的转换']],
    ch4: [['op.code', '让程序做运算'], ['branch.gradeCode', '多分支：把分数换成等级'], ['branch.nestCode', '嵌套判断：两个条件一起决定'], ['branch.ternary', '一行写完的简单分支']],
    ch5: [['loop.code', '最基础的循环'], ['loop.whileCode', 'while：条件成立就继续'], ['loop.nestedCode', '循环里再套循环'], ['loop.breakCode', '提前结束循环']],
    ch6: [['func.code', '定义并调用一个函数'], ['func.paramCode', '带参数的函数'], ['func.returnCode', '把结果交回来'], ['func.lambdaCode', '更短的函数写法']],
    ch7: [['array.listCode', '把一组数据装起来'], ['array.dictCode', '给数据起键名'], ['array.iterCode', '逐个取出元素'], ['array.code', '本章的主示例']],
    ch8: [['str.code', '字符串的基础操作'], ['str.sliceCode', '取出其中一段'], ['str.formatCode', '把变量拼进文字里'], ['str.splitCode', '把一句话拆成若干段']],
    ch9: [['io.readCode', '从键盘读入'], ['io.writeCode', '把结果写到文件'], ['io.code', '本章的主示例'], ['io.argCode', '从命令行接收参数']],
    ch10: [['err.code', '接住可能发生的错误'], ['err.raiseCode', '主动抛出错误'], ['cls.initCode', '造一个带初始状态的对象'], ['cls.inheritCode', '在已有类型上扩展']]
  };

  function card(title, src, p, lang, idx) {
    src = String(src || '').trim();
    if (!src) return '';
    var lines = src.split('\n').filter(function (l) { return String(l).trim(); });
    var steps = lines.map(function (l) {
      var e = explainLine(l);
      return e ? [l.trim(), e[0], e[1]] : null;
    }).filter(Boolean).slice(0, 9);
    var exps = genExperiments(src);
    var h = '<div class="bgn-ex">';
    h += '<div class="bgn-ex__hd"><span>示例 ' + (idx + 1) + '</span><b>' + esc(title) + '</b></div>';
    h += '<div class="bgn-code">' + S.codeBlock({ lang: lang && lang.id, src: src }) + '</div>';
    h += '<p class="bgn-ex__lead">先把这段代码从头到尾读一遍，再看下面的拆解。读代码和写代码一样，都是可以练出来的能力。</p>';
    if (steps.length) {
      h += '<div class="bgn-ex__sub">逐行拆开看</div><div class="bgn-ex__lines">';
      steps.forEach(function (s) {
        h += '<div class="bgn-ex__line"><code>' + esc(s[0].length > 46 ? s[0].slice(0, 46) + '…' : s[0]) + '</code>' +
          '<div><b>' + esc(s[1]) + '</b><p>' + esc(s[2]) + '</p></div></div>';
      });
      h += '</div>';
    }
    h += '<div class="bgn-ex__sub">动手改一改</div><ol class="bgn-ex__try">';
    exps.forEach(function (e) {
      h += '<li><b>' + esc(e[0]) + '</b><p>' + esc(e[1]) + '</p></li>';
    });
    h += '</ol></div>';
    return h;
  }

  /* 对外：渲染一章的「示例精讲」区块 */
  window.SYNTAX.exampleDeep = function (p, chId, lang) {
    var fields = CH_FIELDS[chId];
    if (!fields) return '';
    var seen = {}, cards = '', n = 0;
    fields.forEach(function (f) {
      var src = String(getPath(p, f[0]) || '').trim();
      if (!src || seen[src]) return;
      seen[src] = 1;
      cards += card(f[1], src, p, lang, n++);
    });
    if (!n) return '';
    var traps = trapsFor(chId);
    var h = '<div class="lec__sec bgn-ex-sec"><h6><span>EX</span> 示例精讲：把这章的代码逐个讲透</h6>' +
      '<p class="lec__p">下面这些例子，用的都是 ' + esc(p.name) + ' 的真实写法。每个例子先给完整代码，再逐行说明它在做什么，最后留三个可以自己动手验证的小改动。不要只看——把代码敲一遍、改一改、跑起来，才是真正学会。</p>' +
      cards + '<div class="bgn-ex__sub">这一章最容易踩的坑</div><ul class="bgn-errs">' +
      traps.map(function (t) { return '<li><b>✗ ' + esc(t[0]) + '</b><p>' + esc(t[1]) + '</p></li>'; }).join('') +
      '</ul></div>';
    return h;
  };
})();

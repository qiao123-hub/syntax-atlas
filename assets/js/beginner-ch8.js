/* SYNTAX · L1 零基础篇 第 8 章：字符串 —— 程序里所有文字的处理方式 */
(function () {
  'use strict';
  var H = window.SYNTAX.beginnerHelpers;
  var esc = H.esc, para = H.para, sec = H.sec, code = H.code, tokenTable = H.tokenTable;
  var expList = H.expList, errList = H.errList, practice = H.practice, summary = H.summary;

  function ch8(p, lang) {
    var h = '';
    h += '<div class="lec__lead"><span class="lec__lead-tag">这一章在讲什么</span>' +
      '<p>你从第一天起就在用字符串——print("Hello") 里那个 Hello 就是字符串。但字符串不只是「显示给人看的一段字」，' +
      '它是程序处理文本的唯一载体：用户名、密码、文件路径、网页内容、日志、JSON，全都是字符串。这一章讲怎么切、怎么拼、怎么查、怎么改。</p>' +
      '<p class="lec__lead-plain"><b>先说人话：</b>字符串就是「一串字符排成的队伍」，每个字符都有自己的位置编号。' +
      '你可以数它有多长、按位置取某一个字、截取中间一段、找某个字在第几位、把某个字换成另一个字。' +
      '这些操作，你编辑文档时都用过——只是现在要用代码精确地说出来。</p></div>';

    h += '<div class="lec__why"><span class="lec__why-tag">为什么必须学</span><p>' +
      '程序跟外部世界打交道，几乎全靠字符串。用户输入的每一个字都是字符串；读进来的配置文件是字符串；' +
      '从网上下载的网页、接口返回的 JSON、数据库导出的 CSV，本质上都是字符串。你不可能绕过它。</p>' +
      '<p>而且字符串处理是「最容易出安全事故」的地方。用户输入里藏着一个单引号，可能让数据库执行任意命令（SQL 注入）；' +
      '评论里塞一段脚本，可能盗走别人的登录状态（XSS）。这些问题的根源都是「把用户输入当成了可信的代码」。' +
      '学会正确地处理和转义字符串，是写出安全程序的第一步。</p>' +
      '<p>最后一个实际理由：字符串操作是「数据处理」的基本功。清洗一份脏数据，80% 的工作是字符串处理——' +
      '去掉多余空格、统一大小写、按分隔符切开、替换掉乱码字符。这些事用好了，几行代码顶别人手工搞半天。</p></div>';

    h += sec('01', '字符串是什么：一串有编号的字符',
      para('字符串的本质是「字符的序列」。既然有顺序，就能按位置访问，也能数长度。') +
      code(p.str && p.str.code, lang.id) +
      para('逐词拆开看：') +
      tokenTable(p.str && p.str.tokens) +
      para('这里有一个必须建立的概念：字符串是「不可变」的。意思是，你没法原地修改其中某一个字符。') +
      code('s = "hello"\n# s[0] = "H"      这一行会报错：str object does not support item assignment\ns = "H" + s[1:]  # 正确做法：拼一个新字符串\nprint(s)         # Hello', 'python') +
      para('为什么设计成不可变？因为字符串用得太多，如果可变，每个字符串都要单独占一块内存，浪费严重；' +
        '不可变就能让相同的字符串共享同一份内存，还能安全地当字典的键。这个设计取舍很聪明。') +
      para('但对你写代码的影响是：所有「修改字符串」的方法，实际上都是「返回一个新字符串」，原字符串不变。' +
        '所以 s.upper() 单独写一行是没用的，必须 s = s.upper()。这个坑和上一章 sort() 的坑是同一类——' +
        '「返回值要用变量接住」。') +
      para('再记一个细节：len("你好") 是 2，不是 4。中文一个汉字算一个字符。但如果字符串里混了 emoji，' +
        'len("😀") 在某些语言里是 2（因为它由两个 UTF-16 单元组成）。处理多语言文本时要小心这一点，' +
        '尤其做「限制输入 20 个字」这类功能时，用字符数还是字节数，结果完全不同。'));

    h += sec('02', '拼接与重复：把文字接起来',
      para('拼接是最基础的操作，但不同写法在可读性和性能上差别很大。') +
      code('first = "张"\nlast = "三"\n\nprint(first + last)          # 张三\nprint(first + " " + last)    # 张 三\nprint("-" * 20)              # 一条分隔线\nprint("重要！" * 3)           # 重要！重要！重要！', 'python') +
      para('加号 + 拼接最直观，但有两个限制要知道：') +
      expList([
        ['只能拼字符串', '数字不能直接拼："年龄" + 18 会报错。必须先 str(18) 转成字符串。这一点 Python 特别严格，JavaScript 会偷偷转换。'],
        ['拼很多次很慢', '字符串不可变，每次 + 都要新建一个字符串、复制全部内容。循环里拼一万次，复杂度是平方级。正确做法是先收集到列表，最后 "".join(list) 一次拼完。']
      ]) +
      para('第二条在实际项目里非常重要。看这个对比：') +
      code('# 慢：每次 + 都新建一个字符串\nresult = ""\nfor i in range(10000):\n    result = result + str(i)\n\n# 快：先收集，最后一次性拼接\nparts = []\nfor i in range(10000):\n    parts.append(str(i))\nresult = "".join(parts)', 'python') +
      para('一万次拼接，第一种写法要做一亿次字符复制（因为每次都要把之前的内容再复制一遍），' +
        '第二种只复制一万次。数据量大时差距是几百倍。这个技巧叫「用 join 代替 +=」，是 Python 性能优化的第一条常识。') +
      para('重复用乘号 *，这个特性很实用：打印分隔线、生成占位符、造测试数据都用得上。' +
        '但注意 "ab" * 0 得到空字符串，不是报错；"ab" * -1 也是空字符串。这种边界行为知道就好。'));

    h += sec('03', '索引与切片：精确取出一段',
      para('字符串的索引和切片规则跟列表完全一样，因为字符串就是「字符的列表」。') +
      code(p.str && p.str.sliceCode, lang.id) +
      para('把规则梳理一遍，一次记牢：') +
      expList([
        ['s[0]', '第一个字符。下标从 0 开始，和列表一样。'],
        ['s[0:6]', '下标 0 到 5 的字符，共 6 个。含头不含尾。'],
        ['s[:6]', '省略起点，等于从 0 开始。'],
        ['s[6:]', '省略终点，等于一直到末尾。'],
        ['s[::-1]', '步长 -1，从头到尾倒着取，结果是倒序字符串。判断回文就用它。'],
        ['s[1:5:2]', '步长 2，从下标 1 开始，每隔一个取一个。']
      ]) +
      para('为什么切片不会「越界报错」？这是个重要的设计差异：s[0] 越界会报 IndexError，但 s[0:100] 不会报错，' +
        '它会自动截断到字符串末尾，返回整个字符串。这个行为很方便（不用先判断长度），但也会掩盖 bug——' +
        '你以为取到了 100 个字符，实际只有 3 个。') +
      para('切片最常见的用途是「取扩展名」「取文件名」「去掉最后一个字符」：') +
      code('path = "report.final.xlsx"\n\nprint(path[-5:])            # .xlsx，最后 5 个字符\nprint(path.split(".")[-1])  # xlsx，按点切开取最后一段\nprint(path[:-5])            # report.final，去掉最后 5 个字符\nprint(path[:path.rfind(".")])  # report.final，按最后一个点的位置截', 'python') +
      para('注意 path[-5:] 这种「硬编码长度」的写法很脆——换个扩展名（.csv 只有 4 个字符）就错了。' +
        '更稳的做法是用 split 或 rfind 找到分隔符的位置再切。这个「不要硬编码位置」的原则，在你以后处理文件、URL、日志时都用得上。'));

    h += sec('04', '查找与判断：这个字符串里有什么',
      para('处理文本时，最常问的三个问题是：有没有某个词？在哪？开头结尾是什么？') +
      code('s = "Hello, World"\n\nprint("World" in s)          # True，包含判断\nprint(s.find("World"))       # 7，第一次出现的下标\nprint(s.find("Python"))      # -1，找不到返回 -1\nprint(s.index("World"))      # 7，和 find 一样\nprint(s.count("l"))          # 3，出现次数\nprint(s.startswith("Hello")) # True\nprint(s.endswith("!"))       # False', 'python') +
      para('find 和 index 的区别必须分清，否则会踩坑：') +
      expList([
        ['find 找不到返回 -1', '程序不会崩，你要自己判断返回值是不是 -1。适合「找不到是正常情况」的场景。'],
        ['index 找不到直接报错', '抛 ValueError，程序中断。适合「找不到就是程序出错」的场景。'],
        ['新手建议用 find', '因为不崩。但更好的做法是用 in 先判断，逻辑最清楚。']
      ]) +
      para('一个容易忽略的坑：if s.find("x"): 这个写法是错的。因为 find 返回 0 表示「在开头找到了」，' +
        '而 0 在条件判断里是「假」，于是「在开头找到」会被误判成「没找到」。正确写法是 if s.find("x") != -1: 或者直接 if "x" in s:。' +
        '这个 bug 极隐蔽，因为大部分测试数据都不在开头，你测不出来。') +
      para('判断类的方法还有一组很好用：') +
      code('print("123".isdigit())    # True，全是数字\nprint("abc".isalpha())    # True，全是字母\nprint("abc123".isalnum()) # True，字母或数字\nprint("   ".isspace())    # True，全是空白\nprint("".isdigit())       # False，空字符串不算数字', 'python') +
      para('这些方法在「输入校验」里天天用。比如判断用户输入的是不是纯数字，用 isdigit 比 try/except 转 int 更直接。' +
        '但要注意：isdigit 对 "１２３"（全角数字）也返回 True，对 "-5" 返回 False（因为有负号）。真实场景要按需组合判断。'));

    h += sec('05', '大小写与去空白：清洗数据的第一步',
      para('真实数据永远是脏的。用户输入名字时可能多打了空格，可能全大写，可能混了制表符。清洗是处理数据的第一步。') +
      code('raw = "  Alice  "\n\nprint(raw.strip())      # "Alice"，去掉两端空白\nprint(raw.lstrip())     # "Alice  "，只去左边\nprint(raw.rstrip())     # "  Alice"，只去右边\n\nprint("Hello".upper())  # HELLO\nprint("Hello".lower())  # hello\nprint("hello world".title())  # Hello World\nprint("hello world".capitalize())  # Hello world', 'python') +
      para('strip 有一个很实用的进阶用法：可以指定要去掉的字符集，而不只是空白。') +
      code('print("###重要###".strip("#"))     # 重要\nprint("...end...".strip("."))       # end\nprint("\\n\\t数据\\t\\n".strip())       # 数据，去掉换行和制表符', 'python') +
      para('注意 strip("#") 是「去掉两端所有属于 # 集合的字符」，不是「去掉前缀 ###」。所以 "##a##b##".strip("#") 得到 "a##b"，' +
        '中间的不动。想只去前缀用 removeprefix（Python 3.9+）或 lstrip 配合判断。') +
      para('清洗数据时最常用的组合是「strip + lower」，用于比较用户输入：') +
      code('answer = input("继续吗？(Y/N)：").strip().lower()\nif answer == "y":\n    print("继续")\nelse:\n    print("退出")', 'python') +
      para('这个写法能容忍用户输入 "Y"、"y"、" y "、"Y " 等各种情况。如果不做 strip + lower，用户多打一个空格就会判定失败，' +
        '这是真实的用户体验问题。养成「比较用户输入前先规范化」的习惯，能省掉大量「为什么我输入对了却不对」的投诉。') +
      para('还有一个陷阱：中文输入法下的空格可能是全角空格（　），strip() 默认能去掉它（因为它也算空白字符），' +
        '但如果你的数据里混了不可见的零宽字符（\\u200b），strip 去不掉。这类字符肉眼看不见，是清洗数据时最讨厌的东西。'));

    h += sec('06', '切分与合并：字符串和列表之间的转换',
      para('字符串是「一串字符」，列表是「一堆东西」。很多时候你需要在两者之间转换：把一句话拆成单词，或者把一堆词拼成一句话。') +
      code(p.str && p.str.splitCode, lang.id) +
      para('split 和 join 是一对反向操作，记住它们的对应关系就不会混：') +
      expList([
        ['"a,b,c".split(",")', '按逗号切开，得到 ["a", "b", "c"]。参数是「分隔符」。'],
        ['",".join(["a", "b", "c"])', '用逗号拼接，得到 "a,b,c"。调用者是「分隔符」，参数是列表。'],
        ['"a b  c".split()', '不传参数，按「任意空白」切，连续空格算一个，还会自动去掉两端空白。这是最常用的形式。'],
        ['"a,b,,c".split(",")', '按逗号切，空的部分会保留成空字符串：["a", "b", "", "c"]。']
      ]) +
      para('最后一条值得注意：split 会保留空段。所以处理 CSV 时如果某列是空的，你会拿到空字符串，不是跳过。' +
        '要过滤掉空段，用 [x for x in parts if x]。') +
      para('join 有一个必须记住的限制：列表里的元素必须全是字符串。如果有数字，要先转换：') +
      code('nums = [1, 2, 3]\n# print(",".join(nums))       会报错：sequence item 0: expected str instance, int found\nprint(",".join(str(n) for n in nums))   # 1,2,3', 'python') +
      para('这个错误信息「expected str instance, int found」值得记住，它明确告诉你「我要字符串，你给了整数」。' +
        '看到它就加 str() 转换，一秒解决。') +
      para('真实场景里，split 最常用于解析「一行一条记录」的文本：') +
      code('line = "2024-03-15,小明,语文:90,数学:85"\nparts = line.split(",")\ndate = parts[0]\nname = parts[1]\nscores = {}\nfor item in parts[2:]:\n    subject, score = item.split(":")\n    scores[subject] = int(score)\nprint(date, name, scores)', 'python') +
      para('这段代码展示了「逐层拆解」的思路：先按逗号拆成字段，再对每个字段按冒号拆成键值。' +
        '处理任何自定义格式的文本都是这个套路。但要注意：如果某个字段本身就含逗号（比如备注里写了 "a,b"），' +
        '简单 split 就会拆错。这就是为什么真实数据格式要用 CSV 库或 JSON，而不是自己 split。'));

    h += sec('07', '格式化：把变量嵌进文字里',
      para('你经常需要「把变量的值放进一句话里」。这件事有四种写法，从旧到新，推荐用最新的一种。') +
      code(p.str && p.str.formatCode, lang.id) +
      para('四种写法的对比：') +
      expList([
        ['f-string（推荐）', 'f"{name}今年{age}岁"。在字符串前加 f，花括号里直接写变量或表达式。最短、最好读、性能也最好。'],
        ['str.format', '"{}今年{}岁".format(name, age)。花括号占位，参数按顺序填。老项目里常见。'],
        ['% 格式化', '"%s今年%d岁" % (name, age)。最老的写法，来自 C 语言。维护老代码时会遇到。'],
        ['字符串拼接', '"你好，" + name + "，今年" + str(age) + "岁"。最啰嗦，还要手动转类型。不推荐。']
      ]) +
      para('f-string 之所以最好，是因为它允许在花括号里写任意表达式，不用先算好再传参：') +
      code('price = 19.9\ncount = 3\nprint(f"总价：{price * count:.2f} 元")     # 总价：59.70 元\nprint(f"{count:03d}")                      # 003，补零到 3 位\nprint(f"{0.856:.1%}")                      # 85.6%，转成百分比\nprint(f"{1234567:,}")                      # 1,234,567，千分位\nprint(f"{\'左对齐\':<10}|")                  # 左对齐补空格到 10 格\nprint(f"{\'右对齐\':>10}|")                  # 右对齐', 'python') +
      para('这些格式说明符（冒号后面的部分）值得专门记一下，做报表、对齐输出时天天用：') +
      expList([
        [':.2f', '保留两位小数。金额、分数、比例都用它。'],
        [':03d', '整数补零到 3 位。生成编号、时间（08:05）时用。'],
        [':.1%', '乘 100 加百分号，保留一位小数。'],
        [':,', '千分位分隔。大数字更易读。'],
        [':<10 :>10 :^10', '左对齐、右对齐、居中，宽度 10。做表格时用。']
      ]) +
      para('还有一个容易忽略的点：f-string 里的花括号要转义。想输出一个字面的 {，要写 {{。' +
        '这在生成 JSON 或代码片段时经常遇到，不转义就会报错。'));

    h += sec('08', '完整例子：三个能直接跑的文本处理程序',
      para('第一个：统计文本的基本信息（字数、词数、最长单词）。') +
      code('text = "The quick brown fox jumps over the lazy dog"\n\nprint("字符数：", len(text))\nwords = text.split()\nprint("单词数：", len(words))\n\nlongest = words[0]\nfor w in words:\n    if len(w) > len(longest):\n        longest = w\nprint("最长单词：", longest, "（", len(longest), "个字符）")\n\nfreq = {}\nfor w in words:\n    w = w.lower()\n    freq[w] = freq.get(w, 0) + 1\nprint("重复的词：", {k: v for k, v in freq.items() if v > 1})', 'python') +
      para('这个程序把前几章的东西串起来了：len 数字符、split 切词、循环找最长、字典统计词频、推导式筛重复。' +
        '注意统计词频前先 lower()，否则 "The" 和 "the" 会被算成两个不同的词——这是文本处理里最常见的疏漏。') +
      para('第二个：校验用户输入（用户名规则检查）。') +
      code('def check_username(name):\n    name = name.strip()\n\n    if len(name) < 3:\n        return "用户名至少 3 个字符"\n    if len(name) > 20:\n        return "用户名最多 20 个字符"\n    if not name[0].isalpha():\n        return "必须以字母开头"\n    for ch in name:\n        if not (ch.isalnum() or ch == "_"):\n            return "只能包含字母、数字和下划线，发现非法字符：" + ch\n    return "OK"\n\nfor test in ["ab", "小明2024", "user_01", "1abc", "a b"]:\n    print(test, "->", check_username(test))', 'python') +
      para('这个函数的写法值得学：它用「提前返回」把每个规则单独处理，一旦不合格立刻返回原因，不需要层层嵌套。' +
        '而且每个失败都给出具体的、可操作的原因（不是笼统的「格式错误」），这才是好的错误提示。') +
      para('第三个：简单的模板替换（生成一段通知文本）。') +
      code('template = """\n尊敬的 {name}：\n您于 {date} 购买的 {product} 已发货。\n订单号：{order_id}\n预计 {days} 天内送达。\n"""\n\ndata = {"name": "张先生", "date": "3 月 15 日", "product": "机械键盘",\n        "order_id": "A20240315001", "days": 3}\n\nprint(template.format(**data))', 'python') +
      para('**data 这个写法叫「解包」：把字典里的每个键值对，当成关键字参数传进去。' +
        '所以 {name} 会自动对应 data["name"]。这在「模板 + 数据」的场景里非常方便，' +
        '你只要保证模板里的占位名和字典的键一致就行。') +
      para('这也是很多模板引擎的最小原理。真实项目里会用 Jinja2 这类库（支持循环、条件、继承），' +
        '但底层思路是一样的：把模板里的占位符替换成数据。理解了这个，你就能看懂大部分「生成报告」「发邮件」的代码。'));

    h += sec('09', '动手改一改：六个实验',
      expList([
        ['试着修改字符串的某个字符', '写 s = "hello" 然后 s[0] = "H"，看报什么错。', 'TypeError: str object does not support item assignment。字符串不可变。'],
        ['比较切片越界和索引越界', '写 s[100] 和 s[100:200]，一个报错一个不报。', '索引越界报 IndexError，切片自动截断。这个差异要知道。'],
        ['验证 find 返回 0 的坑', '写 if "hello".find("h"): 看条件成不成立，再改成 != -1。', '0 在条件里是假，所以「在开头找到」会被误判成「没找到」。'],
        ['比较 split 和 split(" ")', '用 "a  b".split() 和 "a  b".split(" ") 各试一次。', '前者得到 2 个元素（连续空格合并），后者得到 3 个（中间有个空字符串）。'],
        ['试一下 strip 指定字符', '用 "###abc###".strip("#") 和 "##a##b##".strip("#")。', '只去两端，中间的不动。'],
        ['格式化输出对齐', '用 f"{name:<8}|{score:>5}" 打印五行数据，看是否对齐。', '这就是「用代码画表格」的基础，做报表必用。']
      ]));

    h += sec('10', '新手最容易踩的九个坑',
      errList([
        ['中文引号', '代码里必须是英文半角 " 或 \'。中文引号看起来一样，但会报语法错误。写代码时把输入法切英文。'],
        ['s.upper() 单独一行', '字符串方法返回新字符串，不改原值。必须 s = s.upper() 才有效果。'],
        ['用 + 拼数字', '"年龄" + 18 报错。先 str(18) 转字符串，或者用 f-string。'],
        ['循环里用 + 拼字符串', '一万次以上会明显变慢。用列表收集再 "".join()。'],
        ['find 返回 -1 当成真', '-1 在条件里是真（非零）。要写 if s.find(x) != -1 或 if x in s。'],
        ['split 后没处理空段', '"a,,b".split(",") 会得到空字符串元素。用 if x 过滤，或者用 split 后 strip。'],
        ['join 传入非字符串', '",".join([1,2,3]) 报错。要用生成器转换：",".join(str(n) for n in nums)。'],
        ['切片终点算错', 's[0:3] 是 3 个字符（下标 0、1、2）。含头不含尾。'],
        ['用 == 比较浮点数字符串', '从文本解析出的 "0.1" 和 0.1 转成的字符串可能不同。数值比较要转成数字再比。']
      ]));

    h += sec('11', '和其他语言比一比',
      para('字符串操作的差异，比前几章都大，因为各语言的字符串「底层模型」不同：') +
      '<div class="bgn-compare">' +
      '<div><b>Python</b><code>s = "hi"<br>s.upper()<br>f"{x}"</code><span>不可变，f-string</span></div>' +
      '<div><b>JavaScript</b><code>let s = "hi";<br>s.toUpperCase();<br>`${x}`</code><span>不可变，模板字符串</span></div>' +
      '<div><b>Java</b><code>String s = "hi";<br>s.toUpperCase();<br>"a" + x</code><span>不可变，+ 拼接</span></div>' +
      '<div><b>C</b><code>char s[] = "hi";<br>strlen(s);<br>printf("%s", s);</code><span>字符数组，手动管理</span></div>' +
      '</div>' +
      para('Python、JavaScript、Java 的字符串都是「不可变对象」，操作返回新字符串。' +
        'Java 因为不可变，大量拼接必须用 StringBuilder，否则性能极差——这是 Java 程序员的常识，Python 对应的是 join。') +
      para('C 语言完全不一样：字符串就是「以 \\0 结尾的字符数组」。没有长度字段，strlen 要一个一个数字符直到遇到 \\0。' +
        '所以 C 里字符串操作极其危险：忘记 \\0、缓冲区不够、越界写，全都会导致崩溃或安全漏洞。' +
        '现代语言把这块封装起来，就是为了让这类 bug 不再发生。') +
      para('还有一个跨语言的编码问题。Python 3、JavaScript、Java 内部都用 Unicode，中文不会乱码；' +
        'C 语言用 char* 表示字符串，编码取决于你用什么函数处理（UTF-8 还是 GBK）。' +
        '这就是为什么 C 程序处理中文经常出问题——不是语言不行，是你要自己指定编码。'));

    h += sec('12', '动手练习',
      practice([
        ['输入一个字符串，输出它的长度、第一个字符、最后一个字符、以及倒序。', 'len(s)、s[0]、s[-1]、s[::-1]。四个都要自己敲一遍。'],
        ['判断一个字符串是不是回文（正着读和倒着读一样）。', 's == s[::-1] 一行搞定。进阶：忽略大小写和空格，先规范化再比。'],
        ['统计一个字符串里每个字符出现的次数。', '用字典 + counts[ch] = counts.get(ch, 0) + 1。可以再排出出现最多的三个。'],
        ['把 "2024-03-15" 这种日期格式转换成 "2024年03月15日"。', 'split("-") 拆成三段，再用 f-string 拼。注意月份补零。'],
        ['写一个函数，把句子中每个单词的首字母大写（title case）。', 'split 后对每个词 w[0].upper() + w[1:]，再用 " ".join 拼回。注意空字符串要跳过。'],
        ['写一个函数，判断两个字符串是不是「字母异位词」（字符相同但顺序不同）。', '两种做法：排序后比较，或者统计字符频次比较。比较两种的复杂度。'],
        ['把一段文本里的所有数字提取出来，求和。', '遍历字符，用 isdigit 判断，连续的数字拼成一个数。或者用正则表达式（进阶）。'],
        ['写一个函数，把长文本按每行 40 个字符自动换行（不切断单词）。', '遍历单词，累加长度，超过 40 就换行。这是「文本排版」的最小实现。']
      ]));

    h += summary('字符串是「字符的序列」，不可变——所有修改都返回新字符串，必须用变量接住。' +
      '四个核心操作：索引 s[0]、切片 s[1:4]、查找 in / find、切分 split 与合并 join。' +
      '清洗数据三板斧：strip 去空白、lower 统一大小写、replace 替换。' +
      '格式化首选 f-string，冒号后面可以写格式说明符（:.2f 保留两位、:03d 补零、:, 千分位）。' +
      '最容易犯的错：中文引号、方法返回值没接住、find 返回 -1 当真、join 传了非字符串。' +
      '下一章讲输入输出与文件——让程序跟用户对话，把数据存到硬盘上，下次打开还在。');

    return h;
  }

  window.SYNTAX.beginnerChapters.ch8 = ch8;
})();

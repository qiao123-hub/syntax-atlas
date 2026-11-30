/* SYNTAX · L1 零基础篇 第 7 章：列表与字典 —— 一次管理一堆数据 */
(function () {
  'use strict';
  var H = window.SYNTAX.beginnerHelpers;
  var esc = H.esc, para = H.para, sec = H.sec, code = H.code, tokenTable = H.tokenTable;
  var expList = H.expList, errList = H.errList, practice = H.practice, summary = H.summary;

  function ch7(p, lang) {
    var h = '';
    h += '<div class="lec__lead"><span class="lec__lead-tag">这一章在讲什么</span>' +
      '<p>到上一章为止，一个变量只能装一个值。但现实里的数据永远是一堆：一个班的成绩、一个订单里的商品、一个人的多项信息。' +
      '这一章讲两种「容器」：列表（按顺序排，用位置取）和字典（按名字存，用键取）。有了它们，你才能处理「一批」数据。</p>' +
      '<p class="lec__lead-plain"><b>先说人话：</b>列表就像一个带编号的储物柜，第 1 格、第 2 格、第 3 格，你按编号拿东西；' +
      '字典就像一本通讯录，你不是按「第几页」找人，而是按名字找。两种容器各有各的用处：' +
      '一排东西有先后顺序，用列表；一堆东西各有各的名字，用字典。</p></div>';

    h += '<div class="lec__why"><span class="lec__why-tag">为什么必须学</span><p>' +
      '没有容器，你处理三个学生就要三个变量，处理三十个就要三十个。而且循环没法遍历——你总不能写「对 a1 做，对 a2 做，对 a3 做」。' +
      '有了列表，三十个学生就是一个变量，一个循环全部处理完。这是「代码量不随数据量增长」的关键。</p>' +
      '<p>更实际地说：你从任何地方读进来的数据，几乎都是这两种形状。读一个 CSV 文件，得到的是「行的列表」，每行是「列的列表」；' +
      '调一个网络接口，返回的是 JSON，本质就是「字典套列表、列表套字典」。不会列表和字典，你连数据都接不住，更别说处理。</p>' +
      '<p>还有一个隐含的好处：容器让「数据的形状」变得明确。看到 scores = [90, 85, 78]，你立刻知道这是一组分数；' +
      '看到 student = {"name": ..., "age": ...}，你立刻知道这是一个人的档案。形状清楚了，思路就清楚了。</p></div>';

    h += sec('01', '列表：一排带编号的格子',
      para('列表用方括号包起来，元素之间用逗号隔开。它可以装数字、文字，甚至可以混着装。') +
      code(p.array && p.array.code, lang.id) +
      para('逐词拆开看：') +
      tokenTable(p.array && p.array.tokens) +
      para('这里最重要的是「下标从 0 开始」这件事。很多人第一次接触会觉得反直觉——为什么第一个不是 1？' +
        '原因和历史有关（早期语言用「偏移量」的概念，第一个元素距离开头偏移 0 个位置），但现在改不了了，所有主流语言都是这样。') +
      para('把下标和「第几个」的对应关系列清楚，你就不容易错：') +
      expList([
        ['第 1 个元素', '下标 0，写作 scores[0]'],
        ['第 2 个元素', '下标 1，写作 scores[1]'],
        ['第 3 个元素', '下标 2，写作 scores[2]'],
        ['最后一个元素', '下标是长度减 1。三个元素就是 scores[2]，不是 scores[3]。'],
        ['倒数第一个', '可以写 scores[-1]，比 scores[len(scores)-1] 简洁得多。']
      ]) +
      para('为什么「最后一个元素」这么容易错？因为人的直觉是「有三个元素，那最后一个下标是 3」。' +
        '但下标是「偏移量」：第一个偏移 0，第二个偏移 1，第三个偏移 2。所以三个元素的最大下标是 2。' +
        '这个「差一错误」（off-by-one）是编程史上最著名的 bug 类型之一，几乎每个程序员都在这里栽过。'));

    h += sec('02', '列表的增删改查：四个动作',
      para('列表是可变的——你可以往里加、从里删、改某一格、查某一格。这四个动作构成了列表的全部日常操作。') +
      code(p.array && p.array.listCode, lang.id) +
      para('把常用方法整理成一张表，用的时候查：') +
      '<div class="bgn-tokens">' +
      '<div class="bgn-token"><code>append(x)</code><p>在末尾追加一个元素。最常用，性能也最好（O(1)）。</p></div>' +
      '<div class="bgn-token"><code>insert(i, x)</code><p>在下标 i 的位置插入 x，后面的元素全部往后挪一位。数据量大时较慢。</p></div>' +
      '<div class="bgn-token"><code>remove(x)</code><p>删除第一个值等于 x 的元素。如果不存在会报错，删之前最好先判断。</p></div>' +
      '<div class="bgn-token"><code>pop()</code><p>删除并返回最后一个元素。pop(0) 是删除第一个，但很慢，因为后面全部要前移。</p></div>' +
      '<div class="bgn-token"><code>index(x)</code><p>返回值等于 x 的元素下标。不存在会报错，用 in 先判断更安全。</p></div>' +
      '<div class="bgn-token"><code>sort()</code><p>原地排序，直接改自己。sorted(list) 则返回新列表，原列表不变。</p></div>' +
      '<div class="bgn-token"><code>reverse()</code><p>原地反转。注意它不返回新列表，返回值是 None。</p></div>' +
      '<div class="bgn-token"><code>len(list)</code><p>不是方法，是内置函数，返回元素个数。写成 len(list) 不是 list.len()。</p></div>' +
      '</div>' +
      para('这里有两个新手必踩的坑。第一，sort() 和 reverse() 是「原地修改」，它们的返回值是 None。' +
        '所以写 my_list = my_list.sort() 之后，my_list 会变成 None——这是极高频的错误，一定要记住「原地方法不返回自己」。') +
      para('第二，remove(x) 只删第一个匹配的。列表里有三个 5，remove(5) 只删掉第一个。想删掉全部，得用循环或者列表推导式过滤。' +
        '这个行为不是 bug，是设计如此，但你不知道就会以为「怎么还剩两个」。') +
      para('还要理解一个成本差异：在末尾加元素很快，在开头插入或删除很慢。因为列表在内存里是连续存放的，' +
        '往中间插一个，后面所有元素都要往后挪。数据量一万以内你感觉不到，一百万就有明显差别了。' +
        '这个直觉在你以后处理大数据时会很重要——那时候该用别的结构（比如链表或双端队列）。'));

    h += sec('03', '切片：一次取一段',
      para('切片是列表最优雅的特性之一：用「起点:终点」的写法，一次取出连续的一段。') +
      code('scores = [90, 85, 78, 95, 60, 72]\n\nprint(scores[1:4])    # [85, 78, 95]，下标 1、2、3\nprint(scores[:3])     # [90, 85, 78]，从头开始\nprint(scores[3:])     # [95, 60, 72]，到末尾\nprint(scores[-2:])    # [60, 72]，最后两个\nprint(scores[::2])    # [90, 78, 60]，每隔一个取一个\nprint(scores[::-1])   # [72, 60, 95, 78, 85, 90]，倒序', 'python') +
      para('切片的规则是「含头不含尾」：scores[1:4] 包含下标 1、2、3，不包含 4。这个规则和 range 一致，' +
        '也和「长度」这个概念能对上——1:4 正好是 3 个元素，4 减 1 等于 3。') +
      para('记住三个省略的含义，切片就通了：') +
      expList([
        ['省略起点 scores[:3]', '从第 0 个开始，等价于 scores[0:3]。'],
        ['省略终点 scores[3:]', '一直取到末尾，等价于 scores[3:len(scores)]。'],
        ['都省略 scores[:]', '整个列表的副本。这是「复制一个列表」的惯用写法。']
      ]) +
      para('最后一点很重要：scores[:] 和 scores 不是一回事。scores 是「同一个列表的另一个名字」（改一个另一个也变），' +
        'scores[:] 是「新建一个内容相同的列表」（改一个另一个不变）。这个区别叫「引用 vs 拷贝」，' +
        '是新手调试时最常见的困惑来源——「我明明赋值给了新变量，为什么改新的旧的也变了？」答案就是你没真正复制。') +
      para('切片还有「步长」这第三个参数：scores[::2] 是每隔一个取一个，scores[::-1] 是倒序。' +
        '步长为负数时，起点终点的含义会跟着反过来，容易绕晕。初学阶段只会用 [::-1] 倒序就够了，其它步长等需要时再查。'));

    h += sec('04', '字典：按名字存取的数据',
      para('列表靠位置取，字典靠名字取。这个「名字」叫键（key），对应的值叫值（value）。字典用花括号包起来，键和值之间用冒号。') +
      code(p.array && p.array.dictCode, lang.id) +
      para('字典的三个特点，决定了它该用在哪：') +
      expList([
        ['键必须唯一', '同一个字典里不能有两个 "name"。后写的会覆盖先写的。这正好用来「去重」和「更新」。'],
        ['键必须可哈希', '简单说就是「不能变的东西」才能当键：字符串、数字、元组可以；列表、字典不行。因为键一旦变了，就找不到了。'],
        ['查找极快', '不管字典里有 10 个还是 100 万个键，按名字取值的速度几乎一样。这是它相比列表最大的优势。']
      ]) +
      para('第三条值得展开说一句。列表找元素要「从头扫到尾」，一百万个元素最坏要扫一百万次；' +
        '字典找键是「直接算出去哪一格」，一次就到位。所以如果你要频繁「按某个名字查数据」，' +
        '一定用字典，不要用列表 + 循环查找。这个选择能让程序快几百倍。') +
      para('取值的两种写法，差别很大：') +
      code('student = {"name": "小明", "age": 18}\n\nprint(student["name"])              # 小明\nprint(student.get("phone"))        # None，键不存在也不报错\nprint(student.get("phone", "未填")) # 未填，给默认值\n\n# print(student["phone"])          # 这一行会报 KeyError', 'python') +
      para('用方括号取值，键不存在会直接报错（KeyError），程序崩溃。用 get 取值，键不存在返回 None 或你指定的默认值。' +
        '什么时候用哪个？「这个键必须存在，不存在就是程序出错」用方括号，让错误尽早暴露；' +
        '「这个键可能没有，没有就走默认逻辑」用 get。真实项目里 get 用得更频繁，因为数据经常不完整。') +
      para('还有一个高频操作是「统计词频」，它把字典的用法展示得很完整：') +
      code('text = "苹果 香蕉 苹果 橘子 香蕉 苹果"\ncounts = {}\n\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\n\nprint(counts)   # {\'苹果\': 3, \'香蕉\': 2, \'橘子\': 1}', 'python') +
      para('counts.get(word, 0) + 1 这一行的意思是「取出这个词现在的计数，没有就当 0，然后加 1 存回去」。' +
        '这是「累加器 + 字典」的组合，是统计类需求的标准写法。把这一行背下来，你就能解决一大类问题。'));

    h += sec('05', '遍历：把容器里的东西一个个拿出来',
      para('容器最常用的操作就是遍历。列表和字典的遍历方式不一样，因为它们的结构不一样。') +
      code('scores = [90, 85, 78]\n\nfor s in scores:\n    print(s)\n\nfor i, s in enumerate(scores):\n    print(i, s)\n\nstudent = {"name": "小明", "age": 18}\nfor key in student:\n    print(key, student[key])\n\nfor key, value in student.items():\n    print(key, "=", value)', 'python') +
      para('四种遍历，用途各不同：') +
      expList([
        ['for s in scores', '只要值，不要下标。最简单，优先用这个。'],
        ['for i, s in enumerate(scores)', '同时要下标和值。比如「第几个是什么」，或者需要按下标修改。'],
        ['for key in student', '遍历字典只拿到键。想拿值还得 student[key] 再查一次。'],
        ['for key, value in student.items()', '同时拿到键和值。字典遍历的首选，几乎总是用它。']
      ]) +
      para('一个常见需求：遍历时修改列表里的元素。直接 for s in scores: s = s * 2 是不行的，' +
        '因为 s 只是「值的副本」，改它不影响原列表。正确做法是按索引改：') +
      code('scores = [90, 85, 78]\nfor i in range(len(scores)):\n    scores[i] = scores[i] + 5\nprint(scores)   # [95, 90, 83]', 'python') +
      para('或者更简洁地用列表推导式生成新列表（下面马上讲）。这个「遍历时改不了原元素」的坑很隐蔽，' +
        '因为代码不报错，只是「改了没效果」，你会盯着看半天想不通。') +
      para('另一个坑：遍历字典时不能增删键。会报「字典在迭代中改变了大小」。要改就先复制一份键的列表：for key in list(student): 然后随便改。'));

    h += sec('06', '列表推导式：一行生成一个新列表',
      para('这是 Python 里最受欢迎的特性之一。它把「遍历 + 筛选 + 变换」压成一行，读起来像一句英语。') +
      code(p.array && p.array.iterCode, lang.id) +
      para('推导式的结构是固定的三段，认准这个模板就不会写错：') +
      '<div class="bgn-tokens">' +
      '<div class="bgn-token"><code>[表达式 for 变量 in 可迭代对象]</code><p>基础形态。对每个元素算出表达式，组成新列表。</p></div>' +
      '<div class="bgn-token"><code>[表达式 for 变量 in 可迭代对象 if 条件]</code><p>带筛选。只有条件为真的元素才参与计算。</p></div>' +
      '<div class="bgn-token"><code>[表达式 if 条件 else 另一表达式 for ...]</code><p>带分支。每个元素都要，但按条件算不同的值。</p></div>' +
      '</div>' +
      para('拿一个具体例子对比三种写法，你能立刻看出差别：') +
      code('scores = [90, 85, 78, 95, 59]\n\n# 写法一：只要及格的分（筛选）\npassed = [s for s in scores if s >= 60]\nprint(passed)   # [90, 85, 78, 95]\n\n# 写法二：每个分都加 5（变换）\nadjusted = [s + 5 for s in scores]\nprint(adjusted) # [95, 90, 83, 100, 64]\n\n# 写法三：及格的标"过"，不及格标"挂"（分支）\nmarks = ["过" if s >= 60 else "挂" for s in scores]\nprint(marks)    # [\'过\', \'过\', \'过\', \'过\', \'挂\']', 'python') +
      para('推导式什么时候不该用？当逻辑复杂到需要嵌套两层 for、或者条件长到要换行，就该改回普通循环。' +
        '推导式的价值是「一眼看懂」，一旦需要读三遍才能懂，它就失去了意义。团队代码里因为「炫技式推导式」被要求重写的例子非常多。') +
      para('另外要知道：推导式会一次性生成整个列表，占内存。如果数据量特别大（几百万条），应该用「生成器表达式」——' +
        '把方括号换成圆括号，它不立刻生成，而是边用边算。这个进阶话题等你有需要时再深入，现在知道有这个东西就行。'));

    h += sec('07', '嵌套结构：列表里装字典，字典里装列表',
      para('真实数据几乎都是嵌套的。最典型的形状是「一个列表，里面每个元素是一个字典」——比如一个班的学生档案。') +
      code('students = [\n    {"name": "小明", "age": 18, "score": 92},\n    {"name": "小红", "age": 19, "score": 85},\n    {"name": "小刚", "age": 18, "score": 78}\n]\n\nfor stu in students:\n    print(stu["name"], stu["score"])\n\n# 找出分数最高的\nbest = students[0]\nfor stu in students:\n    if stu["score"] > best["score"]:\n        best = stu\nprint("最高分：", best["name"], best["score"])', 'python') +
      para('读这种结构要一层层剥：students 是列表 → 每个元素是字典 → 字典里按 key 取值。' +
        '写代码时也是一层层进：先 for stu in students，再 stu["name"]。这个「由外到内」的顺序必须清楚，否则会写出 students["name"] 这种错误（列表不能用字符串下标）。') +
      para('反过来，「字典里装列表」也很常见，比如按分类整理数据：') +
      code('by_class = {}\nstudents = [("一班", "小明"), ("二班", "小红"), ("一班", "小刚")]\n\nfor cls, name in students:\n    if cls not in by_class:\n        by_class[cls] = []\n    by_class[cls].append(name)\n\nprint(by_class)   # {\'一班\': [\'小明\', \'小刚\'], \'二班\': [\'小红\']}', 'python') +
      para('这段代码有一个固定套路，叫「分组」：先判断键在不在，不在就建一个空列表，然后往里 append。' +
        '这个三段式在数据整理里出现频率极高，建议背下来。它还可以用 setdefault 写得更短：') +
      code('for cls, name in students:\n    by_class.setdefault(cls, []).append(name)', 'python') +
      para('setdefault(cls, []) 的意思是「如果 cls 这个键不存在，就先设成空列表，然后返回这个值」。' +
        '所以整行就是「拿到这个分类的列表，往里加一个名字」，不管它是新建的还是已有的。这个写法很紧凑，但可读性略低，用不用看团队风格。') +
      para('嵌套结构的访问要小心「空值」。students[0]["score"] 如果 students 是空列表，会报 IndexError；' +
        '如果某个字典里没有 "score" 键，会报 KeyError。所以真实代码里经常要写防御性判断：' +
        'if students and "score" in students[0]: ...。这种「先检查再访问」的习惯，能避免大量线上崩溃。'));

    h += sec('08', '完整例子：三个能直接跑的小程序',
      para('第一个：统计一段文字里每个词出现的次数，并找出出现最多的三个。') +
      code('text = "编程 学习 编程 实践 编程 学习 总结 实践 编程"\nwords = text.split()\n\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\n\npairs = sorted(counts.items(), key=lambda kv: -kv[1])\nfor word, n in pairs[:3]:\n    print(word, "出现", n, "次")', 'python') +
      para('这里的 sorted(counts.items(), key=lambda kv: -kv[1]) 是「按值降序排序」的固定写法，' +
        '值得单独记住：counts.items() 把字典变成 (键, 值) 的列表，key=lambda kv: -kv[1] 表示按第二个元素（值）的相反数排，' +
        '也就是从大到小。这个套路在「排行榜」「热门统计」里天天用。') +
      para('第二个：合并两个列表，去重并保持顺序。') +
      code('a = [1, 3, 5, 7]\nb = [3, 4, 5, 9]\n\nmerged = []\nfor x in a + b:\n    if x not in merged:\n        merged.append(x)\nprint(merged)   # [1, 3, 5, 7, 4, 9]\n\n# 如果不在乎顺序，用集合更快\nprint(list(set(a + b)))   # 顺序不保证', 'python') +
      para('两种写法各有代价：循环 + in 判断能保序，但每次 in 都要扫一遍列表，数据量大时很慢（O(n²)）；' +
        'set 去重极快（O(n)），但不保序。真实项目里如果既要快又要保序，会用「集合记录已见过 + 列表记录顺序」的组合。' +
        '这个权衡思维比记住某个写法更重要。') +
      para('第三个：把嵌套数据拍平成一张表。') +
      code('orders = [\n    {"id": 1, "items": ["苹果", "香蕉"]},\n    {"id": 2, "items": ["橘子"]}\n]\n\nrows = []\nfor order in orders:\n    for item in order["items"]:\n        rows.append((order["id"], item))\n\nfor oid, item in rows:\n    print("订单", oid, "包含", item)', 'python') +
      para('「拍平」是数据处理的常见需求：一对多的关系（一个订单多个商品），要变成一行一条的表格才能导入 Excel 或数据库。' +
        '两层循环，外层走订单，内层走商品，每组合一次就往结果里加一行。这个模式你以后处理任何嵌套数据都会用到。'));

    h += sec('09', '动手改一改：六个实验',
      expList([
        ['把下标改成越界', '访问 scores[10]，看报什么错。', 'IndexError: list index out of range。记住这个报错的样子。'],
        ['试一下负数下标', '访问 scores[-1]、scores[-2]，再试 scores[-4]（列表只有 3 个）。', '负数从末尾数，超出范围同样报 IndexError。'],
        ['比较 sort 和 sorted', '写 a = b.sort() 和 a = sorted(b)，打印 a，看差别。', '前者 a 是 None，后者 a 是新列表。这是「原地方法不返回自己」的实证。'],
        ['复制列表的两个版本', 'c = b 和 d = b[:]，然后改 c[0]，看 b 变不变；再改 d[0]，看 b 变不变。', 'c 是别名（改了 b 也变），d 是副本（改了 b 不变）。'],
        ['get 和方括号的区别', '用 student["phone"] 和 student.get("phone") 各试一次。', '前者报 KeyError，后者返回 None。这就是「要不要让错误暴露」的选择。'],
        ['嵌套里取不存在的键', '在 students 循环里访问 stu["phone"]，看报错。', '真实数据经常缺字段，这就是为什么真实代码里要写 get 或先判断。']
      ]));

    h += sec('10', '新手最容易踩的九个坑',
      errList([
        ['下标从 1 开始算', '第 1 个元素是 [0]。最后一个元素是 [len-1]。这是最高频的错误，写之前先默念「从 0 开始」。'],
        ['my_list = my_list.sort()', 'sort 原地排序，返回 None。这样写会把列表变成 None。要么直接 sort()，要么用 sorted()。'],
        ['以为 b = a 是复制', 'b 和 a 指向同一个列表，改一个另一个也变。要真复制用 a[:] 或 list(a)。'],
        ['remove 只删第一个', '列表里有多个相同值，remove 只删第一个。删全部要循环或用推导式过滤。'],
        ['遍历时删除元素', 'for x in list: list.remove(x) 会跳元素、下标错乱。先收集要删的，循环外统一删。'],
        ['字典用不存在的键取值', 'student["phone"] 键不存在会 KeyError。不确定时用 get。'],
        ['字典的键用了列表', '列表不可哈希，不能当键。会报 TypeError: unhashable type。用元组代替。'],
        ['切片终点算错', 's[1:4] 是下标 1、2、3，共 3 个，不含 4。「含头不含尾」要记牢。'],
        ['以为 reverse 返回新列表', 'reverse() 原地反转，返回 None。要新列表用 list(reversed(a)) 或 a[::-1]。']
      ]));

    h += sec('11', '和其他语言比一比',
      para('容器在各语言里的名字和写法差异比较大，但概念是相通的：') +
      '<div class="bgn-compare">' +
      '<div><b>Python</b><code>nums = [1, 2, 3]<br>m = {"a": 1}</code><span>list / dict</span></div>' +
      '<div><b>JavaScript</b><code>const nums = [1, 2, 3];<br>const m = {a: 1};</code><span>Array / Object（或 Map）</span></div>' +
      '<div><b>Java</b><code>List&lt;Integer&gt; nums = List.of(1,2,3);<br>Map&lt;String,Integer&gt; m = new HashMap&lt;&gt;();</code><span>必须写泛型</span></div>' +
      '<div><b>Go</b><code>nums := []int{1, 2, 3}<br>m := map[string]int{"a": 1}</code><span>slice / map</span></div>' +
      '</div>' +
      para('几个值得注意的差异。第一，Java 的 List 是接口，实际用 ArrayList；Map 也是接口，用 HashMap。而且必须写泛型 <Integer>，' +
        '不能直接放基本类型 int。这些规矩初学觉得烦，但它换来的是编译期类型检查——放错类型编译就不过。') +
      para('第二，Go 的数组叫 slice，它的「长度」和「容量」是两个概念，append 超出容量会重新分配。' +
        '这个细节 Go 程序员必须懂，但在 Python 里完全不用管。') +
      para('第三，JavaScript 的对象（Object）键只能是字符串（或 Symbol），数字键会被自动转成字符串。' +
        '如果需要「任意类型作键」，要用 Map。这个差别在写复杂逻辑时会踩到。') +
      para('还有一点：Python 的列表可以混装不同类型（[1, "a", True] 合法），Java 和 Go 的数组必须同类型。' +
        '混装方便但容易出错，强类型语言选择「不允许」，是一种「用麻烦换安全」的取舍。'));

    h += sec('12', '动手练习',
      practice([
        ['创建一个装 5 个数字的列表，打印第一个、最后一个、以及中间三个。', '第一个 [0]，最后一个 [-1]，中间三个用切片 [1:4]。'],
        ['把一个列表里的所有元素翻倍，用两种写法：循环 + 索引、列表推导式。', '循环写法要 for i in range(len(a)): a[i] = a[i] * 2；推导式写 [x * 2 for x in a]。'],
        ['统计一个列表里每个元素出现的次数，输出成字典。', '用 counts[x] = counts.get(x, 0) + 1 这个固定套路。'],
        ['找出一个列表里的最大值和最小值，不用内置函数。', '两个变量分别存当前最大和最小，初始值取第一个元素，遍历时比较更新。'],
        ['把两个列表按位置配对，输出 [(a1,b1), (a2,b2), ...]。', '用 zip(a, b) 再 list() 转换，或者用循环 + 下标。'],
        ['给一个学生列表，按分数从高到低排序，输出前三名。', 'sorted(students, key=lambda s: -s["score"])[:3]。'],
        ['把一个嵌套的字典型数据（订单含多个商品）拍平成一行一条的列表。', '两层循环，外层订单，内层商品，每次 append 一个元组。'],
        ['写一个函数，接收列表，返回一个新列表，去掉所有重复元素并保持原顺序。', '用一个 seen 集合记录见过的，再用列表存结果。这样比 in 判断快。']
      ]));

    h += summary('列表按位置存（下标从 0 开始），字典按名字存（键必须唯一且不可变）。' +
      '列表四个动作：append 加、remove 删、索引改、切片取。字典三个动作：方括号取（不存在报错）、get 取（不存在给默认）、items 遍历。' +
      '切片是「含头不含尾」，[::−1] 能倒序，[:] 是浅复制。' +
      '推导式三段式：[表达式 for 变量 in 容器 if 条件]。' +
      '真实数据几乎都是嵌套的：列表装字典（一批档案）或字典装列表（分组）。' +
      '最容易犯的错：下标从 1 算、sort 的返回值、b = a 以为复制了、遍历时删除元素。' +
      '下一章讲字符串——它是「字符的列表」，但有一整套自己的处理方法。');

    return h;
  }

  window.SYNTAX.beginnerChapters.ch7 = ch7;
})();

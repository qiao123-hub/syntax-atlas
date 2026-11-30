/* SYNTAX · L1 零基础篇 第 9 章：输入、输出与文件 */
(function () {
  'use strict';
  var H = window.SYNTAX.beginnerHelpers;
  var esc = H.esc, para = H.para, sec = H.sec, code = H.code, tokenTable = H.tokenTable;
  var expList = H.expList, errList = H.errList, practice = H.practice, summary = H.summary;

  function ch9(p, lang) {
    var h = '';
    h += '<div class="lec__lead"><span class="lec__lead-tag">这一章在讲什么</span>' +
      '<p>到上一章为止，你的程序还是「封闭」的：数据写死在代码里，结果只能在屏幕上闪一下。这一章要打通两个方向——' +
      '向内，让程序能接收用户输入；向外，让程序能把数据存进硬盘，下次打开还在。做完这两件事，你的程序才开始有用。</p>' +
      '<p class="lec__lead-plain"><b>先说人话：</b>程序默认是「哑巴 + 失忆」的：它不会问你要数据，也不会记住上次算的结果。' +
      '输入就是给它装一个耳朵，让它能听你说话；文件就是给它装一个笔记本，让它把事情记下来。' +
      '你用的每一个软件都有这两样东西——登录框是输入，聊天记录是文件。</p></div>';

    h += '<div class="lec__why"><span class="lec__why-tag">为什么必须学</span><p>' +
      '先说输入。如果数据只能写死在代码里，那你写的程序只能算「你自己那一组数」。想看别的数据，就得改代码、重跑。' +
      '这显然不是软件该有的样子。有了输入，同一份程序能服务所有人：用户自己填数据，程序负责处理。' +
      '这是「程序」和「计算器」的分界线。</p>' +
      '<p>再说文件。程序运行结束时，内存里的所有变量都会消失。这不是 bug，是设计：内存是「工作台」，不是「仓库」。' +
      '想让数据活过程序关闭，就必须写到硬盘上。你玩的游戏存档、写的文档、拍的照片，全都是文件。</p>' +
      '<p>最后一个现实理由：调试和排查问题几乎全靠文件。线上程序出了故障，你没法「看着屏幕」，只能去读日志文件。' +
      '所以「会写文件、会读文件」不是可选项，是必须项。而且这两个技能是后面所有高级功能的基础：' +
      '读配置、导数据、存结果、做缓存，全都建立在这一章之上。</p></div>';

    h += sec('01', 'input：让程序听你说话',
      para('input 是最简单的输入方式：在屏幕上显示一句提示，然后停下来等你打字，按回车后把你打的内容交回程序。') +
      code(p.io && p.io.code, lang.id) +
      para('逐词拆开看：') +
      tokenTable(p.io && p.io.tokens) +
      para('这里有一个必须牢记的规则：input 返回的永远是字符串，哪怕你输入的是 123。') +
      para('所以 age + 1 会报错（字符串不能和数字相加），必须先 int(age) 转成整数。这是新手最常卡住的地方，' +
        '而且报错信息（can only concatenate str to str）对新手并不友好，很多人看不懂。记住这句话就能跳过这个坑：') +
      para('「input 拿到的是文字，要算数必须先转成数字。」') +
      para('转换函数有四个，按用途记：') +
      expList([
        ['int("123")', '转成整数 123。输入 "12.5" 会报错，因为带小数点的不是整数。'],
        ['float("12.5")', '转成小数 12.5。整数也能转，float("12") 得到 12.0。'],
        ['str(123)', '转成字符串 "123"。打印、拼接时用。'],
        ['bool("")', '转成真假。空字符串是 False，其它都是 True——注意 "False" 这个字符串也是 True，因为它非空。']
      ]) +
      para('输入还有一个隐藏的风险：用户可能输入任何东西。你问年龄，他可能输入「十八」、可能什么都不输入直接回车、' +
        '可能输入一堆空格。如果直接 int()，程序就崩了。所以真实的输入处理必须包一层检查，这是第 10 章的内容，' +
        '现在先建立一个意识：凡是来自外部的数据，都不可信。'));

    h += sec('02', 'print 的细节：不只是打印一句话',
      para('print 你从第 1 章就在用，但它有几个参数值得专门讲，能解决很多「输出不好看」的问题。') +
      code('print("a", "b", "c")              # a b c，多个值用空格分隔\nprint("a", "b", sep="-")          # a-b，自定义分隔符\nprint("第一行", end="")            # 不换行\nprint("还是第一行")\nprint()                            # 空行\nprint("值：", 42, sep="")          # 值：42，去掉默认空格', 'python') +
      para('三个参数的作用：') +
      expList([
        ['sep', '多个值之间的分隔符，默认是一个空格。改成 "" 就紧贴，改成 "-" 就用横线连。'],
        ['end', '每次打印结束后的结尾，默认是换行符 "\\n"。改成 "" 就不换行，改成 "，" 就用逗号结尾。'],
        ['file', '输出到哪里，默认是屏幕（标准输出）。可以改成文件对象，直接写进文件。']
      ]) +
      para('最常见的用法是「把结果排成一行」。默认 print 每次都换行，所以循环里打印数字会变成一列。加 end=" " 就变成一行：') +
      code('for i in range(1, 6):\n    print(i, end=" ")\nprint()   # 最后补一个换行，否则下一段输出会接着这行', 'python') +
      para('最后的 print() 很容易忘。忘了会怎样？下一段输出会接在同一行后面，看起来像 bug。' +
        '这个细节在做命令行程序时特别明显，养成「用完 end 就补一个空 print」的习惯。') +
      para('还有一点：print 会自动把非字符串转成字符串。所以 print(42) 不用写 print(str(42))。' +
        '但如果用 + 拼接，就必须手动转——这是 print 和拼接的重要差别。'));

    h += sec('03', '读写文件：最小的完整流程',
      para('文件操作有一个固定的三步：打开 → 读或写 → 关闭。现代语言都用 with 语句自动帮你关闭，你只需要写两步。') +
      code(p.io && p.io.readCode, lang.id) +
      para('逐行拆开看这段代码：') +
      expList([
        ['with open(...) as f', '打开文件，把「文件对象」命名为 f。with 的作用是「离开这个代码块时自动关闭文件」，不用你手动 close。'],
        ['"notes.txt"', '文件路径。只写文件名表示「当前目录下的这个文件」。也可以写绝对路径，比如 "D:/data/notes.txt"。'],
        ['"r"', '模式。r 是读（read），w 是写（write，会清空原内容），a 是追加（append），b 是二进制。'],
        ['encoding="utf-8"', '编码。读写中文必须指定，否则在 Windows 上可能乱码或报错。这是中文环境下的必备参数。'],
        ['f.read()', '一次性读出全部内容，返回一个大字符串。文件很大时会占满内存。'],
        ['for line in f', '按行遍历。每行末尾带着换行符 \\n，通常要用 strip() 去掉。']
      ]) +
      para('为什么一定要用 with？因为文件是「系统资源」，打开的数量有限。如果忘了 close，程序跑久了会耗尽句柄，' +
        '报「too many open files」。用 with 就不会忘——哪怕代码中间抛异常，with 也会保证关闭。这是唯一推荐的写法。') +
      para('写文件：') +
      code(p.io && p.io.writeCode, lang.id) +
      para('写文件有两个模式，差别很大，用错会丢数据：') +
      expList([
        ['"w" 覆盖写', '打开时立刻清空文件。哪怕你一个字都没写，原内容也没了。这是最容易造成数据丢失的操作。'],
        ['"a" 追加写', '在文件末尾接着写，原内容保留。写日志必须用这个。'],
        ['"x" 独占创建', '文件已存在就报错。适合「只创建一次」的场景，能防止误覆盖。']
      ]) +
      para('一个真实的教训：很多新手用 "w" 模式打开一个已有文件想做「读一点改一点」，结果一打开原内容就没了。' +
        '要修改文件，正确做法是「读进内存 → 改 → 用 w 重新写」，而不是打开就写。') +
      para('还需要知道：写入不会自动加换行。f.write("abc") 和 f.write("def") 写进去是 "abcdef"，不是两行。' +
        '要换行必须自己写 "\\n"。这一点和 print 不同，print 默认加换行，write 不加。'));

    h += sec('04', '路径：文件到底在哪',
      para('「找不到文件」是新手最常见的错误之一。原因几乎都是「程序的工作目录和你以为的不一样」。') +
      code('import os\n\nprint("当前工作目录：", os.getcwd())\nprint("这个文件是否存在：", os.path.exists("notes.txt"))\nprint("绝对路径：", os.path.abspath("notes.txt"))\n\n# 拼接路径要用 os.path.join，不要手动加斜杠\npath = os.path.join("data", "2024", "report.txt")\nprint(path)', 'python') +
      para('理解「工作目录」这个概念是关键。程序运行时会有一个「当前目录」，相对路径都是相对于它来解析的。' +
        '你在 D:/project 下运行 python main.py，那工作目录就是 D:/project，写 "notes.txt" 就找 D:/project/notes.txt。' +
        '如果你从别的目录运行，同样的代码就找不到文件了。') +
      para('三个实用技巧：') +
      expList([
        ['用绝对路径排查', '找不到文件时，先 print(os.path.abspath("notes.txt"))，看程序到底在找哪个位置。一眼就能看出问题。'],
        ['用 os.path.join 拼路径', '不要手写 "data/" + name，因为 Windows 用反斜杠、Linux 用斜杠。join 会自动适配。'],
        ['用 os.path.dirname(__file__) 定位', '想「相对于脚本所在目录」找文件，用这个拿到脚本目录，再 join。这样不管从哪运行都不会错。']
      ]) +
      para('还有一个跨平台的大坑：Windows 路径里的反斜杠在字符串里有特殊含义。"C:\\new\\test.txt" 里的 \\n 会被当成换行符，' +
        '于是路径变成 "C:（换行）ew（制表符）est.txt"，必然找不到。解决办法有两个：用正斜杠 "C:/new/test.txt"（Windows 也认），' +
        '或者用原始字符串 r"C:\\new\\test.txt"。这个坑几乎每个 Windows 新手都会踩一次。'));

    h += sec('05', '处理大文件：不要一次读进内存',
      para('如果文件有 1GB，f.read() 会把它全部塞进内存，程序可能直接崩掉。正确做法是「一行一行处理」，内存占用恒定。') +
      code('# 不好：一次读进内存\n# content = open("huge.log", encoding="utf-8").read()\n\n# 好：逐行处理，内存占用恒定\ntotal = 0\nwith open("huge.log", encoding="utf-8") as f:\n    for line in f:\n        total = total + 1\nprint("总行数：", total)', 'python') +
      para('为什么逐行遍历不会占满内存？因为 for line in f 是「惰性」的：每次只读一行到内存，处理完就丢掉，再读下一行。' +
        '所以哪怕文件有 10GB，内存占用也只有「一行」那么大。') +
      para('这是编程里一个非常重要的思维方式，叫「流式处理」：不把全部数据装进来，而是像水流一样一点点处理。' +
        '日志分析、数据清洗、大文件转换，全都靠这个思路。') +
      para('一个实际例子：统计一个大日志文件里各状态码出现的次数。') +
      code('counts = {}\nwith open("access.log", encoding="utf-8") as f:\n    for line in f:\n        line = line.strip()\n        if not line:\n            continue\n        parts = line.split(" ")\n        if len(parts) < 9:\n            continue\n        code = parts[8]\n        counts[code] = counts.get(code, 0) + 1\n\nfor code, n in sorted(counts.items(), key=lambda kv: -kv[1]):\n    print(code, n)', 'python') +
      para('这段代码有三个防御性写法值得学：strip 去空白、if not line 跳过空行、if len(parts) < 9 跳过格式不对的行。' +
        '真实日志里一定有脏数据（半行、乱码、空行），不防护就会在某一行突然崩掉。' +
        '「读外部数据时假设它一定有问题」，这是很实用的工程习惯。'));

    h += sec('06', 'CSV 与 JSON：两种最常见的文件格式',
      para('真实项目里，你很少自己定义文件格式，基本都用标准的两种：CSV（表格）和 JSON（结构化数据）。') +
      code('import csv\n\n# 读 CSV\nwith open("scores.csv", encoding="utf-8") as f:\n    reader = csv.reader(f)\n    for row in reader:\n        print(row)      # 每一行是一个列表\n\n# 写成字典形式，第一行当表头\nwith open("scores.csv", encoding="utf-8") as f:\n    for row in csv.DictReader(f):\n        print(row["name"], row["score"])', 'python') +
      para('为什么不要自己用 split(",") 解析 CSV？因为真实 CSV 里有各种特殊情况：字段本身含逗号（要用引号包起来）、' +
        '字段里有换行、有转义的双引号。这些都是 CSV 规范的一部分，自己写解析必然出错。用标准库三行搞定。') +
      para('JSON 更常用，因为它是网络接口的标准格式：') +
      code('import json\n\ndata = {\n    "name": "小明",\n    "age": 18,\n    "scores": [90, 85, 78],\n    "address": {"city": "北京", "district": "海淀"}\n}\n\n# 写到文件\nwith open("data.json", "w", encoding="utf-8") as f:\n    json.dump(data, f, ensure_ascii=False, indent=2)\n\n# 从文件读\nwith open("data.json", encoding="utf-8") as f:\n    loaded = json.load(f)\nprint(loaded["name"])', 'python') +
      para('dump 和 dumps 的区别，以及 load 和 lode 的区别，是初学最容易混的：') +
      expList([
        ['json.dump(obj, f)', '把对象写成文件。参数是「对象 + 文件」。'],
        ['json.dumps(obj)', '把对象变成字符串（s = string）。参数只有对象。'],
        ['json.load(f)', '从文件读出对象。参数是文件。'],
        ['json.loads(s)', '从字符串解析出对象。参数是字符串。']
      ]) +
      para('记忆方法：带 s 的是处理字符串（string），不带 s 的是处理文件。') +
      para('ensure_ascii=False 这个参数在中文环境里必须加，否则中文会被转成 \\u4f60\\u597d 这样的转义序列，' +
        '人能读懂但很难看。indent=2 是「美化输出」，加缩进让它更像人能读的格式；不加就是压成一行，适合传输。') +
      para('JSON 有一个限制要知道：它只支持基本类型（字符串、数字、布尔、null、列表、字典）。' +
        '日期、自定义对象都不能直接存，必须先转成字符串。这就是为什么接口里的时间都是 "2024-03-15T10:30:00Z" 这种字符串形式。'));

    h += sec('07', '命令行参数：让程序接收启动参数',
      para('input 是「运行中问你」，命令行参数是「启动时就带上」。后者更适合自动化脚本——不用人守着输入。') +
      code(p.io && p.io.argCode, lang.id) +
      para('sys.argv 是一个列表，第 0 个是脚本名，后面是参数。所以真正的参数从 argv[1] 开始。' +
        '运行 python script.py hello world，argv 就是 ["script.py", "hello", "world"]。') +
      para('这种方式简单，但参数一多就难用了——你得记住「第几个参数是什么意思」。所以真实项目用 argparse 库：') +
      code('import argparse\n\nparser = argparse.ArgumentParser(description="统计文件行数")\nparser.add_argument("path", help="文件路径")\nparser.add_argument("-n", "--number", type=int, default=10, help="显示前几行")\nargs = parser.parse_args()\n\nprint("文件：", args.path)\nprint("行数：", args.number)', 'python') +
      para('用了 argparse 之后，你的脚本就有了「--help」帮助信息、参数类型检查、默认值、必填校验。' +
        '这就是「专业命令行工具」和「随手写的小脚本」的区别。运行 python script.py -h 就能看到自动生成的说明。') +
      para('什么时候用哪个？如果你只是自己用、参数就一两个，sys.argv 够了。如果这个脚本要给同事用、或者要长期维护，' +
        '直接上 argparse。这是很小的投入，换来的是「别人不用读你的代码就会用」。'));

    h += sec('08', '完整例子：三个能直接跑的小工具',
      para('第一个：把用户输入存成待办清单，支持追加和查看。这是「输入 + 文件」的最小闭环。') +
      code('def add_todo(text):\n    with open("todo.txt", "a", encoding="utf-8") as f:\n        f.write(text + "\\n")\n    print("已添加：" + text)\n\ndef show_todos():\n    try:\n        with open("todo.txt", encoding="utf-8") as f:\n            lines = [line.strip() for line in f if line.strip()]\n    except FileNotFoundError:\n        print("还没有待办事项")\n        return\n\n    if not lines:\n        print("还没有待办事项")\n        return\n\n    print("共 " + str(len(lines)) + " 条：")\n    for i, line in enumerate(lines, start=1):\n        print(str(i) + ". " + line)\n\nadd_todo("买牛奶")\nadd_todo("写周报")\nshow_todos()', 'python') +
      para('这个例子里有两个值得学的点。第一，add 用 "a" 模式（追加），show 用 "r" 模式（读取），各司其职。' +
        '第二，show_todos 里处理了「文件不存在」的情况——第一次运行时文件还没有，不能让它崩。' +
        'try/except FileNotFoundError 就是干这个的（下一章会详细讲）。') +
      para('第二个：把一份 CSV 转成 JSON。这是数据转换的典型场景。') +
      code('import csv, json\n\nrows = []\nwith open("scores.csv", encoding="utf-8") as f:\n    for row in csv.DictReader(f):\n        row["score"] = int(row["score"])\n        rows.append(row)\n\nwith open("scores.json", "w", encoding="utf-8") as f:\n    json.dump(rows, f, ensure_ascii=False, indent=2)\n\nprint("转换完成，共 " + str(len(rows)) + " 条")', 'python') +
      para('注意 row["score"] = int(row["score"]) 这一行：CSV 读出来的所有值都是字符串，包括数字。' +
        '如果不转换，后面做数值计算就会出错。这是「读文件」时最隐蔽的问题——数据类型全丢了。') +
      para('第三个：统计一个目录下所有文件的总大小。它用到了「遍历目录」和「累加」。') +
      code('import os\n\ndef dir_size(path):\n    total = 0\n    for name in os.listdir(path):\n        full = os.path.join(path, name)\n        if os.path.isfile(full):\n            total += os.path.getsize(full)\n    return total\n\nsize = dir_size(".")\nprint("当前目录总大小：" + str(round(size / 1024, 2)) + " KB")', 'python') +
      para('这个函数只统计了「一层」目录，没有进子目录。要递归统计需要写递归函数或者用 os.walk——' +
        '那属于进阶内容，现在知道「有这个限制」就够了。真实的磁盘统计工具都要处理递归和权限问题，比这个复杂得多。'));

    h += sec('09', '动手改一改：六个实验',
      expList([
        ['不转 int 直接加', '写 age = input("年龄：") 然后 print(age + 1)，看报错。', '报 TypeError：can only concatenate str。这就是「input 永远返回字符串」的实证。'],
        ['用 "w" 打开已有文件', '先写一个有几行内容的文件，再用 "w" 打开但不写任何东西，然后读回来看。', '内容全没了。这是最危险的文件操作，一定要记住。'],
        ['忘记 encoding 读中文', '把 encoding 参数删掉，读一个含中文的文件，看会发生什么。', 'Windows 上可能报 UnicodeDecodeError，或读出乱码。中文环境必须指定 utf-8。'],
        ['用绝对路径排查找不到文件', '故意写错文件名，然后用 os.path.abspath 打印实际查找路径。', '你会发现程序找的位置和你以为的不一样。这是排查「文件找不到」最快的办法。'],
        ['比较 read 和逐行读', '生成一个十万行的文件，分别用 read 和 for line in f 统计行数，比较内存占用。', 'read 会把整个文件读进内存，逐行读只占一行的内存。'],
        ['JSON 不加 ensure_ascii', '用 json.dumps 输出中文，对比加不加这个参数的结果。', '不加会输出 \\u4f60\\u597d 这种转义，加了才是中文。']
      ]));

    h += sec('10', '新手最容易踩的十个坑',
      errList([
        ['忘了 input 返回字符串', 'age + 1 报错。必须先 int(age)。这是新手第一个坎。'],
        ['用 "w" 模式打开已有文件', '一打开原内容就没了。修改文件要「先读后写」，写日志用 "a"。'],
        ['忘了关文件', '不用 with 就容易忘，跑久了报 too many open files。永远用 with。'],
        ['路径用反斜杠', '"C:\\new\\test.txt" 里的 \\n 变换行符。用正斜杠或原始字符串 r""。'],
        ['没指定 encoding', '中文在 Windows 上乱码或报错。读写文本永远加 encoding="utf-8"。'],
        ['以为 write 会自动换行', 'f.write("a") 和 f.write("b") 写成 "ab"。要换行自己写 "\\n"。'],
        ['文件找不到', '九成是工作目录不对。用 os.path.abspath 打印实际路径排查。'],
        ['大文件用 read()', '1GB 文件直接读进内存会崩。用 for line in f 逐行处理。'],
        ['自己 split 解析 CSV', '字段含逗号、换行、引号时必错。用 csv 模块。'],
        ['JSON 中文变转义', '不加 ensure_ascii=False 会输出 \\uXXXX。中文环境必加。']
      ]));

    h += sec('11', '和其他语言比一比',
      para('文件操作的语法差异很大，但「打开—读写—关闭」这个模型是一样的：') +
      '<div class="bgn-compare">' +
      '<div><b>Python</b><code>with open("a.txt", "r",<br>&nbsp;&nbsp;encoding="utf-8") as f:<br>&nbsp;&nbsp;print(f.read())</code><span>with 自动关闭</span></div>' +
      '<div><b>JavaScript</b><code>const fs = require("fs");<br>const s = fs.readFileSync(<br>&nbsp;&nbsp;"a.txt", "utf8");</code><span>Node.js 同步/异步两套 API</span></div>' +
      '<div><b>Java</b><code>try (var br = Files.newBufferedReader(<br>&nbsp;&nbsp;Path.of("a.txt"))) {<br>&nbsp;&nbsp;...<br>}</code><span>try-with-resources</span></div>' +
      '<div><b>Go</b><code>f, err := os.Open("a.txt")<br>if err != nil { ... }<br>defer f.Close()</code><span>显式检查 err + defer</span></div>' +
      '</div>' +
      para('Python 的 with、Java 的 try-with-resources、Go 的 defer，解决的是同一个问题：保证文件一定被关闭。' +
        '三种写法思路不同但目的相同。Go 的 defer 最灵活（可以延迟任意清理操作），Python 的 with 最简洁，Java 的最啰嗦但最明确。') +
      para('JavaScript 在浏览器里不能直接读写本地文件（安全限制），只有 Node.js 环境才行。这是浏览器的沙箱机制——' +
        '网页如果能随便读你硬盘，那太危险了。所以网页上的「上传文件」必须由用户主动选择。' +
        '这个设计你在写前端时会深刻体会。'));

    h += sec('12', '动手练习',
      practice([
        ['写一个程序：问用户姓名和年龄，输出「XX 明年 XX 岁」。', '注意 input 返回字符串，年龄要 int() 转换再 +1。'],
        ['写一个程序：把用户输入的一段话追加到 notes.txt，然后读出来显示。', '用 "a" 模式写，用 "r" 模式读。注意 with 和 encoding。'],
        ['写一个程序：统计一个文本文件的行数、字符数、单词数。', '逐行遍历，累加 len(line) 和 len(line.split())。这就是 wc 命令的最小实现。'],
        ['写一个程序：读一个 CSV，输出第二列的总和。', '用 csv.reader，跳过第一行表头，累加 float(row[1])。注意类型转换。'],
        ['写一个程序：把一个字典存成 JSON 文件，再读回来验证内容一致。', 'json.dump 写、json.load 读，对比两个字典是否相等。'],
        ['写一个程序：把一个大文件按每 1000 行切成多个小文件。', '计数器 + 循环，每到 1000 就换一个新文件。这是日志切分的基本思路。'],
        ['写一个程序：检查某个目录下所有 .txt 文件，输出文件名和大小。', 'os.listdir 遍历，endswith(".txt") 过滤，os.path.getsize 取大小。'],
        ['给你的任意一个脚本加上「文件不存在时给友好提示」的处理。', '用 try/except FileNotFoundError 包住 open，打印提示而不是让它崩。']
      ]));

    h += summary('input 让程序能听用户说话，返回的永远是字符串，要算数必须先转换。' +
      'print 的三个参数：sep 分隔符、end 结尾、file 输出目标。' +
      '文件操作三步：打开、读写、关闭。永远用 with，永远加 encoding="utf-8"。' +
      '模式记牢：r 读、w 覆盖写（会清空）、a 追加写。大文件用逐行遍历，不要 read() 全读。' +
      'CSV 用 csv 模块，JSON 用 json 模块，都别自己解析。JSON 中文要加 ensure_ascii=False。' +
      '最容易犯的错：input 忘了转类型、用 w 误删数据、路径反斜杠、忘了 encoding、找不到文件。' +
      '下一章讲错误处理与类——让程序出错时不崩溃，以及用「对象」把数据和操作打包在一起。');

    return h;
  }

  window.SYNTAX.beginnerChapters.ch9 = ch9;
})();

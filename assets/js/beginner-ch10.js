/* SYNTAX · L1 零基础篇 第 10 章：错误处理与类 —— 让程序稳下来，把代码组织起来 */
(function () {
  'use strict';
  var H = window.SYNTAX.beginnerHelpers;
  var esc = H.esc, para = H.para, sec = H.sec, code = H.code, tokenTable = H.tokenTable;
  var expList = H.expList, errList = H.errList, practice = H.practice, summary = H.summary;

  function ch10(p, lang) {
    var h = '';
    h += '<div class="lec__lead"><span class="lec__lead-tag">这一章在讲什么</span>' +
      '<p>这是入门篇的最后一章，讲两件事。第一件是「错误处理」：让程序在遇到问题时不是直接崩溃，而是能优雅地应对。' +
      '第二件是「类」：把相关的数据和操作打包成一个整体，这是组织代码的基本单位。</p>' +
      '<p class="lec__lead-plain"><b>先说人话：</b>错误处理就像开车时的安全气囊——平时用不上，出事时能救命。' +
      '程序遇到「文件不存在」「网络断了」「用户输入了乱码」，如果不管，整个程序就停了；处理了，就能提示一句「请检查网络」然后继续。' +
      '而「类」就像一张表格：『学生』这张表有姓名、年龄、成绩，还有「算平均分」「升级」这些操作。' +
      '把「数据」和「能对数据做的事」放在一起，就是类。</p></div>';

    h += '<div class="lec__why"><span class="lec__why-tag">为什么必须学</span><p>' +
      '先说错误处理。你写的每一个程序，最终都要面对「不理想的世界」：文件可能被删了，网络可能断了，' +
      '用户可能输入「abc」当年龄。如果你的程序一遇到这些就崩溃，那它只在你自己的电脑上、只在你测试的那几个输入下能跑。' +
      '真实软件必须能扛住这些，这不是「高级技巧」，是「能不能用」的分界线。</p>' +
      '<p>再说类。当程序超过几百行，全是函数和变量就会乱：这个函数改哪个变量、那个函数依赖哪个数据，全靠记忆。' +
      '类把「一组相关的数据 + 操作这些数据的函数」捆在一起，界限清楚了，改一处不会牵连一片。' +
      '你以后用的每一个库、每一个框架，都是围绕类组织的——不会类，你连别人的代码都读不懂。</p>' +
      '<p>这两件事还有一个共同点：它们都是「工程能力」的起点。前面九章学的是「怎么让代码跑起来」，' +
      '这一章学的是「怎么让代码在真实世界里活得下去」。这也是入门篇在这里结束、进阶课从下一节开始的原因。</p></div>';

    h += sec('01', '错误分两种：能预防的，和必须接住的',
      para('在写 try/except 之前，先要理解错误的分类。不是所有错误都该用 try 接住，用错了反而有害。') +
      expList([
        ['语法错误（SyntaxError）', '代码写得不符合语法，比如少个冒号、括号不配对。这种错误程序根本跑不起来，编辑器通常就会标红。它不需要 try，你需要做的是改代码。'],
        ['运行时错误（异常）', '语法没问题，但执行到某一步出事了：除以零、文件不存在、类型不对。这类错误可以用 try 接住。'],
        ['逻辑错误', '程序能跑、不报错，但结果是错的。比如该用 < 用了 <=。这类错误 try 接不住，只能靠测试和思考发现。']
      ]) +
      para('这一章讲的是第二类。第三类才是最难缠的——它不报错，只是默默给出错误结果，可能几个月后才被发现。' +
        '这也是为什么前面每章都强调「边界值要测」：逻辑错误只能靠测试抓。') +
      para('还有一个重要观念：不是所有异常都该接。有些异常表示「程序的状态已经不可信了」，' +
        '比如内存溢出、配置文件格式完全错乱——这时候接住它继续跑，只会产生更离谱的结果。' +
        '该接的是「预料之中的意外」：用户输入不合法、文件暂时读不到、网络超时。这些是「业务的正常分支」，不是「程序的 bug」。'));

    h += sec('02', 'try / except：最小的错误处理',
      para('try 的意思是「尝试执行这段，如果出错别崩，跳到 except」。这是错误处理的基本结构。') +
      code(p.err && p.err.code, lang.id) +
      para('逐词拆开看：') +
      tokenTable(p.err && p.err.tokens) +
      para('执行顺序是这样的：') +
      expList([
        ['先执行 try 里的代码', 'int("abc") 会抛出一个 ValueError。'],
        ['立刻跳到匹配的 except', 'Python 从上往下匹配 except 的类型。ValueError 匹配第一个，于是执行它的代码块。'],
        ['后面的 except 不执行', 'ZeroDivisionError 那个分支被跳过——一次只处理一个异常。'],
        ['finally 一定执行', '不管有没有出错、有没有 return，finally 里的代码都会跑。常用于清理资源。']
      ]) +
      para('这里最容易犯的错是「裸 except」——except 后面什么都不写：') +
      code('# 千万不要这样写\ntry:\n    do_something()\nexcept:\n    pass', 'python') +
      para('为什么危险？因为它会捕获所有异常，包括你自己写错变量名导致的 NameError。' +
        '于是你的 bug 被悄悄吞掉，程序继续跑，结果完全不对，你还不知道为什么。' +
        '这比直接崩溃糟糕一百倍——崩溃至少告诉你「这里有问题」。') +
      para('正确做法是「抓具体的类型」。你不知道会抛什么类型时，至少写 except Exception（它捕获常规异常但不包括系统退出信号），' +
        '并且一定要做点什么——打印日志、给出提示、返回值。最忌讳的就是 except: pass，那等于把错误藏起来。'));

    h += sec('03', '常见的异常类型：认识它们的名字',
      para('不同的问题抛不同的异常。认识常见的几种，你就能看懂报错、也能精确捕获。') +
      '<div class="bgn-tokens">' +
      '<div class="bgn-token"><code>ValueError</code><p>值的格式不对。int("abc")、float("x")。这是最常见的输入错误。</p></div>' +
      '<div class="bgn-token"><code>TypeError</code><p>类型不对。"a" + 1、len(123)。说明你把不该混的东西混在一起了。</p></div>' +
      '<div class="bgn-token"><code>KeyError</code><p>字典里没有这个键。d["不存在"]。用 get 可以避免。</p></div>' +
      '<div class="bgn-token"><code>IndexError</code><p>列表下标越界。a[100] 但列表只有 3 个元素。</p></div>' +
      '<div class="bgn-token"><code>FileNotFoundError</code><p>文件不存在。open 一个不存在的路径。</p></div>' +
      '<div class="bgn-token"><code>ZeroDivisionError</code><p>除以零。x / 0。</p></div>' +
      '<div class="bgn-token"><code>AttributeError</code><p>对象没有这个属性。None.name、"abc".push()。</p></div>' +
      '<div class="bgn-token"><code>ImportError</code><p>模块导入失败。拼错库名，或者没安装。</p></div>' +
      '</div>' +
      para('记不住这么多没关系，有个通用方法：看报错的最后一行。格式永远是「类型: 说明」，' +
        '比如 ValueError: invalid literal for int() with base 10: \'abc\'。' +
        '前半段是类型，后半段是具体原因。类型决定你 except 什么，原因决定你怎么修。') +
      para('还有一个技巧：异常之间有继承关系。比如 FileNotFoundError 是 OSError 的子类，' +
        '所以 except OSError 能捕获它。这意味着「抓父类能捕获子类」，反过来不行。' +
        '所以 except 的顺序必须「从具体到宽泛」——先写 ValueError，再写 Exception。写反了，' +
        '宽泛的那个会先接住所有异常，具体的那个永远轮不到。'));

    h += sec('04', 'raise：主动抛出错误',
      para('有时候不是「别人传了坏数据」，而是「你自己发现了不合理的情况」，这时候应该主动抛出错误，让调用方知道。') +
      code(p.err && p.err.raiseCode, lang.id) +
      para('raise 的意义在于「明确表达『这个操作不该继续』」。看这个对比：') +
      code('# 不好：返回一个特殊值，调用方可能忘记检查\ndef set_age(age):\n    if age < 0:\n        return -1      # 用一个魔法值表示错误\n    return age\n\n# 好：直接抛错，调用方必须处理\ndef set_age(age):\n    if age < 0:\n        raise ValueError("年龄不能是负数")\n    return age', 'python') +
      para('第一种写法的问题在于：调用方拿到 -1，可能直接拿去用了，因为它不知道 -1 是错误标记。' +
        '第二种写法，错误会「冒泡」到调用方，如果它不处理，程序就崩——这看起来更糟，其实是更好：' +
        '错误在最早的地方暴露，而不是被悄悄带到很远的地方才爆。') +
      para('这叫「尽早失败」（fail fast）。它的价值是：错误信息离错误原因最近，排查成本最低。' +
        '如果一个错误在程序跑了十分钟后才表现为「某个数字不对」，你根本查不出它来自哪里。') +
      para('抛出错误时，消息要写清楚「发生了什么」和「期望是什么」：') +
      expList([
        ['不好：raise ValueError("错误")', '说了等于没说。调用方看到这个提示，还是不知道该改什么。'],
        ['好：raise ValueError(f"年龄不能是负数，收到 {age}")', '包含了实际值，调用方一眼就知道问题在哪。'],
        ['更好：raise ValueError(f"年龄必须在 0-150 之间，收到 {age}")', '还包含了合法范围，用户能直接按提示改。']
      ]));

    h += sec('05', '用一个完整的例子把错误处理串起来',
      para('这个例子模拟「读配置 → 解析 → 使用」的全过程，每一步都可能出错，每一步都有对应的处理。') +
      code('def load_config(path):\n    """读取配置，任何一步失败都给出明确提示并返回默认值。"""\n    try:\n        with open(path, encoding="utf-8") as f:\n            text = f.read()\n    except FileNotFoundError:\n        print("配置文件 " + path + " 不存在，使用默认配置")\n        return {"port": 8080, "debug": False}\n    except PermissionError:\n        print("没有权限读取 " + path + "，请检查文件权限")\n        return {"port": 8080, "debug": False}\n\n    try:\n        import json\n        cfg = json.loads(text)\n    except json.JSONDecodeError as e:\n        print("配置文件格式错误：第 " + str(e.lineno) + " 行，第 " + str(e.colno) + " 列")\n        print("原始错误：" + e.msg)\n        return {"port": 8080, "debug": False}\n\n    if "port" not in cfg:\n        print("配置缺少 port 字段，使用 8080")\n        cfg["port"] = 8080\n\n    return cfg\n\ncfg = load_config("config.json")\nprint("最终配置：", cfg)', 'python') +
      para('这段代码有四个值得学的地方：') +
      expList([
        ['分两段 try', '读文件和解析 JSON 是两个独立的步骤，分开处理，才能给出「到底哪一步错了」的提示。全包在一个 try 里，你就只知道「出错了」。'],
        ['每种错误给不同提示', '文件不存在和没有权限是两回事，用户该做的事也不同。笼统写「读取失败」，用户没法解决。'],
        ['错误信息包含细节', 'JSON 报错时给出「第几行第几列」，用户能直接定位。这是好错误提示的标准。'],
        ['失败时返回可用默认值', '程序不中断，用默认配置继续跑。这是「优雅降级」——宁可功能少一点，也别整个崩掉。']
      ]) +
      para('注意这里没有用 finally，因为 with 已经保证了文件关闭。finally 主要用在「没有 with 保护的资源」上，' +
        '比如网络连接、数据库事务、锁。有 with 的地方，通常不需要 finally。') +
      para('还有一点：错误处理代码不要「吞掉」错误。上面每个 except 都做了三件事——打印原因、说明影响、给出兜底。' +
        '如果只是 print 一句就继续，用户会以为一切正常，但实际上程序在用错误的数据跑，这比崩溃更危险。'));

    h += sec('06', '类：把数据和操作打包在一起',
      para('到这里为止，你一直在写「函数 + 变量」。这在程序小的时候没问题，但数据一多就乱了。看这个例子：') +
      code('# 没有类：数据和函数是分离的\nstudent_name = "小明"\nstudent_age = 18\nstudent_scores = [90, 85, 78]\n\ndef student_average(scores):\n    return sum(scores) / len(scores)\n\ndef student_upgrade(age):\n    return age + 1\n\n# 问题：这些函数和这些变量之间没有任何「绑定关系」\n# 别人看到 student_average 不知道它该配哪组数据', 'python') +
      para('类解决的就是这个问题：它把「一组数据」和「操作这组数据的函数」捆成一个整体。') +
      code(p.cls && p.cls.code, lang.id) +
      para('逐词拆开看：') +
      tokenTable(p.cls && p.cls.tokens) +
      para('这里有几个必须分清的概念，它们是学类的第一道门槛：') +
      expList([
        ['类（class）', '图纸。Dog 只是一张「狗应该有什么」的说明，它本身不是一只狗，不占「一只狗」的内存。'],
        ['实例（对象）', '按图纸造出来的具体东西。d = Dog("旺财", 3) 造出了一只具体的狗，它有名字、有年龄。'],
        ['属性', '对象身上的数据。d.name、d.age 就是属性。每个实例的属性能不一样。'],
        ['方法', '类里面的函数。d.bark() 就是方法。它第一个参数是 self，指向「调用它的那个对象」。']
      ]) +
      para('self 是初学者最困惑的东西，但理解起来其实很直接：它代表「当前这个对象自己」。' +
        '当你写 d.bark() 时，Python 自动把 d 作为第一个参数传进去，所以方法里的 self 就是 d。' +
        '这也是为什么 self.name 能取到「这只狗的名字」而不是别的狗的名字。') +
      para('换个角度想：如果 Dog 类是一个 cookie 模具，那 self 就是「正在被处理的那块饼干」。' +
        '同一个模具能造出很多饼干，每块饼干有自己的巧克力豆数量（属性），但做法（方法）是共用的。'));

    h += sec('07', '__init__：对象出生时做的事',
      para('__init__ 是「构造函数」，它在创建对象时自动执行，用来给对象填初始数据。名字前后各有两个下划线，读作「dunder init」。') +
      code(p.cls && p.cls.initCode, lang.id) +
      para('关于 __init__，有四件事必须知道：') +
      expList([
        ['它不是「创建对象」，是「初始化对象」', '对象已经被创建出来了，__init__ 只是给它填数据。真正的创建由 __new__ 负责，但初学完全不用管。'],
        ['它不能有返回值', '写 return 会报错。它的工作就是「把 self 填好」，不需要交回任何东西。'],
        ['参数会自动传给 self', 'Dog("旺财", 3) 里，Python 自动把新对象作为 self，把 "旺财" 给 name，3 给 age。你不用手动传 self。'],
        ['可以有默认值', 'def __init__(self, owner, balance=0) 让 balance 变成可选。开新账户默认余额 0，很自然。']
      ]) +
      para('上面 BankAccount 这个例子还展示了「封装」的思想：balance 只能通过 deposit 和 withdraw 修改，' +
        '而这两个方法里有校验（不能存负数、不能超额取）。如果你允许外部直接 acc.balance = -100，' +
        '那所有的校验都白写了。') +
      para('Python 没有真正的「私有属性」（其他语言用 private 关键字），但有一个约定：以单下划线开头的属性（如 _balance）' +
        '表示「这是内部用的，别从外面碰」。这是社区规范，不是语法强制，但遵守它能让你的代码可维护得多。'));

    h += sec('08', '继承：在已有基础上扩展',
      para('继承让一个类「基于另一个类」定义，自动获得父类的所有属性和方法，只需要写「不一样的部分」。') +
      code(p.cls && p.cls.inheritCode, lang.id) +
      para('这段代码展示了继承的三个要点：') +
      expList([
        ['Cat(Animal) 表示 Cat 继承 Animal', 'Cat 自动拥有 Animal 的 __init__ 和 speak。所以 Cat("咪咪") 能直接用，不用重写构造函数。'],
        ['子类可以「覆盖」父类的方法', 'Cat 重新定义了 speak，于是调用时用的是 Cat 的版本，不是 Animal 的。这叫「方法重写」。'],
        ['统一的接口，不同的行为', '循环里对 Cat 和 Dog 都调用 a.speak()，写法一样，结果不同。这叫「多态」——同样的调用，按对象的实际类型执行不同的代码。']
      ]) +
      para('多态是继承最大的价值。想象你要处理十种动物，没有多态的话你得写十个 if 判断类型；' +
        '有多态，一个循环搞定，而且以后加新动物（比如 Bird）不用改这个循环。这叫「对扩展开放，对修改关闭」。') +
      para('但继承有一个重要的警告：不要为了「复用几行代码」而继承。判断标准是「is-a」关系——' +
        '猫「是一种」动物，所以 Cat 继承 Animal 合理。但如果你的类只是「需要用到另一个类的几个方法」，' +
        '应该用「组合」（把对象作为属性放进来），而不是继承。滥用继承会让类层级变得极难理解，这是很多老项目的技术债来源。') +
      para('还有一个实用技巧：子类想调用父类的方法，用 super()。比如 Cat 的 __init__ 想复用 Animal 的逻辑再补充自己的，' +
        '写 super().__init__(name)。这样父类逻辑变了，子类自动跟上，不用复制。'));

    h += sec('09', '什么时候该写类：一个判断标准',
      para('学完类之后，新手容易走向另一个极端：什么都要包成类。这里给一个实用的判断标准。') +
      expList([
        ['该写类的情况', '有一组数据总是「一起出现、一起被处理」（比如一个订单有商品列表、总价、状态，还有计算总价、提交、取消这些操作）。'],
        ['该写类的情况', '需要「保持状态」——对象的属性在多次方法调用之间要保留。比如购物车，加了一件商品，下次再加要知道之前有几件。'],
        ['不该写类的情况', '只是一段计算逻辑，给输入出输出，没有状态。这种写成普通函数就好，包成类反而多余。'],
        ['不该写类的情况', '只有一个方法、没有属性。那它本质上就是一个函数，别为了「面向对象」而面向对象。']
      ]) +
      para('一个具体的对比。下面这两种写法都对，但适用场景不同：') +
      code('# 函数式：适合「一次算完就走」\ndef average(scores):\n    return sum(scores) / len(scores)\n\n# 面向对象：适合「数据要反复用、状态要保留」\nclass ScoreBoard:\n    def __init__(self):\n        self.scores = []\n\n    def add(self, score):\n        self.scores.append(score)\n\n    def average(self):\n        if not self.scores:\n            return 0\n        return sum(self.scores) / len(self.scores)', 'python') +
      para('如果只是「给一组分数算平均」，用函数。如果是一个「不断有新分数进来的成绩板」，用类——' +
        '因为它需要记住「之前有哪些分数」，这就是状态。') +
      para('这个判断标准可以总结成一句话：需要记住状态，就用类；只是转换数据，就用函数。' +
        '按这条走，你不会写出一堆「只有静态方法的假类」，也不会把有状态的东西硬写成全局变量。'));

    h += sec('10', '完整例子：一个带错误处理的小系统',
      para('最后一个例子，把这一章的两件事合起来：一个「学生成绩管理」，用类组织数据，用 try 处理各种异常输入。') +
      code('class Student:\n    def __init__(self, name, scores=None):\n        if not name:\n            raise ValueError("姓名不能为空")\n        self.name = name\n        self.scores = scores or []\n\n    def add_score(self, score):\n        if not isinstance(score, (int, float)):\n            raise TypeError("分数必须是数字，收到 " + type(score).__name__)\n        if score < 0 or score > 100:\n            raise ValueError("分数必须在 0-100 之间，收到 " + str(score))\n        self.scores.append(score)\n\n    def average(self):\n        if not self.scores:\n            return 0\n        return sum(self.scores) / len(self.scores)\n\n    def __repr__(self):\n        return "Student(" + self.name + ", 平均 " + str(round(self.average(), 1)) + ")"\n\n\nstudents = []\nraw = [("小明", [90, 85, 78]), ("小红", [95, "88", 92]), ("", [70])]\n\nfor name, scores in raw:\n    try:\n        s = Student(name)\n        for sc in scores:\n            s.add_score(sc)\n        students.append(s)\n    except (ValueError, TypeError) as e:\n        print("跳过 " + repr(name) + "：" + str(e))\n\nfor s in students:\n    print(s)', 'python') +
      para('跑这段代码，你会看到「小红」被跳过（因为 "88" 是字符串不是数字），「空名字」也被跳过。' +
        '这正是错误处理的价值：一条坏数据不会让整个程序崩掉，只影响它自己。') +
      para('注意 __repr__ 这个方法。它定义「打印这个对象时显示什么」。不定义的话，print(s) 会显示 ' +
        '<__main__.Student object at 0x7f...> 这种没人看得懂的东西。定义之后，显示 "Student(小明, 平均 84.3)"，' +
        '调试时一眼就知道对象里是什么。这是很值得养成的习惯。') +
      para('还有一个细节：except (ValueError, TypeError) 这种写法能同时捕获多种类型。' +
        '当多种错误「处理方式一样」时，可以合并；处理方式不同时，必须分开写。这是「精确处理」和「简洁」的平衡。'));

    h += sec('11', '动手改一改：六个实验',
      expList([
        ['故意触发各种异常', '写 int("abc")、[1,2][5]、{}["x"]、1/0，看每种报什么错。', '把错误类型和实际场景对应起来，以后看到报错就知道问题在哪。'],
        ['把 except 的具体类型改成 Exception', '看行为有什么变化，再改回具体类型。', '体会「抓太宽」会掩盖哪些错误。'],
        ['写一个裸 except: pass', '在一个有 bug 的函数外面包一层，看 bug 是否被吞掉。', '这就是为什么不能写裸 except——错误消失了，问题还在。'],
        ['删掉 __init__ 里的 self', '看报什么错，理解 self 的作用。', '会报「takes 0 positional arguments but 1 was given」，因为少了个参数位。'],
        ['给类加一个新方法', '给 Student 加一个 highest()，返回最高分。', '体会「数据和操作放在一起」的方便：方法里直接 self.scores，不用传参。'],
        ['试试不写 __repr__', '把一个对象 print 出来，看显示什么。', '会看到内存地址，完全没有信息量。这就是为什么建议写 __repr__。']
      ]));

    h += sec('12', '新手最容易踩的十个坑',
      errList([
        ['裸 except 吞掉所有错误', 'except: pass 会把你自己的 bug 也藏起来。永远写具体类型，或者至少 Exception 并做处理。'],
        ['except 顺序写反', '先写 Exception 再写 ValueError，后者永远轮不到。从具体到宽泛。'],
        ['try 包得太大', '把几十行代码全包进一个 try，出错时你不知道是哪一行。只包「可能出错的那一句」。'],
        ['错误提示写「出错了」', '没有信息量，用户和你都无从下手。写清「什么错了、实际值是什么、期望是什么」。'],
        ['catch 了但不处理', '捕获后什么都不做，等于假装没问题。至少要记录日志。'],
        ['忘了 self', '方法定义时漏写 self，调用时报参数数量不对。类里所有实例方法第一个参数都是 self。'],
        ['__init__ 里写了 return', '构造函数不能有返回值，写了会报错。它只负责填数据。'],
        ['用类名当变量名', 'Dog = Dog(...) 之后，Dog 这个名字就指向对象了，再也造不出新狗。变量名换一个。'],
        ['为了复用而继承', '只是「想用几个方法」就继承，会让层级混乱。判断标准是「is-a」关系，不是「has-a」。'],
        ['类里访问了未定义的属性', '在 __init__ 里没设 self.x，方法里却用 self.x，报 AttributeError。属性要先赋值再使用。']
      ]));

    h += sec('13', '和其他语言比一比',
      para('异常处理的语法，各语言差异主要在「怎么标记代码块」：') +
      '<div class="bgn-compare">' +
      '<div><b>Python</b><code>try:<br>&nbsp;&nbsp;risky()<br>except ValueError as e:<br>&nbsp;&nbsp;print(e)</code><span>try / except</span></div>' +
      '<div><b>JavaScript</b><code>try {<br>&nbsp;&nbsp;risky();<br>} catch (e) {<br>&nbsp;&nbsp;console.log(e.message);<br>}</code><span>try / catch</span></div>' +
      '<div><b>Java</b><code>try {<br>&nbsp;&nbsp;risky();<br>} catch (IOException e) {<br>&nbsp;&nbsp;e.printStackTrace();<br>}</code><span>必须声明受检异常</span></div>' +
      '<div><b>Go</b><code>err := risky()<br>if err != nil {<br>&nbsp;&nbsp;return err<br>}</code><span>不用异常，返回 error</span></div>' +
      '</div>' +
      para('Java 有一个特别的设计叫「受检异常」：某些异常必须在方法签名里声明 throws，调用方必须处理，否则编译不过。' +
        '好处是「不可能忘记处理」，坏处是代码里到处是 try，很啰嗦。现代 Java 项目大量用 try-with-resources 来简化。') +
      para('Go 走了完全相反的路：它没有异常机制，所有可能失败的操作都返回一个 error 值，你必须显式检查 if err != nil。' +
        '好处是「错误处理就在眼前，一眼能看到所有失败路径」；坏处是代码里到处是 if err != nil，写起来累。' +
        '这是「显式 vs 隐式」的经典取舍。') +
      para('类的语法差异更大：Python 用 class + self，JavaScript 用 class + this，Java 用 class 且必须有类型，Go 用 struct + 方法（没有类）。' +
        'Go 甚至没有继承，只有「组合 + 接口」。这说明「面向对象」不是唯一答案，不同语言有不同的组织代码方式。' +
        '你学的不是「必须用类」，而是「怎么把相关的数据和操作放在一起」这个能力。'));

    h += sec('14', '动手练习',
      practice([
        ['写一个函数 safe_int(s, default=0)，把字符串转整数，失败时返回默认值。', '用 try/except ValueError 包住 int(s)，出错就 return default。这是最常用的工具函数之一。'],
        ['写一个程序：反复问用户要一个数字，直到输入合法为止。', 'while True + try/except，转换成功就 break。这就是「输入校验循环」。'],
        ['写一个类 Rectangle，有宽和高，能算面积和周长。', '__init__ 存 width 和 height，两个方法返回计算结果。注意负数要抛 ValueError。'],
        ['给 Rectangle 加一个 is_square() 方法。', '返回 width == height。体会「方法能访问自己的属性，不用传参」的方便。'],
        ['写一个类 BankAccount，存钱取钱，余额不足时抛异常。', 'deposit 检查正数，withdraw 检查余额。外部只能通过方法改余额，不能直接改属性。'],
        ['写一个类继承 BankAccount，加一个「透支额度」功能。', '子类重写 withdraw，允许余额变成负数但不低于 -limit。用 super() 复用父类逻辑。'],
        ['把第 9 章的「待办清单」程序改写成类。', 'TodoList 类，有 add、remove、list_all 方法，内部用列表存。比较一下和函数版的差别。'],
        ['给任意一个你写过的程序加上完整的错误处理。', '找出所有「可能失败」的地方（读文件、转换类型、访问字典），逐个加上明确的处理和提示。']
      ]));

    h += summary('错误处理让程序遇到问题时不崩溃。用 try / except 捕获具体类型，用 raise 主动抛出，用 finally 做清理。' +
      '三条铁律：不写裸 except、错误提示要具体、try 只包可能出错的那一句。' +
      '类是「数据 + 操作」的打包。__init__ 在创建时填数据，self 指向当前对象，方法第一个参数永远是 self。' +
      '继承要满足「is-a」关系，不要为了复用代码而继承。判断「该不该用类」的标准是：需不需要记住状态。' +
      '入门篇到这里结束。你现在具备了用这门语言写小工具的全部基础：会输出、会存数据、会判断、会循环、会打包函数、' +
      '会组织数据结构、会处理文本、会读写文件、会应对错误、会用类组织代码。' +
      '下一页开始是进阶课：性能、并发、工程化、项目实战。基础不牢的地方，随时回来翻这十章。');

    return h;
  }

  window.SYNTAX.beginnerChapters.ch10 = ch10;
})();

/* SYNTAX · 零基础入门档案（第 1 批：Python / JavaScript / Java / C / Go）
 * 每门语言提供「教学骨架」需要的真实语法数据。生成器负责讲解，这里负责「代码长什么样」。
 */
(function () {
  'use strict';
  window.BGN = window.BGN || {};

  window.BGN.python = {
    id: 'python', name: 'Python', cn: '蟒蛇', tagline: '用缩进表示层级，读起来像英语句子',
    what: 'Python 是一门「读起来像英语」的编程语言。它把很多繁琐的符号省掉了，让你能把注意力放在「解决问题」上，而不是「讨好编译器」上。它是目前最适合零基础入门的语言之一。',
    whyStart: 'Python 的语法干净、报错友好、社区庞大。你写的每一行几乎都能直接看出意图，不会被一堆括号和分号淹没。学会它之后，数据分析、网站后端、人工智能、自动化脚本这些方向都能走。',
    ext: 'hello.py',
    uses: [
      ['数据分析与可视化', '用 pandas 读表格、算统计，用 matplotlib 画图，几行代码就能处理几万行数据。', '这是 Python 目前最主流的用途之一。'],
      ['网站后端', '用 Django 或 FastAPI 写接口，支撑从个人博客到大型平台的服务。', 'Instagram 的后端就有大量 Python。'],
      ['人工智能与机器学习', 'PyTorch、TensorFlow 这些主流框架都以 Python 作为首选语言。', '想入门 AI，Python 几乎是必经之路。'],
      ['自动化与脚本', '批量改文件名、定时爬数据、自动发邮件，几行脚本就能省下大量重复劳动。', '这是新手最快获得成就感的方向。']
    ],
    who: [
      ['Instagram', '全球图片社交平台，后端大量使用 Python。'],
      ['YouTube', '视频网站的部分核心服务用 Python 编写。'],
      ['NASA', '航天机构用 Python 处理科学计算与数据分析。']
    ],
    install: [
      ['Windows', '到 python.org 下载安装包，安装时务必勾选 "Add Python to PATH"，然后打开命令提示符输入 python --version 验证。'],
      ['macOS', '系统自带 Python 3，终端输入 python3 --version 确认；也可用 Homebrew 安装：brew install python'],
      ['Linux', '多数发行版自带，终端输入 python3 --version 确认；没有则用 sudo apt install python3 安装。']
    ],
    hello: {
      code: 'print("Hello, World!")',
      run: 'python hello.py',
      tokens: [
        ['print', '这是一个「函数」的名字，意思是「打印」。函数就是一段有名字的代码，你叫它，它就帮你干活。'],
        ['(', '左圆括号，表示「我要给 print 传东西了」。括号里放的就是要打印的内容。'],
        ['"Hello, World!"', '一对英文双引号包起来的文字，叫「字符串」。引号里的内容会原样显示，引号本身不显示。'],
        [')', '右圆括号，表示「传完了」。左右括号必须成对出现，少一个就报错。']
      ]
    },
    comment: {
      code: '# 这是一行注释，计算机会完全跳过它\nprint("注释不会影响运行")  # 也可以写在代码后面'
    },
    output: {
      fn: 'print',
      code: 'print("你好，世界")',
      tokens: [
        ['print', '打印函数。它是 Python 内置的，不用导入就能直接用。'],
        ['"你好，世界"', '要显示的文字。中文、英文、符号都可以，只要用引号包住。'],
        ['执行结果', '屏幕上出现：你好，世界']
      ],
      variants: [
        ['打印数字', 'print(42)', '数字不用加引号，加了引号就变成文字 "42"。'],
        ['打印计算结果', 'print(3 + 4)', '先算出 7，再打印 7。'],
        ['打印多个值', 'print("年龄：", 18)', '用逗号隔开，输出时中间会自动加一个空格。'],
        ['带变量打印', 'name = "小明"\nprint("你好，", name)', '变量不加引号，打印的是它存的值。']
      ],
      demo: 'print(2 + 3) 会显示 5，而 print("2 + 3") 会显示 2 + 3'
    },
    vartype: {
      code: 'name = "小明"\nage = 18\nprint(name, age)',
      varName: 'name',
      rawExample: '90 + 85 + 78 + ...',
      namedExample: 'zhangsan = 90',
      namingRules: '只能用字母、数字和下划线，不能以数字开头，区分大小写（Name 和 name 是两个变量），不能使用 if、for 等关键字。',
      tokens: [
        ['name', '变量名，你自己起的标签。这里叫 name，表示「名字」。'],
        ['=', '赋值符号。意思是「把右边的值放进左边的盒子」，不是数学里的「等于」。'],
        ['"小明"', '要存的值，一个字符串。'],
        ['age = 18', '再创建一个叫 age 的盒子，放入整数 18。'],
        ['print(name, age)', '把两个盒子里的值都取出来打印，中间自动加空格。']
      ],
      types: [
        ['int', '整数', '42', '表示没有小数点的数，用于计数、编号、年龄。'],
        ['float', '浮点数', '3.14', '表示带小数点的数，用于价格、身高、比例。'],
        ['str', '字符串', '"hello"', '表示一段文字，用引号包住，用于名字、地址、消息。'],
        ['bool', '布尔值', 'True', '只有 True（真）和 False（假）两个值，用于表示「是否」。'],
        ['None', '空值', 'None', '表示「什么都没有」，常用来表示结果还没算出来。']
      ],
      typeTrap: '把字符串 "10" 和数字 5 相加，Python 会直接报错：TypeError，因为它不允许文字和数字混着算。',
      cast: '用 int("10") 把字符串转成整数 10，用 str(5) 把数字转成文字 "5"，用 float("3.14") 转成小数。',
      style: '不需要提前声明类型，直接写 名字 = 值 就行。Python 会根据值的长相自动判断类型。'
    }
  };
})();

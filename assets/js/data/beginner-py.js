/* SYNTAX · L1 零基础篇语法数据 · 第 1 批（Python）
 * 只放「这门语言真实怎么写」，讲解由 beginner-ch*.js 负责。
 */
(function () {
  'use strict';
  window.BGN = window.BGN || {};
  if (!window.BGN.python) return;

  Object.assign(window.BGN.python, {
    /* ---------- 运算符 ---------- */
    op: {
      code: 'a = 10\nb = 3\nprint(a + b)    # 13，加法\nprint(a - b)    # 7，减法\nprint(a * b)    # 30，乘法\nprint(a / b)    # 3.3333…，普通除法得小数\nprint(a // b)   # 3，整除只留整数部分\nprint(a % b)    # 1，取余（10 除以 3 余 1）\nprint(a ** b)   # 1000，10 的 3 次方',
      tokens: [
        ['a = 10', '创建一个叫 a 的变量，放入整数 10。等号是「装进去」，不是「等于」。'],
        ['a + b', '把 a 和 b 的值取出来相加，得 13。变量本身不变。'],
        ['a / b', '普通除法，Python 3 里结果永远是小数，所以是 3.3333333333333335。'],
        ['a // b', '整除。只保留整数部分，小数点后面直接丢掉，不做四舍五入。'],
        ['a % b', '取余。10 除以 3 商 3 余 1，所以结果是 1。判断奇偶就靠它。'],
        ['a ** b', '幂运算，10 的 3 次方等于 1000。别的语言通常写 pow(a, b) 或 Math.pow。'],
        ['# 后面的文字', '注释。井号到行尾的内容计算机会完全跳过，只写给人看。']
      ],
      ops: [
        ['==', '等于', '判断两边是否相等，返回 True 或 False'],
        ['!=', '不等于', '判断两边是否不相等'],
        ['>', '大于', '左边的值更大时为真'],
        ['<', '小于', '左边的值更小时为真'],
        ['>=', '大于等于', '包含相等的情况'],
        ['<=', '小于等于', '包含相等的情况'],
        ['and', '并且', '两边都真才为真'],
        ['or', '或者', '一边为真就为真'],
        ['not', '取反', '真变假、假变真']
      ]
    },

    /* ---------- 条件分支 ---------- */
    branch: {
      code: 'score = 85\n\nif score >= 90:\n    print("优秀")\nelif score >= 60:\n    print("及格")\nelse:\n    print("不及格")',
      tokens: [
        ['if', '关键字，意思是「如果」。它后面必须跟一个能算出 True / False 的表达式。'],
        ['score >= 90', '条件表达式。85 >= 90 算出 False，所以这一段不执行。'],
        [':', '冒号。它告诉 Python「下面是条件成立时要执行的代码」。忘了冒号就是语法错误。'],
        ['    print("优秀")', '前面有 4 个空格，表示这一行属于 if。缩进就是 Python 的「代码块」。'],
        ['elif', 'else if 的缩写，「否则如果」。上面不成立时，再判断这个。'],
        ['else', '「否则」。上面所有条件都不成立时执行，它后面不写条件。']
      ],
      gradeCode: 'score = 78\n\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelif score >= 60:\n    print("D")\nelse:\n    print("F")',
      nestCode: 'is_member = True\namount = 120\n\nif is_member:\n    if amount >= 100:\n        print("打八折")\n    else:\n        print("打九折")\nelse:\n    print("不打折")',
      leapCode: 'year = 2024\n\nif (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:\n    print(year, "是闰年")\nelse:\n    print(year, "不是闰年")',
      taxCode: 'income = 12000\n\nif income <= 5000:\n    tax = 0\nelif income <= 8000:\n    tax = (income - 5000) * 0.03\nelif income <= 17000:\n    tax = (8000 - 5000) * 0.03 + (income - 8000) * 0.1\nelse:\n    tax = (8000 - 5000) * 0.03 + (17000 - 8000) * 0.1 + (income - 17000) * 0.2\nprint("应纳税额：", round(tax, 2))',
      ternary: 'age = 20\nstatus = "成年" if age >= 18 else "未成年"\nprint(status)',
      priorityTrap: 'not a == b 在 Python 里等价于 not (a == b)，意思是「a 不等于 b」，而不是 (not a) == b。'
    },

    /* ---------- 循环 ---------- */
    loop: {
      code: 'for i in range(5):\n    print("第", i + 1, "次")',
      tokens: [
        ['for', '关键字，表示「对每一个……做一遍」。它是「遍历」的意思，不是「循环几次」的字面翻译。'],
        ['i', '循环变量，每一轮自动换成新的值。名字随便起，习惯用 i、j、k 或更有意义的名字。'],
        ['in', '关键字，读作「在……里面」。'],
        ['range(5)', '生成 0、1、2、3、4 这五个数。注意从 0 开始，到 5 之前停，不含 5。'],
        [':', '冒号，表示下面是循环体。'],
        ['    print(...)', '缩进的这一行是循环体，会被执行 5 次。']
      ],
      whileCode: 'count = 0\nwhile count < 3:\n    print("count =", count)\n    count = count + 1\nprint("结束")',
      breakCode: 'for n in range(1, 100):\n    if n * n > 50:\n        print("第一个平方超过 50 的数是", n)\n        break\n\nfor n in range(1, 6):\n    if n == 3:\n        continue\n    print(n)',
      nestedCode: '# 打印九九乘法表的前三行\nfor i in range(1, 4):\n    row = ""\n    for j in range(1, i + 1):\n        row = row + str(j) + "×" + str(i) + "=" + str(i * j) + "  "\n    print(row)',
      trap: 'range(5) 是 0 到 4，不含 5。想数到 5 要写 range(1, 6)。这个「左闭右开」是 Python 的统一约定，切片、索引都是这个规则。'
    },

    /* ---------- 函数 ---------- */
    func: {
      code: 'def greet(name):\n    """跟指定的人打招呼。"""\n    print("你好，" + name + "！")\n\ngreet("小明")\ngreet("小红")',
      tokens: [
        ['def', 'define 的缩写，表示「定义一个函数」。'],
        ['greet', '函数名，你自己起。规则和变量名一样：字母数字下划线，不能数字开头。'],
        ['(name)', '参数列表。name 是「形参」，一个占位的名字，调用时才填入真实的值。'],
        ['"""..."""', '文档字符串，用三个引号包住。它不是注释，程序能读到它，help() 时会显示。'],
        [':', '冒号，表示下面是函数体。'],
        ['greet("小明")', '调用函数，把 "小明" 这个「实参」传进去，函数里 name 就等于 "小明"。']
      ],
      paramCode: 'def add(a, b):\n    return a + b\n\ndef power(base, exp=2):\n    return base ** exp\n\nprint(add(3, 4))\nprint(power(5))\nprint(power(5, 3))',
      returnCode: 'def divide(a, b):\n    if b == 0:\n        return None\n    return a / b\n\nresult = divide(10, 2)\nprint(result)\nprint(divide(1, 0))',
      scopeTrap: '函数内部创建的变量是「局部变量」，函数一结束就消失，外面访问不到。想在函数里改外面的变量，必须用 global 声明——但绝大多数情况说明你的设计有问题，应该用返回值代替。',
      lambdaCode: 'square = lambda x: x * x\nprint(square(5))\n\nnumbers = [3, 1, 4, 1, 5]\nprint(sorted(numbers, key=lambda n: -n))'
    },

    /* ---------- 列表与字典 ---------- */
    array: {
      code: 'scores = [90, 85, 78]\nprint(scores[0])      # 90，第一个元素\nprint(scores[-1])     # 78，最后一个元素\nprint(len(scores))    # 3，长度\n\nscores.append(95)     # 末尾加一个\nprint(scores)         # [90, 85, 78, 95]\n\nfor s in scores:\n    print(s)',
      tokens: [
        ['[90, 85, 78]', '方括号包起来、逗号隔开，这叫列表。一个变量装多个值，按顺序排。'],
        ['scores[0]', '下标从 0 开始。第 1 个元素是 scores[0]，不是 scores[1]。'],
        ['scores[-1]', '负数下标表示从末尾数。-1 是最后一个，-2 是倒数第二个。'],
        ['len(scores)', 'len 是 length 的缩写，返回元素个数。'],
        ['scores.append(95)', 'append 是「追加」，在末尾加一个元素，列表长度变成 4。'],
        ['for s in scores', '遍历列表：每一轮 s 自动变成下一个元素，不用管下标。']
      ],
      listCode: 'names = ["小明", "小红", "小刚"]\nnames.append("小丽")\nnames.remove("小红")\nprint(names)          # [\'小明\', \'小刚\', \'小丽\']\nprint(names[1:3])     # [\'小刚\', \'小丽\']，切片，含头不含尾\nprint("小明" in names) # True',
      dictCode: 'student = {"name": "小明", "age": 18, "score": 92}\nprint(student["name"])        # 小明\nstudent["age"] = 19           # 修改\nstudent["city"] = "北京"       # 新增\nprint(student.get("phone", "未填"))  # 取不到时给默认值\n\nfor key, value in student.items():\n    print(key, "=", value)',
      iterCode: 'scores = [90, 85, 78, 95]\nprint(max(scores), min(scores), sum(scores) / len(scores))\n\npassed = [s for s in scores if s >= 80]\nprint(passed)\n\nsquared = [s * s for s in scores]\nprint(squared)',
      trap: '列表下标从 0 开始，最后一个元素的下标是 len - 1。访问 scores[3] 而列表只有 3 个元素（下标 0、1、2），会报 IndexError。'
    },

    /* ---------- 字符串 ---------- */
    str: {
      code: 'name = "小明"\ngreeting = "你好，" + name + "！"\nprint(greeting)\nprint(len(greeting))\nprint(greeting.upper())\nprint(greeting.replace("小明", "小红"))',
      tokens: [
        ['"小明"', '字符串。用双引号或单引号包住，两种都行，但同一个字符串两边必须一致。'],
        ['+', '在这里不是加法，是「拼接」：把两段文字接成一段。'],
        ['len(greeting)', '返回字符个数。中文一个字算一个，emoji 可能算两个。'],
        ['.upper()', '方法调用。upper 把字母全转大写，中文不受影响。'],
        ['.replace(a, b)', '把所有的 a 换成 b，返回一个新字符串，原字符串不变。']
      ],
      sliceCode: 's = "Python编程"\nprint(s[0])      # P\nprint(s[0:6])    # Python，含头不含尾\nprint(s[:6])     # Python，省略开头表示从头开始\nprint(s[6:])     # 编程，省略结尾表示到末尾\nprint(s[::-1])   # 程编nohtyP，倒序\nprint(s.split("编"))  # [\'Python\', \'程\']',
      formatCode: 'name = "小明"\nage = 18\nprint(f"{name}今年{age}岁")\nprint("{}今年{}岁".format(name, age))\nprint("%s今年%d岁" % (name, age))\nprint(f"{3.14159:.2f}")   # 3.14，保留两位小数',
      splitCode: 'line = "苹果,香蕉,橘子"\nitems = line.split(",")\nprint(items)                 # [\'苹果\', \'香蕉\', \'橘子\']\nprint("-".join(items))       # 苹果-香蕉-橘子\nprint("  空格  ".strip())     # 空格，去掉两端空白\nprint("abc".startswith("a")) # True'
    },

    /* ---------- 输入输出与文件 ---------- */
    io: {
      code: 'name = input("请输入你的名字：")\nage = int(input("请输入你的年龄："))\nprint("你好，", name, "，你明年", age + 1, "岁")',
      tokens: [
        ['input("提示语")', '在屏幕上显示提示，然后等用户打字，按回车后把输入的内容当字符串返回。'],
        ['name = ...', '把用户输入的那串文字存进 name。注意它永远是字符串，哪怕输入的是数字。'],
        ['int(...)', '把字符串转成整数。不转的话，"18" + 1 会报错，因为文字不能和数字相加。'],
        ['print(...)', '多个值用逗号隔开，输出时自动加空格。']
      ],
      readCode: '# 读取整个文件\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    content = f.read()\n    print(content)\n\n# 按行读取，适合大文件\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    for line in f:\n        print(line.strip())',
      writeCode: 'with open("output.txt", "w", encoding="utf-8") as f:\n    f.write("第一行\\n")\n    f.write("第二行\\n")\n\nwith open("output.txt", "a", encoding="utf-8") as f:\n    f.write("追加的一行\\n")',
      argCode: 'import sys\n\nprint("程序名：", sys.argv[0])\nif len(sys.argv) > 1:\n    print("第一个参数：", sys.argv[1])\nelse:\n    print("没有传参数")'
    },

    /* ---------- 错误处理 ---------- */
    err: {
      code: 'try:\n    n = int("abc")\nexcept ValueError:\n    print("这不是一个合法的数字")\nexcept ZeroDivisionError:\n    print("不能除以零")\nfinally:\n    print("无论成功失败都会执行")',
      tokens: [
        ['try', '「尝试执行」下面的代码。如果出错，不会崩溃，而是跳到 except。'],
        ['except ValueError', '捕获特定类型的错误。ValueError 表示「值的格式不对」，比如把 abc 转成整数。'],
        ['except ZeroDivisionError', '另一个错误类型。可以有多个 except，从上往下匹配。'],
        ['finally', '不管有没有出错都会执行。常用来关闭文件、释放连接。'],
        ['错误类型名', 'Python 的错误都是「类型 + 消息」，比如 ValueError: invalid literal for int()。类型决定你该怎么处理。']
      ],
      raiseCode: 'def set_age(age):\n    if age < 0:\n        raise ValueError("年龄不能是负数")\n    return age\n\ntry:\n    set_age(-1)\nexcept ValueError as e:\n    print("出错了：", e)',
      finallyCode: 'def read_config(path):\n    try:\n        with open(path, "r", encoding="utf-8") as f:\n            return f.read()\n    except FileNotFoundError:\n        print("配置文件不存在，使用默认配置")\n        return ""\n    except PermissionError:\n        print("没有读取权限")\n        return ""',
      trap: 'except 后面什么都不写（裸 except）能捕获所有错误，包括你自己写错的变量名。这会掩盖真正的 bug，永远不要这么写。至少写 except Exception，最好写具体的错误类型。'
    },

    /* ---------- 类与对象 ---------- */
    cls: {
      code: 'class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def bark(self):\n        print(self.name, "在叫：汪汪！")\n\nd = Dog("旺财", 3)\nd.bark()\nprint(d.name)',
      tokens: [
        ['class Dog', '定义一个类，名字叫 Dog。类是一张「图纸」，不是具体的东西。'],
        ['def __init__(self, ...)', '构造函数。用 Dog(...) 创建对象时自动执行，用来给对象填初始数据。'],
        ['self', '指向「当前这个对象自己」。调用 d.bark() 时，self 就是 d。必须写在参数列表第一个。'],
        ['self.name = name', '把传进来的 name 存到对象身上。这样对象销毁前它一直存在。'],
        ['def bark(self)', '方法。类里面的函数叫方法，第一个参数永远是 self。'],
        ['d = Dog("旺财", 3)', '创建一个具体对象（实例），名字叫旺财、3 岁。这一步会调用 __init__。']
      ],
      initCode: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("存款金额必须大于 0")\n        self.balance += amount\n        return self.balance\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError("余额不足")\n        self.balance -= amount\n        return self.balance\n\nacc = BankAccount("小明", 100)\nacc.deposit(50)\nprint(acc.balance)\nprint(acc.withdraw(30))',
      inheritCode: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return "……"\n\nclass Cat(Animal):\n    def speak(self):\n        return self.name + "：喵"\n\nclass Dog(Animal):\n    def speak(self):\n        return self.name + "：汪"\n\nfor a in [Cat("咪咪"), Dog("旺财")]:\n    print(a.speak())'
    }
  });
})();

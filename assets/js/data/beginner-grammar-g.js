/* SYNTAX · L1 语法档案（第 8 批：Pascal / VBA / Ada / Crystal / Prolog / Scheme / Groovy / VB.NET / COBOL / SAS / Tcl） */
(function () {
  'use strict';
  window.BGN = window.BGN || {};
  if (!window.BGN.mk) return;
  var mk = window.BGN.mk;

  window.BGN.pascal = mk({
    id: 'pascal', name: 'Pascal', cn: '帕斯卡', tagline: '为教学而生，结构清晰的老牌语言',
    what: 'Pascal 为「教人写程序」设计：语法严格、结构清晰、强类型。Delphi 让它在桌面应用领域活了很久。',
    whyStart: '它的语法几乎就是「结构化编程」的教科书：begin/end、procedure、record。学它能让你看清「结构化」到底是什么意思。',
    ext: 'hello.pas',
    uses: [['教学', '计算机专业的基础课程。', ''], ['Delphi 桌面应用', 'Windows 企业软件。', ''], ['Free Pascal', '跨平台开源实现。', ''], ['嵌入式', '部分工业控制。', '']],
    who: [['Borland Delphi', '经典 Windows 开发工具。'], ['Lazarus', '开源 Pascal 编译器。'], ['学校', '编程入门课程。']],
    install: [['任意系统', '装 Free Pascal（fpc）：sudo apt install fpc。'], ['运行', 'fpc hello.pas && ./hello'], ['IDE', 'Lazarus 提供可视化界面。']]
  }, {
    hello: 'program Hello;\nbegin\n  writeln(\'Hello, World!\');\nend.',
    run: 'fpc hello.pas && ./hello',
    helloT: [
      ['program Hello;', '声明程序名。'],
      ['begin', '程序主体开始。'],
      ["writeln('...')", '输出并换行。字符串用单引号。'],
      ['end.', '程序结束。注意是「end 加句号」，不是 end;。'],
      [';', '语句分隔符。最后一句 end. 前不加分号。']
    ],
    comment: '{ 花括号是注释 }\n(* 也可以用这种 *)\n// 也支持双斜杠\nprogram Demo; begin end.',
    output: "writeln('你好，世界');\nwriteln(42);\nwriteln('年龄：', 18);\nwriteln(3.14159:0:2);",
    var: 'var\n  name: string;\n  age: integer;\nbegin\n  name := \'小明\';\n  age := 18;\n  writeln(name, age);\nend.',
    varT: [
      ['var', '变量声明区。必须在 begin 之前。'],
      ['name: string', '变量名: 类型。Pascal 必须先声明。'],
      [':=', '赋值运算符。不是 =。'],
      ['=', '是比较，不是赋值。'],
      ['类型', 'integer、string、real、boolean、char。']
    ],
    types: [['integer', '整数', '42', ''], ['real', '小数', '3.14', ''], ['string', '字符串', "'hi'", '单引号'], ['boolean', '布尔', 'true', ''], ['char', '字符', "'A'", ''], ['array', '数组', 'array[1..3] of integer', '下标可自定义范围']],
    typeTrap: 'Pascal 里 = 是比较、:= 是赋值。写反了编译器会报错，但新手经常看半天看不出来。',
    cast: 'IntToStr(42)、StrToInt("10")（需要 SysUtils）、Trunc(3.9)、Round(3.5)。',
    style: '强类型静态语言，变量必须声明，用 begin/end 分块，:= 赋值。',
    op: 'var a, b: integer;\nbegin\n  a := 10; b := 3;\n  writeln(a + b);\n  writeln(a div b);   { 3 }\n  writeln(a mod b);   { 1 }\nend.',
    ops: [['=', '相等', '注意不是赋值'], ['<>', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', ''], ['or', '或', ''], ['not', '非', '']],
    branch: 'begin\n  if score >= 90 then\n    writeln(\'优秀\')\n  else if score >= 60 then\n    writeln(\'及格\')\n  else\n    writeln(\'不及格\');\nend.',
    loop: 'var i: integer;\nbegin\n  for i := 1 to 5 do\n    writeln(\'第 \', i, \' 次\');\nend.',
    while: 'var count: integer;\nbegin\n  count := 0;\n  while count < 3 do\n  begin\n    writeln(\'count = \', count);\n    count := count + 1;\n  end;\nend.',
    func: 'function Add(a, b: integer): integer;\nbegin\n  Add := a + b;\nend;\n\nbegin\n  writeln(Add(3, 4));\nend.',
    array: 'var scores: array[1..3] of integer;\n    i: integer;\nbegin\n  scores[1] := 90;\n  scores[2] := 85;\n  scores[3] := 78;\n  for i := 1 to 3 do\n    writeln(scores[i]);\nend.',
    str: 'var s: string;\nbegin\n  s := \'小明\';\n  writeln(Length(s));\n  writeln(UpperCase(s));\n  writeln(StringReplace(s, \'小明\', \'小红\', []));\nend.',
    cls: 'type\n  TDog = class\n    Name: string;\n    Age: integer;\n    constructor Create(AName: string; AAge: integer);\n    procedure Bark;\n  end;\n\nprocedure TDog.Bark;\nbegin\n  writeln(Name, \' 在叫：汪汪！\');\nend;'
  });

  window.BGN.vba = mk({
    id: 'vba', name: 'VBA', cn: 'Visual Basic for Applications', tagline: 'Excel 里最实用的自动化工具',
    what: 'VBA 是内嵌在 Office 里的编程语言。你写的宏就是 VBA：操作单元格、生成报表、批量处理文件，全都靠它。',
    whyStart: '如果你每天在 Excel 里做重复操作，VBA 能把它变成一键完成。它不是「优雅的语言」，但是「马上能用上的工具」。',
    ext: 'Module1.bas',
    uses: [['Excel 自动化', '批量处理表格、生成报表。', ''], ['Word 排版', '批量套模板、生成文档。', ''], ['Access 数据', '小型数据库应用。', ''], ['Outlook 自动化', '批量发邮件、整理邮件。', '']],
    who: [['财务部门', '报表自动化。'], ['人事', '批量处理表格。'], ['中小企业', '轻量业务系统。']],
    install: [['Windows + Office', '打开 Excel，按 Alt+F11 进入 VBA 编辑器。'], ['启用宏', '文件 → 选项 → 信任中心 → 启用宏。'], ['注意', 'VBA 只在 Windows 版 Office 完整支持，Mac 版功能受限。']]
  }, {
    hello: 'Sub Hello()\n    MsgBox "Hello, World!"\nEnd Sub',
    run: '在 Excel 里按 Alt+F8，选 Hello，点运行',
    helloT: [
      ['Sub Hello()', '定义一个过程（宏）。Sub 表示「不返回值」。'],
      ['MsgBox', '弹出消息框。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['End Sub', '过程结束。'],
      ['缩进', '不是语法要求，但必须写，否则代码没法读。']
    ],
    comment: "' 单引号是注释\nRem 也可以\nSub Demo()\nEnd Sub",
    output: 'MsgBox "你好，世界"\nDebug.Print 42\nRange("A1").Value = "你好"\nCells(1, 1).Value = 3.14159',
    var: 'Dim name As String\nDim age As Integer\nname = "小明"\nage = 18\nMsgBox name & " " & age',
    varT: [
      ['Dim', '声明变量。VBA 可以不声明，但建议强制声明。'],
      ['As String', '类型。常用 String、Integer、Long、Double、Boolean。'],
      ['&', '字符串拼接。不是 +（虽然 + 也能用，但会混淆）。'],
      ['Option Explicit', '模块顶部加这行，强制所有变量必须声明。强烈建议。'],
      ['赋值', '用 =，没有 :=。']
    ],
    types: [['Integer', '整数', '42', '±32767'], ['Long', '长整数', '42&', '更大范围'], ['Double', '小数', '3.14', ''], ['String', '字符串', '"hi"', ''], ['Boolean', '布尔', 'True', ''], ['Variant', '任意', 'Empty', '不声明时的默认类型']],
    typeTrap: 'Integer 只能到 32767，超过会溢出报错。行号、金额一律用 Long。这是 VBA 最经典的 bug。',
    cast: 'CInt(3.9)（四舍五入）、CLng、CDbl、CStr(42)、Val("10")。',
    style: '动态类型但建议声明。大小写不敏感。语句没有分号。',
    op: 'Dim a As Long, b As Long\na = 10\nb = 3\nDebug.Print a + b\nDebug.Print a \\ b      \' 3，整除用反斜杠\nDebug.Print a Mod b    \' 1\nDebug.Print a ^ b',
    ops: [['=', '相等', '也是赋值，看上下文'], ['<>', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['And', '且', ''], ['Or', '或', ''], ['Not', '非', '']],
    branch: 'Dim score As Long\nscore = 85\n\nIf score >= 90 Then\n    MsgBox "优秀"\nElseIf score >= 60 Then\n    MsgBox "及格"\nElse\n    MsgBox "不及格"\nEnd If',
    loop: 'Dim i As Long\nFor i = 1 To 5\n    Debug.Print "第 " & i & " 次"\nNext i',
    while: 'Dim count As Long\ncount = 0\nDo While count < 3\n    Debug.Print "count = " & count\n    count = count + 1\nLoop',
    func: 'Sub Greet(name As String)\n    MsgBox "你好，" & name & "！"\nEnd Sub\n\nSub Main()\n    Greet "小明"\nEnd Sub',
    array: 'Dim scores(1 To 3) As Long\nscores(1) = 90\nscores(2) = 85\nscores(3) = 78\n\nDim i As Long\nFor i = 1 To 3\n    Debug.Print scores(i)\nNext i',
    str: 'Dim name As String\nname = "小明"\nDebug.Print Len(name)\nDebug.Print UCase(name)\nDebug.Print Replace(name, "小明", "小红")',
    cls: "' 类模块（Class Module）\nPublic Name As String\nPublic Age As Long\n\nPublic Sub Bark()\n    MsgBox Name & \" 在叫：汪汪！\"\nEnd Sub"
  });

  window.BGN.ada = mk({
    id: 'ada', name: 'Ada', cn: '艾达', tagline: '为高可靠性系统设计，军工与航空的选择',
    what: 'Ada 为「不能出错」的系统设计：极强的类型系统、运行时检查、并发支持。它被用于飞机飞控、铁路信号、卫星——出错会死人的地方。',
    whyStart: '想理解「类型安全能到什么程度」，Ada 是极端样本：连「米」和「厘米」都是不同类型，不能直接相加。',
    ext: 'hello.adb',
    uses: [['航空航天', '飞控、卫星。', ''], ['铁路与交通', '信号系统。', ''], ['国防', '武器系统。', ''], ['医疗设备', '高可靠性要求。', '']],
    who: [['波音', '部分航电系统。'], ['欧洲航天局', '卫星软件。'], ['铁路系统', '信号控制。']],
    install: [['Linux', 'sudo apt install gnat'], ['运行', 'gnatmake hello.adb && ./hello'], ['注意', '文件名必须和包名一致：hello.adb']]
  }, {
    hello: 'with Ada.Text_IO; use Ada.Text_IO;\n\nprocedure Hello is\nbegin\n   Put_Line("Hello, World!");\nend Hello;',
    run: 'gnatmake hello.adb && ./hello',
    helloT: [
      ['with Ada.Text_IO;', '引入包（类似 import）。'],
      ['use Ada.Text_IO;', '打开命名空间，之后可以省略前缀。'],
      ['procedure Hello is', '定义过程。is 之后是声明区。'],
      ['Put_Line(...)', '输出并换行。'],
      ['end Hello;', '过程结束，要写名字。']
    ],
    comment: '-- 双横线是注释\nprocedure Demo is begin null; end Demo;',
    output: 'Put_Line("你好，世界");\nPut_Line(Integer\'Image(42));\nPut_Line("年龄：" & Integer\'Image(18));',
    var: 'procedure Demo is\n   Name : constant String := "小明";\n   Age  : Integer := 18;\nbegin\n   Put_Line(Name & Integer\'Image(Age));\nend Demo;',
    varT: [
      ['Name : constant', '常量声明。Ada 区分常量和变量。'],
      ['Age : Integer := 18', '变量声明：名字 : 类型 := 初值。'],
      [':=', '赋值。'],
      ['=', '相等比较。'],
      ['声明区', '所有变量必须在 begin 之前声明。']
    ],
    types: [['Integer', '整数', '42', ''], ['Float', '小数', '3.14', ''], ['String', '字符串', '"hi"', '定长'], ['Boolean', '布尔', 'True', ''], ['Character', '字符', "'A'", ''], ['subtype', '子类型', 'subtype Age is Integer range 0..150', '带范围约束']],
    typeTrap: 'Ada 的 String 是定长的：Name : String(1..10)。变长字符串要用 Unbounded_String。这个限制经常让新手卡住。',
    cast: 'Integer\'Image(42) 转字符串、Integer\'Value("42") 转数字、Float(5)。',
    style: '极强类型，必须声明，区分 := 和 =。子类型可以带范围约束，运行时检查。',
    op: 'procedure Demo is\n   A : Integer := 10;\n   B : Integer := 3;\nbegin\n   Put_Line(Integer\'Image(A + B));\n   Put_Line(Integer\'Image(A / B));\n   Put_Line(Integer\'Image(A mod B));\nend Demo;',
    ops: [['=', '相等', ''], ['/=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', ''], ['or', '或', ''], ['not', '非', '']],
    branch: 'procedure Demo is\n   Score : Integer := 85;\nbegin\n   if Score >= 90 then\n      Put_Line("优秀");\n   elsif Score >= 60 then\n      Put_Line("及格");\n   else\n      Put_Line("不及格");\n   end if;\nend Demo;',
    loop: 'for I in 1 .. 5 loop\n   Put_Line("第" & Integer\'Image(I) & " 次");\nend loop;',
    while: 'declare\n   Count : Integer := 0;\nbegin\n   while Count < 3 loop\n      Put_Line("count =" & Integer\'Image(Count));\n      Count := Count + 1;\n   end loop;\nend;',
    func: 'function Add(A, B : Integer) return Integer is\nbegin\n   return A + B;\nend Add;',
    array: 'type Scores_Array is array (1 .. 3) of Integer;\nScores : Scores_Array := (90, 85, 78);\n\nfor I in Scores\'Range loop\n   Put_Line(Integer\'Image(Scores(I)));\nend loop;',
    str: 'Name : constant String := "小明";\nPut_Line(Name);\nPut_Line(Integer\'Image(Name\'Length));',
    cls: 'type Dog is record\n   Name : Unbounded_String;\n   Age  : Integer;\nend record;\n\nprocedure Bark(D : Dog) is\nbegin\n   Put_Line(To_String(D.Name) & " 在叫：汪汪！");\nend Bark;'
  });

  window.BGN.crystal = mk({
    id: 'crystal', name: 'Crystal', cn: '水晶', tagline: '像 Ruby 一样好写，像 C 一样快',
    what: 'Crystal 语法几乎和 Ruby 一样，但它在编译时做类型检查，编译成原生代码。所以写起来像脚本，跑起来像 C。',
    whyStart: '如果你喜欢 Ruby 的写法但需要性能，Crystal 是直接替代品。而且它能直接调用 C 库。',
    ext: 'hello.cr',
    uses: [['Web 服务', 'Lucky、Kemal 框架。', ''], ['命令行工具', '编译成单二进制。', ''], ['系统工具', '调用 C 库很方便。', ''], ['API 服务', '性能与开发效率兼顾。', '']],
    who: [['Crystal 社区', '编译器本身用 Crystal 写。'], ['创业公司', '快速做高性能服务。'], ['开源项目', 'CLI 工具。']],
    install: [['macOS', 'brew install crystal'], ['Linux', '按官网指引添加源后 apt install crystal。'], ['运行', 'crystal run hello.cr']]
  }, {
    hello: 'puts "Hello, World!"',
    run: 'crystal run hello.cr',
    helloT: [
      ['puts', '打印并换行。'],
      ['"Hello, World!"', '字符串。'],
      ['没有分号', '和 Ruby 一样。'],
      ['编译型', 'crystal run 会先编译再执行。'],
      ['类型检查', '编译时检查类型，但代码里通常不用写类型。']
    ],
    comment: '# 注释\nputs "hi"',
    output: 'puts "你好，世界"\nputs 42\nputs "年龄：#{18}"\nputs 3.14159.round(2)',
    var: 'name = "小明"\nage = 18\nname = "小红"    # 可以重新赋值\nputs "#{name} #{age}"',
    varT: [
      ['name =', '局部变量，小写开头。'],
      ['@name', '实例变量。'],
      ['@@name', '类变量。'],
      ['NAME', '常量，大写开头。'],
      ['类型推断', '编译器推断类型，不用手写。']
    ],
    types: [['Int32', '整数', '42', ''], ['Float64', '小数', '3.14', ''], ['String', '字符串', '"hi"', ''], ['Bool', '布尔', 'true', ''], ['Array', '数组', '[1,2]', ''], ['Hash', '哈希', '{"a" => 1}', '']],
    typeTrap: 'Crystal 的类型在编译时确定。如果变量在不同分支被赋成不同类型，会编译报错（不像 Ruby 那样允许）。',
    cast: '"10".to_i、42.to_s、3.9.to_i（截断）、"3.14".to_f。',
    style: '静态类型 + 强推断（几乎不写类型），编译成原生代码，语法像 Ruby。',
    op: 'a = 10\nb = 3\nputs a + b\nputs a / b        # 3，整数除法\nputs a % b\nputs a ** b',
    ops: [['==', '相等', ''], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', ''], ['||', '或', ''], ['!', '非', '']],
    branch: 'score = 85\n\nif score >= 90\n  puts "优秀"\nelsif score >= 60\n  puts "及格"\nelse\n  puts "不及格"\nend',
    loop: '5.times do |i|\n  puts "第 #{i + 1} 次"\nend',
    while: 'count = 0\nwhile count < 3\n  puts "count = #{count}"\n  count += 1\nend',
    func: 'def greet(name : String)\n  puts "你好，#{name}！"\nend\n\ngreet("小明")',
    array: 'scores = [90, 85, 78]\nputs scores[0]\nputs scores.size\nscores << 95\nscores.each { |s| puts s }',
    str: 'name = "小明"\ngreeting = "你好，#{name}！"\nputs greeting.size\nputs greeting.upcase',
    cls: 'class Dog\n  getter name, age\n\n  def initialize(@name : String, @age : Int32)\n  end\n\n  def bark\n    puts "#{@name} 在叫：汪汪！"\n  end\nend\n\nd = Dog.new("旺财", 3)\nd.bark'
  });

  window.BGN.prolog = mk({
    id: 'prolog', name: 'Prolog', cn: '逻辑编程', tagline: '不写「怎么做」，只写「是什么」',
    what: 'Prolog 是逻辑编程语言：你写「事实」和「规则」，然后问问题，系统自己推理出答案。它没有循环、没有赋值，只有「什么成立」。',
    whyStart: '学 Prolog 能彻底刷新你对「编程」的理解：程序可以是「一组逻辑陈述」，运行就是「证明」。它在专家系统、自然语言处理里仍有应用。',
    ext: 'hello.pl',
    uses: [['专家系统', '规则推理。', ''], ['自然语言处理', '语法分析。', ''], ['约束求解', '排班、路径规划。', ''], ['教学', '逻辑与 AI 课程。', '']],
    who: [['IBM Watson', '早期部分组件。'], ['法律科技', '规则推理系统。'], ['学术界', '逻辑编程研究。']],
    install: [['Linux', 'sudo apt install swi-prolog'], ['macOS', 'brew install swi-prolog'], ['运行', 'swipl hello.pl，然后输入查询']]
  }, {
    hello: ':- initialization(main).\n\nmain :-\n    write(\'Hello, World!\'), nl,\n    halt.',
    run: 'swipl hello.pl',
    helloT: [
      [':- initialization(main).', '指定启动时执行 main。'],
      ['main :-', '定义规则。读作「main 成立，如果……」。'],
      ['write(...)', '输出，不换行。'],
      ['nl', '换行。'],
      ['halt', '退出程序。']
    ],
    comment: '% 百分号是注释\n% 事实和规则都以句号结束',
    output: 'write(\'你好，世界\'), nl.\nwriteln(42).\nformat("~w~n", [18]).',
    var: '% Prolog 没有变量赋值，只有「变量绑定」\n% 大写开头的是变量，小写开头的是原子\nparent(tom, bob).\n% tom 是 bob 的父亲（事实）',
    varT: [
      ['parent(tom, bob).', '事实：tom 是 bob 的父亲。'],
      ['大写开头', '变量，如 X、Name。'],
      ['小写开头', '原子（常量），如 tom、bob。'],
      ['句号', '每个事实/规则以 . 结束。'],
      ['没有赋值', '变量只能绑定一次，之后不能改。']
    ],
    types: [['atom', '原子', 'tom', '小写开头'], ['variable', '变量', 'X', '大写开头'], ['number', '数字', '42', ''], ['compound', '复合项', 'parent(tom, bob)', '函子+参数'], ['list', '列表', '[1,2,3]', '']],
    typeTrap: 'Prolog 的变量不是「存值的盒子」，而是「待绑定的占位符」。一旦绑定就不能改，想复用要重新查询。',
    cast: 'atom_number(tom, X) 转数字、number_codes(42, L)、atom_codes(abc, L)。',
    style: '声明式：写事实和规则，不写步骤。运行 = 提问 + 系统搜索证明。',
    op: 'X is 10 + 3, writeln(X).\nY is 10 // 3, writeln(Y).   % 3\nZ is 10 mod 3, writeln(Z).  % 1',
    ops: [['=:=', '数值相等', ''], ['=\\=', '数值不等', ''], ['>', '大于', ''], ['<', '小于', ''], [',', '且', '规则体里的逗号'], [';', '或', ''], ['\\+', '非', '']],
    branch: 'grade(Score, G) :-\n    Score >= 90, !, G = \'优秀\'.\ngrade(Score, G) :-\n    Score >= 60, !, G = \'及格\'.\ngrade(_, \'不及格\').',
    loop: '% 没有循环，用递归\ncount_to(0) :- !.\ncount_to(N) :-\n    writeln(N),\n    N1 is N - 1,\n    count_to(N1).',
    func: 'greet(Name) :-\n    format("你好，~w！~n", [Name]).\n\n% 查询：?- greet(\'小明\').',
    array: 'scores([90, 85, 78]).\n\n% 取第一个\nfirst([H|_], H).\n\n% 长度\nlen([], 0).\nlen([_|T], N) :- len(T, N1), N is N1 + 1.',
    str: 'greet :- atom_concat(\'你好，\', \'小明\', S), writeln(S).',
    cls: '% 没有类。用「复合项 + 规则」组织\ndog(旺财, 3).\n\nbark(Name) :-\n    dog(Name, _),\n    format("~w 在叫：汪汪！~n", [Name]).'
  });

  window.BGN.scheme = mk({
    id: 'scheme', name: 'Scheme', cn: 'Scheme', tagline: '极简的 Lisp 方言，SICP 的教学语言',
    what: 'Scheme 是 Lisp 的极简方言：只有几种特殊形式和一堆函数，没有语法糖。它的宏系统强到可以用二十行实现一门新语言。',
    whyStart: '想真正理解「递归」「高阶函数」「解释器怎么写」，Scheme 是最干净的语言。SICP 这本书就是用 Scheme 教的。',
    ext: 'hello.scm',
    uses: [['教学', 'SICP、程序设计基础。', ''], ['语言研究', '写解释器、编译器。', ''], ['脚本扩展', 'GIMP 的 Script-Fu。', ''], ['符号计算', '数学表达式处理。', '']],
    who: [['MIT', 'SICP 课程。'], ['GIMP', 'Script-Fu 插件。'], ['Guile', 'GNU 项目的扩展语言。']],
    install: [['Linux', 'sudo apt install guile-3.0 或 chicken-bin'], ['macOS', 'brew install guile'], ['运行', 'guile hello.scm']]
  }, {
    hello: '(display "Hello, World!")\n(newline)',
    run: 'guile hello.scm',
    helloT: [
      ['(', '左括号，表示函数调用或列表。'],
      ['display', '函数名在最前。'],
      ['"Hello, World!"', '字符串参数。'],
      [')', '右括号结束。'],
      ['(newline)', '输出换行。Scheme 不自动换行。']
    ],
    comment: '; 分号是注释\n(display "hi")\n(newline)',
    output: '(display "你好，世界")\n(newline)\n(display 42)\n(newline)',
    var: '(define name "小明")\n(define age 18)\n(display name)\n(newline)',
    varT: [
      ['define', '定义全局绑定。'],
      ['let', '定义局部绑定。'],
      ['"小明"', '字符串，双引号。'],
      ['没有类型声明', '动态类型。'],
      ['不可变', '绑定后不能改（要改用 set!）']
    ],
    types: [['number', '数字', '42', ''], ['string', '字符串', '"hi"', ''], ['boolean', '布尔', '#t', '#t 真、#f 假'], ['symbol', '符号', "'foo", '带引号'], ['list', '列表', '(1 2 3)', '核心结构'], ['procedure', '函数', 'lambda', '一等公民']],
    typeTrap: 'Scheme 的布尔是 #t / #f，不是 true / false。而且「空列表」和「假」是两回事，() 在条件里为真。',
    cast: 'string->number、number->string、symbol->string。',
    style: '函数式，前缀表达式，一切皆表达式。用括号决定结构，缩进只为可读。',
    op: '(+ 10 3)      ; 13\n(- 10 3)      ; 7\n(* 10 3)      ; 30\n(quotient 10 3)  ; 3\n(remainder 10 3) ; 1\n(expt 10 3)',
    ops: [['=', '数值相等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', ''], ['or', '或', ''], ['not', '非', '']],
    branch: '(define (grade score)\n  (cond ((>= score 90) "优秀")\n        ((>= score 60) "及格")\n        (else "不及格")))\n\n(display (grade 85))',
    loop: '; 没有循环，用递归或 do\n(let loop ((i 0))\n  (when (< i 5)\n    (display i)\n    (newline)\n    (loop (+ i 1))))',
    func: '(define (greet name)\n  (display "你好，")\n  (display name)\n  (display "！")\n  (newline))\n\n(greet "小明")',
    array: '(define scores (list 90 85 78))\n(display (car scores))      ; 第一个\n(display (length scores))\n(display (append scores (list 95)))\n(for-each (lambda (s) (display s) (newline)) scores)',
    str: '(define name "小明")\n(define greeting (string-append "你好，" name "！"))\n(display (string-length greeting))',
    cls: '; 没有类。用闭包模拟对象\n(define (make-dog name age)\n  (lambda (msg)\n    (cond ((eq? msg \'name) name)\n          ((eq? msg \'bark) (display name) (display " 在叫：汪汪！")))))\n\n(define d (make-dog "旺财" 3))\n(d \'bark)'
  });

  window.BGN.groovy = mk({
    id: 'groovy', name: 'Groovy', cn: 'Groovy', tagline: 'JVM 上的动态语言，Gradle 的脚本语言',
    what: 'Groovy 跑在 JVM 上，语法比 Java 简洁得多：不用写类型、不用分号、有闭包、有字符串插值，还能直接调用 Java 库。',
    whyStart: '写 Gradle 构建脚本就要用 Groovy。而且它是「Java 的简化版」——会 Java 的话，一天就能上手。',
    ext: 'hello.groovy',
    uses: [['构建脚本', 'Gradle 的 DSL 就是 Groovy。', ''], ['Jenkins 流水线', 'Pipeline 脚本。', ''], ['快速原型', '比 Java 少写一半代码。', ''], ['测试脚本', 'Spock 测试框架。', '']],
    who: [['Gradle', '构建工具。'], ['Jenkins', 'CI 流水线。'], ['Netflix', '部分内部工具。']],
    install: [['任意系统', '装 SDKMAN 后 sdk install groovy。或下载 zip 解压。'], ['运行', 'groovy hello.groovy'], ['注意', '需要先有 JDK。']]
  }, {
    hello: 'println "Hello, World!"',
    run: 'groovy hello.groovy',
    helloT: [
      ['println', '打印并换行。可以省略括号。'],
      ['"Hello, World!"', '字符串，双引号支持插值。'],
      ['没有分号', 'Groovy 不需要分号。'],
      ['没有 class', '脚本可以直接写语句。'],
      ['编译到 JVM', '最终跑在 JVM 上，能调用 Java 类。']
    ],
    comment: '// 单行注释\n/* 多行 */\nprintln "hi"',
    output: 'println "你好，世界"\nprintln 42\nprintln "年龄：${18}"\nprintf "%.2f%n", 3.14159',
    var: 'def name = "小明"\ndef age = 18\nage = 19\nprintln "$name $age"',
    varT: [
      ['def', '声明变量，类型动态推断。'],
      ['= "小明"', '赋值。'],
      ['$name', '字符串插值。${表达式} 可嵌复杂表达式。'],
      ['可以写类型', 'String name = "小明" 也合法。'],
      ['动态类型', '同一个变量可以换类型。']
    ],
    types: [['int', '整数', '42', ''], ['BigDecimal', '精确小数', '3.14', '金额用它'], ['String', '字符串', '"hi"', ''], ['boolean', '布尔', 'true', ''], ['List', '列表', '[1,2]', ''], ['Map', '映射', '[a:1]', '']],
    typeTrap: 'Groovy 的 1 / 2 得 0.5（和 Java 不同，Java 得 0）。因为 Groovy 默认用 BigDecimal 算除法。',
    cast: 'as 转换：x as int、"10" as Integer、42 as String。也可用 toInteger()。',
    style: '动态类型（可选静态），语法极简：省略分号、括号、getter/setter。',
    op: 'def a = 10\ndef b = 3\nprintln a + b\nprintln a / b        // 3.3333\nprintln a.intdiv(b)  // 3，整除\nprintln a % b\nprintln a ** b',
    ops: [['==', '相等', '等价于 equals'], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', ''], ['||', '或', ''], ['!', '非', '']],
    branch: 'def score = 85\n\nif (score >= 90) {\n    println "优秀"\n} else if (score >= 60) {\n    println "及格"\n} else {\n    println "不及格"\n}',
    loop: 'for (i in 0..<5) {\n    println "第 ${i + 1} 次"\n}\n\n5.times { i -> println i }',
    while: 'def count = 0\nwhile (count < 3) {\n    println "count = $count"\n    count++\n}',
    func: 'def greet(name) {\n    println "你好，$name！"\n}\n\ngreet "小明"',
    array: 'def scores = [90, 85, 78]\nprintln scores[0]\nprintln scores.size()\nscores << 95\nscores.each { println it }',
    str: 'def name = "小明"\ndef greeting = "你好，$name！"\nprintln greeting.length()\nprintln greeting.toUpperCase()',
    cls: 'class Dog {\n    String name\n    int age\n\n    def bark() {\n        println "$name 在叫：汪汪！"\n    }\n}\n\ndef d = new Dog(name: "旺财", age: 3)\nd.bark()'
  });

  window.BGN.vbnet = mk({
    id: 'vbnet', name: 'VB.NET', cn: 'Visual Basic .NET', tagline: '最接近英语的 .NET 语言',
    what: 'VB.NET 是 Visual Basic 在 .NET 平台上的版本。它的语法几乎就是英语句子（If...Then、For Each），可读性极强，和 C# 完全等价。',
    whyStart: 'VB.NET 的语法对初学者最友好：不用记符号，直接写英文。而且它和 C# 共用 .NET 生态，能做同样的东西。',
    ext: 'Program.vb',
    uses: [['企业桌面应用', 'WinForms、WPF。', ''], ['ASP.NET Web', '和 C# 混用。', ''], ['Office 自动化', '比 VBA 更强。', ''], ['教学', '编程入门。', '']],
    who: [['微软', 'Visual Studio 支持。'], ['企业 IT', '内部管理系统。'], ['教育', '入门课程。']],
    install: [['Windows', '装 Visual Studio，勾选「.NET 桌面开发」。'], ['任意系统', '装 .NET SDK，然后 dotnet new console -lang VB。'], ['运行', 'dotnet run']]
  }, {
    hello: 'Module Program\n    Sub Main()\n        Console.WriteLine("Hello, World!")\n    End Sub\nEnd Module',
    run: 'dotnet run',
    helloT: [
      ['Module Program', '模块，相当于「静态类」。'],
      ['Sub Main()', '入口过程。Sub 表示不返回值。'],
      ['Console.WriteLine', '打印并换行。'],
      ['End Sub', '过程结束。'],
      ['End Module', '模块结束。']
    ],
    comment: "' 单引号注释\nREM 也可以\nModule Demo\nEnd Module",
    output: 'Console.WriteLine("你好，世界")\nConsole.WriteLine(42)\nConsole.WriteLine($"年龄：{18}")',
    var: 'Dim name As String = "小明"\nDim age As Integer = 18\nDim score = 92    \' 自动推断\nConsole.WriteLine($"{name} {age}")',
    varT: [
      ['Dim', '声明变量。'],
      ['As String', '类型。'],
      ['= "小明"', '赋初值。'],
      ['$"..."', '字符串插值。'],
      ['Option Strict On', '建议开启，强制类型检查。']
    ],
    types: [['Integer', '整数', '42', ''], ['Long', '长整数', '42L', ''], ['Double', '小数', '3.14', ''], ['Decimal', '精确小数', '3.14D', '金额用它'], ['String', '字符串', '"hi"', ''], ['Boolean', '布尔', 'True', '']],
    typeTrap: 'VB.NET 默认允许隐式转换（Option Strict Off），容易出悄悄丢精度的问题。项目里应该开 Option Strict On。',
    cast: 'CInt(3.9)（四舍五入）、CDbl、CStr(42)、Integer.Parse("10")。',
    style: '静态类型（可开严格模式），语法接近英语，大小写不敏感。',
    op: 'Dim a As Integer = 10\nDim b As Integer = 3\nConsole.WriteLine(a + b)\nConsole.WriteLine(a \\ b)      \' 3，整除\nConsole.WriteLine(a Mod b)    \' 1\nConsole.WriteLine(a ^ b)',
    ops: [['=', '相等', '也是赋值'], ['<>', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['AndAlso', '且', '短路'], ['OrElse', '或', '短路'], ['Not', '非', '']],
    branch: 'Dim score As Integer = 85\n\nIf score >= 90 Then\n    Console.WriteLine("优秀")\nElseIf score >= 60 Then\n    Console.WriteLine("及格")\nElse\n    Console.WriteLine("不及格")\nEnd If',
    loop: 'For i As Integer = 0 To 4\n    Console.WriteLine($"第 {i + 1} 次")\nNext',
    while: 'Dim count As Integer = 0\nWhile count < 3\n    Console.WriteLine($"count = {count}")\n    count += 1\nEnd While',
    func: 'Sub Greet(name As String)\n    Console.WriteLine($"你好，{name}！")\nEnd Sub\n\nGreet("小明")',
    array: 'Dim scores As Integer() = {90, 85, 78}\nConsole.WriteLine(scores(0))\nConsole.WriteLine(scores.Length)\n\nFor Each s In scores\n    Console.WriteLine(s)\nNext',
    dict: 'Dim student As New Dictionary(Of String, Object)\nstudent("name") = "小明"\nstudent("age") = 18\nConsole.WriteLine(student("name"))',
    str: 'Dim name As String = "小明"\nDim greeting As String = $"你好，{name}！"\nConsole.WriteLine(greeting.Length)\nConsole.WriteLine(greeting.ToUpper())',
    cls: 'Class Dog\n    Public Property Name As String\n    Public Property Age As Integer\n\n    Public Sub New(name As String, age As Integer)\n        Me.Name = name\n        Me.Age = age\n    End Sub\n\n    Public Sub Bark()\n        Console.WriteLine($"{Name} 在叫：汪汪！")\n    End Sub\nEnd Class'
  });

  window.BGN.cobol = mk({
    id: 'cobol', name: 'COBOL', cn: '面向商业的通用语言', tagline: '银行核心系统还在跑的六十年老将',
    what: 'COBOL 为商业数据处理设计：擅长处理大批量的记录（客户、账户、交易）。它的语法像英文段落，专为「非程序员也能读懂」设计。',
    whyStart: '全球大量银行、保险、政府系统的核心还在跑 COBOL。维护这些系统需要懂它的人，而懂的人越来越少——这是一个真实存在的就业缺口。',
    ext: 'hello.cob',
    uses: [['银行核心系统', '账户、交易、清算。', ''], ['保险与政府', '保单、社保记录。', ''], ['批量数据处理', '每天处理千万条记录。', ''], ['遗留系统迁移', '把老系统迁到新平台。', '']],
    who: [['银行', '核心账务系统。'], ['政府机构', '税务、社保。'], ['航空公司', '订票系统。']],
    install: [['Linux', 'sudo apt install gnucobol'], ['运行', 'cobc -x hello.cob && ./hello'], ['注意', 'COBOL 对格式极其敏感：第 7 列开始才是代码区。']]
  }, {
    hello: '       IDENTIFICATION DIVISION.\n       PROGRAM-ID. HELLO.\n       PROCEDURE DIVISION.\n           DISPLAY "Hello, World!".\n           STOP RUN.',
    run: 'cobc -x hello.cob && ./hello',
    helloT: [
      ['       (7 个空格)', 'COBOL 固定格式：第 1–6 列序号区，第 7 列指示符区（* 为注释），第 8–11 列 A 区、第 12–72 列 B 区；代码从第 8 列开始。'],
      ['IDENTIFICATION DIVISION.', '四大部之一，标识程序。'],
      ['PROGRAM-ID. HELLO.', '程序名。'],
      ['PROCEDURE DIVISION.', '过程部，写具体逻辑。'],
      ['DISPLAY', '输出。'],
      ['STOP RUN.', '结束程序。注意句号。']
    ],
    comment: '      * 第 7 列的星号是注释\n      * 这一行会被忽略',
    output: '           DISPLAY "你好，世界".\n           DISPLAY 42.\n           DISPLAY "年龄：" 18.',
    var: '       DATA DIVISION.\n       WORKING-STORAGE SECTION.\n       01 NAME PIC X(20) VALUE "小明".\n       01 AGE PIC 99 VALUE 18.\n       PROCEDURE DIVISION.\n           DISPLAY NAME AGE.',
    varT: [
      ['DATA DIVISION.', '数据部，声明所有变量。'],
      ['WORKING-STORAGE SECTION.', '工作存储节，放临时变量。'],
      ['01 NAME', '层号 01 表示最顶层的数据项。'],
      ['PIC X(20)', 'PICTURE 子句：X 表示字符，20 是长度。'],
      ['PIC 99', '9 表示数字，99 是两位整数。'],
      ['VALUE', '初值。']
    ],
    types: [['PIC X(n)', '定长字符串', 'PIC X(20)', '不足补空格'], ['PIC 9(n)', '定长整数', 'PIC 9(5)', '前导零'], ['PIC 9(n)V9(m)', '小数', 'PIC 9(3)V99', 'V 是隐含小数点'], ['PIC S9(n)', '带符号整数', 'PIC S9(5)', 'S 表示符号'], ['COMP-3', '压缩十进制', 'PIC 9(5) COMP-3', '节省空间']],
    typeTrap: 'COBOL 的字符串是定长的，不足补空格。"abc" 存进 PIC X(5) 变成 "abc  "。比较时要小心尾部空格。',
    cast: 'MOVE 42 TO STR-NUM（数字转字符）、COMPUTE X = Y + 1。没有现代意义上的类型转换函数。',
    style: '固定格式（第 7 列起代码），全大写惯用，句子以句号结束。极度冗长但极其明确。',
    op: '       01 A PIC 9(3) VALUE 10.\n       01 B PIC 9(3) VALUE 3.\n       01 R PIC 9(5).\n       PROCEDURE DIVISION.\n           COMPUTE R = A + B\n           DISPLAY R\n           COMPUTE R = A / B\n           DISPLAY R',
    ops: [['=', '相等', '写作 EQUAL 也行'], ['NOT =', '不等', '或 NOT EQUAL'], ['>', '大于', 'GREATER THAN'], ['<', '小于', 'LESS THAN'], ['AND', '且', ''], ['OR', '或', ''], ['NOT', '非', '']],
    branch: '           IF SCORE >= 90\n               DISPLAY "优秀"\n           ELSE\n               IF SCORE >= 60\n                   DISPLAY "及格"\n               ELSE\n                   DISPLAY "不及格"\n               END-IF\n           END-IF.',
    loop: '           PERFORM VARYING I FROM 1 BY 1 UNTIL I > 5\n               DISPLAY "第 " I " 次"\n           END-PERFORM.',
    while: '           PERFORM UNTIL COUNT >= 3\n               DISPLAY "count = " COUNT\n               ADD 1 TO COUNT\n           END-PERFORM.',
    func: '       PROCEDURE DIVISION.\n       MAIN-PARA.\n           PERFORM GREET\n           STOP RUN.\n\n       GREET.\n           DISPLAY "你好，世界！".',
    array: '       01 SCORES.\n           05 SCORE OCCURS 3 TIMES PIC 9(2).\n       PROCEDURE DIVISION.\n           MOVE 90 TO SCORE(1)\n           MOVE 85 TO SCORE(2)\n           DISPLAY SCORE(1)',
    str: '       01 NAME PIC X(20) VALUE "小明".\n       01 LEN PIC 9(2).\n       PROCEDURE DIVISION.\n           DISPLAY NAME\n           INSPECT FUNCTION LENGTH(NAME) GIVING LEN',
    cls: '      * COBOL 没有类。用「记录 + 段落（PARAGRAPH）」组织\n       01 DOG.\n           05 DOG-NAME PIC X(20) VALUE "旺财".\n           05 DOG-AGE  PIC 9(2)  VALUE 3.\n\n       BARK.\n           DISPLAY DOG-NAME " 在叫：汪汪！".'
  });

  window.BGN.sas = mk({
    id: 'sas', name: 'SAS', cn: '统计分析系统', tagline: '制药与金融的统计标准，数据步 + 过程步',
    what: 'SAS 是商业统计分析软件，核心是「数据步（处理数据）+ 过程步（分析数据）」。它在临床试验、风控建模领域是行业强制标准。',
    whyStart: '药企提交新药审批，统计结果必须用 SAS 生成（FDA 要求）。金融机构的风控模型也大量用它。这是「行业壁垒型」技能。',
    ext: 'hello.sas',
    uses: [['临床试验', 'FDA 要求用 SAS 分析。', ''], ['风控建模', '银行信用评分。', ''], ['数据清洗', '大批量数据转换。', ''], ['报表', '标准化统计报表。', '']],
    who: [['制药公司', '临床试验统计。'], ['银行', '风控与合规。'], ['CRO', '临床研究外包。']],
    install: [['商业版', 'SAS Institute 官方授权（价格高）。'], ['免费替代', 'SAS University Edition 或 OnDemand for Academics（云端免费）。'], ['开源替代', '语法接近的可用 Python 的 pandas 或 R。']]
  }, {
    hello: 'data _null_;\n    put "Hello, World!";\nrun;',
    run: '在 SAS 里提交这段代码',
    helloT: [
      ['data _null_;', '数据步。_null_ 表示「不生成数据集」，只执行逻辑。'],
      ['put', '输出到日志。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['run;', '提交这一步。每个步必须以 run; 结束。'],
      [';', '每条语句以分号结束。']
    ],
    comment: '* 星号加语句是注释;\n/* 也可以这样 */\ndata _null_; run;',
    output: 'data _null_;\n    put "你好，世界";\n    put 42;\nrun;',
    var: 'data demo;\n    name = "小明";\n    age = 18;\n    score = 92.5;\nrun;',
    varT: [
      ['data demo;', '创建一个叫 demo 的数据集。'],
      ['name = "小明";', '赋值。SAS 不需要声明类型。'],
      ['字符 vs 数字', '用引号的是字符，不加引号的是数字。'],
      ['run;', '结束数据步。'],
      ['数据集', 'SAS 的核心是「数据集」（表格），不是变量。']
    ],
    types: [['character', '字符', '"小明"', '带引号'], ['numeric', '数值', '18', '不带引号'], ['date', '日期', "'15MAR2024'd", '特殊字面量'], ['missing', '缺失', '.', '数字缺失是点']],
    typeTrap: 'SAS 只有两种类型：字符和数值。而且数值缺失是「.」，不是 0 也不是 null。判断缺失用 if x = . 或 missing(x)。',
    cast: 'put(x, 8.2) 格式化、input(str, 8.) 解析、x = input("10", best12.)。',
    style: '两种步：data 步处理数据（逐行），proc 步做分析。所有语句以分号结束，步以 run; 结束。',
    op: 'data _null_;\n    a = 10;\n    b = 3;\n    put a + b;\n    put a / b;\n    put int(a / b);\n    put mod(a, b);\nrun;',
    ops: [['=', '相等', '也是赋值，看上下文'], ['^=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', ''], ['or', '或', ''], ['not', '非', '']],
    branch: 'data demo;\n    score = 85;\n    if score >= 90 then grade = "A";\n    else if score >= 60 then grade = "P";\n    else grade = "F";\nrun;',
    loop: 'data demo;\n    do i = 1 to 5;\n        put "第 " i " 次";\n    end;\nrun;',
    while: 'data demo;\n    count = 0;\n    do while (count < 3);\n        put "count = " count;\n        count + 1;\n    end;\nrun;',
    func: '%macro greet(name);\n    %put 你好，&name！;\n%mend;\n\n%greet(小明)',
    array: 'data demo;\n    array scores[3] (90 85 78);\n    do i = 1 to 3;\n        put scores[i];\n    end;\nrun;',
    str: 'data demo;\n    name = "小明";\n    len = length(name);\n    up = upcase(name);\n    put len up;\nrun;',
    cls: '/* SAS 没有类。用「数据集 + 宏」组织 */\ndata dogs;\n    name = "旺财";\n    age = 3;\nrun;\n\ndata _null_;\n    set dogs;\n    put name " 在叫：汪汪！";\nrun;'
  });

  window.BGN.tcl = mk({
    id: 'tcl', name: 'Tcl', cn: '工具命令语言', tagline: '一切皆字符串，嵌入应用的胶水语言',
    what: 'Tcl 的设计极简：一切都是字符串，一切都是命令。它的特长是「嵌入」——把它放进 C 程序里，就能给软件加脚本能力。',
    whyStart: '网络设备配置（Cisco）、EDA 工具（芯片设计）、自动化测试都用 Tcl。它的语法简单到可以一天学完。',
    ext: 'hello.tcl',
    uses: [['网络设备', 'Cisco IOS 的脚本语言。', ''], ['芯片设计 EDA', 'Synopsys、Cadence 工具。', ''], ['自动化测试', 'Expect 工具做交互测试。', ''], ['GUI 开发', 'Tk 工具包。', '']],
    who: [['Cisco', '设备配置脚本。'], ['Synopsys', 'EDA 工具。'], ['Oracle', '部分管理工具。']],
    install: [['Linux', 'sudo apt install tcl'], ['macOS', 'brew install tcl-tk'], ['运行', 'tclsh hello.tcl']]
  }, {
    hello: 'puts "Hello, World!"',
    run: 'tclsh hello.tcl',
    helloT: [
      ['puts', '输出并换行。'],
      ['"Hello, World!"', '字符串。也可以用花括号 { }。'],
      ['没有分号', '换行分隔命令。'],
      ['一条命令一行', '第一词是命令名，其余是参数。'],
      ['一切皆字符串', '连数字本质也是字符串。']
    ],
    comment: '# 井号是注释\nputs "hi"',
    output: 'set age 18\nputs "你好，世界"\nputs 42\nputs "年龄：$age"\nputs [format "%.2f" 3.14159]',
    var: 'set name "小明"\nset age 18\nputs "$name $age"',
    varT: [
      ['set name "小明"', '赋值用 set 命令，不是 =。'],
      ['$name', '取值，加 $。'],
      ['"$name"', '双引号里会替换变量。'],
      ['{...}', '花括号里不替换，原样保留。'],
      ['[命令]', '方括号表示「执行这个命令并取结果」。']
    ],
    types: [['string', '字符串', '"hi"', '默认一切'], ['integer', '整数', '42', '用于算术'], ['double', '小数', '3.14', ''], ['list', '列表', '{1 2 3}', '用花括号或 list 命令'], ['array', '数组', 'set a(x) 1', '类似字典']],
    typeTrap: 'Tcl 没有类型：set x 10 存的是字符串 "10"。要算数必须用 expr，而且 expr 里变量不用 $。',
    cast: 'expr {int(3.9)}、expr {double(5)}。字符串转数字靠 expr 隐式转换。',
    style: '一切皆字符串，一切皆命令。用 set 赋值，expr 算数，[...] 取命令结果。',
    op: 'set a 10\nset b 3\nputs [expr {$a + $b}]\nputs [expr {$a / $b}]      ;# 3，整数除法\nputs [expr {$a % $b}]\nputs [expr {$a ** $b}]',
    ops: [['==', '相等', 'expr 里用'], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', ''], ['||', '或', ''], ['!', '非', '']],
    branch: 'set score 85\n\nif {$score >= 90} {\n    puts "优秀"\n} elseif {$score >= 60} {\n    puts "及格"\n} else {\n    puts "不及格"\n}',
    loop: 'for {set i 0} {$i < 5} {incr i} {\n    puts "第 [expr {$i + 1}] 次"\n}',
    while: 'set count 0\nwhile {$count < 3} {\n    puts "count = $count"\n    incr count\n}',
    func: 'proc greet {name} {\n    puts "你好，$name！"\n}\n\ngreet "小明"',
    array: 'set scores {90 85 78}\nputs [lindex $scores 0]\nputs [llength $scores]\nlappend scores 95\nforeach s $scores {\n    puts $s\n}',
    str: 'set name "小明"\nset greeting "你好，$name！"\nputs [string length $greeting]\nputs [string toupper $greeting]',
    cls: ';# 没有类。用命名空间 + proc 模拟\nnamespace eval Dog {}\n\nproc Dog::new {name age} {\n    return [list $name $age]\n}\n\nproc Dog::bark {dog} {\n    lassign $dog name age\n    puts "$name 在叫：汪汪！"\n}\n\nset d [Dog::new "旺财" 3]\nDog::bark $d'
  });
})();

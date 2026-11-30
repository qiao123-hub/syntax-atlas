/* SYNTAX · L1 语法档案（第 6 批：Dart / Objective-C / Zig / Assembly / Verilog / Fortran / Nim / Elixir / Scala / Haskell / Clojure / OCaml） */
(function () {
  'use strict';
  window.BGN = window.BGN || {};
  if (!window.BGN.mk) return;
  var mk = window.BGN.mk;

  window.BGN.dart = mk({
    id: 'dart', name: 'Dart', cn: '飞镖', tagline: 'Flutter 的官方语言，一套代码跑六个平台',
    what: 'Dart 是 Google 为 Flutter 设计的语言：语法像 Java 和 JavaScript 的混合体，支持空安全、异步（async/await）、热重载。',
    whyStart: '想用一套代码同时做 Android、iOS、Web、桌面，Flutter + Dart 是目前最成熟的方案之一。它的热重载能让你改一行代码一秒看到效果。',
    ext: 'main.dart',
    uses: [
      ['跨平台 App', 'Flutter 一套代码跑 Android / iOS / Web / 桌面。', ''],
      ['移动端 UI', '声明式 UI，写界面像写配置。', ''],
      ['Web 应用', 'Flutter Web 可以编译成网页。', ''],
      ['服务端', 'Dart 也能写后端（ shelf 框架）。', '生态较小。']
    ],
    who: [
      ['Google', 'Dart 与 Flutter 的创造者。'],
      ['阿里巴巴', '部分业务使用 Flutter。'],
      ['字节跳动', '多个 App 的跨端方案。']
    ],
    install: [
      ['任意系统', '装 Flutter SDK（flutter.dev），它自带 Dart。终端 flutter --version 验证。'],
      ['只学语言', '装 Dart SDK（dart.dev），dart run main.dart 运行。'],
      ['在线', 'dartpad.dev 直接在浏览器里写。']
    ]
  }, {
    hello: 'void main() {\n  print("Hello, World!");\n}',
    run: 'dart run main.dart',
    helloT: [
      ['void', '返回类型，void 表示不返回。'],
      ['main()', '入口函数。'],
      ['print(...)', '打印并换行。'],
      [';', 'Dart 必须写分号，这点和 Java 一样。'],
      ['{ }', '函数体。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\n/// 文档注释，dart doc 会生成文档\nvoid main() {}',
    output: 'print("你好，世界");\nprint(42);\nprint("年龄：${18}");\nprint(3.14159.toStringAsFixed(2));',
    var: 'var name = "小明";\nfinal age = 18;      // 运行时常量\nconst pi = 3.14;     // 编译时常量\nString city = "北京";  // 显式类型\nprint("$name $age $city");',
    varT: [
      ['var', '类型由初值推断，但推断后不能改类型。'],
      ['final', '只能赋值一次，运行时确定。'],
      ['const', '编译时常量，性能更好。'],
      ['String city', '显式写类型，团队协作时更清楚。'],
      ['$name', '字符串插值，${表达式} 可嵌复杂表达式。']
    ],
    types: [
      ['int', '整数', '42', ''],
      ['double', '小数', '3.14', ''],
      ['String', '字符串', '"hi"', ''],
      ['bool', '布尔', 'true', ''],
      ['List', '列表', '[1,2]', ''],
      ['Map', '字典', '{"a":1}', '']
    ],
    typeTrap: 'int 和 double 是不同类型，1 和 1.0 不相等。num 是两者的父类。字符串转数字用 int.parse，失败抛异常，用 int.tryParse 更安全。',
    cast: 'int.parse("10")、double.parse("3.14")、42.toString()、as 强转（失败抛异常）、as? 安全转换。',
    style: '静态类型 + 类型推断。支持空安全：String 不能为 null，String? 才可以。',
    op: 'var a = 10;\nvar b = 3;\nprint(a + b);\nprint(a / b);        // 3.3333…，Dart 的 / 总是返回 double\nprint(a ~/ b);       // 3，整除用 ~/\nprint(a % b);',
    ops: [['==', '相等', '比较值'], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', '短路'], ['||', '或', '短路'], ['!', '非', ''], ['??', '空合并', '左边为 null 时取右边']],
    branch: 'var score = 85;\n\nif (score >= 90) {\n  print("优秀");\n} else if (score >= 60) {\n  print("及格");\n} else {\n  print("不及格");\n}',
    grade: 'var score = 78;\nvar grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";\nprint(grade);',
    leap: 'var year = 2024;\nif ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {\n  print("$year 是闰年");\n}',
    loop: 'for (var i = 0; i < 5; i++) {\n  print("第 ${i + 1} 次");\n}',
    loopT: [['for', '循环'], ['var i = 0', '初始化'], ['i < 5', '条件'], ['i++', '自增'], ['{ }', '循环体']],
    while: 'var count = 0;\nwhile (count < 3) {\n  print("count = $count");\n  count++;\n}',
    brk: 'for (var n = 1; n < 100; n++) {\n  if (n * n > 50) {\n    print(n);\n    break;\n  }\n}',
    func: 'void greet(String name) {\n  print("你好，$name！");\n}\n\nvoid main() {\n  greet("小明");\n}',
    funcT: [['void', '返回类型'], ['greet', '函数名'], ['String name', '参数必须写类型'], ['{ }', '函数体']],
    param: 'int add(int a, int b) => a + b;\n\ndouble power(double b, [int exp = 2]) =>\n    List.filled(exp, b).fold(1.0, (p, e) => p * e);',
    ret: 'double? divide(int a, int b) {\n  if (b == 0) return null;\n  return a / b;\n}',
    lambda: 'var square = (int x) => x * x;\nprint(square(5));\n\nvar nums = [3, 1, 4, 1, 5];\nnums.sort((a, b) => b - a);',
    array: 'var scores = [90, 85, 78];\nprint(scores[0]);\nprint(scores.length);\nscores.add(95);\nfor (var s in scores) {\n  print(s);\n}',
    arrayT: [['[90, 85, 78]', 'List，长度可变'], ['scores[0]', '下标从 0 开始'], ['.length', '长度属性'], ['.add(95)', '追加'], ['for (var s in ...)', '遍历']],
    list: 'var names = ["小明", "小红"];\nnames.add("小刚");\nnames.remove("小红");\nprint(names);',
    dict: 'var student = {"name": "小明", "age": 18};\nprint(student["name"]);\nstudent["score"] = 92;\nprint(student["phone"] ?? "未填");',
    iter: 'var scores = [90, 85, 78, 95];\nprint(scores.reduce((a, b) => a + b) / scores.length);\nvar passed = scores.where((s) => s >= 80).toList();\nprint(passed);',
    str: 'var name = "小明";\nvar greeting = "你好，$name！";\nprint(greeting.length);\nprint(greeting.toUpperCase());',
    slice: 'var s = "Dart编程";\nprint(s[0]);\nprint(s.substring(0, 4));\nprint(s.substring(4));\nprint(s.split("").reversed.join());',
    format: 'print("${3.14159.toStringAsFixed(2)}");\nprint("年龄：${18}");',
    split: 'var line = "苹果,香蕉,橘子";\nvar items = line.split(",");\nprint(items);\nprint(items.join("-"));',
    io: 'import "dart:io";\n\nvoid main() {\n  stdout.write("请输入名字：");\n  var name = stdin.readLineSync() ?? "";\n  print("你好，$name");\n}',
    read: 'import "dart:io";\n\nvar f = File("notes.txt");\nprint(f.readAsStringSync());\n\nfor (var line in f.readAsLinesSync()) {\n  print(line);\n}',
    write: 'File("output.txt").writeAsStringSync("第一行\\n");\nFile("output.txt").writeAsStringSync("追加\\n", mode: FileMode.append);',
    args: 'void main(List<String> args) {\n  print("参数个数：${args.length}");\n  print(args);\n}',
    err: 'try {\n  var n = int.parse("abc");\n  print(n);\n} on FormatException catch (e) {\n  print("不是合法数字：${e.message}");\n} finally {\n  print("无论如何都会执行");\n}',
    raise: 'int setAge(int age) {\n  if (age < 0) throw ArgumentError("年龄不能是负数，收到 $age");\n  return age;\n}',
    errTrap: 'Dart 的 catch 默认捕获所有异常，要区分类型用 on 关键字：on FormatException catch (e)。',
    cls: 'class Dog {\n  String name;\n  int age;\n\n  Dog(this.name, this.age);   // 语法糖：自动赋值\n\n  void bark() {\n    print("$name 在叫：汪汪！");\n  }\n}\n\nvoid main() {\n  var d = Dog("旺财", 3);\n  d.bark();\n}',
    clsT: [['class Dog', '定义类'], ['Dog(this.name)', '构造函数的简写，自动把参数赋给同名属性'], ['void bark()', '方法'], ['var d = Dog(...)', '创建对象，不用 new'], ['d.bark()', '调用']],
    init: 'class BankAccount {\n  final String owner;\n  double _balance;\n\n  BankAccount(this.owner, [this._balance = 0]);\n\n  double deposit(double amount) {\n    if (amount <= 0) throw ArgumentError("金额必须大于 0");\n    return _balance += amount;\n  }\n}',
    inherit: 'class Animal {\n  Animal(this.name);\n  final String name;\n  String speak() => "……";\n}\n\nclass Cat extends Animal {\n  Cat(super.name);\n  @override\n  String speak() => "$name：喵";\n}'
  });

  window.BGN.objectivec = mk({
    id: 'objectivec', name: 'Objective-C', cn: 'ObjC', tagline: '苹果平台的老牌语言，消息传递的独特风格',
    what: 'Objective-C 是 C 的超集，加上 Smalltalk 风格的消息传递。它是 iOS 开发的第一代官方语言，现在大量存量项目还在用。',
    whyStart: '维护老 iOS 项目必须懂它。而且它的「消息传递」「动态派发」思想和主流语言很不一样，学一点能拓宽视野。',
    ext: 'main.m',
    uses: [
      ['存量 iOS 项目', '2014 年前的 iOS 代码基本都是 ObjC。', '新项目多用 Swift，但老项目要维护。'],
      ['macOS 应用', '部分系统组件和老应用。', ''],
      ['C 扩展', '可以直接调用 C 和 C++ 代码。', ''],
      ['底层库', '苹果系统框架的接口层。', '']
    ],
    who: [['Apple', 'iOS / macOS 早期的主要开发语言。'], ['Instagram', '早期 iOS 客户端。'], ['微信', '部分底层模块。']],
    install: [
      ['macOS', '装 Xcode，自带 clang。命令行编译：clang -framework Foundation main.m -o main。'],
      ['Linux', '可以装 GNUstep + clang，但生态不完整。'],
      ['建议', '没有 Mac 的话，学语言概念即可，实际开发需要 macOS。']
    ]
  }, {
    hello: '#import <Foundation/Foundation.h>\n\nint main(int argc, const char * argv[]) {\n    @autoreleasepool {\n        NSLog(@"Hello, World!");\n    }\n    return 0;\n}',
    run: 'clang -framework Foundation main.m -o main && ./main',
    helloT: [
      ['#import', '引入头文件。比 #include 聪明，不会重复引入。'],
      ['@autoreleasepool', '自动释放池。池内的临时对象在结束时统一释放。'],
      ['NSLog(@"...")', '打印到控制台，带时间戳。@ 表示「这是 NSString」。'],
      ['@"Hello"', '@ 前缀把 C 字符串变成 Objective-C 的 NSString 对象。'],
      ['main', 'C 风格的入口函数。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\nint main() { return 0; }',
    output: 'NSLog(@"你好，世界");\nNSLog(@"年龄：%d", 18);\nprintf("普通 C 输出\\n");',
    var: 'NSString *name = @"小明";\nint age = 18;\nNSNumber *score = @92;\nNSLog(@"%@ %d %@", name, age, score);',
    varT: [
      ['NSString *name', '对象类型要加 *（指针）。'],
      ['@"小明"', '@ 前缀创建 NSString 对象。'],
      ['int age', '基本类型不加 *。'],
      ['@92', '把数字包装成 NSNumber 对象。'],
      ['NSLog 格式符', '%@ 对象、%d 整数、%f 小数。']
    ],
    types: [['int', '整数', '42', ''], ['double', '小数', '3.14', ''], ['NSString *', '字符串对象', '@"hi"', ''], ['NSNumber *', '数字对象', '@42', ''], ['BOOL', '布尔', 'YES', '用 YES / NO 不是 true / false'], ['id', '任意对象', 'nil', '类似 void*']],
    typeTrap: 'BOOL 是 signed char，YES 是 1、NO 是 0。但不要把 BOOL 和 YES 直接比较（在某些平台上 YES 是 1 但不是所有位都是 1）。',
    cast: '(int)3.9 强转。NSString 和数字互转：[str intValue]、[NSString stringWithFormat:@"%d", n]。',
    style: 'C 的超集：基本类型和 C 一样，对象必须用指针 *，方法调用用方括号。',
    op: 'int a = 10, b = 3;\nNSLog(@"%d", a + b);\nNSLog(@"%d", a / b);\nNSLog(@"%d", a % b);',
    ops: [['==', '相等', '对象比较要用 isEqual:'], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', ''], ['||', '或', ''], ['!', '非', '']],
    branch: 'int score = 85;\n\nif (score >= 90) {\n    NSLog(@"优秀");\n} else if (score >= 60) {\n    NSLog(@"及格");\n} else {\n    NSLog(@"不及格");\n}',
    loop: 'for (int i = 0; i < 5; i++) {\n    NSLog(@"第 %d 次", i + 1);\n}',
    while: 'int count = 0;\nwhile (count < 3) {\n    NSLog(@"count = %d", count);\n    count++;\n}',
    func: 'void greet(NSString *name) {\n    NSLog(@"你好，%@！", name);\n}\n\ngreet(@"小明");',
    array: 'NSArray *scores = @[@90, @85, @78];\nNSLog(@"%@", scores[0]);\nNSLog(@"%lu", (unsigned long)scores.count);\nfor (NSNumber *s in scores) {\n    NSLog(@"%@", s);\n}',
    dict: 'NSDictionary *student = @{@"name": @"小明", @"age": @18};\nNSLog(@"%@", student[@"name"]);\n\nNSMutableDictionary *m = [student mutableCopy];\nm[@"score"] = @92;',
    str: 'NSString *name = @"小明";\nNSString *greeting = [NSString stringWithFormat:@"你好，%@！", name];\nNSLog(@"%lu", (unsigned long)greeting.length);\nNSLog(@"%@", [greeting uppercaseString]);',
    cls: '@interface Dog : NSObject\n@property (nonatomic, copy) NSString *name;\n@property (nonatomic, assign) NSInteger age;\n- (void)bark;\n@end\n\n@implementation Dog\n- (void)bark {\n    NSLog(@"%@ 在叫：汪汪！", self.name);\n}\n@end\n\nDog *d = [[Dog alloc] init];\nd.name = @"旺财";\n[d bark];'
  });

  window.BGN.zig = mk({
    id: 'zig', name: 'Zig', cn: '锯齿', tagline: 'C 的现代替代品，没有隐藏控制流',
    what: 'Zig 的目标是「做 C 该有的样子」：没有隐式内存分配、没有宏、没有异常，所有控制流都看得见。它内置交叉编译，一个命令就能编译到任何平台。',
    whyStart: 'Zig 被越来越多底层项目采用（Bun 的运行时、部分数据库）。学它能让你理解「没有运行时、没有隐藏分配」的编程是什么样。',
    ext: 'main.zig',
    uses: [['系统编程', '替代 C 写底层组件。', ''], ['交叉编译', '一个 zig cc 就能编译到任意平台。', ''], ['游戏与图形', '部分引擎开始使用。', ''], ['WebAssembly', '编译体积小，启动快。', '']],
    who: [['Bun', 'JavaScript 运行时，用 Zig 写。'], ['Uber', '部分底层服务。'], ['TigerBeetle', '金融数据库。']],
    install: [['任意系统', '到 ziglang.org 下载压缩包解压，加入 PATH。zig version 验证。'], ['运行', 'zig run main.zig'], ['构建', 'zig build-exe main.zig']]
  }, {
    hello: 'const std = @import("std");\n\npub fn main() !void {\n    std.debug.print("Hello, World!\\n", .{});\n}',
    run: 'zig run main.zig',
    helloT: [
      ['const std = @import("std")', '引入标准库。const 是编译期常量。'],
      ['pub fn main() !void', '入口函数。!void 表示「可能返回错误，正常时不返回值」。'],
      ['std.debug.print', '打印到 stderr。第一个参数是格式串，第二个是参数元组。'],
      ['.{}', '空元组，表示「没有参数」。'],
      ['\\n', '换行必须自己写。']
    ],
    comment: '// 单行注释\n/// 文档注释\npub fn main() void {}',
    output: 'std.debug.print("你好，世界\\n", .{});\nstd.debug.print("{d}\\n", .{42});\nstd.debug.print("{d:.2}\\n", .{3.14159});',
    var: 'const name = "小明";\nvar age: u8 = 18;\nage += 1;\nstd.debug.print("{s} {d}\\n", .{ name, age });',
    varT: [
      ['const', '不可变。默认用它。'],
      ['var', '可变。要改才用。'],
      ['u8', '无符号 8 位整数。Zig 要明确位宽。'],
      [': u8 = 18', '声明类型 + 初值。'],
      ['{s} {d}', '格式符：s 字符串、d 十进制整数。']
    ],
    types: [['i32', '32 位有符号整数', '42', '默认整数'], ['u8', '8 位无符号', '255', '0-255'], ['f64', '双精度小数', '3.14', ''], ['bool', '布尔', 'true', ''], ['[]const u8', '只读字节切片', '"hi"', '字符串就是它'], ['?T', '可空类型', 'null', '可能没有值']],
    typeTrap: 'Zig 不做隐式类型转换。i32 和 u8 相加必须显式 @intCast。这是它防 bug 的核心设计。',
    cast: '@intCast(x) 转整数、@floatFromInt(x) 转小数、@intFromFloat(x) 转整数（截断）。',
    style: '静态类型，必须明确位宽。const / var 区分可变性。没有隐式转换。',
    op: 'const a: i32 = 10;\nconst b: i32 = 3;\nstd.debug.print("{d}\\n", .{a + b});\nstd.debug.print("{d}\\n", .{@divTrunc(a, b)});\nstd.debug.print("{d}\\n", .{@mod(a, b)});',
    ops: [['==', '相等', ''], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', '不是 &&'], ['or', '或', '不是 ||'], ['!', '非', '']],
    branch: 'const score: u8 = 85;\n\nif (score >= 90) {\n    std.debug.print("优秀\\n", .{});\n} else if (score >= 60) {\n    std.debug.print("及格\\n", .{});\n} else {\n    std.debug.print("不及格\\n", .{});\n}',
    loop: 'for (0..5) |i| {\n    std.debug.print("第 {d} 次\\n", .{i + 1});\n}',
    while: 'var count: u8 = 0;\nwhile (count < 3) : (count += 1) {\n    std.debug.print("count = {d}\\n", .{count});\n}',
    brk: 'for (1..100) |n| {\n    if (n * n > 50) {\n        std.debug.print("{d}\\n", .{n});\n        break;\n    }\n}',
    func: 'fn greet(name: []const u8) void {\n    std.debug.print("你好，{s}！\\n", .{name});\n}\n\npub fn main() void {\n    greet("小明");\n}',
    param: 'fn add(a: i32, b: i32) i32 {\n    return a + b;\n}',
    ret: 'fn divide(a: i32, b: i32) ?f64 {\n    if (b == 0) return null;\n    return @as(f64, @floatFromInt(a)) / @as(f64, @floatFromInt(b));\n}',
    array: 'var scores = [_]i32{ 90, 85, 78 };\nstd.debug.print("{d}\\n", .{scores[0]});\nstd.debug.print("{d}\\n", .{scores.len});\nfor (scores) |s| std.debug.print("{d}\\n", .{s});',
    dict: '// Zig 没有内置字典，用标准库的 HashMap\nvar map = std.StringHashMap(i32).init(allocator);\ndefer map.deinit();\ntry map.put("age", 18);\nif (map.get("age")) |v| std.debug.print("{d}\\n", .{v});',
    str: 'const name = "小明";\nstd.debug.print("{s} {d}\\n", .{ name, name.len });\n// Zig 的字符串是 []const u8（字节切片），不是 Unicode 字符序列',
    cls: 'const Dog = struct {\n    name: []const u8,\n    age: u8,\n\n    fn bark(self: Dog) void {\n        std.debug.print("{s} 在叫：汪汪！\\n", .{self.name});\n    }\n};\n\nconst d = Dog{ .name = "旺财", .age = 3 };\nd.bark();'
  });

  window.BGN.assembly = mk({
    id: 'assembly', name: 'Assembly', cn: '汇编', tagline: '和 CPU 直接对话的最后一道关口',
    what: '汇编是「机器指令的助记符」：每条汇编指令对应一条 CPU 指令。它没有变量、没有函数、没有类型，只有寄存器和内存地址。',
    whyStart: '学汇编不是为了日常写程序，而是为了「看懂程序到底在干什么」：函数调用怎么压栈、循环怎么跳、变量存在哪。学过之后，你对高级语言的理解会深一层。',
    ext: 'hello.asm',
    uses: [['逆向与安全', '分析恶意软件、破解、漏洞挖掘。', ''], ['驱动与内核', '启动代码、中断处理。', ''], ['极致性能', '关键循环手写优化。', ''], ['嵌入式', '资源极受限的单片机。', '']],
    who: [['操作系统启动', 'BIOS / UEFI 的启动代码。'], ['编译器后端', '所有编译器最终都生成汇编。'], ['游戏机模拟器', '需要精确模拟 CPU 指令。']],
    install: [['Linux', 'sudo apt install nasm，然后 nasm -f elf64 hello.asm && ld hello.o -o hello。'], ['Windows', '装 NASM，配合 MinGW 的 ld 链接。'], ['看汇编', '不用装：gcc -S main.c 就能把 C 代码编译成汇编看。']]
  }, {
    hello: 'section .data\n    msg db "Hello, World!", 0x0a\n    len equ $ - msg\n\nsection .text\n    global _start\n\n_start:\n    mov rax, 1        ; 系统调用号 1 = write\n    mov rdi, 1        ; 文件描述符 1 = stdout\n    mov rsi, msg      ; 缓冲区地址\n    mov rdx, len      ; 字节数\n    syscall\n\n    mov rax, 60       ; 系统调用号 60 = exit\n    xor rdi, rdi      ; 退出码 0\n    syscall',
    run: 'nasm -f elf64 hello.asm && ld hello.o -o hello && ./hello',
    helloT: [
      ['section .data', '数据段。这里定义的内容会存在可读写的内存里。'],
      ['msg db "Hello"', 'db 是 define byte，定义一串字节。"Hello" 后面跟 0x0a 是换行符。'],
      ['len equ $ - msg', 'equ 定义常量。$ 是当前位置，减去 msg 的地址就是长度。'],
      ['section .text', '代码段。指令写在这里。'],
      ['_start:', '标签，程序的入口。链接器从这里开始执行。'],
      ['mov rax, 1', '把 1 放进 rax 寄存器。系统调用号放 rax。'],
      ['syscall', '触发系统调用，进入内核。']
    ],
    comment: '; 分号是汇编的注释\n; 每一条指令对应一条 CPU 操作\nmov rax, 1',
    output: '; 输出一个字符\nmov rax, 1\nmov rdi, 1\nmov rsi, msg\nmov rdx, 1\nsyscall',
    var: 'section .bss\n    age resb 1      ; 预留 1 字节\n\nsection .data\n    name db "小明", 0\n\nsection .text\n    mov byte [age], 18   ; 把 18 写进 age 那块内存',
    varT: [
      ['section .bss', '未初始化数据段。resb 预留空间，不占文件体积。'],
      ['resb 1', 'reserve byte，预留 1 个字节。'],
      ['db "小明"', '定义字节串。UTF-8 下一个汉字占 3 字节。'],
      ['[age]', '方括号表示「取这个地址的内容」，不是地址本身。'],
      ['byte [age]', '明确操作 1 个字节。汇编必须指定宽度。']
    ],
    types: [['db', '1 字节', '0x41', 'define byte'], ['dw', '2 字节', '0x1234', 'define word'], ['dd', '4 字节', '0x12345678', 'define doubleword'], ['dq', '8 字节', '0x...', 'define quadword'], ['寄存器', 'CPU 内部存储', 'rax', '64 位；eax 是低 32 位'], ['内存地址', '指向内存的数', '[rax]', '方括号取值']],
    typeTrap: '写入内存必须指定宽度：mov [age], 18 汇编器不知道你要写几字节，会报错。要写 mov byte [age], 18。',
    cast: 'movsx（符号扩展）、movzx（零扩展）。比如 movzx eax, byte [age] 把 1 字节读进 4 字节寄存器。',
    style: '没有类型系统。只有「寄存器宽度」和「内存宽度」，全靠你自己记住哪块内存存的是什么。',
    op: 'mov rax, 10\nmov rbx, 3\nadd rax, rbx     ; rax = 13\nsub rax, rbx     ; rax = 10\nimul rax, rbx    ; rax = 30\n; 除法用 idiv，需要先清 rdx 再设置 rax',
    ops: [['cmp', '比较', '只设置标志位，不保存结果'], ['je / jne', '相等 / 不等跳转', '配合 cmp 用'], ['jg / jl', '大于 / 小于跳转', '有符号比较'], ['ja / jb', '高于 / 低于跳转', '无符号比较'], ['and / or / xor', '位运算', '也常用来做逻辑判断'], ['not', '按位取反', '']],
    branch: 'mov rax, 85\ncmp rax, 90\njge excellent        ; >= 90 跳到 excellent\ncmp rax, 60\njge pass             ; >= 60 跳到 pass\njmp fail\n\nexcellent:\n    ; 打印"优秀"\n    jmp end\npass:\n    ; 打印"及格"\n    jmp end\nfail:\n    ; 打印"不及格"\nend:',
    loop: 'mov rcx, 5          ; 循环 5 次\nloop_start:\n    ; 循环体\n    dec rcx\n    jnz loop_start      ; rcx 不为 0 就继续',
    while: 'mov rax, 0\nwhile_start:\n    cmp rax, 3\n    jge while_end\n    ; 循环体\n    inc rax\n    jmp while_start\nwhile_end:',
    func: '; 调用约定：前 6 个参数放 rdi, rsi, rdx, rcx, r8, r9\n; 返回值放 rax\ngreet:\n    ; 参数在 rdi（字符串地址）\n    ; ... 打印 ...\n    ret\n\n; 调用\nlea rdi, [msg]\ncall greet',
    array: 'section .data\n    scores dd 90, 85, 78, 95\n\nsection .text\n    mov ecx, 4          ; 元素个数\n    xor rbx, rbx        ; 下标\nloop_arr:\n    mov eax, [scores + rbx*4]\n    ; 处理 eax\n    inc rbx\n    cmp rbx, rcx\n    jl loop_arr',
    str: 'section .data\n    msg db "Hello", 0\n\nsection .text\n    lea rsi, [msg]      ; 取地址\n    xor rcx, rcx\nstrlen_loop:\n    cmp byte [rsi + rcx], 0\n    je strlen_done\n    inc rcx\n    jmp strlen_loop\nstrlen_done:\n    ; rcx 就是长度',
    cls: '; 汇编没有类。用「一块连续内存 + 约定好的偏移」模拟结构体\n; struct Dog { char name[32]; int age; }\n; name 在偏移 0，age 在偏移 32\n\nmov dword [dog + 32], 3    ; 设置 age = 3\nlea rdi, [dog]             ; 取结构体地址'
  });

  window.BGN.verilog = mk({
    id: 'verilog', name: 'Verilog', cn: '硬件描述语言', tagline: '不是写程序，是画电路',
    what: 'Verilog 描述的是「电路」而不是「步骤」：你写的是「这个信号等于那两个信号的与」，而不是「先算这个再算那个」。所有语句是并行执行的，这和软件语言根本不同。',
    whyStart: '芯片设计、FPGA 开发必须用它。学它能让你理解「并行」是什么——不是多线程那种并行，而是「真的同时发生」。',
    ext: 'hello.v',
    uses: [['芯片设计', 'CPU、GPU、各种 ASIC 的前端设计。', ''], ['FPGA 开发', '可编程硬件，用于原型验证、加速。', ''], ['硬件验证', '配合测试平台验证电路正确性。', ''], ['教学', '数字电路课程的标准工具。', '']],
    who: [['Intel / AMD', 'CPU 设计。'], ['NVIDIA', 'GPU 设计。'], ['华为海思', '各类芯片。']],
    install: [['仿真器', '装 Icarus Verilog（iverilog）+ GTKWave 看波形。Linux: sudo apt install iverilog gtkwave。'], ['运行', 'iverilog -o sim hello.v && vvp sim'], ['在线', 'edaplayground.com 可以直接在浏览器里仿真。']]
  }, {
    hello: 'module hello;\n  initial begin\n    $display("Hello, World!");\n    $finish;\n  end\nendmodule',
    run: 'iverilog -o sim hello.v && vvp sim',
    helloT: [
      ['module hello;', '定义一个模块。模块是 Verilog 的基本单位，相当于「一个电路块」。'],
      ['initial begin', 'initial 块在仿真开始时执行一次。只有测试代码才用它，真实电路不用。'],
      ['$display(...)', '打印，类似 printf。$ 开头的是系统任务。'],
      ['$finish', '结束仿真。不写会一直跑。'],
      ['endmodule', '模块结束。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\nmodule demo; endmodule',
    output: '$display("你好，世界");\n$display("年龄：%d", 18);\n$display("值：%b", 4\'b1010);',
    var: 'reg [7:0] age;      // 8 位寄存器\nwire flag;           // 线网，由别的信号驱动\ninteger i;           // 32 位整数，仿真用\n\ninitial begin\n  age = 8\'d18;\n  $display("age = %d", age);\nend',
    varT: [
      ['reg [7:0]', '寄存器类型，8 位宽。能在 always 块里赋值。'],
      ['wire', '线网。不能赋值，只能被驱动（连到某个输出）。'],
      ['[7:0]', '位宽，从第 7 位到第 0 位，共 8 位。'],
      ['8\'d18', '8 位十进制数 18。d 十进制、b 二进制、h 十六进制。'],
      ['integer', '32 位有符号整数，只用于仿真，不能综合成电路。']
    ],
    types: [['reg', '寄存器', 'reg [7:0] x', 'always 块内赋值'], ['wire', '线网', 'wire y', '连接用，不能赋值'], ['logic', '逻辑（SV）', 'logic y', 'SystemVerilog 统一了 reg 和 wire'], ['parameter', '参数常量', 'parameter N = 8', '编译期确定'], ['integer', '整数', 'integer i', '仿真用，不可综合']],
    typeTrap: 'reg 不等于「寄存器」硬件，wire 也不等于「导线」。它们只是「赋值方式的区别」：reg 在 always 里赋值，wire 用 assign 赋值。',
    cast: '位宽转换靠截断或拼接：{8\'h00, x} 拼成更宽的；x[3:0] 取低 4 位。没有自动类型转换。',
    style: '没有「执行顺序」的概念。assign 语句和 always 块是并行生效的，你描述的是「连接关系」，不是「步骤」。',
    op: 'assign sum = a + b;      // 加法器\nassign diff = a - b;\nassign prod = a * b;     // 乘法器（面积大）\nassign quot = a / b;     // 除法器（面积极大，慎用）\nassign rem = a % b;',
    ops: [['&', '按位与', ''], ['|', '按位或', ''], ['^', '按位异或', ''], ['~', '按位取反', ''], ['&&', '逻辑与', '结果为 1 位'], ['||', '逻辑或', ''], ['==', '相等', ''], ['!', '逻辑非', '']],
    branch: '// 用 always + if 描述组合逻辑\nalways @(*) begin\n  if (score >= 90)\n    grade = "A";\n  else if (score >= 60)\n    grade = "P";\n  else\n    grade = "F";\nend',
    loop: '// for 循环在 Verilog 里是「展开成多份电路」，不是「重复执行」\ngenvar i;\ngenerate\n  for (i = 0; i < 8; i = i + 1) begin : gen_bits\n    assign y[i] = a[i] & b[i];\n  end\nendgenerate',
    while: '// 综合工具通常不支持 while。仿真里可以用：\ninitial begin\n  i = 0;\n  while (i < 8) begin\n    $display("i = %0d", i);\n    i = i + 1;\n  end\nend',
    func: '// function 用于组合逻辑，必须有返回值\nfunction [7:0] add8;\n  input [7:0] a;\n  input [7:0] b;\n  begin\n    add8 = a + b;\n  end\nendfunction\n\nassign y = add8(x, z);',
    array: '// 存储器用二维数组表示\nreg [7:0] mem [0:255];   // 256 个 8 位单元\n\ninitial begin\n  mem[0] = 8\'d90;\n  $display("%d", mem[0]);\nend\n\n// 数组不能整体赋值，要逐个元素来',
    str: '// Verilog 没有字符串类型（只有仿真用的字符串字面量）\n$display("这是一段文字");\n// 字符串只在 $display 里有意义，不能做拼接、截取',
    cls: '// 没有类。用 module 封装「一组信号 + 行为」\nmodule counter #(parameter WIDTH = 8) (\n  input clk,\n  input rst,\n  output reg [WIDTH-1:0] q\n);\n  always @(posedge clk or posedge rst)\n    if (rst) q <= 0;\n    else q <= q + 1;\nendmodule'
  });

  window.BGN.fortran = mk({
    id: 'fortran', name: 'Fortran', cn: '公式翻译', tagline: '科学计算的老祖宗，今天仍在超算上跑',
    what: 'Fortran 是最早的高级语言（1957 年），专为数值计算设计。它的数组操作、复数支持、高性能编译器让它在气候模拟、流体力学、天文计算领域至今不可替代。',
    whyStart: '如果你想做科学计算、数值模拟，Fortran 的代码库里躺着几十年的积累。而且它的数组语法比 C 简洁得多，编译器优化也极强。',
    ext: 'hello.f90',
    uses: [['气候与气象', '全球气候模型大量使用 Fortran。', ''], ['流体力学', 'CFD 仿真。', ''], ['天体物理', '星系模拟、引力波计算。', ''], ['工程计算', '有限元分析。', '']],
    who: [['NASA', '科学计算代码。'], ['NOAA', '气象模型。'], ['CERN', '粒子物理数据处理。']],
    install: [['Linux', 'sudo apt install gfortran。'], ['Windows', '装 MinGW-w64 或 Intel oneAPI 的 Fortran 编译器。'], ['运行', 'gfortran hello.f90 -o hello && ./hello']]
  }, {
    hello: 'program hello\n    implicit none\n    print *, "Hello, World!"\nend program hello',
    run: 'gfortran hello.f90 -o hello && ./hello',
    helloT: [
      ['program hello', '程序单元开始，名字叫 hello。'],
      ['implicit none', '禁止隐式类型推断。必须写，否则拼错变量名不会报错。'],
      ['print *, ...', '打印。* 表示用默认格式。'],
      ['end program', '程序结束。']
    ],
    comment: '! 感叹号是注释\nprogram demo\n    implicit none\nend program',
    output: 'print *, "你好，世界"\nprint *, 42\nprint "(A,I3)", "年龄：", 18\nprint "(F6.2)", 3.14159',
    var: 'program demo\n    implicit none\n    character(len=20) :: name\n    integer :: age\n    real :: height\n\n    name = "小明"\n    age = 18\n    height = 1.75\n    print *, trim(name), age, height\nend program',
    varT: [
      ['implicit none', '必须写。它要求所有变量显式声明。'],
      ['character(len=20)', '字符串，固定长度 20。不够会补空格。'],
      ['integer', '整数。'],
      ['real', '单精度小数。要更高精度用 real(8) 或 double precision。'],
      ['::', '声明分隔符。左边是类型和属性，右边是变量名。']
    ],
    types: [['integer', '整数', '42', ''], ['real', '单精度小数', '3.14', ''], ['real(8)', '双精度', '3.14d0', ''], ['character(len=n)', '字符串', '"hi"', '定长'], ['logical', '布尔', '.true.', '用 .true. / .false.'], ['complex', '复数', '(1.0, 2.0)', '科学计算常用']],
    typeTrap: 'Fortran 的字符串是定长的：character(len=5) 存 "abc" 会变成 "abc  "（补两个空格）。比较时要 trim。',
    cast: 'int(x)、real(n)、char(i)。字符串转数字用 read(str, *) n。',
    style: '必须显式声明（配合 implicit none）。数组下标默认从 1 开始，这是 Fortran 的特色。',
    op: 'integer :: a, b\na = 10\nb = 3\nprint *, a + b\nprint *, a / b        ! 3，整数除法\nprint *, mod(a, b)    ! 1\nprint *, a ** b       ! 1000',
    ops: [['==', '相等', '写作 .eq. 也行'], ['/=', '不等', '写作 .ne.'], ['>', '大于', '.gt.'], ['<', '小于', '.lt.'], ['.and.', '且', ''], ['.or.', '或', ''], ['.not.', '非', '']],
    branch: 'integer :: score\nscore = 85\n\nif (score >= 90) then\n    print *, "优秀"\nelse if (score >= 60) then\n    print *, "及格"\nelse\n    print *, "不及格"\nend if',
    loop: 'integer :: i\n\ndo i = 1, 5\n    print *, "第", i, "次"\nend do',
    while: 'integer :: count\ncount = 0\ndo while (count < 3)\n    print *, "count =", count\n    count = count + 1\nend do',
    func: 'function add(a, b) result(r)\n    implicit none\n    integer, intent(in) :: a, b\n    integer :: r\n    r = a + b\nend function add\n\n! 调用\nprint *, add(3, 4)',
    array: 'integer :: scores(3)\nscores = [90, 85, 78]\nprint *, scores(1)        ! 90，下标从 1 开始\nprint *, size(scores)\n\n! 整体运算：所有元素同时加 5\nscores = scores + 5\nprint *, scores',
    str: 'character(len=20) :: name\nname = "小明"\nprint *, len_trim(name)     ! 实际长度\nprint *, trim(name)         ! 去掉尾部空格\nprint *, adjustl(name)      ! 去掉左空格',
    cls: 'type :: Dog\n    character(len=20) :: name\n    integer :: age\nend type Dog\n\ncontains\n\nsubroutine bark(d)\n    type(Dog), intent(in) :: d\n    print *, trim(d%name), " 在叫：汪汪！"\nend subroutine bark'
  });

  window.BGN.nim = mk({
    id: 'nim', name: 'Nim', cn: '尼姆', tagline: '像 Python 一样好写，像 C 一样快',
    what: 'Nim 语法接近 Python（缩进、简洁），但编译成 C 再编译成机器码，运行速度和 C 一个量级。它有强大的宏系统和静态类型检查。',
    whyStart: '如果你喜欢 Python 的写法但嫌它慢，Nim 是一个很有意思的选择。它的宏系统能让你在编译期生成代码，做 DSL 特别方便。',
    ext: 'main.nim',
    uses: [['命令行工具', '编译成单文件，启动快。', ''], ['游戏开发', '有 nim-lang 的 gamedev 库。', ''], ['Web 后端', 'Jester 框架。', ''], ['嵌入式', '可以编译到 C，再交叉编译。', '']],
    who: [['Status', '以太坊的桌面客户端。'], ['Nim 社区', '编译器本身就是 Nim 写的。'], ['部分区块链项目', '性能与开发效率兼顾。']],
    install: [['任意系统', '到 nim-lang.org 下载，或用 choosenim 安装。'], ['验证', 'nim --version'], ['运行', 'nim c -r main.nim']]
  }, {
    hello: 'echo "Hello, World!"',
    run: 'nim c -r main.nim',
    helloT: [
      ['echo', '打印并换行。是内置的命令。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['没有分号', 'Nim 不需要分号，一行一句。'],
      ['没有 main', '顶层代码就是程序入口。'],
      ['类型推断', 'echo 能接受任意类型。']
    ],
    comment: '# 单行注释\n#[ 多行注释 ]#\necho "hi"',
    output: 'echo "你好，世界"\necho 42\necho "年龄：", 18\necho formatFloat(3.14159, ffDecimal, 2)',
    var: 'let name = "小明"\nvar age = 18\nage += 1\nconst PI = 3.14\necho name, " ", age',
    varT: [
      ['let', '不可变变量。'],
      ['var', '可变变量。'],
      ['const', '编译期常量。'],
      ['= "小明"', '赋初值，类型自动推断。'],
      ['也可以写', 'let name: string = "小明"']
    ],
    types: [['int', '整数', '42', ''], ['float', '小数', '3.14', ''], ['string', '字符串', '"hi"', ''], ['bool', '布尔', 'true', ''], ['seq', '序列（动态数组）', '@[1,2]', ''], ['tuple', '元组', '(1, "a")', '']],
    typeTrap: 'Nim 不会隐式转换：int 和 float 相加要显式 float(x)。字符串和数字也不能直接拼，要用 & 或 fmt。',
    cast: 'int(3.9)、float(5)、$42（转字符串，$ 是 to-string 运算符）、parseInt("10")。',
    style: '静态类型 + 类型推断。let / var 区分可变性。缩进表示代码块。',
    op: 'let a = 10\nlet b = 3\necho a + b\necho a div b      # 3，整除用 div\necho a mod b      # 1\necho a ^ b        # 1000',
    ops: [['==', '相等', ''], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', ''], ['or', '或', ''], ['not', '非', '']],
    branch: 'let score = 85\n\nif score >= 90:\n  echo "优秀"\nelif score >= 60:\n  echo "及格"\nelse:\n  echo "不及格"',
    loop: 'for i in 0 ..< 5:\n  echo "第 ", i + 1, " 次"',
    while: 'var count = 0\nwhile count < 3:\n  echo "count = ", count\n  inc count',
    func: 'proc greet(name: string) =\n  echo "你好，", name, "！"\n\ngreet("小明")',
    param: 'proc add(a, b: int): int =\n  a + b\n\necho add(3, 4)',
    ret: 'proc divide(a, b: int): float =\n  if b == 0: return 0.0\n  a.float / b.float',
    array: 'var scores = @[90, 85, 78]\necho scores[0]\necho scores.len\nscores.add(95)\nfor s in scores:\n  echo s',
    dict: 'import std/tables\n\nvar student = {"name": "小明", "age": "18"}.toTable\necho student["name"]\nstudent["score"] = "92"',
    str: 'let name = "小明"\nlet greeting = "你好，" & name & "！"\necho greeting.len\necho greeting.toUpperAscii',
    cls: 'type Dog = object\n  name: string\n  age: int\n\nproc bark(d: Dog) =\n  echo d.name, " 在叫：汪汪！"\n\nlet d = Dog(name: "旺财", age: 3)\nbark(d)'
  });

  window.BGN.elixir = mk({
    id: 'elixir', name: 'Elixir', cn: '灵药', tagline: '跑在 Erlang 虚拟机上，天生高可用',
    what: 'Elixir 语法像 Ruby，底层是 Erlang 的 BEAM 虚拟机。它天生支持「百万级并发进程」和「热更新」——这是电信级系统要求的能力。',
    whyStart: '做实时通信（聊天、推送）、高并发服务时，Elixir 的 Actor 模型比多线程简单得多。凤凰框架（Phoenix）能轻松支撑两百万并发连接。',
    ext: 'hello.exs',
    uses: [['实时通信', 'Phoenix Channels 支撑百万级 WebSocket。', ''], ['高可用服务', '一个进程崩了不影响其它进程。', ''], ['分布式系统', '节点间通信是语言内置的。', ''], ['IoT', 'Nerves 框架做嵌入式。', '']],
    who: [['Discord', '早期用 Elixir 支撑海量并发。'], ['Pinterest', '通知系统。'], ['WhatsApp', '用 Erlang（同虚拟机）支撑 9 亿用户。']],
    install: [['macOS', 'brew install elixir'], ['Linux', 'sudo apt install elixir'], ['运行', 'elixir hello.exs']]
  }, {
    hello: 'IO.puts("Hello, World!")',
    run: 'elixir hello.exs',
    helloT: [
      ['IO.puts', 'IO 模块的 puts 函数。Elixir 用点号调用模块函数。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['没有分号', 'Elixir 不需要分号。'],
      ['括号可省', '函数调用可以省略括号：IO.puts "hi" 也合法。'],
      ['脚本文件', '.exs 是脚本，直接跑；.ex 是编译文件。']
    ],
    comment: '# 单行注释\n# 没有多行注释，用 @moduledoc 写文档\nIO.puts("hi")',
    output: 'IO.puts("你好，世界")\nIO.puts(42)\nIO.puts("年龄：#{18}")\nIO.puts(:io_lib.format("~.2f", [3.14159]))',
    var: 'name = "小明"\nage = 18\nname = "小红"      # 这是「重新绑定」，不是修改\ntypeof = :atom\nIO.puts("#{name} #{age}")',
    varT: [
      ['name =', '绑定。Elixir 里变量是不可变的，「重新赋值」其实是新建一个绑定。'],
      ['age = 18', '类型自动推断。'],
      ['#{...}', '字符串插值。'],
      [':atom', '原子（atom），以冒号开头的常量，常作标签用。'],
      ['没有 var / let', '直接写名字 = 值。']
    ],
    types: [['integer', '整数', '42', '任意精度'], ['float', '小数', '3.14', ''], ['string', '字符串', '"hi"', 'UTF-8'], ['atom', '原子', ':ok', '常量标签'], ['list', '链表', '[1,2]', ''], ['map', '映射', '%{a: 1}', '键值对']],
    typeTrap: 'Elixir 的字符串（双引号）和字符列表（单引号）是不同类型。\'abc\' 是整数列表 [97,98,99]，不是字符串。',
    cast: 'String.to_integer("10")、Integer.to_string(42)、String.to_float("3.14")。转换失败会抛异常。',
    style: '动态类型，变量不可变（重新绑定即新建）。一切皆表达式，if 也返回值。',
    op: 'a = 10\nb = 3\nIO.puts(a + b)\nIO.puts(div(a, b))      # 3，整除是函数\nIO.puts(rem(a, b))      # 1\nIO.puts(a ** b)',
    ops: [['==', '相等', '1 == 1.0 为真'], ['===', '严格相等', '1 === 1.0 为假'], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', '要求左边是布尔'], ['or', '或', ''], ['not', '非', '']],
    branch: 'score = 85\n\ncond do\n  score >= 90 -> IO.puts("优秀")\n  score >= 60 -> IO.puts("及格")\n  true -> IO.puts("不及格")\nend',
    loop: '# Elixir 没有传统 for 循环，用递归或 Enum\nEnum.each(0..4, fn i ->\n  IO.puts("第 #{i + 1} 次")\nend)\n\n# 或者 for 推导式（返回列表）\nfor i <- 0..4 do\n  IO.puts(i)\nend',
    while: '# 没有 while。用递归：\ndefmodule Counter do\n  def loop(0), do: :ok\n  def loop(n) do\n    IO.puts("count = #{n - 1}")\n    loop(n - 1)\n  end\nend',
    func: 'defmodule Greeter do\n  def greet(name) do\n    IO.puts("你好，#{name}！")\n  end\nend\n\nGreeter.greet("小明")',
    param: 'defmodule Math do\n  def add(a, b), do: a + b\n  def power(base, exp \\\\ 2), do: base ** exp\nend\n\nIO.puts(Math.add(3, 4))\nIO.puts(Math.power(5))',
    ret: 'defmodule Div do\n  def divide(_a, 0), do: {:error, "除数不能为零"}\n  def divide(a, b), do: {:ok, a / b}\nend\n\nIO.inspect(Div.divide(10, 2))',
    array: 'scores = [90, 85, 78]\nIO.puts(hd(scores))          # 第一个元素\nIO.puts(length(scores))\nscores = scores ++ [95]      # 追加（返回新列表）\nEnum.each(scores, &IO.puts/1)',
    dict: 'student = %{name: "小明", age: 18, score: 92}\nIO.puts(student.name)\nstudent = %{student | age: 19}\nIO.puts(Map.get(student, :phone, "未填"))\n\nEnum.each(student, fn {k, v} -> IO.puts("#{k} = #{v}") end)',
    str: 'name = "小明"\ngreeting = "你好，#{name}！"\nIO.puts(String.length(greeting))\nIO.puts(String.upcase(greeting))\nIO.puts(String.replace(greeting, "小明", "小红"))',
    cls: 'defmodule Dog do\n  defstruct name: "", age: 0\n\n  def bark(%Dog{name: n}) do\n    IO.puts("#{n} 在叫：汪汪！")\n  end\nend\n\nd = %Dog{name: "旺财", age: 3}\nDog.bark(d)'
  });

  window.BGN.scala = mk({
    id: 'scala', name: 'Scala', cn: '可扩展语言', tagline: '函数式 + 面向对象，跑在 JVM 上',
    what: 'Scala 把函数式编程和面向对象揉在一起：一切皆对象，函数也是一等公民。它有极强的类型系统，是大数据处理（Spark、Kafka）的主力语言。',
    whyStart: '要做大数据，Spark 的 API 就是 Scala。而且 Scala 能让你真正学会「函数式思维」：不可变、无副作用、用组合代替循环。',
    ext: 'Main.scala',
    uses: [['大数据', 'Spark、Kafka、Flink 都以 Scala 为主要语言。', ''], ['高并发服务', 'Akka 的 Actor 模型。', ''], ['金融系统', '类型安全 + JVM 生态。', ''], ['函数式编程', '学习 FP 的实战语言。', '']],
    who: [['Twitter', '部分核心服务从 Ruby 迁移到 Scala。'], ['Netflix', '推荐系统。'], ['Databricks', 'Spark 的母公司。']],
    install: [['任意系统', '装 coursier，然后 cs install scala。或用 sbt 管理项目。'], ['运行', 'scala Main.scala'], ['IDE', 'IntelliJ IDEA + Scala 插件。']]
  }, {
    hello: 'object Main extends App {\n  println("Hello, World!")\n}',
    run: 'scala Main.scala',
    helloT: [
      ['object Main', '定义单例对象。Scala 没有 static，用 object 代替。'],
      ['extends App', '继承 App 特质，里面的代码直接当主程序执行。'],
      ['{}', '对象体。'],
      ['println(...)', '打印并换行，来自 Predef。'],
      ['不需要 main 方法', 'extends App 帮你写好了。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\nobject Main extends App { println("hi") }',
    output: 'println("你好，世界")\nprintln(42)\nprintln(s"年龄：${18}")\nprintln(f"${3.14159}%.2f")',
    var: 'val name = "小明"    // 不可变\nvar age = 18           // 可变\nval (a, b) = (1, 2)    // 解构\nprintln(s"$name $age")',
    varT: [
      ['val', '不可变值。优先用它。'],
      ['var', '可变变量。尽量少用。'],
      ['val (a, b) = (1, 2)', '模式解构，一次声明两个。'],
      ['s"..."', '字符串插值，$name 或 ${表达式}。'],
      ['类型推断', '大部分时候不用写类型，需要时写 val x: Int = 5。']
    ],
    types: [['Int', '整数', '42', ''], ['Double', '小数', '3.14', ''], ['String', '字符串', '"hi"', ''], ['Boolean', '布尔', 'true', ''], ['List', '不可变列表', 'List(1,2)', ''], ['Option', '可能没有值', 'Some(1) / None', '替代 null']],
    typeTrap: 'Scala 很少用 null，用 Option[T]：Some(值) 或 None。取值要 getOrElse 或模式匹配，编译器会提醒你处理 None。',
    cast: 'toInt、toDouble、toString。注意 "abc".toInt 会抛 NumberFormatException，用 toIntOption 更安全。',
    style: '静态类型 + 强推断。val / var 区分可变性。推荐「尽量用 val，不用 var」。',
    op: 'val a = 10\nval b = 3\nprintln(a + b)\nprintln(a / b)        // 3，整数除法\nprintln(a % b)\nprintln(math.pow(a, b))',
    ops: [['==', '相等', '等价于 equals'], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', '短路'], ['||', '或', '短路'], ['!', '非', '']],
    branch: 'val score = 85\n\nif (score >= 90) {\n  println("优秀")\n} else if (score >= 60) {\n  println("及格")\n} else {\n  println("不及格")\n}',
    grade: 'val score = 78\nval grade = score match {\n  case s if s >= 90 => "A"\n  case s if s >= 80 => "B"\n  case s if s >= 70 => "C"\n  case s if s >= 60 => "D"\n  case _ => "F"\n}\nprintln(grade)',
    loop: 'for (i <- 0 until 5) {\n  println(s"第 ${i + 1} 次")\n}\n\n(0 until 5).foreach(i => println(i))',
    while: 'var count = 0\nwhile (count < 3) {\n  println(s"count = $count")\n  count += 1\n}',
    func: 'def greet(name: String): Unit = {\n  println(s"你好，$name！")\n}\n\ngreet("小明")',
    param: 'def add(a: Int, b: Int): Int = a + b\n\ndef power(base: Double, exp: Int = 2): Double = math.pow(base, exp)\n\nprintln(add(3, 4))\nprintln(power(5))',
    ret: 'def divide(a: Int, b: Int): Option[Double] =\n  if (b == 0) None else Some(a.toDouble / b)',
    array: 'val scores = List(90, 85, 78)\nprintln(scores(0))\nprintln(scores.length)\n\nval more = scores :+ 95     // 追加，返回新列表\nmore.foreach(println)',
    dict: 'val student = Map("name" -> "小明", "age" -> "18")\nprintln(student("name"))\nprintln(student.getOrElse("phone", "未填"))\n\nstudent.foreach { case (k, v) => println(s"$k = $v") }',
    iter: 'val scores = List(90, 85, 78, 95)\nprintln(scores.sum.toDouble / scores.length)\nprintln(scores.max)\nval passed = scores.filter(_ >= 80)\nval doubled = scores.map(_ * 2)',
    str: 'val name = "小明"\nval greeting = s"你好，$name！"\nprintln(greeting.length)\nprintln(greeting.toUpperCase)',
    cls: 'class Dog(val name: String, val age: Int) {\n  def bark(): Unit = println(s"$name 在叫：汪汪！")\n}\n\nval d = new Dog("旺财", 3)\nd.bark()\nprintln(d.name)'
  });

  window.BGN.haskell = mk({
    id: 'haskell', name: 'Haskell', cn: '哈斯凯尔', tagline: '纯函数式，类型系统能帮你证明程序正确',
    what: 'Haskell 是纯函数式语言：函数没有副作用，变量不可变，所有「做事」都通过「求值」完成。它的类型系统极强，能在编译期排除大量错误。',
    whyStart: '学 Haskell 不是为了找工作，而是为了换一种思维方式：用「组合」而不是「步骤」来思考。学过之后，你写任何语言的代码都会更干净。',
    ext: 'Main.hs',
    uses: [['编译器与工具', 'Pandoc、ShellCheck 都是 Haskell 写的。', ''], ['金融建模', '用类型保证计算正确。', ''], ['区块链', 'Cardano 的智能合约语言。', ''], ['教学与研究', '函数式编程的标杆。', '']],
    who: [['Meta', '部分反作弊系统的过滤语言。'], ['GitHub', '语义代码分析的部分组件。'], ['Standard Chartered', '金融建模。']],
    install: [['任意系统', '装 GHCup：curl --proto "=https" --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh。'], ['运行', 'runghc Main.hs'], ['交互', 'ghci 进入 REPL，可以边试边学。']]
  }, {
    hello: 'main :: IO ()\nmain = putStrLn "Hello, World!"',
    run: 'runghc Main.hs',
    helloT: [
      ['main :: IO ()', '类型签名：main 是一个 IO 动作，执行后不返回有用值。'],
      ['main =', '定义 main。Haskell 用 = 定义，不是赋值。'],
      ['putStrLn', '打印并换行，返回一个 IO 动作。'],
      ['"Hello, World!"', '字符串（本质是 Char 的列表）。'],
      ['没有括号和分号', '函数应用用空格：putStrLn "x"，不是 putStrLn("x")。']
    ],
    comment: '-- 单行注释\n{- 多行\n   注释 -}\nmain = putStrLn "hi"',
    output: 'main = do\n  putStrLn "你好，世界"\n  print 42\n  print (3.14159 :: Double)',
    var: 'main = do\n  let name = "小明"\n      age = 18\n  putStrLn ("你好，" ++ name)\n  print (age + 1)',
    varT: [
      ['let name = ...', '在 do 块里定义局部绑定。'],
      ['age = 18', '同一 let 里可以定义多个，对齐即可。'],
      ['++', '字符串（列表）拼接。'],
      ['不可变', 'Haskell 的变量一旦绑定就不能改。想「改」就创建新值。'],
      ['没有 var', '只有 let / where 绑定。']
    ],
    types: [['Int', '有界整数', '42', ''], ['Integer', '任意精度整数', '42', ''], ['Double', '双精度小数', '3.14', ''], ['String', '字符串', '"hi"', '= [Char]'], ['Bool', '布尔', 'True', '首字母大写'], ['Maybe a', '可能没有值', 'Just 1 / Nothing', '替代 null']],
    typeTrap: 'String 就是 [Char]（字符列表），所以字符串能用所有列表函数。但也因此 "abc" ++ [\'d\'] 合法，容易混。',
    cast: 'fromIntegral 把整数转小数，show 转字符串，read "42" :: Int 从字符串解析。',
    style: '静态类型 + 强推断。纯函数，没有副作用。所有 IO 都要显式标记成 IO 类型。',
    op: 'main = do\n  let a = 10\n      b = 3 :: Int\n  print (a + b)\n  print (a `div` b)     -- 3\n  print (a `mod` b)     -- 1\n  print (a ^ b)',
    ops: [['==', '相等', ''], ['/=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', ''], ['||', '或', ''], ['not', '非', '是函数不是运算符']],
    branch: 'grade :: Int -> String\ngrade score\n  | score >= 90 = "优秀"\n  | score >= 60 = "及格"\n  | otherwise   = "不及格"\n\nmain = putStrLn (grade 85)',
    loop: '-- Haskell 没有循环，用递归或 map / fold\nmain = do\n  mapM_ (\\i -> print i) [0..4]\n\n-- 递归写法\ncountdown :: Int -> IO ()\ncountdown 0 = return ()\ncountdown n = do\n  print n\n  countdown (n - 1)',
    while: '-- 没有 while。用递归表达「重复直到条件不成立」\nloop :: Int -> IO ()\nloop n\n  | n >= 3 = return ()\n  | otherwise = do\n      print n\n      loop (n + 1)',
    func: 'greet :: String -> IO ()\ngreet name = putStrLn ("你好，" ++ name ++ "！")\n\nmain = do\n  greet "小明"\n  greet "小红"',
    param: 'add :: Int -> Int -> Int\nadd a b = a + b\n\npower :: Double -> Int -> Double\npower base exp = base ^ exp\n\nmain = print (add 3 4)',
    ret: 'divide :: Int -> Int -> Maybe Double\ndivide _ 0 = Nothing\ndivide a b = Just (fromIntegral a / fromIntegral b)',
    array: 'main = do\n  let scores = [90, 85, 78]\n  print (head scores)          -- 第一个\n  print (length scores)\n  print (scores ++ [95])       -- 追加，返回新列表\n  mapM_ print scores',
    dict: 'import qualified Data.Map as M\n\nmain = do\n  let student = M.fromList [("name", "小明"), ("age", "18")]\n  print (M.lookup "name" student)\n  print (M.findWithDefault "未填" "phone" student)',
    iter: 'main = do\n  let scores = [90, 85, 78, 95]\n  print (sum scores `div` length scores)\n  print (maximum scores)\n  print (filter (>= 80) scores)\n  print (map (* 2) scores)',
    str: 'main = do\n  let name = "小明"\n      greeting = "你好，" ++ name ++ "！"\n  print (length greeting)\n  putStrLn (map toUpper greeting)',
    cls: 'data Dog = Dog\n  { name :: String\n  , age  :: Int\n  }\n\nbark :: Dog -> IO ()\nbark d = putStrLn (name d ++ " 在叫：汪汪！")\n\nmain = bark (Dog "旺财" 3)'
  });

  window.BGN.clojure = mk({
    id: 'clojure', name: 'Clojure', cn: '克洛朱尔', tagline: 'JVM 上的 Lisp，数据即代码',
    what: 'Clojure 是 Lisp 方言：代码就是数据结构（括号组成的列表），所以程序可以「生成程序」。它强调不可变数据、函数式编程，跑在 JVM 上能直接用 Java 库。',
    whyStart: '想体会「 homoiconicity 」（代码即数据）和真正的函数式思维，Clojure 是最实用的选择。它在并发处理和数据转换上非常优雅。',
    ext: 'hello.clj',
    uses: [['数据处理', 'REPL 驱动的数据探索。', ''], ['并发服务', '不可变数据天然线程安全。', ''], ['金融系统', '部分交易系统使用。', ''], ['DSL 开发', '宏系统适合做领域语言。', '']],
    who: [['Walmart', '部分价格系统。'], ['Nubank', '金融科技的核心部分。'], ['CircleCI', '早期实现。']],
    install: [['任意系统', '装 Clojure CLI：到 clojure.org 按指引安装。'], ['运行', 'clojure hello.clj'], ['REPL', 'clojure 直接进入交互环境。']]
  }, {
    hello: '(println "Hello, World!")',
    run: 'clojure hello.clj',
    helloT: [
      ['(', '左括号，表示「调用函数」或「一个列表」。'],
      ['println', '函数名放在最前面。Lisp 的规则是「第一个元素是函数，其余是参数」。'],
      ['"Hello, World!"', '字符串参数。'],
      [')', '右括号结束。'],
      ['前缀表示法', '不是 println("x")，而是 (println "x")。']
    ],
    comment: ';; 两个分号是注释\n(comment "整块注释")\n(println "hi")',
    output: '(println "你好，世界")\n(println 42)\n(println (str "年龄：" 18))\n(println (format "%.2f" 3.14159))',
    var: '(def name "小明")\n(def age 18)\n(let [x 1\n      y 2]\n  (println (+ x y)))',
    varT: [
      ['def', '定义全局绑定。'],
      ['let [...]', '定义局部绑定，只在 let 体内有效。'],
      ['[x 1 y 2]', '绑定向量，两两配对：名字 值。'],
      ['不可变', '所有绑定都不可变。想「改」就创建新值。'],
      ['命名', '用连字符：my-name，不是 myName 或 my_name。']
    ],
    types: [['long', '整数', '42', ''], ['double', '小数', '3.14', ''], ['string', '字符串', '"hi"', ''], ['keyword', '关键字', ':name', '类似枚举值'], ['vector', '向量', '[1 2 3]', '随机访问快'], ['map', '映射', '{:a 1}', '键值对']],
    typeTrap: 'Clojure 用空格分隔，不用逗号（逗号被当成空白）。[1, 2, 3] 合法但没必要，习惯写 [1 2 3]。',
    cast: '(int 3.9)、(double 5)、(str 42)、(Integer/parseInt "10")。',
    style: '动态类型，不可变数据，前缀表达式。用括号决定一切。',
    op: '(+ 10 3)      ; 13\n(- 10 3)      ; 7\n(* 10 3)      ; 30\n(quot 10 3)   ; 3，整除\n(rem 10 3)    ; 1，取余\n(Math/pow 10 3)',
    ops: [['=', '相等', '(= 1 1) 得 true'], ['not=', '不等', ''], ['>', '大于', '(> 3 1)'], ['<', '小于', ''], ['and', '且', ''], ['or', '或', ''], ['not', '非', '']],
    branch: '(def score 85)\n\n(cond\n  (>= score 90) (println "优秀")\n  (>= score 60) (println "及格")\n  :else         (println "不及格"))',
    loop: '(doseq [i (range 5)]\n  (println "第" (inc i) "次"))\n\n;; 或者\n(dotimes [i 5]\n  (println i))',
    while: '(def count (atom 0))\n(while (< @count 3)\n  (println "count =" @count)\n  (swap! count inc))',
    func: '(defn greet [name]\n  (println (str "你好，" name "！")))\n\n(greet "小明")',
    param: '(defn add [a b] (+ a b))\n(defn power\n  ([base] (power base 2))\n  ([base exp] (Math/pow base exp)))\n\n(println (add 3 4))',
    ret: '(defn divide [a b]\n  (if (zero? b)\n    nil\n    (/ (double a) b)))',
    array: '(def scores [90 85 78])\n(println (first scores))\n(println (count scores))\n(println (conj scores 95))     ; 追加，返回新向量\n(doseq [s scores] (println s))',
    dict: '(def student {:name "小明" :age 18 :score 92})\n(println (:name student))\n(println (get student :phone "未填"))\n(println (assoc student :age 19))\n\n(doseq [[k v] student] (println k "=" v))',
    iter: '(def scores [90 85 78 95])\n(println (/ (reduce + scores) (count scores)))\n(println (apply max scores))\n(println (filter #(>= % 80) scores))\n(println (map #(* 2 %) scores))',
    str: '(def name "小明")\n(def greeting (str "你好，" name "！"))\n(println (count greeting))\n(println (clojure.string/upper-case greeting))',
    cls: '(defrecord Dog [name age])\n\n(defn bark [d]\n  (println (:name d) "在叫：汪汪！"))\n\n(def d (->Dog "旺财" 3))\n(bark d)'
  });

  window.BGN.ocaml = mk({
    id: 'ocaml', name: 'OCaml', cn: 'Objective Caml', tagline: '函数式 + 强类型，编译器界的宠儿',
    what: 'OCaml 是函数式语言，但有可变状态和面向对象，实用性强。它的类型推断极其强大（几乎不用写类型），模式匹配和代数数据类型非常好用。',
    whyStart: '想学「编译器怎么写」「定理证明」，OCaml 是主流选择。Rust 的很多设计（模式匹配、Option）都能看到它的影子。',
    ext: 'hello.ml',
    uses: [['编译器与语言工具', 'Rust 编译器早期用 OCaml 写，Coq 证明助手。', ''], ['金融交易', 'Jane Street 全线使用。', ''], ['静态分析', 'Facebook 的 Infer、Flow。', ''], ['教学', '函数式编程课程常用。', '']],
    who: [['Jane Street', '全球顶级量化交易公司，全线 OCaml。'], ['Facebook', 'Infer 静态分析工具。'], ['Bloomberg', '部分系统。']],
    install: [['任意系统', '装 opam：到 opam.ocaml.org 按指引安装，然后 opam init。'], ['运行', 'ocaml hello.ml'], ['交互', 'ocaml 进入 REPL。']]
  }, {
    hello: 'print_endline "Hello, World!"',
    run: 'ocaml hello.ml',
    helloT: [
      ['print_endline', '打印并换行。是函数，不是语句。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['没有分号结尾', '顶层表达式不需要分号。'],
      ['函数应用', '用空格：print_endline "x"，不是 print_endline("x")。'],
      ['双分号 ;;', '在 REPL 里表示「求值这一句」，脚本文件里通常不用。']
    ],
    comment: '(* 这是注释，可以嵌套 (* 这样 *) *)\nprint_endline "hi"',
    output: 'print_endline "你好，世界";;\nprint_int 42;;\nprint_newline ();;\nPrintf.printf "%.2f\\n" 3.14159;;',
    var: 'let name = "小明"\nlet age = 18\nlet () = Printf.printf "%s %d\\n" name age',
    varT: [
      ['let name =', '绑定。不可变。'],
      ['age = 18', '类型自动推断。'],
      ['let () = ...', '在脚本顶层执行一个有副作用的表达式。'],
      ['不可变', '要用可变变量得写 let mutable x = ref 0。'],
      ['命名', '小写字母或下划线开头，不能有连字符。']
    ],
    types: [['int', '整数', '42', ''], ['float', '小数', '3.14', '字面量必须带点'], ['string', '字符串', '"hi"', ''], ['bool', '布尔', 'true', ''], ['list', '链表', '[1; 2]', '用分号分隔'], ['option', '可能没有', 'Some 1', 'None 表示没有']],
    typeTrap: 'OCaml 的 + 只能加整数，小数要用 +.。1 + 1.0 直接类型错误。这是它严格类型的一个体现。',
    cast: 'int_of_float 3.9 得 3，float_of_int 5 得 5.0，string_of_int 42，int_of_string "10"。',
    style: '静态类型 + 极强推断（几乎不用写类型）。默认不可变。一切皆表达式。',
    op: 'let a = 10\nlet b = 3\nlet () =\n  Printf.printf "%d\\n" (a + b);\n  Printf.printf "%d\\n" (a / b);\n  Printf.printf "%d\\n" (a mod b)',
    ops: [['=', '相等', '结构相等'], ['<>', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', ''], ['||', '或', ''], ['not', '非', '']],
    branch: 'let score = 85\n\nlet () =\n  if score >= 90 then print_endline "优秀"\n  else if score >= 60 then print_endline "及格"\n  else print_endline "不及格"',
    loop: 'let () =\n  for i = 0 to 4 do\n    Printf.printf "第 %d 次\\n" (i + 1)\n  done',
    while: 'let () =\n  let count = ref 0 in\n  while !count < 3 do\n    Printf.printf "count = %d\\n" !count;\n    incr count\n  done',
    func: 'let greet name =\n  Printf.printf "你好，%s！\\n" name\n\nlet () =\n  greet "小明";\n  greet "小红"',
    param: 'let add a b = a + b\nlet power ?(exp = 2) base = base ** float_of_int exp\n\nlet () = Printf.printf "%d\\n" (add 3 4)',
    ret: 'let divide a b =\n  if b = 0 then None\n  else Some (float_of_int a /. float_of_int b)',
    array: 'let scores = [90; 85; 78]\n\nlet () =\n  Printf.printf "%d\\n" (List.hd scores);\n  Printf.printf "%d\\n" (List.length scores);\n  List.iter (Printf.printf "%d\\n") scores',
    dict: 'module SMap = Map.Make(String)\n\nlet student = SMap.(empty |> add "name" "小明" |> add "age" "18")\n\nlet () =\n  match SMap.find_opt "name" student with\n  | Some v -> print_endline v\n  | None -> print_endline "未填"',
    iter: 'let scores = [90; 85; 78; 95]\n\nlet () =\n  let total = List.fold_left (+) 0 scores in\n  Printf.printf "平均 %d\\n" (total / List.length scores);\n  List.iter (Printf.printf "%d\\n") (List.filter (fun s -> s >= 80) scores)',
    str: 'let name = "小明"\nlet greeting = "你好，" ^ name ^ "！"\n\nlet () =\n  Printf.printf "%d\\n" (String.length greeting);\n  print_endline (String.uppercase_ascii greeting)',
    cls: 'class dog name age = object\n  method name = name\n  method age = age\n  method bark = Printf.printf "%s 在叫：汪汪！\\n" name\nend\n\nlet () =\n  let d = new dog "旺财" 3 in\n  d#bark'
  });
})();

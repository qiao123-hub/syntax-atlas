/* SYNTAX · L1 语法档案展开器（第 3 批：C / C++ / C# / Go / Rust） */
(function () {
  'use strict';
  window.BGN = window.BGN || {};
  if (!window.BGN.mk) return;
  var mk = window.BGN.mk;

  /* ---------- C ---------- */
  window.BGN.c = mk({
    id: 'c', name: 'C', cn: 'C 语言', tagline: '所有现代语言的老祖宗，贴着硬件写',
    what: 'C 是一门「贴着硬件」的语言：内存要自己申请、自己释放，数组不检查越界，指针直接指向地址。它不保护你，但也因此极快、极可控。',
    whyStart: '操作系统、数据库、编译器、嵌入式设备，底层几乎全是 C。学 C 不是为了找工作，而是为了理解「程序在机器上到底怎么跑」——学过 C，再看别的语言就都是「它替你做了什么」。',
    ext: 'hello.c',
    uses: [
      ['操作系统内核', 'Linux、Windows 内核的大部分代码是 C。', '直接管理内存和硬件。'],
      ['嵌入式与单片机', '家电、汽车、传感器里的固件。', '资源受限，只有 C 跑得动。'],
      ['数据库与编译器', 'SQLite、Redis、CPython 解释器都是 C 写的。', '性能关键路径。'],
      ['高性能库', '图像处理、加密算法、音视频编解码的底层库。', '被其它语言调用。']
    ],
    who: [
      ['Linux', '内核主体由 C 编写。'],
      ['SQLite', '全球装机量最大的数据库，纯 C。'],
      ['Redis', '内存数据库核心用 C。']
    ],
    install: [
      ['Windows', '装 MinGW-w64 或 MSYS2，或者直接装 Visual Studio 的「C++ 桌面开发」工作负载。装完 gcc --version 验证。'],
      ['macOS', '装 Xcode Command Line Tools：终端执行 xcode-select --install，自带 clang。'],
      ['Linux', 'sudo apt install build-essential（Ubuntu），自带 gcc。']
    ]
  }, {
    hello: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, World!\\n");\n    return 0;\n}',
    run: 'gcc hello.c -o hello && ./hello',
    helloT: [
      ['#include <stdio.h>', '引入标准输入输出库。printf 就定义在里面，不引入就没法用。'],
      ['int main(void)', '程序入口。操作系统从这里开始执行。int 表示返回一个整数给系统。'],
      ['{ }', '函数体。C 里所有代码块都用花括号。'],
      ['printf("...")', '格式化打印。f 是 formatted 的意思。'],
      ['\\n', '换行符。C 不会自动换行，必须自己写。'],
      ['return 0;', '返回 0 表示「正常结束」。非 0 表示出错。']
    ],
    comment: '// 单行注释\n/* 多行注释\n   可以写好几行 */\nint main(void) { return 0; }',
    output: 'printf("你好，世界\\n");\nprintf("%d\\n", 42);\nprintf("年龄：%d\\n", 18);\nprintf("%.2f\\n", 3.14159);',
    var: 'int age = 18;\nfloat height = 1.75;\nchar grade = \'A\';\nprintf("%d %f %c\\n", age, height, grade);',
    varT: [
      ['int age', '声明一个整数变量。C 必须先声明类型。'],
      ['float height', '单精度小数。要更精确用 double。'],
      ['char grade', '单个字符，用单引号。'],
      ['= 18', '赋初值。'],
      ['printf 的格式符', '%d 整数、%f 小数、%c 字符、%s 字符串。类型必须和变量对上，否则输出乱码。']
    ],
    types: [
      ['int', '整数', '42', '通常 32 位。'],
      ['long', '长整数', '42L', '至少 32 位，64 位系统上通常 64 位。'],
      ['float', '单精度小数', '3.14f', '精度低，字面量要加 f。'],
      ['double', '双精度小数', '3.14', '默认小数类型，精度高。'],
      ['char', '字符', '\'A\'', '本质是一个小整数（ASCII 码）。'],
      ['void', '无类型', '—', '表示「没有」，用于函数返回值。']
    ],
    typeTrap: 'C 不会检查类型匹配。printf("%d", 3.14) 不会报错，只会输出一个莫名其妙的整数——因为浮点的二进制被当成整数解读了。',
    cast: 'int x = (int) 3.9; 强转截断成 3。字符串转数字用 atoi("10") 或 strtol，数字转字符串用 sprintf。',
    style: '必须先声明类型，变量在函数开头集中声明（C89）或就地声明（C99 起）。类型一旦定了不能改。',
    op: 'int a = 10, b = 3;\nprintf("%d\\n", a + b);\nprintf("%d\\n", a - b);\nprintf("%d\\n", a * b);\nprintf("%d\\n", a / b);   /* 3，整数除法 */\nprintf("%d\\n", a % b);   /* 1 */',
    ops: [
      ['==', '等于', '返回 1 或 0，没有真正的布尔类型'],
      ['!=', '不等于', '同上'],
      ['>', '大于', '数值比较'],
      ['<', '小于', '数值比较'],
      ['&&', '且', '两边都非 0 才为 1，会短路'],
      ['||', '或', '一边非 0 就为 1，会短路'],
      ['!', '非', '0 变 1，非 0 变 0']
    ],
    branch: 'int score = 85;\n\nif (score >= 90) {\n    printf("优秀\\n");\n} else if (score >= 60) {\n    printf("及格\\n");\n} else {\n    printf("不及格\\n");\n}',
    grade: 'int score = 78;\nif (score >= 90) printf("A\\n");\nelse if (score >= 80) printf("B\\n");\nelse if (score >= 70) printf("C\\n");\nelse if (score >= 60) printf("D\\n");\nelse printf("F\\n");',
    nest: 'int is_member = 1;\nint amount = 120;\n\nif (is_member) {\n    if (amount >= 100) printf("打八折\\n");\n    else printf("打九折\\n");\n} else {\n    printf("不打折\\n");\n}',
    leap: 'int year = 2024;\nif ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)\n    printf("%d 是闰年\\n", year);\nelse\n    printf("%d 不是闰年\\n", year);',
    ternary: 'int age = 20;\nprintf("%s\\n", age >= 18 ? "成年" : "未成年");',
    priorityTrap: 'C 里赋值也是表达式，if (x = 5) 是合法的，会把 5 赋给 x 然后当条件（永远为真）。这是经典 bug，编译器的警告一定要看。',
    loop: 'for (int i = 0; i < 5; i++) {\n    printf("第 %d 次\\n", i + 1);\n}',
    loopT: [
      ['for', '循环关键字。'],
      ['int i = 0', '初始化。C99 起可以在这里声明变量。'],
      ['i < 5', '继续条件。'],
      ['i++', '每轮结束 i 加 1。'],
      ['{ }', '循环体。只有一句时可以省略花括号，但建议永远写。']
    ],
    while: 'int count = 0;\nwhile (count < 3) {\n    printf("count = %d\\n", count);\n    count++;\n}',
    brk: 'for (int n = 1; n < 100; n++) {\n    if (n * n > 50) {\n        printf("第一个平方超过 50 的数是 %d\\n", n);\n        break;\n    }\n}',
    nested: 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        printf("%d×%d=%d  ", j, i, i * j);\n    }\n    printf("\\n");\n}',
    loopTrap: '数组长度用 sizeof(arr)/sizeof(arr[0]) 算，但对指针用这个会算错。把数组传给函数后，长度信息就丢了，必须额外传一个 len。',
    func: 'void greet(char *name) {\n    printf("你好，%s！\\n", name);\n}\n\nint main(void) {\n    greet("小明");\n    greet("小红");\n    return 0;\n}',
    funcT: [
      ['void', '返回类型。void 表示不返回。'],
      ['greet', '函数名。'],
      ['char *name', '参数类型必须写。char * 表示「字符串」。'],
      ['{ }', '函数体。'],
      ['greet("小明")', '调用。C 里函数必须先声明或定义才能用。']
    ],
    param: 'int add(int a, int b) {\n    return a + b;\n}\n\ndouble power(double base, int exp) {\n    double r = 1;\n    for (int i = 0; i < exp; i++) r *= base;\n    return r;\n}',
    ret: 'double divide(int a, int b, int *ok) {\n    if (b == 0) { *ok = 0; return 0; }\n    *ok = 1;\n    return (double) a / b;\n}',
    scope: '函数内声明的变量是局部的，函数结束就销毁。C 没有闭包，也不能在函数里定义函数。想在函数间共享数据，用参数、返回值或全局变量。',
    lambda: '/* C 没有 lambda。需要「把函数当参数传」时用函数指针： */\nint square(int x) { return x * x; }\nint apply(int (*f)(int), int v) { return f(v); }\n\nprintf("%d\\n", apply(square, 5));',
    array: 'int scores[3] = {90, 85, 78};\nprintf("%d\\n", scores[0]);\nprintf("%d\\n", scores[2]);\n\nfor (int i = 0; i < 3; i++) {\n    printf("%d\\n", scores[i]);\n}',
    arrayT: [
      ['int scores[3]', '声明一个能装 3 个整数的数组。长度必须写，且之后不能改。'],
      ['{90, 85, 78}', '初始化。'],
      ['scores[0]', '下标从 0 开始，到 2 结束。'],
      ['越界', 'C 不检查越界。scores[100] 不会报错，会读到别的内存，或者直接崩溃。'],
      ['没有长度属性', '必须自己记住长度，或者用 sizeof 算（只在同作用域有效）。']
    ],
    list: 'int scores[5] = {90, 85, 78};\nint len = 3;\n\n/* 手动维护长度，末尾追加 */\nscores[len] = 95;\nlen++;\n\nfor (int i = 0; i < len; i++) printf("%d ", scores[i]);\nprintf("\\n");',
    dict: '/* C 没有内置字典。最简单的做法是两个平行数组： */\nchar *keys[3] = {"name", "age", "score"};\nint vals[3] = {0, 18, 92};\n\nfor (int i = 0; i < 3; i++) {\n    printf("%s = %d\\n", keys[i], vals[i]);\n}\n/* 真实项目会用哈希表库，或自己实现 */',
    iter: 'int scores[4] = {90, 85, 78, 95};\nint max = scores[0], sum = 0;\nfor (int i = 0; i < 4; i++) {\n    if (scores[i] > max) max = scores[i];\n    sum += scores[i];\n}\nprintf("最高 %d，平均 %.2f\\n", max, (double) sum / 4);',
    arrayTrap: 'C 的数组不检查越界，这是最常见的安全漏洞来源（缓冲区溢出）。写循环时一定确认下标小于长度。',
    str: 'char name[] = "小明";\nchar greeting[64];\n\nsprintf(greeting, "你好，%s！", name);\nprintf("%s\\n", greeting);\nprintf("长度：%zu\\n", strlen(greeting));',
    slice: 'char s[] = "hello";\n\nprintf("%c\\n", s[0]);\n\n/* 取前 3 个字符：手动复制 */\nchar sub[4];\nstrncpy(sub, s, 3);\nsub[3] = \'\\0\';   /* 必须手动补结束符 */\nprintf("%s\\n", sub);',
    format: 'char name[] = "小明";\nint age = 18;\nprintf("%s今年%d岁\\n", name, age);\nprintf("%08.2f\\n", 3.14159);   /* 00003.14 */\nprintf("%-10s|\\n", "左对齐");',
    split: '/* C 没有 split。用 strtok 按分隔符切： */\nchar line[] = "苹果,香蕉,橘子";\nchar *tok = strtok(line, ",");\nwhile (tok != NULL) {\n    printf("%s\\n", tok);\n    tok = strtok(NULL, ",");\n}',
    io: '#include <stdio.h>\n\nint main(void) {\n    char name[64];\n    int age;\n\n    printf("请输入名字：");\n    scanf("%63s", name);\n    printf("请输入年龄：");\n    scanf("%d", &age);\n\n    printf("你好，%s，你明年 %d 岁\\n", name, age + 1);\n    return 0;\n}',
    read: 'FILE *f = fopen("notes.txt", "r");\nif (f == NULL) {\n    printf("打不开文件\\n");\n    return 1;\n}\n\nchar line[256];\nwhile (fgets(line, sizeof(line), f) != NULL) {\n    printf("%s", line);\n}\nfclose(f);',
    write: 'FILE *f = fopen("output.txt", "w");\nif (f == NULL) return 1;\nfprintf(f, "第一行\\n");\nfprintf(f, "第二行\\n");\nfclose(f);\n\n/* 追加用 "a" 模式 */',
    args: 'int main(int argc, char *argv[]) {\n    printf("参数个数：%d\\n", argc);\n    for (int i = 0; i < argc; i++) {\n        printf("参数 %d：%s\\n", i, argv[i]);\n    }\n    return 0;\n}',
    err: '/* C 没有异常，靠返回值表示错误： */\nFILE *f = fopen("nope.txt", "r");\nif (f == NULL) {\n    perror("打开文件失败");\n    return 1;\n}\n\nint x;\nif (scanf("%d", &x) != 1) {\n    fprintf(stderr, "输入的不是数字\\n");\n    return 1;\n}',
    raise: '/* C 用返回错误码 + 输出到 stderr 表示失败： */\nint set_age(int age) {\n    if (age < 0) {\n        fprintf(stderr, "年龄不能是负数，收到 %d\\n", age);\n        return -1;\n    }\n    return age;\n}',
    finally: '/* C 没有 finally，靠 goto cleanup 统一清理： */\nFILE *f = fopen("a.txt", "r");\nif (!f) goto done;\n/* ... 使用 f ... */\ndone:\nif (f) fclose(f);',
    errTrap: 'C 不检查返回值是最常见的 bug 来源。malloc 可能返回 NULL，fopen 可能失败，scanf 可能没读到——每一个都必须检查。',
    cls: '/* C 没有类。用 struct 打包数据 + 一组操作它的函数： */\ntypedef struct {\n    char name[32];\n    int age;\n} Dog;\n\nvoid dog_bark(Dog *d) {\n    printf("%s 在叫：汪汪！\\n", d->name);\n}\n\nint main(void) {\n    Dog d = {"旺财", 3};\n    dog_bark(&d);\n    return 0;\n}',
    clsT: [
      ['typedef struct', '定义结构体。它只能装数据，不能装函数。'],
      ['char name[32]', '字段，长度必须写死。'],
      ['Dog d = {"旺财", 3}', '创建并初始化。'],
      ['dog_bark(&d)', '把结构体的地址传进去（用指针避免复制整个结构）。'],
      ['d->name', '通过指针访问字段，等价于 (*d).name。']
    ],
    init: 'typedef struct {\n    char owner[32];\n    double balance;\n} Account;\n\nvoid account_deposit(Account *a, double amount) {\n    if (amount <= 0) {\n        fprintf(stderr, "金额必须大于 0\\n");\n        return;\n    }\n    a->balance += amount;\n}',
    inherit: '/* C 没有继承。用「结构体嵌套」模拟： */\ntypedef struct { char name[32]; } Animal;\ntypedef struct { Animal base; int lives; } Cat;\n\n/* 想用多态就得手写函数指针表，这是 C 写大型程序的难点 */'
  });

  /* ---------- C++ ---------- */
  window.BGN.cpp = mk({
    id: 'cpp', name: 'C++', cn: 'C 加加', tagline: 'C 的速度，加上对象、模板和 STL',
    what: 'C++ 在 C 的基础上加了类、模板、异常、标准库容器。它既能像 C 一样贴近硬件，也能像高级语言一样组织大型程序。代价是语法极其复杂，学习曲线陡。',
    whyStart: '游戏引擎、浏览器、高频交易、图像处理，性能要求极致的地方都是 C++。学它你能同时理解「底层怎么跑」和「大型程序怎么组织」。',
    ext: 'hello.cpp',
    uses: [
      ['游戏引擎', 'Unreal Engine、Unity 的底层都是 C++。', '性能决定一切。'],
      ['浏览器', 'Chrome 的 Blink 渲染引擎。', '每秒要处理上亿次操作。'],
      ['高频交易', '延迟要求微秒级的系统。', '不容许垃圾回收的停顿。'],
      ['图像与音视频', 'OpenCV、FFmpeg 的核心。', '大量数值计算。']
    ],
    who: [
      ['Unreal Engine', '主流 3A 游戏引擎。'],
      ['Google Chrome', '渲染与 V8 引擎的部分模块。'],
      ['Adobe', 'Photoshop、Premiere 的核心。']
    ],
    install: [
      ['Windows', '装 Visual Studio 的「C++ 桌面开发」工作负载，或 MSYS2 + g++。'],
      ['macOS', 'xcode-select --install，自带 clang++。'],
      ['Linux', 'sudo apt install g++（Ubuntu）。']
    ]
  }, {
    hello: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!" << std::endl;\n    return 0;\n}',
    run: 'g++ hello.cpp -o hello && ./hello',
    helloT: [
      ['#include <iostream>', '引入输入输出流库。cout 定义在里面。'],
      ['int main()', '程序入口。'],
      ['std::cout', '标准输出流。std 是命名空间，cout 是「控制台输出」。'],
      ['<<', '流插入运算符。把右边的内容「送进」输出流。可以连着写。'],
      ['std::endl', '换行并刷新缓冲区。也可以用 "\\n"，但 endl 会强制刷新。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\nint main() { return 0; }',
    output: 'std::cout << "你好，世界" << std::endl;\nstd::cout << 42 << std::endl;\nstd::cout << "年龄：" << 18 << std::endl;',
    var: 'int age = 18;\ndouble height = 1.75;\nstd::string name = "小明";\nauto score = 92;   // 自动推断为 int\nstd::cout << name << " " << age << std::endl;',
    varT: [
      ['int age', '声明整数。C++ 是静态类型。'],
      ['std::string', '字符串类型，比 C 的 char* 安全得多。需要 #include <string>。'],
      ['auto score', '让编译器自动推断类型。初学建议还是写清楚类型。'],
      ['= 18', '赋初值。'],
      ['std::cout <<', '输出。']
    ],
    types: [
      ['int', '整数', '42', '通常 32 位。'],
      ['double', '双精度小数', '3.14', '默认小数类型。'],
      ['bool', '布尔', 'true', '真正的布尔类型，不是 C 的整数。'],
      ['char', '字符', '\'A\'', '单引号，一个字节。'],
      ['std::string', '字符串', '"hi"', '标准库类型，自动管理内存。'],
      ['auto', '自动推断', 'auto x = 5', '由初值推断，不是「任意类型」。']
    ],
    typeTrap: 'int 和 unsigned 混用比较会出怪事：-1 > 0u 为真，因为 -1 被转成了巨大的无符号数。编译器的 -Wsign-compare 警告要看。',
    cast: 'static_cast<double>(x) 是推荐的写法。C 风格的 (double)x 也能用但不推荐。字符串转数字用 std::stoi。',
    style: '静态类型，必须声明。C++11 起可以用 auto 让编译器推断，但公开接口建议写明类型。',
    op: 'int a = 10, b = 3;\nstd::cout << a + b << std::endl;   // 13\nstd::cout << a / b << std::endl;   // 3，整数除法\nstd::cout << a % b << std::endl;   // 1\nstd::cout << std::pow(a, b) << std::endl;  // 1000',
    ops: [
      ['==', '等于', '比较值'],
      ['!=', '不等于', '比较值'],
      ['>', '大于', '数值比较'],
      ['<', '小于', '数值比较'],
      ['&&', '且', '短路求值'],
      ['||', '或', '短路求值'],
      ['!', '非', '取反']
    ],
    branch: 'int score = 85;\n\nif (score >= 90) {\n    std::cout << "优秀" << std::endl;\n} else if (score >= 60) {\n    std::cout << "及格" << std::endl;\n} else {\n    std::cout << "不及格" << std::endl;\n}',
    grade: 'int score = 78;\nif (score >= 90) std::cout << "A\\n";\nelse if (score >= 80) std::cout << "B\\n";\nelse if (score >= 70) std::cout << "C\\n";\nelse if (score >= 60) std::cout << "D\\n";\nelse std::cout << "F\\n";',
    nest: 'bool isMember = true;\nint amount = 120;\nif (isMember) {\n    std::cout << (amount >= 100 ? "打八折" : "打九折") << std::endl;\n} else {\n    std::cout << "不打折" << std::endl;\n}',
    leap: 'int year = 2024;\nif ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)\n    std::cout << year << " 是闰年\\n";\nelse\n    std::cout << year << " 不是闰年\\n";',
    ternary: 'int age = 20;\nstd::string status = age >= 18 ? "成年" : "未成年";',
    priorityTrap: 'C++ 里 << 的优先级比 == 高，cout << a == b 会编译不过。想输出比较结果要加括号：cout << (a == b)。',
    loop: 'for (int i = 0; i < 5; i++) {\n    std::cout << "第 " << i + 1 << " 次\\n";\n}',
    while: 'int count = 0;\nwhile (count < 3) {\n    std::cout << "count = " << count << "\\n";\n    count++;\n}',
    brk: 'for (int n = 1; n < 100; n++) {\n    if (n * n > 50) {\n        std::cout << "第一个平方超过 50 的数是 " << n << "\\n";\n        break;\n    }\n}',
    nested: 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++)\n        std::cout << j << "×" << i << "=" << i * j << "  ";\n    std::cout << "\\n";\n}',
    loopTrap: '遍历 vector 时用 size() 返回的是无符号数，写成 for (int i = 0; i < v.size(); i++) 会有符号比较警告。用 size_t 或范围 for。',
    func: 'void greet(const std::string &name) {\n    std::cout << "你好，" << name << "！\\n";\n}\n\nint main() {\n    greet("小明");\n    greet("小红");\n    return 0;\n}',
    funcT: [
      ['void', '不返回值。'],
      ['const std::string &name', 'const 表示不改它，& 表示「引用传递」——不复制字符串，效率高。'],
      ['{ }', '函数体。'],
      ['greet("小明")', '调用。'],
      ['必须先声明', '函数要写在调用之前，或者在前面写一行声明。']
    ],
    param: 'int add(int a, int b) { return a + b; }\n\ndouble power(double base, int exp = 2) {\n    double r = 1;\n    for (int i = 0; i < exp; i++) r *= base;\n    return r;\n}',
    ret: 'std::optional<double> divide(int a, int b) {\n    if (b == 0) return std::nullopt;\n    return static_cast<double>(a) / b;\n}',
    scope: '块作用域：{} 内声明的变量出了块就销毁。C++ 还有「析构函数」——对象离开作用域时自动调用，这是 RAII 的基础，也是 C++ 最强大的特性之一。',
    lambda: 'auto square = [](int x) { return x * x; };\nstd::cout << square(5) << "\\n";\n\nstd::vector<int> nums = {3, 1, 4, 1, 5};\nstd::sort(nums.begin(), nums.end(), [](int a, int b) { return a > b; });',
    array: '#include <vector>\n\nstd::vector<int> scores = {90, 85, 78};\nstd::cout << scores[0] << "\\n";\nstd::cout << scores.size() << "\\n";\n\nscores.push_back(95);\nfor (int s : scores) std::cout << s << "\\n";',
    arrayT: [
      ['std::vector<int>', '动态数组。长度可变，自动管理内存。'],
      ['{90, 85, 78}', '初始化列表。'],
      ['scores[0]', '下标访问，不检查越界。要检查用 .at(0)，越界抛异常。'],
      ['.size()', '元素个数，是方法要加括号。'],
      ['for (int s : scores)', '范围 for，遍历每个元素。']
    ],
    list: 'std::vector<std::string> names = {"小明", "小红"};\nnames.push_back("小刚");\nnames.erase(names.begin());\nfor (const auto &n : names) std::cout << n << "\\n";',
    dict: '#include <map>\n#include <unordered_map>\n\nstd::map<std::string, int> student;\nstudent["age"] = 18;\nstudent["score"] = 92;\n\nfor (const auto &kv : student)\n    std::cout << kv.first << " = " << kv.second << "\\n";',
    iter: '#include <numeric>\n\nstd::vector<int> scores = {90, 85, 78, 95};\nint total = std::accumulate(scores.begin(), scores.end(), 0);\nstd::cout << "平均：" << (double) total / scores.size() << "\\n";\nstd::cout << "最高：" << *std::max_element(scores.begin(), scores.end()) << "\\n";',
    arrayTrap: 'vector 的 operator[] 不检查越界，at() 才检查。另外 push_back 可能触发扩容，此时之前保存的迭代器和指针全部失效。',
    str: '#include <string>\n\nstd::string name = "小明";\nstd::string greeting = "你好，" + name + "！";\nstd::cout << greeting.size() << "\\n";\nstd::cout << greeting.substr(0, 3) << "\\n";',
    slice: 'std::string s = "C++编程";\nstd::cout << s[0] << "\\n";\nstd::cout << s.substr(0, 3) << "\\n";\nstd::cout << s.substr(3) << "\\n";\nstd::reverse(s.begin(), s.end());',
    format: '#include <iomanip>\n\nstd::cout << std::fixed << std::setprecision(2) << 3.14159 << "\\n";\nstd::cout << std::setw(10) << std::left << "左" << "|\\n";\nstd::cout << std::setfill(\'0\') << std::setw(5) << 42 << "\\n";',
    split: '/* C++ 没有内置 split，用 stringstream： */\n#include <sstream>\n\nstd::string line = "苹果,香蕉,橘子";\nstd::stringstream ss(line);\nstd::string item;\nwhile (std::getline(ss, item, \',\')) {\n    std::cout << item << "\\n";\n}',
    io: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    int age;\n    std::cout << "请输入名字：";\n    std::cin >> name;\n    std::cout << "请输入年龄：";\n    std::cin >> age;\n    std::cout << "你好，" << name << "，你明年 " << age + 1 << " 岁\\n";\n    return 0;\n}',
    read: '#include <fstream>\n#include <string>\n\nstd::ifstream f("notes.txt");\nif (!f) { std::cerr << "打不开文件\\n"; return 1; }\n\nstd::string line;\nwhile (std::getline(f, line)) {\n    std::cout << line << "\\n";\n}',
    write: '#include <fstream>\n\nstd::ofstream f("output.txt");\nf << "第一行\\n" << "第二行\\n";\nf.close();\n\n/* 追加：std::ofstream f("output.txt", std::ios::app); */',
    args: 'int main(int argc, char *argv[]) {\n    std::cout << "参数个数：" << argc << "\\n";\n    for (int i = 0; i < argc; i++)\n        std::cout << i << "：" << argv[i] << "\\n";\n    return 0;\n}',
    err: '#include <stdexcept>\n#include <iostream>\n#include <string>\n\nint main() {\n    try {\n        int n = std::stoi("abc");\n        std::cout << n << "\\n";\n    } catch (const std::invalid_argument &e) {\n        std::cout << "不是合法数字：" << e.what() << "\\n";\n    } catch (const std::exception &e) {\n        std::cout << "其它错误：" << e.what() << "\\n";\n    }\n}',
    raise: 'int set_age(int age) {\n    if (age < 0)\n        throw std::invalid_argument("年龄不能是负数，收到 " + std::to_string(age));\n    return age;\n}',
    finally: '/* C++ 没有 finally，用 RAII：对象的析构函数自动执行清理 */\n{\n    std::ofstream f("a.txt");\n    f << "写点东西";\n}   // 离开作用域，f 自动关闭，哪怕中途抛异常',
    errTrap: '捕获异常要按「引用」捕（catch (const std::exception &e)），按值捕会复制对象，还可能「切片」丢失子类信息。',
    cls: '#include <string>\n\nclass Dog {\npublic:\n    Dog(const std::string &name, int age) : name_(name), age_(age) {}\n\n    void bark() const {\n        std::cout << name_ << " 在叫：汪汪！\\n";\n    }\n\nprivate:\n    std::string name_;\n    int age_;\n};',
    clsT: [
      ['class Dog', '定义类。默认成员是 private。'],
      ['public:', '访问控制。public 外面能访问，private 只能内部访问。'],
      ['Dog(...) : name_(name)', '构造函数 + 初始化列表。比在函数体里赋值更高效。'],
      ['const 结尾', '表示这个方法不修改对象。'],
      ['private:', '私有成员，外部访问会编译报错。这是真正的封装。']
    ],
    init: 'class BankAccount {\npublic:\n    BankAccount(std::string owner, double balance = 0)\n        : owner_(std::move(owner)), balance_(balance) {}\n\n    double deposit(double amount) {\n        if (amount <= 0) throw std::invalid_argument("金额必须大于 0");\n        balance_ += amount;\n        return balance_;\n    }\n\nprivate:\n    std::string owner_;\n    double balance_;\n};',
    inherit: 'class Animal {\npublic:\n    explicit Animal(std::string name) : name_(std::move(name)) {}\n    virtual std::string speak() const { return "……"; }\n    virtual ~Animal() = default;\nprotected:\n    std::string name_;\n};\n\nclass Cat : public Animal {\npublic:\n    using Animal::Animal;\n    std::string speak() const override { return name_ + "：喵"; }\n};'
  });

  /* ---------- C# ---------- */
  window.BGN.csharp = mk({
    id: 'csharp', name: 'C#', cn: 'C Sharp', tagline: '微软出品，语法优雅，.NET 生态的主力',
    what: 'C# 是一门现代、强类型、面向对象的语言。它吸收了 Java 的严谨，又加了很多便利语法（属性、LINQ、async/await）。主要跑在 .NET 平台上，也能跨平台。',
    whyStart: 'C# 的语法比 Java 舒服，工具链（Visual Studio）极其强大。它在游戏（Unity）、桌面（WPF）、Web 后端（ASP.NET Core）三个方向都很能打。',
    ext: 'Program.cs',
    uses: [
      ['Unity 游戏开发', 'Unity 引擎的脚本语言就是 C#。', '独立游戏最常见的组合。'],
      ['企业后端', 'ASP.NET Core 性能在主流框架里名列前茅。', '微软技术栈的首选。'],
      ['桌面应用', 'WPF、WinForms、MAUI 写 Windows 桌面程序。', '企业内工具大量使用。'],
      ['云服务', 'Azure 的一等公民语言。', '和微软云深度集成。']
    ],
    who: [
      ['Microsoft', 'C# 的创造者，大量产品用它开发。'],
      ['Unity', '全球最流行的游戏引擎之一。'],
      ['Stack Overflow', '网站后端基于 ASP.NET。']
    ],
    install: [
      ['Windows', '下载 Visual Studio 2022 社区版，勾选「.NET 桌面开发」。或只装 SDK：dotnet-sdk。'],
      ['macOS / Linux', '下载 .NET SDK，装完 dotnet --version 验证。'],
      ['最小验证', 'dotnet new console -o demo && cd demo && dotnet run']
    ]
  }, {
    hello: 'Console.WriteLine("Hello, World!");',
    run: 'dotnet run',
    helloT: [
      ['Console', '控制台类，来自 System 命名空间。'],
      ['.WriteLine(...)', '打印并换行。Write 则不换行。'],
      ['"Hello, World!"', '字符串，双引号。'],
      [';', '语句结束，必须写。'],
      ['顶级语句', '.NET 6 起允许不写 Main 方法，直接写这一行就能跑。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\n/// <summary>XML 文档注释，编辑器会显示</summary>\nConsole.WriteLine("hi");',
    output: 'Console.WriteLine("你好，世界");\nConsole.WriteLine(42);\nConsole.WriteLine($"年龄：{18}");\nConsole.WriteLine("{0} 和 {1}", "A", "B");',
    var: 'string name = "小明";\nint age = 18;\nvar score = 92;   // 自动推断为 int\nConsole.WriteLine($"{name} {age} {score}");',
    varT: [
      ['string name', '声明字符串。string 是 String 的别名。'],
      ['int age', '声明整数。'],
      ['var score', '让编译器推断类型。推断出来还是 int，不是「任意类型」。'],
      ['$"..."', '字符串插值，花括号里直接写变量。最常用。']
    ],
    types: [
      ['int', '整数', '42', '32 位。'],
      ['long', '长整数', '42L', '64 位。'],
      ['double', '小数', '3.14', '双精度。'],
      ['decimal', '高精度小数', '3.14m', '金额计算必须用它，避免浮点误差。'],
      ['bool', '布尔', 'true', '只有 true / false。'],
      ['string', '字符串', '"hi"', '不可变引用类型。']
    ],
    typeTrap: '金额别用 double，0.1 + 0.2 != 0.3。用 decimal（字面量加 m）。这是金融系统的铁律。',
    cast: 'int x = (int)3.9; 强转截断。int.Parse("10") 转数字，失败抛异常；int.TryParse 失败返回 false 更安全。',
    style: '静态类型，必须声明或 var 推断。类型不能改。支持可空类型 int? 表示「可能是 null」。',
    op: 'int a = 10, b = 3;\nConsole.WriteLine(a + b);\nConsole.WriteLine(a / b);   // 3，整数除法\nConsole.WriteLine(a % b);   // 1\nConsole.WriteLine(Math.Pow(a, b));',
    ops: [
      ['==', '等于', '值类型比值，字符串比内容'],
      ['!=', '不等于', '同上'],
      ['>', '大于', '数值比较'],
      ['<', '小于', '数值比较'],
      ['&&', '且', '短路'],
      ['||', '或', '短路'],
      ['??', '空合并', '左边是 null 时取右边'],
      ['?.', '空条件', '左边是 null 时不继续，返回 null']
    ],
    branch: 'int score = 85;\n\nif (score >= 90)\n{\n    Console.WriteLine("优秀");\n}\nelse if (score >= 60)\n{\n    Console.WriteLine("及格");\n}\nelse\n{\n    Console.WriteLine("不及格");\n}',
    grade: 'int score = 78;\nstring grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";\nConsole.WriteLine(grade);',
    nest: 'bool isMember = true;\nint amount = 120;\nif (isMember)\n{\n    Console.WriteLine(amount >= 100 ? "打八折" : "打九折");\n}\nelse\n{\n    Console.WriteLine("不打折");\n}',
    leap: 'int year = 2024;\nif ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)\n    Console.WriteLine($"{year} 是闰年");\nelse\n    Console.WriteLine($"{year} 不是闰年");',
    ternary: 'int age = 20;\nstring status = age >= 18 ? "成年" : "未成年";',
    priorityTrap: '?? 和 ?: 混用要加括号，否则编译器会报「意图不明确」。',
    loop: 'for (int i = 0; i < 5; i++)\n{\n    Console.WriteLine($"第 {i + 1} 次");\n}',
    while: 'int count = 0;\nwhile (count < 3)\n{\n    Console.WriteLine($"count = {count}");\n    count++;\n}',
    brk: 'for (int n = 1; n < 100; n++)\n{\n    if (n * n > 50)\n    {\n        Console.WriteLine($"第一个平方超过 50 的数是 {n}");\n        break;\n    }\n}',
    nested: 'for (int i = 1; i <= 3; i++)\n{\n    for (int j = 1; j <= i; j++)\n        Console.Write($"{j}×{i}={i * j}  ");\n    Console.WriteLine();\n}',
    loopTrap: 'foreach 遍历集合时不能修改集合（增删元素），会抛 InvalidOperationException。要改就先 ToList() 复制一份。',
    func: 'static void Greet(string name)\n{\n    Console.WriteLine($"你好，{name}！");\n}\n\nGreet("小明");\nGreet("小红");',
    funcT: [
      ['static', '静态方法，不需要创建对象就能调用。'],
      ['void', '不返回值。'],
      ['Greet', '方法名。C# 习惯用大驼峰。'],
      ['(string name)', '参数必须写类型。'],
      ['调用', '直接写方法名加括号。']
    ],
    param: 'static int Add(int a, int b) => a + b;\n\nstatic double Power(double b, int exp = 2) => Math.Pow(b, exp);\n\nConsole.WriteLine(Add(3, 4));\nConsole.WriteLine(Power(5));',
    ret: 'static double? Divide(int a, int b)\n{\n    if (b == 0) return null;\n    return (double)a / b;\n}',
    scope: '块作用域。C# 有 using 声明来自动释放资源。没有全局变量，所有成员都在类里（顶级语句是 Main 的语法糖）。',
    lambda: 'Func<int, int> square = x => x * x;\nConsole.WriteLine(square(5));\n\nvar nums = new List<int> { 3, 1, 4, 1, 5 };\nvar sorted = nums.OrderByDescending(n => n).ToList();',
    array: 'int[] scores = { 90, 85, 78 };\nConsole.WriteLine(scores[0]);\nConsole.WriteLine(scores.Length);\n\nforeach (int s in scores)\n    Console.WriteLine(s);',
    arrayT: [
      ['int[] scores', '数组，长度固定。'],
      ['{ 90, 85, 78 }', '初始化。'],
      ['scores[0]', '下标访问，越界抛 IndexOutOfRangeException。'],
      ['scores.Length', '长度是属性，不带括号。'],
      ['foreach', '遍历元素。']
    ],
    list: 'var names = new List<string> { "小明", "小红" };\nnames.Add("小刚");\nnames.Remove("小红");\nConsole.WriteLine(names.Count);\nConsole.WriteLine(string.Join("-", names));',
    dict: 'var student = new Dictionary<string, object>\n{\n    ["name"] = "小明",\n    ["age"] = 18\n};\n\nConsole.WriteLine(student["name"]);\nConsole.WriteLine(student.GetValueOrDefault("phone", "未填"));\n\nforeach (var kv in student)\n    Console.WriteLine($"{kv.Key} = {kv.Value}");',
    iter: 'var scores = new List<int> { 90, 85, 78, 95 };\nvar passed = scores.Where(s => s >= 80).ToList();\nvar doubled = scores.Select(s => s * 2).ToList();\nConsole.WriteLine(scores.Average());\nConsole.WriteLine(string.Join(",", passed));',
    arrayTrap: '数组长度固定，动态增删用 List<T>。List 的 Count 是属性，数组的 Length 是属性，字符串的 Length 也是属性——都别加括号。',
    str: 'string name = "小明";\nstring greeting = $"你好，{name}！";\nConsole.WriteLine(greeting.Length);\nConsole.WriteLine(greeting.ToUpper());\nConsole.WriteLine(greeting.Replace("小明", "小红"));',
    slice: 'string s = "C#编程";\nConsole.WriteLine(s[0]);\nConsole.WriteLine(s.Substring(0, 2));\nConsole.WriteLine(s.Substring(2));\nConsole.WriteLine(new string(s.Reverse().ToArray()));',
    format: 'double price = 19.9;\nConsole.WriteLine(price.ToString("F2"));\nConsole.WriteLine(1234567.ToString("N0"));\nConsole.WriteLine($"{0.856:P1}");',
    split: 'string line = "苹果,香蕉,橘子";\nvar items = line.Split(\',\');\nConsole.WriteLine(string.Join("-", items));\nConsole.WriteLine("  x  ".Trim());',
    io: 'Console.Write("请输入名字：");\nstring? name = Console.ReadLine();\nConsole.Write("请输入年龄：");\nint age = int.Parse(Console.ReadLine() ?? "0");\nConsole.WriteLine($"你好，{name}，你明年 {age + 1} 岁");',
    read: 'string content = File.ReadAllText("notes.txt");\nConsole.WriteLine(content);\n\nforeach (string line in File.ReadLines("notes.txt"))\n    Console.WriteLine(line);',
    write: 'File.WriteAllText("output.txt", "第一行\\n第二行\\n");\nFile.AppendAllText("output.txt", "追加\\n");',
    args: '// dotnet run -- hello world\nConsole.WriteLine($"参数个数：{args.Length}");\nforeach (var a in args) Console.WriteLine(a);',
    err: 'try\n{\n    int n = int.Parse("abc");\n    Console.WriteLine(n);\n}\ncatch (FormatException e)\n{\n    Console.WriteLine($"不是合法数字：{e.Message}");\n}\nfinally\n{\n    Console.WriteLine("无论如何都会执行");\n}',
    raise: 'static int SetAge(int age)\n{\n    if (age < 0)\n        throw new ArgumentOutOfRangeException(nameof(age), $"年龄不能是负数，收到 {age}");\n    return age;\n}',
    finally: 'static string ReadConfig(string path)\n{\n    try { return File.ReadAllText(path); }\n    catch (FileNotFoundException) { Console.WriteLine("配置不存在"); return ""; }\n    catch (UnauthorizedAccessException) { Console.WriteLine("没有权限"); return ""; }\n}',
    errTrap: '不要 catch (Exception) 然后什么都不做。至少要记录日志，或者只捕你真正能处理的类型，其余让它往上抛。',
    cls: 'class Dog\n{\n    public string Name { get; }\n    public int Age { get; }\n\n    public Dog(string name, int age)\n    {\n        Name = name;\n        Age = age;\n    }\n\n    public void Bark()\n    {\n        Console.WriteLine($"{Name} 在叫：汪汪！");\n    }\n}\n\nvar d = new Dog("旺财", 3);\nd.Bark();',
    clsT: [
      ['class Dog', '定义类。'],
      ['public string Name { get; }', '自动属性。编译器自动生成私有字段和读写方法。'],
      ['public Dog(...)', '构造函数，名字和类名一样。'],
      ['public void Bark()', '公开方法。'],
      ['new Dog(...)', '创建对象。']
    ],
    init: 'class BankAccount\n{\n    public string Owner { get; }\n    public decimal Balance { get; private set; }\n\n    public BankAccount(string owner, decimal balance = 0)\n    {\n        Owner = owner;\n        Balance = balance;\n    }\n\n    public decimal Deposit(decimal amount)\n    {\n        if (amount <= 0) throw new ArgumentException("金额必须大于 0");\n        Balance += amount;\n        return Balance;\n    }\n}',
    inherit: 'abstract class Animal\n{\n    protected Animal(string name) => Name = name;\n    public string Name { get; }\n    public abstract string Speak();\n}\n\nclass Cat : Animal\n{\n    public Cat(string name) : base(name) { }\n    public override string Speak() => $"{Name}：喵";\n}\n\nConsole.WriteLine(new Cat("咪咪").Speak());'
  });

  /* ---------- Go ---------- */
  window.BGN.go = mk({
    id: 'go', name: 'Go', cn: '戈语言', tagline: '语法极简，天生并发，云原生的通用语言',
    what: 'Go 的设计目标是「简单」：只有 25 个关键字，没有继承、没有异常、没有泛型（后来才加）。它用极少的语法解决工程问题，编译快、部署简单（一个二进制文件）、并发模型优雅。',
    whyStart: 'Docker、Kubernetes、Prometheus 全是 Go 写的。云原生、微服务、CLI 工具这三个方向，Go 是事实标准。而且它语法少，两天就能上手写东西。',
    ext: 'main.go',
    uses: [
      ['云原生基础设施', 'Docker、K8s、Terraform、etcd 都是 Go。', '这个领域几乎没有对手。'],
      ['微服务后端', '语法简单，团队协作成本低，部署是一个二进制。', '国内大量公司在用。'],
      ['CLI 工具', '编译成单文件，跨平台分发极方便。', 'gh、kubectl 都是。'],
      ['网络服务', '标准库自带 HTTP 服务器，不开框架就能写。', '高并发场景表现好。']
    ],
    who: [
      ['Google', 'Go 的创造者，内部大量使用。'],
      ['Docker', '容器技术的核心实现。'],
      ['字节跳动', '大量后端服务使用 Go。']
    ],
    install: [
      ['Windows / macOS', '到 go.dev/dl 下载安装包，装完终端输入 go version 验证。'],
      ['Linux', 'sudo apt install golang-go，或下载官方 tar.gz 解压到 /usr/local。'],
      ['第一个程序', 'mkdir demo && cd demo && go mod init demo，然后写 main.go，go run . 运行。']
    ]
  }, {
    hello: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}',
    run: 'go run main.go',
    helloT: [
      ['package main', '声明这是主包。可执行程序的入口必须在 main 包里。'],
      ['import "fmt"', '引入格式化输出包。Go 的 import 必须用到，不用会编译报错。'],
      ['func main()', '程序入口，没有参数也没有返回值。'],
      ['fmt.Println(...)', '打印并换行。fmt 是包名，Println 是函数。'],
      ['没有分号', 'Go 不需要分号，编译器自动加。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\npackage main\n\nfunc main() {}',
    output: 'fmt.Println("你好，世界")\nfmt.Println(42)\nfmt.Printf("年龄：%d\\n", 18)\nfmt.Printf("%.2f\\n", 3.14159)',
    var: 'var name string = "小明"\nage := 18          // 短变量声明，自动推断\nvar score float64 = 92.5\nfmt.Println(name, age, score)',
    varT: [
      ['var name string = ...', '完整写法：var + 名字 + 类型 + 初值。'],
      ['age := 18', '短声明。只能在函数内用，类型由右边的值推断。最常用。'],
      ['var score float64', '声明但不赋值，会有零值（数字是 0，字符串是 ""）。'],
      ['零值机制', 'Go 没有「未定义」，所有变量都有零值。这是它和 C 的重要区别。']
    ],
    types: [
      ['int', '整数', '42', '长度随平台，通常 64 位。'],
      ['float64', '小数', '3.14', '默认小数类型。'],
      ['string', '字符串', '"hi"', '不可变，双引号。'],
      ['bool', '布尔', 'true', '只有 true / false。'],
      ['byte', '字节', '0x41', 'uint8 的别名。'],
      ['error', '错误', 'nil', '内置接口，用来表示失败。']
    ],
    typeTrap: 'Go 不会自动转换类型。int 和 int64 相加直接编译报错，必须显式 int64(x)。这避免了隐式转换的坑，但写起来啰嗦。',
    cast: 'int(x)、float64(n)、string(b)。字符串转数字用 strconv.Atoi("10")，它返回 (值, error) 两个结果。',
    style: '静态类型，必须声明（var 或 :=）。类型不能变。声明了不用会编译报错——这是 Go 的特色。',
    op: 'a, b := 10, 3\nfmt.Println(a + b)   // 13\nfmt.Println(a / b)   // 3，整数除法\nfmt.Println(a % b)   // 1\nfmt.Println(math.Pow(float64(a), float64(b)))',
    ops: [
      ['==', '等于', '比较值，字符串比内容'],
      ['!=', '不等于', '同上'],
      ['>', '大于', '数值比较'],
      ['<', '小于', '数值比较'],
      ['&&', '且', '短路'],
      ['||', '或', '短路'],
      ['!', '非', '取反']
    ],
    branch: 'score := 85\n\nif score >= 90 {\n    fmt.Println("优秀")\n} else if score >= 60 {\n    fmt.Println("及格")\n} else {\n    fmt.Println("不及格")\n}',
    grade: 'score := 78\nif score >= 90 {\n    fmt.Println("A")\n} else if score >= 80 {\n    fmt.Println("B")\n} else if score >= 70 {\n    fmt.Println("C")\n} else if score >= 60 {\n    fmt.Println("D")\n} else {\n    fmt.Println("F")\n}',
    nest: 'isMember := true\namount := 120\nif isMember {\n    if amount >= 100 {\n        fmt.Println("打八折")\n    } else {\n        fmt.Println("打九折")\n    }\n} else {\n    fmt.Println("不打折")\n}',
    leap: 'year := 2024\nif (year%4 == 0 && year%100 != 0) || year%400 == 0 {\n    fmt.Println(year, "是闰年")\n} else {\n    fmt.Println(year, "不是闰年")\n}',
    ternary: '// Go 没有三元运算符，只能写 if\nage := 20\nstatus := "未成年"\nif age >= 18 {\n    status = "成年"\n}\nfmt.Println(status)',
    priorityTrap: 'Go 里 && 优先于 ||，和多数语言一致。但它没有三元运算符，别照抄别的语言的写法。',
    loop: 'for i := 0; i < 5; i++ {\n    fmt.Println("第", i+1, "次")\n}',
    loopT: [
      ['for', 'Go 只有 for 一个循环关键字，没有 while。'],
      ['i := 0', '初始化。'],
      ['i < 5', '继续条件。'],
      ['i++', '每轮结束后执行，注意 Go 里 i++ 是语句不是表达式。'],
      ['{ }', '循环体。左花括号必须和 for 同一行，否则编译报错。']
    ],
    while: 'count := 0\nfor count < 3 {\n    fmt.Println("count =", count)\n    count++\n}\nfmt.Println("结束")',
    brk: 'for n := 1; n < 100; n++ {\n    if n*n > 50 {\n        fmt.Println("第一个平方超过 50 的数是", n)\n        break\n    }\n}\n\nfor n := 1; n <= 5; n++ {\n    if n == 3 {\n        continue\n    }\n    fmt.Println(n)\n}',
    nested: 'for i := 1; i <= 3; i++ {\n    for j := 1; j <= i; j++ {\n        fmt.Printf("%d×%d=%d  ", j, i, i*j)\n    }\n    fmt.Println()\n}',
    loopTrap: 'Go 的 for range 遍历数组时，循环变量是「副本」，改它不影响原数组。要改必须用下标 arr[i]。',
    func: 'func greet(name string) {\n    fmt.Println("你好，" + name + "！")\n}\n\nfunc main() {\n    greet("小明")\n    greet("小红")\n}',
    funcT: [
      ['func', '定义函数的关键字。'],
      ['greet', '函数名。小写开头是「包内可见」，大写开头才是「导出给外部用」。'],
      ['(name string)', '参数名在前、类型在后。这一点和 Java 相反。'],
      ['{ }', '函数体。左花括号必须同一行。']
    ],
    param: 'func add(a, b int) int {\n    return a + b\n}\n\nfunc power(base float64, exp int) float64 {\n    return math.Pow(base, float64(exp))\n}',
    ret: 'func divide(a, b int) (float64, error) {\n    if b == 0 {\n        return 0, errors.New("除数不能为零")\n    }\n    return float64(a) / float64(b), nil\n}',
    scope: '块作用域。Go 没有全局变量（只有包级变量），用 var 在包级别声明。函数内 := 声明的变量出了函数就没了。',
    lambda: '// Go 的函数是一等公民，可以直接赋值\nsquare := func(x int) int { return x * x }\nfmt.Println(square(5))\n\nnums := []int{3, 1, 4, 1, 5}\nsort.Slice(nums, func(i, j int) bool { return nums[i] > nums[j] })',
    array: 'scores := []int{90, 85, 78}\nfmt.Println(scores[0])\nfmt.Println(len(scores))\n\nscores = append(scores, 95)\nfor _, s := range scores {\n    fmt.Println(s)\n}',
    arrayT: [
      ['[]int{...}', '切片（slice）。长度可变，是 Go 最常用的「数组」。'],
      ['scores[0]', '下标访问。越界会 panic（崩溃）。'],
      ['len(scores)', '内置函数，返回长度。注意是 len() 不是 .length。'],
      ['append(scores, 95)', '追加元素。必须用返回值接住，因为可能重新分配。'],
      ['for _, s := range', '下划线表示「这个值我不要」，只取元素。']
    ],
    list: 'names := []string{"小明", "小红"}\nnames = append(names, "小刚")\nnames = append(names[:1], names[2:]...)   // 删除下标 1\nfmt.Println(names, len(names))',
    dict: 'student := map[string]interface{}{\n    "name": "小明",\n    "age":  18,\n}\nfmt.Println(student["name"])\n\nif v, ok := student["phone"]; ok {\n    fmt.Println(v)\n} else {\n    fmt.Println("未填")\n}',
    iter: 'scores := []int{90, 85, 78, 95}\ntotal := 0\nmax := scores[0]\nfor _, s := range scores {\n    total += s\n    if s > max {\n        max = s\n    }\n}\nfmt.Println("平均：", float64(total)/float64(len(scores)))\nfmt.Println("最高：", max)',
    arrayTrap: 'slice 是「指向底层数组的视图」，两个 slice 可能共享同一块内存。改一个可能影响另一个，这是 Go 最隐蔽的坑之一。',
    str: 'name := "小明"\ngreeting := "你好，" + name + "！"\nfmt.Println(len(greeting))\nfmt.Println(strings.ToUpper(greeting))\nfmt.Println(strings.ReplaceAll(greeting, "小明", "小红"))',
    slice: 's := "Go编程"\nfmt.Println(string(s[0]))\nfmt.Println(s[0:2])\nfmt.Println(s[2:])\n// 中文按字节切会乱码，要按 rune 切\nr := []rune(s)\nfmt.Println(string(r[2:]))',
    format: 'name := "小明"\nage := 18\nfmt.Printf("%s今年%d岁\\n", name, age)\nfmt.Printf("%.2f\\n", 3.14159)\nfmt.Printf("%05d\\n", 42)\nfmt.Println(strings.Repeat("-", 20))',
    split: 'line := "苹果,香蕉,橘子"\nitems := strings.Split(line, ",")\nfmt.Println(items)\nfmt.Println(strings.Join(items, "-"))\nfmt.Println(strings.TrimSpace("  x  "))',
    io: 'var name string\nvar age int\n\nfmt.Print("请输入名字：")\nfmt.Scanln(&name)\nfmt.Print("请输入年龄：")\nfmt.Scanln(&age)\n\nfmt.Printf("你好，%s，你明年 %d 岁\\n", name, age+1)',
    read: 'data, err := os.ReadFile("notes.txt")\nif err != nil {\n    log.Fatal(err)\n}\nfmt.Println(string(data))\n\n// 逐行读，适合大文件\nf, _ := os.Open("notes.txt")\nsc := bufio.NewScanner(f)\nfor sc.Scan() {\n    fmt.Println(sc.Text())\n}',
    write: 'err := os.WriteFile("output.txt", []byte("第一行\\n"), 0644)\nif err != nil {\n    log.Fatal(err)\n}\n\nf, _ := os.OpenFile("output.txt", os.O_APPEND|os.O_WRONLY, 0644)\nf.WriteString("追加\\n")\nf.Close()',
    args: '// go run main.go hello world\nfmt.Println("参数个数：", len(os.Args))\nfor i, a := range os.Args {\n    fmt.Println(i, a)\n}',
    err: 'f, err := os.Open("nope.txt")\nif err != nil {\n    fmt.Println("打开失败：", err)\n    return\n}\ndefer f.Close()\n\nn, err := strconv.Atoi("abc")\nif err != nil {\n    fmt.Println("不是合法数字：", err)\n    return\n}\nfmt.Println(n)',
    raise: 'func setAge(age int) (int, error) {\n    if age < 0 {\n        return 0, fmt.Errorf("年龄不能是负数，收到 %d", age)\n    }\n    return age, nil\n}',
    finally: '// Go 用 defer 代替 finally\nf, err := os.Open("a.txt")\nif err != nil {\n    return\n}\ndefer f.Close()   // 函数返回前一定执行，哪怕 panic\n// ... 使用 f ...',
    errTrap: 'Go 没有异常，全靠 if err != nil。最常见的错误是「忘了检查 err」，编译器不会提醒你。静态检查工具 errcheck 就是为了抓这个。',
    cls: 'type Dog struct {\n    Name string\n    Age  int\n}\n\nfunc (d Dog) Bark() {\n    fmt.Println(d.Name, "在叫：汪汪！")\n}\n\nd := Dog{Name: "旺财", Age: 3}\nd.Bark()',
    clsT: [
      ['type Dog struct', '定义结构体。Go 没有 class，用 struct 装数据。'],
      ['Name string', '字段名大写表示「导出」，外部包能访问。'],
      ['func (d Dog) Bark()', '给 Dog 类型定义方法。(d Dog) 是「接收者」，相当于其它语言的 this。'],
      ['Dog{Name: ..., Age: ...}', '创建并初始化，字段名可以只写一部分。'],
      ['d.Bark()', '调用方法。']
    ],
    init: 'type BankAccount struct {\n    Owner   string\n    balance float64\n}\n\nfunc NewBankAccount(owner string) *BankAccount {\n    return &BankAccount{Owner: owner}\n}\n\nfunc (a *BankAccount) Deposit(amount float64) error {\n    if amount <= 0 {\n        return errors.New("金额必须大于 0")\n    }\n    a.balance += amount\n    return nil\n}',
    inherit: '// Go 没有继承，用「嵌入」组合\ntype Animal struct {\n    Name string\n}\n\nfunc (a Animal) Speak() string { return "……" }\n\ntype Cat struct {\n    Animal   // 嵌入：Cat 自动拥有 Name 和 Speak\n}\n\nfunc (c Cat) Speak() string { return c.Name + "：喵" }'
  });
})();

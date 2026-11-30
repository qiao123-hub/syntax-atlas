/* SYNTAX · L1 语法档案展开器（第 4 批：Rust / PHP / Ruby / Kotlin / Swift） */
(function () {
  'use strict';
  window.BGN = window.BGN || {};
  if (!window.BGN.mk) return;
  var mk = window.BGN.mk;

  window.BGN.rust = mk({
    id: 'rust', name: 'Rust', cn: '锈语言', tagline: '没有垃圾回收也能保证内存安全',
    what: 'Rust 用「所有权」和「借用检查」在编译期就消除空指针、数据竞争、内存泄漏。它没有垃圾回收，运行速度和 C 一样快，但编译器会逼你把内存问题想在前面。',
    whyStart: 'Rust 连续多年被评为「最想学的语言」。它在系统编程、命令行工具、WebAssembly、区块链领域都在快速扩张。学它能让你真正理解「内存是怎么管的」。',
    ext: 'main.rs',
    uses: [
      ['系统与嵌入式', '操作系统组件、驱动、嵌入式固件。', '没有 GC 停顿，内存可控。'],
      ['命令行工具', 'ripgrep、fd、bat 等现代 CLI 工具。', '单二进制、启动快。'],
      ['WebAssembly', '前端高性能模块、浏览器内计算。', '体积小、速度快。'],
      ['网络服务', 'Tokio 生态写高并发服务。', '内存安全 + 高性能。']
    ],
    who: [
      ['Mozilla', 'Rust 的创造者，用于 Firefox 的渲染引擎。'],
      ['Microsoft', 'Windows 内核的部分组件开始用 Rust。'],
      ['Linux', '内核已合入 Rust 支持。']
    ],
    install: [
      ['任意系统', '用 rustup 安装：到 rustup.rs 下载安装器，或终端执行 curl --proto "=https" --tlsv1.2 -sSf https://sh.rustup.rs | sh。'],
      ['验证', 'rustc --version、cargo --version。'],
      ['新建项目', 'cargo new demo && cd demo && cargo run']
    ]
  }, {
    hello: 'fn main() {\n    println!("Hello, World!");\n}',
    run: 'cargo run',
    helloT: [
      ['fn main()', '定义函数。fn 是 function 的缩写，main 是入口。'],
      ['{ }', '函数体。'],
      ['println!', '打印并换行。注意后面有个感叹号——它是「宏」，不是函数。'],
      ['"Hello, World!"', '字符串字面量。'],
      [';', '语句结束，必须写。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\n/// 文档注释，cargo doc 会生成网页\nfn main() {}',
    output: 'println!("你好，世界");\nprintln!("{}", 42);\nprintln!("年龄：{}", 18);\nprintln!("{:.2}", 3.14159);',
    var: 'let name = "小明";\nlet mut age = 18;\nage += 1;\nprintln!("{} {}", name, age);',
    varT: [
      ['let name', '声明变量。默认不可变（不能改）。'],
      ['let mut age', 'mut 表示「可变」。Rust 默认不可变，要改必须显式声明。'],
      ['= "小明"', '赋初值。类型自动推断。'],
      ['age += 1', '只有 mut 变量才能这样改。'],
      ['不可变的价值', '默认不可变能避免大量意外修改，编译器帮你检查。']
    ],
    types: [
      ['i32', '32 位整数', '42', '默认整数类型。'],
      ['u8', '无符号字节', '255', '0-255。'],
      ['f64', '双精度小数', '3.14', '默认小数类型。'],
      ['bool', '布尔', 'true', '只有 true / false。'],
      ['String', '可变字符串', 'String::from("hi")', '堆上分配，可修改。'],
      ['&str', '字符串切片', '"hi"', '字面量类型，不可变。']
    ],
    typeTrap: 'String 和 &str 是两种类型，不能直接混用。函数参数用 &str 更通用（能接受两者），需要拥有所有权时用 String。',
    cast: 'as 转换基本类型：x as f64。字符串转数字用 "10".parse::<i32>()，返回 Result，必须处理。',
    style: '静态类型，let 声明，默认不可变。类型通常能推断，需要时写 let x: i32 = 5。',
    op: 'let a = 10;\nlet b = 3;\nprintln!("{}", a + b);\nprintln!("{}", a / b);   // 3，整数除法\nprintln!("{}", a % b);   // 1\nprintln!("{}", a.pow(b));',
    ops: [
      ['==', '等于', '比较值，需要实现 PartialEq'],
      ['!=', '不等于', '同上'],
      ['>', '大于', '数值比较'],
      ['<', '小于', '数值比较'],
      ['&&', '且', '短路'],
      ['||', '或', '短路'],
      ['!', '非', '取反']
    ],
    branch: 'let score = 85;\n\nif score >= 90 {\n    println!("优秀");\n} else if score >= 60 {\n    println!("及格");\n} else {\n    println!("不及格");\n}',
    grade: 'let score = 78;\nlet grade = if score >= 90 { "A" } else if score >= 80 { "B" } else if score >= 70 { "C" } else if score >= 60 { "D" } else { "F" };\nprintln!("{}", grade);',
    nest: 'let is_member = true;\nlet amount = 120;\nif is_member {\n    println!("{}", if amount >= 100 { "打八折" } else { "打九折" });\n} else {\n    println!("不打折");\n}',
    leap: 'let year = 2024;\nif (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 {\n    println!("{} 是闰年", year);\n} else {\n    println!("{} 不是闰年", year);\n}',
    ternary: 'let age = 20;\nlet status = if age >= 18 { "成年" } else { "未成年" };\nprintln!("{}", status);',
    priorityTrap: 'Rust 的 if 是表达式，能直接赋值。但所有分支必须返回同一类型，否则编译报错。',
    loop: 'for i in 0..5 {\n    println!("第 {} 次", i + 1);\n}',
    loopT: [
      ['for', '循环关键字。'],
      ['i in 0..5', '范围 0、1、2、3、4。左闭右开。要含 5 写 0..=5。'],
      ['{ }', '循环体。'],
      ['不可变', 'i 每轮自动变成新值，你不能在循环里改它。'],
      ['另一种写法', 'for i in 0..5 {} 等价于 for i in (0..5) {}。']
    ],
    while: 'let mut count = 0;\nwhile count < 3 {\n    println!("count = {}", count);\n    count += 1;\n}\nprintln!("结束");',
    brk: 'for n in 1..100 {\n    if n * n > 50 {\n        println!("第一个平方超过 50 的数是 {}", n);\n        break;\n    }\n}\n\nfor n in 1..=5 {\n    if n == 3 { continue; }\n    println!("{}", n);\n}',
    nested: 'for i in 1..=3 {\n    let mut row = String::new();\n    for j in 1..=i {\n        row.push_str(&format!("{}×{}={}  ", j, i, i * j));\n    }\n    println!("{}", row);\n}',
    loopTrap: 'Rust 没有 C 式的 for(;;)，用 loop、while、for 三种。loop 是无限循环，靠 break 退出，还能用 break 返回值。',
    func: 'fn greet(name: &str) {\n    println!("你好，{}！", name);\n}\n\nfn main() {\n    greet("小明");\n    greet("小红");\n}',
    funcT: [
      ['fn', '定义函数。'],
      ['greet', '函数名，蛇形命名（小写加下划线）。'],
      ['name: &str', '参数必须写类型。&str 是「借用的字符串」，不获取所有权。'],
      ['无返回类型', '不写就是返回 ()（单元类型，相当于 void）。'],
      ['greet("小明")', '调用。']
    ],
    param: 'fn add(a: i32, b: i32) -> i32 {\n    a + b   // 最后一行不加分号就是返回值\n}\n\nfn power(base: f64, exp: i32) -> f64 {\n    base.powi(exp)\n}',
    ret: 'fn divide(a: i32, b: i32) -> Option<f64> {\n    if b == 0 {\n        None\n    } else {\n        Some(a as f64 / b as f64)\n    }\n}',
    scope: '块作用域。Rust 有「所有权」：值在同一时间只能有一个所有者，离开作用域自动释放。这是它不用 GC 也能管好内存的核心机制。',
    lambda: 'let square = |x: i32| x * x;\nprintln!("{}", square(5));\n\nlet mut nums = vec![3, 1, 4, 1, 5];\nnums.sort_by(|a, b| b.cmp(a));\nprintln!("{:?}", nums);',
    array: 'let scores = vec![90, 85, 78];\nprintln!("{}", scores[0]);\nprintln!("{}", scores.len());\n\nlet mut s2 = scores.clone();\ns2.push(95);\nfor s in &s2 {\n    println!("{}", s);\n}',
    arrayT: [
      ['vec![...]', '动态数组（Vector）。长度可变。'],
      ['scores[0]', '下标访问，越界会 panic。安全取值用 .get(0)，返回 Option。'],
      ['.len()', '长度，是方法要加括号。'],
      ['&s2', '借用，遍历时不获取所有权，否则循环后 s2 就不能用了。'],
      ['clone()', '深拷贝。Rust 不会自动复制，要显式写。']
    ],
    list: 'let mut names = vec![String::from("小明"), String::from("小红")];\nnames.push(String::from("小刚"));\nnames.remove(1);\nprintln!("{:?}", names);\nprintln!("{}", names.len());',
    dict: 'use std::collections::HashMap;\n\nlet mut student = HashMap::new();\nstudent.insert("name", "小明");\nstudent.insert("age", "18");\n\nprintln!("{}", student["name"]);\nprintln!("{}", student.get("phone").unwrap_or(&"未填"));\n\nfor (k, v) in &student {\n    println!("{} = {}", k, v);\n}',
    iter: 'let scores = vec![90, 85, 78, 95];\nlet total: i32 = scores.iter().sum();\nlet max = scores.iter().max().unwrap();\nlet passed: Vec<&i32> = scores.iter().filter(|&&s| s >= 80).collect();\nprintln!("平均 {} 最高 {} 及格 {:?}", total / scores.len() as i32, max, passed);',
    arrayTrap: 'Vec 的索引会 panic，生产代码用 .get() 返回 Option。另外借用规则：不能同时有可变借用和不可变借用，编译器会拦住你。',
    str: 'let name = "小明";\nlet greeting = format!("你好，{}！", name);\nprintln!("{}", greeting.len());\nprintln!("{}", greeting.to_uppercase());\nprintln!("{}", greeting.replace("小明", "小红"));',
    slice: 'let s = "Rust编程";\nprintln!("{}", &s[0..1]);\nprintln!("{}", &s[0..4]);\n// 中文按字节切会 panic，要按字符切\nlet chars: Vec<char> = s.chars().collect();\nprintln!("{}", chars[4]);',
    format: 'let name = "小明";\nlet age = 18;\nprintln!("{}今年{}岁", name, age);\nprintln!("{:.2}", 3.14159);\nprintln!("{:05}", 42);\nprintln!("{:?}", vec![1, 2, 3]);',
    split: 'let line = "苹果,香蕉,橘子";\nlet items: Vec<&str> = line.split(\',\').collect();\nprintln!("{:?}", items);\nprintln!("{}", items.join("-"));\nprintln!("{}", "  x  ".trim());',
    io: 'use std::io;\n\nlet mut name = String::new();\nprint!("请输入名字：");\nio::stdout().flush().unwrap();\nio::stdin().read_line(&mut name).unwrap();\nlet name = name.trim();\nprintln!("你好，{}", name);',
    read: 'use std::fs;\n\nlet content = fs::read_to_string("notes.txt").expect("读取失败");\nprintln!("{}", content);\n\nfor line in content.lines() {\n    println!("{}", line);\n}',
    write: 'use std::fs;\nuse std::io::Write;\n\nfs::write("output.txt", "第一行\\n").expect("写入失败");\n\nlet mut f = fs::OpenOptions::new().append(true).open("output.txt").unwrap();\nwriteln!(f, "追加").unwrap();',
    args: '// cargo run -- hello world\nlet args: Vec<String> = std::env::args().collect();\nprintln!("参数个数：{}", args.len());\nfor a in &args {\n    println!("{}", a);\n}',
    err: 'let n: i32 = match "abc".parse() {\n    Ok(v) => v,\n    Err(e) => {\n        println!("不是合法数字：{}", e);\n        0\n    }\n};\nprintln!("{}", n);',
    raise: 'fn set_age(age: i32) -> Result<i32, String> {\n    if age < 0 {\n        return Err(format!("年龄不能是负数，收到 {}", age));\n    }\n    Ok(age)\n}',
    finally: '// Rust 没有 finally。值离开作用域自动 drop，这就是「RAII」\n{\n    let f = std::fs::File::create("a.txt").unwrap();\n    // 用 f\n}   // 离开作用域，f 自动关闭，哪怕 panic',
    errTrap: 'Rust 用 Result<T, E> 表示可能失败，用 Option<T> 表示可能没有。两者都必须显式处理，编译器不会让你忽略。这是它比 Go 更严格的地方。',
    cls: 'struct Dog {\n    name: String,\n    age: u32,\n}\n\nimpl Dog {\n    fn new(name: &str, age: u32) -> Self {\n        Dog { name: name.to_string(), age }\n    }\n\n    fn bark(&self) {\n        println!("{} 在叫：汪汪！", self.name);\n    }\n}\n\nlet d = Dog::new("旺财", 3);\nd.bark();',
    clsT: [
      ['struct Dog', '定义结构体，装数据。'],
      ['impl Dog', '给 Dog 实现方法。数据和行为是分开写的，这是 Rust 的风格。'],
      ['fn new(...) -> Self', '关联函数（类似静态方法），习惯叫 new。'],
      ['&self', '方法的接收者。&self 表示「借用」，不获取所有权。'],
      ['d.bark()', '调用方法。']
    ],
    init: 'struct BankAccount {\n    owner: String,\n    balance: f64,\n}\n\nimpl BankAccount {\n    fn new(owner: &str) -> Self {\n        BankAccount { owner: owner.to_string(), balance: 0.0 }\n    }\n\n    fn deposit(&mut self, amount: f64) -> Result<f64, String> {\n        if amount <= 0.0 {\n            return Err(String::from("金额必须大于 0"));\n        }\n        self.balance += amount;\n        Ok(self.balance)\n    }\n}',
    inherit: '// Rust 没有继承，用 trait（接口）+ 组合\ntrait Animal {\n    fn name(&self) -> &str;\n    fn speak(&self) -> String {\n        format!("{}：……", self.name())\n    }\n}\n\nstruct Cat { name: String }\n\nimpl Animal for Cat {\n    fn name(&self) -> &str { &self.name }\n    fn speak(&self) -> String { format!("{}：喵", self.name) }\n}'
  });

  window.BGN.php = mk({
    id: 'php', name: 'PHP', cn: '超文本预处理器', tagline: '为 Web 而生，全球八成网站的幕后功臣',
    what: 'PHP 是专门为网页设计的语言：代码直接嵌在 HTML 里，请求来了就执行，执行完输出网页。它部署极简单（装个 PHP 就能跑），所以撑起了大量网站。',
    whyStart: 'WordPress 占全网四成以上，它的底层就是 PHP。想做网站、接外包、维护存量系统，PHP 是性价比很高的选择。而且它上手极快，当天就能做出一个能访问的页面。',
    ext: 'index.php',
    uses: [
      ['网站后端', 'WordPress、Discuz、各类 CMS 都用 PHP。', '中小型网站的主流选择。'],
      ['电商系统', 'Magento、WooCommerce 等电商平台。', '生态成熟。'],
      ['API 服务', 'Laravel 框架写 REST 接口。', '开发效率高。'],
      ['脚本工具', '命令行脚本、数据处理。', '不用编译，改完就跑。']
    ],
    who: [
      ['WordPress', '全球最大的建站系统。'],
      ['Wikipedia', '维基百科的运行基础。'],
      ['Slack', '早期后端部分使用 PHP。']
    ],
    install: [
      ['Windows', '装 XAMPP 或 Laragon，自带 Apache + PHP + MySQL，开箱即用。'],
      ['macOS', 'brew install php，或者用 MAMP。'],
      ['Linux', 'sudo apt install php php-cli（Ubuntu）。验证：php -v。']
    ]
  }, {
    hello: '<?php\necho "Hello, World!\\n";',
    run: 'php hello.php',
    helloT: [
      ['<?php', 'PHP 代码的开始标记。文件里 PHP 之外的內容会原样输出（这就是「嵌在 HTML 里」的意思）。'],
      ['echo', '输出。不是函数，是语言结构，所以可以不加括号。'],
      ['"Hello, World!"', '字符串，双引号里的变量会被替换，单引号不会。'],
      ['\\n', '换行。浏览器里看不到，命令行里有效。网页换行要用 <br>。'],
      [';', '语句结束，必须写。']
    ],
    comment: '// 单行注释\n# 也是单行注释\n/* 多行注释 */\necho "hi";',
    output: 'echo "你好，世界";\necho 42;\necho "年龄：" . 18;\nprintf("%.2f\\n", 3.14159);',
    var: '$name = "小明";\n$age = 18;\necho $name . " " . $age;',
    varT: [
      ['$name', '变量必须以 $ 开头。这是 PHP 最显眼的特征。'],
      ['=', '赋值。'],
      ['"小明"', '字符串。'],
      ['.', '字符串拼接用点，不是加号。这是 PHP 特有的。'],
      ['不需要声明类型', 'PHP 是动态类型，变量类型由值决定。']
    ],
    types: [
      ['int', '整数', '42', ''],
      ['float', '小数', '3.14', ''],
      ['string', '字符串', '"hi"', '双引号会解析变量，单引号不会。'],
      ['bool', '布尔', 'true', ''],
      ['array', '数组', '[1, 2]', 'PHP 的数组既是列表也是字典。'],
      ['null', '空', 'null', '']
    ],
    typeTrap: '"1" == 1 为真（自动转换），但 "abc" == 0 在 PHP 8 之前也为真。所以比较一律用 ===（全等）。',
    cast: '(int)$x、(string)$x 强转。intval("10")、floatval("3.14") 也可以。',
    style: '动态类型，变量用 $ 开头，不需要声明。类型可以随时变，所以要用 === 严格比较。',
    op: '$a = 10;\n$b = 3;\necho $a + $b;    // 13\necho $a / $b;    // 3.3333…\necho $a % $b;    // 1\necho $a ** $b;   // 1000',
    ops: [
      ['===', '全等', '值和类型都相同，推荐'],
      ['!==', '不全等', '推荐'],
      ['==', '相等', '会转换类型，少用'],
      ['>', '大于', ''],
      ['<', '小于', ''],
      ['&&', '且', '也可写 and，但优先级不同'],
      ['||', '或', '也可写 or'],
      ['!', '非', '']
    ],
    branch: '$score = 85;\n\nif ($score >= 90) {\n    echo "优秀";\n} elseif ($score >= 60) {\n    echo "及格";\n} else {\n    echo "不及格";\n}',
    grade: '$score = 78;\nif ($score >= 90) echo "A";\nelseif ($score >= 80) echo "B";\nelseif ($score >= 70) echo "C";\nelseif ($score >= 60) echo "D";\nelse echo "F";',
    nest: '$is_member = true;\n$amount = 120;\nif ($is_member) {\n    echo $amount >= 100 ? "打八折" : "打九折";\n} else {\n    echo "不打折";\n}',
    leap: '$year = 2024;\nif (($year % 4 == 0 && $year % 100 != 0) || $year % 400 == 0) {\n    echo "$year 是闰年";\n} else {\n    echo "$year 不是闰年";\n}',
    ternary: '$age = 20;\n$status = $age >= 18 ? "成年" : "未成年";\necho $status;',
    priorityTrap: 'and / or 的优先级比 = 还低，$a = true and false 会先赋值再算 and。判断条件一律用 && / ||。',
    loop: 'for ($i = 0; $i < 5; $i++) {\n    echo "第 " . ($i + 1) . " 次\\n";\n}',
    loopT: [
      ['for', '循环关键字。'],
      ['$i = 0', '初始化。'],
      ['$i < 5', '继续条件。'],
      ['$i++', '每轮结束自增。'],
      ['{ }', '循环体。也可以用 endfor; 代替。']
    ],
    while: '$count = 0;\nwhile ($count < 3) {\n    echo "count = $count\\n";\n    $count++;\n}',
    brk: 'for ($n = 1; $n < 100; $n++) {\n    if ($n * $n > 50) {\n        echo "第一个平方超过 50 的数是 $n\\n";\n        break;\n    }\n}',
    nested: 'for ($i = 1; $i <= 3; $i++) {\n    for ($j = 1; $j <= $i; $j++) {\n        echo "{$j}×{$i}=" . ($i * $j) . "  ";\n    }\n    echo "\\n";\n}',
    loopTrap: 'foreach 遍历数组时改元素，要加 & 引用：foreach ($arr as &$v) $v *= 2。不加的话改的是副本。',
    func: 'function greet($name) {\n    echo "你好，$name！\\n";\n}\n\ngreet("小明");\ngreet("小红");',
    funcT: [
      ['function', '定义函数。'],
      ['greet', '函数名。'],
      ['($name)', '参数，不需要写类型（PHP 7+ 可以写类型标注）。'],
      ['{ }', '函数体。'],
      ['greet("小明")', '调用。']
    ],
    param: 'function add($a, $b) {\n    return $a + $b;\n}\n\nfunction power($base, $exp = 2) {\n    return $base ** $exp;\n}\n\necho add(3, 4), "\\n";\necho power(5), "\\n";',
    ret: 'function divide($a, $b) {\n    if ($b == 0) return null;\n    return $a / $b;\n}\n\nvar_dump(divide(10, 2));\nvar_dump(divide(1, 0));',
    scope: '函数内看不到外面的变量，要用 global 声明或通过参数传入。更推荐用参数和返回值，global 会让代码难以维护。',
    lambda: '$square = fn($x) => $x * $x;\necho $square(5);\n\n$nums = [3, 1, 4, 1, 5];\nusort($nums, fn($a, $b) => $b <=> $a);\nprint_r($nums);',
    array: '$scores = [90, 85, 78];\necho $scores[0];\necho count($scores);\n\n$scores[] = 95;   // 末尾追加\nforeach ($scores as $s) {\n    echo $s . "\\n";\n}',
    arrayT: [
      ['[90, 85, 78]', '数组。PHP 7 起用短语法，老代码写 array(...)。'],
      ['$scores[0]', '下标从 0 开始。'],
      ['count($scores)', '元素个数。是函数，不是方法。'],
      ['$scores[] = 95', '不写下标就是追加到末尾。这是 PHP 的特色语法。'],
      ['foreach', '遍历。也可以 foreach ($arr as $k => $v) 拿键值。']
    ],
    list: '$names = ["小明", "小红"];\n$names[] = "小刚";\nunset($names[1]);\necho count($names);\nprint_r(array_values($names));',
    dict: '$student = ["name" => "小明", "age" => 18, "score" => 92];\necho $student["name"];\n$student["age"] = 19;\n$student["city"] = "北京";\necho $student["phone"] ?? "未填";\n\nforeach ($student as $k => $v) {\n    echo "$k = $v\\n";\n}',
    iter: '$scores = [90, 85, 78, 95];\necho max($scores), " ", min($scores), " ", array_sum($scores) / count($scores);\n\n$passed = array_filter($scores, fn($s) => $s >= 80);\nprint_r($passed);\n\n$doubled = array_map(fn($s) => $s * 2, $scores);',
    arrayTrap: 'PHP 数组的键有顺序、可以是字符串或数字。array_filter 之后键不会重排，要用 array_values 重置，否则 JSON 输出会变成对象。',
    str: '$name = "小明";\n$greeting = "你好，" . $name . "！";\necho strlen($greeting);\necho strtoupper($greeting);\necho str_replace("小明", "小红", $greeting);',
    slice: '$s = "PHP编程";\necho $s[0];\necho substr($s, 0, 3);\necho substr($s, 3);\necho strrev($s);\necho mb_substr($s, 3, 2);   // 中文要用 mb_ 系列',
    format: '$name = "小明";\n$age = 18;\necho "{$name}今年{$age}岁";\necho number_format(1234567.891, 2);\nprintf("%.2f\\n", 3.14159);',
    split: '$line = "苹果,香蕉,橘子";\n$items = explode(",", $line);\nprint_r($items);\necho implode("-", $items);\necho trim("  x  ");',
    io: 'echo "请输入名字：";\n$name = trim(fgets(STDIN));\necho "请输入年龄：";\n$age = (int) trim(fgets(STDIN));\necho "你好，$name，你明年 " . ($age + 1) . " 岁\\n";',
    read: '$content = file_get_contents("notes.txt");\necho $content;\n\n$lines = file("notes.txt", FILE_IGNORE_NEW_LINES);\nforeach ($lines as $line) {\n    echo $line . "\\n";\n}',
    write: 'file_put_contents("output.txt", "第一行\\n");\nfile_put_contents("output.txt", "追加\\n", FILE_APPEND);',
    args: '// php script.php hello world\nprint_r($argv);\necho "参数个数：" . ($argc - 1) . "\\n";',
    err: 'try {\n    $n = intdiv(10, 0);\n} catch (DivisionByZeroError $e) {\n    echo "不能除以零：" . $e->getMessage();\n} finally {\n    echo "无论如何都会执行";\n}',
    raise: 'function setAge($age) {\n    if ($age < 0) {\n        throw new InvalidArgumentException("年龄不能是负数，收到 $age");\n    }\n    return $age;\n}',
    finally: 'function readConfig($path) {\n    // file_get_contents 失败返回 false + E_WARNING，不会抛 ErrorException\n    // 所以直接检查返回值，或用 set_error_handler 把 warning 转成异常\n    $data = @file_get_contents($path);  // @ 抑制 warning\n    if ($data === false) {\n        echo "读取失败";\n        return "";\n    }\n    return $data;\n}',
    errTrap: 'PHP 默认把很多错误当「警告」继续执行，而不是抛异常。要用 set_error_handler 把它转成异常，否则错误会被悄悄忽略。',
    cls: 'class Dog {\n    public string $name;\n    public int $age;\n\n    public function __construct($name, $age) {\n        $this->name = $name;\n        $this->age = $age;\n    }\n\n    public function bark(): void {\n        echo $this->name . " 在叫：汪汪！\\n";\n    }\n}\n\n$d = new Dog("旺财", 3);\n$d->bark();',
    clsT: [
      ['class Dog', '定义类。'],
      ['public string $name', '属性必须声明可见性和类型（PHP 7.4+）。'],
      ['__construct', '构造函数，双下划线开头。'],
      ['$this', '当前对象。访问属性用 $this->name（注意是 -> 不是 .）。'],
      ['new Dog(...)', '创建对象。']
    ],
    init: 'class BankAccount {\n    public function __construct(\n        private string $owner,\n        private float $balance = 0\n    ) {}\n\n    public function deposit(float $amount): float {\n        if ($amount <= 0) throw new InvalidArgumentException("金额必须大于 0");\n        $this->balance += $amount;\n        return $this->balance;\n    }\n}',
    inherit: 'class Animal {\n    public function __construct(protected string $name) {}\n    public function speak(): string { return "……"; }\n}\n\nclass Cat extends Animal {\n    public function speak(): string { return $this->name . "：喵"; }\n}\n\necho (new Cat("咪咪"))->speak();'
  });

  window.BGN.ruby = mk({
    id: 'ruby', name: 'Ruby', cn: '红宝石', tagline: '为程序员快乐而设计的语言',
    what: 'Ruby 的哲学是「让程序员开心」：语法极度灵活，几乎什么都能省略，读起来像自然语言。它最著名的产物是 Ruby on Rails，一个把「快速开发网站」做到极致的框架。',
    whyStart: 'Ruby 代码写起来非常顺，适合快速做原型、写脚本。学它能让你体会「语言可以为人服务」是什么感觉，也会让你对「优雅的 API 设计」更敏感。',
    ext: 'hello.rb',
    uses: [
      ['Web 快速开发', 'Ruby on Rails 是它的招牌，一个命令生成完整 CRUD。', '创业公司做 MVP 的首选之一。'],
      ['运维脚本', 'Chef、Puppet 等配置管理工具。', 'DSL 写起来像配置。'],
      ['自动化测试', 'Cucumber、RSpec 让测试读起来像文档。', '行为驱动开发的代表。'],
      ['数据处理', '短脚本处理文本、CSV、爬虫。', '代码量极省。']
    ],
    who: [
      ['GitHub', '早期版本用 Ruby on Rails。'],
      ['Shopify', '电商平台的核心技术栈。'],
      ['Airbnb', '早期 MVP 就是 Rails 写的。']
    ],
    install: [
      ['macOS / Linux', '推荐用 rbenv 或 rvm 管理版本。或直接 brew install ruby。'],
      ['Windows', '用 RubyInstaller（rubyinstaller.org），安装时勾选 MSYS2 工具链。'],
      ['验证', 'ruby -v。运行：ruby hello.rb。']
    ]
  }, {
    hello: 'puts "Hello, World!"',
    run: 'ruby hello.rb',
    helloT: [
      ['puts', '打印并换行。puts 是「put string」的缩写，是个方法。'],
      ['"Hello, World!"', '字符串。单双引号都行，双引号支持 #{} 插值。'],
      ['没有分号', 'Ruby 不需要分号，一行一句。'],
      ['没有括号', '调用方法可以省略括号，这是 Ruby 的风格。'],
      ['一切皆对象', '连数字 1 都是对象，可以调用 1.to_s。']
    ],
    comment: '# 单行注释\n=begin\n多行注释\n=end\nputs "hi"',
    output: 'puts "你好，世界"\nputs 42\nputs "年龄：#{18}"\nprintf("%.2f\\n", 3.14159)',
    var: 'name = "小明"\nage = 18\nputs "#{name} #{age}"\nAGE = 18   # 常量用大写开头',
    varT: [
      ['name =', '局部变量：小写字母或下划线开头。'],
      ['@name', '实例变量：@ 开头，属于对象。'],
      ['AGE', '常量：大写开头。改了会有警告。'],
      [':name', 'Symbol：以冒号开头的「名字」，常作哈希的键。'],
      ['不需要声明', 'Ruby 是动态类型，赋值即声明。']
    ],
    types: [
      ['Integer', '整数', '42', ''],
      ['Float', '小数', '3.14', ''],
      ['String', '字符串', '"hi"', '双引号支持插值'],
      ['Symbol', '符号', ':name', '不可变的「名字」，作键用'],
      ['Array', '数组', '[1, 2]', ''],
      ['Hash', '哈希', '{a: 1}', '键值对集合']
    ],
    typeTrap: '"5" + 1 报错（不像 JS 会拼接）。要转：5.to_s + "1" 或 "5".to_i + 1。Ruby 不做隐式类型转换。',
    cast: '"10".to_i 转整数，"3.14".to_f 转小数，5.to_s 转字符串。转换失败返回 0，不报错。',
    style: '动态类型，不需要声明。变量作用域由开头字符决定（小写局部、@ 实例、$ 全局、大写常量）。',
    op: 'a = 10\nb = 3\nputs a + b\nputs a / b       # 3，整数除法\nputs a.to_f / b  # 3.3333…\nputs a % b\nputs a ** b',
    ops: [
      ['==', '相等', '比较值'],
      ['!=', '不等', ''],
      ['>', '大于', ''],
      ['<', '小于', ''],
      ['&&', '且', '也可写 and'],
      ['||', '或', '也可写 or'],
      ['!', '非', '也可写 not'],
      ['<=>', '比较', '返回 -1 / 0 / 1，排序用']
    ],
    branch: 'score = 85\n\nif score >= 90\n  puts "优秀"\nelsif score >= 60\n  puts "及格"\nelse\n  puts "不及格"\nend',
    grade: 'score = 78\nif score >= 90 then puts "A"\nelsif score >= 80 then puts "B"\nelsif score >= 70 then puts "C"\nelsif score >= 60 then puts "D"\nelse puts "F"\nend',
    nest: 'is_member = true\namount = 120\nif is_member\n  puts amount >= 100 ? "打八折" : "打九折"\nelse\n  puts "不打折"\nend',
    leap: 'year = 2024\nif (year % 4 == 0 && year % 100 != 0) || year % 400 == 0\n  puts "#{year} 是闰年"\nelse\n  puts "#{year} 不是闰年"\nend',
    ternary: 'age = 20\nstatus = age >= 18 ? "成年" : "未成年"\nputs status',
    priorityTrap: 'and / or 的优先级比 = 低，x = true and false 会先赋值。条件里一律用 && / ||。',
    loop: '5.times do |i|\n  puts "第 #{i + 1} 次"\nend',
    loopT: [
      ['5.times', '整数的一个方法，表示「做 5 次」。这是 Ruby 的表达力。'],
      ['do |i|', '块，|i| 是块参数，每轮的值。'],
      ['end', '块结束。'],
      ['等价写法', 'for i in 0...5 ... end，但 Ruby 社区更爱用 each / times。'],
      ['另一种', '(0...5).each { |i| puts i }']
    ],
    while: 'count = 0\nwhile count < 3\n  puts "count = #{count}"\n  count += 1\nend',
    brk: '(1...100).each do |n|\n  if n * n > 50\n    puts "第一个平方超过 50 的数是 #{n}"\n    break\n  end\nend\n\n(1..5).each do |n|\n  next if n == 3\n  puts n\nend',
    nested: '(1..3).each do |i|\n  row = ""\n  (1..i).each { |j| row += "#{j}×#{i}=#{i * j}  " }\n  puts row\nend',
    loopTrap: 'Ruby 的 next 相当于 continue，break 跳出循环，redo 重做这一轮，retry 重试整个 begin 块。四个关键字别混。',
    func: 'def greet(name)\n  puts "你好，#{name}！"\nend\n\ngreet("小明")\ngreet "小红"',
    funcT: [
      ['def', '定义方法。'],
      ['greet', '方法名，蛇形命名。'],
      ['(name)', '参数。括号可以省略。'],
      ['end', '方法结束，不用花括号。'],
      ['返回值', '最后一行表达式的值自动成为返回值，不用写 return。']
    ],
    param: 'def add(a, b)\n  a + b\nend\n\ndef power(base, exp = 2)\n  base ** exp\nend\n\nputs add(3, 4)\nputs power(5)\nputs power(5, 3)',
    ret: 'def divide(a, b)\n  return nil if b == 0\n  a.to_f / b\nend\n\np divide(10, 2)\np divide(1, 0)',
    scope: '局部变量出了方法就没了。块（do...end）里的变量默认也是局部的。Ruby 没有全局变量（除非 $ 开头，但强烈不推荐）。',
    lambda: 'square = ->(x) { x * x }\nputs square.call(5)\n\nsquare2 = lambda { |x| x * x }\nnums = [3, 1, 4, 1, 5]\np nums.sort { |a, b| b <=> a }',
    array: 'scores = [90, 85, 78]\nputs scores[0]\nputs scores.length\n\nscores << 95\nscores.each { |s| puts s }',
    arrayT: [
      ['[90, 85, 78]', '数组。'],
      ['scores[0]', '下标从 0 开始，负数从末尾数。'],
      ['.length', '长度。也可以 .size 或 .count。'],
      ['<< 95', '追加到末尾。也可以用 push。'],
      ['.each { |s| }', '遍历。块参数 s 是每个元素。']
    ],
    list: 'names = ["小明", "小红"]\nnames << "小刚"\nnames.delete("小红")\np names\np names[0..1]\np names.include?("小明")',
    dict: 'student = { name: "小明", age: 18, score: 92 }\nputs student[:name]\nstudent[:age] = 19\nstudent[:city] = "北京"\nputs student.fetch(:phone, "未填")\n\nstudent.each do |k, v|\n  puts "#{k} = #{v}"\nend',
    iter: 'scores = [90, 85, 78, 95]\nputs scores.max\nputs scores.sum / scores.length.to_f\n\npassed = scores.select { |s| s >= 80 }\np passed\n\ndoubled = scores.map { |s| s * 2 }\np doubled',
    arrayTrap: 'Ruby 的 Array 方法大多返回新数组（map、select），带感叹号的（map!、select!）才原地修改。搞混会让你以为没生效。',
    str: 'name = "小明"\ngreeting = "你好，#{name}！"\nputs greeting.length\nputs greeting.upcase\nputs greeting.sub("小明", "小红")',
    slice: 's = "Ruby编程"\nputs s[0]\nputs s[0, 4]\nputs s[4..]\nputs s.reverse\nputs s.chars.first(2).join',
    format: 'name = "小明"\nage = 18\nputs "#{name}今年#{age}岁"\nputs format("%.2f", 3.14159)\nputs 1234567.to_s.reverse.scan(/\\d{1,3}/).join(",").reverse',
    split: 'line = "苹果,香蕉,橘子"\nitems = line.split(",")\np items\nputs items.join("-")\nputs "  x  ".strip',
    io: 'print "请输入名字："\nname = gets.chomp\nprint "请输入年龄："\nage = gets.to_i\nputs "你好，#{name}，你明年 #{age + 1} 岁"',
    read: 'content = File.read("notes.txt", encoding: "utf-8")\nputs content\n\nFile.foreach("notes.txt") do |line|\n  puts line\nend',
    write: 'File.write("output.txt", "第一行\\n")\nFile.open("output.txt", "a") { |f| f.puts "追加" }',
    args: '# ruby script.rb hello world\np ARGV\nputs "参数个数：#{ARGV.length}"',
    err: 'begin\n  n = Integer("abc")\nrescue ArgumentError => e\n  puts "不是合法数字：#{e.message}"\nensure\n  puts "无论如何都会执行"\nend',
    raise: 'def set_age(age)\n  raise ArgumentError, "年龄不能是负数，收到 #{age}" if age < 0\n  age\nend',
    finally: 'def read_config(path)\n  File.read(path)\nrescue Errno::ENOENT\n  puts "配置文件不存在"\n  ""\nend',
    errTrap: 'Ruby 的 rescue StandardError 是默认的，但 rescue Exception 会连「Ctrl+C 退出」都捕获，导致程序停不下来。永远只 rescue 具体异常。',
    cls: 'class Dog\n  attr_reader :name, :age\n\n  def initialize(name, age)\n    @name = name\n    @age = age\n  end\n\n  def bark\n    puts "#{@name} 在叫：汪汪！"\n  end\nend\n\nd = Dog.new("旺财", 3)\nd.bark\nputs d.name',
    clsT: [
      ['class Dog', '定义类。'],
      ['attr_reader :name', '自动生成读取方法 name。等价于手写 def name; @name; end。'],
      ['def initialize', '构造函数。'],
      ['@name', '实例变量，属于对象。'],
      ['Dog.new(...)', '创建对象。']
    ],
    init: 'class BankAccount\n  attr_reader :owner, :balance\n\n  def initialize(owner, balance = 0)\n    @owner = owner\n    @balance = balance\n  end\n\n  def deposit(amount)\n    raise ArgumentError, "金额必须大于 0" if amount <= 0\n    @balance += amount\n  end\nend',
    inherit: 'class Animal\n  def initialize(name)\n    @name = name\n  end\n\n  def speak\n    "……"\n  end\nend\n\nclass Cat < Animal\n  def speak\n    "#{@name}：喵"\n  end\nend\n\nputs Cat.new("咪咪").speak'
  });

  window.BGN.kotlin = mk({
    id: 'kotlin', name: 'Kotlin', cn: '科特林', tagline: 'Android 官方首选，比 Java 更简洁更安全',
    what: 'Kotlin 跑在 JVM 上，和 Java 可以互相调用。它修掉了 Java 的很多痛点：空指针用类型系统挡住、属性不用写 getter、函数是一等公民、语法更短。',
    whyStart: 'Google 已把 Kotlin 定为 Android 开发的首选语言。同时它也能写后端（Ktor、Spring Boot 支持）、跨平台（Compose Multiplatform）。学 Android 就绕不开它。',
    ext: 'Main.kt',
    uses: [
      ['Android 开发', '官方首选语言，新项目基本都用它。', 'Jetpack Compose 也以 Kotlin 为主。'],
      ['后端服务', 'Ktor、Spring Boot 都支持 Kotlin。', '和 Java 生态完全互通。'],
      ['跨平台 UI', 'Compose Multiplatform 一套代码跑 Android / iOS / 桌面。', ''],
      ['脚本与工具', 'Kotlin Script 可以当脚本用。', '']
    ],
    who: [
      ['Google', 'Android 官方语言。'],
      ['JetBrains', 'Kotlin 的创造者，IntelliJ IDEA 的开发商。'],
      ['Coursera', '后端部分迁移到 Kotlin。']
    ],
    install: [
      ['最简单', '装 IntelliJ IDEA 社区版，新建 Kotlin 项目即可。'],
      ['命令行', '装 SDKMAN 后执行 sdk install kotlin，或用 brew install kotlin。'],
      ['在线', 'play.kotlinlang.org 直接在浏览器里写。']
    ]
  }, {
    hello: 'fun main() {\n    println("Hello, World!")\n}',
    run: 'kotlinc Main.kt -include-runtime -d main.jar && java -jar main.jar',
    helloT: [
      ['fun', '定义函数。'],
      ['main()', '入口函数，不需要参数和返回值。'],
      ['{ }', '函数体。'],
      ['println(...)', '打印并换行。不需要 System.out。'],
      ['没有分号', 'Kotlin 不需要分号。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\nfun main() { println("hi") }',
    output: 'println("你好，世界")\nprintln(42)\nprintln("年龄：${18}")\nprintln("保留两位：%.2f".format(3.14159))',
    var: 'val name = "小明"     // 不可变，相当于 final\nvar age = 18           // 可变\nage += 1\nprintln("$name $age")',
    varT: [
      ['val', '不可变变量（value）。优先用它。'],
      ['var', '可变变量（variable）。确实要改才用。'],
      ['name =', '类型自动推断，也可以写 val name: String = "小明"。'],
      ['$name', '字符串模板，直接嵌变量。${表达式} 可以嵌复杂表达式。'],
      ['类型推断', 'Kotlin 的类型推断很强，大部分时候不用写类型。']
    ],
    types: [
      ['Int', '整数', '42', ''],
      ['Long', '长整数', '42L', ''],
      ['Double', '小数', '3.14', ''],
      ['Boolean', '布尔', 'true', ''],
      ['String', '字符串', '"hi"', ''],
      ['String?', '可空字符串', 'null', '? 表示可以是 null']
    ],
    typeTrap: 'Kotlin 区分 String 和 String?。String? 不能直接调用 .length，必须先判空（?.、?:、if）。这是它消灭空指针的核心机制。',
    cast: 'toInt()、toString()、toDouble()。注意 "abc".toInt() 会抛异常，用 toIntOrNull() 更安全。',
    style: '静态类型，val / var 声明。可空性写在类型里（String?），编译器强制你处理 null。',
    op: 'val a = 10\nval b = 3\nprintln(a + b)\nprintln(a / b)        // 3，整数除法\nprintln(a % b)\nprintln(a.toDouble() / b)',
    ops: [
      ['==', '相等', '等价于 equals，比较内容'],
      ['!=', '不等', ''],
      ['>', '大于', ''],
      ['<', '小于', ''],
      ['&&', '且', '短路'],
      ['||', '或', '短路'],
      ['!', '非', ''],
      ['?:', 'Elvis', '左边为 null 时取右边']
    ],
    branch: 'val score = 85\n\nif (score >= 90) {\n    println("优秀")\n} else if (score >= 60) {\n    println("及格")\n} else {\n    println("不及格")\n}',
    grade: 'val score = 78\nval grade = when {\n    score >= 90 -> "A"\n    score >= 80 -> "B"\n    score >= 70 -> "C"\n    score >= 60 -> "D"\n    else -> "F"\n}\nprintln(grade)',
    nest: 'val isMember = true\nval amount = 120\nif (isMember) {\n    println(if (amount >= 100) "打八折" else "打九折")\n} else {\n    println("不打折")\n}',
    leap: 'val year = 2024\nif ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)\n    println("$year 是闰年")\nelse\n    println("$year 不是闰年")',
    ternary: 'val age = 20\nval status = if (age >= 18) "成年" else "未成年"\nprintln(status)',
    priorityTrap: 'Kotlin 没有三元运算符，用 if 表达式代替。when 比 if-else 链更清楚，尤其是多分支。',
    loop: 'for (i in 0 until 5) {\n    println("第 ${i + 1} 次")\n}',
    loopT: [
      ['for', '循环关键字。'],
      ['i in 0 until 5', '范围 0 到 4。until 是左闭右开。'],
      ['0..5', '左闭右闭，包含 5。'],
      ['downTo / step', '递减和步长：10 downTo 1 step 2。'],
      ['repeat(5) { }', '更简洁的固定次数循环。']
    ],
    while: 'var count = 0\nwhile (count < 3) {\n    println("count = $count")\n    count++\n}',
    brk: 'for (n in 1 until 100) {\n    if (n * n > 50) {\n        println("第一个平方超过 50 的数是 $n")\n        break\n    }\n}',
    nested: 'for (i in 1..3) {\n    val row = StringBuilder()\n    for (j in 1..i) row.append("$j×$i=${i * j}  ")\n    println(row)\n}',
    loopTrap: 'Kotlin 的 for 不能写 C 式的 for(int i=0;i<5;i++)。要用范围、repeat 或 while。',
    func: 'fun greet(name: String) {\n    println("你好，$name！")\n}\n\nfun main() {\n    greet("小明")\n    greet("小红")\n}',
    funcT: [
      ['fun', '定义函数。'],
      ['greet', '函数名。'],
      ['name: String', '参数名在前、类型在后，必须写类型。'],
      ['无返回类型', '不写就是 Unit（相当于 void）。'],
      ['greet("小明")', '调用。']
    ],
    param: 'fun add(a: Int, b: Int): Int {\n    return a + b\n}\n\nfun power(base: Double, exp: Int = 2): Double {\n    return Math.pow(base, exp.toDouble())\n}',
    ret: 'fun divide(a: Int, b: Int): Double? {\n    if (b == 0) return null\n    return a.toDouble() / b\n}',
    scope: '块作用域。Kotlin 支持闭包：lambda 里能访问外面的变量（var 也能改）。',
    lambda: 'val square = { x: Int -> x * x }\nprintln(square(5))\n\nval nums = listOf(3, 1, 4, 1, 5)\nprintln(nums.sortedByDescending { it })',
    array: 'val scores = listOf(90, 85, 78)\nprintln(scores[0])\nprintln(scores.size)\n\nval mutable = mutableListOf(90, 85)\nmutable.add(78)\nfor (s in mutable) println(s)',
    arrayT: [
      ['listOf(...)', '不可变列表。'],
      ['mutableListOf(...)', '可变列表，能 add / remove。'],
      ['scores[0]', '下标访问。越界抛 IndexOutOfBoundsException。'],
      ['.size', '长度是属性，不带括号。'],
      ['for (s in ...)', '遍历。']
    ],
    list: 'val names = mutableListOf("小明", "小红")\nnames.add("小刚")\nnames.remove("小红")\nprintln(names)\nprintln(names.joinToString("-"))',
    dict: 'val student = mutableMapOf(\n    "name" to "小明",\n    "age" to 18\n)\nstudent["score"] = 92\nprintln(student["name"])\nprintln(student.getOrDefault("phone", "未填"))\n\nfor ((k, v) in student) {\n    println("$k = $v")\n}',
    iter: 'val scores = listOf(90, 85, 78, 95)\nprintln(scores.average())\nprintln(scores.max())\nval passed = scores.filter { it >= 80 }\nprintln(passed)\nval doubled = scores.map { it * 2 }',
    arrayTrap: 'listOf 返回的列表不能改，调用 add 会编译报错。要改必须用 mutableListOf。这是 Kotlin 用类型区分可变性的设计。',
    str: 'val name = "小明"\nval greeting = "你好，$name！"\nprintln(greeting.length)\nprintln(greeting.uppercase())\nprintln(greeting.replace("小明", "小红"))',
    slice: 'val s = "Kotlin编程"\nprintln(s[0])\nprintln(s.substring(0, 6))\nprintln(s.substring(6))\nprintln(s.reversed())',
    format: 'val name = "小明"\nval age = 18\nprintln("$name 今年 $age 岁")\nprintln("%.2f".format(3.14159))\nprintln("%,d".format(1234567))',
    split: 'val line = "苹果,香蕉,橘子"\nval items = line.split(",")\nprintln(items)\nprintln(items.joinToString("-"))\nprintln("  x  ".trim())',
    io: 'fun main() {\n    print("请输入名字：")\n    val name = readLine() ?: ""\n    print("请输入年龄：")\n    val age = readLine()?.toIntOrNull() ?: 0\n    println("你好，$name，你明年 ${age + 1} 岁")\n}',
    read: 'import java.io.File\n\nval content = File("notes.txt").readText()\nprintln(content)\n\nFile("notes.txt").forEachLine { println(it) }',
    write: 'import java.io.File\n\nFile("output.txt").writeText("第一行\\n")\nFile("output.txt").appendText("追加\\n")',
    args: 'fun main(args: Array<String>) {\n    println("参数个数：${args.size}")\n    args.forEach { println(it) }\n}',
    err: 'try {\n    val n = "abc".toInt()\n    println(n)\n} catch (e: NumberFormatException) {\n    println("不是合法数字：${e.message}")\n} finally {\n    println("无论如何都会执行")\n}',
    raise: 'fun setAge(age: Int): Int {\n    require(age >= 0) { "年龄不能是负数，收到 $age" }\n    return age\n}',
    finally: 'fun readConfig(path: String): String {\n    return try {\n        java.io.File(path).readText()\n    } catch (e: java.io.FileNotFoundException) {\n        println("配置文件不存在")\n        ""\n    }\n}',
    errTrap: 'Kotlin 没有受检异常，不强制 try。但也因此容易忘记处理。建议用 Result 或密封类显式表达「可能失败」。',
    cls: 'class Dog(val name: String, val age: Int) {\n    fun bark() {\n        println("$name 在叫：汪汪！")\n    }\n}\n\nfun main() {\n    val d = Dog("旺财", 3)\n    d.bark()\n    println(d.name)\n}',
    clsT: [
      ['class Dog(...)', '定义类。主构造函数写在类名后面。'],
      ['val name: String', '构造函数参数加 val 就自动变成属性，不用手写赋值。'],
      ['fun bark()', '方法。'],
      ['Dog("旺财", 3)', '创建对象，不需要 new。'],
      ['d.name', '访问属性。']
    ],
    init: 'class BankAccount(val owner: String, private var balance: Double = 0.0) {\n    fun deposit(amount: Double): Double {\n        require(amount > 0) { "金额必须大于 0" }\n        balance += amount\n        return balance\n    }\n}',
    inherit: 'open class Animal(val name: String) {\n    open fun speak(): String = "……"\n}\n\nclass Cat(name: String) : Animal(name) {\n    override fun speak(): String = "$name：喵"\n}\n\nfun main() { println(Cat("咪咪").speak()) }'
  });

  window.BGN.swift = mk({
    id: 'swift', name: 'Swift', cn: '雨燕', tagline: '苹果生态的官方语言，安全又现代',
    what: 'Swift 是苹果为 iOS / macOS 开发设计的语言。它语法干净、类型安全、性能接近 C，还带了「可选类型」这个消灭空指针的机制。',
    whyStart: '想做 iOS App，Swift 是唯一选择。它也是学习「现代类型系统」的好样本：可选类型、值类型、协议导向编程，这些概念在别的语言里也有。',
    ext: 'main.swift',
    uses: [
      ['iOS / iPadOS App', '所有原生 App 的主要语言。', 'App Store 上架必需。'],
      ['macOS 桌面应用', '配合 SwiftUI 写原生界面。', ''],
      ['服务端', 'Vapor 框架可以写后端。', '生态还在成长。'],
      ['跨平台', 'Swift 也在向 Linux、Windows 扩展。', '']
    ],
    who: [
      ['Apple', 'Swift 的创造者，自家 App 大量使用。'],
      ['Airbnb', 'iOS 客户端。'],
      ['LinkedIn', '主 App 的部分模块。']
    ],
    install: [
      ['macOS', '装 Xcode（App Store 免费），自带 Swift。终端输入 swift --version 验证。'],
      ['Linux', '到 swift.org 下载工具链，或用 swiftly 安装。'],
      ['在线', 'swiftfiddle.com 或 godbolt 可以直接跑。']
    ]
  }, {
    hello: 'print("Hello, World!")',
    run: 'swift main.swift',
    helloT: [
      ['print', '打印并换行。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['没有分号', 'Swift 不需要分号。'],
      ['顶层代码', '单文件脚本可以直接写语句，不需要 main 函数。'],
      ['类型推断', 'print 的参数类型会自动推断。']
    ],
    comment: '// 单行注释\n/* 多行注释，可以嵌套 /* 这样 */ */\nprint("hi")',
    output: 'print("你好，世界")\nprint(42)\nprint("年龄：\\(18)")\nprint(String(format: "%.2f", 3.14159))',
    var: 'let name = "小明"    // 常量\nvar age = 18          // 变量\nage += 1\nprint("\\(name) \\(age)")',
    varT: [
      ['let', '常量，赋值后不能改。优先用它。'],
      ['var', '变量，可以改。'],
      ['name =', '类型自动推断，也可写 let name: String = "小明"。'],
      ['\\(...)', '字符串插值，反斜杠加括号。'],
      ['类型安全', 'Swift 不做隐式类型转换，Int 和 Double 相加必须显式转。']
    ],
    types: [
      ['Int', '整数', '42', ''],
      ['Double', '小数', '3.14', '默认小数类型'],
      ['String', '字符串', '"hi"', ''],
      ['Bool', '布尔', 'true', ''],
      ['Character', '单字符', '"A"', '双引号但只能一个字符'],
      ['String?', '可选字符串', 'nil', '? 表示可能有值也可能是 nil']
    ],
    typeTrap: 'Int 和 Double 不能直接运算：let x: Int = 1; let y: Double = 2.0; x + y 编译报错。必须 Double(x) + y。',
    cast: 'Int(3.9) 截断成 3（不是四舍五入）。Int("10") 返回 Int?（可能失败），Int("abc") 是 nil。',
    style: '静态类型，let / var 声明。可选类型 String? 必须解包才能用，编译器强制处理 nil。',
    op: 'let a = 10\nlet b = 3\nprint(a + b)\nprint(a / b)          // 3，整数除法\nprint(a % b)\nprint(Double(a) / Double(b))',
    ops: [
      ['==', '相等', '比较值'],
      ['!=', '不等', ''],
      ['>', '大于', ''],
      ['<', '小于', ''],
      ['&&', '且', '短路'],
      ['||', '或', '短路'],
      ['!', '非', ''],
      ['??', '空合并', '左边是 nil 时取右边']
    ],
    branch: 'let score = 85\n\nif score >= 90 {\n    print("优秀")\n} else if score >= 60 {\n    print("及格")\n} else {\n    print("不及格")\n}',
    grade: 'let score = 78\nlet grade: String\nswitch score {\ncase 90...: grade = "A"\ncase 80..<90: grade = "B"\ncase 70..<80: grade = "C"\ncase 60..<70: grade = "D"\ndefault: grade = "F"\n}\nprint(grade)',
    nest: 'let isMember = true\nlet amount = 120\nif isMember {\n    print(amount >= 100 ? "打八折" : "打九折")\n} else {\n    print("不打折")\n}',
    leap: 'let year = 2024\nif (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 {\n    print("\\(year) 是闰年")\n} else {\n    print("\\(year) 不是闰年")\n}',
    ternary: 'let age = 20\nlet status = age >= 18 ? "成年" : "未成年"\nprint(status)',
    priorityTrap: 'Swift 的 if 条件必须写括号吗？不用，但花括号必须有。这一点和 Go 类似。',
    loop: 'for i in 0..<5 {\n    print("第 \\(i + 1) 次")\n}',
    loopT: [
      ['for', '循环关键字。'],
      ['i in 0..<5', '范围 0 到 4。..< 是左闭右开，... 是闭区间。'],
      ['{ }', '循环体。花括号必须写。'],
      ['stride', '带步长：for i in stride(from: 10, to: 0, by: -2)。'],
      ['不写括号', '条件不写小括号，但花括号必须有。']
    ],
    while: 'var count = 0\nwhile count < 3 {\n    print("count = \\(count)")\n    count += 1\n}',
    brk: 'for n in 1..<100 {\n    if n * n > 50 {\n        print("第一个平方超过 50 的数是 \\(n)")\n        break\n    }\n}',
    nested: 'for i in 1...3 {\n    var row = ""\n    for j in 1...i {\n        row += "\\(j)×\\(i)=\\(i * j)  "\n    }\n    print(row)\n}',
    loopTrap: 'Swift 的 switch 不会「贯穿」，每个 case 不用 break。想贯穿要显式写 fallthrough。',
    func: 'func greet(_ name: String) {\n    print("你好，\\(name)！")\n}\n\ngreet("小明")\ngreet("小红")',
    funcT: [
      ['func', '定义函数。'],
      ['greet', '函数名。'],
      ['_ name: String', '下划线表示「调用时不写参数标签」。不加就要写 greet(name: "小明")。'],
      ['{ }', '函数体。'],
      ['greet("小明")', '调用。']
    ],
    param: 'func add(_ a: Int, _ b: Int) -> Int {\n    return a + b\n}\n\nfunc power(_ base: Double, exp: Int = 2) -> Double {\n    return pow(base, Double(exp))\n}',
    ret: 'func divide(_ a: Int, _ b: Int) -> Double? {\n    if b == 0 { return nil }\n    return Double(a) / Double(b)\n}',
    scope: '块作用域。Swift 支持闭包捕获外部变量。注意闭包里引用 self 要显式写 self，避免循环引用。',
    lambda: 'let square = { (x: Int) -> Int in x * x }\nprint(square(5))\n\nvar nums = [3, 1, 4, 1, 5]\nnums.sort { $0 > $1 }\nprint(nums)',
    array: 'let scores = [90, 85, 78]\nprint(scores[0])\nprint(scores.count)\n\nvar s2 = scores\ns2.append(95)\nfor s in s2 {\n    print(s)\n}',
    arrayT: [
      ['[90, 85, 78]', '数组，用方括号。'],
      ['scores[0]', '下标访问，越界会崩溃。用 indices 判断更安全。'],
      ['.count', '元素个数，属性不带括号。'],
      ['var s2 = scores', 'Swift 的数组是值类型，赋值会复制。改 s2 不影响 scores。'],
      ['.append(95)', '只有 var 数组能追加。let 数组不能改。']
    ],
    list: 'var names = ["小明", "小红"]\nnames.append("小刚")\nnames.remove(at: 0)\nprint(names)\nprint(names.joined(separator: "-"))',
    dict: 'var student: [String: Any] = ["name": "小明", "age": 18]\nprint(student["name"]!)\nstudent["score"] = 92\nprint(student["phone"] ?? "未填")\n\nfor (k, v) in student {\n    print("\\(k) = \\(v)")\n}',
    iter: 'let scores = [90, 85, 78, 95]\nprint(scores.reduce(0, +) / scores.count)\nprint(scores.max()!)\nlet passed = scores.filter { $0 >= 80 }\nprint(passed)\nlet doubled = scores.map { $0 * 2 }',
    arrayTrap: 'Swift 数组是值类型，传参和赋值都是复制。以为在改原数组、实际改的是副本，是最常见的困惑。',
    str: 'let name = "小明"\nlet greeting = "你好，\\(name)！"\nprint(greeting.count)\nprint(greeting.uppercased())\nprint(greeting.replacingOccurrences(of: "小明", with: "小红"))',
    slice: 'let s = "Swift编程"\nprint(s.first!)\nlet idx = s.index(s.startIndex, offsetBy: 5)\nprint(s[..<idx])\nprint(String(s.reversed()))',
    format: 'let name = "小明"\nlet age = 18\nprint("\\(name)今年\\(age)岁")\nprint(String(format: "%.2f", 3.14159))\nlet nf = NumberFormatter()\nnf.numberStyle = .decimal\nprint(nf.string(from: 1234567)!)',
    split: 'let line = "苹果,香蕉,橘子"\nlet items = line.split(separator: ",")\nprint(items)\nprint(items.joined(separator: "-"))\nprint("  x  ".trimmingCharacters(in: .whitespaces))',
    io: 'print("请输入名字：", terminator: "")\nlet name = readLine() ?? ""\nprint("请输入年龄：", terminator: "")\nlet age = Int(readLine() ?? "") ?? 0\nprint("你好，\\(name)，你明年 \\(age + 1) 岁")',
    read: 'let content = try String(contentsOfFile: "notes.txt", encoding: .utf8)\nprint(content)\n\ncontent.enumerateLines { line, _ in\n    print(line)\n}',
    write: 'try "第一行\\n".write(toFile: "output.txt", atomically: true, encoding: .utf8)\n\nlet handle = FileHandle(forWritingAtPath: "output.txt")!\nhandle.seekToEndOfFile()\nhandle.write("追加\\n".data(using: .utf8)!)',
    args: '// swift script.swift hello world\nprint(CommandLine.arguments)\nprint("参数个数：\\(CommandLine.arguments.count - 1)")',
    err: 'do {\n    let n = try parse("abc")\n    print(n)\n} catch {\n    print("出错了：\\(error)")\n}',
    raise: 'enum AgeError: Error {\n    case negative(Int)\n}\n\nfunc setAge(_ age: Int) throws -> Int {\n    if age < 0 { throw AgeError.negative(age) }\n    return age\n}',
    finally: 'func readConfig(_ path: String) -> String {\n    do {\n        return try String(contentsOfFile: path, encoding: .utf8)\n    } catch {\n        print("读取失败：\\(error.localizedDescription)")\n        return ""\n    }\n}',
    errTrap: 'Swift 的 try 必须写在 do 里，或者函数声明 throws 往上抛。忘了 try 编译不过——这是它的强制检查。',
    cls: 'class Dog {\n    let name: String\n    let age: Int\n\n    init(name: String, age: Int) {\n        self.name = name\n        self.age = age\n    }\n\n    func bark() {\n        print("\\(name) 在叫：汪汪！")\n    }\n}\n\nlet d = Dog(name: "旺财", age: 3)\nd.bark()',
    clsT: [
      ['class Dog', '定义类。也可以用 struct 定义值类型。'],
      ['let name: String', '属性，必须声明类型。'],
      ['init(...)', '构造函数。Swift 没有默认构造函数，要自己写。'],
      ['self.name = name', '用 self 区分属性和参数。'],
      ['Dog(name:age:)', '创建对象，参数标签必须写（除非用 _ 省略）。']
    ],
    init: 'class BankAccount {\n    let owner: String\n    private(set) var balance: Double\n\n    init(owner: String, balance: Double = 0) {\n        self.owner = owner\n        self.balance = balance\n    }\n\n    func deposit(_ amount: Double) throws -> Double {\n        guard amount > 0 else { throw NSError(domain: "bank", code: 1) }\n        balance += amount\n        return balance\n    }\n}',
    inherit: 'class Animal {\n    let name: String\n    init(name: String) { self.name = name }\n    func speak() -> String { "……" }\n}\n\nclass Cat: Animal {\n    override func speak() -> String { "\\(name)：喵" }\n}\n\nprint(Cat(name: "咪咪").speak())'
  });
})();

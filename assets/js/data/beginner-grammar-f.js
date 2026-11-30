/* SYNTAX · L1 语法档案（第 7 批：Solidity / SQL / R / Julia / MATLAB / Mojo / GDScript / Lua / Bash / PowerShell / Perl / Erlang） */
(function () {
  'use strict';
  window.BGN = window.BGN || {};
  if (!window.BGN.mk) return;
  var mk = window.BGN.mk;

  window.BGN.solidity = mk({
    id: 'solidity', name: 'Solidity', cn: 'Solidity', tagline: '写智能合约，代码即法律',
    what: 'Solidity 是写以太坊智能合约的语言，语法像 JavaScript。合约部署到区块链后不可修改，所以「写错就是永久损失」，这是它和其它语言最大的不同。',
    whyStart: '想进 Web3、做 DeFi 或 NFT，Solidity 是必修。但请记住：它涉及真金白银，一个漏洞可能让几千万美元瞬间归零。',
    ext: 'Hello.sol',
    uses: [['智能合约', '代币、NFT、DeFi 协议。', ''], ['链上治理', 'DAO 的投票与执行。', ''], ['跨链桥', '资产跨链转移。', ''], ['学习', '理解区块链如何执行代码。', '']],
    who: [['Uniswap', '最大的去中心化交易所。'], ['OpenSea', 'NFT 市场。'], ['Aave', '借贷协议。']],
    install: [['最简单', 'remix.ethereum.org 在浏览器里写、编译、部署到测试网。'], ['本地', 'npm install -g hardhat，然后 npx hardhat init。'], ['注意', '先在测试网练，别在主网试错。']]
  }, {
    hello: '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ncontract Hello {\n    function greet() public pure returns (string memory) {\n        return "Hello, World!";\n    }\n}',
    run: '在 Remix 里点 Deploy，再调用 greet()',
    helloT: [
      ['pragma solidity ^0.8.0', '指定编译器版本。^ 表示「这个版本及以上，但不跨大版本」。'],
      ['contract Hello', '定义合约。合约相当于「类 + 部署实例」。'],
      ['function greet()', '定义函数。'],
      ['public pure', 'public 任何人都能调用；pure 表示不读也不改链上状态。'],
      ['returns (string memory)', '返回类型。memory 表示数据放内存，不是持久存储。']
    ],
    comment: '// 单行注释\n/* 多行注释 */\n/// NatSpec 文档注释，会显示给用户\ncontract Demo {}',
    output: '// 合约不能直接 print。要「看到值」，靠返回值或事件\nfunction get() public pure returns (uint) {\n    return 42;\n}\n\n// 事件（写入日志，前端能读到）\nevent Log(string msg);\nemit Log("你好");',
    var: 'contract Demo {\n    uint256 public count = 0;      // 状态变量，存在链上\n    string public name = "小明";\n\n    function inc() public {\n        uint256 temp = count + 1;  // 局部变量，只在函数内\n        count = temp;\n    }\n}',
    varT: [
      ['uint256', '256 位无符号整数。Solidity 没有负数（要负数用 int256）。'],
      ['public', '自动生成 getter 函数，外部能读。'],
      ['状态变量', '写在合约里、函数外，数据存在区块链上，调用要花 gas。'],
      ['局部变量', '写在函数里，只在执行期间存在，不花存储费用。'],
      ['没有浮点数', 'Solidity 不支持小数。金额用「最小单位」（wei）存整数。']
    ],
    types: [['uint256', '无符号整数', '42', '最常用'], ['int256', '有符号整数', '-42', ''], ['address', '地址', '0xAbC...', '20 字节'], ['bool', '布尔', 'true', ''], ['string', '字符串', '"hi"', ''], ['mapping', '映射', 'mapping(address => uint)', '类似字典']],
    typeTrap: 'Solidity 没有小数。1.5 个 ETH 要写成 1500000000000000000 wei。算利率要用「先乘后除」避免精度丢失。',
    cast: 'uint256(x)、address(uint160(x))、payable(addr)。类型转换必须显式，且要检查溢出（0.8 起默认检查）。',
    style: '静态类型，必须声明。所有状态修改都要发交易、花 gas。写合约前先想清楚「谁能调用、改什么状态」。',
    op: 'uint a = 10;\nuint b = 3;\nuint sum = a + b;      // 13\nuint diff = a - b;     // 7（0.8 起下溢会 revert）\nuint prod = a * b;\nuint quot = a / b;     // 3\nuint rem = a % b;      // 1',
    ops: [['==', '相等', ''], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', ''], ['||', '或', ''], ['!', '非', '']],
    branch: 'function grade(uint score) public pure returns (string memory) {\n    if (score >= 90) return "A";\n    else if (score >= 60) return "P";\n    else return "F";\n}',
    loop: 'function sumTo(uint n) public pure returns (uint) {\n    uint total = 0;\n    for (uint i = 1; i <= n; i++) {\n        total += i;\n    }\n    return total;\n}',
    while: 'function loopDemo() public pure returns (uint) {\n    uint count = 0;\n    while (count < 3) {\n        count++;\n    }\n    return count;\n}',
    func: 'function greet(string memory name) public pure returns (string memory) {\n    return string(abi.encodePacked("你好，", name));\n}',
    array: 'uint[] public scores;   // 动态数组\n\nfunction add(uint s) public {\n    scores.push(s);\n}\n\nfunction get(uint i) public view returns (uint) {\n    return scores[i];\n}',
    dict: 'mapping(address => uint256) public balances;\n\nfunction set(uint256 v) public {\n    balances[msg.sender] = v;\n}\n\nfunction get() public view returns (uint256) {\n    return balances[msg.sender];\n}',
    str: 'function len(string memory s) public pure returns (uint) {\n    return bytes(s).length;   // 字节数，不是字符数\n}\n\n// 中文一个字符占 3 字节',
    cls: 'contract Dog {\n    string public name;\n    uint public age;\n\n    constructor(string memory _name, uint _age) {\n        name = _name;\n        age = _age;\n    }\n\n    function bark() public view returns (string memory) {\n        return string(abi.encodePacked(name, " 在叫：汪汪！"));\n    }\n}'
  });

  window.BGN.sql = mk({
    id: 'sql', name: 'SQL', cn: '结构化查询语言', tagline: '和数据库对话的唯一方式',
    what: 'SQL 不是「写程序」，而是「描述你要什么数据」。你写「我要哪些行、哪些列、怎么排序」，数据库自己决定怎么取。这是声明式语言和命令式语言的根本区别。',
    whyStart: '任何有数据的系统都要用数据库，而操作数据库就要 SQL。它是少数「学一次用一辈子」的技能——换了语言、换了框架，SQL 还是那个 SQL。',
    ext: 'query.sql',
    uses: [['后端开发', '所有业务系统的数据存取。', ''], ['数据分析', '从数据仓库里取数、做报表。', ''], ['数据科学', '配合 Python / R 做分析。', ''], ['运维', '排查数据问题、修数据。', '']],
    who: [['所有互联网公司', '关系型数据库无处不在。'], ['银行', '核心交易系统。'], ['电商', '订单、库存、用户数据。']],
    install: [['最简单', 'sqliteonline.com 在线练习，或装 DB Browser for SQLite。'], ['本地', '装 MySQL / PostgreSQL，或用 Docker 一行命令起一个。'], ['练习', 'sqlzoo.net 有交互式练习。']]
  }, {
    hello: "-- 第一句 SQL：查一个常量\nSELECT 'Hello, World!' AS greeting;",
    run: '在数据库客户端里执行（如 sqlite3、psql、DBeaver）',
    helloT: [
      ['SELECT', '查询关键字。后面跟你要的列。'],
      ["'Hello, World!'", '字符串字面量，用单引号。SQL 里双引号是「标识符」，不是字符串。'],
      ['AS greeting', '给这一列起别名，结果显示成 greeting。'],
      [';', '语句结束。有些客户端必须写。'],
      ['--', '注释。也可以写 /* 多行 */。']
    ],
    comment: '-- 单行注释\n/* 多行注释 */\nSELECT 1;',
    output: "SELECT 42 AS n;\nSELECT '你好' AS msg;\nSELECT 3.14 AS pi;",
    var: "-- SQL 没有「变量」，但可以用 CTE 或临时表\nWITH params AS (\n  SELECT '小明' AS name, 18 AS age\n)\nSELECT name, age FROM params;",
    varT: [
      ['WITH ... AS (...)', '公用表表达式（CTE），相当于「临时命名结果」。'],
      ['AS name', '给列或表起别名。'],
      ['没有变量', 'SQL 是声明式，不存中间值。要复用就写 CTE 或视图。'],
      ['类型', '由表结构决定，查询时不需要声明。'],
      ['注释', '-- 单行，/* */ 多行。']
    ],
    types: [['INTEGER', '整数', '42', ''], ['DECIMAL(p,s)', '精确小数', '3.14', '金额必须用它'], ['VARCHAR(n)', '变长字符串', "'hi'", ''], ['TEXT', '长文本', "'...'", ''], ['DATE', '日期', "'2024-03-15'", ''], ['BOOLEAN', '布尔', 'TRUE', '有些库用 0/1']],
    typeTrap: '金额别用 FLOAT，浮点会丢精度。用 DECIMAL(10,2)。另外字符串必须用单引号，双引号在标准 SQL 里是「列名」。',
    cast: 'CAST(x AS INTEGER)、x::int（PostgreSQL）。字符串转日期：CAST(\'2024-03-15\' AS DATE)。',
    style: '声明式：描述「要什么」，不说「怎么做」。没有循环、没有变量（除了 CTE 和存储过程）。',
    op: "SELECT 10 + 3 AS sum,\n       10 - 3 AS diff,\n       10 * 3 AS prod,\n       10 / 3 AS int_div,     -- 整数除法得 3\n       10 % 3 AS rem,\n       10.0 / 3 AS real_div;  -- 得 3.3333",
    ops: [['=', '等于', ''], ['<>', '不等于', '也可写 !=，但 <> 是标准'], ['>', '大于', ''], ['<', '小于', ''], ['AND', '且', ''], ['OR', '或', ''], ['NOT', '非', ''], ['LIKE', '模糊匹配', "'%关键字%'"]],
    branch: "SELECT name,\n       CASE\n         WHEN score >= 90 THEN 'A'\n         WHEN score >= 60 THEN 'P'\n         ELSE 'F'\n       END AS grade\nFROM students;",
    grade: "SELECT name, score,\n       CASE\n         WHEN score >= 90 THEN 'A'\n         WHEN score >= 80 THEN 'B'\n         WHEN score >= 70 THEN 'C'\n         WHEN score >= 60 THEN 'D'\n         ELSE 'F'\n       END AS grade\nFROM students\nORDER BY score DESC;",
    loop: "-- SQL 没有循环。要「重复」用递归 CTE\nWITH RECURSIVE nums(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM nums WHERE n < 5\n)\nSELECT n FROM nums;",
    while: "-- 同样用递归 CTE 表达「条件成立就继续」\nWITH RECURSIVE cnt(n) AS (\n  SELECT 0\n  UNION ALL\n  SELECT n + 1 FROM cnt WHERE n < 3\n)\nSELECT n FROM cnt;",
    func: "-- 用视图封装「可复用的查询」\nCREATE VIEW passed_students AS\nSELECT name, score\nFROM students\nWHERE score >= 60;\n\nSELECT * FROM passed_students;",
    array: "SELECT * FROM students;\n\nSELECT name, score\nFROM students\nWHERE score >= 80\nORDER BY score DESC\nLIMIT 3;\n\nSELECT COUNT(*), AVG(score), MAX(score), MIN(score)\nFROM students;",
    arrayT: [
      ['SELECT 列', '选哪些列。* 表示全部。'],
      ['FROM 表', '从哪张表查。'],
      ['WHERE 条件', '筛选行。'],
      ['ORDER BY ... DESC', '排序，DESC 降序，ASC 升序（默认）。'],
      ['LIMIT n', '只取前 n 行。'],
      ['聚合函数', 'COUNT 计数、AVG 平均、SUM 求和、MAX / MIN 极值。']
    ],
    list: "SELECT id, name FROM students;\n\nSELECT s.name, c.title\nFROM students s\nJOIN courses c ON c.student_id = s.id;   -- 内连接\n\nSELECT s.name, c.title\nFROM students s\nLEFT JOIN courses c ON c.student_id = s.id;  -- 左连接，没选课也保留",
    dict: "-- 一对多关系：一张表存学生，一张表存成绩\nSELECT s.name, g.subject, g.score\nFROM students s\nJOIN grades g ON g.student_id = s.id\nWHERE s.id = 1;",
    iter: "SELECT subject, AVG(score) AS avg_score\nFROM grades\nGROUP BY subject\nHAVING AVG(score) >= 80\nORDER BY avg_score DESC;",
    arrayTrap: 'WHERE 在分组前过滤行，HAVING 在分组后过滤组。把聚合条件写在 WHERE 里会报错。',
    str: "SELECT CONCAT(first_name, ' ', last_name) AS full_name,\n       LENGTH(first_name) AS len,\n       UPPER(first_name) AS upper_name,\n       SUBSTR(first_name, 1, 2) AS first_two\nFROM students;",
    slice: "SELECT SUBSTRING(name FROM 1 FOR 2) AS prefix,\n       RIGHT(name, 2) AS suffix\nFROM students;\n\n-- 不同数据库函数名不一样：MySQL 用 SUBSTR，PostgreSQL 用 SUBSTRING",
    format: "SELECT TO_CHAR(NOW(), 'YYYY-MM-DD') AS today;      -- PostgreSQL\nSELECT DATE_FORMAT(NOW(), '%Y-%m-%d');              -- MySQL\nSELECT ROUND(3.14159, 2) AS pi;",
    split: "-- SQL 没有 split。要拆字符串用正则或专门的函数\nSELECT REGEXP_SPLIT_TO_ARRAY('a,b,c', ',') AS parts;  -- PostgreSQL\n-- MySQL 8+ 可以用 JSON_TABLE 或递归 CTE 拆",
    io: "-- 「输入」是 WHERE 条件，「输出」是结果集\n-- 带参数的查询（防注入，必须用占位符）\nSELECT * FROM students WHERE name = ?;\n-- 在应用里绑定参数，绝不拼接字符串",
    read: "SELECT * FROM students WHERE id = 1;\n\n-- 读文件不是 SQL 的事，是数据库的事（COPY / LOAD DATA）\nCOPY students FROM '/data/scores.csv' CSV HEADER;  -- PostgreSQL",
    write: "INSERT INTO students (name, age) VALUES ('小明', 18);\n\nUPDATE students SET age = 19 WHERE name = '小明';\n\nDELETE FROM students WHERE id = 3;\n\n-- 注意：UPDATE / DELETE 不加 WHERE 会改 / 删全表",
    args: "-- 参数化查询，「?」或「$1」是占位符\nSELECT * FROM students WHERE age > ? AND score >= ?;\n-- 由应用层按顺序绑定，不要自己拼字符串",
    err: "-- 用事务保证「要么全成功，要么全回滚」\nBEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;\n-- 出错时 ROLLBACK;",
    raise: "-- 主动报错（PostgreSQL）\nDO $$\nBEGIN\n  IF (SELECT COUNT(*) FROM students) = 0 THEN\n    RAISE EXCEPTION '学生表不能为空';\n  END IF;\nEND $$;",
    finally: "-- 事务的回滚就是「finally」\nBEGIN;\n  -- 一系列操作\nCOMMIT;   -- 成功才提交\n-- 任何一步失败都 ROLLBACK，数据保持原样",
    errTrap: '最危险的 SQL 错误不是语法错，而是「忘了 WHERE」——UPDATE 或 DELETE 全表。执行前先 SELECT 同样的条件，确认影响的行数对。',
    cls: "-- SQL 没有类。用「表 + 约束 + 视图」组织数据\nCREATE TABLE dogs (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(50) NOT NULL,\n  age INT CHECK (age >= 0)\n);\n\nCREATE VIEW adult_dogs AS\nSELECT * FROM dogs WHERE age >= 3;",
    clsT: [
      ['CREATE TABLE', '建表。相当于定义「一类数据长什么样」。'],
      ['PRIMARY KEY', '主键，唯一标识一行。'],
      ['NOT NULL', '这一列不能为空。'],
      ['CHECK (...)', '约束，插入时自动检查。'],
      ['VIEW', '视图，把常用查询存成「虚拟表」。']
    ],
    init: "CREATE TABLE accounts (\n  id SERIAL PRIMARY KEY,\n  owner VARCHAR(50) NOT NULL,\n  balance DECIMAL(12,2) NOT NULL DEFAULT 0\n);\n\nINSERT INTO accounts (owner, balance) VALUES ('小明', 100.00);",
    inherit: "-- 表可以「继承」（PostgreSQL）\nCREATE TABLE animals (id SERIAL, name TEXT);\nCREATE TABLE cats (lives INT) INHERITS (animals);\n-- 查询 animals 会包含 cats 的行，除非加 ONLY"
  });

  window.BGN.r = mk({
    id: 'r', name: 'R', cn: 'R 语言', tagline: '统计学家的专用工具，向量化计算',
    what: 'R 是为统计分析和绘图设计的语言。它的核心是「向量」：一个函数直接作用在整个数组上，不用写循环。它还有 ggplot2 这个顶级绘图库。',
    whyStart: '做统计分析、生物信息、社会科学研究，R 的包生态最全。它的绘图能力尤其强，一张图几行代码就能出论文级质量。',
    ext: 'hello.R',
    uses: [['统计分析', '假设检验、回归、方差分析。', ''], ['数据可视化', 'ggplot2 是业界标杆。', ''], ['生物信息', '基因表达分析（Bioconductor）。', ''], ['学术研究', '论文里的统计图表。', '']],
    who: [['制药公司', '临床试验数据分析。'], ['学术机构', '统计与生物信息研究。'], ['Netflix', '部分实验分析。']],
    install: [['任意系统', '到 cran.r-project.org 下载安装。建议再装 RStudio。'], ['运行', 'Rscript hello.R'], ['交互', '直接输入 R 进入 REPL。']]
  }, {
    hello: 'cat("Hello, World!\\n")',
    run: 'Rscript hello.R',
    helloT: [
      ['cat', '拼接并输出，不换行也不加引号。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['\\n', '换行要自己写。'],
      ['没有分号', 'R 不需要分号。'],
      ['print 的区别', 'print 会给字符串加引号，cat 不会。']
    ],
    comment: '# 井号是注释\ncat("hi\\n")',
    output: 'cat("你好，世界\\n")\nprint(42)\ncat("年龄：", 18, "\\n")\ncat(sprintf("%.2f\\n", 3.14159))',
    var: 'name <- "小明"\nage <- 18\nage = 19      # 也能用 =，但推荐 <-\ncat(name, age, "\\n")',
    varT: [
      ['<-', '赋值运算符。R 的惯用写法。'],
      ['=', '也能赋值，但在函数参数里会混淆，不推荐。'],
      ['name <- "小明"', '不需要声明类型。'],
      ['向量', 'c(1, 2, 3) 是最基本的数据结构，一个变量装多个值。'],
      ['命名', '可以用点：my.name，也可以用下划线。']
    ],
    types: [['numeric', '数值', '3.14', '默认数字类型'], ['integer', '整数', '42L', '要加 L'], ['character', '字符串', '"hi"', ''], ['logical', '逻辑', 'TRUE', '必须全大写'], ['factor', '因子', 'factor(c("a","b"))', '分类变量'], ['data.frame', '数据框', 'data.frame(x=1)', '类似表格']],
    typeTrap: 'R 的下标从 1 开始，不是 0。x[1] 是第一个元素。这一点和几乎所有其它语言不同。',
    cast: 'as.numeric("10")、as.character(42)、as.integer(3.9)（截断）、as.Date("2024-03-15")。',
    style: '动态类型，向量化。一个函数作用在整个向量上，不用循环。',
    op: 'a <- 10\nb <- 3\ncat(a + b, "\\n")\ncat(a / b, "\\n")        # 3.3333\ncat(a %/% b, "\\n")      # 3，整除\ncat(a %% b, "\\n")       # 1，取余\ncat(a ^ b, "\\n")',
    ops: [['==', '相等', ''], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&', '且（向量化）', ''], ['|', '或（向量化）', ''], ['&&', '且（只取第一个）', '用于 if'], ['!', '非', '']],
    branch: 'score <- 85\n\nif (score >= 90) {\n  cat("优秀\\n")\n} else if (score >= 60) {\n  cat("及格\\n")\n} else {\n  cat("不及格\\n")\n}',
    loop: 'for (i in 1:5) {\n  cat("第", i, "次\\n")\n}',
    while: 'count <- 0\nwhile (count < 3) {\n  cat("count =", count, "\\n")\n  count <- count + 1\n}',
    func: 'greet <- function(name) {\n  cat("你好，", name, "！\\n")\n}\n\ngreet("小明")',
    param: 'add <- function(a, b) a + b\npower <- function(base, exp = 2) base ^ exp\n\ncat(add(3, 4), "\\n")\ncat(power(5), "\\n")',
    ret: 'divide <- function(a, b) {\n  if (b == 0) return(NA)\n  a / b\n}',
    array: 'scores <- c(90, 85, 78)\ncat(scores[1], "\\n")        # 90，下标从 1 开始\ncat(length(scores), "\\n")\nscores <- c(scores, 95)     # 追加\nfor (s in scores) cat(s, "\\n")',
    arrayT: [
      ['c(90, 85, 78)', '创建向量。c 是 combine。'],
      ['scores[1]', '第一个元素。R 的下标从 1 开始。'],
      ['length(scores)', '长度。'],
      ['c(scores, 95)', '追加，返回新向量。'],
      ['向量化', 'scores + 5 会让每个元素都加 5，不用循环。']
    ],
    list: 'names <- c("小明", "小红")\nnames <- c(names, "小刚")\nprint(names[-2])            # 删除第 2 个\ncat(names, sep = "-", "\\n")',
    dict: 'student <- list(name = "小明", age = 18, score = 92)\ncat(student$name, "\\n")\nstudent$age <- 19\nstudent$city <- "北京"\n\nfor (k in names(student)) {\n  cat(k, "=", student[[k]], "\\n")\n}',
    iter: 'scores <- c(90, 85, 78, 95)\ncat(mean(scores), "\\n")\ncat(max(scores), "\\n")\npassed <- scores[scores >= 80]\nprint(passed)',
    arrayTrap: 'R 的下标从 1 开始，而且负下标表示「排除」：x[-1] 是去掉第一个，不是取最后一个。这一点最容易错。',
    str: 'name <- "小明"\ngreeting <- paste0("你好，", name, "！")\ncat(nchar(greeting), "\\n")\ncat(toupper(greeting), "\\n")',
    slice: 's <- "R语言"\ncat(substr(s, 1, 1), "\\n")\ncat(substr(s, 1, 2), "\\n")\ncat(substr(s, 2, nchar(s)), "\\n")',
    format: 'name <- "小明"\nage <- 18\ncat(sprintf("%s今年%d岁\\n", name, age))\ncat(format(3.14159, digits = 3), "\\n")\ncat(format(1234567, big.mark = ","), "\\n")',
    split: 'line <- "苹果,香蕉,橘子"\nitems <- strsplit(line, ",")[[1]]\nprint(items)\ncat(paste(items, collapse = "-"), "\\n")',
    io: 'name <- readline("请输入名字：")\nage <- as.integer(readline("请输入年龄："))\ncat("你好，", name, "，你明年", age + 1, "岁\\n")',
    read: 'df <- read.csv("scores.csv", encoding = "UTF-8")\nprint(head(df))\nprint(summary(df))\n\nlines <- readLines("notes.txt", encoding = "UTF-8")\ncat(lines, sep = "\\n")',
    write: 'write.csv(df, "output.csv", row.names = FALSE)\nwriteLines(c("第一行", "第二行"), "output.txt")',
    args: 'args <- commandArgs(trailingOnly = TRUE)\ncat("参数个数：", length(args), "\\n")\nprint(args)',
    err: 'result <- tryCatch({\n  as.integer("abc")\n}, warning = function(w) {\n  cat("警告：", conditionMessage(w), "\\n")\n  NA\n}, error = function(e) {\n  cat("错误：", conditionMessage(e), "\\n")\n  NA\n}, finally = {\n  cat("无论如何都会执行\\n")\n})',
    raise: 'set_age <- function(age) {\n  if (age < 0) stop("年龄不能是负数，收到 ", age)\n  age\n}',
    errTrap: 'R 的 warning 不会中断程序，很容易被忽略。批量处理数据时一定要检查 warnings()，否则可能得到一堆 NA 还不知道为什么。',
    cls: 'Dog <- setRefClass("Dog",\n  fields = list(name = "character", age = "numeric"),\n  methods = list(\n    bark = function() cat(name, "在叫：汪汪！\\n")\n  )\n)\n\nd <- Dog$new(name = "旺财", age = 3)\nd$bark()'
  });

  window.BGN.julia = mk({
    id: 'julia', name: 'Julia', cn: '朱莉娅', tagline: '像 Python 一样好写，像 C 一样快',
    what: 'Julia 为科学计算设计：语法简洁（接近数学公式），但通过 JIT 编译达到 C 的速度。它天生支持多分派、并行计算、任意精度数值。',
    whyStart: '做数值计算、机器学习研究时，Python 慢、C++ 难写，Julia 正好卡在中间。它的语法几乎就是数学公式，写起来非常自然。',
    ext: 'hello.jl',
    uses: [['科学计算', '微分方程、线性代数、优化。', ''], ['机器学习', 'Flux.jl 等纯 Julia 框架。', ''], ['数据科学', 'DataFrames.jl 处理表格。', ''], ['高性能计算', '并行、GPU 计算。', '']],
    who: [['MIT', 'Julia 的发源地。'], ['NASA', '部分建模工作。'], ['BlackRock', '金融建模。']],
    install: [['任意系统', '到 julialang.org 下载，或用 juliaup 管理版本。'], ['运行', 'julia hello.jl'], ['交互', '直接输入 julia 进入 REPL，按 ] 进入包管理模式。']]
  }, {
    hello: 'println("Hello, World!")',
    run: 'julia hello.jl',
    helloT: [
      ['println', '打印并换行。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['没有分号', '不需要分号。'],
      ['函数调用', '和 Python 一样用括号。'],
      ['顶层代码', '脚本里可以直接写语句。']
    ],
    comment: '# 单行注释\n#= 多行注释 =#\nprintln("hi")',
    output: 'println("你好，世界")\nprintln(42)\nprintln("年龄：", 18)\nprintln(round(3.14159, digits = 2))',
    var: 'name = "小明"\nage = 18\nglobal counter = 0    # 全局变量要写 global\nconst PI = 3.14       # 常量\nprintln("$name $age")',
    varT: [
      ['name =', '普通赋值。'],
      ['global counter', '在函数里改全局变量要写 global。'],
      ['const', '常量，性能更好。'],
      ['$name', '字符串插值。'],
      ['类型标注', '可以写 age::Int = 18，但通常不需要。']
    ],
    types: [['Int64', '整数', '42', '默认整数'], ['Float64', '小数', '3.14', '默认小数'], ['String', '字符串', '"hi"', ''], ['Bool', '布尔', 'true', ''], ['Vector', '一维数组', '[1,2,3]', ''], ['Dict', '字典', 'Dict("a"=>1)', '']],
    typeTrap: 'Julia 的数组下标从 1 开始。x[1] 是第一个元素。这是它和 Python 最大的行为差异之一。',
    cast: 'Int(3.9) 会报错（不精确），要用 round(Int, 3.9) 或 trunc(Int, 3.9)。parse(Int, "10") 转字符串。',
    style: '动态类型但可选标注，JIT 编译。数组下标从 1 开始。',
    op: 'a = 10\nb = 3\nprintln(a + b)\nprintln(a / b)      # 3.3333…，/ 总是返回 Float\nprintln(a ÷ b)      # 3，整除（也可写 div(a,b)）\nprintln(a % b)      # 1\nprintln(a ^ b)',
    ops: [['==', '相等', ''], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且', ''], ['||', '或', ''], ['!', '非', '']],
    branch: 'score = 85\n\nif score >= 90\n    println("优秀")\nelseif score >= 60\n    println("及格")\nelse\n    println("不及格")\nend',
    loop: 'for i in 1:5\n    println("第 $i 次")\nend',
    while: 'count = 0\nwhile count < 3\n    println("count = $count")\n    global count += 1\nend',
    func: 'function greet(name)\n    println("你好，$name！")\nend\n\ngreet("小明")',
    param: 'add(a, b) = a + b\n\nfunction power(base, exp = 2)\n    base ^ exp\nend\n\nprintln(add(3, 4))',
    ret: 'function divide(a, b)\n    b == 0 && return nothing\n    a / b\nend',
    array: 'scores = [90, 85, 78]\nprintln(scores[1])       # 90，下标从 1 开始\nprintln(length(scores))\npush!(scores, 95)\nfor s in scores\n    println(s)\nend',
    arrayT: [
      ['[90, 85, 78]', 'Vector，长度可变。'],
      ['scores[1]', '第一个元素。下标从 1 开始。'],
      ['length(scores)', '长度。'],
      ['push!(scores, 95)', '追加。叹号表示「会修改参数」。'],
      ['scores .+ 5', '广播：每个元素加 5。点号表示逐元素运算。']
    ],
    list: 'names = ["小明", "小红"]\npush!(names, "小刚")\ndeleteat!(names, 2)\nprintln(names)\nprintln(join(names, "-"))',
    dict: 'student = Dict("name" => "小明", "age" => 18)\nprintln(student["name"])\nstudent["score"] = 92\nprintln(get(student, "phone", "未填"))\n\nfor (k, v) in student\n    println("$k = $v")\nend',
    iter: 'scores = [90, 85, 78, 95]\nprintln(sum(scores) / length(scores))\nprintln(maximum(scores))\npassed = filter(s -> s >= 80, scores)\nprintln(passed)',
    arrayTrap: 'Julia 的数组下标从 1 开始，而且切片是「含头含尾」：x[1:3] 包含第 1、2、3 个。这和 Python 不同。',
    str: 'name = "小明"\ngreeting = "你好，$name！"\nprintln(length(greeting))\nprintln(uppercase(greeting))',
    slice: 's = "Julia编程"\nprintln(s[1])           # 第一个字符\nprintln(s[1:5])         # 前 5 个字符\nprintln(reverse(s))',
    format: 'name = "小明"\nage = 18\nprintln("$name 今年 $age 岁")\nprintln(round(3.14159, digits = 2))\nusing Printf\n@printf("%.2f\\n", 3.14159)',
    split: 'line = "苹果,香蕉,橘子"\nitems = split(line, ",")\nprintln(items)\nprintln(join(items, "-"))\nprintln(strip("  x  "))',
    io: 'print("请输入名字：")\nname = readline()\nprint("请输入年龄：")\nage = parse(Int, readline())\nprintln("你好，$name，你明年 $(age + 1) 岁")',
    read: 'content = read("notes.txt", String)\nprintln(content)\n\nfor line in eachline("notes.txt")\n    println(line)\nend',
    write: 'open("output.txt", "w") do f\n    write(f, "第一行\\n")\nend\n\nopen("output.txt", "a") do f\n    write(f, "追加\\n")\nend',
    args: 'println("参数个数：", length(ARGS))\nprintln(ARGS)',
    err: 'try\n    n = parse(Int, "abc")\ncatch e\n    println("出错了：", e)\nfinally\n    println("无论如何都会执行")\nend',
    raise: 'function set_age(age)\n    age < 0 && throw(ArgumentError("年龄不能是负数，收到 $age"))\n    age\nend',
    errTrap: 'Julia 的 try/catch 性能很差，不要用它做正常的控制流。能用返回值表示失败就别用异常。',
    cls: 'struct Dog\n    name::String\n    age::Int\nend\n\nfunction bark(d::Dog)\n    println("$(d.name) 在叫：汪汪！")\nend\n\nd = Dog("旺财", 3)\nbark(d)'
  });

  window.BGN.matlab = mk({
    id: 'matlab', name: 'MATLAB', cn: '矩阵实验室', tagline: '工程与科研的数值计算平台',
    what: 'MATLAB 的核心是矩阵：所有数据都是矩阵，所有运算都是矩阵运算。它是商业软件，工具箱极其丰富，在控制系统、信号处理、图像处理领域是行业标准。',
    whyStart: '做工程仿真、算法原型验证，MATLAB 的工具箱能省下大量时间。而且它的语法接近数学，写公式特别直接。',
    ext: 'hello.m',
    uses: [['控制系统', 'Simulink 做系统建模与仿真。', ''], ['信号与图像', '滤波、变换、图像处理工具箱。', ''], ['科研计算', '论文里的算法验证。', ''], ['教学', '工程数学课程的标准工具。', '']],
    who: [['汽车行业', '控制算法开发。'], ['航空航天', '仿真与建模。'], ['高校', '工程与科研。']],
    install: [['正版', 'MathWorks 官网购买（学生版较便宜）。'], ['免费替代', 'GNU Octave 语法基本兼容，可以免费用。sudo apt install octave。'], ['运行', 'octave hello.m 或 octave --no-gui']]
  }, {
    hello: 'disp("Hello, World!")',
    run: 'octave hello.m（或 MATLAB 里运行）',
    helloT: [
      ['disp', '显示内容，不打印变量名。'],
      ['"Hello, World!"', '字符串用单引号或双引号。单引号是 char 数组，双引号是 string。'],
      ['没有分号结尾', '不加分号会显示结果，加了就不显示。'],
      ['% 注释', '百分号是注释。'],
      ['脚本文件', '.m 文件就是脚本。']
    ],
    comment: '% 百分号是注释\n%{ 多行注释 %}\ndisp("hi")',
    output: 'disp("你好，世界")\ndisp(42)\nfprintf("年龄：%d\\n", 18)\nfprintf("%.2f\\n", 3.14159)',
    var: 'name = "小明";\nage = 18;\nheight = 1.75;\nfprintf("%s %d %.2f\\n", name, age, height);',
    varT: [
      ['name = "小明"', '赋值。不需要声明类型。'],
      [';', '加分号抑制输出。不加会把结果打印出来。'],
      ['矩阵是一等公民', '标量就是 1×1 矩阵，向量是 1×n 矩阵。'],
      ['%s %d %.2f', 'fprintf 的格式符。'],
      ['变量名', '区分大小写，不能有连字符。']
    ],
    types: [['double', '双精度（默认）', '3.14', '所有数字默认都是它'], ['int32', '32 位整数', 'int32(42)', '需要显式转换'], ['char', '字符数组', "'hi'", '单引号'], ['string', '字符串', '"hi"', '双引号'], ['logical', '逻辑', 'true', ''], ['cell', '元胞数组', '{1, "a"}', '可装不同类型']],
    typeTrap: 'MATLAB 默认所有数字都是 double。整数运算要用 int32(x)，否则 1/2 得 0.5 而不是 0。',
    cast: 'int32(3.9) 四舍五入成 4，floor 向下取整，round 四舍五入，num2str(42) 转字符串，str2num("10") 反过来。',
    style: '动态类型，一切皆矩阵。向量化优先：能不用循环就别用，矩阵运算快得多。',
    op: 'a = 10;\nb = 3;\ndisp(a + b)\ndisp(a / b)         % 3.3333\ndisp(idivide(a, b)) % 3，整除\ndisp(mod(a, b))     % 1\ndisp(a ^ b)',
    ops: [['==', '相等', ''], ['~=', '不等', '不是 !='], ['>', '大于', ''], ['<', '小于', ''], ['&&', '且（标量）', ''], ['||', '或（标量）', ''], ['&', '且（逐元素）', ''], ['~', '非', '']],
    branch: 'score = 85;\n\nif score >= 90\n    disp("优秀")\nelseif score >= 60\n    disp("及格")\nelse\n    disp("不及格")\nend',
    loop: 'for i = 1:5\n    fprintf("第 %d 次\\n", i)\nend',
    while: 'count = 0;\nwhile count < 3\n    fprintf("count = %d\\n", count)\n    count = count + 1;\nend',
    func: '% 函数要单独存成 greet.m，或写在脚本末尾（R2016b+）\nfunction greet(name)\n    fprintf("你好，%s！\\n", name)\nend',
    param: 'function r = add(a, b)\n    r = a + b;\nend\n\nfunction r = power(base, exp)\n    if nargin < 2, exp = 2; end\n    r = base ^ exp;\nend',
    ret: 'function r = divide(a, b)\n    if b == 0\n        r = NaN;\n        return;\n    end\n    r = a / b;\nend',
    array: 'scores = [90, 85, 78];\ndisp(scores(1))        % 90，下标从 1 开始\ndisp(length(scores))\nscores(end + 1) = 95;  % 追加\ndisp(scores)',
    arrayT: [
      ['[90, 85, 78]', '行向量。用分号分隔是列向量。'],
      ['scores(1)', '第一个元素。MATLAB 下标从 1 开始，用圆括号。'],
      ['length(scores)', '长度。'],
      ['scores(end + 1) = 95', '在末尾追加。end 表示最后一个下标。'],
      ['scores + 5', '向量化：每个元素都加 5。']
    ],
    list: 'names = {"小明", "小红"};\nnames{end + 1} = "小刚";\nnames(2) = [];          % 删除第 2 个\ndisp(names);',
    dict: '% 用 containers.Map 做字典\nstudent = containers.Map({"name", "age"}, {"小明", 18});\ndisp(student("name"));\nstudent("score") = 92;\nkeys(student)',
    iter: 'scores = [90, 85, 78, 95];\nfprintf("平均 %.2f\\n", mean(scores));\nfprintf("最高 %d\\n", max(scores));\npassed = scores(scores >= 80);\ndisp(passed);',
    arrayTrap: 'MATLAB 的 () 是「取值」、{} 是「取元胞内容」、[] 是「拼接」。三者混用会导致很难懂的报错。',
    str: 'name = "小明";\ngreeting = "你好，" + name + "！";\ndisp(strlength(greeting));\ndisp(upper(greeting));',
    slice: 's = "MATLAB编程";\ndisp(extractBetween(s, 1, 6));\ndisp(extractAfter(s, 6));\ndisp(reverse(s));',
    format: 'name = "小明";\nage = 18;\nfprintf("%s今年%d岁\\n", name, age);\nfprintf("%08.2f\\n", 3.14159);',
    split: 'line = "苹果,香蕉,橘子";\nitems = split(line, ",");\ndisp(items);\ndisp(strjoin(items, "-"));',
    io: 'name = input("请输入名字：", "s");\nage = input("请输入年龄：");\nfprintf("你好，%s，你明年 %d 岁\\n", name, age + 1);',
    read: 'fid = fopen("notes.txt", "r");\nwhile ~feof(fid)\n    line = fgetl(fid);\n    disp(line);\nend\nfclose(fid);',
    write: 'fid = fopen("output.txt", "w");\nfprintf(fid, "第一行\\n");\nfclose(fid);',
    args: '% 脚本参数用 argv（Octave）或 mfilename 检查\n% MATLAB 里通常用函数参数代替命令行参数\ndisp(argv());',
    err: 'try\n    n = str2num("abc");\n    if isempty(n), error("不是合法数字"); end\ncatch e\n    fprintf("出错了：%s\\n", e.message);\nend',
    raise: 'function r = set_age(age)\n    if age < 0\n        error("年龄不能是负数，收到 %d", age);\n    end\n    r = age;\nend',
    errTrap: 'MATLAB 的 str2num("abc") 返回空数组，不报错。不检查的话后面会拿空数组继续算，得到一堆莫名其妙的结果。',
    cls: '% 用 classdef 定义类，要单独存成 Dog.m\nclassdef Dog\n    properties\n        name\n        age\n    end\n    methods\n        function obj = Dog(name, age)\n            obj.name = name;\n            obj.age = age;\n        end\n        function bark(obj)\n            fprintf("%s 在叫：汪汪！\\n", obj.name);\n        end\n    end\nend'
  });

  window.BGN.mojo = mk({
    id: 'mojo', name: 'Mojo', cn: 'Mojo', tagline: 'Python 的超集，为 AI 底层性能而生',
    what: 'Mojo 是 Python 的超集：Python 代码基本能直接跑，但你可以额外加类型标注、手动管理内存，从而获得接近 C 的性能。它专为 AI 基础设施设计。',
    whyStart: 'AI 模型的推理、算子开发需要极致性能，但用 C++ 写太慢。Mojo 想让你「用 Python 的写法，拿到 C 的速度」。',
    ext: 'hello.mojo',
    uses: [['AI 算子', '写高性能的矩阵运算、注意力机制。', ''], ['GPU 编程', '直接写 GPU kernel。', ''], ['系统编程', '内存可控，没有 GC。', ''], ['Python 加速', '把热点函数用 Mojo 重写。', '']],
    who: [['Modular', 'Mojo 的创造者，也是 MAX 引擎的开发商。'], ['AI 基础设施团队', '早期采用者。'], ['研究机构', '探索 Python 的性能上限。']],
    install: [['任意系统', '装 Modular CLI：curl -s https://get.modular.com | sh -，然后 modular install mojo。'], ['运行', 'mojo hello.mojo'], ['注意', '生态还在早期，版本变化快，以官方文档为准。']]
  }, {
    hello: 'fn main():\n    print("Hello, World!")',
    run: 'mojo hello.mojo',
    helloT: [
      ['fn', '定义函数。fn 是「强类型、编译期检查」的函数。'],
      ['main()', '入口函数。'],
      [':', '冒号表示下面是函数体，和 Python 一样靠缩进。'],
      ['print(...)', '打印。Mojo 兼容 Python 的 print。'],
      ['也可以用 def', 'def 是 Python 风格的动态函数，fn 是静态的。']
    ],
    comment: '# 注释和 Python 一样\nfn main():\n    print("hi")',
    output: 'print("你好，世界")\nprint(42)\nprint("年龄：", 18)',
    var: 'fn main():\n    var name = "小明"      # 可变\n    let age = 18           # 不可变\n    print(name, age)',
    varT: [
      ['var', '可变变量。'],
      ['let', '不可变变量。'],
      ['类型推断', 'Mojo 会推断类型，也可以写 let age: Int = 18。'],
      ['字符串', 'String 是拥有所有权的类型。'],
      ['和 Python 的差别', 'Python 直接写 name = "小明"，Mojo 的 fn 里要写 var / let。']
    ],
    types: [['Int', '整数', '42', ''], ['Float64', '小数', '3.14', ''], ['String', '字符串', '"hi"', ''], ['Bool', '布尔', 'True', ''], ['List', '列表', 'List[Int]()', '要指定类型'], ['SIMD', '向量', 'SIMD[DType.float32, 4]', '并行计算用']],
    typeTrap: 'Mojo 的 fn 是静态类型，int 和 float 不会自动转换。要用 Float64(x) 显式转。',
    cast: 'Int(3.9) 截断、Float64(5)、String(42)、int("10")。',
    style: 'fn 是静态强类型，def 是动态（兼容 Python）。渐进式类型：可以先写动态的，热点再改成静态的。',
    op: 'fn main():\n    let a = 10\n    let b = 3\n    print(a + b)\n    print(a // b)     # 3\n    print(a % b)      # 1\n    print(a ** b)',
    ops: [['==', '相等', ''], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', ''], ['or', '或', ''], ['not', '非', '']],
    branch: 'fn main():\n    let score = 85\n    if score >= 90:\n        print("优秀")\n    elif score >= 60:\n        print("及格")\n    else:\n        print("不及格")',
    loop: 'fn main():\n    for i in range(5):\n        print("第", i + 1, "次")',
    while: 'fn main():\n    var count = 0\n    while count < 3:\n        print("count =", count)\n        count += 1',
    func: 'fn greet(name: String):\n    print("你好，", name, "！")\n\nfn main():\n    greet("小明")',
    param: 'fn add(a: Int, b: Int) -> Int:\n    return a + b\n\nfn main():\n    print(add(3, 4))',
    ret: 'fn divide(a: Int, b: Int) -> Float64:\n    if b == 0:\n        return 0.0\n    return Float64(a) / Float64(b)',
    array: 'fn main():\n    var scores = List[Int](90, 85, 78)\n    print(scores[0])\n    print(len(scores))\n    scores.append(95)\n    for s in scores:\n        print(s)',
    dict: 'fn main():\n    var student = Dict[String, Int]()\n    student["age"] = 18\n    print(student["age"])',
    str: 'fn main():\n    let name = "小明"\n    let greeting = "你好，" + name + "！"\n    print(len(greeting))',
    cls: 'struct Dog:\n    var name: String\n    var age: Int\n\n    fn __init__(inout self, name: String, age: Int):\n        self.name = name\n        self.age = age\n\n    fn bark(self):\n        print(self.name, " 在叫：汪汪！")\n\nfn main():\n    var d = Dog("旺财", 3)\n    d.bark()'
  });

  window.BGN.gdscript = mk({
    id: 'gdscript', name: 'GDScript', cn: 'Godot 脚本', tagline: 'Godot 引擎的官方脚本语言',
    what: 'GDScript 是 Godot 游戏引擎的脚本语言，语法接近 Python。它专门为游戏设计：内置节点系统、信号机制、场景管理。',
    whyStart: '想做独立游戏又不想碰 C++，Godot + GDScript 是最友好的路径。它免费开源，编辑器只有几十 MB，做 2D 游戏特别顺手。',
    ext: 'hello.gd',
    uses: [['2D 游戏', 'Godot 的强项，独立游戏常用。', ''], ['3D 游戏', '中小规模 3D 项目。', ''], ['游戏原型', '快速验证玩法。', ''], ['教学', '学游戏开发的最佳入门。', '']],
    who: [['Godot 社区', '大量开源游戏。'], ['独立开发者', '单人/小团队项目。'], ['教育机构', '游戏开发课程。']],
    install: [['任意系统', '到 godotengine.org 下载 Godot（约 100MB，免安装）。'], ['运行', '在编辑器里按 F5，或者命令行 godot --headless script.gd（部分场景）。'], ['注意', 'GDScript 依附于引擎，单独跑脚本需要场景环境。']]
  }, {
    hello: 'extends Node\n\nfunc _ready():\n\tprint("Hello, World!")',
    run: '在 Godot 编辑器里把脚本挂到节点上，按 F5',
    helloT: [
      ['extends Node', '继承 Node 类。脚本必须挂在一个节点上才能运行。'],
      ['func _ready():', '_ready 是生命周期回调，节点进入场景树时自动调用。'],
      ['\tprint(...)', 'Tab 缩进（Godot 用 Tab 不是空格），print 输出到控制台。'],
      ['没有 main', '游戏没有 main，靠引擎驱动。'],
      ['_process(delta)', '每帧调用一次，用来做逐帧逻辑。']
    ],
    comment: '# 井号注释\nextends Node\n\nfunc _ready():\n\tpass',
    output: 'print("你好，世界")\nprint(42)\nprint("年龄：", 18)\nprint("%.2f" % 3.14159)',
    var: 'var name = "小明"\nvar age: int = 18\nconst PI = 3.14\n\n@onready var label = $Label\n\nfunc _ready():\n\tprint(name, age)',
    varT: [
      ['var', '成员变量，每个实例一份。'],
      ['const', '常量。'],
      ['@onready', '等节点就绪后再赋值，常用于取子节点。'],
      ['$Label', '取名为 Label 的子节点。等价于 get_node("Label")。'],
      ['类型标注', 'var age: int = 18，可选但推荐。']
    ],
    types: [['int', '整数', '42', ''], ['float', '小数', '3.14', ''], ['String', '字符串', '"hi"', ''], ['bool', '布尔', 'true', ''], ['Array', '数组', '[1,2]', ''], ['Dictionary', '字典', '{"a": 1}', '']],
    typeTrap: 'GDScript 的整数除法：5 / 2 得 2（整数），要小数得写 5.0 / 2。这个和 Python 3 不同。',
    cast: 'int(3.9)、float(5)、str(42)、int("10")。转换失败返回 0 而不是报错。',
    style: '动态类型（可选标注），用 Tab 缩进。脚本挂在节点上，靠生命周期回调驱动。',
    op: 'var a = 10\nvar b = 3\nprint(a + b)\nprint(a / b)      # 3，整数除法\nprint(a % b)      # 1\nprint(pow(a, b))',
    ops: [['==', '相等', ''], ['!=', '不等', ''], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', '不是 &&'], ['or', '或', '不是 ||'], ['not', '非', '']],
    branch: 'var score = 85\n\nif score >= 90:\n\tprint("优秀")\nelif score >= 60:\n\tprint("及格")\nelse:\n\tprint("不及格")',
    loop: 'for i in range(5):\n\tprint("第", i + 1, "次")',
    while: 'var count = 0\nwhile count < 3:\n\tprint("count = ", count)\n\tcount += 1',
    func: 'func greet(name: String) -> void:\n\tprint("你好，", name, "！")\n\nfunc _ready():\n\tgreet("小明")',
    param: 'func add(a: int, b: int) -> int:\n\treturn a + b\n\nfunc power(base: float, exp: int = 2) -> float:\n\treturn pow(base, exp)',
    ret: 'func divide(a: int, b: int) -> float:\n\tif b == 0:\n\t\treturn 0.0\n\treturn float(a) / float(b)',
    array: 'var scores = [90, 85, 78]\nprint(scores[0])\nprint(scores.size())\nscores.append(95)\nfor s in scores:\n\tprint(s)',
    arrayT: [
      ['[90, 85, 78]', 'Array，长度可变。'],
      ['scores[0]', '下标从 0 开始。'],
      ['.size()', '长度，是方法要加括号。'],
      ['.append(95)', '追加。'],
      ['for s in scores', '遍历。']
    ],
    dict: 'var student = {"name": "小明", "age": 18}\nprint(student["name"])\nstudent["score"] = 92\nprint(student.get("phone", "未填"))\n\nfor k in student:\n\tprint(k, " = ", student[k])',
    str: 'var name = "小明"\nvar greeting = "你好，" + name + "！"\nprint(greeting.length())\nprint(greeting.to_upper())',
    cls: 'class Dog:\n\tvar name: String\n\tvar age: int\n\n\tfunc _init(n: String, a: int):\n\t\tname = n\n\t\tage = a\n\n\tfunc bark():\n\t\tprint(name, " 在叫：汪汪！")'
  });

  window.BGN.lua = mk({
    id: 'lua', name: 'Lua', cn: '月亮', tagline: '最轻量的嵌入式脚本语言',
    what: 'Lua 极小（核心只有几百 KB），可以嵌进任何程序里当脚本层。它的表（table）一个结构同时充当数组、字典、对象，设计极其精简。',
    whyStart: '游戏开发（World of Warcraft 插件、Roblox）、Redis 脚本、Nginx 配置都用 Lua。想给 C 程序加脚本能力，它是最省事的选择。',
    ext: 'hello.lua',
    uses: [['游戏脚本', 'WoW 插件、Roblox、部分引擎的脚本层。', ''], ['嵌入 C 程序', '给现有软件加可配置的脚本能力。', ''], ['Redis 脚本', '原子性地执行多条命令。', ''], ['Nginx / OpenResty', '高性能 Web 网关的脚本层。', '']],
    who: [['Roblox', '全平台游戏脚本。'], ['Adobe Lightroom', '部分功能用 Lua。'], ['Redis', '内置 Lua 解释器。']],
    install: [['Linux', 'sudo apt install lua5.4'], ['macOS', 'brew install lua'], ['运行', 'lua hello.lua']]
  }, {
    hello: 'print("Hello, World!")',
    run: 'lua hello.lua',
    helloT: [
      ['print', '打印并换行。'],
      ['"Hello, World!"', '字符串。单双引号都行。'],
      ['没有分号', 'Lua 不需要分号。'],
      ['没有 main', '脚本从上往下执行。'],
      ['全局变量默认', '不加 local 就是全局变量，这是 Lua 的一个坑。']
    ],
    comment: '-- 单行注释\n--[[ 多行注释 ]]\nprint("hi")',
    output: 'print("你好，世界")\nprint(42)\nprint("年龄：" .. 18)\nprint(string.format("%.2f", 3.14159))',
    var: 'local name = "小明"\nlocal age = 18\nage = age + 1\nprint(name, age)',
    varT: [
      ['local', '声明局部变量。必须写，否则是全局的。'],
      ['= "小明"', '赋值。'],
      ['age = age + 1', 'local 变量可以改。'],
      ['没有类型声明', '动态类型。'],
      ['命名', '不能用关键字，区分大小写。']
    ],
    types: [['number', '数字', '42 / 3.14', '不分整数小数'], ['string', '字符串', '"hi"', ''], ['boolean', '布尔', 'true', ''], ['nil', '空', 'nil', '表示「没有」'], ['table', '表', '{}', '万能结构'], ['function', '函数', 'function() end', '一等公民']],
    typeTrap: 'Lua 只有一种数字类型 number（双精度浮点）。整数运算在 5.3+ 有子类型，但 3 / 2 得 1.5，要用 // 才是整除。',
    cast: 'tonumber("10")、tostring(42)、math.floor(3.9)。tonumber("abc") 返回 nil 不报错。',
    style: '动态类型，默认全局变量（要写 local）。表（table）同时是数组、字典、对象。下标从 1 开始。',
    op: 'local a = 10\nlocal b = 3\nprint(a + b)\nprint(a / b)      -- 3.3333\nprint(a // b)     -- 3，整除\nprint(a % b)      -- 1\nprint(a ^ b)',
    ops: [['==', '相等', ''], ['~=', '不等', '不是 !='], ['>', '大于', ''], ['<', '小于', ''], ['and', '且', ''], ['or', '或', ''], ['not', '非', '']],
    branch: 'local score = 85\n\nif score >= 90 then\n    print("优秀")\nelseif score >= 60 then\n    print("及格")\nelse\n    print("不及格")\nend',
    loop: 'for i = 1, 5 do\n    print("第 " .. i .. " 次")\nend\n\n-- 遍历数组\nfor i, v in ipairs({10, 20, 30}) do\n    print(i, v)\nend',
    while: 'local count = 0\nwhile count < 3 do\n    print("count = " .. count)\n    count = count + 1\nend',
    func: 'local function greet(name)\n    print("你好，" .. name .. "！")\nend\n\ngreet("小明")',
    param: 'local function add(a, b)\n    return a + b\nend\n\nprint(add(3, 4))',
    ret: 'local function divide(a, b)\n    if b == 0 then return nil end\n    return a / b\nend',
    array: 'local scores = {90, 85, 78}\nprint(scores[1])          -- 90，下标从 1 开始\nprint(#scores)            -- 3，长度用 #\nscores[#scores + 1] = 95  -- 追加\nfor i, s in ipairs(scores) do\n    print(i, s)\nend',
    arrayT: [
      ['{90, 85, 78}', '表。不加键就是数组。'],
      ['scores[1]', '第一个元素。Lua 下标从 1 开始。'],
      ['#scores', '# 取长度。'],
      ['scores[#scores + 1] = 95', '追加的标准写法。'],
      ['ipairs', '遍历数组（按下标顺序）。字典用 pairs。']
    ],
    list: 'local names = {"小明", "小红"}\ntable.insert(names, "小刚")\ntable.remove(names, 2)\nprint(table.concat(names, "-"))',
    dict: 'local student = {name = "小明", age = 18}\nprint(student.name)\nprint(student["age"])\nstudent.score = 92\n\nfor k, v in pairs(student) do\n    print(k, "=", v)\nend',
    iter: 'local scores = {90, 85, 78, 95}\nlocal total = 0\nfor _, s in ipairs(scores) do total = total + s end\nprint(total / #scores)',
    arrayTrap: 'Lua 的 # 对「有空洞的数组」不可靠（比如中间删了元素）。要么用 table.remove 保持连续，要么自己维护长度。',
    str: 'local name = "小明"\nlocal greeting = "你好，" .. name .. "！"\nprint(#greeting)\nprint(string.upper(greeting))',
    slice: 'local s = "Lua编程"\nprint(string.sub(s, 1, 1))\nprint(string.sub(s, 1, 3))\nprint(string.sub(s, 4))',
    format: 'local name = "小明"\nlocal age = 18\nprint(string.format("%s今年%d岁", name, age))\nprint(string.format("%.2f", 3.14159))',
    split: '-- Lua 没有内置 split，用 gmatch\nlocal line = "苹果,香蕉,橘子"\nfor item in string.gmatch(line, "[^,]+") do\n    print(item)\nend',
    io: 'io.write("请输入名字：")\nlocal name = io.read()\nio.write("请输入年龄：")\nlocal age = tonumber(io.read())\nprint("你好，" .. name .. "，你明年 " .. (age + 1) .. " 岁")',
    read: 'local f = assert(io.open("notes.txt", "r"))\nfor line in f:lines() do\n    print(line)\nend\nf:close()',
    write: 'local f = assert(io.open("output.txt", "w"))\nf:write("第一行\\n")\nf:close()\n\nlocal a = assert(io.open("output.txt", "a"))\na:write("追加\\n")\na:close()',
    args: '-- lua script.lua hello world\nprint("参数个数：" .. #arg)\nfor i, v in ipairs(arg) do\n    print(i, v)\nend',
    err: 'local ok, err = pcall(function()\n    error("出错了")\nend)\n\nif not ok then\n    print("捕获到：" .. err)\nend',
    raise: 'local function set_age(age)\n    if age < 0 then\n        error("年龄不能是负数，收到 " .. age)\n    end\n    return age\nend',
    errTrap: 'Lua 没有异常，用 pcall / xpcall 捕获 error。而且 error 可以抛任何值（字符串、表都行），不一定非要是错误对象。',
    cls: 'local Dog = {}\nDog.__index = Dog\n\nfunction Dog.new(name, age)\n    local self = setmetatable({}, Dog)\n    self.name = name\n    self.age = age\n    return self\nend\n\nfunction Dog:bark()\n    print(self.name .. " 在叫：汪汪！")\nend\n\nlocal d = Dog.new("旺财", 3)\nd:bark()',
    clsT: [
      ['local Dog = {}', '用表当「类」。'],
      ['Dog.__index = Dog', '元表机制：找不到的键去 Dog 里找。这是 Lua 的「继承」原理。'],
      ['Dog.new(...)', '构造函数，返回一个设置了元表的表。'],
      ['function Dog:bark()', '冒号表示「隐含 self 参数」。'],
      ['d:bark()', '调用时 self 就是 d。']
    ],
    init: 'local Account = {}\nAccount.__index = Account\n\nfunction Account.new(owner, balance)\n    return setmetatable({ owner = owner, balance = balance or 0 }, Account)\nend\n\nfunction Account:deposit(amount)\n    assert(amount > 0, "金额必须大于 0")\n    self.balance = self.balance + amount\n    return self.balance\nend',
    inherit: 'local Animal = {}\nAnimal.__index = Animal\nfunction Animal.new(name)\n    return setmetatable({ name = name }, Animal)\nend\nfunction Animal:speak() return "……" end\n\nlocal Cat = setmetatable({}, { __index = Animal })\nCat.__index = Cat\nfunction Cat.new(name)\n    local self = Animal.new(name)\n    return setmetatable(self, Cat)\nend\nfunction Cat:speak() return self.name .. "：喵" end'
  });

  window.BGN.bash = mk({
    id: 'bash', name: 'Bash', cn: 'Bourne Again Shell', tagline: 'Linux 的命令行，自动化的第一把刀',
    what: 'Bash 是 Linux/macOS 的默认 shell：你在终端敲的每条命令都由它解释执行。它同时是一门脚本语言，能把一堆命令串起来自动执行。',
    whyStart: '服务器上的一切操作都靠命令行。会 Bash，你才能批量改文件、定时备份、一键部署。它是「运维自动化」的入门技能，也是每个后端开发都要会一点的东西。',
    ext: 'hello.sh',
    uses: [['服务器运维', '批量操作、日志分析、定时任务。', ''], ['构建与部署', 'CI/CD 脚本大量用 Bash。', ''], ['本地自动化', '批量重命名、文件整理。', ''], ['容器', 'Dockerfile 的 RUN 就是 shell 命令。', '']],
    who: [['所有 Linux 发行版', 'Bash 是默认 shell。'], ['GitHub Actions', '大量 step 用 shell 脚本。'], ['macOS', '默认 shell 从 2019 起是 zsh，但 Bash 仍可用。']],
    install: [['Linux / macOS', '系统自带。终端输入 bash --version 验证。'], ['Windows', '用 WSL（推荐）或 Git Bash。'], ['运行', 'bash hello.sh，或 chmod +x hello.sh && ./hello.sh']]
  }, {
    hello: '#!/bin/bash\necho "Hello, World!"',
    run: 'bash hello.sh',
    helloT: [
      ['#!/bin/bash', 'shebang。告诉系统「用 bash 来解释这个文件」。'],
      ['echo', '输出并换行。'],
      ['"Hello, World!"', '字符串。不加引号也能用，但加了更安全（防止空格被拆分）。'],
      ['没有分号', '换行就是语句分隔。'],
      ['注释', '# 开头。注意 shebang 也是 # 开头，但它是特殊的第一行。']
    ],
    comment: '# 井号是注释\necho "hi"   # 行尾也能写',
    output: 'echo "你好，世界"\necho 42\necho "年龄：${18}"\nprintf "%.2f\\n" 3.14159',
    var: 'name="小明"\nage=18\necho "$name $age"\nreadonly PI=3.14    # 只读变量\nunset age           # 删除变量',
    varT: [
      ['name="小明"', '赋值。等号两边不能有空格！这是 Bash 最容易错的地方。'],
      ['$name', '取值。加 $ 才是变量的值，不加是字面量。'],
      ['readonly', '设为只读，之后不能改。'],
      ['unset', '删除变量。'],
      ['没有类型', '一切皆字符串，要算数得用 $(( )) 或 let。']
    ],
    types: [['字符串', '默认一切', 'name="abc"', '没有类型系统'], ['整数', '算数用', '$((1+2))', '需要明确进入算术上下文'], ['数组', '索引数组', 'arr=(a b c)', '下标从 0 开始'], ['关联数组', '字典', 'declare -A m', 'Bash 4+'], ['退出码', '命令结果', '$?', '0 成功，非 0 失败']],
    typeTrap: 'Bash 里一切皆字符串。"1" + "2" 不是 3，是 "12"（拼接）。要算数必须 $((1 + 2))，而且变量名前不用加 $。',
    cast: '$(( )) 算术展开、let、expr。字符串转数字：n=$((10#$str))。数字转字符串自动。',
    style: '无类型（一切字符串），赋值等号两边不能有空格，变量用 $ 取值。',
    op: 'a=10\nb=3\necho $((a + b))\necho $((a / b))      # 3，整数除法\necho $((a % b))      # 1\necho $((a ** b))',
    ops: [['-eq', '数值相等', '字符串用 ='], ['-ne', '数值不等', ''], ['-gt', '大于', ''], ['-lt', '小于', ''], ['&&', '且', '前一条成功才执行后一条'], ['||', '或', '前一条失败才执行后一条'], ['!', '非', '']],
    branch: 'score=85\n\nif [ "$score" -ge 90 ]; then\n    echo "优秀"\nelif [ "$score" -ge 60 ]; then\n    echo "及格"\nelse\n    echo "不及格"\nfi',
    grade: 'score=78\n\nif (( score >= 90 )); then echo "A"\nelif (( score >= 80 )); then echo "B"\nelif (( score >= 70 )); then echo "C"\nelse echo "F"\nfi',
    leap: 'year=2024\n\nif (( (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 )); then\n    echo "$year 是闰年"\nelse\n    echo "$year 不是闰年"\nfi',
    loop: 'for i in $(seq 1 5); do\n    echo "第 $i 次"\ndone\n\n# 或 C 风格\nfor ((i = 0; i < 5; i++)); do\n    echo "$i"\ndone',
    loopT: [
      ['for x in 列表', '遍历列表里的每个值。'],
      ['$(seq 1 5)', '生成 1 2 3 4 5。也可以用 {1..5}。'],
      ['do ... done', '循环体。'],
      ['for ((;;))', 'C 风格三段式。'],
      ['while read line', '逐行读文件的常用写法。']
    ],
    while: 'count=0\nwhile [ "$count" -lt 3 ]; do\n    echo "count = $count"\n    count=$((count + 1))\ndone',
    brk: 'for n in $(seq 1 99); do\n    if (( n * n > 50 )); then\n        echo "第一个平方超过 50 的数是 $n"\n        break\n    fi\ndone',
    nested: 'for i in 1 2 3; do\n    row=""\n    for j in $(seq 1 $i); do\n        row="$row$j×$i=$((i*j))  "\n    done\n    echo "$row"\ndone',
    loopTrap: 'for 循环遍历命令输出时，如果输出含空格会被拆成多个项。要按行遍历用 while IFS= read -r line。',
    func: 'greet() {\n    echo "你好，$1！"\n}\n\ngreet "小明"\ngreet "小红"',
    funcT: [
      ['greet() { }', '定义函数。也可以写 function greet { }。'],
      ['$1', '第一个参数。$2 是第二个，$@ 是全部。'],
      ['$#', '参数个数。'],
      ['return', '只能返回 0-255 的退出码，不能返回字符串。'],
      ['local', '函数内声明局部变量用 local。']
    ],
    param: 'add() {\n    echo $(( $1 + $2 ))\n}\n\necho "$(add 3 4)"\n\n# 带默认值\npower() {\n    local base=$1\n    local exp=${2:-2}\n    echo $(( base ** exp ))\n}',
    ret: 'divide() {\n    if [ "$2" -eq 0 ]; then\n        echo "除数不能为零" >&2\n        return 1\n    fi\n    echo $(( $1 / $2 ))\n}\n\nif result=$(divide 10 2); then\n    echo "结果：$result"\nfi',
    scope: '默认所有变量都是全局的。函数内要用 local 声明局部变量，否则会污染外层。这是 Bash 脚本最常见的 bug 来源之一。',
    lambda: '# Bash 没有 lambda。要「传函数」用函数名 + declare -f，或者直接 eval\naction=greet\n$action "小明"     # 用变量存的函数名调用',
    array: 'scores=(90 85 78)\necho "${scores[0]}"        # 90，下标从 0 开始\necho "${#scores[@]}"       # 3，元素个数\nscores+=(95)               # 追加\nfor s in "${scores[@]}"; do\n    echo "$s"\ndone',
    arrayT: [
      ['(90 85 78)', '用圆括号、空格分隔。不能用逗号。'],
      ['${scores[0]}', '下标从 0 开始。必须加花括号。'],
      ['${#scores[@]}', '元素个数。@ 表示「所有元素」。'],
      ['scores+=(95)', '追加一个元素。'],
      ['"${scores[@]}"', '遍历时一定要加引号，否则含空格的元素会被拆开。']
    ],
    list: 'names=("小明" "小红")\nnames+=("小刚")\nunset \'names[1]\'          # 删除下标 1\nprintf "%s\\n" "${names[@]}"',
    dict: 'declare -A student\nstudent[name]="小明"\nstudent[age]=18\necho "${student[name]}"\n\nfor k in "${!student[@]}"; do\n    echo "$k = ${student[$k]}"\ndone',
    iter: 'scores=(90 85 78 95)\ntotal=0\nfor s in "${scores[@]}"; do\n    total=$((total + s))\ndone\necho "平均： $((total / ${#scores[@]}))"',
    arrayTrap: '不加引号的 "${arr[@]}" 会按空格拆分元素。元素含空格时必须写 "${arr[@]}"，这是 Bash 脚本最经典的坑。',
    str: 'name="小明"\ngreeting="你好，${name}！"\necho "${#greeting}"\necho "${greeting^^}"        # 转大写\necho "${greeting/小明/小红}"  # 替换第一个',
    slice: 's="Bash编程"\necho "${s:0:1}"\necho "${s:0:4}"\necho "${s:4}"\n# 注意：Bash 按字节切，中文容易乱码',
    format: 'printf "%s今年%d岁\\n" "小明" 18\nprintf "%.2f\\n" 3.14159\nprintf "%05d\\n" 42\nprintf "%-10s|\\n" "左对齐"',
    split: 'line="苹果,香蕉,橘子"\nIFS="," read -ra items <<< "$line"\nprintf "%s\\n" "${items[@]}"\n\n# 或\necho "$line" | tr "," "\\n"',
    io: 'read -r -p "请输入名字：" name\nread -r -p "请输入年龄：" age\necho "你好，$name，你明年 $((age + 1)) 岁"',
    read: 'while IFS= read -r line; do\n    echo "$line"\ndone < notes.txt\n\n# 整个文件读进变量\ncontent=$(< notes.txt)',
    write: 'echo "第一行" > output.txt\necho "第二行" >> output.txt\n\n# 多行写入\ncat > output.txt <<EOF\n第一行\n第二行\nEOF',
    args: 'echo "参数个数：$#"\nfor a in "$@"; do\n    echo "参数：$a"\ndone\n\n# 带选项解析\necho "脚本名：$0"',
    err: 'if ! cp a.txt b.txt 2>/dev/null; then\n    echo "复制失败" >&2\n    exit 1\nfi\n\n# 或捕获退出码\ncp a.txt b.txt\nstatus=$?\nif [ $status -ne 0 ]; then\n    echo "失败，退出码 $status"\nfi',
    raise: 'set_age() {\n    if [ "$1" -lt 0 ]; then\n        echo "年龄不能是负数，收到 $1" >&2\n        return 1\n    fi\n    echo "$1"\n}',
    finally: 'cleanup() {\n    rm -f /tmp/tmpfile\n}\ntrap cleanup EXIT      # 脚本退出时一定执行\n\n# 也可以捕获信号\ntrap "echo 收到中断; exit 1" INT',
    errTrap: 'Bash 默认「命令失败也继续执行」。脚本开头加 set -euo pipefail 能让它在出错时立刻停止——这是写可靠脚本的第一步。',
    cls: '# Bash 没有类。用「函数 + 前缀命名」模拟\naccount_new() { echo "$1:$2"; }\naccount_deposit() {\n    local acc=$1 amount=$2\n    local owner=${acc%%:*} bal=${acc##*:}\n    echo "$owner:$((bal + amount))"\n}\n\nacc=$(account_new "小明" 100)\nacc=$(account_deposit "$acc" 50)\necho "$acc"'
  });

  window.BGN.powershell = mk({
    id: 'powershell', name: 'PowerShell', cn: 'PowerShell', tagline: 'Windows 的自动化利器，面向对象',
    what: 'PowerShell 是微软的 shell + 脚本语言。和 Bash 传递纯文本不同，它传递的是「对象」——命令输出的每一行都是一个带属性的对象，你可以直接取字段、排序、筛选。',
    whyStart: '管理 Windows 服务器、Exchange、Azure 都靠它。它的对象管道比文本处理强得多，写运维脚本效率很高。',
    ext: 'hello.ps1',
    uses: [['Windows 运维', '批量管理用户、服务、文件。', ''], ['Azure 管理', 'Az 模块是官方管理接口。', ''], ['Exchange / AD', '企业邮件与域账号管理。', ''], ['跨平台脚本', 'PowerShell 7 能跑在 Linux/macOS。', '']],
    who: [['Microsoft', '所有产品的自动化接口。'], ['企业 IT', '域管理与批量部署。'], ['Azure 用户', '云资源管理。']],
    install: [['Windows', '系统自带 Windows PowerShell。建议装 PowerShell 7（更跨平台）。'], ['macOS / Linux', 'brew install --cask powershell，或到 GitHub 下载。'], ['运行', 'pwsh hello.ps1']]
  }, {
    hello: 'Write-Host "Hello, World!"',
    run: 'pwsh hello.ps1',
    helloT: [
      ['Write-Host', '输出到控制台。也可用 Write-Output（能进管道）。'],
      ['"Hello, World!"', '字符串，双引号。'],
      ['没有分号', '换行分隔语句，分号可选。'],
      ['命令名', '动词-名词 格式：Get-Item、Set-Content。'],
      ['大小写不敏感', 'write-host 和 Write-Host 一样。']
    ],
    comment: '# 井号注释\n<# 多行注释 #>\nWrite-Host "hi"',
    output: 'Write-Host "你好，世界"\nWrite-Host 42\nWrite-Host "年龄：$(18)"\nWrite-Host ("{0:F2}" -f 3.14159)',
    var: '$name = "小明"\n$age = 18\n$age++\nWrite-Host "$name $age"',
    varT: [
      ['$name', '变量必须 $ 开头。'],
      ['= "小明"', '赋值。'],
      ['$age++', '自增。'],
      ['"$name"', '双引号里会插值，单引号不插值。'],
      ['类型', '动态，但可以强类型：[int]$x = 5。']
    ],
    types: [['int', '整数', '42', ''], ['double', '小数', '3.14', ''], ['string', '字符串', '"hi"', ''], ['bool', '布尔', '$true', '用 $true / $false'], ['array', '数组', '@(1,2)', ''], ['hashtable', '哈希表', '@{a=1}', '']],
    typeTrap: 'PowerShell 的 $true / $false 带 $。写 true 会被当成字符串 "true"，在 if 里永远为真。',
    cast: '[int]3.9 强转（四舍五入）、[string]42、[int]"10"。转换失败会抛异常。',
    style: '动态类型，变量 $ 开头，命令是「动词-名词」。管道传递对象而不是文本。',
    op: '$a = 10\n$b = 3\nWrite-Host ($a + $b)\nWrite-Host ($a / $b)      # 3.3333…\nWrite-Host ([math]::Floor($a / $b))   # 3\nWrite-Host ($a % $b)',
    ops: [['-eq', '相等', '不是 =='], ['-ne', '不等', ''], ['-gt', '大于', ''], ['-lt', '小于', ''], ['-and', '且', ''], ['-or', '或', ''], ['-not', '非', '']],
    branch: '$score = 85\n\nif ($score -ge 90) {\n    Write-Host "优秀"\n} elseif ($score -ge 60) {\n    Write-Host "及格"\n} else {\n    Write-Host "不及格"\n}',
    loop: 'for ($i = 0; $i -lt 5; $i++) {\n    Write-Host "第 $($i + 1) 次"\n}',
    while: '$count = 0\nwhile ($count -lt 3) {\n    Write-Host "count = $count"\n    $count++\n}',
    func: 'function Greet($name) {\n    Write-Host "你好，$name！"\n}\n\nGreet "小明"',
    param: 'function Add($a, $b) {\n    return $a + $b\n}\n\nfunction Power($base, $exp = 2) {\n    return [math]::Pow($base, $exp)\n}',
    ret: 'function Divide($a, $b) {\n    if ($b -eq 0) { return $null }\n    return $a / $b\n}',
    array: '$scores = @(90, 85, 78)\nWrite-Host $scores[0]\nWrite-Host $scores.Count\n$scores += 95\nforeach ($s in $scores) {\n    Write-Host $s\n}',
    arrayT: [
      ['@(90, 85, 78)', '数组。也可以直接 (90,85,78) 或 90,85,78。'],
      ['$scores[0]', '下标从 0 开始。'],
      ['.Count', '元素个数，属性不带括号。'],
      ['+= 95', '追加，实际是创建新数组。'],
      ['foreach', '遍历。']
    ],
    dict: '$student = @{ name = "小明"; age = 18 }\nWrite-Host $student["name"]\nWrite-Host $student.name\n$student["score"] = 92\n\nforeach ($k in $student.Keys) {\n    Write-Host "$k = $($student[$k])"\n}',
    iter: '$scores = @(90, 85, 78, 95)\nWrite-Host ($scores | Measure-Object -Average).Average\n$passed = $scores | Where-Object { $_ -ge 80 }\n$doubled = $scores | ForEach-Object { $_ * 2 }',
    str: '$name = "小明"\n$greeting = "你好，$name！"\nWrite-Host $greeting.Length\nWrite-Host $greeting.ToUpper()',
    slice: '$s = "PowerShell编程"\nWrite-Host $s.Substring(0, 1)\nWrite-Host $s.Substring(0, 10)\nWrite-Host $s.Substring(10)',
    format: '$name = "小明"\n$age = 18\nWrite-Host "$name 今年 $age 岁"\nWrite-Host ("{0:F2}" -f 3.14159)\nWrite-Host (1234567).ToString("N0")',
    split: '$line = "苹果,香蕉,橘子"\n$items = $line -split ","\nWrite-Host $items\nWrite-Host ($items -join "-")',
    io: '$name = Read-Host "请输入名字"\n$age = [int](Read-Host "请输入年龄")\nWrite-Host "你好，$name，你明年 $($age + 1) 岁"',
    read: '$content = Get-Content "notes.txt" -Encoding UTF8\nWrite-Host $content\n\nGet-Content "notes.txt" | ForEach-Object {\n    Write-Host $_\n}',
    write: 'Set-Content "output.txt" "第一行" -Encoding UTF8\nAdd-Content "output.txt" "追加" -Encoding UTF8',
    args: 'Write-Host "参数个数：$($args.Count)"\n$args | ForEach-Object { Write-Host $_ }',
    err: 'try {\n    $n = [int]"abc"\n} catch {\n    Write-Host "出错了：$($_.Exception.Message)"\n} finally {\n    Write-Host "无论如何都会执行"\n}',
    raise: 'function Set-Age($age) {\n    if ($age -lt 0) {\n        throw "年龄不能是负数，收到 $age"\n    }\n    return $age\n}',
    errTrap: 'PowerShell 默认很多错误只是「打印警告然后继续」。脚本开头加 $ErrorActionPreference = "Stop" 能让它遇到错误就停。',
    cls: 'class Dog {\n    [string]$Name\n    [int]$Age\n\n    Dog([string]$name, [int]$age) {\n        $this.Name = $name\n        $this.Age = $age\n    }\n\n    [void] Bark() {\n        Write-Host "$($this.Name) 在叫：汪汪！"\n    }\n}\n\n$d = [Dog]::new("旺财", 3)\n$d.Bark()'
  });

  window.BGN.perl = mk({
    id: 'perl', name: 'Perl', cn: '实用报表提取语言', tagline: '文本处理的老将，正则表达式之王',
    what: 'Perl 因「处理文本」而生，它的正则表达式能力至今仍是顶级。它语法灵活到「同一个意思有一百种写法」，所以也被叫作「只写语言」。',
    whyStart: '处理日志、批量改文件、写一次性脚本，Perl 几行就能搞定。而且它的正则语法被几乎所有语言借鉴，学它能让你正则用得更好。',
    ext: 'hello.pl',
    uses: [['日志与文本处理', '提取、转换、统计文本。', ''], ['系统管理', '批量运维脚本。', ''], ['生物信息', '基因序列处理（BioPerl）。', ''], ['遗留系统维护', '大量老 CGI 程序。', '']],
    who: [['Booking.com', '早期核心系统。'], ['生物信息领域', '序列分析工具。'], ['Linux 系统', '大量系统脚本。']],
    install: [['Linux / macOS', '系统自带。perl -v 验证。'], ['Windows', '装 Strawberry Perl。'], ['运行', 'perl hello.pl']]
  }, {
    hello: 'use strict;\nuse warnings;\n\nprint "Hello, World!\\n";',
    run: 'perl hello.pl',
    helloT: [
      ['use strict;', '强制声明变量（my）。不写会出很多难查的 bug。'],
      ['use warnings;', '打开警告。强烈建议永远写这两行。'],
      ['print', '输出。可以不加括号。'],
      ['"Hello, World!\\n"', '字符串，必须自己写换行。'],
      [';', '语句结束，必须写。']
    ],
    comment: '# 井号注释\nprint "hi\\n";',
    output: 'print "你好，世界\\n";\nprint 42, "\\n";\nprintf("%.2f\\n", 3.14159);',
    var: 'my $name = "小明";\nmy $age = 18;\nprint "$name $age\\n";',
    varT: [
      ['my $name', '声明局部变量。$ 表示「标量」（单个值）。'],
      ['my @list', '@ 表示数组。'],
      ['my %hash', '% 表示哈希（字典）。'],
      ['= "小明"', '赋值。'],
      ['"$name"', '双引号会插值，单引号不会。']
    ],
    types: [['标量 $', '单个值', '$x = 42', '数字或字符串'], ['数组 @', '列表', '@a = (1,2)', '下标从 0 开始'], ['哈希 %', '字典', '%h = (a=>1)', ''], ['引用', '指向其它结构', '\\@a', '复杂结构必用'], ['undef', '未定义', 'undef', '类似 null']],
    typeTrap: 'Perl 的 $、@、% 是「类型标记」，同一个名字在不同标记下是不同变量：$x、@x、%x 互不干扰。这经常让人困惑。',
    cast: '0 + "10" 转数字、"" . 42 转字符串、int(3.9) 截断。Perl 会自动转换，但也因此容易出错。',
    style: '动态类型，变量带类型标记（$ @ %）。上下文敏感：同一个表达式在标量上下文和列表上下文结果不同。',
    op: 'my $a = 10;\nmy $b = 3;\nprint $a + $b, "\\n";\nprint int($a / $b), "\\n";   # 3\nprint $a % $b, "\\n";        # 1\nprint $a ** $b, "\\n";',
    ops: [['==', '数值相等', '字符串用 eq'], ['!=', '数值不等', '字符串用 ne'], ['>', '数值大于', '字符串用 gt'], ['<', '数值小于', '字符串用 lt'], ['&&', '且', '也可写 and'], ['||', '或', '也可写 or'], ['!', '非', '也可写 not']],
    branch: 'my $score = 85;\n\nif ($score >= 90) {\n    print "优秀\\n";\n} elsif ($score >= 60) {\n    print "及格\\n";\n} else {\n    print "不及格\\n";\n}',
    loop: 'for my $i (0..4) {\n    print "第 ", $i + 1, " 次\\n";\n}\n\nforeach my $i (0..4) {\n    print "$i\\n";\n}',
    while: 'my $count = 0;\nwhile ($count < 3) {\n    print "count = $count\\n";\n    $count++;\n}',
    func: 'sub greet {\n    my ($name) = @_;\n    print "你好，$name！\\n";\n}\n\ngreet("小明");',
    param: 'sub add {\n    my ($a, $b) = @_;\n    return $a + $b;\n}\n\nprint add(3, 4), "\\n";',
    ret: 'sub divide {\n    my ($a, $b) = @_;\n    return undef if $b == 0;\n    return $a / $b;\n}',
    array: 'my @scores = (90, 85, 78);\nprint $scores[0], "\\n";       # 90\nprint scalar(@scores), "\\n";  # 3\npush @scores, 95;\nforeach my $s (@scores) {\n    print "$s\\n";\n}',
    arrayT: [
      ['(90, 85, 78)', '用圆括号、逗号分隔。'],
      ['$scores[0]', '取元素用 $（因为是单个值）。'],
      ['scalar(@scores)', '长度。直接写 @scores 在标量上下文也能得到长度。'],
      ['push @scores, 95', '追加。'],
      ['foreach my $s (@scores)', '遍历。']
    ],
    list: 'my @names = ("小明", "小红");\npush @names, "小刚";\nsplice(@names, 1, 1);      # 删除下标 1\nprint join("-", @names), "\\n";',
    dict: 'my %student = (name => "小明", age => 18);\nprint $student{name}, "\\n";\n$student{score} = 92;\n\nwhile (my ($k, $v) = each %student) {\n    print "$k = $v\\n";\n}',
    iter: 'my @scores = (90, 85, 78, 95);\nmy $total = 0;\n$total += $_ for @scores;\nprint $total / @scores, "\\n";\n\nmy @passed = grep { $_ >= 80 } @scores;\nmy @doubled = map { $_ * 2 } @scores;',
    str: 'my $name = "小明";\nmy $greeting = "你好，$name！";\nprint length($greeting), "\\n";\nprint uc($greeting), "\\n";',
    slice: 'my $s = "Perl编程";\nprint substr($s, 0, 1), "\\n";\nprint substr($s, 0, 4), "\\n";\nprint substr($s, 4), "\\n";',
    format: 'my $name = "小明";\nmy $age = 18;\nprintf("%s今年%d岁\\n", $name, $age);\nprintf("%08.2f\\n", 3.14159);',
    split: 'my $line = "苹果,香蕉,橘子";\nmy @items = split /,/, $line;\nprint join("-", @items), "\\n";\n\nmy $trimmed = "  x  ";\n$trimmed =~ s/^\\s+|\\s+$//g;',
    io: 'print "请输入名字：";\nchomp(my $name = <STDIN>);\nprint "请输入年龄：";\nchomp(my $age = <STDIN>);\nprint "你好，$name，你明年 ", $age + 1, " 岁\\n";',
    read: 'open(my $fh, "<", "notes.txt") or die "打不开文件：$!";\nwhile (my $line = <$fh>) {\n    chomp $line;\n    print "$line\\n";\n}\nclose($fh);',
    write: 'open(my $fh, ">", "output.txt") or die "写不了：$!";\nprint $fh "第一行\\n";\nclose($fh);\n\nopen(my $app, ">>", "output.txt");\nprint $app "追加\\n";',
    args: 'print "参数个数：", scalar(@ARGV), "\\n";\nforeach my $a (@ARGV) {\n    print "$a\\n";\n}',
    err: 'my $result = eval {\n    die "出错了\\n" if 1;\n    42;\n};\n\nif ($@) {\n    print "捕获到：$@";\n}\n\n# 或者用 Try::Tiny 模块',
    raise: 'sub set_age {\n    my ($age) = @_;\n    die "年龄不能是负数，收到 $age\\n" if $age < 0;\n    return $age;\n}',
    errTrap: 'Perl 的 eval 出错后错误信息在 $@ 里，但 $@ 会被后续操作清空。要立刻保存：my $err = $@; 否则可能拿到空字符串。',
    cls: 'package Dog;\n\nsub new {\n    my ($class, $name, $age) = @_;\n    return bless { name => $name, age => $age }, $class;\n}\n\nsub bark {\n    my $self = shift;\n    print "$self->{name} 在叫：汪汪！\\n";\n}\n\npackage main;\nmy $d = Dog->new("旺财", 3);\n$d->bark();'
  });

  window.BGN.erlang = mk({
    id: 'erlang', name: 'Erlang', cn: '爱立信语言', tagline: '为电信级可靠性而生，一个进程崩了不影响别人',
    what: 'Erlang 为「永远不能停」的系统设计：进程极轻（可以开百万个）、进程间不共享状态、一个崩了不影响其它。这就是「让它在崩溃中恢复」的哲学。',
    whyStart: '想理解「容错」和「并发」的本质，Erlang 是最纯粹的教材。WhatsApp 用几十个工程师支撑了 9 亿用户，靠的就是它。',
    ext: 'hello.erl',
    uses: [['电信设备', '交换机、基站控制。', ''], ['即时通信', 'WhatsApp 的后端。', ''], ['高可用系统', '要求 99.999% 可用的服务。', ''], ['分布式数据库', 'Riak、CouchDB。', '']],
    who: [['WhatsApp', '支撑海量消息。'], ['Ericsson', '电信设备。'], ['RabbitMQ', '消息队列，用 Erlang 写。']],
    install: [['Linux', 'sudo apt install erlang'], ['macOS', 'brew install erlang'], ['运行', 'erlc hello.erl && erl -noshell -s hello start -s init stop']]
  }, {
    hello: '-module(hello).\n-export([start/0]).\n\nstart() ->\n    io:format("Hello, World!~n").',
    run: 'erlc hello.erl && erl -noshell -s hello start -s init stop',
    helloT: [
      ['-module(hello).', '声明模块名。必须和文件名 hello.erl 一致。'],
      ['-export([start/0]).', '导出函数。start/0 表示「start，0 个参数」。'],
      ['start() ->', '函数定义。用 -> 不是 {。'],
      ['io:format(...)', '格式化输出。'],
      ['~n', '换行符。Erlang 用 ~n 不是 \\n。'],
      ['.', '语句以句号结束，不是分号。']
    ],
    comment: '% 百分号是注释\n-module(demo).',
    output: 'io:format("你好，世界~n").\nio:format("年龄：~p~n", [18]).\nio:format("~.2f~n", [3.14159]).',
    var: 'X = 10,\nY = 3,\nio:format("~p ~p~n", [X, Y]).\n% 变量首字母必须大写，一旦绑定不能改',
    varT: [
      ['X = 10', '变量首字母必须大写。'],
      ['X', '一旦绑定就不能改。要新值就换个名字。'],
      ['逗号', '表达式之间用逗号分隔，最后用句号。'],
      ['_', '下划线表示「不关心的值」。'],
      ['原子', '小写开头的是原子（atom），如 ok、true。']
    ],
    types: [['integer', '整数', '42', '任意精度'], ['float', '小数', '3.14', ''], ['atom', '原子', 'ok', '小写开头'], ['binary', '二进制', '<<"hi">>', '字节串'], ['list', '列表', '[1,2,3]', '链表'], ['tuple', '元组', '{a, 1}', '固定长度']],
    typeTrap: 'Erlang 的 = 不是赋值，是「模式匹配」。X = 10 是「让 X 等于 10」，但 10 = X 也合法（检查是否相等），11 = X 会报错。',
    cast: 'list_to_integer("10")、integer_to_list(42)、binary_to_list(<<...>>)、float(5)。',
    style: '单次赋值（变量不可变），模式匹配，函数靠「子句 + 守卫」而不是 if。',
    op: 'A = 10,\nB = 3,\nio:format("~p~n", [A + B]),\nio:format("~p~n", [A div B]),   % 3，整除\nio:format("~p~n", [A rem B]),   % 1\nio:format("~p~n", [A * B]).',
    ops: [['=:=', '严格相等', '类型也要相同'], ['=/=', '严格不等', ''], ['==', '相等', '1 == 1.0 为真'], ['>', '大于', ''], ['<', '小于', ''], ['andalso', '且', '短路'], ['orelse', '或', '短路'], ['not', '非', '']],
    branch: 'grade(Score) when Score >= 90 -> "优秀";\ngrade(Score) when Score >= 60 -> "及格";\ngrade(_) -> "不及格".',
    loop: '%% Erlang 没有循环，用递归或 lists 模块\nlists:foreach(fun(I) ->\n    io:format("第 ~p 次~n", [I + 1])\nend, lists:seq(0, 4)).',
    while: '%% 用递归表达「条件成立就继续」\nloop(N) when N < 3 ->\n    io:format("count = ~p~n", [N]),\n    loop(N + 1);\nloop(_) -> ok.',
    func: 'greet(Name) ->\n    io:format("你好，~s！~n", [Name]).\n\n%% 调用\ngreet("小明").',
    param: 'add(A, B) -> A + B.\n\npower(Base, Exp) -> math:pow(Base, Exp).',
    ret: 'divide(_A, 0) -> {error, "除数不能为零"};\ndivide(A, B) -> {ok, A / B}.',
    array: 'Scores = [90, 85, 78],\n[First | _] = Scores,\nio:format("~p~n", [First]),\nio:format("~p~n", [length(Scores)]),\nlists:foreach(fun(S) -> io:format("~p~n", [S]) end, Scores).',
    dict: 'Student = #{name => "小明", age => 18},\nio:format("~p~n", [maps:get(name, Student)]),\nStudent2 = Student#{age => 19},\nio:format("~p~n", [maps:get(phone, Student2, "未填")]).',
    iter: 'Scores = [90, 85, 78, 95],\nTotal = lists:sum(Scores),\nio:format("平均 ~p~n", [Total div length(Scores)]),\nPassed = lists:filter(fun(S) -> S >= 80 end, Scores),\nDoubled = lists:map(fun(S) -> S * 2 end, Scores).',
    str: 'Name = "小明",\nGreeting = "你好，" ++ Name ++ "！",\nio:format("~p~n", [length(Greeting)]),\nio:format("~s~n", [string:uppercase(Greeting)]).',
    cls: '%% Erlang 没有类。用「模块 + 元组/映射」组织\n%% dog.erl\nnew(Name, Age) -> #{name => Name, age => Age}.\n\nbark(#{name := Name}) ->\n    io:format("~s 在叫：汪汪！~n", [Name]).'
  });
})();

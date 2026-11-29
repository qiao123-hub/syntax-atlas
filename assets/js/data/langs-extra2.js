/* 语言课程数据 · 第八部分：工业界常用语言（Groovy / VB.NET / COBOL / SAS / Tcl） */
window.LANGS = window.LANGS || [];

window.LANGS.push({
  id: 'groovy',
  name: 'Groovy',
  cn: 'JVM 上的脚本层',
  cats: ['backend', 'scripting'],
  tags: ['JVM', 'Gradle', 'Jenkins', 'DSL'],
  difficulty: 2,
  depth: 'core',
  version: '4.0 / 5.0',
  year: 2003,
  typing: '动态（可选静态编译）',
  paradigm: '面向对象 / 函数式 / 脚本',
  positioning: 'Gradle 与 Jenkins 的脚本语言，也是 JVM 上最快的自动化胶水',
  blurb: 'Java 的语法，脚本的写法。你写的构建脚本、流水线、测试 DSL，背后都是它。',
  teacherNote: '学 Groovy 的动机通常不是「写业务」，而是<strong>读懂 Gradle 与 Jenkinsfile</strong>。重点掌握闭包、委托（delegate）与 DSL 写法，再补上 @CompileStatic 的性能边界。',
  useCases: ['Gradle 构建脚本', 'Jenkins Pipeline', 'Spock 测试', 'JVM 上的自动化与原型'],
  official: [
    { label: 'Groovy 官方文档', url: 'https://groovy-lang.org/documentation.html', note: '含 DSL 指南' },
    { label: 'Gradle Groovy DSL', url: 'https://docs.gradle.org/current/dsl/', note: '构建脚本参考' }
  ],
  video: [
    { label: 'Groovy 官方频道', url: 'https://www.youtube.com/@GroovyLanguage', note: '英文' }
  ],
  curriculum: [
    {
      no: '01', title: '脚本与 DSL', goal: '闭包、委托、构建脚本',
      lessons: [
        {
          title: '闭包与集合操作', meta: '90 MIN',
          points: [
            '闭包是带执行上下文的对象，可赋值、可传递',
            'it 是单参数默认名，多参数要显式声明',
            'each / collect / findAll / inject 覆盖大部分集合操作',
            '闭包的 delegate 与 resolveStrategy 决定方法解析顺序'
          ],
          code: { lang: 'groovy', src: 'def nums = [3, 1, 4, 1, 5, 9]\n\ndef evens = nums.findAll { it % 2 == 0 }\ndef squares = nums.collect { it * it }\ndef total = nums.inject(0) { acc, n -> acc + n }\n\nprintln "evens=${evens} squares=${squares} total=${total}"' },
          pitfall: '在闭包里修改外部变量，容易产生难以追踪的副作用。优先用 collect 返回值。',
          homework: '用闭包实现 groupBy 与分区统计，不写显式循环。',
          ref: { label: '闭包', url: 'https://groovy-lang.org/closures.html' }
        },
        {
          title: 'Gradle 脚本是怎么执行的', meta: '110 MIN',
          points: [
            'build.gradle 是 Groovy 脚本，配置阶段执行',
            'task 是对象，doLast 才是执行阶段',
            'ext / extra properties 存放共享配置',
            'plugins 与 buildscript 的区别决定依赖解析时机'
          ],
          code: { lang: 'groovy', src: 'plugins {\n    id "java"\n}\n\nversion = "1.0.0"\n\ntasks.register("printInfo") {\n    doLast {\n        println "project=${project.name} version=${version}"\n        println "java=${System.getProperty("java.version")}"\n    }\n}' },
          pitfall: '在配置阶段做耗时操作（下载、读文件），会让每次构建都变慢。放到 doLast 或 Provider 里。',
          homework: '写一个自定义 task：统计源码行数并按包输出。',
          ref: { label: 'Gradle 基础', url: 'https://docs.gradle.org/current/userguide/userguide.html' }
        },
        {
          title: 'Jenkinsfile 与声明式流水线', meta: '100 MIN',
          points: [
            'pipeline / stages / steps 是声明式骨架',
            'environment 定义环境变量，credentials 注入密钥',
            'post 块处理成功、失败、总是三种收尾',
            'shared library 复用跨仓库逻辑'
          ],
          code: { lang: 'groovy', src: 'pipeline {\n    agent any\n    environment {\n        APP_ENV = "staging"\n    }\n    stages {\n        stage("test") {\n            steps {\n                sh "make test"\n            }\n        }\n        stage("deploy") {\n            when { branch "main" }\n            steps {\n                sh "./deploy.sh ${APP_ENV}"\n            }\n        }\n    }\n    post {\n        always { junit "build/reports/**/*.xml" }\n        failure { echo "构建失败，检查日志" }\n    }\n}' },
          pitfall: '在 pipeline 里用循环生成大量 stage，会让 Blue Ocean 视图难以阅读。适度拆分。',
          homework: '写一条带测试、构建、部署三阶段的流水线，失败时保留制品。',
          ref: { label: 'Jenkins Pipeline', url: 'https://www.jenkins.io/doc/book/pipeline/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '@CompileStatic', desc: '静态编译带来的性能与类型检查，以及它与动态特性的冲突。' },
    { tag: '领域扩展', title: 'Spock 测试', desc: 'given-when-then 与数据驱动测试，比 JUnit 更接近规格说明。' }
  ],
  projects: [
    { level: 'L1', title: '构建脚本工具库', desc: '自定义 task + 版本号注入 + 制品命名。', weeks: '1 周', stack: 'Gradle' },
    { level: 'L2', title: '多环境流水线', desc: '参数化构建 + 凭据管理 + 回滚。', weeks: '2 周', stack: 'Jenkins' }
  ],
  ecosystem: [
    { name: 'Gradle', desc: '声明式构建工具，Android 官方使用' },
    { name: 'Spock', desc: '行为驱动测试框架' },
    { name: 'Grails', desc: '全栈 Web 框架' }
  ]
});

window.LANGS.push({
  id: 'vbnet',
  name: 'VB.NET',
  cn: '企业内网与桌面',
  cats: ['backend'],
  tags: ['.NET', 'Windows', '桌面', '企业应用'],
  difficulty: 1,
  depth: 'core',
  version: '.NET 9 / VB 16.9',
  year: 2002,
  typing: '静态强类型',
  paradigm: '面向对象 / 事件驱动',
  positioning: 'Windows 企业内网与桌面工具的主力语言，语法接近自然语言',
  blurb: '读起来像伪代码，跑在 .NET 上。大量存量企业系统仍在用它。',
  teacherNote: 'VB.NET 与 C# 共用同一套运行时与类库，差别在语法糖与生态惯性。学它的价值是<strong>维护存量系统</strong>与快速做 Windows 内部工具，新项目一般选 C#。',
  useCases: ['Windows 桌面工具', '企业内网系统', 'Office / COM 集成', '存量 .NET 项目维护'],
  official: [
    { label: 'VB.NET 文档', url: 'https://learn.microsoft.com/dotnet/visual-basic/', note: '官方语言参考' },
    { label: '.NET API 浏览器', url: 'https://learn.microsoft.com/dotnet/api/', note: '类库查询' }
  ],
  video: [
    { label: '.NET 官方频道', url: 'https://www.youtube.com/@dotnet', note: '英文' }
  ],
  curriculum: [
    {
      no: '01', title: '语法与 .NET 生态', goal: 'Option Strict、LINQ、WinForms',
      lessons: [
        {
          title: 'Option Strict 与类型安全', meta: '80 MIN',
          points: [
            'Option Strict On 禁止隐式窄化转换，是生产代码的底线',
            'Option Explicit On 强制变量声明',
            'Integer / Long / Decimal 的选择影响精度与范围',
            'CType / DirectCast / TryCast 的失败行为不同'
          ],
          code: { lang: 'vb', src: 'Option Strict On\nOption Explicit On\n\nModule Program\n    Sub Main()\n        Dim raw As String = "42"\n        Dim n As Integer\n\n        If Integer.TryParse(raw, n) Then\n            Console.WriteLine($"parsed={n}") \n        Else\n            Console.WriteLine("不是合法整数")\n        End If\n    End Sub\nEnd Module' },
          pitfall: '关掉 Option Strict，字符串与数字会静默互转，错误被推迟到运行时。',
          homework: '把一段 Option Strict Off 的旧代码改造为 On，记录每处报错的修法。',
          ref: { label: 'Option Strict', url: 'https://learn.microsoft.com/dotnet/visual-basic/language-reference/statements/option-strict-statement' }
        },
        {
          title: 'LINQ 与集合查询', meta: '90 MIN',
          points: [
            '查询语法（From…Where…Select）与方法语法等价',
            '延迟执行：不遍历就不查询',
            'ToList / ToArray 触发求值，注意别在循环里重复执行',
            'Group By 与 Join 能替代大部分手写循环'
          ],
          code: { lang: 'vb', src: 'Imports System.Linq\n\nModule Program\n    Sub Main()\n        Dim nums = {5, 2, 8, 1, 9, 4}\n\n        Dim report = From n In nums\n                     Where n Mod 2 = 0\n                     Order By n Descending\n                     Select New With {.Value = n, .Square = n * n}\n\n        For Each item In report\n            Console.WriteLine($"{item.Value} -> {item.Square}")\n        Next\n    End Sub\nEnd Module' },
          pitfall: '把延迟查询保存成变量后在循环里反复遍历，会重复执行整条查询。先 ToList。',
          homework: '用 LINQ 对一组订单按客户分组，输出每组总额与最大单笔。',
          ref: { label: 'LINQ', url: 'https://learn.microsoft.com/dotnet/visual-basic/programming-guide/language-features/linq/' }
        },
        {
          title: 'WinForms 事件与数据绑定', meta: '100 MIN',
          points: [
            'Handles 绑定事件，WithEvents 声明事件源',
            '数据绑定用 BindingSource，避免手工刷控件',
            '跨线程更新 UI 必须 Invoke 回主线程',
            '窗体关闭要释放非托管资源'
          ],
          code: { lang: 'vb', src: 'Public Class MainForm\n    Private ReadOnly _repo As New OrderRepo()\n\n    Private Async Sub LoadOrders(sender As Object, e As EventArgs) Handles MyBase.Load\n        Dim rows = Await _repo.FetchAsync()\n        DataGridView1.DataSource = rows\n    End Sub\nEnd Class' },
          pitfall: '在后台线程直接改控件属性，会抛跨线程异常或直接崩溃。',
          homework: '做一个带搜索框与分页的列表窗体，加载时显示进度。',
          ref: { label: 'WinForms', url: 'https://learn.microsoft.com/dotnet/desktop/winforms/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '技能扩展', title: '迁移到 C#', desc: '同一运行时下的逐项目迁移策略与互操作。' },
    { tag: '领域扩展', title: 'COM 与 Office 自动化', desc: 'Excel / Word 互操作与释放陷阱。' }
  ],
  projects: [
    { level: 'L1', title: '内网数据录入工具', desc: 'WinForms + SQL Server + 校验。', weeks: '2 周', stack: 'WinForms' },
    { level: 'L2', title: '批量报表生成器', desc: 'Excel 导出 + 模板 + 日志。', weeks: '2 周', stack: 'Office Interop' }
  ],
  ecosystem: [
    { name: '.NET', desc: '跨平台运行时与类库' },
    { name: 'WinForms', desc: '经典桌面 UI 框架' },
    { name: 'Entity Framework', desc: 'ORM，VB 亦可使用' }
  ]
});

window.LANGS.push({
  id: 'cobol',
  name: 'COBOL',
  cn: '金融核心系统',
  cats: ['backend', 'data'],
  tags: ['银行', '保险', '批处理', '大型机'],
  difficulty: 3,
  depth: 'core',
  version: 'COBOL 85 / 2002 / GnuCOBOL 3.2',
  year: 1959,
  typing: '静态（PIC 子句描述）',
  paradigm: '过程式',
  positioning: '银行、保险、政府核心系统的批处理语言，全球仍有数千亿行在运行',
  blurb: '语法像英文公文，却支撑着每天的清算、计息与对账。',
  teacherNote: 'COBOL 的课程重点不是「学会写新系统」，而是<strong>读懂存量逻辑</strong>：四大部结构、PIC 子句、PERFORM、文件与批处理。它与现代语言最大的差异是「数据布局先于逻辑」。',
  useCases: ['银行核心与清算', '保险保单处理', '政府与税务批处理', '大型机迁移'],
  official: [
    { label: 'GnuCOBOL 文档', url: 'https://gnucobol.sourceforge.io/guides.html', note: '开源实现' },
    { label: 'IBM COBOL 参考', url: 'https://www.ibm.com/docs/en/cobol-zos', note: '大型机版本' }
  ],
  video: [
    { label: 'COBOL 入门讲座', url: 'https://www.youtube.com/results?search_query=cobol+tutorial', note: '英文' }
  ],
  curriculum: [
    {
      no: '01', title: '结构与数据描述', goal: '四大部、PIC、PERFORM',
      lessons: [
        {
          title: '四个部与程序骨架', meta: '90 MIN',
          points: [
            'IDENTIFICATION / ENVIRONMENT / DATA / PROCEDURE 四部固定顺序',
            'WORKING-STORAGE 定义程序内变量',
            'PROCEDURE DIVISION 是逻辑主体',
            '每行第 7 列起才是代码区（固定格式）'
          ],
          code: { lang: 'cobol', src: '       IDENTIFICATION DIVISION.\n       PROGRAM-ID. HELLO.\n\n       DATA DIVISION.\n       WORKING-STORAGE SECTION.\n       01 WS-NAME PIC X(20) VALUE "WORLD".\n\n       PROCEDURE DIVISION.\n           DISPLAY "HELLO, " WS-NAME.\n           STOP RUN.' },
          pitfall: '代码写到第 7 列之前，会被当成注释或序列号区，整行失效。',
          homework: '写一个程序，读入姓名并输出问候语，注意固定格式列位。',
          ref: { label: 'GnuCOBOL 指南', url: 'https://gnucobol.sourceforge.io/guides.html' }
        },
        {
          title: 'PIC 子句与数据布局', meta: '100 MIN',
          points: [
            'PIC 9 表示数字，X 表示字符，V 表示隐含小数',
            'COMP-3 是压缩十进制，金融计算常用',
            '01 层是记录，05/10 是子字段，层级决定布局',
            'REDEFINES 复用同一块内存的不同视图'
          ],
          code: { lang: 'cobol', src: '       01 WS-AMOUNT.\n          05 WS-INTEGER PIC 9(7).\n          05 WS-DECIMAL PIC V99.\n\n       01 WS-TEXT PIC X(10) VALUE "ABCDEFGHIJ".\n       01 WS-PARTS REDEFINES WS-TEXT.\n          05 WS-FIRST PIC X(5).\n          05 WS-LAST  PIC X(5).\n\n       PROCEDURE DIVISION.\n           MOVE 12345.67 TO WS-AMOUNT.\n           DISPLAY WS-INTEGER "." WS-DECIMAL.\n           DISPLAY WS-FIRST "|" WS-LAST.' },
          pitfall: 'PIC 位数不足会截断高位，且不报错。金额字段一定要留足位数。',
          homework: '定义一条包含金额、日期、客户号的记录，用 REDEFINES 解析定长报文。',
          ref: { label: 'PIC 子句', url: 'https://gnucobol.sourceforge.io/HTML/gnucobpg.html' }
        },
        {
          title: 'PERFORM、文件与批处理', meta: '110 MIN',
          points: [
            'PERFORM 调用段落，PERFORM UNTIL 做循环',
            'SELECT / FD 定义文件，OPEN / READ / CLOSE 处理',
            'AT END 判断文件结束，避免死循环',
            '批处理按记录逐条处理，强调可重跑与对账'
          ],
          code: { lang: 'cobol', src: '       PROCEDURE DIVISION.\n           PERFORM PROCESS-RECORD\n               VARYING WS-I FROM 1 BY 1\n               UNTIL WS-I > 10.\n           STOP RUN.\n\n       PROCESS-RECORD.\n           COMPUTE WS-TOTAL = WS-TOTAL + WS-I.\n           DISPLAY "STEP " WS-I " TOTAL " WS-TOTAL.' },
          pitfall: 'PERFORM UNTIL 的终止条件写在循环体之后才判断，条件写错会多跑一轮。',
          homework: '写一个批处理：读定长文件，按客户汇总金额，输出对账总额。',
          ref: { label: '过程部', url: 'https://gnucobol.sourceforge.io/HTML/gnucobpg.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '大型机与 JCL', desc: '作业控制语言、数据集与批处理调度。' },
    { tag: '领域扩展', title: 'COBOL 迁移', desc: '重写、封装为服务、还是保留：三种迁移路线的成本。' }
  ],
  projects: [
    { level: 'L1', title: '利息计算批处理', desc: '定长输入 + 计息 + 对账输出。', weeks: '1 周', stack: 'GnuCOBOL' },
    { level: 'L2', title: '日终清算模拟', desc: '多文件合并 + 异常记录 + 汇总报表。', weeks: '2 周', stack: 'GnuCOBOL' }
  ],
  ecosystem: [
    { name: 'GnuCOBOL', desc: '开源编译器，可本地练习' },
    { name: 'IBM Enterprise COBOL', desc: 'z/OS 生产环境' },
    { name: 'JCL', desc: '大型机作业调度语言' }
  ]
});

window.LANGS.push({
  id: 'sas',
  name: 'SAS',
  cn: '统计分析工业标准',
  cats: ['data'],
  tags: ['统计', '临床试验', '风控', '报表'],
  difficulty: 2,
  depth: 'core',
  version: 'SAS 9.4 / Viya',
  year: 1976,
  typing: '动态（数据集列类型）',
  paradigm: '过程式 / 数据步',
  positioning: '医药、金融、政府统计的行业标准，监管提交的事实格式',
  blurb: '不是通用编程语言，而是一整套数据处理与统计的系统。',
  teacherNote: 'SAS 的核心是<strong>DATA 步 + PROC 步</strong>：DATA 步逐行处理数据，PROC 步做统计与报表。它的护城河不是语法，而是验证过的统计过程与监管认可。',
  useCases: ['临床试验统计分析', '银行风控建模', '政府统计与普查', '监管报表'],
  official: [
    { label: 'SAS 文档', url: 'https://documentation.sas.com/', note: '官方全量文档' },
    { label: 'SAS 学术版', url: 'https://www.sas.com/en_us/software/on-demand-for-academics.html', note: '免费学习环境' }
  ],
  video: [
    { label: 'SAS 用户社区', url: 'https://communities.sas.com/', note: '问答与示例' }
  ],
  curriculum: [
    {
      no: '01', title: '数据步与过程步', goal: 'DATA 步、PROC、宏',
      lessons: [
        {
          title: 'DATA 步：逐行处理', meta: '100 MIN',
          points: [
            'DATA 步按行循环，PDV（程序数据向量）保存当前行',
            'SET 读入数据集，OUTPUT 写出',
            'IF / WHERE 的区别：IF 在 PDV 上筛选，WHERE 在读入前筛选',
            'RETAIN 让变量跨行保留'
          ],
          code: { lang: 'sas', src: 'data work.orders;\n    input id amount dept $;\n    datalines;\n1 120 sales\n2 80  tech\n3 200 sales\n4 50  tech\n;\nrun;\n\ndata work.summary;\n    set work.orders;\n    by dept;\n    if first.dept then total = 0;\n    total + amount;\n    if last.dept then output;\nrun;' },
          pitfall: '忘记 BY 排序，FIRST./LAST. 会给出错误结果。先 PROC SORT。',
          homework: '用 DATA 步按部门累计金额，只输出每部门最后一行。',
          ref: { label: 'DATA 步', url: 'https://documentation.sas.com/doc/en/pgmsascdc/9.4_3.5/leddsupdateproc/n1p2s0k3h1v2n1q6v3k8j7f4q2m5.htm' }
        },
        {
          title: 'PROC 步：统计与报表', meta: '100 MIN',
          points: [
            'PROC MEANS / FREQ / SUMMARY 做描述统计',
            'PROC SQL 用 SQL 语法操作数据集',
            'PROC REPORT 输出可交付报表',
            'ODS 控制输出格式（HTML / PDF / RTF）'
          ],
          code: { lang: 'sas', src: 'proc means data=work.orders n sum mean maxdec=2;\n    class dept;\n    var amount;\nrun;\n\nproc sql;\n    select dept,\n           count(*) as cnt,\n           sum(amount) as total\n    from work.orders\n    group by dept\n    order by total desc;\nquit;' },
          pitfall: 'PROC 默认输出到 listing，找不到结果时先看 ODS destination 是否被关掉。',
          homework: '用 PROC SQL 与 PROC MEANS 分别算同一组指标，核对结果一致。',
          ref: { label: 'PROC SQL', url: 'https://documentation.sas.com/doc/en/pgmsascdc/9.4_3.5/proc/n1p2s0k3h1v2n1q6v3k8j7f4q2m5.htm' }
        },
        {
          title: '宏与可复用程序', meta: '90 MIN',
          points: [
            '%macro / %mend 定义宏，%let 定义宏变量',
            '宏在编译期展开，不是运行时函数',
            '%do 循环生成重复代码块',
            '参数校验与默认值决定宏的健壮性'
          ],
          code: { lang: 'sas', src: '%macro report(dept=, out=);\n    %if %length(&dept) = 0 %then %do;\n        %put ERROR: dept 不能为空;\n        %return;\n    %end;\n\n    proc sql;\n        create table &out as\n        select * from work.orders\n        where dept = "&dept";\n    quit;\n%mend report;\n\n%report(dept=sales, out=work.sales_only);' },
          pitfall: '宏变量在引号里的展开规则不同，单引号不解析宏，双引号才解析。',
          homework: '写一个宏：按部门生成独立数据集，并输出行数日志。',
          ref: { label: '宏语言', url: 'https://documentation.sas.com/doc/en/pgmsascdc/9.4_3.5/mcrolref/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'CDISC 标准', desc: 'SDTM / ADaM 数据结构，临床试验提交的通用语言。' },
    { tag: '领域扩展', title: 'SAS 与 R / Python', desc: '同一份分析在三种工具里的表达差异与迁移成本。' }
  ],
  projects: [
    { level: 'L1', title: '销售日报生成', desc: '数据步清洗 + PROC 汇总 + ODS 导出。', weeks: '1 周', stack: 'SAS 9.4' },
    { level: 'L2', title: '临床试验统计分析', desc: '人群划分 + 描述统计 + 表格输出。', weeks: '3 周', stack: 'SAS' }
  ],
  ecosystem: [
    { name: 'BASE SAS', desc: '数据处理与报表核心' },
    { name: 'SAS Viya', desc: '云原生分析与机器学习平台' },
    { name: 'CAS', desc: '内存分布式计算引擎' }
  ]
});

window.LANGS.push({
  id: 'tcl',
  name: 'Tcl',
  cn: 'EDA 与自动化胶水',
  cats: ['scripting', 'systems'],
  tags: ['EDA', '自动化', '嵌入式', 'Tk'],
  difficulty: 2,
  depth: 'core',
  version: 'Tcl 8.6 / 9.0',
  year: 1988,
  typing: '动态（一切皆字符串）',
  paradigm: '命令式 / 元编程',
  positioning: '芯片设计工具链的通用脚本语言，也是 Tk 图形界面的载体',
  blurb: '所有东西都是字符串，所有命令都能被替换。简单到极致，也灵活到极致。',
  teacherNote: 'Tcl 的思维门槛是<strong>「一切都是命令 + 字符串替换」</strong>：方括号做命令替换，$ 做变量替换，花括号阻止替换。掌握这三件事，读 EDA 脚本就不再是天书。',
  useCases: ['芯片设计流程脚本（Synopsys / Cadence）', '网络设备自动化（Expect）', 'Tk 桌面小工具', '测试自动化'],
  official: [
    { label: 'Tcl 官方文档', url: 'https://www.tcl.tk/man/tcl8.6/', note: '命令参考' },
    { label: 'Tcl 教程', url: 'https://www.tcl.tk/man/tcl8.6/TclCmd/contents.htm', note: '官方命令索引' }
  ],
  video: [
    { label: 'Tcl 社区会议', url: 'https://www.tcl.tk/community/', note: '英文' }
  ],
  curriculum: [
    {
      no: '01', title: '替换规则与脚本', goal: '变量替换、命令替换、proc',
      lessons: [
        {
          title: '三种替换与引用', meta: '90 MIN',
          points: [
            '$var 做变量替换，[cmd] 做命令替换',
            '花括号 {} 阻止一切替换，双引号只阻止分词',
            '每个命令的第一个词是命令名，其余是参数',
            'list 与 string 是处理数据的两个基本命令'
          ],
          code: { lang: 'tcl', src: 'set name "world"\nset greeting "hello, $name"\nset literal {hello, $name}\nset computed "sum = [expr {2 + 3}]"\n\nputs $greeting\nputs $literal\nputs $computed\nputs [string length $greeting]' },
          pitfall: '在需要字面量的地方用了双引号，变量被提前展开，脚本行为完全改变。',
          homework: '写一个脚本，读入两个参数并输出它们的和、拼接结果与长度。',
          ref: { label: 'Tcl 语法', url: 'https://www.tcl.tk/man/tcl8.6/TclCmd/Tcl.htm' }
        },
        {
          title: 'proc、作用域与 upvar', meta: '100 MIN',
          points: [
            'proc 定义过程，参数默认按值传递',
            'upvar 按引用访问调用方变量',
            'global 访问全局变量，尽量少用',
            'return 可带选项控制返回码'
          ],
          code: { lang: 'tcl', src: 'proc bump {varName} {\n    upvar 1 $varName v\n    incr v\n}\n\nproc stats {nums} {\n    set total 0\n    foreach n $nums { incr total $n }\n    return [list count [llength $nums] sum $total]\n}\n\nset counter 0\nbump counter\nputs "counter=$counter"\nputs [stats {3 1 4 1 5}]' },
          pitfall: 'proc 里直接改同名全局变量，改的是局部副本。必须 global 或 upvar。',
          homework: '实现一个过程：接收列表，返回最大值、最小值与平均值。',
          ref: { label: 'proc', url: 'https://www.tcl.tk/man/tcl8.6/TclCmd/proc.htm' }
        },
        {
          title: 'Expect 与 EDA 流程脚本', meta: '100 MIN',
          points: [
            'Expect 用 spawn / expect / send 驱动交互式程序',
            'EDA 流程通常是「生成脚本 → 调用工具 → 解析报告」',
            'catch 捕获错误，errorInfo 提供堆栈',
            '用 exec 调外部命令时注意参数转义'
          ],
          code: { lang: 'tcl', src: 'if {[catch {\n    set fh [open "report.rpt" r]\n    set data [read $fh]\n    close $fh\n\n    foreach line [split $data "\\n"] {\n        if {[string match "*VIOLATED*" $line]} {\n            puts "找到违例: $line"\n        }\n    }\n} err]} {\n    puts "处理失败: $err"\n}' },
          pitfall: 'exec 拼接字符串传参，路径里有空格就断。用列表形式传参。',
          homework: '写一个脚本：扫描报告目录，统计含 ERROR 的行数并按文件输出。',
          ref: { label: 'catch', url: 'https://www.tcl.tk/man/tcl8.6/TclCmd/catch.htm' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '技能扩展', title: 'Tk 界面', desc: 'pack / grid 布局与事件绑定，做内部小工具。' },
    { tag: '领域扩展', title: 'EDA 流程集成', desc: 'Synopsys Design Compiler、Cadence Innovus 的脚本接口。' }
  ],
  projects: [
    { level: 'L1', title: '报告巡检脚本', desc: '递归扫描 + 规则匹配 + 汇总输出。', weeks: '1 周', stack: 'Tcl 8.6' },
    { level: 'L2', title: '自动化登录与采集', desc: 'Expect 交互 + 超时处理 + 结果落盘。', weeks: '1 周', stack: 'Expect' }
  ],
  ecosystem: [
    { name: 'Expect', desc: '交互式程序自动化' },
    { name: 'Tk', desc: '跨平台 GUI 工具包' },
    { name: 'Tcllib', desc: '标准库集合' }
  ]
});

/* 语言课程数据 · 第七部分：补充语言（Perl / Erlang / Pascal / VBA / Ada / Crystal / Prolog / Scheme） */
window.LANGS = window.LANGS || [];

window.LANGS.push({
  id: 'perl',
  name: 'Perl',
  cn: '文本处理老兵',
  cats: ['scripting', 'backend'],
  tags: ['文本处理', '运维', '正则'],
  difficulty: 2,
  depth: 'core',
  version: '5.40',
  year: 1987,
  typing: '动态弱类型（可选 strict）',
  paradigm: '多范式（过程式 / 面向对象）',
  positioning: '日志、文本与胶水脚本的老牌工具，正则表达式的源头之一',
  blurb: '一行能写完别人十行的事。代价是三个月后你自己也读不懂那一行。',
  teacherNote: 'Perl 的正确打开方式是「短、专、可读」：<strong>始终 use strict; use warnings;</strong>，把复杂逻辑拆成子程序，把正则写成分行注释的形式。它不是过时语言，而是被误用的语言。',
  useCases: ['日志清洗与统计', '系统运维脚本', '遗留系统维护', '文本格式转换'],
  official: [
    { label: 'Perl 官方文档', url: 'https://perldoc.perl.org/', note: 'perldoc 全量' },
    { label: 'Modern Perl', url: 'https://modernperlbooks.com/books/modern_perl_2016/', note: '免费在线' }
  ],
  video: [
    { label: 'Perl 官方会议演讲', url: 'https://www.youtube.com/results?search_query=perl+conference', note: '英文' }
  ],
  curriculum: [
    {
      no: '01', title: '语言核心', goal: '标量、上下文、正则与哈希',
      lessons: [
        {
          title: '标量、上下文与 strict', meta: '90 MIN',
          points: [
            'sigil 决定类型：$ 标量、@ 数组、% 哈希',
            '同一个表达式在标量上下文与列表上下文结果不同',
            'use strict; use warnings; 是生产代码的底线',
            'my 声明词法变量，our 声明包变量'
          ],
          code: { lang: 'perl', src: 'use strict;\nuse warnings;\n\nmy @nums = (1, 2, 3, 4);\nmy $count = @nums;        # 标量上下文：4\nmy @copy  = @nums;        # 列表上下文：完整拷贝\n\nprint "count=$count\\n";' },
          pitfall: '不用 strict 时，拼错变量名会静默创建新变量，bug 极难发现。',
          homework: '写一个脚本，读入一段文本，统计行数、单词数与最长行。',
          ref: { label: 'perlsyn', url: 'https://perldoc.perl.org/perlsyn' }
        },
        {
          title: '正则与文本处理', meta: '120 MIN',
          points: [
            'm// 匹配，s/// 替换，tr/// 字符转换',
            '/x 修饰符允许正则内换行与注释',
            '捕获组用 $1 $2，命名捕获用 (?<name>)',
            '贪婪匹配加 ? 变非贪婪'
          ],
          code: { lang: 'perl', src: 'use strict;\nuse warnings;\n\nmy $line = q{2024-03-01 12:00:01 ERROR db timeout 30s};\n\nif ($line =~ m{\n    ^(?<date>\\d{4}-\\d{2}-\\d{2})   # 日期\n    \\s+ (?<time>\\S+)               # 时间\n    \\s+ (?<level>\\w+)              # 级别\n    \\s+ (?<msg>.+)$                # 消息\n}x) {\n    print "level=$+{level} msg=$+{msg}\\n";\n}' },
          pitfall: '用正则解析 HTML 或 JSON。结构化格式用解析器，正则只处理行级文本。',
          homework: '从 Nginx 访问日志中提取状态码非 200 的请求，按小时聚合。',
          ref: { label: 'perlre', url: 'https://perldoc.perl.org/perlre' }
        },
        {
          title: '哈希、引用与数据结构', meta: '90 MIN',
          points: [
            '%h 是哈希，values/keys 返回列表',
            '引用用 \\ 创建，解引用用 ${} @{} %{}',
            '复杂结构是嵌套引用，不是多维数组',
            'Data::Dumper 是排障第一工具'
          ],
          code: { lang: 'perl', src: 'use strict;\nuse warnings;\nuse Data::Dumper;\n\nmy %stat = (\n    ok    => 120,\n    fail  => 8,\n    users => [qw(alice bob)],\n);\n\nfor my $k (sort keys %stat) {\n    my $v = ref $stat{$k} ? scalar @{ $stat{$k} } : $stat{$k};\n    print "$k => $v\\n";\n}' },
          pitfall: '把哈希当列表用，或忘记引用解引用，得到的是地址字符串。',
          homework: '把一份 CSV 聚合成「用户 → 订单列表」的嵌套哈希并输出 JSON。',
          ref: { label: 'perldsc', url: 'https://perldoc.perl.org/perldsc' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '技能扩展', title: '一行流的边界', desc: '什么时候该用 perl -ne，什么时候必须写成模块。' },
    { tag: '领域扩展', title: '遗留系统维护', desc: '读 2000 年代 CGI 代码的生存指南。' }
  ],
  projects: [
    { level: 'L1', title: '日志聚合器', desc: '正则解析 + 哈希统计 + 报表输出。', weeks: '1 周', stack: 'core' },
    { level: 'L2', title: '批量重命名工具', desc: 'dry-run、备份、冲突检测。', weeks: '1 周', stack: 'File::Find' }
  ],
  ecosystem: [
    { name: 'CPAN', desc: '最早的大型语言包仓库' },
    { name: 'Mojolicious', desc: '现代 Web 框架，内置非阻塞 IO' },
    { name: 'DBI', desc: '数据库访问的标准接口' }
  ]
});

window.LANGS.push({
  id: 'erlang',
  name: 'Erlang',
  cn: '电信级并发',
  cats: ['backend', 'functional', 'systems'],
  tags: ['并发', '容错', '分布式', 'BEAM'],
  difficulty: 4,
  depth: 'core',
  version: 'OTP 27',
  year: 1986,
  typing: '动态强类型',
  paradigm: '函数式 / 并发导向',
  positioning: '软实时、高可用分布式系统的原型语言，九个九可用性的代名词',
  blurb: '进程廉价到可以一个连接开一个，崩溃被当成常态而不是事故。',
  teacherNote: 'Erlang 的难点不在语法，在<strong>思维切换</strong>：没有可变状态，没有循环，靠递归与消息。学它真正的收益是理解「让它崩溃、让监督树重启」这套容错模型。',
  useCases: ['即时通讯与网关', '电信与软实时系统', '分布式数据库（Riak / CouchDB）', '高可用消息中间件'],
  official: [
    { label: 'Erlang 官方文档', url: 'https://www.erlang.org/docs', note: '含 OTP 设计原则' },
    { label: 'Learn You Some Erlang', url: 'https://learnyousomeerlang.com/', note: '免费在线书' }
  ],
  video: [
    { label: 'Erlang Solutions 演讲', url: 'https://www.youtube.com/@ErlangSolutions', note: '英文 · 案例' }
  ],
  curriculum: [
    {
      no: '01', title: '并发与容错', goal: '进程、消息、监督树',
      lessons: [
        {
          title: '进程与消息传递', meta: '120 MIN',
          points: [
            'spawn 创建进程，! 发送消息，receive 接收',
            '进程之间不共享内存，只靠消息',
            '进程崩溃不影响其他进程，除非有链接',
            '邮箱无界，消费不及时会堆积'
          ],
          code: { lang: 'erlang', src: '-module(counter).\n-export([start/0, add/2, get/1]).\n\nstart() -> spawn(fun() -> loop(0) end).\n\nadd(Pid, N) -> Pid ! {add, N, self()},\n              receive {ok, V} -> V end.\n\nget(Pid) -> Pid ! {get, self()},\n            receive {ok, V} -> V end.\n\nloop(Sum) ->\n    receive\n        {add, N, From} -> From ! {ok, Sum + N}, loop(Sum + N);\n        {get, From}    -> From ! {ok, Sum}, loop(Sum)\n    end.' },
          pitfall: '在 receive 里不写超时，进程可能永远挂住。加 after 分支。',
          homework: '实现一个键值存储进程，支持 put/get/delete 并返回确认。',
          ref: { label: '进程', url: 'https://www.erlang.org/doc/reference_manual/processes.html' }
        },
        {
          title: '模式匹配与递归', meta: '120 MIN',
          points: [
            '= 是匹配而非赋值，未绑定变量会被绑定',
            '函数子句按顺序匹配，守卫条件用 when',
            '没有循环，用递归与累加器',
            '列表操作常用 [H|T] 分解'
          ],
          code: { lang: 'erlang', src: '-module(listx).\n-export([sum/1, max/1]).\n\nsum([]) -> 0;\nsum([H | T]) -> H + sum(T).\n\nmax([H | T]) -> max(T, H).\n\nmax([], Acc) -> Acc;\nmax([H | T], Acc) when H > Acc -> max(T, H);\nmax([_ | T], Acc) -> max(T, Acc).' },
          pitfall: '递归不写终止条件，或累加器参数顺序搞反，导致无限递归。',
          homework: '用尾递归实现列表反转与去重，比较内存占用。',
          ref: { label: '函数与模式匹配', url: 'https://www.erlang.org/doc/reference_manual/functions.html' }
        },
        {
          title: 'OTP 与监督树', meta: '150 MIN',
          points: [
            'gen_server 封装状态与消息协议',
            'supervisor 按策略重启子进程',
            'one_for_one / one_for_all 决定故障传播',
            '让进程崩溃，而不是吞掉异常'
          ],
          code: { lang: 'erlang', src: '-module(kv_server).\n-behaviour(gen_server).\n-export([start_link/0, put/2, get/1]).\n-export([init/1, handle_call/3, handle_cast/2]).\n\nstart_link() -> gen_server:start_link({local, ?MODULE}, ?MODULE, [], []).\nput(K, V) -> gen_server:call(?MODULE, {put, K, V}).\nget(K) -> gen_server:call(?MODULE, {get, K}).\n\ninit([]) -> {ok, #{}}.\n\nhandle_call({put, K, V}, _From, State) ->\n    {reply, ok, State#{K => V}};\nhandle_call({get, K}, _From, State) ->\n    {reply, maps:get(K, State, undefined), State}.\n\nhandle_cast(_Msg, State) -> {noreply, State}.' },
          pitfall: '在 handle_call 里做慢操作，会把整个 gen_server 串行阻塞。',
          homework: '给 kv_server 加一个监督者，故意让它崩溃，观察重启策略。',
          ref: { label: 'OTP 设计原则', url: 'https://www.erlang.org/doc/design_principles/des_princ.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '分布式节点', desc: 'cookie、节点发现、net_kernel 与分区容忍。' },
    { tag: '领域扩展', title: 'Elixir 与 Phoenix', desc: '同一虚拟机上更友好的语法与生态。' }
  ],
  projects: [
    { level: 'L1', title: '聊天室服务', desc: '进程注册、广播、断线清理。', weeks: '2 周', stack: 'OTP' },
    { level: 'L2', title: '带监督树的 KV 服务', desc: '持久化 + 限流 + 优雅关闭。', weeks: '3 周', stack: 'gen_server' }
  ],
  ecosystem: [
    { name: 'OTP', desc: '框架、监督树与热更新的标准库' },
    { name: 'Cowboy', desc: '轻量 HTTP 服务器' },
    { name: 'Mnesia', desc: '内置分布式数据库' }
  ]
});

window.LANGS.push({
  id: 'pascal',
  name: 'Pascal',
  cn: '结构化编程的教科书',
  cats: ['systems', 'backend'],
  tags: ['Delphi', '桌面应用', '教学'],
  difficulty: 1,
  depth: 'core',
  version: 'Free Pascal 3.2 / Delphi 12',
  year: 1970,
  typing: '静态强类型',
  paradigm: '过程式 / 面向对象（Object Pascal）',
  positioning: '结构化编程的教学范本，Delphi 至今仍在桌面与工业软件里服役',
  blurb: '语法近乎刻板，却把「程序 = 数据结构 + 算法」讲得最清楚。',
  teacherNote: 'Pascal 的价值有两层：作为<strong>第一门语言</strong>，它强迫你声明类型、写清晰的控制结构；作为<strong>Delphi</strong>，它能做出真正交付给客户的 Windows 桌面软件。别把它当考古。',
  useCases: ['Windows 桌面应用（Delphi）', '工业控制与上位机', '教学与算法入门', '遗留系统维护'],
  official: [
    { label: 'Free Pascal 文档', url: 'https://www.freepascal.org/docs.html', note: '开源编译器' },
    { label: 'Delphi 文档', url: 'https://docwiki.embarcadero.com/RADStudio/en/Main_Page', note: '商业 IDE' }
  ],
  video: [
    { label: 'Delphi 官方频道', url: 'https://www.youtube.com/@Delphi', note: '英文 · 实战' }
  ],
  curriculum: [
    {
      no: '01', title: '结构化基础', goal: '类型、记录、指针与对象',
      lessons: [
        {
          title: '强类型、子界与记录', meta: '90 MIN',
          points: [
            '类型声明先行，编译期检查严格',
            '子界类型把取值范围写进类型',
            'record 是值类型，赋值即复制',
            'const 与 var 参数决定是否复制'
          ],
          code: { lang: 'pascal', src: 'program Demo;\n{$mode objfpc}{$H+}\n\ntype\n  TScore = 0..100;\n  TStudent = record\n    Name: string[32];\n    Score: TScore;\n  end;\n\nvar\n  s: TStudent;\nbegin\n  s.Name := \'Lin\'; s.Score := 88;\n  WriteLn(s.Name, \': \', s.Score);\nend.' },
          pitfall: '把 record 当引用传给过程，修改不会回写。需要 var 参数。',
          homework: '定义学生记录与数组，写一个按分数排序的过程。',
          ref: { label: 'Free Pascal 参考', url: 'https://www.freepascal.org/docs-html/ref/ref.html' }
        },
        {
          title: '指针与动态内存', meta: '90 MIN',
          points: [
            'pointer 与 ^T 类型指针',
            'New / Dispose 管理堆内存',
            'nil 判断是必须的',
            '链表是理解指针的经典练习'
          ],
          code: { lang: 'pascal', src: 'type\n  PNode = ^TNode;\n  TNode = record\n    Value: Integer;\n    Next: PNode;\n  end;\n\nvar head: PNode;\nbegin\n  New(head);\n  head^.Value := 1;\n  head^.Next := nil;\n  Dispose(head);\nend.' },
          pitfall: 'Dispose 后继续访问，得到悬空指针；顺序表比链表更少出错。',
          homework: '实现单链表的插入、删除与遍历。',
          ref: { label: '指针', url: 'https://www.freepascal.org/docs-html/ref/refse15.html' }
        },
        {
          title: 'Object Pascal 与 Delphi 窗体', meta: '120 MIN',
          points: [
            'class 支持继承、虚方法与属性',
            'published 属性会出现在对象检查器',
            'VCL 事件驱动，窗体即对象',
            'try..finally 保证资源释放'
          ],
          code: { lang: 'pascal', src: 'type\n  TGreeter = class\n  private\n    FName: string;\n  public\n    constructor Create(const AName: string);\n    function Hello: string; virtual;\n  end;\n\nconstructor TGreeter.Create(const AName: string);\nbegin\n  FName := AName;\nend;\n\nfunction TGreeter.Hello: string;\nbegin\n  Result := \'Hello, \' + FName;\nend;' },
          pitfall: '忘记 inherited 调用父类构造，父类字段未初始化。',
          homework: '用 Delphi 或 Lazarus 做一个带输入框与按钮的小工具。',
          ref: { label: 'Object Pascal', url: 'https://www.freepascal.org/docs-html/ref/refse20.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '技能扩展', title: 'Lazarus 跨平台', desc: '一套源码编译到 Windows / Linux / macOS。' },
    { tag: '领域扩展', title: '工业上位机', desc: '串口通信、Modbus、实时曲线。' }
  ],
  projects: [
    { level: 'L1', title: '成绩管理工具', desc: '记录数组 + 排序 + 文件读写。', weeks: '1 周', stack: 'FPC' },
    { level: 'L2', title: '串口调试助手', desc: '收发、十六进制显示、日志落盘。', weeks: '2 周', stack: 'Lazarus' }
  ],
  ecosystem: [
    { name: 'Lazarus', desc: '开源 Delphi 兼容 IDE' },
    { name: 'VCL / FMX', desc: 'Windows 与跨平台 UI 框架' },
    { name: 'Synapse', desc: '轻量网络库' }
  ]
});

window.LANGS.push({
  id: 'vba',
  name: 'VBA',
  cn: '办公自动化',
  cats: ['scripting', 'data'],
  tags: ['Excel', 'Office', '自动化'],
  difficulty: 1,
  depth: 'core',
  version: 'Office 365 / VBA 7.1',
  year: 1993,
  typing: '动态（可 Option Explicit）',
  paradigm: '过程式 / 面向对象（Office 对象模型）',
  positioning: 'Excel 与 Office 生态里最直接的自动化工具，财务与运营的通用技能',
  blurb: '不优雅，但能在一个下午把三小时的手工活变成一次点击。',
  teacherNote: 'VBA 的关键不是语法，是<strong>对象模型</strong>：Application → Workbook → Worksheet → Range。学会用录制宏找对象名，再用 Option Explicit 和错误处理把脚本变成可维护的工具。',
  useCases: ['Excel 报表自动化', '批量文件处理', 'Word / Outlook 自动化', '老旧业务流程改造'],
  official: [
    { label: 'VBA 语言参考', url: 'https://learn.microsoft.com/office/vba/api/overview/', note: '官方对象模型' },
    { label: 'Excel VBA 入门', url: 'https://learn.microsoft.com/office/vba/excel/concepts/', note: '官方教程' }
  ],
  video: [
    { label: 'Microsoft 365 开发频道', url: 'https://www.youtube.com/@Microsoft365Dev', note: '英文' }
  ],
  curriculum: [
    {
      no: '01', title: '对象模型与自动化', goal: 'Range、循环、错误处理',
      lessons: [
        {
          title: '对象模型与 Range', meta: '90 MIN',
          points: [
            'Application 是根对象，向下是 Workbook / Worksheet / Range',
            '避免 Select 与 Activate，直接操作对象更快',
            'UsedRange 可能包含历史空行，注意清理',
            'With 语句减少重复引用'
          ],
          code: { lang: 'vb', src: 'Option Explicit\n\nSub SumColumn()\n    Dim ws As Worksheet\n    Dim lastRow As Long\n    Dim total As Double\n\n    Set ws = ThisWorkbook.Worksheets("Data")\n    lastRow = ws.Cells(ws.Rows.Count, "B").End(xlUp).Row\n\n    With ws.Range("B2:B" & lastRow)\n        total = Application.WorksheetFunction.Sum(.Value)\n    End With\n\n    ws.Range("E1").Value = total\nEnd Sub' },
          pitfall: '用 Select 逐行操作，几千行就会卡到不可用。批量读写数组。',
          homework: '写一个宏：按条件筛选数据并复制到新工作表。',
          ref: { label: 'Range 对象', url: 'https://learn.microsoft.com/office/vba/api/excel.range(object)' }
        },
        {
          title: '循环、数组与字典', meta: '100 MIN',
          points: [
            'For Each 遍历集合，For i 遍历区间',
            'Variant 数组批量读写比单元格快一个数量级',
            'Scripting.Dictionary 做去重与分组',
            'ReDim Preserve 只能扩最后一维'
          ],
          code: { lang: 'vb', src: 'Option Explicit\n\nSub GroupByDept()\n    Dim dict As Object\n    Set dict = CreateObject("Scripting.Dictionary")\n\n    Dim ws As Worksheet, arr As Variant, i As Long\n    Set ws = ThisWorkbook.Worksheets("Data")\n    arr = ws.Range("A2:C" & ws.Cells(ws.Rows.Count, 1).End(xlUp).Row).Value\n\n    For i = 1 To UBound(arr, 1)\n        Dim key As String\n        key = CStr(arr(i, 1))\n        If Not dict.Exists(key) Then dict.Add key, 0\n        dict(key) = dict(key) + CDbl(arr(i, 3))\n    Next i\n\n    Dim k As Variant, r As Long: r = 2\n    For Each k In dict.Keys\n        ws.Cells(r, 5).Value = k\n        ws.Cells(r, 6).Value = dict(k)\n        r = r + 1\n    Next k\nEnd Sub' },
          pitfall: '在循环里反复读写单元格，性能会差几十倍。先读进数组再算。',
          homework: '用字典实现按部门汇总，并输出到新表。',
          ref: { label: '数组', url: 'https://learn.microsoft.com/office/vba/language/concepts/getting-started/using-arrays' }
        },
        {
          title: '错误处理与可维护性', meta: '90 MIN',
          points: [
            'On Error GoTo 是 VBA 的错误处理方式',
            '出错后必须 Resume 或显式退出，否则死循环',
            '把配置（路径、表名）放到常量或配置表',
            '给入口过程加进度提示与耗时日志'
          ],
          code: { lang: 'vb', src: 'Option Explicit\n\nPublic Sub RunReport()\n    On Error GoTo Fail\n\n    Dim t As Double: t = Timer\n    Application.ScreenUpdating = False\n\n    BuildReport\n\n    Debug.Print "done in " & Format(Timer - t, "0.0") & "s"\nCleanup:\n    Application.ScreenUpdating = True\n    Exit Sub\nFail:\n    MsgBox "第 " & Erl & " 行出错: " & Err.Description, vbCritical\n    Resume Cleanup\nEnd Sub' },
          pitfall: '没有 Cleanup 分支，出错后 ScreenUpdating 一直为 False，界面像卡死。',
          homework: '给现有宏加上错误处理、计时与配置区。',
          ref: { label: '错误处理', url: 'https://learn.microsoft.com/office/vba/language/reference/user-interface-help/on-error-statement' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '技能扩展', title: 'Power Query 替代方案', desc: '什么时候该用 PQ 而不是写宏。' },
    { tag: '领域扩展', title: 'Office 脚本与 JS', desc: 'Excel 网页版的 TypeScript 自动化。' }
  ],
  projects: [
    { level: 'L1', title: '月度报表生成器', desc: '多表汇总 + 图表 + 导出 PDF。', weeks: '1 周', stack: 'Excel' },
    { level: 'L2', title: '批量文件整理', desc: '遍历目录、重命名、归档、日志。', weeks: '1 周', stack: 'FileSystemObject' }
  ],
  ecosystem: [
    { name: 'Scripting Runtime', desc: '字典与文件系统对象' },
    { name: 'Power Query', desc: '现代数据清洗，优先考虑' },
    { name: 'Office Scripts', desc: '网页版 Excel 的自动化方案' }
  ]
});

window.LANGS.push({
  id: 'ada',
  name: 'Ada',
  cn: '高可靠系统',
  cats: ['systems'],
  tags: ['嵌入式', '航空', '实时', '安全关键'],
  difficulty: 4,
  depth: 'core',
  version: 'Ada 2022',
  year: 1980,
  typing: '静态强类型（极严格）',
  paradigm: '多范式（过程式 / 面向对象 / 并发）',
  positioning: '航空、铁路、医疗等安全关键系统的语言，编译期检查做到极致',
  blurb: '把「不可能出错」写进类型系统：范围、精度、单位都能被编译器检查。',
  teacherNote: 'Ada 的教学价值在于<strong>契约式设计</strong>：子类型约束、前置后置条件、任务与会合。它让你重新思考「什么样的错误应该根本编译不过」。',
  useCases: ['航空与航天飞控', '轨道交通信号', '医疗设备', '国防与实时系统'],
  official: [
    { label: 'Ada 参考手册', url: 'https://www.adaic.org/resources/add_content/standards/22rm/html/RM-TTL.html', note: 'Ada 2022' },
    { label: 'AdaCore 教程', url: 'https://learn.adacore.com/', note: '交互式课程' }
  ],
  video: [
    { label: 'AdaCore 频道', url: 'https://www.youtube.com/@AdaCore', note: '英文 · 形式化验证' }
  ],
  curriculum: [
    {
      no: '01', title: '类型、任务与契约', goal: '用类型消灭错误',
      lessons: [
        {
          title: '强类型与子类型约束', meta: '100 MIN',
          points: [
            '不同类型即使底层相同也不能混用',
            'subtype 加范围约束，赋值时检查',
            '定长与变长数组的声明方式不同',
            '记录可带判别式（discriminant）'
          ],
          code: { lang: 'ada', src: 'with Ada.Text_IO; use Ada.Text_IO;\n\nprocedure Demo is\n   subtype Percent is Integer range 0 .. 100;\n   Score : Percent := 88;\nbegin\n   Score := Score + 1;\n   Put_Line ("score =" & Integer\'Image (Score));\nend Demo;' },
          pitfall: '用 Integer 表示一切数值，最终在运行时才发现越界。让类型承担约束。',
          homework: '为一个物理量定义带范围与单位的类型，并写出越界测试。',
          ref: { label: '类型与子类型', url: 'https://learn.adacore.com/courses/intro-to-ada/chapters/strongly_typed_language.html' }
        },
        {
          title: '任务与保护对象', meta: '120 MIN',
          points: [
            'task 是语言级并发单元',
            'rendezvous 用 accept 做同步',
            'protected 对象提供互斥访问',
            '任务终止与异常要显式处理'
          ],
          code: { lang: 'ada', src: 'with Ada.Text_IO; use Ada.Text_IO;\n\nprocedure Tasks_Demo is\n   task Worker is\n      entry Start (N : Integer);\n   end Worker;\n\n   task body Worker is\n      Count : Integer;\n   begin\n      accept Start (N : Integer) do\n         Count := N;\n      end Start;\n      for I in 1 .. Count loop\n         Put_Line ("tick" & Integer\'Image (I));\n      end loop;\n   end Worker;\nbegin\n   Worker.Start (3);\nend Tasks_Demo;' },
          pitfall: '多个任务共享变量却不加保护，产生竞态。用 protected 封装状态。',
          homework: '用 protected 对象实现一个线程安全的计数器。',
          ref: { label: '任务', url: 'https://learn.adacore.com/courses/intro-to-ada/chapters/tasking.html' }
        },
        {
          title: '契约与 SPARK 形式化', meta: '110 MIN',
          points: [
            'Pre / Post 用 aspect 声明契约',
            'SPARK 子集可静态证明无运行时错误',
            'Ghost 代码只参与验证不参与执行',
            '证明通不过，往往是设计问题而非工具问题'
          ],
          code: { lang: 'ada', src: 'package Math_Utils with SPARK_Mode is\n   function Divide (A, B : Integer) return Integer\n     with Pre  => B /= 0,\n          Post => Divide\'Result = A / B;\nend Math_Utils;\n\npackage body Math_Utils with SPARK_Mode is\n   function Divide (A, B : Integer) return Integer is\n   begin\n      return A / B;\n   end Divide;\nend Math_Utils;' },
          pitfall: '契约写得比实现还复杂，维护成本超过收益。只写真正的不变量。',
          homework: '给三个函数补上前置/后置条件，用 gnatprove 跑一次证明。',
          ref: { label: 'SPARK 入门', url: 'https://learn.adacore.com/courses/intro-to-spark/index.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'DO-178C 与认证', desc: '航空软件认证里，语言子集为什么重要。' },
    { tag: '领域扩展', title: 'Ravenscar 剖面', desc: '实时系统的受限任务模型。' }
  ],
  projects: [
    { level: 'L1', title: '传感器采样器', desc: '周期任务 + 环形缓冲 + 越界告警。', weeks: '2 周', stack: 'Ada 2022' },
    { level: 'L2', title: '带契约的调度器', desc: '优先级 + 保护对象 + SPARK 证明。', weeks: '3 周', stack: 'SPARK' }
  ],
  ecosystem: [
    { name: 'GNAT', desc: '官方开源编译器' },
    { name: 'SPARK', desc: '可形式化验证的子集' },
    { name: 'Alire', desc: 'Ada 包管理器' }
  ]
});

window.LANGS.push({
  id: 'crystal',
  name: 'Crystal',
  cn: '像 Ruby，跑得像 C',
  cats: ['backend', 'systems'],
  tags: ['编译型', 'Ruby 语法', '并发'],
  difficulty: 3,
  depth: 'core',
  version: '1.15',
  year: 2014,
  typing: '静态（全局类型推断）',
  paradigm: '面向对象 / 函数式',
  positioning: 'Ruby 的写法 + 静态编译 + 轻量并发，适合写高性能服务',
  blurb: '不用写类型标注，编译器却能推断出全部类型，还给你编译期检查。',
  teacherNote: 'Crystal 的卖点是<strong>开发体验接近脚本、运行性能接近编译语言</strong>。要重点理解联合类型与 nil 检查，以及 fiber 的协作式调度——它不是多线程并行。',
  useCases: ['高并发 API 服务', '命令行工具', '数据处理管道', '替代部分 Ruby 服务'],
  official: [
    { label: 'Crystal 文档', url: 'https://crystal-lang.org/reference/', note: '官方参考' },
    { label: 'Crystal 标准库', url: 'https://crystal-lang.org/api/', note: 'API 索引' }
  ],
  video: [
    { label: 'Crystal 官方频道', url: 'https://www.youtube.com/@CrystalLanguage', note: '英文' }
  ],
  curriculum: [
    {
      no: '01', title: '类型推断与并发', goal: '联合类型、宏、fiber',
      lessons: [
        {
          title: '类型推断与联合类型', meta: '100 MIN',
          points: [
            '编译器做全局推断，方法重载按类型分派',
            'nil 是类型的一部分，必须显式处理',
            '联合类型 A | B 用 case 收窄',
            'as? 安全转换，as 断言失败会抛异常'
          ],
          code: { lang: 'crystal', src: 'def greet(name : String?) : String\n  if name\n    "hello, #{name}"\n  else\n    "hello, stranger"\n  end\nend\n\nputs greet("qiao")\nputs greet(nil)\n\nvalue = rand < 0.5 ? 1 : "one"\ncase value\nwhen Int32 then puts "number"\nwhen String then puts "text"\nend' },
          pitfall: '对可能为 nil 的值调用方法，编译期就会报错；这是特性，不是麻烦。',
          homework: '写一个解析函数，返回 Int32 | String 并用 case 处理两种结果。',
          ref: { label: '类型系统', url: 'https://crystal-lang.org/reference/syntax_and_semantics/type_inference.html' }
        },
        {
          title: '宏与编译期计算', meta: '110 MIN',
          points: [
            'macro 在编译期展开，可读 AST',
            '宏适合消除样板，不适合写业务',
            '{{ }} 插值，{% %} 控制流',
            '宏调试用 crystal tool expand'
          ],
          code: { lang: 'crystal', src: 'macro define_getter(name, type)\n  def {{name.id}} : {{type}}\n    @{{name.id}}\n  end\nend\n\nclass User\n  def initialize(@name : String, @age : Int32)\n  end\n\n  define_getter name, String\n  define_getter age, Int32\nend\n\nu = User.new("lin", 28)\nputs u.name, u.age' },
          pitfall: '用宏生成大量隐式方法，IDE 跳转与报错都会变得难以理解。',
          homework: '写一个宏，为类批量生成 to_h 方法。',
          ref: { label: '宏', url: 'https://crystal-lang.org/reference/syntax_and_semantics/macros/index.html' }
        },
        {
          title: 'Fiber 与通道', meta: '100 MIN',
          points: [
            'spawn 创建 fiber，协作式调度',
            'Channel 传递消息，容量决定阻塞行为',
            'select 等待多个通道',
            '阻塞 IO 时运行时自动让出'
          ],
          code: { lang: 'crystal', src: 'ch = Channel(Int32).new(4)\n\nspawn do\n  1.upto(3) { |i| ch.send(i) }\n  ch.close\nend\n\nwhile v = ch.receive?\n  puts "got #{v}"\nend' },
          pitfall: '以为 fiber 是并行。CPU 密集任务仍会占满单核，需要多进程。',
          homework: '用 3 个 fiber 并发抓取页面，主 fiber 聚合结果。',
          ref: { label: '并发', url: 'https://crystal-lang.org/reference/guides/concurrency.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '技能扩展', title: '绑定 C 库', desc: 'lib 声明与指针操作，复用成熟生态。' },
    { tag: '领域扩展', title: 'Lucky 框架', desc: '类型安全的 Web 框架与 ORM。' }
  ],
  projects: [
    { level: 'L1', title: 'CLI 抓取工具', desc: 'HTTP + 解析 + 并发限速。', weeks: '1 周', stack: 'stdlib' },
    { level: 'L2', title: 'JSON API 服务', desc: '路由 + 校验 + 连接池 + 压测。', weeks: '2 周', stack: 'Kemal' }
  ],
  ecosystem: [
    { name: 'Kemal', desc: '轻量 Web 框架' },
    { name: 'Granite', desc: 'ORM' },
    { name: 'Amber', desc: '全栈框架' }
  ]
});

window.LANGS.push({
  id: 'prolog',
  name: 'Prolog',
  cn: '逻辑编程',
  cats: ['data', 'functional'],
  tags: ['逻辑', '推理', '规则引擎'],
  difficulty: 4,
  depth: 'core',
  version: 'SWI-Prolog 9.2',
  year: 1972,
  typing: '无（动态，基于项）',
  paradigm: '逻辑 / 声明式',
  positioning: '用事实与规则描述问题，让引擎替你搜索答案',
  blurb: '你不写「怎么算」，只写「什么算对」，剩下交给回溯。',
  teacherNote: 'Prolog 会重塑你对程序的认知：<strong>程序是关系，不是步骤</strong>。入门难点是递归与回溯的顺序，写不出结果时先想「搜索树长什么样」。',
  useCases: ['规则引擎与专家系统', '自然语言语法分析', '约束求解', '知识图谱推理'],
  official: [
    { label: 'SWI-Prolog 文档', url: 'https://www.swi-prolog.org/pldoc/doc_for?object=manual', note: '官方手册' },
    { label: 'Learn Prolog Now', url: 'https://lpn.swi-prolog.org/', note: '免费教材' }
  ],
  video: [
    { label: 'SWI-Prolog 频道', url: 'https://www.youtube.com/@SWIProlog', note: '英文' }
  ],
  curriculum: [
    {
      no: '01', title: '事实、规则与回溯', goal: '统一、递归、搜索',
      lessons: [
        {
          title: '事实、规则与查询', meta: '90 MIN',
          points: [
            'fact 用 . 结尾，rule 用 :- 表示蕴含',
            '查询用 , 表示与，; 表示或',
            '变量以大写或 _ 开头',
            'Prolog 会穷尽所有解，按 ; 取下一个'
          ],
          code: { lang: 'prolog', src: 'parent(tom, bob).\nparent(bob, ann).\nparent(bob, pat).\n\ngrandparent(X, Z) :- parent(X, Y), parent(Y, Z).\n\n% ?- grandparent(tom, Who).\n% Who = ann ;\n% Who = pat.' },
          pitfall: '把 :- 写成 : 或漏掉句末的点，整条规则不会被加载。',
          homework: '建一个家族事实库，实现 ancestor/2 与 sibling/2。',
          ref: { label: 'SWI 入门', url: 'https://www.swi-prolog.org/pldoc/man?section=quickstart' }
        },
        {
          title: '回溯、统一与截断', meta: '110 MIN',
          points: [
            '统一（unification）是模式匹配的双向版本',
            '回溯会撤销变量绑定，重新尝试其他子句',
            '! 截断提交选择，破坏纯声明性要谨慎',
            'fail 强制回溯，常用于全部失败'
          ],
          code: { lang: 'prolog', src: 'max(X, Y, X) :- X >= Y, !.\nmax(_, Y, Y).\n\n% ?- max(3, 5, M).\n% M = 5.\n\n% 没有截断时两个子句都可能匹配，产生多余解。' },
          pitfall: '滥用截断让谓词只能单向使用，反向查询直接失败。',
          homework: '不用截断实现 max/3，比较解的数量差异。',
          ref: { label: '控制流', url: 'https://www.swi-prolog.org/pldoc/man?section=control' }
        },
        {
          title: '递归与列表', meta: '110 MIN',
          points: [
            '列表是 [H|T]，空表是 []',
            '递归基准情形必须写在前面',
            '累加器可把递归变成尾递归',
            'maplist / include / exclude 是常用高阶谓词'
          ],
          code: { lang: 'prolog', src: 'sum([], 0).\nsum([H|T], S) :-\n    sum(T, S0),\n    S is S0 + H.\n\n% 尾递归版本\nsum_acc(L, S) :- sum_acc(L, 0, S).\nsum_acc([], Acc, Acc).\nsum_acc([H|T], Acc, S) :-\n    Acc1 is Acc + H,\n    sum_acc(T, Acc1, S).' },
          pitfall: '递归顺序写反，先递归再计算，深度大时会栈溢出。',
          homework: '实现列表去重与排序（用递归，不用内置谓词）。',
          ref: { label: '列表', url: 'https://www.swi-prolog.org/pldoc/man?section=lists' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '技能扩展', title: 'CLP(FD) 约束求解', desc: '用约束表达数独、排班与调度。' },
    { tag: '领域扩展', title: '知识图谱推理', desc: '把 RDF 三元组映射成事实，做规则推理。' }
  ],
  projects: [
    { level: 'L1', title: '专家系统', desc: '症状 → 规则 → 诊断结论。', weeks: '1 周', stack: 'SWI' },
    { level: 'L2', title: '排班求解器', desc: 'CLP(FD) 约束建模 + 冲突检测。', weeks: '2 周', stack: 'clpfd' }
  ],
  ecosystem: [
    { name: 'SWI-Prolog', desc: '最活跃的实现，库最全' },
    { name: 'clpfd', desc: '有限域约束求解' },
    { name: 'CHR', desc: '约束处理规则' }
  ]
});

window.LANGS.push({
  id: 'scheme',
  name: 'Scheme',
  cn: 'Lisp 的极简分支',
  cats: ['functional'],
  tags: ['Lisp', '宏', '教学'],
  difficulty: 3,
  depth: 'core',
  version: 'R7RS-small',
  year: 1975,
  typing: '动态强类型',
  paradigm: '函数式 / 极小核心',
  positioning: 'SICP 的教学语言，用最小的语法表达最强的抽象',
  blurb: '整个语言只有几个特殊形式，剩下的一切都能用 lambda 造出来。',
  teacherNote: 'Scheme 的真正内容不是语法，是<strong>抽象本身</strong>：高阶函数、尾递归、continuation、宏。学完你会发现自己对「语言能做什么」的判断被重写了。',
  useCases: ['计算机科学教学（SICP）', '语言与解释器实现', '符号计算', '脚本扩展（Guile）'],
  official: [
    { label: 'R7RS 标准', url: 'https://small.r7rs.org/attachment/r7rs.pdf', note: 'PDF' },
    { label: 'SICP 在线版', url: 'https://sarabander.github.io/sicp/', note: '经典教材' }
  ],
  video: [
    { label: 'MIT 6.001 课程', url: 'https://ocw.mit.edu/courses/6-001-structure-and-interpretation-of-computer-programs-spring-2005/', note: '英文 · 经典' }
  ],
  curriculum: [
    {
      no: '01', title: '极简核心', goal: '递归、高阶函数、宏',
      lessons: [
        {
          title: '前缀表达式与递归', meta: '90 MIN',
          points: [
            '一切皆表达式，括号决定求值结构',
            'define 绑定名字，lambda 创建函数',
            'if / cond 是特殊形式，分支惰性求值',
            '递归是主要控制结构，尾递归不增长栈'
          ],
          code: { lang: 'scheme', src: '(define (fact n)\n  (if (= n 0)\n      1\n      (* n (fact (- n 1)))))\n\n(define (fact-iter n)\n  (define (loop i acc)\n    (if (> i n) acc (loop (+ i 1) (* acc i))))\n  (loop 1 1))\n\n(display (fact 5)) (newline)\n(display (fact-iter 5)) (newline)' },
          pitfall: '用普通递归处理大列表，栈会爆；改写成带累加器的尾递归。',
          homework: '用尾递归实现列表长度、反转与求和。',
          ref: { label: 'R7RS', url: 'https://small.r7rs.org/' }
        },
        {
          title: '高阶函数与闭包', meta: '100 MIN',
          points: [
            '函数是一等值，可作为参数与返回值',
            '闭包捕获定义时的环境',
            'map / filter / fold 是基本组合子',
            '用闭包实现对象与状态'
          ],
          code: { lang: 'scheme', src: '(define (make-counter)\n  (let ((n 0))\n    (lambda ()\n      (set! n (+ n 1))\n      n)))\n\n(define c (make-counter))\n(display (c)) (newline)\n(display (c)) (newline)\n\n(display (map (lambda (x) (* x x)) (list 1 2 3)))\n(newline)' },
          pitfall: '以为 set! 是赋值语句。它修改的是环境里的绑定，副作用要克制。',
          homework: '用闭包实现一个带余额检查的账户对象。',
          ref: { label: '高阶函数', url: 'https://sarabander.github.io/sicp/html/1_002e3.xhtml' }
        },
        {
          title: '宏与元编程', meta: '120 MIN',
          points: [
            'define-syntax 定义宏，syntax-rules 做模式转换',
            '宏在求值前展开，可引入新语法',
            '卫生宏避免变量捕获',
            '宏不是函数：参数不求值'
          ],
          code: { lang: 'scheme', src: '(define-syntax unless\n  (syntax-rules ()\n    ((_ test body ...)\n     (if (not test)\n         (begin body ...)))))\n\n(unless (= 1 2)\n  (display "not equal")\n  (newline))' },
          pitfall: '把宏当函数用，参数被重复求值或求值时机错误。',
          homework: '用 syntax-rules 实现 when 与 swap!。',
          ref: { label: '宏', url: 'https://small.r7rs.org/attachment/r7rs.pdf' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'Continuation', desc: 'call/cc 实现异常、生成器与协程。' },
    { tag: '领域扩展', title: '写一个解释器', desc: '用 Scheme 实现 Scheme 的元循环求值器。' }
  ],
  projects: [
    { level: 'L1', title: '列表工具库', desc: '高阶函数 + 尾递归 + 测试。', weeks: '1 周', stack: 'R7RS' },
    { level: 'L2', title: '迷你解释器', desc: '词法、语法、环境、求值器。', weeks: '3 周', stack: 'Scheme' }
  ],
  ecosystem: [
    { name: 'Guile', desc: 'GNU 扩展语言，嵌入 C 程序' },
    { name: 'Racket', desc: 'Scheme 系的语言实验室' },
    { name: 'Chez', desc: '高性能实现' }
  ]
});

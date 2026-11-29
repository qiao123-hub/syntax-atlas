/* 语言课程数据 · 第四部分：后端与企业开发 */
window.LANGS = window.LANGS || [];

window.LANGS.push({
  id: 'csharp',
  name: 'C#',
  cn: '.NET 全能选手',
  cats: ['backend', 'game'],
  tags: ['后端', '游戏', '桌面', '跨平台'],
  difficulty: 2,
  depth: 'full',
  version: '.NET 9 / C# 13',
  year: 2000,
  typing: '静态强类型（可空引用类型）',
  paradigm: '面向对象 / 函数式 / 异步',
  positioning: '从 Unity 游戏到企业级后端的统一语言',
  blurb: 'LINQ 改变你看集合的方式，async/await 是它先普及的。语法演进快，但根基稳。',
  teacherNote: 'C# 的学习曲线很友好，但要注意两点：<strong>值类型与引用类型的区别</strong>，以及 async/await 不是「多线程」。把这两件事搞清，LINQ 和 ASP.NET Core 都会顺理成章。Unity 方向还要额外学引擎生命周期与帧预算。',
  useCases: ['企业后端与微服务', 'Unity 游戏开发', 'Windows / 跨平台桌面', '云函数与工具链'],
  official: [
    { label: 'C# 官方文档', url: 'https://learn.microsoft.com/dotnet/csharp/', note: '含中文' },
    { label: '.NET 文档', url: 'https://learn.microsoft.com/dotnet/', note: '平台与运行时' },
    { label: 'ASP.NET Core', url: 'https://learn.microsoft.com/aspnet/core/', note: 'Web 框架' }
  ],
  video: [
    { label: 'Nick Chapsas · .NET 深度', url: 'https://www.youtube.com/@nickchapsas', note: '性能与最佳实践' },
    { label: 'Brackeys · Unity 入门', url: 'https://www.youtube.com/@Brackeys', note: '游戏方向经典' }
  ],
  curriculum: [
    {
      no: '01', title: '语言核心', goal: '类型系统、LINQ 与异步',
      lessons: [
        {
          title: '值类型、引用类型与可空性', meta: '90 MIN',
          points: [
            'struct 是值类型，class 是引用类型，语义完全不同',
            '可空引用类型是编译期分析，不是运行时保证',
            'record 适合不可变数据模型，自带值相等',
            '装箱拆箱有性能成本，热路径要避免'
          ],
          code: { lang: 'csharp', src: 'public readonly record struct Money(long Cents, string Currency)\n{\n    public static Money Zero(string c) => new(0, c);\n    public Money Add(Money other) =>\n        Currency == other.Currency\n            ? new(Cents + other.Cents, Currency)\n            : throw new InvalidOperationException("币种不同");\n}\n\nvar total = Money.Zero("CNY").Add(new Money(1990, "CNY"));' },
          pitfall: '把大 struct 放进 List 频繁复制，性能反而不如 class。',
          homework: '用 record 建模订单与订单项，验证相等性与不可变性。',
          ref: { label: '类型系统', url: 'https://learn.microsoft.com/dotnet/csharp/fundamentals/types/' }
        },
        {
          title: 'LINQ 与集合', meta: '120 MIN',
          points: [
            'LINQ 是延迟执行的查询，注意多次枚举',
            'IEnumerable 流式，IQueryable 翻译成 SQL',
            'Span / Memory 用于零分配切片',
            '避免在循环里做 O(n) 的 Contains'
          ],
          code: { lang: 'csharp', src: 'var report = orders\n    .Where(o => o.Status == OrderStatus.Paid)\n    .GroupBy(o => o.Region)\n    .Select(g => new\n    {\n        Region = g.Key,\n        Count = g.Count(),\n        Revenue = g.Sum(o => o.AmountCents) / 100m,\n    })\n    .OrderByDescending(x => x.Revenue)\n    .ToList();' },
          pitfall: '把 IQueryable 提前 ToList，后面的 Where 全在内存里跑，数据库压力白省。',
          homework: '写一个查询：按区域统计已支付订单的金额与数量，输出 Top 5。',
          ref: { label: 'LINQ', url: 'https://learn.microsoft.com/dotnet/csharp/linq/' }
        },
        {
          title: 'async / await 与并发', meta: '120 MIN',
          points: [
            'async 不等于多线程，它是状态机式的异步等待',
            '不要用 .Result / .Wait() 阻塞异步代码，容易死锁',
            'CancellationToken 贯穿调用链',
            'CPU 密集任务用 Task.Run，I/O 用原生异步 API'
          ],
          code: { lang: 'csharp', src: 'public async Task<Order[]> LoadAsync(string[] ids, CancellationToken ct)\n{\n    using var gate = new SemaphoreSlim(8);\n    var tasks = ids.Select(async id =>\n    {\n        await gate.WaitAsync(ct);\n        try { return await repo.GetAsync(id, ct); }\n        finally { gate.Release(); }\n    });\n    return await Task.WhenAll(tasks);\n}' },
          pitfall: '在 ASP.NET Core 里用 Task.Run 包同步代码，只是把线程池占满得更快。',
          homework: '实现一个带并发上限与取消的批量请求方法。',
          ref: { label: '异步编程', url: 'https://learn.microsoft.com/dotnet/csharp/asynchronous-programming/' }
        }
      ]
    },
    {
      no: '02', title: '服务端', goal: 'ASP.NET Core 与数据访问',
      lessons: [
        {
          title: '最小 API 与依赖注入', meta: '120 MIN',
          points: [
            'Minimal API 适合小服务，Controller 适合复杂项目',
            '内置 DI 有三种生命周期：Singleton / Scoped / Transient',
            '中间件顺序决定行为，异常处理要放最外层',
            '配置用 IOptions 绑定，不散落读环境变量'
          ],
          code: { lang: 'csharp', src: 'var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddScoped<IOrderRepository, EfOrderRepository>();\nbuilder.Services.AddProblemDetails();\n\nvar app = builder.Build();\napp.UseExceptionHandler();\n\napp.MapGet("/orders/{id}", async (string id, IOrderRepository repo, CancellationToken ct) =>\n{\n    var order = await repo.FindAsync(id, ct);\n    return order is null ? Results.NotFound() : Results.Ok(order);\n});\n\napp.Run();' },
          pitfall: '在 Singleton 里注入 Scoped 服务，直接抛生命周期校验异常。',
          homework: '实现订单查询与创建接口，加统一错误响应与参数校验。',
          ref: { label: 'Minimal API', url: 'https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis' }
        },
        {
          title: 'EF Core 与事务', meta: '150 MIN',
          points: [
            'DbContext 是 Scoped，不要跨请求复用',
            'AsNoTracking 用于只读查询，减少开销',
            'N+1 用 Include / 投影解决',
            '迁移脚本入库，生产环境用幂等迁移'
          ],
          code: { lang: 'csharp', src: 'var page = await db.Orders\n    .AsNoTracking()\n    .Where(o => o.Status == OrderStatus.Paid)\n    .OrderByDescending(o => o.CreatedAt)\n    .Skip((pageNo - 1) * size)\n    .Take(size)\n    .Select(o => new OrderDto(o.Id, o.AmountCents, o.Items.Count))\n    .ToListAsync(ct);' },
          pitfall: '在循环里 await 查询，数据库往返次数爆炸。用一次查询 + 投影。',
          homework: '为订单系统设计表结构与迁移，实现分页查询并压测。',
          ref: { label: 'EF Core', url: 'https://learn.microsoft.com/ef/core/' }
        },
        {
          title: '测试与可观测性', meta: '120 MIN',
          points: [
            'xUnit + WebApplicationFactory 做集成测试',
            '日志用结构化输出，别拼字符串',
            'OpenTelemetry 统一追踪、指标与日志',
            '健康检查供编排系统探活'
          ],
          code: { lang: 'csharp', src: 'public class OrderApiTests : IClassFixture<WebApplicationFactory<Program>>\n{\n    private readonly HttpClient _client;\n    public OrderApiTests(WebApplicationFactory<Program> f) =>\n        _client = f.CreateClient();\n\n    [Fact]\n    public async Task Get_missing_order_returns_404()\n    {\n        var res = await _client.GetAsync("/orders/nope");\n        Assert.Equal(HttpStatusCode.NotFound, res.StatusCode);\n    }\n}' },
          pitfall: '只写单元测试，接口契约变更时全部漏检。',
          homework: '给 API 写 5 个集成测试，覆盖成功、校验失败、未找到、冲突。',
          ref: { label: '集成测试', url: 'https://learn.microsoft.com/aspnet/core/test/integration-tests' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'Span 与零分配', desc: 'ref struct、stackalloc、ArrayPool，热路径优化的基本功。' },
    { tag: '技能扩展', title: 'Unity 方向', desc: 'MonoBehaviour 生命周期、协程、ScriptableObject 与帧预算。' },
    { tag: '领域扩展', title: 'AOT 与裁剪', desc: 'Native AOT 发布、反射裁剪的代价，启动性能优化。' }
  ],
  projects: [
    { level: 'L1', title: '控制台记账', desc: 'LINQ、文件持久化、单元测试。', weeks: '1 周', stack: '.NET' },
    { level: 'L2', title: '订单 Web API', desc: 'Minimal API + EF Core + 集成测试。', weeks: '2–3 周', stack: 'ASP.NET' },
    { level: 'L3', title: 'Unity 2D 小游戏', desc: '角色控制、关卡、存档、打包。', weeks: '4 周', stack: 'Unity' }
  ],
  ecosystem: [
    { name: 'ASP.NET Core', desc: '跨平台高性能 Web 框架' },
    { name: 'EF Core', desc: 'ORM 与迁移' },
    { name: 'Unity', desc: '全球最流行的游戏引擎之一' }
  ]
});

window.LANGS.push({
  id: 'ruby',
  name: 'Ruby',
  cn: '为开发者快乐而生',
  cats: ['backend'],
  tags: ['Web 后端', '脚本', 'DSL'],
  difficulty: 2,
  depth: 'core',
  version: '3.4',
  year: 1995,
  typing: '动态强类型',
  paradigm: '面向对象（一切皆对象）',
  positioning: 'Rails 让一个人也能撑起一个产品',
  blurb: '语法优雅，元编程能力强，最适合快速把想法变成可用的 Web 产品。',
  teacherNote: 'Ruby 的精髓是<strong>「一切皆对象」与「约定优于配置」</strong>。学 Rails 之前先把 block、module mixin、method_missing 玩明白，否则你只会照抄脚手架，出问题无从下手。',
  useCases: ['Web 应用与 API', '内部工具与自动化', 'DevOps 工具（Chef / Vagrant）', '原型验证'],
  official: [
    { label: 'Ruby 官方文档', url: 'https://www.ruby-lang.org/zh_cn/documentation/', note: '含中文' },
    { label: 'Rails 指南', url: 'https://guides.rubyonrails.org/', note: '官方教程' },
    { label: 'RubyGems', url: 'https://rubygems.org/', note: '包生态' }
  ],
  video: [
    { label: 'GoRails', url: 'https://gorails.com/', note: 'Rails 实战' },
    { label: 'freeCodeCamp · Ruby', url: 'https://www.youtube.com/@freecodecamp', note: '英文基础' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与元编程', goal: 'block、模块与动态特性',
      lessons: [
        {
          title: '对象、block 与迭代器', meta: '90 MIN',
          points: [
            '一切皆对象，连 nil 和整数都有方法',
            'block 是隐式参数，proc 与 lambda 在 return 上不同',
            'yield 执行传入的 block',
            'Symbol 适合做轻量标识与哈希键'
          ],
          code: { lang: 'ruby', src: 'def with_timing(label)\n  start = Process.clock_gettime(Process::CLOCK_MONOTONIC)\n  result = yield\n  elapsed = Process.clock_gettime(Process::CLOCK_MONOTONIC) - start\n  puts "#{label}: #{elapsed.round(3)}s"\n  result\nend\n\nwith_timing("sum") { (1..1_000_000).sum }' },
          pitfall: '在 block 里用 return，proc 会从外层方法返回，lambda 不会。',
          homework: '实现一个 each_with_index 的简化版，并解释 block_given? 的作用。',
          ref: { label: 'Ruby 入门', url: 'https://www.ruby-lang.org/zh_cn/documentation/quickstart/' }
        },
        {
          title: '模块、混入与元编程', meta: '120 MIN',
          points: [
            'module 做命名空间与 mixin，解决单继承限制',
            'include / extend / prepend 改变方法查找链',
            'method_missing 与 respond_to_missing? 成对实现',
            'define_method 动态定义方法，DSL 的基础'
          ],
          code: { lang: 'ruby', src: 'module Trackable\n  def track(event, **props)\n    puts "[#{self.class}] #{event} #{props}"\n  end\nend\n\nclass Order\n  include Trackable\n  attr_reader :id\n  def initialize(id) = @id = id\nend\n\nOrder.new("o_1").track(:created, amount: 9900)' },
          pitfall: '滥用 method_missing 导致方法来源不可追踪，调试成本极高。',
          homework: '写一个配置 DSL，支持 config.timeout = 3 这样的写法。',
          ref: { label: '模块与混入', url: 'https://docs.ruby-lang.org/en/master/Module.html' }
        },
        {
          title: 'Rails：约定与分层', meta: '150 MIN',
          points: [
            'MVC + 路由约定，目录结构即架构',
            'Strong Parameters 防批量赋值',
            'ActiveRecord 的 scope 与 N+1 预加载',
            '后台任务用 Sidekiq，不要阻塞请求'
          ],
          code: { lang: 'ruby', src: 'class OrdersController < ApplicationController\n  def index\n    @orders = Order.where(status: :paid)\n                   .includes(:items)\n                   .order(created_at: :desc)\n                   .page(params[:page])\n  end\n\n  def create\n    order = Order.create!(order_params)\n    render json: order, status: :created\n  end\n\n  private\n\n  def order_params\n    params.require(:order).permit(:sku, :qty)\n  end\nend' },
          pitfall: '在视图里直接查数据库，N+1 查询把页面拖到几秒。',
          homework: '做一个带分页、搜索与后台任务的订单列表。',
          ref: { label: 'Rails 入门', url: 'https://guides.rubyonrails.org/getting_started.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'Ruby 的对象模型', desc: '单例类、方法查找链、refinements，理解 Rails 魔法的来源。' },
    { tag: '技能扩展', title: '测试与质量', desc: 'RSpec、FactoryBot、SimpleCov，让重构有底气。' },
    { tag: '领域扩展', title: 'Hotwire', desc: 'Turbo + Stimulus，用最少 JS 做现代交互。' }
  ],
  projects: [
    { level: 'L1', title: '命令行书签管理器', desc: '文件存储、搜索、导入导出。', weeks: '3 天', stack: 'Ruby' },
    { level: 'L2', title: '博客系统', desc: 'Rails CRUD、鉴权、分页、部署。', weeks: '2 周', stack: 'Rails' },
    { level: 'L3', title: '订阅计费系统', desc: '支付回调、幂等、后台任务、邮件。', weeks: '3 周', stack: 'Rails' }
  ],
  ecosystem: [
    { name: 'Rails', desc: '全栈 Web 框架，约定优于配置' },
    { name: 'Sidekiq', desc: '基于 Redis 的后台任务' },
    { name: 'RSpec', desc: '行为驱动测试框架' }
  ]
});

window.LANGS.push({
  id: 'php',
  name: 'PHP',
  cn: 'Web 的常青树',
  cats: ['backend'],
  tags: ['Web 后端', 'CMS', '电商'],
  difficulty: 1,
  depth: 'core',
  version: '8.3 / 8.4',
  year: 1995,
  typing: '动态（支持类型声明）',
  paradigm: '面向对象 / 过程式',
  positioning: '全球大多数网站仍在跑的实用主义语言',
  blurb: '被嘲笑了二十年，却支撑着 WordPress、Wikipedia 和大量电商。PHP 8 之后，它其实相当现代。',
  teacherNote: '不要学 2005 年的 PHP。<strong>从 8.x 的类型声明、Composer、PSR 标准开始</strong>，把 SQL 注入和 XSS 当成第一课而不是选修课。学完语言直接上 Laravel，你会看到一个成熟框架该有的样子。',
  useCases: ['Web 站点与 API', '电商与内容系统', 'WordPress 插件与主题', '中小型 SaaS'],
  official: [
    { label: 'PHP 官方手册', url: 'https://www.php.net/manual/zh/', note: '含中文，质量高' },
    { label: 'PHP-FIG PSR 标准', url: 'https://www.php-fig.org/psr/', note: '工程规范' },
    { label: 'Laravel 文档', url: 'https://laravel.com/docs', note: '主流框架' }
  ],
  video: [
    { label: 'Laracasts', url: 'https://laracasts.com/', note: 'Laravel 与 PHP 实战' },
    { label: 'freeCodeCamp · PHP', url: 'https://www.youtube.com/@freecodecamp', note: '英文基础' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与现代实践', goal: '类型、Composer、安全',
      lessons: [
        {
          title: '类型声明与严格模式', meta: '90 MIN',
          points: [
            'declare(strict_types=1) 让类型检查变严格',
            '联合类型、枚举、readonly 属性在 8.x 已可用',
            '命名空间 + PSR-4 自动加载',
            'Composer 管理依赖与自动加载'
          ],
          code: { lang: 'php', src: '<?php\ndeclare(strict_types=1);\n\nnamespace App\\Order;\n\nfinal readonly class Money\n{\n    public function __construct(\n        public int $cents,\n        public string $currency = "CNY",\n    ) {\n        if ($cents < 0) throw new \\InvalidArgumentException("金额不能为负");\n    }\n\n    public function yuan(): string\n    {\n        return number_format($this->cents / 100, 2);\n    }\n}' },
          pitfall: '不写 strict_types，字符串 "1" 会被静默转成整数，埋下类型 bug。',
          homework: '用 enum 定义订单状态，写一个状态流转校验方法。',
          ref: { label: '类型声明', url: 'https://www.php.net/manual/zh/language.types.declarations.php' }
        },
        {
          title: '请求处理与安全', meta: '120 MIN',
          points: [
            '所有外部输入都不可信：$_GET / $_POST / header',
            'SQL 一律用预处理语句，禁止字符串拼接',
            '输出到 HTML 用 htmlspecialchars，防 XSS',
            '密码用 password_hash，不要 md5'
          ],
          code: { lang: 'php', src: '<?php\n$stmt = $pdo->prepare("SELECT id, amount FROM orders WHERE id = :id");\n$stmt->execute([":id" => $_GET["id"] ?? ""]);\n$order = $stmt->fetch(PDO::FETCH_ASSOC);\n\nif (!$order) {\n    http_response_code(404);\n    exit("Not found");\n}\n\necho htmlspecialchars($order["id"], ENT_QUOTES, "UTF-8");' },
          pitfall: '用 addslashes 防注入。它不是 SQL 转义，预处理才是正确解法。',
          homework: '写一个登录接口，要求预处理查询、密码哈希校验、失败限流。',
          ref: { label: 'PDO 预处理', url: 'https://www.php.net/manual/zh/pdo.prepared-statements.php' }
        },
        {
          title: 'Laravel：路由、ORM 与队列', meta: '150 MIN',
          points: [
            '路由 + 中间件 + 控制器是请求主线',
            'Eloquent 关系要预加载，避免 N+1',
            'FormRequest 做输入校验',
            '队列处理慢任务，失败可重试'
          ],
          code: { lang: 'php', src: '<?php\nRoute::middleware("auth:sanctum")->group(function () {\n    Route::get("/orders", [OrderController::class, "index"]);\n    Route::post("/orders", [OrderController::class, "store"]);\n});\n\nclass OrderController extends Controller\n{\n    public function index()\n    {\n        return OrderResource::collection(\n            Order::with("items")->latest()->paginate(20)\n        );\n    }\n}' },
          pitfall: '在控制器里写业务逻辑与事务，最后无法复用、无法测试。',
          homework: '用 Laravel 实现订单 CRUD 与导出队列任务。',
          ref: { label: 'Laravel 入门', url: 'https://laravel.com/docs/11.x/installation' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'OPcache 与 FPM', desc: '请求生命周期、opcode 缓存、FPM 进程模型与并发配置。' },
    { tag: '技能扩展', title: '安全清单', desc: 'CSRF、文件上传、反序列化、依赖漏洞扫描。' },
    { tag: '领域扩展', title: 'WordPress 生态', desc: '插件架构、钩子机制、主题开发与性能。' }
  ],
  projects: [
    { level: 'L1', title: '留言板', desc: 'CRUD、预处理、XSS 防护。', weeks: '3 天', stack: 'PHP' },
    { level: 'L2', title: '内容管理系统', desc: 'Laravel + 鉴权 + 图片上传 + 缓存。', weeks: '2 周', stack: 'Laravel' },
    { level: 'L3', title: '电商下单流程', desc: '库存扣减、事务、队列、支付回调。', weeks: '3 周', stack: 'Laravel' }
  ],
  ecosystem: [
    { name: 'Composer', desc: 'PHP 的包管理器' },
    { name: 'Laravel', desc: '最流行的全栈框架' },
    { name: 'PHPStan', desc: '静态分析，提前发现类型错误' }
  ]
});

window.LANGS.push({
  id: 'elixir',
  name: 'Elixir',
  cn: 'Erlang 上的现代语法',
  cats: ['backend', 'functional'],
  tags: ['分布式', '高并发', '实时'],
  difficulty: 3,
  depth: 'core',
  version: '1.18 / OTP 27',
  year: 2011,
  typing: '动态强类型',
  paradigm: '函数式 /  Actor 模型',
  positioning: '软实时、高并发、可自愈系统的利器',
  blurb: 'BEAM 虚拟机能让你在一台机器上跑百万进程，还能热更新。语法比 Erlang 友好太多。',
  teacherNote: 'Elixir 的学习重点是<strong>「进程即对象」与「让它崩溃」</strong>。不要用 OOP 的思路设计模块，而是设计进程树与监督策略。理解了 Supervisor，你才算真正入门。',
  useCases: ['实时通信与聊天', '高并发 API', 'IoT 与消息系统', '金融交易后台'],
  official: [
    { label: 'Elixir 官方文档', url: 'https://hexdocs.pm/elixir/', note: '含教程' },
    { label: 'Phoenix 框架', url: 'https://www.phoenixframework.org/', note: 'Web 框架' },
    { label: 'LiveView', url: 'https://hexdocs.pm/phoenix_live_view/', note: '实时 UI' }
  ],
  video: [
    { label: 'Elixir 官方频道', url: 'https://www.youtube.com/@ElixirConf', note: '大会演讲' },
    { label: 'The Pragmatic Studio', url: 'https://pragmaticstudio.com/', note: '付费系统课' }
  ],
  curriculum: [
    {
      no: '01', title: '函数式与进程', goal: '模式匹配、不可变数据、Actor 模型',
      lessons: [
        {
          title: '模式匹配与管道', meta: '90 MIN',
          points: [
            '= 是匹配而不是赋值，左边是模式',
            'case / with 处理多分支与错误链',
            '|> 把数据流串起来，读起来像句子',
            '不可变数据让并发天然安全'
          ],
          code: { lang: 'elixir', src: 'defmodule Order do\n  def total(orders) do\n    orders\n    |> Enum.filter(&(&1.status == :paid))\n    |> Enum.map(& &1.amount_cents)\n    |> Enum.sum()\n  end\nend\n\n{:ok, order} = {:ok, %{id: "o_1", status: :paid}}\ncase order do\n  %{status: :paid, amount_cents: cents} -> IO.puts("已付 #{cents}")\n  _ -> IO.puts("未支付")\nend' },
          pitfall: '用 if/else 处理所有分支。Elixir 里模式匹配 + 多子句更清晰。',
          homework: '用 with 实现一个「校验 → 扣库存 → 创建订单」的流程。',
          ref: { label: '模式匹配', url: 'https://hexdocs.pm/elixir/pattern-matching.html' }
        },
        {
          title: '进程、GenServer 与监督树', meta: '150 MIN',
          points: [
            '进程极轻量，隔离且独立崩溃',
            'GenServer 封装状态与消息循环',
            'Supervisor 按策略重启子进程',
            '「让它崩溃」的前提是状态可重建'
          ],
          code: { lang: 'elixir', src: 'defmodule Counter do\n  use GenServer\n\n  def start_link(initial \\\\ 0),\n    do: GenServer.start_link(__MODULE__, initial, name: __MODULE__)\n\n  @impl true\n  def init(n), do: {:ok, n}\n\n  @impl true\n  def handle_call(:get, _from, n), do: {:reply, n, n}\n  def handle_cast({:add, x}, n), do: {:noreply, n + x}\nend\n\n{:ok, _} = Counter.start_link()\nGenServer.cast(Counter, {:add, 5})\nIO.inspect(GenServer.call(Counter, :get))   # 5' },
          pitfall: '在 GenServer 里做长时间阻塞操作，整个进程的消息队列会堆积。',
          homework: '实现一个有状态的任务队列 GenServer，并挂到 Supervisor 下。',
          ref: { label: 'GenServer', url: 'https://hexdocs.pm/elixir/GenServer.html' }
        },
        {
          title: 'Phoenix 与 LiveView', meta: '150 MIN',
          points: [
            'Phoenix 的 Channel 处理长连接',
            'LiveView 用服务端渲染 + WebSocket 做实时 UI',
            'Ecto 变更集（changeset）统一校验',
            'PubSub 做多节点广播'
          ],
          code: { lang: 'elixir', src: 'defmodule AtlasWeb.CounterLive do\n  use Phoenix.LiveView\n\n  def mount(_params, _session, socket) do\n    {:ok, assign(socket, count: 0)}\n  end\n\n  def handle_event("inc", _params, socket) do\n    {:noreply, update(socket, :count, &(&1 + 1))}\n  end\n\n  def render(assigns) do\n    ~H"""\n    <button phx-click="inc">点击 <%= @count %></button>\n    """\n  end\nend' },
          pitfall: '把 LiveView 当传统前端用，塞大量客户端状态，反而更复杂。',
          homework: '做一个实时投票页面，多标签页同步更新。',
          ref: { label: 'LiveView 文档', url: 'https://hexdocs.pm/phoenix_live_view/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'BEAM 调度与抢占式并发', desc: '为什么百万进程还能保持低延迟，GC 是按进程进行的。' },
    { tag: '技能扩展', title: '分布式 Erlang', desc: '节点互联、全局注册、网络分区下的取舍。' },
    { tag: '领域扩展', title: 'Nerves 嵌入式', desc: '用 Elixir 写物联网固件，热更新与远程运维。' }
  ],
  projects: [
    { level: 'L1', title: '并发爬虫', desc: 'Task.async_stream、限流、失败重试。', weeks: '1 周', stack: 'Elixir' },
    { level: 'L2', title: '实时聊天室', desc: 'Phoenix Channel、在线状态、消息持久化。', weeks: '2 周', stack: 'Phoenix' },
    { level: 'L3', title: '分布式任务系统', desc: '监督树、注册表、幂等与故障恢复。', weeks: '3 周', stack: 'OTP' }
  ],
  ecosystem: [
    { name: 'Phoenix', desc: '高性能 Web 框架' },
    { name: 'Ecto', desc: '数据库映射与查询 DSL' },
    { name: 'Oban', desc: '基于数据库的后台任务' }
  ]
});

window.LANGS.push({
  id: 'scala',
  name: 'Scala',
  cn: 'JVM 上的函数式',
  cats: ['backend', 'functional', 'data'],
  tags: ['大数据', '分布式', '函数式'],
  difficulty: 4,
  depth: 'core',
  version: '3.5 / 3.6',
  year: 2003,
  typing: '静态强类型（高阶类型）',
  paradigm: '函数式 + 面向对象',
  positioning: 'Spark、Kafka 生态的核心语言',
  blurb: '类型系统强到可以证明业务约束，学习曲线也陡到能劝退一半人。但大数据领域绕不开。',
  teacherNote: 'Scala 3 比 2 干净很多，别拿老教程学。<strong>先学 case class、模式匹配、Option/Either</strong>，再碰 given/extension。至于 effect system（Cats Effect / ZIO），等你写过一个纯函数业务层再上，否则只是背 API。',
  useCases: ['Spark / Flink 数据工程', '高并发后端（Akka / Pekko）', '金融风控与计价', '领域建模'],
  official: [
    { label: 'Scala 3 文档', url: 'https://docs.scala-lang.org/scala3/', note: '官方书' },
    { label: 'Scala 工具链', url: 'https://www.scala-lang.org/download/', note: 'sbt / scala-cli' },
    { label: 'Spark 文档', url: 'https://spark.apache.org/docs/latest/', note: '大数据场景' }
  ],
  video: [
    { label: 'Rock the JVM', url: 'https://rockthejvm.com/', note: '系统课程' },
    { label: 'Scala 官方频道', url: 'https://www.youtube.com/@scalacenter', note: '语言进展' }
  ],
  curriculum: [
    {
      no: '01', title: '表达力', goal: '模式匹配、代数数据类型、错误建模',
      lessons: [
        {
          title: 'case class 与模式匹配', meta: '120 MIN',
          points: [
            'case class 自动生成 equals / copy / unapply',
            'sealed trait 限制继承范围，配合 match 穷尽',
            '提取器（unapply）让匹配可自定义',
            'given / extension 替代隐式转换，意图更清晰'
          ],
          code: { lang: 'scala', src: 'sealed trait Payment\ncase class Pending(createdAt: String) extends Payment\ncase class Paid(amountCents: Long, paidAt: String) extends Payment\ncase class Refunded(reason: String) extends Payment\n\ndef describe(p: Payment): String = p match\n  case Pending(at)        => s"等待支付，创建于 $at"\n  case Paid(cents, _)     => s"已支付 ${cents / 100} 元"\n  case Refunded(reason)   => s"已退款：$reason"' },
          pitfall: '用异常表达业务失败，调用方无法从类型上知道要处理什么。用 Either。',
          homework: '用 sealed trait 建模订单状态，保证状态转换函数总返回合法结果。',
          ref: { label: 'Scala 3 入门', url: 'https://docs.scala-lang.org/scala3/book/taste-intro.html' }
        },
        {
          title: 'Option、Either 与集合', meta: '120 MIN',
          points: [
            'Option 替代 null，map / flatMap 链式处理',
            'Either[E, A] 表达可恢复错误，for 推导串联',
            '集合默认不可变，转换返回新集合',
            'view 延迟计算，避免中间集合'
          ],
          code: { lang: 'scala', src: 'def parseAmount(s: String): Either[String, Long] =\n  s.toLongOption.filter(_ > 0)\n    .toRight(s"非法金额: $s")\n    .map(_ * 100)\n\ndef create(raw: String): Either[String, Order] =\n  for\n    cents <- parseAmount(raw)\n    order <- Order.create(cents)\n  yield order' },
          pitfall: '在 for 推导里混用 Future 与 Either，类型对不上还以为是语法问题。',
          homework: '实现订单创建的 Either 管道，错误信息可聚合。',
          ref: { label: '错误处理', url: 'https://docs.scala-lang.org/scala3/book/fp-error-handling.html' }
        },
        {
          title: 'Spark 数据工程', meta: '150 MIN',
          points: [
            'DataFrame 是分布式数据集，转换算子延迟执行',
            'join 的广播与小表优化',
            '分区数决定并行度，shuffle 是主要成本',
            'UDF 有序列化开销，优先用内置函数'
          ],
          code: { lang: 'scala', src: 'val spark = SparkSession.builder.appName("atlas").getOrCreate()\n\nval orders = spark.read.parquet("s3://data/orders")\nval report = orders\n  .filter($"status" === "paid")\n  .groupBy($"region")\n  .agg(count("*").as("orders"), sum($"amount_cents").as("revenue"))\n  .orderBy($"revenue".desc)\n\nreport.write.mode("overwrite").parquet("s3://out/report")' },
          pitfall: '在 driver 里 collect 大表再处理，直接把内存打爆。',
          homework: '用 Spark 做一次区域销售聚合，对比不同分区数的耗时。',
          ref: { label: 'Spark 快速入门', url: 'https://spark.apache.org/docs/latest/quick-start.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '类型类与 given', desc: 'type class 模式、上下文界定、派生，理解 Cats 的设计基础。' },
    { tag: '技能扩展', title: 'Effect System', desc: 'Cats Effect / ZIO 的资源管理与并发原语，何时值得引入。' },
    { tag: '领域扩展', title: '流处理', desc: 'Flink / Kafka Streams 的窗口、状态与 exactly-once。' }
  ],
  projects: [
    { level: 'L1', title: '函数式购物车', desc: 'ADT 建模、Either 校验、纯函数测试。', weeks: '1 周', stack: 'Scala 3' },
    { level: 'L2', title: '日志分析管道', desc: 'Spark 读取、清洗、聚合、输出。', weeks: '2 周', stack: 'Spark' },
    { level: 'L3', title: '高并发 API', desc: 'http4s / Pekko HTTP + 限流 + 可观测性。', weeks: '3 周', stack: 'Scala' }
  ],
  ecosystem: [
    { name: 'sbt / scala-cli', desc: '构建工具，scala-cli 更适合小项目' },
    { name: 'Cats / Cats Effect', desc: '函数式编程与 effect 系统' },
    { name: 'Akka / Pekko', desc: 'Actor 模型并发框架' }
  ]
});

window.LANGS.push({
  id: 'haskell',
  name: 'Haskell',
  cn: '纯函数式',
  cats: ['functional'],
  tags: ['函数式', '编译器', '类型系统'],
  difficulty: 4,
  depth: 'core',
  version: 'GHC 9.10',
  year: 1990,
  typing: '静态强类型（HM 推断）',
  paradigm: '纯函数式 / 惰性',
  positioning: '理解类型系统与函数式思想的试金石',
  blurb: '没有副作用，没有 null，没有循环。一开始你会寸步难行，然后突然开窍。',
  teacherNote: '学 Haskell 不要试图「用 Haskell 写 Java」。<strong>先接受三件事</strong>：函数是值、效应由类型描述、递归替代循环。Monad 不用急着懂，先用 map / filter / fold 写一百行再说。',
  useCases: ['编译器与语言工具', '金融与形式化验证', '并发与并行计算', '教学与类型研究'],
  official: [
    { label: 'Haskell 官方文档', url: 'https://www.haskell.org/documentation/', note: '入口' },
    { label: 'Learn You a Haskell', url: 'http://learnyouahaskell.com/', note: '经典入门' },
    { label: 'Hackage', url: 'https://hackage.haskell.org/', note: '包仓库' }
  ],
  video: [
    { label: 'Haskell 官方频道', url: 'https://www.youtube.com/@haskellorg', note: '社区分享' },
    { label: 'CS 194 · 函数式编程', url: 'https://www.youtube.com/@ucberkeley', note: '课程录像' }
  ],
  curriculum: [
    {
      no: '01', title: '类型与函数', goal: '纯函数、代数数据类型、类型类',
      lessons: [
        {
          title: '函数、柯里化与高阶函数', meta: '90 MIN',
          points: [
            '所有函数只接受一个参数，多参数靠柯里化',
            'map / filter / foldr 是列表处理的骨架',
            '无副作用意味着同样的输入永远同样输出',
            '惰性求值让无限列表可用，也带来空间泄漏'
          ],
          code: { lang: 'haskell', src: 'module Main where\n\npipeline :: [Int] -> Int\npipeline = sum . map (* 2) . filter even\n\nmain :: IO ()\nmain = print (pipeline [1 .. 10])   -- 60\n\n-- 无限列表，只取前 5 个\nfirstFive :: [Int]\nfirstFive = take 5 [1 ..]' },
          pitfall: '用 foldl 累积大列表，产生 thunk 堆积。用 foldl\' 严格版本。',
          homework: '用 foldr 实现 map 与 filter，并解释求值过程。',
          ref: { label: 'Learn You a Haskell', url: 'http://learnyouahaskell.com/introduction' }
        },
        {
          title: '代数数据类型与模式匹配', meta: '120 MIN',
          points: [
            'data 定义和类型（或）与积类型（且）',
            'Maybe 替代 null，Either 表达错误',
            '模式匹配必须穷尽，GHC 会警告',
            'newtype 零成本包装，用于类型安全'
          ],
          code: { lang: 'haskell', src: 'data Payment\n  = Pending String\n  | Paid { amountCents :: Int, paidAt :: String }\n  | Refunded String\n  deriving (Show, Eq)\n\ndescribe :: Payment -> String\ndescribe p = case p of\n  Pending at       -> "等待支付，创建于 " ++ at\n  Paid cents _     -> "已支付 " ++ show (cents `div` 100) ++ " 元"\n  Refunded reason  -> "已退款：" ++ reason' },
          pitfall: '用 String 表示所有字段，编译器帮不了你。用 newtype 区分。',
          homework: '用 ADT 建模一个表达式求值器，支持加减乘除与变量。',
          ref: { label: '代数数据类型', url: 'http://learnyouahaskell.com/making-our-own-types-and-typeclasses' }
        },
        {
          title: '类型类与 Functor', meta: '120 MIN',
          points: [
            'typeclass 是「行为契约」，类似接口但更灵活',
            'Functor 描述「可映射」，fmap 是核心',
            'Applicative / Monad 逐步增强组合能力',
            'derive 自动生成常用实例'
          ],
          code: { lang: 'haskell', src: 'class Describable a where\n  describe :: a -> String\n\ninstance Describable Bool where\n  describe True  = "是"\n  describe False = "否"\n\n-- fmap 作用于容器内部\naddOne :: Maybe Int -> Maybe Int\naddOne = fmap (+ 1)\n\nmain :: IO ()\nmain = do\n  print (addOne (Just 41))   -- Just 42\n  putStrLn (describe True)' },
          pitfall: '把 Monad 当成「高级语法」死记。它只是一个组合函数的接口。',
          homework: '为自定义容器实现 Functor 与 Applicative 实例。',
          ref: { label: '类型类', url: 'http://learnyouahaskell.com/types-and-typeclasses' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'Monad Transformer', desc: '堆叠效应、ReaderT 设计模式，理解真实项目的架构。' },
    { tag: '技能扩展', title: '并发与 STM', desc: '软件事务内存、async、并行策略。' },
    { tag: '领域扩展', title: '写一个解释器', desc: '解析器组合子、类型检查、求值，理解 PL 的实现。' }
  ],
  projects: [
    { level: 'L1', title: 'JSON 解析器', desc: '解析器组合子、错误定位。', weeks: '1–2 周', stack: 'Haskell' },
    { level: 'L2', title: '小型语言解释器', desc: 'AST、类型检查、求值。', weeks: '3 周', stack: 'Haskell' },
    { level: 'L3', title: '并发爬虫', desc: 'STM、限流、重试。', weeks: '2 周', stack: 'Haskell' }
  ],
  ecosystem: [
    { name: 'GHC', desc: '编译器，扩展丰富' },
    { name: 'Cabal / Stack', desc: '构建与包管理' },
    { name: 'QuickCheck', desc: '基于属性的测试' }
  ]
});

window.LANGS.push({
  id: 'clojure',
  name: 'Clojure',
  cn: 'JVM 上的 Lisp',
  cats: ['functional', 'backend'],
  tags: ['函数式', 'Lisp', '数据'],
  difficulty: 3,
  depth: 'core',
  version: '1.12',
  year: 2007,
  typing: '动态强类型',
  paradigm: '函数式 / 宏',
  positioning: '数据优先、REPL 驱动的实用 Lisp',
  blurb: '代码即数据，编辑器和程序实时对话。写 Clojure 像在捏数据，不像在敲指令。',
  teacherNote: 'Clojure 的核心不是括号，而是<strong>「用数据思考」</strong>：map / vector / set 是主角，函数只是变换。学会在 REPL 里逐步构建，而不是写完再跑，你会体验到完全不同的开发节奏。',
  useCases: ['数据转换与 ETL', '高并发服务', '规则引擎与 DSL', '前端（ClojureScript）'],
  official: [
    { label: 'Clojure 官方指南', url: 'https://clojure.org/guides/learn_clojure', note: '入门' },
    { label: 'ClojureDocs', url: 'https://clojuredocs.org/', note: '带例子的 API' },
    { label: 'ClojureScript', url: 'https://clojurescript.org/', note: '前端编译目标' }
  ],
  video: [
    { label: 'ClojureTV', url: 'https://www.youtube.com/@ClojureTV', note: '大会演讲' },
    { label: 'Clojure 官方频道', url: 'https://www.youtube.com/@clojure', note: '更新与教程' }
  ],
  curriculum: [
    {
      no: '01', title: '数据与函数', goal: '不可变数据、序列抽象、REPL 工作流',
      lessons: [
        {
          title: 'REPL 与不可变数据', meta: '90 MIN',
          points: [
            'REPL 是开发主界面，不是调试补丁',
            'map / vector / set 默认不可变，更新返回新值',
            'assoc / update / dissoc 是数据变换的基本操作',
            '命名空间与 require 组织代码'
          ],
          code: { lang: 'clojure', src: '(ns atlas.order)\n\n(def order {:id "o_1" :amount 9900 :status :paid})\n\n(def updated (assoc order :status :shipped))\n\n(prn order)     ; 原值不变\n(prn updated)\n(prn (update updated :amount + 100))' },
          pitfall: '用循环和索引改集合。Clojure 用变换函数返回新集合。',
          homework: '在 REPL 里完成一个订单数据的增删改查，不重启进程。',
          ref: { label: 'Clojure 入门', url: 'https://clojure.org/guides/learn_clojure' }
        },
        {
          title: '序列抽象与高阶函数', meta: '120 MIN',
          points: [
            'seq 抽象统一 list / vector / map / lazy-seq',
            'map / filter / reduce 惰性组合',
            '-> 与 ->> 宏改善嵌套调用的可读性',
            'transducer 消除中间集合'
          ],
          code: { lang: 'clojure', src: '(defn revenue [orders]\n  (->> orders\n       (filter #(= :paid (:status %)))\n       (map :amount)\n       (reduce + 0)))\n\n(revenue [{:status :paid :amount 9900}\n          {:status :refund :amount 500}\n          {:status :paid :amount 100}])\n;; => 10000' },
          pitfall: '把惰性序列当已求值结果反复使用，可能重复计算或持有大对象。',
          homework: '用 ->> 实现一个多步数据清洗管道，并用 transducer 优化。',
          ref: { label: '序列', url: 'https://clojure.org/reference/sequences' }
        },
        {
          title: '宏与并发原语', meta: '120 MIN',
          points: [
            '宏接收代码数据，返回代码数据',
            'atom 做无协调状态，ref + STM 做事务',
            'agent 做异步更新',
            'core.async 用 channel 组织流程'
          ],
          code: { lang: 'clojure', src: '(def counter (atom 0))\n\n(dotimes [_ 1000]\n  (swap! counter inc))\n\n@counter   ; => 1000\n\n(defmacro unless [test & body]\n  `(if (not ~test) (do ~@body)))\n\n(unless false (println "执行了"))' },
          pitfall: '用宏做本可以写成函数的事，导致无法组合、难以调试。',
          homework: '用 atom 实现一个线程安全的内存缓存，带过期时间。',
          ref: { label: '并发', url: 'https://clojure.org/reference/atoms' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '数据导向设计', desc: '用 map 与 spec 描述领域，而不是层层类继承。' },
    { tag: '技能扩展', title: 'REPL 驱动开发', desc: '编辑器集成、inline eval、测试即 REPL 会话。' },
    { tag: '领域扩展', title: 'ClojureScript 前端', desc: 'Reagent / re-frame，用函数式写 React。' }
  ],
  projects: [
    { level: 'L1', title: '日志统计器', desc: '序列变换、聚合、REPL 调试。', weeks: '3 天', stack: 'Clojure' },
    { level: 'L2', title: '规则引擎', desc: 'DSL、数据驱动、可测试。', weeks: '2 周', stack: 'Clojure' },
    { level: 'L3', title: '实时数据看板', desc: 'Ring + WebSocket + ClojureScript。', weeks: '3 周', stack: 'Clojure' }
  ],
  ecosystem: [
    { name: 'Leiningen / deps.edn', desc: '构建与依赖管理' },
    { name: 'Ring / Compojure', desc: 'Web 基础栈' },
    { name: 're-frame', desc: 'ClojureScript 状态管理' }
  ]
});

window.LANGS.push({
  id: 'ocaml',
  name: 'OCaml',
  cn: '工业级函数式',
  cats: ['functional', 'systems'],
  tags: ['编译器', '金融', '形式化'],
  difficulty: 4,
  depth: 'core',
  version: '5.3',
  year: 1996,
  typing: '静态强类型（HM 推断）',
  paradigm: '函数式 + 命令式 + 面向对象',
  positioning: '写编译器和金融系统的高可靠工具',
  blurb: '类型推断强大到几乎不用写类型，模式匹配干净利落。Rust 的很多设计灵感来自它。',
  teacherNote: 'OCaml 是「学一门，通一片」的语言：代数数据类型、模式匹配、模块系统，这些概念在 Rust / Swift / Kotlin 里都能看到影子。<strong>建议直接拿它写一个解释器</strong>，比做练习题有效十倍。',
  useCases: ['编译器与静态分析', '金融交易系统', '形式化验证工具', '区块链与协议实现'],
  official: [
    { label: 'OCaml 官方文档', url: 'https://ocaml.org/docs', note: '含中文社区资源' },
    { label: 'Real World OCaml', url: 'https://dev.realworldocaml.org/', note: '免费在线书' },
    { label: 'OPAM', url: 'https://opam.ocaml.org/', note: '包管理' }
  ],
  video: [
    { label: 'OCaml 官方频道', url: 'https://www.youtube.com/@OCamlWorkshops', note: '工作坊' },
    { label: 'Jane Street 技术分享', url: 'https://www.youtube.com/@JaneStreet', note: '工业实践' }
  ],
  curriculum: [
    {
      no: '01', title: '类型与模块', goal: 'ADT、模式匹配、模块系统',
      lessons: [
        {
          title: '代数数据类型与递归', meta: '120 MIN',
          points: [
            'type 定义变体类型，构造器可携带数据',
            '递归类型天然适合树与表达式',
            'match 穷尽检查，编译器会提示遗漏',
            'option / result 替代 null 与异常'
          ],
          code: { lang: 'ocaml', src: 'type expr =\n  | Num of int\n  | Add of expr * expr\n  | Mul of expr * expr\n\nlet rec eval = function\n  | Num n -> n\n  | Add (a, b) -> eval a + eval b\n  | Mul (a, b) -> eval a * eval b\n\nlet () = Printf.printf "%d\\n" (eval (Add (Num 2, Mul (Num 3, Num 4))))' },
          pitfall: '在模式匹配里用 _ 兜底，新增构造器时编译器不再提醒你。',
          homework: '扩展表达式求值器，支持变量绑定与 let 表达式。',
          ref: { label: 'OCaml 入门', url: 'https://ocaml.org/docs/values-and-functions' }
        },
        {
          title: '模块、函子与接口', meta: '120 MIN',
          points: [
            'module 封装实现，sig 定义接口',
            '函子（functor）是「模块的函数」，做参数化抽象',
            'first-class module 让模块成为值',
            '接口与实现分离，便于替换与测试'
          ],
          code: { lang: 'ocaml', src: 'module type STORE = sig\n  type t\n  val empty : t\n  val add : string -> t -> t\n  val mem : string -> t -> bool\nend\n\nmodule SetStore : STORE = struct\n  type t = Set.Make(String).t\n  let empty = Set.Make(String).empty\n  let add = Set.Make(String).add\n  let mem = Set.Make(String).mem\nend' },
          pitfall: '过早抽象成函子，结果类型签名复杂到没人愿意用。',
          homework: '用模块类型抽象一个存储接口，分别实现内存与文件版本。',
          ref: { label: '模块系统', url: 'https://ocaml.org/docs/modules' }
        },
        {
          title: '并发与性能', meta: '120 MIN',
          points: [
            'OCaml 5 引入多核运行时与 effect handlers',
            'Domain 是真正的并行执行单元',
            'GC 分代设计降低停顿',
            'flambda 优化器提升内联与特化'
          ],
          code: { lang: 'ocaml', src: 'let () =\n  let domains = List.init 4 (fun i ->\n    Domain.spawn (fun () ->\n      let acc = ref 0 in\n      for j = 1 to 1_000_000 do acc := !acc + i * j done;\n      !acc))\n  in\n  let total = List.fold_left ( + ) 0 (List.map Domain.join domains) in\n  Printf.printf "total=%d\\n" total' },
          pitfall: '在 Domain 之间共享可变引用，没有同步就会数据竞争。',
          homework: '把一段计算密集代码改成多 Domain 并行，测量加速比。',
          ref: { label: '并行编程', url: 'https://ocaml.org/docs/parallelism' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '写一个类型检查器', desc: 'HM 推断、合一算法，理解 ML 系语言的类型系统。' },
    { tag: '技能扩展', title: '性能剖析', desc: 'memtrace、flambda、OCaml 的分配与 GC 行为。' },
    { tag: '领域扩展', title: '形式化验证', desc: 'Coq / F* 与 OCaml 的关系，提取可执行代码。' }
  ],
  projects: [
    { level: 'L1', title: '表达式计算器', desc: 'AST、求值、错误处理。', weeks: '3 天', stack: 'OCaml' },
    { level: 'L2', title: '小型语言解释器', desc: '词法、语法、类型检查、求值。', weeks: '3 周', stack: 'OCaml' },
    { level: 'L3', title: 'HTTP 服务', desc: 'Dream / Cohttp，路由与中间件。', weeks: '2 周', stack: 'OCaml' }
  ],
  ecosystem: [
    { name: 'Dune', desc: '构建系统' },
    { name: 'OPAM', desc: '包管理' },
    { name: 'Dream', desc: '现代 Web 框架' }
  ]
});

window.LANGS.push({
  id: 'solidity',
  name: 'Solidity',
  cn: '智能合约语言',
  cats: ['backend'],
  tags: ['区块链', '合约', '安全'],
  difficulty: 4,
  depth: 'core',
  version: '0.8.x',
  year: 2014,
  typing: '静态强类型',
  paradigm: '面向合约',
  positioning: 'EVM 上写不可篡改逻辑的语言',
  blurb: '代码部署后基本改不了，转账错了也退不回。这里的「安全」不是最佳实践，是生死线。',
  teacherNote: '学 Solidity 的第一课不是语法，是<strong>攻击面</strong>：重入、整数溢出、权限、随机数、预言机操纵。0.8 之后溢出默认检查，但重入和权限仍然靠设计。先在测试网把漏洞亲手打一遍，再写业务。',
  useCases: ['DeFi 协议', 'NFT 与数字藏品', 'DAO 与治理', '链上身份与凭证'],
  official: [
    { label: 'Solidity 官方文档', url: 'https://docs.soliditylang.org/', note: '含安全考虑章节' },
    { label: 'Foundry 手册', url: 'https://book.getfoundry.sh/', note: '主流开发框架' },
    { label: 'OpenZeppelin 合约库', url: 'https://docs.openzeppelin.com/contracts/', note: '标准实现' }
  ],
  video: [
    { label: 'Cyfrin Updraft', url: 'https://updraft.cyfrin.io/', note: '免费系统课' },
    { label: 'Patrick Collins', url: 'https://www.youtube.com/@PatrickCollins', note: '实战教程' }
  ],
  curriculum: [
    {
      no: '01', title: '合约与安全', goal: '存储模型、权限、重入与测试',
      lessons: [
        {
          title: '账户、存储与 gas', meta: '120 MIN',
          points: [
            '合约代码不可变，状态存在链上，读写都要付费',
            'storage 贵，memory 便宜，calldata 只读',
            '每个地址有 nonce 与 balance，合约也能收款',
            'event 比 storage 便宜，适合留痕'
          ],
          code: { lang: 'solidity', src: '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\n\ncontract Counter {\n    uint256 public count;\n    event Incremented(address indexed who, uint256 value);\n\n    function inc() external {\n        unchecked { count += 1; }   // 确认不会溢出才用\n        emit Incremented(msg.sender, count);\n    }\n}' },
          pitfall: '把大数组存进 storage 并在循环里读写，gas 费能烧掉一个钱包。',
          homework: '部署一个计数器，对比 event 与 storage 写入的 gas 差。',
          ref: { label: '合约结构', url: 'https://docs.soliditylang.org/en/latest/structure-of-a-contract.html' }
        },
        {
          title: '权限、重入与外部调用', meta: '150 MIN',
          points: [
            'checks-effects-interactions 顺序是防重入的基本功',
            'transfer / call 要处理失败，不要假设一定成功',
            'Ownable / AccessControl 管理权限',
            '不要用 block.timestamp 或 blockhash 做随机数'
          ],
          code: { lang: 'solidity', src: 'function withdraw() external {\n    uint256 amount = balances[msg.sender];\n    require(amount > 0, "nothing to withdraw");\n\n    balances[msg.sender] = 0;              // 先改状态\n    (bool ok, ) = msg.sender.call{value: amount}("");\n    require(ok, "transfer failed");        // 再外部调用\n}' },
          pitfall: '先转账再扣余额，攻击者用 fallback 重入把合约掏空。',
          homework: '写一个有漏洞的银行合约，再写攻击合约复现，最后修复。',
          ref: { label: '安全考虑', url: 'https://docs.soliditylang.org/en/latest/security-considerations.html' }
        },
        {
          title: 'Foundry 测试与部署', meta: '120 MIN',
          points: [
            'forge test 用 Solidity 写测试，速度快',
            'fork 主网状态做集成测试',
            'fuzz 测试自动找边界',
            '部署脚本与多链配置分离'
          ],
          code: { lang: 'solidity', src: 'contract CounterTest is Test {\n    Counter c;\n\n    function setUp() public { c = new Counter(); }\n\n    function test_Inc() public {\n        c.inc();\n        assertEq(c.count(), 1);\n    }\n\n    function testFuzz_Inc(uint8 n) public {\n        for (uint i = 0; i < n; i++) c.inc();\n        assertEq(c.count(), n);\n    }\n}' },
          pitfall: '只在本地测通过就上主网，没做 fork 测试和审计。',
          homework: '用 Foundry 写一个 ERC20 合约与完整测试，部署到测试网。',
          ref: { label: 'Foundry 测试', url: 'https://book.getfoundry.sh/forge/tests' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'EVM 与字节码', desc: '栈机、内存扩展成本、storage slot 打包，读懂 gas 报告。' },
    { tag: '技能扩展', title: '审计方法', desc: '威胁建模、静态分析（Slither）、形式化验证（Certora）。' },
    { tag: '领域扩展', title: 'Layer 2 与跨链', desc: 'Rollup、桥接风险、消息传递模型。' }
  ],
  projects: [
    { level: 'L1', title: 'ERC20 代币', desc: '标准实现、测试、测试网部署。', weeks: '1 周', stack: 'Foundry' },
    { level: 'L2', title: 'NFT 铸造合约', desc: '元数据、白名单、版税。', weeks: '2 周', stack: 'Solidity' },
    { level: 'L3', title: '质押协议', desc: '奖励计算、紧急暂停、审计报告。', weeks: '4 周', stack: 'DeFi' }
  ],
  ecosystem: [
    { name: 'Foundry', desc: 'Rust 写的快速开发测试框架' },
    { name: 'Hardhat', desc: 'JS 生态开发环境' },
    { name: 'OpenZeppelin', desc: '经过审计的标准合约库' }
  ]
});

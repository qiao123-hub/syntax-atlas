/* 语言课程数据 · 第二部分：移动端 */
window.LANGS = window.LANGS || [];

window.LANGS.push({
  id: 'java',
  name: 'Java',
  cn: 'JVM 企业级主力',
  cats: ['mobile', 'backend'],
  tags: ['后端', 'Android', '企业系统'],
  difficulty: 3,
  depth: 'full',
  version: '21 LTS / 25 LTS',
  year: 1995,
  typing: '静态强类型',
  paradigm: '面向对象 / 函数式',
  positioning: '大型企业系统与 Android 的工业级语言',
  blurb: 'Java 的语法不性感，但它的运行时、工具链和工程规范，是十年不塌的地基。',
  teacherNote: '学 Java 要分两条线：语言线（泛型、集合、并发）和平台线（JVM、构建、框架）。<strong>不要一上来就学 Spring</strong>，先把集合与并发写熟，否则你只是在背注解。Java 21 的虚拟线程是一次真正的范式变化，值得单独花时间。',
  useCases: ['企业后端与微服务', 'Android 原生开发', '大数据生态（Spark / Flink）', '金融与中间件'],
  official: [
    { label: 'dev.java 官方学习站', url: 'https://dev.java/learn/', note: '官方教程' },
    { label: 'Java SE API 文档', url: 'https://docs.oracle.com/en/java/javase/21/docs/api/', note: '常查' },
    { label: 'JEP 索引', url: 'https://openjdk.org/jeps/0', note: '看语言演进' }
  ],
  video: [
    { label: 'freeCodeCamp · Java 全课程', url: 'https://www.youtube.com/@freecodecamp', note: '英文 · 基础向' },
    { label: 'Java Brains · Spring 系列', url: 'https://www.youtube.com/@Java.Brains', note: '框架入门' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与集合', goal: '掌握类型系统、集合框架与泛型',
      lessons: [
        {
          title: 'JVM、字节码与工具链', meta: '90 MIN',
          points: [
            '源码编译成字节码，由 JVM 解释 + JIT 编译执行',
            'JDK = JRE + 编译器 + 诊断工具（jcmd、jstack、jmap）',
            '用 SDKMAN 或 foojay 管理多版本 JDK',
            'Java 每半年一个版本，每两年一个 LTS'
          ],
          code: { lang: 'bash', src: 'sdk install java 21.0.5-tem\njava -version\njavac -d out src/Main.java\njava -cp out Main' },
          pitfall: '把 JRE 当 JDK 装，结果找不到 javac。',
          homework: '用 jcmd 查看一个运行中进程的堆信息与线程数。',
          ref: { label: 'JVM 规范', url: 'https://docs.oracle.com/javase/specs/jvms/se21/html/index.html' }
        },
        {
          title: '类型、对象与不可变性', meta: '120 MIN',
          points: [
            '基本类型与包装类型：自动装箱有缓存与空指针风险',
            'equals 与 hashCode 必须成对重写',
            'record 适合做值对象，天然不可变且自动生成方法',
            'final 约束引用不变，不保证对象内部不变'
          ],
          code: { lang: 'java', src: 'public record Money(long cents, String currency) {\n    public Money {\n        if (cents < 0) throw new IllegalArgumentException("金额不能为负");\n    }\n    public Money plus(Money other) {\n        if (!currency.equals(other.currency)) throw new IllegalArgumentException("币种不同");\n        return new Money(cents + other.cents, currency);\n    }\n}' },
          pitfall: '用 == 比较 String 或包装类型。只有基本类型才该用 ==。',
          homework: '把订单金额从 double 改为 long 分或 BigDecimal，说明理由。',
          ref: { label: 'Record 类', url: 'https://dev.java/learn/records/' }
        },
        {
          title: '集合框架与泛型', meta: '150 MIN',
          points: [
            'ArrayList 随机访问快，LinkedList 几乎总是更慢，别迷信',
            'HashMap 无序，LinkedHashMap 保插入序，TreeMap 排序',
            '泛型在编译期擦除，运行时拿不到类型参数',
            'PECS 原则：生产者 extends，消费者 super'
          ],
          code: { lang: 'java', src: 'Map<String, List<Order>> byRegion = new HashMap<>();\nfor (Order o : orders) {\n    byRegion.computeIfAbsent(o.region(), k -> new ArrayList<>()).add(o);\n}\n\nList<Order> sorted = orders.stream()\n    .filter(o -> o.amount() > 100)\n    .sorted(Comparator.comparing(Order::createdAt).reversed())\n    .toList();' },
          pitfall: '在 for-each 里增删集合元素，抛 ConcurrentModificationException。用 Iterator.remove 或 removeIf。',
          homework: '用 Stream 完成分组、排序、TopN，并与循环版本对比可读性。',
          ref: { label: '集合框架', url: 'https://dev.java/learn/api/collections-framework/' }
        }
      ]
    },
    {
      no: '02', title: '并发与运行时', goal: '写出正确的多线程代码，理解 JVM 内存模型',
      lessons: [
        {
          title: '线程、线程池与虚拟线程', meta: '150 MIN',
          points: [
            '不要 new Thread，用线程池或虚拟线程',
            '虚拟线程适合大量阻塞 I/O，不适合 CPU 密集',
            'CompletableFuture 组合异步任务，注意异常传播',
            '共享可变状态优先用不可变对象或无共享设计'
          ],
          code: { lang: 'java', src: 'try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n    List<Future<String>> futures = urls.stream()\n        .map(url -> executor.submit(() -> fetch(url)))\n        .toList();\n    for (var f : futures) System.out.println(f.get());\n}' },
          pitfall: '在虚拟线程里用 synchronized 长时间持锁，会导致载体线程被钉住（pinning）。',
          homework: '用虚拟线程并发抓取 1000 个 URL，对比固定线程池的耗时。',
          ref: { label: '虚拟线程', url: 'https://dev.java/learn/new-features/virtual-threads/' }
        },
        {
          title: 'JVM 内存、GC 与诊断', meta: '120 MIN',
          points: [
            '堆分新生代与老年代，GC 目标是降低停顿而不是「清干净」',
            'G1 是默认收集器，大堆低延迟可考虑 ZGC',
            '内存泄漏的常见来源：静态集合、监听器未注销、ThreadLocal',
            '用 jstack 看死锁，用 jcmd + JFR 看分配热点'
          ],
          code: { lang: 'bash', src: 'jcmd 1234 GC.heap_info\njcmd 1234 Thread.print > threads.txt\njcmd 1234 JFR.start duration=60s filename=rec.jfr\njfr print --events jdk.GarbageCollection rec.jfr' },
          pitfall: '一遇 Full GC 就调大堆。先看是谁在分配、谁在持有引用。',
          homework: '制造一个静态 Map 导致的内存泄漏，用 JFR 或 heap dump 定位。',
          ref: { label: 'JFR 文档', url: 'https://docs.oracle.com/javase/21/docs/api/jdk.jfr/jdk/jfr/package-summary.html' }
        }
      ]
    },
    {
      no: '03', title: '服务端工程', goal: '用 Spring Boot 交付可运行的服务',
      lessons: [
        {
          title: '构建工具：Maven 与 Gradle', meta: '90 MIN',
          points: [
            'Maven 用约定优于配置，Gradle 用 DSL 换灵活',
            '依赖冲突用 dependency:tree / dependencies 排查',
            'BOM 统一版本，避免手写版本号',
            '构建要可重复：锁定插件版本，CI 与本地一致'
          ],
          code: { lang: 'kotlin', src: 'plugins {\n    java\n    id("org.springframework.boot") version "3.4.0"\n}\n\ndependencies {\n    implementation(platform("org.springframework.boot:spring-boot-dependencies:3.4.0"))\n    implementation("org.springframework.boot:spring-boot-starter-web")\n    testImplementation("org.springframework.boot:spring-boot-starter-test")\n}' },
          pitfall: '在 pom 里到处写版本号，升级时漏改一个就出现难查的冲突。',
          homework: '用 Gradle 建一个多模块项目：api、core、infra。',
          ref: { label: 'Gradle 用户手册', url: 'https://docs.gradle.org/current/userguide/userguide.html' }
        },
        {
          title: 'Spring Boot：分层与依赖注入', meta: '150 MIN',
          points: [
            'Controller 只做协议转换，业务放 Service',
            '构造器注入优于字段注入，依赖关系显式',
            '配置用 @ConfigurationProperties 绑定，别散落 @Value',
            '统一异常处理用 @RestControllerAdvice'
          ],
          code: { lang: 'java', src: '@RestController\n@RequestMapping("/orders")\nclass OrderController {\n    private final OrderService service;\n    OrderController(OrderService service) { this.service = service; }\n\n    @GetMapping("/{id}")\n    OrderView get(@PathVariable String id) {\n        return service.find(id).orElseThrow(() -> new NotFoundException(id));\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    OrderView create(@Valid @RequestBody CreateOrder cmd) {\n        return service.create(cmd);\n    }\n}' },
          pitfall: 'Controller 里写业务逻辑和事务边界，最后无法复用也无法测试。',
          homework: '实现订单创建与查询，加参数校验与统一错误响应。',
          ref: { label: 'Spring Boot 文档', url: 'https://docs.spring.io/spring-boot/index.html' }
        },
        {
          title: '持久化、事务与测试', meta: '150 MIN',
          points: [
            '@Transactional 只对运行时异常默认回滚，检查异常要显式声明',
            'N+1 查询用 fetch join 或批量加载解决',
            '测试分三层：单元、切片（@WebMvcTest）、集成（Testcontainers）',
            '数据库迁移用 Flyway / Liquibase，不用手工改表'
          ],
          code: { lang: 'java', src: '@Entity\nclass Order {\n    @Id @GeneratedValue(strategy = GenerationType.UUID)\n    UUID id;\n\n    @ManyToOne(fetch = FetchType.LAZY, optional = false)\n    Customer customer;\n\n    @OneToMany(mappedBy = "order", cascade = ALL, orphanRemoval = true)\n    List<OrderItem> items = new ArrayList<>();\n}\n\n@Query("select o from Order o join fetch o.items where o.id = :id")\nOptional<Order> findWithItems(UUID id);' },
          pitfall: '在事务外访问懒加载集合，抛 LazyInitializationException。要么 fetch join，要么在事务内转 DTO。',
          homework: '用 Testcontainers 起一个 PostgreSQL，写一个完整的下单集成测试。',
          ref: { label: 'Spring Data JPA', url: 'https://docs.spring.io/spring-data/jpa/reference/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'JVM 字节码与类加载', desc: '读 javap -c 输出，理解常量池、方法区与双亲委派。' },
    { tag: '技能扩展', title: '可观测性', desc: 'Micrometer + OpenTelemetry，把日志、指标、链路串起来。' },
    { tag: '领域扩展', title: 'Android 方向', desc: '从 Java 迁到 Kotlin，学习 Compose 与 Android 生命周期。' },
    { tag: '领域扩展', title: '大数据', desc: 'Spark / Flink 的 JVM 内存模型与序列化开销。' }
  ],
  projects: [
    { level: 'L1', title: '命令行记账本', desc: '集合、文件持久化、异常处理。', weeks: '1 周', stack: 'SE' },
    { level: 'L2', title: '并发爬虫', desc: '虚拟线程 + 限流 + 结果落库。', weeks: '2 周', stack: '21+' },
    { level: 'L3', title: '订单微服务', desc: 'Spring Boot + JPA + 事务 + Testcontainers。', weeks: '3 周', stack: 'Spring' }
  ],
  ecosystem: [
    { name: 'Spring Boot', desc: '企业级应用的事实标准框架' },
    { name: 'Testcontainers', desc: '用真实容器做集成测试' },
    { name: 'GraalVM', desc: '原生镜像编译，启动时间进入毫秒级' }
  ]
});

window.LANGS.push({
  id: 'kotlin',
  name: 'Kotlin',
  cn: 'Android 首选',
  cats: ['mobile', 'backend'],
  tags: ['Android', 'Compose', '跨平台', 'JVM'],
  difficulty: 2,
  depth: 'full',
  version: '2.1 / K2 编译器 · Android 15',
  year: 2011,
  typing: '静态强类型（含空安全）',
  paradigm: '面向对象 / 函数式',
  positioning: 'Android 官方首选，也在向多平台延伸',
  blurb: '把 Java 的样板代码砍掉，把空指针从运行时挪到编译期。写起来像脚本，跑起来在 JVM 上。',
  teacherNote: 'Kotlin 的语法糖很多，但真正重要的是三件事：<strong>可空类型、数据类与协程</strong>。Android 方向还要额外吃透生命周期与 Compose 的重组机制，否则你会写出「看起来能跑、旋转屏幕就崩」的界面。这门课按真实交付顺序排：先能写，再能画，再能存，最后能发版。',
  useCases: ['Android 原生应用', 'Kotlin Multiplatform 跨端', '后端服务（Ktor / Spring）', 'Gradle 构建脚本'],
  official: [
    { label: 'Kotlin 官方文档', url: 'https://kotlinlang.org/docs/home.html', note: '有中文' },
    { label: 'Android 开发者指南', url: 'https://developer.android.com/guide', note: '平台知识' },
    { label: 'Compose 文档', url: 'https://developer.android.com/develop/ui/compose/documentation', note: '声明式 UI' },
    { label: 'Android 架构指南', url: 'https://developer.android.com/topic/architecture', note: '分层与状态' }
  ],
  video: [
    { label: 'Android Developers · 官方频道', url: 'https://www.youtube.com/@AndroidDevelopers', note: 'Compose 与平台更新' },
    { label: 'Kotlin · 官方频道', url: 'https://www.youtube.com/@Kotlin', note: '语言特性讲解' },
    { label: 'freeCodeCamp · Kotlin 课程', url: 'https://www.youtube.com/@freecodecamp', note: '英文 · 基础' }
  ],
  curriculum: [
    {
      no: '01', title: '语言核心', goal: '空安全、数据建模与协程，先把 Kotlin 写对',
      lessons: [
        {
          title: '可空类型与安全调用', meta: '90 MIN',
          points: [
            '类型系统区分 T 与 T?，编译器强制处理空值',
            '?. 安全调用、?: 提供默认值、!! 是「我保证」的炸弹',
            'lateinit 只用于依赖注入等场景，val 用 by lazy',
            '平台类型来自 Java 互操作，要主动标注'
          ],
          code: { lang: 'kotlin', src: 'data class User(val id: String, val nickname: String?)\n\nfun displayName(user: User): String =\n    user.nickname?.takeIf { it.isNotBlank() } ?: "匿名用户"\n\nval length = user.nickname?.length ?: 0   // 不需要判空' },
          pitfall: '用 !! 图省事，等于把 Kotlin 的空安全退回 Java 水平。',
          homework: '把一段带多层判空的 Java 代码改写成 Kotlin 的安全调用链。',
          ref: { label: '空安全', url: 'https://kotlinlang.org/docs/null-safety.html' }
        },
        {
          title: '数据类、密封类与扩展函数', meta: '120 MIN',
          points: [
            'data class 自动生成 equals / hashCode / copy / toString',
            'sealed class 表达受限层级，配合 when 做穷尽匹配',
            '扩展函数不修改原类，只是静态解析的语法糖',
            '作用域函数 let / run / apply / also 各有适用场景'
          ],
          code: { lang: 'kotlin', src: 'sealed interface UiState {\n    data object Loading : UiState\n    data class Ready(val items: List<Order>) : UiState\n    data class Failed(val message: String) : UiState\n}\n\nfun render(state: UiState) = when (state) {\n    UiState.Loading -> showSpinner()\n    is UiState.Ready -> showList(state.items)\n    is UiState.Failed -> showError(state.message)\n}   // 不需要 else，新增分支会编译报错' },
          pitfall: '滥用 apply 写一长串配置，可读性反而下降。超过 5 行就拆函数。',
          homework: '用 sealed 类建模一个下载任务的状态机。',
          ref: { label: '密封类', url: 'https://kotlinlang.org/docs/sealed-classes.html' }
        },
        {
          title: '协程与结构化并发', meta: '150 MIN',
          points: [
            'suspend 函数不阻塞线程，挂起后由调度器恢复',
            'CoroutineScope 决定生命周期，viewModelScope 随页面销毁',
            '结构化并发保证子协程不泄漏',
            'Dispatchers.IO / Default / Main 各司其职'
          ],
          code: { lang: 'kotlin', src: 'viewModelScope.launch {\n    val orders = runCatching { repo.loadOrders() }\n        .getOrElse { emptyList() }\n    _state.value = UiState.Ready(orders)\n}\n\n// 并发请求\nval (user, feed) = coroutineScope {\n    val u = async { api.user() }\n    val f = async { api.feed() }\n    u.await() to f.await()\n}' },
          pitfall: '在 GlobalScope 里启动协程，页面销毁后任务仍在跑，回调更新已销毁的 UI。',
          homework: '实现一个页面：并发加载用户与订单，任一失败时展示可重试的错误态。',
          ref: { label: '协程指南', url: 'https://kotlinlang.org/docs/coroutines-guide.html' }
        }
      ]
    },
    {
      no: '02', title: 'Android 与 Compose', goal: '理解生命周期与重组，能画出第一个真实界面',
      lessons: [
        {
          title: 'Activity、生命周期与状态保存', meta: '120 MIN',
          points: [
            '配置变更（旋转、深色模式）会重建 Activity',
            'ViewModel 存活于配置变更，适合持有页面状态',
            'SavedStateHandle 处理进程被杀后的恢复',
            '不要在 onDestroy 之后持有 Context'
          ],
          code: { lang: 'kotlin', src: 'class OrderViewModel(\n    private val repo: OrderRepository,\n    saved: SavedStateHandle,\n) : ViewModel() {\n    private val _state = MutableStateFlow<UiState>(UiState.Loading)\n    val state: StateFlow<UiState> = _state.asStateFlow()\n\n    init { refresh() }\n\n    fun refresh() = viewModelScope.launch {\n        _state.value = UiState.Loading\n        _state.value = runCatching { repo.load() }\n            .fold({ UiState.Ready(it) }, { UiState.Failed(it.message ?: "未知错误") })\n    }\n}' },
          pitfall: '把网络请求写在 Activity 里，旋转屏幕就重复请求并泄漏。',
          homework: '用 ViewModel + StateFlow 重构一个列表页，验证旋转后数据不丢。',
          ref: { label: '应用架构指南', url: 'https://developer.android.com/topic/architecture' }
        },
        {
          title: 'Compose：声明式 UI 与重组', meta: '150 MIN',
          points: [
            'UI = f(state)，状态变化驱动重组',
            'remember 保存跨重组状态，rememberSaveable 跨进程重建',
            '重组要幂等，不要在组合函数里做副作用',
            'LazyColumn 只组合可见项，key 要稳定'
          ],
          code: { lang: 'kotlin', src: '@Composable\nfun OrderList(state: UiState, onRetry: () -> Unit) {\n    when (state) {\n        UiState.Loading -> CircularProgressIndicator()\n        is UiState.Failed -> Column {\n            Text(state.message)\n            Button(onClick = onRetry) { Text("重试") }\n        }\n        is UiState.Ready -> LazyColumn {\n            items(state.items, key = { it.id }) { order ->\n                OrderRow(order)\n            }\n        }\n    }\n}' },
          pitfall: '在 Composable 里直接启动协程或发请求，重组一次发一次。用 LaunchedEffect + key。',
          homework: '写一个带下拉刷新与分页的列表，处理加载、空、错误三种状态。',
          ref: { label: 'Compose 思维模型', url: 'https://developer.android.com/develop/ui/compose/mental-model' }
        },
        {
          title: 'Navigation：多页面与参数传递', meta: '120 MIN',
          points: [
            'NavHost + composable 声明路由，取代 Fragment 事务',
            '参数走 route 占位符，类型化路由避免字符串拼错',
            '返回栈行为决定用户按返回键看到什么',
            '单 Activity 多页面是当前主流结构'
          ],
          code: { lang: 'kotlin', src: 'NavHost(navController, startDestination = "orders") {\n    composable("orders") {\n        OrderListScreen(\n            state = state,\n            onOpen = { id -> navController.navigate("order/$id") },\n        )\n    }\n    composable(\n        route = "order/{orderId}",\n        arguments = listOf(navArgument("orderId") { type = NavType.StringType }),\n    ) { entry ->\n        val id = entry.arguments?.getString("orderId").orEmpty()\n        OrderDetailScreen(id, onBack = navController::popBackStack)\n    }\n}' },
          pitfall: '在页面里直接持有 navController 做跳转，导致 Composable 无法预览与复用。传 lambda。',
          homework: '把列表页拆成「列表 → 详情 → 编辑」三条路由，并处理详情页删除后的返回栈。',
          ref: { label: 'Navigation Compose', url: 'https://developer.android.com/develop/ui/compose/navigation' }
        }
      ]
    },
    {
      no: '03', title: '数据与架构', goal: '网络、本地库、依赖注入，做成可维护的多层结构',
      lessons: [
        {
          title: '网络层：Retrofit、序列化与 Repository', meta: '150 MIN',
          points: [
            '接口用 suspend 声明，调用方直接拿结果，不写回调',
            'DTO 与领域模型分开，接口字段变化不外溢到 UI',
            'Repository 统一缓存、重试与错误翻译',
            '错误要分类型：网络失败、HTTP 错误、解析失败'
          ],
          code: { lang: 'kotlin', src: 'interface OrderApi {\n    @GET("orders")\n    suspend fun list(@Query("page") page: Int): List<OrderDto>\n}\n\nclass OrderRepository(\n    private val api: OrderApi,\n    private val dao: OrderDao,\n) {\n    suspend fun load(page: Int): Result<List<Order>> = runCatching {\n        api.list(page).map { it.toDomain() }\n            .also { dao.upsertAll(it) }\n    }\n}' },
          pitfall: '把 Retrofit 的 Response 直接扔给 UI 层，等于把后端字段名写进界面代码。',
          homework: '接一个公开 API，完成「列表 + 分页 + 错误重试」，并用 MockWebServer 测三种失败。',
          ref: { label: '网络与数据层', url: 'https://developer.android.com/topic/architecture/data-layer' }
        },
        {
          title: 'Room 与离线优先', meta: '150 MIN',
          points: [
            'Entity / Dao / Database 三层，查询返回 Flow 自动推送变化',
            '数据库是唯一可信源，网络只负责同步',
            '迁移脚本必须写，fallbackToDestructiveMigration 只用于开发',
            '索引与分页查询决定大表性能'
          ],
          code: { lang: 'kotlin', src: '@Entity(tableName = "orders")\ndata class OrderEntity(\n    @PrimaryKey val id: String,\n    val title: String,\n    val updatedAt: Long,\n)\n\n@Dao\ninterface OrderDao {\n    @Query("SELECT * FROM orders ORDER BY updatedAt DESC")\n    fun observeAll(): Flow<List<OrderEntity>>\n\n    @Upsert\n    suspend fun upsertAll(items: List<OrderEntity>)\n}' },
          pitfall: '界面直接读网络结果、数据库只当缓存，断网就白屏。反过来才对。',
          homework: '做一个离线可读的列表：断网启动能看到上次数据，联网后自动增量更新。',
          ref: { label: 'Room 文档', url: 'https://developer.android.com/training/data-storage/room' }
        },
        {
          title: '依赖注入 Hilt 与模块化', meta: '120 MIN',
          points: [
            '构造函数注入优先，字段注入只用于框架托管类',
            'Module + @Provides 提供接口实现，Scope 决定实例生命周期',
            '按功能分包（feature / data / core），不要按类型分包',
            '依赖图清晰，测试时才能整体替换'
          ],
          code: { lang: 'kotlin', src: '@Module\n@InstallIn(SingletonComponent::class)\nobject DataModule {\n    @Provides @Singleton\n    fun provideApi(): OrderApi = Retrofit.Builder()\n        .baseUrl(BASE_URL)\n        .addConverterFactory(Json.asConverterFactory("application/json".toMediaType()))\n        .build()\n        .create(OrderApi::class.java)\n}\n\n@HiltViewModel\nclass OrderViewModel @Inject constructor(\n    private val repo: OrderRepository,\n) : ViewModel()' },
          pitfall: '到处用 Singleton，内存里堆满长生命周期对象，还让测试互相污染。',
          homework: '把现有项目改成 Hilt，注入 Repository 与 Api，并在测试里替换成 Fake。',
          ref: { label: 'Hilt 指南', url: 'https://developer.android.com/training/dependency-injection/hilt-android' }
        }
      ]
    },
    {
      no: '04', title: '性能、测试与发布', goal: '从「能跑」到「敢发版」',
      lessons: [
        {
          title: 'Compose 性能与重组优化', meta: '120 MIN',
          points: [
            '不稳定参数导致强跳过失效，用 @Immutable / 不可变集合',
            'derivedStateOf 把高频变化收敛成低频状态',
            'LazyColumn 的 key 与 contentType 影响复用效率',
            '用 Layout Inspector 的重组计数定位问题，不靠猜'
          ],
          code: { lang: 'kotlin', src: '@Immutable\ndata class OrderUi(val id: String, val title: String)\n\n@Composable\nfun OrderList(orders: List<OrderUi>) {\n    val showEmpty by remember(orders) {\n        derivedStateOf { orders.isEmpty() }\n    }\n    if (showEmpty) return EmptyState()\n\n    LazyColumn {\n        items(orders, key = { it.id }, contentType = { "order" }) { order ->\n            OrderRow(order)\n        }\n    }\n}' },
          pitfall: '给 Lambda 传入不稳定的捕获变量，每次重组都产生新实例，跳过全部失效。',
          homework: '用重组计数对比优化前后的列表滚动帧率，记录 jank 次数变化。',
          ref: { label: 'Compose 性能', url: 'https://developer.android.com/develop/ui/compose/performance' }
        },
        {
          title: '测试：单元、UI 与协程', meta: '130 MIN',
          points: [
            'ViewModel 用纯 JVM 测试 + 测试调度器，不依赖模拟器',
            'Fake 优于 Mock，能验证真实交互路径',
            'Compose UI 测试按语义节点查找，不按坐标',
            '协程测试用 runTest + TestDispatcher 控制虚拟时间'
          ],
          code: { lang: 'kotlin', src: '@Test\nfun `加载失败时展示错误态`() = runTest {\n    val vm = OrderViewModel(FakeRepo(fail = true))\n\n    advanceUntilIdle()\n\n    assertTrue(vm.state.value is UiState.Failed)\n}\n\n@Test\nfun `空列表展示占位`() {\n    composeRule.setContent { OrderList(UiState.Ready(emptyList())) {} }\n    composeRule.onNodeWithText("还没有订单").assertIsDisplayed()\n}' },
          pitfall: '只测成功路径。真实事故几乎都发生在超时、空数据、权限被拒这些分支上。',
          homework: '为核心 ViewModel 补三个失败用例，并让覆盖率在 CI 里卡住下限。',
          ref: { label: 'Android 测试', url: 'https://developer.android.com/training/testing' }
        },
        {
          title: '打包、签名与上架', meta: '110 MIN',
          points: [
            'versionCode 单调递增，versionName 面向用户',
            '签名文件与密码放本地或 CI 密钥库，绝不进 Git',
            'R8 混淆要保留反射与序列化用到的类',
            'AAB 是 Play 的默认格式，按设备分发更小的包'
          ],
          code: { lang: 'kotlin', src: 'android {\n    defaultConfig {\n        versionCode = 12\n        versionName = "1.2.0"\n    }\n    signingConfigs {\n        create("release") {\n            storeFile = file(System.getenv("KEYSTORE_PATH") ?: "release.jks")\n            storePassword = System.getenv("KEYSTORE_PASSWORD")\n            keyAlias = System.getenv("KEY_ALIAS")\n            keyPassword = System.getenv("KEY_PASSWORD")\n        }\n    }\n    buildTypes {\n        release {\n            isMinifyEnabled = true\n            signingConfig = signingConfigs.getByName("release")\n        }\n    }\n}' },
          pitfall: '把密钥硬编码进 build.gradle 再推到公开仓库，等于把应用签名送人。',
          homework: '打一个 release AAB，安装到真机验证混淆后功能正常，并写一份发版检查清单。',
          ref: { label: '应用发布准备', url: 'https://developer.android.com/studio/publish/preparing' }
        },
        {
          title: 'Kotlin Multiplatform 概览', meta: '90 MIN',
          points: [
            'expect / actual 声明平台差异实现',
            '共享业务逻辑，不强行共享 UI',
            'Ktor Client 做跨平台网络层',
            'iOS 侧以 Framework 形式集成'
          ],
          code: { lang: 'kotlin', src: '// commonMain\nexpect fun platformName(): String\n\n// androidMain\nactual fun platformName() = "Android ${Build.VERSION.SDK_INT}"\n\n// iosMain\nactual fun platformName() = UIDevice.currentDevice.systemName()' },
          pitfall: '把平台相关 API 硬塞进 commonMain，导致编译到处报错。',
          homework: '建一个 KMP 模块，共享数据模型与 API 客户端，Android 与 iOS 各写一个最小界面。',
          ref: { label: 'KMP 文档', url: 'https://kotlinlang.org/docs/multiplatform.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'Compose 重组与性能', desc: '强跳过、稳定性推断、derivedStateOf，解决列表卡顿。' },
    { tag: '技能扩展', title: '上架与合规', desc: '签名、混淆、隐私清单、Google Play 审核要点。' },
    { tag: '技能扩展', title: '后台任务与通知', desc: 'WorkManager、前台服务、精确闹钟的权限边界。' },
    { tag: '领域扩展', title: 'Ktor 后端', desc: '用同一门语言写服务端，理解协程在服务端的调度。' }
  ],
  projects: [
    { level: 'L1', title: '记账 App', desc: 'Room 持久化 + 列表 + 统计图。', weeks: '1–2 周', stack: 'Compose' },
    { level: 'L2', title: '离线优先阅读器', desc: '本地缓存、增量同步、冲突处理。', weeks: '3 周', stack: 'Room + Retrofit' },
    { level: 'L3', title: 'KMP 跨端应用', desc: '共享网络与领域层，Android/iOS 双端界面。', weeks: '4 周', stack: 'KMP' }
  ],
  ecosystem: [
    { name: 'Compose', desc: '声明式 UI，Android 官方推荐' },
    { name: 'Ktor', desc: '协程友好的网络与服务端框架' },
    { name: 'Room', desc: 'SQLite 的类型安全封装' },
    { name: 'Hilt', desc: '基于 Dagger 的官方依赖注入方案' }
  ]
});

window.LANGS.push({
  id: 'swift',
  name: 'Swift',
  cn: 'Apple 平台语言',
  cats: ['mobile'],
  tags: ['iOS', 'macOS', 'SwiftUI'],
  difficulty: 3,
  depth: 'core',
  version: '6.0',
  year: 2014,
  typing: '静态强类型（含可选类型）',
  paradigm: '面向协议 / 函数式',
  positioning: 'iOS 与 Apple 全平台的唯一现代选择',
  blurb: '语法干净，类型系统严谨，并发模型在 Swift 6 完成了一次大修。学它等于同时学 Apple 的平台规则。',
  teacherNote: 'Swift 的难点不在语法，而在<strong>内存管理与并发隔离</strong>。ARC 不是 GC，循环引用要自己断；Swift 6 的严格并发会强迫你想清楚「这段代码跑在哪个 actor 上」。这两件事想明白了，SwiftUI 就只是排版。',
  useCases: ['iOS / iPadOS 应用', 'macOS 桌面应用', 'watchOS / visionOS', '服务端（Vapor）'],
  official: [
    { label: 'Swift 官方文档', url: 'https://www.swift.org/documentation/', note: '语言与工具链' },
    { label: 'Apple 开发者教程', url: 'https://developer.apple.com/tutorials/swiftui', note: 'SwiftUI 官方课' },
    { label: 'Swift Evolution', url: 'https://github.com/swiftlang/swift-evolution', note: '语言演进提案' }
  ],
  video: [
    { label: 'Apple WWDC  sessions', url: 'https://developer.apple.com/videos/', note: '每年新特性' },
    { label: 'Stanford CS193p', url: 'https://cs193p.sites.stanford.edu/', note: 'iOS 开发经典课' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与内存', goal: '值语义、可选类型、协议与 ARC',
      lessons: [
        {
          title: '值类型与引用类型', meta: '90 MIN',
          points: [
            'struct / enum 是值类型，赋值即复制（写时复制优化）',
            'class 是引用类型，共享同一实例',
            '优先用 struct，需要身份或继承时才用 class',
            'mutating 方法才能修改 struct 自身属性'
          ],
          code: { lang: 'swift', src: 'struct Point { var x: Double; var y: Double }\nvar a = Point(x: 0, y: 0)\nvar b = a\nb.x = 10\nprint(a.x, b.x)   // 0.0 10.0\n\nfinal class Counter {\n    var value = 0\n    func inc() { value += 1 }\n}' },
          pitfall: '以为 Swift 的数组赋值是共享引用。它是值类型，写时才复制。',
          homework: '用 struct 建模订单，验证修改副本不影响原值。',
          ref: { label: '值与引用类型', url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/' }
        },
        {
          title: '可选类型与错误处理', meta: '90 MIN',
          points: [
            'Optional 是枚举 .some / .none，不是「可空指针」',
            'guard let 提前退出，比多层 if let 清晰',
            'throws / try / do-catch 处理可恢复错误',
            'try? 吞掉错误，try! 崩溃，生产代码谨慎'
          ],
          code: { lang: 'swift', src: 'enum OrderError: Error { case notFound(String), invalidAmount }\n\nfunc loadOrder(id: String) throws -> Order {\n    guard let raw = store[id] else { throw OrderError.notFound(id) }\n    guard raw.amount > 0 else { throw OrderError.invalidAmount }\n    return raw\n}\n\ndo {\n    let order = try loadOrder(id: "o_1")\n    print(order.id)\n} catch {\n    print("加载失败：\\(error)")\n}' },
          pitfall: '用 ! 强解包网络返回值，一次字段缺失就闪退。',
          homework: '设计一套网络错误枚举，区分无网络、超时、解析失败与业务错误。',
          ref: { label: '错误处理', url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/errorhandling/' }
        },
        {
          title: '协议、泛型与 ARC', meta: '120 MIN',
          points: [
            '协议 + 扩展 = 面向协议编程，默认实现可复用',
            'some / any 区分不透明类型与存在类型',
            'ARC 靠引用计数，闭包捕获 self 容易循环引用',
            'weak / unowned 打破循环，weak 需可选类型'
          ],
          code: { lang: 'swift', src: 'protocol Repository {\n    associatedtype Item\n    func all() async throws -> [Item]\n}\n\nfinal class OrderListViewModel {\n    private let repo: any Repository\n    init(repo: any Repository) { self.repo = repo }\n\n    func load() async throws -> [Order] { try await repo.all() }\n}\n\nfinal class DetailVC {\n    var onClose: (() -> Void)?\n    func bind() {\n        onClose = { [weak self] in self?.dismiss() }\n    }\n}' },
          pitfall: '在闭包里强引用 self，页面退出后不释放。用 [weak self]。',
          homework: '找出你项目里 3 处潜在的循环引用，并说明修复方式。',
          ref: { label: 'ARC', url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/' }
        }
      ]
    },
    {
      no: '02', title: '并发与 SwiftUI', goal: '写出现代、无数据竞争的界面',
      lessons: [
        {
          title: 'async/await、Task 与 actor', meta: '150 MIN',
          points: [
            'async 函数在挂起点让出线程，不阻塞主线程',
            '@MainActor 保证 UI 更新在主线程',
            'actor 用串行执行保护可变状态',
            'TaskGroup 做结构化并发，取消会向下传播'
          ],
          code: { lang: 'swift', src: '@MainActor\nfinal class FeedModel: ObservableObject {\n    @Published var items: [Post] = []\n    @Published var loading = false\n\n    func refresh() async {\n        loading = true\n        defer { loading = false }\n        items = (try? await api.posts()) ?? []\n    }\n}\n\nactor Counter {\n    private var value = 0\n    func inc() { value += 1 }\n    func current() -> Int { value }\n}' },
          pitfall: '在后台线程直接改 @Published 属性，触发「Publishing changes from background threads」警告甚至崩溃。',
          homework: '实现图片列表的并发下载，限制并发数并在单元格复用时可取消。',
          ref: { label: '并发', url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/' }
        },
        {
          title: 'SwiftUI：状态与数据流', meta: '150 MIN',
          points: [
            '@State 管视图内部值，@Binding 向下传递可写引用',
            '@Observable 宏替代 ObservableObject，减少样板',
            '视图是值的描述，body 必须无副作用',
            'List 要稳定 id，避免重复创建导致状态错乱'
          ],
          code: { lang: 'swift', src: 'struct OrderList: View {\n    @State private var model = OrderModel()\n\n    var body: some View {\n        NavigationStack {\n            List(model.orders) { order in\n                NavigationLink(order.title, value: order.id)\n            }\n            .navigationDestination(for: String.self) { id in\n                OrderDetail(id: id)\n            }\n            .task { await model.load() }\n            .refreshable { await model.load() }\n        }\n    }\n}' },
          pitfall: '在 body 里创建 ViewModel 或发请求，每次刷新都会重建。用 @State 持有。',
          homework: '做一个带搜索、分页与空状态的列表页，数据层用 protocol 抽象。',
          ref: { label: 'SwiftUI 教程', url: 'https://developer.apple.com/tutorials/swiftui' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'Swift 6 严格并发', desc: 'Sendable、全局 actor、数据竞争检查，迁移老项目的实际路径。' },
    { tag: '技能扩展', title: '上架与性能', desc: 'Instruments 查内存与卡顿，App Store 审核常见拒因。' },
    { tag: '领域扩展', title: 'Server-side Swift', desc: 'Vapor 写 API，理解与 iOS 共享模型的收益与边界。' }
  ],
  projects: [
    { level: 'L1', title: '天气 App', desc: '网络请求、错误态、SwiftUI 布局。', weeks: '1 周', stack: 'SwiftUI' },
    { level: 'L2', title: '离线笔记', desc: 'SwiftData 持久化、搜索、iCloud 同步。', weeks: '2–3 周', stack: 'SwiftData' },
    { level: 'L3', title: '完整商业应用', desc: '内购、推送、埋点、无障碍与上架。', weeks: '4 周', stack: 'iOS' }
  ],
  ecosystem: [
    { name: 'SwiftUI', desc: 'Apple 平台声明式 UI' },
    { name: 'SwiftData', desc: '官方持久化框架' },
    { name: 'Swift Package Manager', desc: '依赖管理，已取代 CocoaPods 主流地位' }
  ]
});

window.LANGS.push({
  id: 'dart',
  name: 'Dart',
  cn: 'Flutter 的语言',
  cats: ['mobile'],
  tags: ['跨平台', 'Flutter', 'Web'],
  difficulty: 2,
  depth: 'core',
  version: '3.6',
  year: 2011,
  typing: '静态强类型（含空安全）',
  paradigm: '面向对象 / 函数式',
  positioning: '一套代码跑六个平台，代价是学一套自绘 UI 体系',
  blurb: 'Dart 本身不难，难的是 Flutter 的布局约束模型。语言是入口，框架才是主课。',
  teacherNote: 'Flutter 新手 90% 的困惑来自一句话没读懂：<strong>约束向下传递，尺寸向上传递，父级决定位置</strong>。把这句话和 Row/Column/Stack 的约束行为对齐，布局就不再是玄学。',
  useCases: ['Android / iOS 跨平台应用', 'Flutter Web', '桌面端（Win/macOS/Linux）', '嵌入式与车机 UI'],
  official: [
    { label: 'Dart 语言文档', url: 'https://dart.dev/language', note: '语言导览' },
    { label: 'Flutter 文档', url: 'https://docs.flutter.dev/', note: '含中文' },
    { label: 'Flutter API', url: 'https://api.flutter.dev/', note: '查组件' }
  ],
  video: [
    { label: 'Flutter 官方频道', url: 'https://www.youtube.com/@flutterdev', note: 'Widget of the Week' },
    { label: 'freeCodeCamp · Flutter 课程', url: 'https://www.youtube.com/@freecodecamp', note: '英文 · 项目驱动' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与异步', goal: '空安全、集合、Future 与 Stream',
      lessons: [
        {
          title: '空安全与语言基础', meta: '90 MIN',
          points: [
            '默认不可空，可空类型必须显式声明并处理',
            'final 运行期赋值一次，const 编译期常量',
            '命名参数 + required 让 API 自解释',
            'extension 给已有类型加方法，不污染原类'
          ],
          code: { lang: 'dart', src: 'class Order {\n  final String id;\n  final int amountCents;\n  const Order({required this.id, required this.amountCents});\n}\n\nString label(Order? order) =>\n    order == null ? "无订单" : "订单 ${order.id}";' },
          pitfall: '用 ! 强行解包可空值，等于把空安全关掉。',
          homework: '定义一个带命名参数与校验的模型类，覆盖空值场景。',
          ref: { label: '空安全', url: 'https://dart.dev/null-safety' }
        },
        {
          title: 'Future、Stream 与 Isolate', meta: '120 MIN',
          points: [
            'Future 表示一次性异步结果，Stream 表示事件序列',
            'await for 消费 Stream，StreamController 手动控制',
            'Dart 单线程事件循环，CPU 密集任务用 Isolate',
            'compute() 是最简单的 Isolate 入口'
          ],
          code: { lang: 'dart', src: 'Stream<int> countdown(int from) async* {\n  for (var i = from; i > 0; i--) {\n    await Future.delayed(const Duration(seconds: 1));\n    yield i;\n  }\n}\n\nawait for (final n in countdown(3)) {\n  print(n);\n}' },
          pitfall: '在 UI 线程里解析超大 JSON，造成掉帧。用 compute 移到 Isolate。',
          homework: '用 Stream 实现一个搜索框防抖，300ms 内只触发一次请求。',
          ref: { label: '异步编程', url: 'https://dart.dev/libraries/async/async-await' }
        }
      ]
    },
    {
      no: '02', title: 'Flutter 框架', goal: '掌握约束布局、状态管理与工程结构',
      lessons: [
        {
          title: 'Widget、Element 与约束模型', meta: '120 MIN',
          points: [
            'Widget 是不可变配置，Element 才是实例',
            '约束向下、尺寸向上、父级定位置',
            'Expanded 分配剩余空间，Flexible 允许小于约束',
            'const 构造减少重建，是基础性能手段'
          ],
          code: { lang: 'dart', src: 'class OrderCard extends StatelessWidget {\n  const OrderCard({super.key, required this.order});\n  final Order order;\n\n  @override\n  Widget build(BuildContext context) {\n    return Padding(\n      padding: const EdgeInsets.all(16),\n      child: Row(\n        children: [\n          Expanded(child: Text(order.id)),\n          Text("¥${(order.amountCents / 100).toStringAsFixed(2)}"),\n        ],\n      ),\n    );\n  }\n}' },
          pitfall: '把 ListView 放在 Column 里不加 Expanded，直接报无界高度错误。',
          homework: '实现一个响应式详情页：宽屏左右分栏，窄屏上下堆叠。',
          ref: { label: '布局约束', url: 'https://docs.flutter.dev/ui/layout/constraints' }
        },
        {
          title: '状态管理与数据流', meta: '120 MIN',
          points: [
            'setState 只适合局部、短生命周期状态',
            'Provider / Riverpod 把状态提升到组件树之上',
            'Bloc 用事件驱动，适合复杂业务与可测试性',
            '区分 UI 状态与领域状态，别全塞进一个 model'
          ],
          code: { lang: 'dart', src: 'final ordersProvider = FutureProvider.autoDispose<List<Order>>((ref) async {\n  final api = ref.watch(apiProvider);\n  return api.fetchOrders();\n});\n\nclass OrderList extends ConsumerWidget {\n  @override\n  Widget build(BuildContext context, WidgetRef ref) {\n    final async = ref.watch(ordersProvider);\n    return async.when(\n      loading: () => const CircularProgressIndicator(),\n      error: (e, _) => Text("失败：$e"),\n      data: (items) => ListView(children: [for (final o in items) OrderCard(order: o)]),\n    );\n  }\n}' },
          pitfall: '在 build 里发请求。每次重建都会触发，必须放在生命周期或 provider 中。',
          homework: '用 Riverpod 重构一个列表页，处理加载、错误、空数据与刷新。',
          ref: { label: '状态管理', url: 'https://docs.flutter.dev/data-and-backend/state-mgmt/intro' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'Impeller 渲染引擎', desc: '为什么 Flutter 自绘 UI 能做到跨端一致，以及着色器编译卡顿的由来。' },
    { tag: '技能扩展', title: '平台通道', desc: 'MethodChannel / FFI，把原生能力接进 Flutter。' },
    { tag: '领域扩展', title: '上架与体积优化', desc: '拆分 ABI、延迟组件、启动耗时与包体控制。' }
  ],
  projects: [
    { level: 'L1', title: '天气 App', desc: '网络、状态、错误处理与主题切换。', weeks: '1 周', stack: 'Flutter' },
    { level: 'L2', title: '离线优先清单', desc: 'SQLite、同步队列、冲突合并。', weeks: '2–3 周', stack: 'Drift' },
    { level: 'L3', title: '多端商城', desc: '移动 + Web + 桌面，共用业务层。', weeks: '4 周', stack: 'Flutter' }
  ],
  ecosystem: [
    { name: 'Riverpod', desc: '编译期安全的依赖注入与状态管理' },
    { name: 'Drift', desc: '类型安全的 SQLite ORM' },
    { name: 'Melos', desc: '多包仓库管理工具' }
  ]
});

window.LANGS.push({
  id: 'objectivec',
  name: 'Objective-C',
  cn: 'Apple 旧世界',
  cats: ['mobile'],
  tags: ['iOS', 'macOS', '遗留系统'],
  difficulty: 4,
  depth: 'core',
  version: 'Clang / 现代 ObjC',
  year: 1984,
  typing: '静态 + 动态消息',
  paradigm: '面向对象（消息传递）',
  positioning: '维护老项目与理解 Apple 运行时绕不开的语言',
  blurb: '语法像天书，但消息传递和 Runtime 是 iOS 生态的底层逻辑。新项目不必选它，老项目绕不开。',
  teacherNote: '学 ObjC 不必从零写新 App，<strong>目标是能读懂并安全修改遗留代码</strong>。重点只有三块：消息语法、内存管理（ARC/weak）、以及 Runtime 与 KVC/KVO。理解这些，你才知道 Swift 的 @objc 在做什么。',
  useCases: ['维护存量 iOS / macOS 项目', '接入 C / C++ 库', '编写底层 SDK 与运行时工具', '理解 Cocoa 框架设计'],
  official: [
    { label: 'Apple Objective-C 文档', url: 'https://developer.apple.com/documentation/objectivec', note: '运行时参考' },
    { label: 'Programming with ObjC', url: 'https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/', note: '经典指南' }
  ],
  video: [
    { label: 'Stanford CS193p 旧版', url: 'https://cs193p.sites.stanford.edu/', note: '含 ObjC 时期内容' },
    { label: 'Apple 开发者视频', url: 'https://developer.apple.com/videos/', note: '运行时相关 session' }
  ],
  curriculum: [
    {
      no: '01', title: '语法与内存', goal: '读懂消息语法，管好引用计数',
      lessons: [
        {
          title: '消息发送与头文件', meta: '90 MIN',
          points: [
            '[obj method:arg] 是消息发送，不是函数调用',
            '头文件暴露接口，类扩展隐藏私有实现',
            'property 自动生成 getter/setter 与实例变量',
            'nullable / nonnull 修饰符改善 Swift 混编体验'
          ],
          code: { lang: 'objectivec', src: '@interface ATOrder : NSObject\n@property (nonatomic, copy, readonly) NSString *orderId;\n@property (nonatomic, assign) NSInteger amountCents;\n- (instancetype)initWithId:(NSString *)orderId amount:(NSInteger)cents;\n@end\n\nATOrder *order = [[ATOrder alloc] initWithId:@"o_1" amount:9900];\nNSLog(@"%@", order.orderId);' },
          pitfall: '把 property 当成 Java 字段。它本质是编译器生成的访问器方法。',
          homework: '定义一个带只读属性与初始化方法的模型，并用 KVC 读取。',
          ref: { label: '属性声明', url: 'https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/EncapsulatingData/EncapsulatingData.html' }
        },
        {
          title: 'ARC、weak 与循环引用', meta: '90 MIN',
          points: [
            'strong 持有，weak 不持有且自动置 nil',
            'block 捕获 self 容易形成环，用 __weak typeof(self) weakSelf',
            'dealloc 里不要调用异步任务',
            'autoreleasepool 处理循环中的临时对象峰值'
          ],
          code: { lang: 'objectivec', src: '__weak typeof(self) weakSelf = self;\nself.onComplete = ^{   // block 属性用 copy\n    __strong typeof(weakSelf) self = weakSelf;\n    if (!self) return;\n    [self reload];\n};' },
          pitfall: '两个对象互相 strong 持有，谁也释放不了。代理一律用 weak。',
          homework: '在一个 block 回调里正确使用 weakSelf，并解释为什么内部还要 strong 一次。',
          ref: { label: 'ARC 指南', url: 'https://developer.apple.com/library/archive/releasenotes/ObjectiveC/RN-TransitioningToARC/Introduction/Introduction.html' }
        },
        {
          title: 'Runtime、KVC 与 KVO', meta: '120 MIN',
          points: [
            '方法调用在运行时通过 objc_msgSend 查找',
            'method_exchangeImplementations 可做方法交换，慎用',
            'KVC 用字符串访问属性，便于配置化',
            'KVO 观察属性变化，注意移除观察者'
          ],
          code: { lang: 'objectivec', src: '[order addObserver:self\n       forKeyPath:@"amountCents"\n          options:NSKeyValueObservingOptionNew\n          context:nil];\n\n- (void)observeValueForKeyPath:(NSString *)keyPath\n                      ofObject:(id)object\n                        change:(NSDictionary *)change\n                       context:(void *)context {\n    NSLog(@"新值：%@", change[NSKeyValueChangeNewKey]);\n}' },
          pitfall: 'KVO 忘了 removeObserver，对象销毁后回调野指针崩溃。',
          homework: '用 KVO 监听一个属性变化并更新 UI，再改成 block 版本对比可读性。',
          ref: { label: 'KVO 指南', url: 'https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/KeyValueObserving/KeyValueObserving.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'objc_msgSend 与消息转发', desc: '动态方法解析、快速转发、完整转发，理解 iOS 崩溃日志里的 unrecognized selector。' },
    { tag: '技能扩展', title: 'Swift 混编', desc: 'Bridging Header、@objc、NS_SWIFT_NAME，渐进式迁移策略。' },
    { tag: '领域扩展', title: 'Cocoa 设计模式', desc: 'Delegate、Target-Action、通知中心，很多设计思想延续到了 SwiftUI。' }
  ],
  projects: [
    { level: 'L1', title: '读代码练习', desc: '选一个开源 ObjC 库，画出类图与消息流。', weeks: '3 天', stack: 'ObjC' },
    { level: 'L2', title: '混合项目', desc: 'ObjC 主工程接入 Swift 模块，处理桥接与命名。', weeks: '1–2 周', stack: '混编' },
    { level: 'L3', title: 'Runtime 工具', desc: '实现一个方法耗时统计工具。', weeks: '2 周', stack: 'Runtime' }
  ],
  ecosystem: [
    { name: 'CocoaPods', desc: '老牌依赖管理，存量项目仍在用' },
    { name: 'AFNetworking', desc: '经典网络库，读懂它等于读懂 ObjC 工程范式' },
    { name: 'ReactiveObjC', desc: '响应式编程在 ObjC 的实现' }
  ]
});

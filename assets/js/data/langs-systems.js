/* 语言课程数据 · 第三部分：系统、底层与嵌入式 */
window.LANGS = window.LANGS || [];

window.LANGS.push({
  id: 'c',
  name: 'C',
  cn: '系统编程的母语',
  cats: ['systems'],
  tags: ['系统', '嵌入式', '底层'],
  difficulty: 4,
  depth: 'full',
  version: 'C17 / C23',
  year: 1972,
  typing: '静态弱类型',
  paradigm: '过程式',
  positioning: '操作系统、嵌入式与所有运行时的共同祖先',
  blurb: 'C 不保护你，所以你必须知道内存里发生了什么。学会它，其他语言的「为什么」都会变得透明。',
  teacherNote: 'C 的教学重点不是语法，而是<strong>内存模型与未定义行为</strong>。指针算术、栈与堆、对齐、生命周期，这四件事必须亲手用 gdb 看过一遍。不要用「能跑」来判断 C 代码是否正确——它只是这次没崩。',
  useCases: ['操作系统与驱动', '嵌入式与单片机', '高性能中间件', '语言运行时与虚拟机'],
  official: [
    { label: 'C 标准草案（N3220）', url: 'https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3220.pdf', note: '语义最终解释' },
    { label: 'cppreference · C', url: 'https://en.cppreference.com/w/c', note: '日常查阅' },
    { label: 'Beej 网络编程指南', url: 'https://beej.us/guide/bgnet/', note: 'socket 经典' }
  ],
  video: [
    { label: 'MIT OCW · 6.087 实用编程', url: 'https://ocw.mit.edu/', note: 'C 与工程实践' },
    { label: 'freeCodeCamp · C 全课程', url: 'https://www.youtube.com/@freecodecamp', note: '英文 · 基础' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与内存', goal: '指针、数组、结构体与生命周期',
      lessons: [
        {
          title: '编译、链接与工具链', meta: '90 MIN',
          points: [
            '预处理 → 编译 → 汇编 → 链接，四步各有产物',
            '-Wall -Wextra -Werror 是入门最低要求',
            '头文件只放声明，定义放 .c，避免重复符号',
            '用 Makefile 或 CMake 管理构建，不手敲长命令'
          ],
          code: { lang: 'bash', src: 'cc -std=c17 -Wall -Wextra -Werror -g -O2 \\\n   -o app main.c order.c -lm\n./app' },
          pitfall: '把函数定义写进头文件，多个 .c 包含后链接报 multiple definition。',
          homework: '用三个源文件拆分一个程序，写 Makefile 支持 make clean。',
          ref: { label: 'GCC 手册', url: 'https://gcc.gnu.org/onlinedocs/gcc/' }
        },
        {
          title: '指针、数组与字符串', meta: '120 MIN',
          points: [
            '数组名在多数场景退化为首元素指针，但 sizeof 不同',
            '指针算术以元素大小为单位，越界是未定义行为',
            '字符串以 \\0 结尾，strlen 不含结尾符',
            'const 的位置决定「指针不可变」还是「数据不可变」'
          ],
          code: { lang: 'c', src: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char buf[32];\n    snprintf(buf, sizeof buf, "order-%03d", 7);\n    printf("%s len=%zu\\n", buf, strlen(buf));\n\n    int a[5] = {1, 2, 3, 4, 5};\n    int *p = a;\n    printf("%d %zu\\n", *(p + 2), sizeof a / sizeof a[0]);\n    return 0;\n}' },
          pitfall: '用 gets / strcpy 处理外部输入，直接缓冲区溢出。用 fgets / snprintf 并检查返回值。',
          homework: '实现一个安全的字符串拼接函数，返回是否截断。',
          ref: { label: '数组与指针', url: 'https://en.cppreference.com/w/c/language/array' }
        },
        {
          title: '结构体、对齐与内存布局', meta: '120 MIN',
          points: [
            '结构体成员按对齐要求填充，顺序影响大小',
            'sizeof 是编译期常量（变长数组除外）',
            '位域用于紧凑存储，但布局依赖实现',
            '用 offsetof 与 static_assert 验证布局假设'
          ],
          code: { lang: 'c', src: '#include <stddef.h>\n#include <stdio.h>\n\ntypedef struct {\n    char  kind;     // 1 byte + 3 padding\n    int   qty;\n    double price;\n} Item;\n\nint main(void) {\n    printf("size=%zu offset_price=%zu\\n",\n           sizeof(Item), offsetof(Item, price));\n}' },
          pitfall: '直接把结构体二进制写入文件再跨平台读取，对齐与字节序都会坑你。',
          homework: '设计一个网络协议头结构体，用 static_assert 校验大小，并写序列化函数。',
          ref: { label: '结构体', url: 'https://en.cppreference.com/w/c/language/struct' }
        },
        {
          title: '动态内存与所有权约定', meta: '120 MIN',
          points: [
            'malloc / calloc / realloc / free 成对出现',
            '谁分配谁释放，或者写清「调用方负责释放」',
            'free 后置 NULL，避免重复释放',
            'realloc 可能搬移内存，必须用临时变量接返回值'
          ],
          code: { lang: 'c', src: 'int *read_ints(size_t n) {\n    int *buf = malloc(n * sizeof *buf);\n    if (!buf) return NULL;\n    for (size_t i = 0; i < n; i++) buf[i] = (int)i;\n    return buf;   // 调用方负责 free\n}\n\nint *v = read_ints(10);\nif (v) { /* use */ free(v); v = NULL; }' },
          pitfall: 'p = realloc(p, n) 失败时原指针丢失，造成内存泄漏。',
          homework: '写一个动态数组（push / reserve / free），用 AddressSanitizer 验证无泄漏。',
          ref: { label: '内存管理', url: 'https://en.cppreference.com/w/c/memory' }
        }
      ]
    },
    {
      no: '02', title: '系统与调试', goal: '和操作系统、调试器打交道',
      lessons: [
        {
          title: '文件、系统调用与错误处理', meta: '120 MIN',
          points: [
            '系统调用返回 -1 并设置 errno，必须检查',
            'read / write 可能短写，要循环直到完成',
            '用 open 的 O_CLOEXEC 避免 fd 泄漏到子进程',
            'mmap 适合大文件随机访问，注意页对齐'
          ],
          code: { lang: 'c', src: '#include <errno.h>\n#include <fcntl.h>\n#include <unistd.h>\n\nint copy_file(const char *src, const char *dst) {\n    int in = open(src, O_RDONLY);\n    if (in < 0) return -errno;\n    int out = open(dst, O_WRONLY | O_CREAT | O_TRUNC, 0644);\n    if (out < 0) { close(in); return -errno; }\n\n    char buf[8192];\n    ssize_t n;\n    while ((n = read(in, buf, sizeof buf)) > 0) {\n        ssize_t off = 0;\n        while (off < n) {\n            ssize_t w = write(out, buf + off, (size_t)(n - off));\n            if (w < 0) { close(in); close(out); return -errno; }\n            off += w;\n        }\n    }\n    close(in); close(out);\n    return n < 0 ? -errno : 0;\n}' },
          pitfall: '假设一次 write 就能写完。管道、socket、大文件都可能短写。',
          homework: '实现一个带断点续传的文件复制工具，处理 EINTR 与短写。',
          ref: { label: 'POSIX 手册', url: 'https://man7.org/linux/man-pages/' }
        },
        {
          title: 'gdb、ASan 与未定义行为', meta: '120 MIN',
          points: [
            '编译加 -g -O0 才能可靠调试，-fsanitize=address,undefined 抓越界',
            'gdb 的 bt / frame / print / watch 是核心四件套',
            '未定义行为不是「随机结果」，是编译器可以不按你想的执行',
            'Valgrind memcheck 查泄漏与非法读写'
          ],
          code: { lang: 'bash', src: 'cc -g -O0 -fsanitize=address,undefined -o app main.c\n./app\n# AddressSanitizer 会打印越界位置与调用栈\n\ngdb ./app\n(gdb) run\n(gdb) bt\n(gdb) frame 2\n(gdb) print *ptr' },
          pitfall: '用 -O2 调试「看起来正常」的 UB 代码，换个编译器版本就崩。',
          homework: '故意写一个 use-after-free，用 ASan 定位并修复。',
          ref: { label: 'ASan 文档', url: 'https://clang.llvm.org/docs/AddressSanitizer.html' }
        },
        {
          title: '并发：pthread 与内存序', meta: '150 MIN',
          points: [
            'pthread_create / join 管理线程生命周期',
            '互斥锁保护临界区，条件变量处理等待',
            '数据竞争是未定义行为，volatile 不能替代原子操作',
            'C11 atomics 提供内存序控制，默认 seq_cst 最安全'
          ],
          code: { lang: 'c', src: '#include <pthread.h>\n#include <stdatomic.h>\n\nstatic atomic_long total = 0;\n\nstatic void *worker(void *arg) {\n    long n = (long)arg;\n    for (long i = 0; i < n; i++) atomic_fetch_add(&total, 1);\n    return NULL;\n}\n\nint main(void) {\n    pthread_t t[4];\n    for (long i = 0; i < 4; i++) pthread_create(&t[i], NULL, worker, (void *)100000L);\n    for (int i = 0; i < 4; i++) pthread_join(t[i], NULL);\n    return (int)(total != 400000);\n}' },
          pitfall: '用普通 long 做多线程计数，看似正确，实际丢更新。',
          homework: '用条件变量实现一个生产者-消费者队列，跑 TSan 验证无竞争。',
          ref: { label: 'C11 原子操作', url: 'https://en.cppreference.com/w/c/atomic' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '链接器与 ELF', desc: 'readelf / nm / objdump 看符号表与重定位，理解动态库加载。' },
    { tag: '技能扩展', title: '性能分析', desc: 'perf record / flamegraph 找热点，cache miss 比指令数更致命。' },
    { tag: '领域扩展', title: '嵌入式', desc: '交叉编译、裸机启动、中断与 RTOS，见系统/嵌入式路径。' }
  ],
  projects: [
    { level: 'L1', title: '动态数组与哈希表', desc: '手写内存管理，ASan 零泄漏。', weeks: '1 周', stack: 'C17' },
    { level: 'L2', title: 'HTTP 静态服务器', desc: 'socket、epoll、线程池、静态文件。', weeks: '2–3 周', stack: 'POSIX' },
    { level: 'L3', title: '简易虚拟机', desc: '字节码解析、栈式执行、GC 雏形。', weeks: '4 周', stack: 'C' }
  ],
  ecosystem: [
    { name: 'CMake', desc: '跨平台构建系统的事实标准' },
    { name: 'AddressSanitizer', desc: '内存错误检测，开发期必开' },
    { name: 'perf', desc: 'Linux 性能剖析工具' }
  ]
});

window.LANGS.push({
  id: 'cpp',
  name: 'C++',
  cn: '零抽象成本的系统语言',
  cats: ['systems', 'game'],
  tags: ['系统', '游戏', '高性能'],
  difficulty: 4,
  depth: 'full',
  version: 'C++20 / C++23',
  year: 1985,
  typing: '静态强类型',
  paradigm: '多范式（RAII / 泛型）',
  positioning: '游戏引擎、浏览器、数据库与高频交易的主战场',
  blurb: 'C++ 给你全部控制权，也给你全部责任。现代 C++ 的核心是「让编译器替你管资源」。',
  teacherNote: '不要从 C with class 学起。现代 C++ 的第一课应该是 <strong>RAII 与所有权</strong>：资源在构造时获取、析构时释放，指针只表达「借用」或「拥有」。把裸 new/delete 从习惯里删掉，你的代码质量会立刻上一档。',
  useCases: ['游戏引擎与实时渲染', '浏览器 / 数据库 / 编译器', '高频交易与科学计算', '嵌入式高性能模块'],
  official: [
    { label: 'cppreference', url: 'https://en.cppreference.com/w/cpp', note: '最常用的参考' },
    { label: 'isocpp 指南', url: 'https://isocpp.org/faq', note: 'FAQ 与核心准则' },
    { label: 'C++ Core Guidelines', url: 'https://isocpp.github.io/CppCoreGuidelines/', note: '工程规范' }
  ],
  video: [
    { label: 'CppCon 官方频道', url: 'https://www.youtube.com/@CppCon', note: '年度大会，深度极高' },
    { label: 'The Cherno · C++ 系列', url: 'https://www.youtube.com/@TheCherno', note: '引擎视角讲解' }
  ],
  curriculum: [
    {
      no: '01', title: '资源与所有权', goal: 'RAII、智能指针与移动语义',
      lessons: [
        {
          title: 'RAII 与构造/析构', meta: '90 MIN',
          points: [
            '构造函数获取资源，析构函数释放，异常安全',
            '栈对象析构顺序与构造相反',
            'Rule of Zero：能不写析构就不写',
            '禁止在析构函数里抛异常'
          ],
          code: { lang: 'cpp', src: '#include <cstdio>\n#include <stdexcept>\n\nclass File {\npublic:\n    explicit File(const char* path) : fp_(std::fopen(path, "rb")) {\n        if (!fp_) throw std::runtime_error("open failed");\n    }\n    ~File() { if (fp_) std::fclose(fp_); }\n    File(const File&) = delete;\n    File& operator=(const File&) = delete;\nprivate:\n    std::FILE* fp_;\n};' },
          pitfall: '手动 new 之后中间抛异常，delete 永远执行不到。用栈对象或 unique_ptr。',
          homework: '封装一个互斥锁的 RAII 类，保证异常路径也能解锁。',
          ref: { label: 'RAII', url: 'https://en.cppreference.com/w/cpp/language/raii' }
        },
        {
          title: '智能指针与所有权表达', meta: '120 MIN',
          points: [
            'unique_ptr 独占所有权，可移动不可复制',
            'shared_ptr 共享所有权，引用计数有原子开销',
            'weak_ptr 打破 shared_ptr 循环引用',
            '函数参数用 T& / const T& 表达借用，返回 unique_ptr 表达转移'
          ],
          code: { lang: 'cpp', src: '#include <memory>\n#include <vector>\n\nstruct Node {\n    int value;\n    std::vector<std::unique_ptr<Node>> children;\n};\n\nauto root = std::make_unique<Node>(Node{1, {}});\nroot->children.push_back(std::make_unique<Node>(Node{2, {}}));\n\nstd::shared_ptr<Node> shared = std::move(root);\nstd::weak_ptr<Node> observer = shared;   // 不增加计数' },
          pitfall: '用 shared_ptr 传参（除非真要共享所有权），引用计数会拖慢热路径。',
          homework: '把一段裸指针链表改写成 unique_ptr 版本，画出所有权转移路径。',
          ref: { label: '智能指针', url: 'https://en.cppreference.com/w/cpp/memory' }
        },
        {
          title: '移动语义与完美转发', meta: '150 MIN',
          points: [
            '右值引用 T&& 绑定临时对象，std::move 只是类型转换',
            '移动构造要置空源对象，保证析构安全',
            'noexcept 的移动构造才会被 vector 扩容采用',
            'std::forward 保持参数的值类别'
          ],
          code: { lang: 'cpp', src: '#include <utility>\n#include <vector>\n\nclass Buffer {\npublic:\n    explicit Buffer(std::size_t n) : data_(new char[n]), size_(n) {}\n    ~Buffer() { delete[] data_; }\n\n    Buffer(Buffer&& other) noexcept\n        : data_(std::exchange(other.data_, nullptr)),\n          size_(std::exchange(other.size_, 0)) {}\n\n    Buffer& operator=(Buffer&& other) noexcept {\n        if (this != &other) {\n            delete[] data_;\n            data_ = std::exchange(other.data_, nullptr);\n            size_ = std::exchange(other.size_, 0);\n        }\n        return *this;\n    }\nprivate:\n    char* data_;\n    std::size_t size_;\n};' },
          pitfall: '移动后继续使用源对象（use-after-move），行为未定义。',
          homework: '给一个动态数组类补全移动构造与移动赋值，用 vector 扩容验证调用次数。',
          ref: { label: '移动语义', url: 'https://en.cppreference.com/w/cpp/language/move_constructor' }
        }
      ]
    },
    {
      no: '02', title: '泛型与标准库', goal: '模板、概念、容器与算法',
      lessons: [
        {
          title: '模板与 Concepts', meta: '150 MIN',
          points: [
            '模板在编译期实例化，错误信息长但可提前暴露',
            'C++20 concepts 用 requires 约束类型，替代 SFINAE',
            'auto 与 decltype 推导规则不同',
            '模板定义通常放头文件，除非显式实例化'
          ],
          code: { lang: 'cpp', src: '#include <concepts>\n#include <vector>\n\ntemplate <std::integral T>\nT sum(const std::vector<T>& xs) {\n    T total{};\n    for (T x : xs) total += x;\n    return total;\n}\n\ntemplate <typename T>\nconcept Sized = requires(T t) { { t.size() } -> std::convertible_to<std::size_t>; };' },
          pitfall: '模板报错只看到最后一行。用 -ftemplate-backtrace-limit=0 看完整实例化链。',
          homework: '实现一个 constrained 的通用容器打印函数，支持任意可迭代类型。',
          ref: { label: 'Concepts', url: 'https://en.cppreference.com/w/cpp/language/constraints' }
        },
        {
          title: 'STL 容器与算法选型', meta: '120 MIN',
          points: [
            'vector 是默认选择，随机访问与缓存友好',
            'unordered_map 平均 O(1)，map 有序但常数更大',
            'reserve 避免反复扩容，shrink_to_fit 释放多余容量',
            '算法 + lambda 优于手写循环，意图更清晰'
          ],
          code: { lang: 'cpp', src: '#include <algorithm>\n#include <vector>\n\nstd::vector<int> xs{5, 2, 9, 1, 7};\nstd::ranges::sort(xs);\n\nauto evens = xs | std::views::filter([](int x) { return x % 2 == 0; });\nfor (int x : evens) std::println("{}", x);' },
          pitfall: '在遍历 vector 时 push_back，迭代器失效导致崩溃。',
          homework: '用 STL 算法实现 Top-K（不排序全量），并分析复杂度。',
          ref: { label: 'STL 算法', url: 'https://en.cppreference.com/w/cpp/algorithm' }
        },
        {
          title: '并发与内存模型', meta: '150 MIN',
          points: [
            'std::thread、jthread 与停止令牌',
            'mutex / lock_guard / scoped_lock 管理锁生命周期',
            'condition_variable 处理等待唤醒，必须配合谓词',
            'atomic 默认 seq_cst，放松内存序需要严格证明'
          ],
          code: { lang: 'cpp', src: '#include <atomic>\n#include <thread>\n#include <vector>\n\nstd::atomic<long> total{0};\n\nauto work = [](int n) {\n    for (int i = 0; i < n; ++i) total.fetch_add(1, std::memory_order_relaxed);\n};\n\nstd::vector<std::jthread> pool;\nfor (int i = 0; i < 4; ++i) pool.emplace_back(work, 100000);\npool.clear();   // jthread 析构时自动 join\n' },
          pitfall: '线程析构时仍未 join 或 detach，直接 std::terminate。',
          homework: '实现一个有界阻塞队列，用条件变量控制生产者与消费者。',
          ref: { label: '并发支持库', url: 'https://en.cppreference.com/w/cpp/thread' }
        }
      ]
    },
    {
      no: '03', title: '工程与性能', goal: '构建、调试与优化真实项目',
      lessons: [
        {
          title: 'CMake 与依赖管理', meta: '90 MIN',
          points: [
            'target 为中心：target_link_libraries 传播依赖',
            '现代 CMake 用 target_* 命令，不用全局变量',
            'vcpkg / Conan 管理第三方库',
            '编译选项按 target 设置，Debug / Release 分离'
          ],
          code: { lang: 'cmake', src: 'cmake_minimum_required(VERSION 3.25)\nproject(atlas LANGUAGES CXX)\n\nadd_library(atlas_core src/order.cpp)\ntarget_include_directories(atlas_core PUBLIC include)\ntarget_compile_features(atlas_core PUBLIC cxx_std_20)\n\nadd_executable(atlas_app src/main.cpp)\ntarget_link_libraries(atlas_app PRIVATE atlas_core)' },
          pitfall: '用 file(GLOB) 收源文件，新增文件后必须重新生成，CI 容易漏。',
          homework: '把现有项目改成安装 + find_package 可消费的库。',
          ref: { label: 'CMake 教程', url: 'https://cmake.org/cmake/help/latest/guide/tutorial/' }
        },
        {
          title: '性能：缓存、分配与剖析', meta: '150 MIN',
          points: [
            '先测量：perf / VTune / Tracy，别猜热点',
            '数据布局常比算法常数更重要（AoS vs SoA）',
            '减少堆分配：对象池、arena、small buffer',
            '内联与分支预测要用 profile 验证，不要凭感觉'
          ],
          code: { lang: 'bash', src: 'perf record -g ./app\nperf report --stdio | head -40\nperf stat -d ./app   # cache-misses / branch-misses' },
          pitfall: '在没有 profile 的情况下重写代码，最后发现热点在 IO 而不在计算。',
          homework: '对一个矩阵乘法做 cache 分块优化，对比 GFLOPS。',
          ref: { label: 'perf 教程', url: 'https://perf.wiki.kernel.org/index.php/Tutorial' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '模板元编程与编译期计算', desc: 'constexpr、if constexpr、折叠表达式，把计算搬到编译期。' },
    { tag: '技能扩展', title: '调试：ASan / TSan / UBSan', desc: '三类 sanitizer 各自抓什么，如何在 CI 中分级开启。' },
    { tag: '领域扩展', title: '图形与游戏引擎', desc: 'OpenGL / Vulkan 渲染管线，ECS 架构与帧预算。' },
    { tag: '领域扩展', title: 'Rust 迁移', desc: '所有权模型与 C++ RAII 的对应关系，哪些模块适合先迁。' }
  ],
  projects: [
    { level: 'L1', title: '矩阵与图像处理库', desc: '模板、RAII、单元测试与基准。', weeks: '2 周', stack: 'C++20' },
    { level: 'L2', title: '迷你数据库', desc: '页式存储、B+ 树索引、WAL 日志。', weeks: '4 周', stack: 'C++' },
    { level: 'L3', title: '2D 游戏引擎原型', desc: '渲染循环、资源管理、ECS、输入。', weeks: '6 周', stack: 'SDL' }
  ],
  ecosystem: [
    { name: 'CMake', desc: '构建系统标准' },
    { name: 'vcpkg', desc: '微软系依赖管理' },
    { name: 'Catch2 / GoogleTest', desc: '单元测试框架' }
  ]
});

window.LANGS.push({
  id: 'rust',
  name: 'Rust',
  cn: '没有 GC 的内存安全',
  cats: ['systems', 'backend'],
  tags: ['系统', '云原生', 'WebAssembly'],
  difficulty: 4,
  depth: 'full',
  version: '1.84 / Edition 2024',
  year: 2010,
  typing: '静态强类型（所有权）',
  paradigm: '多范式 + 零成本抽象',
  positioning: '系统层安全与高性能服务的新默认选项',
  blurb: '编译器会拦住你，也会教你。前两周很痛苦，之后你会发现自己对内存的直觉被重装了。',
  teacherNote: '不要和借用检查器对抗。<strong>先理解「所有权是资源生命周期」</strong>，再学生命周期标注。90% 的借用错误来自设计问题：要么该用引用却拿了所有权，要么该拆分结构体却硬塞在一起。写不下去时，先改数据模型，别急着加 clone。',
  useCases: ['系统工具与运行时', '高性能网络服务', 'WebAssembly 模块', '嵌入式与操作系统组件'],
  official: [
    { label: 'The Rust Programming Language', url: 'https://doc.rust-lang.org/book/', note: '官方书，有中文' },
    { label: 'Rust by Example', url: 'https://doc.rust-lang.org/rust-by-example/', note: '例子驱动' },
    { label: '标准库文档', url: 'https://doc.rust-lang.org/std/', note: '查 trait' }
  ],
  video: [
    { label: 'Rust 官方频道', url: 'https://www.youtube.com/@rustlang', note: '大会与更新' },
    { label: 'Jon Gjengset · 深度系列', url: 'https://www.youtube.com/@jonhoo', note: '进阶，硬核' }
  ],
  curriculum: [
    {
      no: '01', title: '所有权与类型', goal: '让编译器成为你的内存检查员',
      lessons: [
        {
          title: '所有权、借用与生命周期', meta: '150 MIN',
          points: [
            '每个值有唯一所有者，所有者离开作用域即释放',
            '同一时刻要么多个不可变借用，要么一个可变借用',
            '生命周期标注描述引用之间的约束，不改变存活时间',
            '需要共享可变状态时用 RefCell / Mutex，而不是绕开检查'
          ],
          code: { lang: 'rust', src: 'fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str {\n    if x.len() >= y.len() { x } else { y }\n}\n\nfn main() {\n    let a = String::from("atlas");\n    let b = String::from("syntax");\n    let r = longest(&a, &b);\n    println!("{r}");\n\n    let mut v = vec![1, 2, 3];\n    let first = &v[0];\n    v.push(4);            // 编译错误：这里需要可变借用\n    println!("{first}");\n}' },
          pitfall: '遇到借用错误就 clone。先问：这个值真的需要被拥有两次吗？',
          homework: '写一个函数返回切片中第二大的元素引用，正确标注生命周期。',
          ref: { label: '所有权章节', url: 'https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html' }
        },
        {
          title: 'struct、enum 与模式匹配', meta: '120 MIN',
          points: [
            'enum 的每个变体可以携带不同数据，是建模状态的利器',
            'match 必须穷尽，_ 会掩盖新增分支',
            'if let / let else 处理单分支',
            'derive 自动实现 Debug / Clone / PartialEq'
          ],
          code: { lang: 'rust', src: '#[derive(Debug, Clone)]\nenum Payment {\n    Pending { created_at: String },\n    Paid { amount_cents: u64, paid_at: String },\n    Refunded { reason: String },\n}\n\nfn describe(p: &Payment) -> String {\n    match p {\n        Payment::Pending { created_at } => format!("等待支付，创建于 {created_at}"),\n        Payment::Paid { amount_cents, .. } => format!("已支付 {} 元", amount_cents / 100),\n        Payment::Refunded { reason } => format!("已退款：{reason}"),\n    }\n}' },
          pitfall: '用 String 到处传，最后借用关系一团乱。小数据用 &str 或 Cow。',
          homework: '用 enum 建模一个状态机，禁止非法状态转换。',
          ref: { label: '枚举与匹配', url: 'https://doc.rust-lang.org/book/ch06-00-enums.html' }
        },
        {
          title: 'Trait、泛型与错误处理', meta: '150 MIN',
          points: [
            'trait 定义共享行为，可带默认实现',
            'impl Trait 与 dyn Trait 的选择：静态分发 vs 动态分发',
            'Result<T, E> 是错误处理的主线，? 传播错误',
            'thiserror 定义库错误，anyhow 处理应用错误'
          ],
          code: { lang: 'rust', src: 'use std::fmt;\n\n#[derive(Debug)]\nenum OrderError {\n    NotFound(String),\n    InvalidAmount,\n}\n\nimpl fmt::Display for OrderError {\n    fn fmt(&self, f: &mut fmt::Formatter<\'_>) -> fmt::Result {\n        match self {\n            Self::NotFound(id) => write!(f, "订单不存在：{id}"),\n            Self::InvalidAmount => write!(f, "金额非法"),\n        }\n    }\n}\n\nfn load(id: &str) -> Result<Order, OrderError> {\n    let order = db::get(id).ok_or_else(|| OrderError::NotFound(id.into()))?;\n    if order.amount == 0 { return Err(OrderError::InvalidAmount); }\n    Ok(order)\n}' },
          pitfall: '用 unwrap / expect 处理外部输入，线上直接 panic。',
          homework: '为一个库定义错误类型，实现 Display + Error，并在调用方用 ? 传播。',
          ref: { label: '错误处理', url: 'https://doc.rust-lang.org/book/ch09-00-error-handling.html' }
        }
      ]
    },
    {
      no: '02', title: '工程与异步', goal: '写可维护的 crate 与高并发服务',
      lessons: [
        {
          title: 'Cargo、模块与测试', meta: '120 MIN',
          points: [
            'workspace 管理多 crate，共享依赖版本',
            'mod 树与 pub 可见性决定 API 边界',
            'doc test 让文档中的示例自动被测',
            'clippy 是团队规范的第一道闸门'
          ],
          code: { lang: 'bash', src: 'cargo new --lib atlas-core\ncargo add anyhow thiserror\ncargo test --all-features\ncargo clippy -- -D warnings\ncargo fmt --check' },
          pitfall: '把所有逻辑塞进 main.rs，最后无法写集成测试。',
          homework: '建一个 workspace：core、cli、api 三个 crate，core 被后两者复用。',
          ref: { label: 'Cargo 手册', url: 'https://doc.rust-lang.org/cargo/' }
        },
        {
          title: '智能指针与内部可变性', meta: '120 MIN',
          points: [
            'Box 堆分配，Rc 共享计数，Arc 跨线程',
            'RefCell 运行时借用检查，适合单线程图结构',
            'Mutex / RwLock 跨线程共享，注意死锁顺序',
            'Cow 延迟复制，读多写少场景省分配'
          ],
          code: { lang: 'rust', src: 'use std::sync::{Arc, Mutex};\nuse std::thread;\n\nlet counter = Arc::new(Mutex::new(0u64));\nlet mut handles = vec![];\n\nfor _ in 0..4 {\n    let c = Arc::clone(&counter);\n    handles.push(thread::spawn(move || {\n        for _ in 0..100_000 {\n            *c.lock().unwrap() += 1;\n        }\n    }));\n}\nfor h in handles { h.join().unwrap(); }\nassert_eq!(*counter.lock().unwrap(), 400_000);' },
          pitfall: 'Rc 跨线程使用编译不过；跨线程一律用 Arc。',
          homework: '用 Arc<Mutex<Vec<_>>> 实现一个多线程任务队列。',
          ref: { label: '智能指针', url: 'https://doc.rust-lang.org/book/ch15-00-smart-pointers.html' }
        },
        {
          title: 'async / await 与 Tokio', meta: '150 MIN',
          points: [
            'async fn 返回 Future，必须被 executor 轮询才执行',
            'Tokio 是事实标准运行时，多线程与 current_thread 两种模式',
            '不要在 async 中执行阻塞操作，用 spawn_blocking',
            '取消由 drop 完成，注意资源清理'
          ],
          code: { lang: 'rust', src: 'use tokio::time::{sleep, Duration};\n\n#[tokio::main]\nasync fn main() -> anyhow::Result<()> {\n    let (a, b) = tokio::join!(\n        fetch("https://example.com/a"),\n        fetch("https://example.com/b"),\n    );\n    println!("{} {}", a?, b?);\n    Ok(())\n}\n\nasync fn fetch(url: &str) -> anyhow::Result<usize> {\n    sleep(Duration::from_millis(100)).await;\n    Ok(url.len())\n}' },
          pitfall: '在 async 里调用 std::thread::sleep，整个 worker 线程被卡住。',
          homework: '写一个并发抓取器，限制并发数并处理超时与重试。',
          ref: { label: 'Tokio 教程', url: 'https://tokio.rs/tokio/tutorial' }
        },
        {
          title: 'unsafe、FFI 与性能边界', meta: '120 MIN',
          points: [
            'unsafe 只是解锁五种能力，不关闭所有检查',
            '安全抽象必须由 unsafe 内部保证，外部 API 保持安全',
            'FFI 边界要处理字符串、所有权与 panic',
            '先 profile，再考虑 unsafe 优化'
          ],
          code: { lang: 'rust', src: '/// # Safety\n/// `ptr` 必须指向至少 `len` 个已初始化的 u8。\nunsafe fn checksum(ptr: *const u8, len: usize) -> u32 {\n    let mut sum = 0u32;\n    for i in 0..len {\n        sum = sum.wrapping_add(*ptr.add(i) as u32);\n    }\n    sum\n}' },
          pitfall: '用 unsafe 绕过借用检查却不写 Safety 文档，下一个人会踩雷。',
          homework: '为一个 C 函数写安全的 Rust 封装，处理空指针与长度校验。',
          ref: { label: 'Rustonomicon', url: 'https://doc.rust-lang.org/nomicon/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '类型系统与 trait 一致性', desc: '孤儿规则、关联类型、GAT，理解为什么某些抽象写不出来。' },
    { tag: '技能扩展', title: '性能与编译期', desc: 'cargo flamegraph、criterion 基准、编译时间优化。' },
    { tag: '领域扩展', title: 'WebAssembly', desc: 'wasm-bindgen 与前端集成，把 Rust 模块跑在浏览器里。' },
    { tag: '领域扩展', title: '嵌入式 Rust', desc: 'no_std、embassy 异步运行时、内存布局约束。' }
  ],
  projects: [
    { level: 'L1', title: '命令行 todo', desc: 'clap 解析、JSON 持久化、错误处理。', weeks: '1 周', stack: 'clap' },
    { level: 'L2', title: '高性能日志分析器', desc: '流式读取、并行聚合、基准测试。', weeks: '2 周', stack: 'rayon' },
    { level: 'L3', title: '异步 API 服务', desc: 'Axum + SQLx + 鉴权 + 限流。', weeks: '3 周', stack: 'Tokio' }
  ],
  ecosystem: [
    { name: 'Tokio', desc: '异步运行时标准' },
    { name: 'Axum', desc: '基于 Tower 的 Web 框架' },
    { name: 'SQLx', desc: '编译期校验 SQL 的异步驱动' }
  ]
});

window.LANGS.push({
  id: 'go',
  name: 'Go',
  cn: '云原生的默认语言',
  cats: ['backend', 'systems'],
  tags: ['后端', '云原生', '并发'],
  difficulty: 2,
  depth: 'full',
  version: '1.24',
  year: 2009,
  typing: '静态强类型',
  paradigm: '过程式 / 接口组合',
  positioning: '基础设施、API 服务与 DevOps 工具的主力',
  blurb: '语法少到一周能看完，工程约束强到团队风格自然统一。Go 的设计哲学是「少即是多」。',
  teacherNote: 'Go 最容易学错的地方是「把 Java 那套搬过来」：层层抽象、复杂继承、到处框架。Go 的正确姿势是<strong>小接口、显式错误、goroutine + channel 解决并发</strong>。另外，context 不是可选装饰，它是请求生命周期的契约。',
  useCases: ['微服务与 API 网关', '云原生基础设施（K8s / Docker）', 'CLI 工具与运维平台', '高并发网络服务'],
  official: [
    { label: 'A Tour of Go', url: 'https://go.dev/tour/', note: '官方交互教程' },
    { label: 'Go 官方文档', url: 'https://go.dev/doc/', note: '含 Effective Go' },
    { label: 'Go 博客', url: 'https://go.dev/blog/', note: '版本与设计说明' }
  ],
  video: [
    { label: 'Go 官方频道', url: 'https://www.youtube.com/@golang', note: 'GopherCon 演讲' },
    { label: 'freeCodeCamp · Go 课程', url: 'https://www.youtube.com/@freecodecamp', note: '英文 · 项目向' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与并发', goal: '小接口、显式错误、goroutine 模型',
      lessons: [
        {
          title: '包、类型与接口', meta: '90 MIN',
          points: [
            '接口是隐式实现：方法集匹配即满足',
            '接口应该由使用方定义，通常 1–2 个方法',
            '值接收者与指针接收者的方法集不同',
            '空接口 any 尽量少用，用泛型或具体类型替代'
          ],
          code: { lang: 'go', src: 'package order\n\ntype Repository interface {\n\tFind(ctx context.Context, id string) (Order, error)\n}\n\ntype Service struct{ repo Repository }\n\nfunc NewService(repo Repository) *Service { return &Service{repo: repo} }\n\nfunc (s *Service) Get(ctx context.Context, id string) (Order, error) {\n\to, err := s.repo.Find(ctx, id)\n\tif err != nil {\n\t\treturn Order{}, fmt.Errorf("get order %s: %w", id, err)\n\t}\n\treturn o, nil\n}' },
          pitfall: '定义一堆只有一个实现的大接口，测试时反而要写更多 mock。',
          homework: '为一个服务定义最小接口，并写一个内存实现用于测试。',
          ref: { label: 'Effective Go', url: 'https://go.dev/doc/effective_go' }
        },
        {
          title: '错误处理与 context', meta: '120 MIN',
          points: [
            'error 是值，用 %w 包装保留错误链',
            'errors.Is / As 判断类别，不要比字符串',
            'context 传递取消、超时与请求范围的值',
            'context 作为第一个参数，不要存进结构体'
          ],
          code: { lang: 'go', src: 'var ErrNotFound = errors.New("order not found")\n\nfunc (s *Service) Get(ctx context.Context, id string) (Order, error) {\n\tctx, cancel := context.WithTimeout(ctx, 2*time.Second)\n\tdefer cancel()\n\n\to, err := s.repo.Find(ctx, id)\n\tif errors.Is(err, sql.ErrNoRows) {\n\t\treturn Order{}, fmt.Errorf("order %s: %w", id, ErrNotFound)\n\t}\n\tif err != nil {\n\t\treturn Order{}, err\n\t}\n\treturn o, nil\n}' },
          pitfall: '忽略 context 取消，下游超时后上游还在继续算。',
          homework: '给一个 HTTP handler 加上游超时与下游取消传播。',
          ref: { label: 'context 包', url: 'https://pkg.go.dev/context' }
        },
        {
          title: 'goroutine、channel 与 sync', meta: '150 MIN',
          points: [
            'goroutine 很便宜，但不是免费的，要有退出路径',
            'channel 用于传递数据与所有权，不是用来做共享内存锁',
            'close 只由发送方调用，且只关一次',
            'sync.WaitGroup / errgroup 管理并发任务'
          ],
          code: { lang: 'go', src: 'func fanIn(ctx context.Context, urls []string) ([]string, error) {\n\tg, ctx := errgroup.WithContext(ctx)\n\tresults := make([]string, len(urls))\n\n\tfor i, u := range urls {\n\t\ti, u := i, u\n\t\tg.Go(func() error {\n\t\t\tbody, err := fetch(ctx, u)\n\t\t\tif err != nil { return fmt.Errorf("%s: %w", u, err) }\n\t\t\tresults[i] = body\n\t\t\treturn nil\n\t\t})\n\t}\n\tif err := g.Wait(); err != nil { return nil, err }\n\treturn results, nil\n}' },
          pitfall: 'goroutine 泄漏：channel 阻塞且没有 ctx 退出分支。',
          homework: '实现一个有界工作池，支持 ctx 取消与错误汇总。',
          ref: { label: 'Go 并发模式', url: 'https://go.dev/blog/pipelines' }
        }
      ]
    },
    {
      no: '02', title: '服务端工程', goal: '生产级 API、测试与可观测性',
      lessons: [
        {
          title: 'net/http 与路由', meta: '120 MIN',
          points: [
            '标准库 1.22 起支持方法与路径参数',
            '中间件就是 http.Handler 的包装',
            '超时、请求体大小、连接复用都要显式配置',
            '优雅退出用 signal + Server.Shutdown'
          ],
          code: { lang: 'go', src: 'mux := http.NewServeMux()\nmux.HandleFunc("GET /orders/{id}", func(w http.ResponseWriter, r *http.Request) {\n\tid := r.PathValue("id")\n\to, err := svc.Get(r.Context(), id)\n\tif errors.Is(err, ErrNotFound) {\n\t\thttp.Error(w, "not found", http.StatusNotFound)\n\t\treturn\n\t}\n\tif err != nil {\n\t\thttp.Error(w, "internal error", http.StatusInternalServerError)\n\t\treturn\n\t}\n\tw.Header().Set("Content-Type", "application/json")\n\tjson.NewEncoder(w).Encode(o)\n})' },
          pitfall: '不设置 ReadTimeout / WriteTimeout，慢连接会拖垮服务。',
          homework: '用标准库实现带中间件（日志、恢复、限流）的 API。',
          ref: { label: 'net/http', url: 'https://pkg.go.dev/net/http' }
        },
        {
          title: '测试、基准与竞态检测', meta: '120 MIN',
          points: [
            '表驱动测试是 Go 的惯例',
            't.Parallel 提升测试速度，注意共享状态',
            '-race 必须在 CI 常开',
            '基准测试用 b.ReportAllocs 看分配'
          ],
          code: { lang: 'go', src: 'func TestParseAmount(t *testing.T) {\n\ttests := []struct {\n\t\tname string\n\t\tin   string\n\t\twant int64\n\t\tbad  bool\n\t}{\n\t\t{"normal", "19.90", 1990, false},\n\t\t{"empty", "", 0, true},\n\t\t{"negative", "-1", 0, true},\n\t}\n\tfor _, tt := range tests {\n\t\tt.Run(tt.name, func(t *testing.T) {\n\t\t\tt.Parallel()\n\t\t\tgot, err := ParseAmount(tt.in)\n\t\t\tif (err != nil) != tt.bad { t.Fatalf("err=%v", err) }\n\t\t\tif got != tt.want { t.Errorf("got %d want %d", got, tt.want) }\n\t\t})\n\t}\n}' },
          pitfall: '测试里 sleep 等异步结果，CI 上随机失败。用 channel 或 eventually 轮询。',
          homework: '给核心包写表驱动测试 + 基准，把 -race 加进 CI。',
          ref: { label: '测试教程', url: 'https://go.dev/doc/tutorial/add-a-test' }
        },
        {
          title: '性能剖析与部署', meta: '120 MIN',
          points: [
            'pprof 看 CPU、内存、阻塞、goroutine',
            '逃逸分析决定变量在栈还是堆，go build -gcflags="-m"',
            '编译成静态二进制，容器镜像可以极小',
            'GOMAXPROCS 与容器 CPU limit 要匹配'
          ],
          code: { lang: 'go', src: 'import _ "net/http/pprof"\n\ngo func() {\n\tlog.Println(http.ListenAndServe("localhost:6060", nil))\n}()\n\n// go tool pprof -http=:8081 http://localhost:6060/debug/pprof/profile?seconds=30' },
          pitfall: '在容器里不设 GOMAXPROCS，Go 以为有宿主机那么多核，调度开销变大。',
          homework: '对一个接口做压测并用 pprof 找热点，把 P99 降低 30%。',
          ref: { label: 'pprof 文档', url: 'https://pkg.go.dev/net/http/pprof' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '调度器与 GC', desc: 'GMP 模型、work stealing、三色标记，理解为什么 goroutine 便宜。' },
    { tag: '技能扩展', title: '可观测性', desc: 'OpenTelemetry + Prometheus，指标、日志、链路三件套。' },
    { tag: '领域扩展', title: '云原生', desc: 'Operator、Controller、gRPC，见后端/云原生路径。' }
  ],
  projects: [
    { level: 'L1', title: 'URL 健康检查器', desc: '并发探测、超时、结果汇总。', weeks: '1 周', stack: 'stdlib' },
    { level: 'L2', title: '短链服务', desc: '路由、存储、限流、缓存。', weeks: '2 周', stack: 'net/http' },
    { level: 'L3', title: '任务调度平台', desc: 'worker pool、重试、幂等、可观测性。', weeks: '3–4 周', stack: 'Go' }
  ],
  ecosystem: [
    { name: 'chi / gin', desc: '轻量路由与 Web 框架' },
    { name: 'sqlc', desc: '从 SQL 生成类型安全代码' },
    { name: 'errgroup', desc: '并发任务与错误传播' }
  ]
});

window.LANGS.push({
  id: 'zig',
  name: 'Zig',
  cn: 'C 的现代替代',
  cats: ['systems'],
  tags: ['系统', '底层', '编译期'],
  difficulty: 4,
  depth: 'core',
  version: '0.14 / 0.15',
  year: 2016,
  typing: '静态强类型',
  paradigm: '命令式 + comptime',
  positioning: '没有隐藏控制流的系统语言，C 的渐进替代品',
  blurb: '没有宏、没有隐式分配、没有运算符重载。Comptime 把泛型、反射和代码生成合成了一件事。',
  teacherNote: 'Zig 还在快速变化，别急着用它做产品核心。<strong>学它的价值在于重新理解「显式」</strong>：谁分配内存、错误怎么传播、编译期能做什么。这些认知会反哺你写 C / C++ / Rust 的水平。',
  useCases: ['系统工具与命令行程序', 'C 库的替代与互操作', '游戏与图形实验', '嵌入式与 WASM'],
  official: [
    { label: 'Zig 语言参考', url: 'https://ziglang.org/documentation/master/', note: '官方文档' },
    { label: 'Zig 学习资源', url: 'https://ziglang.org/learn/', note: '含 Ziglings' },
    { label: 'Zig 新闻', url: 'https://ziglang.org/news/', note: '版本变化快，必看' }
  ],
  video: [
    { label: 'Zig 官方频道', url: 'https://www.youtube.com/@ziglang', note: '作者讲解' },
    { label: 'Zig SHOWTIME', url: 'https://zig.show/', note: '社区直播' }
  ],
  curriculum: [
    {
      no: '01', title: '显式系统编程', goal: '分配器、错误联合与 comptime',
      lessons: [
        {
          title: '分配器与显式内存', meta: '120 MIN',
          points: [
            '没有隐式堆分配，需要分配器的 API 都显式接收它',
            'defer / errdefer 保证清理，顺序与注册相反',
            'ArenaAllocator 适合请求级批量分配',
            'GeneralPurposeAllocator 开发期可查泄漏'
          ],
          code: { lang: 'zig', src: 'const std = @import("std");\n\npub fn main() !void {\n    var gpa = std.heap.GeneralPurposeAllocator(.{}){};\n    defer _ = gpa.deinit();\n    const alloc = gpa.allocator();\n\n    const buf = try alloc.alloc(u8, 1024);\n    defer alloc.free(buf);\n\n    std.debug.print("allocated {d} bytes\\n", .{buf.len});\n}' },
          pitfall: '忘记 defer free，短期脚本看不出来，长跑服务会持续增长。',
          homework: '用 ArenaAllocator 实现一个请求级临时字符串池。',
          ref: { label: '分配器', url: 'https://ziglang.org/documentation/master/#Allocators' }
        },
        {
          title: '错误联合与可选类型', meta: '90 MIN',
          points: [
            'error union 是值，必须 try / catch 显式处理',
            'errdefer 只在错误返回时执行',
            '?T 可选类型，用 orelse 提供默认值',
            '错误集可以组合，也可以推断'
          ],
          code: { lang: 'zig', src: 'const ParseError = error{ Empty, InvalidDigit };\n\nfn parseCents(s: []const u8) ParseError!u64 {\n    if (s.len == 0) return ParseError.Empty;\n    var total: u64 = 0;\n    for (s) |c| {\n        if (c < \'0\' or c > \'9\') return ParseError.InvalidDigit;\n        total = total * 10 + (c - \'0\');\n    }\n    return total;\n}' },
          pitfall: '用 catch unreachable 处理用户输入，等于写了个定时崩溃。',
          homework: '实现一个配置解析器，区分文件缺失、格式错误与字段非法。',
          ref: { label: '错误处理', url: 'https://ziglang.org/documentation/master/#Errors' }
        },
        {
          title: 'comptime 与 C 互操作', meta: '150 MIN',
          points: [
            'comptime 在编译期求值，可做泛型与代码生成',
            '@Type 构造类型，@field 反射字段',
            'export / extern 直接对接 C ABI',
            'build.zig 用代码描述构建，比 Makefile 更可编程'
          ],
          code: { lang: 'zig', src: 'fn Vec(comptime T: type) type {\n    return struct {\n        items: []T,\n        len: usize = 0,\n\n        pub fn push(self: *@This(), v: T) void {\n            self.items[self.len] = v;\n            self.len += 1;\n        }\n    };\n}\n\nvar buf: [16]u32 = undefined;\nvar v = Vec(u32){ .items = &buf };\nv.push(42);' },
          pitfall: '把 comptime 当运行时用，写出编译期死循环或超长编译。',
          homework: '写一个 comptime 生成的固定大小环形缓冲区。',
          ref: { label: 'comptime', url: 'https://ziglang.org/documentation/master/#comptime' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'Zig 与 C 的互操作边界', desc: '头文件翻译、ABI 对齐、错误码映射，迁移现有 C 库的实操。' },
    { tag: '技能扩展', title: 'build.zig 深入', desc: '交叉编译、目标三元组、自定义构建步骤。' },
    { tag: '领域扩展', title: 'WASM 与嵌入式', desc: 'freestanding 目标、无 OS 环境的内存布局。' }
  ],
  projects: [
    { level: 'L1', title: '命令行计算器', desc: '解析、错误联合、测试。', weeks: '3 天', stack: 'Zig' },
    { level: 'L2', title: 'C 库替代品', desc: '用 Zig 重写一个小型 C 库，保持 ABI 兼容。', weeks: '2 周', stack: 'Zig' },
    { level: 'L3', title: 'WASM 图像滤镜', desc: '编译到 WASM，与 JS 交互。', weeks: '3 周', stack: 'WASM' }
  ],
  ecosystem: [
    { name: 'zig build', desc: '内置构建系统，无需外部工具' },
    { name: 'Ziglings', desc: '通过修 bug 学 Zig 的练习集' },
    { name: 'bun', desc: '用 Zig 写的 JS 运行时，证明其工程可行性' }
  ]
});

window.LANGS.push({
  id: 'assembly',
  name: 'Assembly',
  cn: '汇编 · x86-64',
  cats: ['systems'],
  tags: ['底层', '逆向', '性能'],
  difficulty: 4,
  depth: 'core',
  version: 'x86-64 / AT&T & Intel',
  year: 1949,
  typing: '无类型',
  paradigm: '指令式',
  positioning: '理解编译器输出、调试崩溃与逆向工程的最后一块拼图',
  blurb: '你不需要用汇编写业务，但你需要能读懂它。崩溃现场、性能热点、安全漏洞，最后都落在这几十条指令上。',
  teacherNote: '教学只覆盖 x86-64 的一个子集：寄存器、栈帧、调用约定、寻址模式、系统调用。<strong>目标是能看懂 gcc -S 的输出和 gdb 的汇编窗口</strong>，不是手写大型程序。配合 C 一起学，效果最好。',
  useCases: ['性能分析与优化验证', '逆向与安全研究', '编译器与运行时开发', '嵌入式启动代码'],
  official: [
    { label: 'Intel 软件开发手册', url: 'https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html', note: '指令集权威' },
    { label: 'AMD64 ABI', url: 'https://gitlab.com/x86-psABIs/x86-64-ABI', note: '调用约定' },
    { label: 'Godbolt 编译器探索器', url: 'https://godbolt.org/', note: '看 C 编译成什么' }
  ],
  video: [
    { label: 'MIT OCW · 6.004 计算结构', url: 'https://ocw.mit.edu/', note: '体系结构基础' },
    { label: 'LiveOverflow · 二进制安全', url: 'https://www.youtube.com/@LiveOverflow', note: '实战向' }
  ],
  curriculum: [
    {
      no: '01', title: '机器层基础', goal: '寄存器、栈、调用约定',
      lessons: [
        {
          title: '寄存器与寻址模式', meta: '90 MIN',
          points: [
            '通用寄存器：rax / rbx / rcx / rdx / rsi / rdi / rbp / rsp / r8–r15',
            'AT&T 是源在前，Intel 是目标在前，读文档先确认语法',
            'mov 的变体决定操作数宽度：movb / movw / movl / movq',
            '内存寻址 disp(base, index, scale) 是数组与结构体的基础'
          ],
          code: { lang: 'asm', src: '# AT&T 语法\nmovq  $42, %rax        # rax = 42\nmovq  (%rdi), %rax     # rax = *rdi\nmovq  8(%rdi,%rsi,8), %rax  # rax = *(rdi + 8 + rsi*8)\naddq  %rsi, %rax\ncmpq  $0, %rax\nje    .L_zero' },
          pitfall: '把 AT&T 与 Intel 语法混看，操作数顺序完全相反。',
          homework: '把一段 C 数组访问编译成汇编，逐行标注寻址计算。',
          ref: { label: 'x86 指令参考', url: 'https://www.felixcloutier.com/x86/' }
        },
        {
          title: '栈帧与函数调用', meta: '120 MIN',
          points: [
            'call 压入返回地址，ret 弹出',
            'System V AMD64：rdi, rsi, rdx, rcx, r8, r9 传参，rax 返值',
            '栈 16 字节对齐，否则 SSE 指令可能崩',
            '局部变量在栈上，rbp 常用于帧指针定位'
          ],
          code: { lang: 'asm', src: 'sum:\n    pushq %rbp\n    movq  %rsp, %rbp\n    xorl  %eax, %eax        # total = 0\n    xorl  %ecx, %ecx        # i = 0\n.L_loop:\n    cmpl %edi, %ecx\n    jge  .L_done\n    addl (%rsi,%rcx,4), %eax\n    incl %ecx\n    jmp  .L_loop\n.L_done:\n    popq %rbp\n    ret' },
          pitfall: '忘记保持栈对齐，调用 printf 之类的函数会莫名崩溃。',
          homework: '手写一个函数，对 int 数组求和，用 C 调用它并验证。',
          ref: { label: 'System V ABI', url: 'https://wiki.osdev.org/System_V_ABI' }
        },
        {
          title: '系统调用与动态链接', meta: '120 MIN',
          points: [
            'syscall 指令，rax 放调用号，参数在 rdi/rsi/rdx/r10/r8/r9',
            '返回值负数表示 errno',
            'PLT / GOT 支撑动态链接的延迟绑定',
            'strace / ltrace 观察进程与库调用'
          ],
          code: { lang: 'asm', src: 'section .data\nmsg: db "hello", 10\nlen: equ $ - msg\n\nsection .text\nglobal _start\n_start:\n    mov $1, %rax       # sys_write\n    mov $1, %rdi       # stdout\n    lea msg(%rip), %rsi\n    mov $len, %rdx\n    syscall\n\n    mov $60, %rax      # sys_exit\n    xor %rdi, %rdi\n    syscall' },
          pitfall: '在 Linux 上抄 macOS 的系统调用号，程序直接返回错误。',
          homework: '写一个只用 syscall 输出当前时间的程序。',
          ref: { label: 'Linux syscall 表', url: 'https://filippo.io/linux-syscall-table/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'SIMD 与自动向量化', desc: 'SSE / AVX 寄存器与指令，编译器何时能自动向量化。' },
    { tag: '技能扩展', title: '逆向与调试', desc: 'objdump、gdb 汇编视图、栈回溯与 core dump 分析。' },
    { tag: '领域扩展', title: '操作系统启动', desc: 'bootloader、保护模式、页表，从加电到 main。' }
  ],
  projects: [
    { level: 'L1', title: '汇编小函数集', desc: '求和、字符串长度、内存拷贝，被 C 调用。', weeks: '3 天', stack: 'asm' },
    { level: 'L2', title: 'ELF 解析器', desc: '读文件头、段表、符号表。', weeks: '2 周', stack: 'C' },
    { level: 'L3', title: '迷你汇编器', desc: '把简单指令集汇编成机器码。', weeks: '3 周', stack: 'Python' }
  ],
  ecosystem: [
    { name: 'NASM', desc: 'Intel 语法汇编器' },
    { name: 'GDB', desc: '反汇编与寄存器调试' },
    { name: 'Godbolt', desc: '在线查看编译器输出' }
  ]
});

window.LANGS.push({
  id: 'verilog',
  name: 'Verilog / SystemVerilog',
  cn: '硬件描述语言',
  cats: ['systems'],
  tags: ['硬件', '芯片', 'FPGA'],
  difficulty: 4,
  depth: 'core',
  version: 'IEEE 1800-2023',
  year: 1984,
  typing: '四值逻辑（0/1/X/Z）',
  paradigm: '数据流 / 行为级',
  positioning: '从代码到芯片，软件工程师理解硬件的入口',
  blurb: 'Verilog 不是「并行执行的 C」。你描述的是电路，不是指令序列。写错一个 always 块，综合出来就是另一块芯片。',
  teacherNote: '初学者最大的误区是把 always 当函数写。<strong>先建立「时序逻辑 vs 组合逻辑」的分界</strong>：时钟边沿触发用非阻塞赋值，组合逻辑用阻塞赋值，且敏感列表要完整。把这两条守住，你就不会 synthesise 出锁存器。',
  useCases: ['FPGA 开发', '芯片前端设计', '数字电路教学', '硬件加速与验证'],
  official: [
    { label: 'HDLBits 在线练习', url: 'https://hdlbits.01xz.net/wiki/Main_Page', note: '最好的入门练习' },
    { label: 'IEEE 1800 标准概览', url: 'https://standards.ieee.org/ieee/1800/7743/', note: '语言标准' },
    { label: 'Verilator 文档', url: 'https://verilator.org/guide/latest/', note: '开源仿真器' }
  ],
  video: [
    { label: 'MIT OCW · 6.004', url: 'https://ocw.mit.edu/', note: '数字系统' },
    { label: 'Nand2Tetris', url: 'https://www.nand2tetris.org/', note: '从门到 CPU' }
  ],
  curriculum: [
    {
      no: '01', title: '从逻辑门到模块', goal: '组合逻辑、时序逻辑与仿真',
      lessons: [
        {
          title: '模块、端口与位宽', meta: '90 MIN',
          points: [
            'module 是硬件单元，端口方向 input / output / inout',
            '位宽必须显式，隐式截断是常见 bug',
            'wire 表示连线，reg 表示可存储变量（行为级）',
            'parameter 让模块可复用'
          ],
          code: { lang: 'verilog', src: 'module mux2 #(parameter W = 8) (\n    input  logic [W-1:0] a,\n    input  logic [W-1:0] b,\n    input  logic         sel,\n    output logic [W-1:0] y\n);\n    assign y = sel ? b : a;\nendmodule' },
          pitfall: '端口位宽不匹配，综合工具只给 warning，仿真结果却是错的。',
          homework: '实现 4 选 1 多路选择器，参数化位宽，写 testbench 验证。',
          ref: { label: 'HDLBits · 基础', url: 'https://hdlbits.01xz.net/wiki/Getting_Started' }
        },
        {
          title: 'always 块：组合与时序', meta: '120 MIN',
          points: [
            '组合逻辑用 always_comb，敏感列表自动推导',
            '时序逻辑用 always_ff @(posedge clk)，非阻塞赋值',
            '同一 always 块不要混用阻塞与非阻塞',
            'if / case 不完整会综合出锁存器'
          ],
          code: { lang: 'verilog', src: 'module counter #(parameter N = 8) (\n    input  logic clk,\n    input  logic rst_n,\n    input  logic en,\n    output logic [N-1:0] q\n);\n    always_ff @(posedge clk or negedge rst_n) begin\n        if (!rst_n)      q <= \'0;\n        else if (en)     q <= q + 1\'b1;\n    end\nendmodule' },
          pitfall: '在时序 always 里用阻塞赋值，仿真能过、综合后时序错乱。',
          homework: '写一个带使能、复位、溢出的计数器，跑波形确认。',
          ref: { label: 'HDLBits · 时序', url: 'https://hdlbits.01xz.net/wiki/Sequential_Logic' }
        },
        {
          title: '状态机与 testbench', meta: '150 MIN',
          points: [
            '三段式状态机：状态寄存、次态组合、输出组合',
            'testbench 用 initial + #delay 产生激励',
            '用 $display / $monitor 观察，用断言检查',
            '覆盖复位、边界与非法输入'
          ],
          code: { lang: 'verilog', src: 'module tb_counter;\n    logic clk = 0, rst_n = 0, en = 0;\n    logic [7:0] q;\n\n    counter u_dut(.clk(clk), .rst_n(rst_n), .en(en), .q(q));\n\n    always #5 clk = ~clk;   // 100MHz\n\n    initial begin\n        repeat (2) @(posedge clk);\n        rst_n = 1; en = 1;\n        repeat (10) @(posedge clk);\n        if (q !== 8\'d10) $error("q=%0d", q);\n        $finish;\n    end\nendmodule' },
          pitfall: 'testbench 不检查结果，只看波形「大概对」，回归时无法自动化。',
          homework: '实现一个序列检测状态机（检测 1011），写自检查 testbench。',
          ref: { label: 'HDLBits · 状态机', url: 'https://hdlbits.01xz.net/wiki/More_Circuits' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '时序约束与 STA', desc: 'setup / hold、时钟域、亚稳态，为什么仿真过了上板还是错。' },
    { tag: '技能扩展', title: '验证方法学', desc: 'SystemVerilog 断言、UVM、覆盖率驱动验证。' },
    { tag: '领域扩展', title: '软硬协同', desc: 'RISC-V、总线协议、驱动与 FPGA 加速卡。' }
  ],
  projects: [
    { level: 'L1', title: '七段数码管驱动', desc: '译码、扫描、消隐。', weeks: '1 周', stack: 'Verilog' },
    { level: 'L2', title: 'UART 收发器', desc: '波特率生成、采样、FIFO。', weeks: '2 周', stack: 'Verilog' },
    { level: 'L3', title: 'RISC-V 单周期 CPU', desc: '取指、译码、执行、访存、写回。', weeks: '5 周', stack: 'SystemVerilog' }
  ],
  ecosystem: [
    { name: 'Verilator', desc: '开源高性能仿真器' },
    { name: 'Yosys', desc: '开源综合工具链' },
    { name: 'GTKWave', desc: '波形查看' }
  ]
});

window.LANGS.push({
  id: 'fortran',
  name: 'Fortran',
  cn: '科学计算老兵',
  cats: ['systems', 'data'],
  tags: ['高性能计算', '科学计算', '数值'],
  difficulty: 3,
  depth: 'core',
  version: 'Fortran 2023',
  year: 1957,
  typing: '静态强类型',
  paradigm: '过程式 / 数组导向',
  positioning: '气象、流体、物理仿真里跑了几十年的高性能语言',
  blurb: '语法老派，但对多维数组和数值计算的支持，至今仍让很多语言羡慕。科学计算的基础设施里到处是它。',
  teacherNote: '如果你的目标是读懂或改造数值模拟代码，Fortran 的投入产出比很高。<strong>重点掌握数组切片、module、intent 与内存布局</strong>；性能部分要理解列主序（column-major），这决定了循环该把哪个下标放内层。',
  useCases: ['气象与气候模拟', '计算流体力学', '有限元与物理仿真', '高性能数学库（BLAS/LAPACK）'],
  official: [
    { label: 'Fortran-lang 学习站', url: 'https://fortran-lang.org/learn/', note: '现代 Fortran 入门' },
    { label: 'gfortran 文档', url: 'https://gcc.gnu.org/fortran/', note: '编译器' },
    { label: 'Fortran 标准', url: 'https://wg5-fortran.org/', note: '语言标准' }
  ],
  video: [
    { label: 'MIT OCW · 数值方法', url: 'https://ocw.mit.edu/', note: '数值与 HPC 基础' },
    { label: 'Fortran-lang 教程', url: 'https://fortran-lang.org/learn/', note: '官方快速入门' }
  ],
  curriculum: [
    {
      no: '01', title: '数组与模块', goal: '用数组思维写数值代码',
      lessons: [
        {
          title: '程序结构、类型与 intent', meta: '90 MIN',
          points: [
            'program / module / subroutine / function 分工明确',
            'implicit none 必须写，禁止隐式类型',
            'intent(in/out/inout) 声明参数方向，便于优化与检查',
            'kind 指定精度，real(dp) 比 real*8 更可移植'
          ],
          code: { lang: 'fortran', src: 'module physics\n    use, intrinsic :: iso_fortran_env, only: dp => real64\n    implicit none\ncontains\n    pure function kinetic_energy(mass, velocity) result(e)\n        real(dp), intent(in) :: mass, velocity\n        real(dp) :: e\n        e = 0.5_dp * mass * velocity**2\n    end function kinetic_energy\nend module physics' },
          pitfall: '不写 implicit none，变量名打错就变成新变量，值为 0。',
          homework: '把一段脚本改写成 module + pure function 结构。',
          ref: { label: 'Fortran 快速入门', url: 'https://fortran-lang.org/learn/quickstart/' }
        },
        {
          title: '数组运算与内存布局', meta: '120 MIN',
          points: [
            '整数组运算无需循环：a = b * 2 + c',
            '切片 a(2:10:2) 与掩码 where 是性能关键',
            '列主序：最左下标变化最快，内层循环放第一维',
            'allocatable 自动释放，避免内存泄漏'
          ],
          code: { lang: 'fortran', src: 'real(dp), allocatable :: grid(:,:), tmp(:,:)\nallocate(grid(1024, 1024))\ncall random_number(grid)\n\n! 列主序：第一维在内层，缓存友好\ntmp = 0.0_dp\ndo j = 1, size(grid, 2)\n    do i = 1, size(grid, 1)\n        tmp(i, j) = 0.25_dp * (grid(i, j) + grid(i, j))\n    end do\nend do' },
          pitfall: '按 C 的行主序习惯写循环，缓存命中率暴跌，性能差数倍。',
          homework: '实现二维热传导的一次迭代，对比两种循环顺序的耗时。',
          ref: { label: '数组编程', url: 'https://fortran-lang.org/learn/quickstart/arrays_strings' }
        },
        {
          title: '与 C / Python 协作', meta: '120 MIN',
          points: [
            'bind(C) 保证与 C 的 ABI 兼容',
            'iso_c_binding 处理类型映射',
            '编译成共享库供 Python ctypes / f2py 调用',
            'OpenMP 指令并行化循环'
          ],
          code: { lang: 'fortran', src: 'subroutine axpy(n, a, x, y) bind(C, name="axpy")\n    use iso_c_binding, only: c_int, c_double\n    integer(c_int), value :: n\n    real(c_double), value :: a\n    real(c_double) :: x(n), y(n)\n    integer :: i\n    !$omp parallel do\n    do i = 1, n\n        y(i) = a * x(i) + y(i)\n    end do\nend subroutine axpy' },
          pitfall: '默认参数按引用传递，与 C 的按值传递不一致，必须写 value。',
          homework: '把 axpy 编译成 .so，用 Python 调用并验证结果。',
          ref: { label: 'C 互操作', url: 'https://fortran-lang.org/learn/interop/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'BLAS / LAPACK 生态', desc: '为什么矩阵运算要调库而不是自己写三重循环。' },
    { tag: '技能扩展', title: 'MPI 与 OpenMP', desc: '分布式与共享内存两套并行模型，以及强弱扩展性。' },
    { tag: '领域扩展', title: 'GPU 加速', desc: 'OpenACC / CUDA Fortran，把循环搬到显卡。' }
  ],
  projects: [
    { level: 'L1', title: '数值积分器', desc: '梯形法、辛普森法，误差分析。', weeks: '3 天', stack: 'Fortran' },
    { level: 'L2', title: '二维热传导', desc: '显式差分、稳定性条件、可视化。', weeks: '2 周', stack: 'Fortran' },
    { level: 'L3', title: '并行 N 体模拟', desc: 'OpenMP + 邻居列表，性能扩展曲线。', weeks: '3 周', stack: 'HPC' }
  ],
  ecosystem: [
    { name: 'gfortran', desc: 'GCC 的 Fortran 前端' },
    { name: 'fpm', desc: 'Fortran 包管理器与构建工具' },
    { name: 'LAPACK', desc: '线性代数核心库' }
  ]
});

window.LANGS.push({
  id: 'nim',
  name: 'Nim',
  cn: 'Python 语法，C 性能',
  cats: ['systems', 'scripting'],
  tags: ['系统', '编译期', '跨平台'],
  difficulty: 3,
  depth: 'core',
  version: '2.2',
  year: 2008,
  typing: '静态强类型',
  paradigm: '多范式 + 宏',
  positioning: '想要 Python 的可读性和 C 的运行效率时的小众选项',
  blurb: '缩进语法、编译成 C、无 GC 也能跑。生态不大，但写小工具和跨平台程序很舒服。',
  teacherNote: 'Nim 的杀手锏是<strong>宏与编译期执行</strong>，这让它能用库的方式扩展语法。但它不是主流就业语言，建议作为「第二工具箱」：当你需要单文件、无运行时依赖、跨平台的小工具时，它会很顺手。',
  useCases: ['跨平台 CLI 工具', '小型服务与脚本', '游戏与图形实验', '嵌入式原型'],
  official: [
    { label: 'Nim 官方教程', url: 'https://nim-lang.org/docs/tut1.html', note: '两部分教程' },
    { label: 'Nim 手册', url: 'https://nim-lang.org/docs/manual.html', note: '语义细节' },
    { label: 'Nimble 包管理', url: 'https://nim-lang.org/docs/nimble.html', note: '依赖管理' }
  ],
  video: [
    { label: 'Nim 官方频道', url: 'https://www.youtube.com/@nimlang', note: '版本与特性' },
    { label: 'Nim 社区资源', url: 'https://nim-lang.org/learn.html', note: '教程汇总' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与元编程', goal: '缩进语法、泛型、宏与内存策略',
      lessons: [
        {
          title: '类型、泛型与效果系统', meta: '90 MIN',
          points: [
            'var / let / const 语义分明，let 不可重新赋值',
            '泛型用 [T] 声明，编译期单态化',
            'raises 标注可抛异常，便于推断',
            'distinct 类型防止单位混用'
          ],
          code: { lang: 'nim', src: 'type\n  Meters = distinct float64\n  Seconds = distinct float64\n\nproc speed(d: Meters, t: Seconds): float64 =\n  float64(d) / float64(t)\n\nlet d = Meters(100.0)\nlet t = Seconds(9.58)\necho speed(d, t), " m/s"' },
          pitfall: '用 float 表示所有物理量，最后分不清米和秒。用 distinct 加一层保护。',
          homework: '用 distinct 定义金额与数量类型，禁止直接相乘。',
          ref: { label: 'Nim 教程（二）', url: 'https://nim-lang.org/docs/tut2.html' }
        },
        {
          title: '宏与编译期计算', meta: '120 MIN',
          points: [
            'macro 接收 AST，返回 AST',
            'static 块在编译期执行',
            '模板（template）是卫生宏，适合零成本抽象',
            '编译期可读文件、生成代码、做校验'
          ],
          code: { lang: 'nim', src: 'import macros\n\nmacro assertPositive(x: untyped): untyped =\n  quote do:\n    doAssert(`x` > 0, "必须为正数，实际为 " & $`x`)\n\nlet n = 42\nassertPositive(n)\n\nstatic:\n  echo "编译期就执行了这段"' },
          pitfall: '把宏当运行时函数用，写出难以调试的展开代码。',
          homework: '写一个宏，自动为对象生成 toJson 方法。',
          ref: { label: '宏教程', url: 'https://nim-lang.org/docs/macros.html' }
        },
        {
          title: '内存管理与 C 互操作', meta: '120 MIN',
          points: [
            'ARC / ORC 是默认内存策略，可选 --mm:refc',
            'importc 直接调用 C 函数',
            '编译成独立二进制，无运行时依赖',
            'cross-compile 到 Windows / ARM 很方便'
          ],
          code: { lang: 'nim', src: 'proc strlen(s: cstring): csize_t {.importc, header: "<string.h>".}\n\nlet msg = "atlas"\necho "len=", strlen(cstring(msg))' },
          pitfall: '在 ARC 下跨线程共享 ref 对象，忘记加锁。',
          homework: '写一个调用 C 数学库的 CLI，交叉编译到 Windows。',
          ref: { label: 'Nim 与 C', url: 'https://nim-lang.org/docs/backends.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '编译期 DSL', desc: '用宏构建 HTML / SQL DSL，理解 AST 操作的成本。' },
    { tag: '技能扩展', title: 'Nim + SDL / OpenGL', desc: '写小型游戏原型，验证跨平台构建流程。' },
    { tag: '领域扩展', title: '与 Python 互操作', desc: 'nimpy 把 Nim 模块当 Python 扩展用。' }
  ],
  projects: [
    { level: 'L1', title: '命令行工具集', desc: '文件批量重命名、哈希校验。', weeks: '3 天', stack: 'Nim' },
    { level: 'L2', title: '静态站点生成器', desc: 'Markdown 解析、模板、增量构建。', weeks: '2 周', stack: 'Nim' },
    { level: 'L3', title: '小游戏', desc: 'SDL2 渲染、输入、碰撞。', weeks: '3 周', stack: 'SDL' }
  ],
  ecosystem: [
    { name: 'Nimble', desc: '官方包管理与构建' },
    { name: 'nimpy', desc: 'Python 互操作' },
    { name: 'karax', desc: 'Nim 的前端框架' }
  ]
});

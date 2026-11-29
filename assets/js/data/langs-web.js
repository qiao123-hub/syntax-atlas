/* 语言课程数据 · 第一部分：Web 与移动核心 */
window.LANGS = window.LANGS || [];

window.LANGS.push({
  id: 'python',
  name: 'Python',
  cn: '蟒蛇 · 通用脚本',
  cats: ['data', 'backend'],
  tags: ['数据/AI', '自动化', '服务端'],
  difficulty: 1,
  depth: 'full',
  version: '3.13 / 3.14',
  year: 1991,
  typing: '动态强类型',
  paradigm: '多范式（OOP / 函数式）',
  positioning: '数据、AI 与自动化的通用语',
  blurb: '语法最省事的语言，也是最容易写出慢代码的语言。学它要同时学「怎么写」和「怎么不写」。',
  teacherNote: 'Python 的入门曲线平缓，但工程曲线很陡。我的建议是：第一周就装上 uv、pyright 和 pytest，把工程习惯和语法一起长出来。<strong>不要用 Jupyter 当唯一编辑器</strong>——它会让你习惯隐藏状态，而生产代码最怕隐藏状态。',
  useCases: ['数据分析与可视化', '机器学习 / LLM 应用', 'Web API 与自动化脚本', '运维与爬虫'],
  official: [
    { label: 'Python 官方教程', url: 'https://docs.python.org/3/tutorial/', note: '中文版可切换' },
    { label: '语言参考（Language Reference）', url: 'https://docs.python.org/3/reference/', note: '查语义，不查用法' },
    { label: 'PyPA 打包指南', url: 'https://packaging.python.org/', note: 'pyproject 规范' }
  ],
  video: [
    { label: 'freeCodeCamp · Python 全课程', url: 'https://www.youtube.com/@freecodecamp', note: '英文 · 适合打底' },
    { label: 'ArjanCodes · 工程化实践', url: 'https://www.youtube.com/@ArjanCodes', note: '设计模式与重构' }
  ],
  curriculum: [
    {
      no: '01', title: '语言内核', goal: '把语法写成肌肉记忆，理解名字、对象与作用域',
      lessons: [
        {
          title: '环境、解释器与项目骨架', meta: '90 MIN',
          points: [
            'uv / venv 做环境隔离，一个项目一个解释器',
            'pyproject.toml 是唯一配置入口，setup.py 只做兼容',
            'REPL 用来验证假设，不用来写程序',
            '锁定 3.12+ 后可以放心用类型参数语法与更快的解释器'
          ],
          code: { lang: 'bash', src: 'uv init atlas-demo\ncd atlas-demo\nuv add httpx pydantic\nuv run python -c "import sys; print(sys.version)"' },
          pitfall: '直接用系统 Python 执行 pip install，三个月后你会有一个无法复现的环境。',
          homework: '新建一个项目，加入一个 CLI 入口（[project.scripts]），用 uv run 启动。',
          ref: { label: '官方教程 §1–2', url: 'https://docs.python.org/3/tutorial/interpreter.html' }
        },
        {
          title: '对象模型、可变性与切片', meta: '120 MIN',
          points: [
            '变量是名字到对象的绑定，赋值不复制对象',
            'is 比较身份，== 比较值；小整数与字符串驻留只影响身份',
            '默认参数在函数定义时求值一次，可变默认值是经典陷阱',
            '切片返回新对象（浅拷贝），嵌套结构仍然共享'
          ],
          code: { lang: 'python', src: 'def append_log(item, bucket=[]):      # 陷阱：bucket 只创建一次\n    bucket.append(item)\n    return bucket\n\nprint(append_log(1))   # [1]\nprint(append_log(2))   # [1, 2]  ← 不是 [2]\n\n# 正确写法\ndef append_log(item, bucket=None):\n    bucket = [] if bucket is None else bucket\n    bucket.append(item)\n    return bucket' },
          pitfall: '以为赋值会复制列表：b = a 之后改 b，a 也会变。需要副本时明确写 a.copy() 或 copy.deepcopy(a)。',
          homework: '写一个函数，接收二维列表并返回转置，要求不修改入参，说明你用的是浅拷贝还是深拷贝。',
          ref: { label: '数据模型', url: 'https://docs.python.org/3/reference/datamodel.html' }
        },
        {
          title: '推导式、迭代协议与生成器', meta: '120 MIN',
          points: [
            'for 本质是 iter() + next() + StopIteration',
            '生成器函数在 yield 处暂停，适合处理大于内存的数据',
            'yield from 委托子生成器，是写管道的利器',
            '推导式只适合单层表达式，嵌套超过两层就该拆函数'
          ],
          code: { lang: 'python', src: 'def read_rows(path):\n    with open(path, encoding="utf-8") as f:\n        for line in f:                    # 逐行，不占内存\n            yield line.rstrip("\\n").split(",")\n\ndef only_valid(rows):\n    for row in rows:\n        if len(row) == 4 and row[2].isdigit():\n            yield row\n\ntotal = sum(int(r[2]) for r in only_valid(read_rows("sales.csv")))\nprint(total)   # 全流程只占一行内存' },
          pitfall: '生成器只能遍历一次。调试时先 list(gen) 看一眼，再放回流水线，否则会得到空结果。',
          homework: '实现一个读取日志文件的生成器管道：过滤 ERROR → 提取时间戳 → 按分钟计数。',
          ref: { label: '迭代器类型', url: 'https://docs.python.org/3/library/stdtypes.html#iterator-types' }
        },
        {
          title: '闭包、装饰器与作用域', meta: '120 MIN',
          points: [
            '函数是一等对象，可以当参数、当返回值、挂属性',
            '闭包捕获的是变量本身，循环里创建闭包要绑定默认参数',
            '装饰器是「接收函数返回函数」的高阶函数，@ 只是语法糖',
            'functools.wraps 保留元信息，否则日志和文档全丢'
          ],
          code: { lang: 'python', src: 'import functools, time\n\ndef retry(times=3, delay=0.5):\n    def decorator(fn):\n        @functools.wraps(fn)\n        def wrapper(*args, **kwargs):\n            for attempt in range(1, times + 1):\n                try:\n                    return fn(*args, **kwargs)\n                except ConnectionError:\n                    if attempt == times:\n                        raise\n                    time.sleep(delay * attempt)\n        return wrapper\n    return decorator\n\n@retry(times=4)\ndef fetch(url): ...' },
          pitfall: '在装饰器里忘记返回 wrapper，被装饰的函数会变成 None。',
          homework: '写一个 @timed 装饰器，打印函数耗时与入参数量，要求保留原函数的 __name__。',
          ref: { label: 'functools', url: 'https://docs.python.org/3/library/functools.html' }
        }
      ]
    },
    {
      no: '02', title: '工程化', goal: '从「能跑」到「可维护、可测试、可发布」',
      lessons: [
        {
          title: '模块、包与导入系统', meta: '90 MIN',
          points: [
            'import 只执行一次，模块对象缓存在 sys.modules',
            '绝对导入优先，相对导入只在包内部使用',
            '循环导入的根因是模块级副作用，解法是延迟导入或抽出依赖',
            'src/ 布局能避免「本地能跑、安装后找不到包」'
          ],
          code: { lang: 'python', src: '# 项目结构\n# src/atlas/__init__.py\n# src/atlas/core.py\n# tests/test_core.py\n\nfrom atlas.core import normalize   # 绝对导入，永远可预测\n\ndef normalize(text: str) -> str:\n    return " ".join(text.split()).lower()' },
          pitfall: '用 python 脚本所在目录碰运气找包。安装成 wheel 后路径全变，必须用可安装的包结构。',
          homework: '把一个单文件脚本拆成 src 布局的包，补上 __init__.py 与入口点。',
          ref: { label: '模块系统', url: 'https://docs.python.org/3/reference/import.html' }
        },
        {
          title: '类型标注与静态检查', meta: '120 MIN',
          points: [
            '标注不参与运行时校验，它是给 pyright / mypy 看的契约',
            'Protocol 做结构化子类型，比继承更灵活',
            'TypedDict 描述 JSON 形状，配合 Pydantic 做边界校验',
            '把 strict 打开，先修公共接口，再修内部实现'
          ],
          code: { lang: 'python', src: 'from typing import Protocol\n\nclass Notifier(Protocol):\n    def send(self, user_id: str, text: str) -> None: ...\n\ndef alert(n: Notifier, users: list[str], text: str) -> int:\n    for uid in users:\n        n.send(uid, text)\n    return len(users)' },
          pitfall: '以为写了类型就不会传错。运行时的数据来自网络和文件，边界处仍要校验。',
          homework: '给现有项目开启 pyright strict，统计错误类型分布，先修 20 个。',
          ref: { label: 'typing 文档', url: 'https://docs.python.org/3/library/typing.html' }
        },
        {
          title: '异常、上下文管理器与资源', meta: '90 MIN',
          points: [
            'with 保证退出时释放资源，即使中途抛异常',
            'raise ... from err 保留异常链，排查时能顺藤摸瓜',
            '自定义异常按业务分层，不要把所有错误都塞进 Exception',
            'contextlib.suppress 只用于明确可忽略的错误'
          ],
          code: { lang: 'python', src: 'from contextlib import contextmanager\nimport time\n\n@contextmanager\ndef timer(label: str):\n    start = time.perf_counter()\n    try:\n        yield\n    finally:\n        print(f"{label}: {time.perf_counter() - start:.3f}s")\n\nwith timer("load"):\n    data = [i * i for i in range(1_000_000)]' },
          pitfall: 'except Exception: pass —— 这是把 bug 埋进土里，不是错误处理。',
          homework: '为文件导入流程设计三层异常：格式错误、校验失败、存储失败，并写出捕获顺序。',
          ref: { label: '错误与异常', url: 'https://docs.python.org/3/tutorial/errors.html' }
        },
        {
          title: 'pytest、夹具与测试策略', meta: '120 MIN',
          points: [
            '一个测试只验证一个行为，命名写清「场景 + 期望」',
            'fixture 管资源与复用，scope 决定生命周期',
            '参数化覆盖边界值，比复制粘贴五个测试函数好维护',
            '覆盖率是下限不是目标，没断言的测试也会「覆盖」'
          ],
          code: { lang: 'python', src: 'import pytest\nfrom atlas.core import normalize\n\n@pytest.mark.parametrize("raw, expected", [\n    ("  Hello   World ", "hello world"),\n    ("A\\nB", "a b"),\n    ("", ""),\n])\ndef test_normalize(raw, expected):\n    assert normalize(raw) == expected' },
          pitfall: '测试依赖执行顺序或共享可变状态，单独跑就挂。',
          homework: '为你的 CLI 工具写 8 个测试：正常路径 3 个、边界 3 个、异常 2 个。',
          ref: { label: 'pytest 文档', url: 'https://docs.pytest.org/' }
        }
      ]
    },
    {
      no: '03', title: '数据与并发', goal: '能处理十万行数据，也知道什么时候别用 Python 硬算',
      lessons: [
        {
          title: '向量化：NumPy 与 pandas', meta: '150 MIN',
          points: [
            'NumPy 的性能来自连续内存 + C 循环，不是来自语法',
            'dtype 决定内存与精度，object 列是性能黑洞',
            'pandas 的链式操作要用 .loc 明确赋值，避免链式索引',
            '数据超过内存时换 Polars / DuckDB，而不是加机器'
          ],
          code: { lang: 'python', src: 'import pandas as pd\n\ndf = pd.read_parquet("orders.parquet")\nreport = (\n    df.assign(amount=df.qty * df.unit_price)\n      .query("status == \'paid\'")\n      .groupby("region", as_index=False)\n      .agg(orders=("id", "count"), revenue=("amount", "sum"))\n      .sort_values("revenue", ascending=False)\n)\nprint(report.head())' },
          pitfall: '在 DataFrame 上写 for 循环逐行改值，十万行能慢 100 倍。',
          homework: '用一份真实 CSV 做区域销售汇总，对比 for 循环与向量化的耗时。',
          ref: { label: 'pandas 用户指南', url: 'https://pandas.pydata.org/docs/user_guide/' }
        },
        {
          title: '文件、编码与数据格式', meta: '90 MIN',
          points: [
            'pathlib 处理路径，不要手拼字符串',
            '文本一定显式指定 encoding="utf-8"，Windows 默认不是',
            'Parquet 列式存储适合分析，CSV 只适合交换',
            '大文件用流式读取或分块处理，别一次 read() 进来'
          ],
          code: { lang: 'python', src: 'from pathlib import Path\nimport json\n\nroot = Path("data")\nfor path in root.glob("*.json"):\n    payload = json.loads(path.read_text(encoding="utf-8"))\n    print(path.stem, len(payload.get("items", [])))' },
          pitfall: '用 open() 不关文件。用 with，或者用 Path.read_text()。',
          homework: '写一个脚本，把目录下所有 CSV 合并成单个 Parquet，并输出行数与列类型报告。',
          ref: { label: 'pathlib', url: 'https://docs.python.org/3/library/pathlib.html' }
        },
        {
          title: '并发模型：线程、进程与 asyncio', meta: '150 MIN',
          points: [
            'I/O 密集用 asyncio 或线程，CPU 密集用多进程',
            'GIL 让纯 Python 多线程无法并行计算，但会释放给 I/O',
            'asyncio 的并发来自「等待时切换」，不是来自更多线程',
            '共享状态优先用队列传递，少用锁'
          ],
          code: { lang: 'python', src: 'import asyncio, httpx\n\nasync def fetch(client, url, sem):\n    async with sem:\n        r = await client.get(url, timeout=10)\n        return url, r.status_code\n\nasync def main(urls):\n    sem = asyncio.Semaphore(8)\n    async with httpx.AsyncClient() as client:\n        results = await asyncio.gather(*(fetch(client, u, sem) for u in urls))\n    return results' },
          pitfall: '在 async 函数里调用 time.sleep 或同步 requests，整个事件循环会被卡死。',
          homework: '把 100 个 URL 的抓取改成并发版本，限制并发数为 8，记录总耗时。',
          ref: { label: 'asyncio', url: 'https://docs.python.org/3/library/asyncio.html' }
        }
      ]
    },
    {
      no: '04', title: '交付与上线', goal: '把脚本变成别人能用的服务',
      lessons: [
        {
          title: 'FastAPI：类型驱动的 API', meta: '150 MIN',
          points: [
            'Pydantic 模型就是请求契约，校验发生在边界',
            '依赖注入管理数据库连接、鉴权与配置',
            'async 端点里只调用 async 客户端',
            'OpenAPI 自动生成，前端可以直接对接'
          ],
          code: { lang: 'python', src: 'from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title="Atlas API")\n\nclass Order(BaseModel):\n    sku: str = Field(min_length=3)\n    qty: int = Field(gt=0, le=999)\n\n@app.post("/orders", status_code=201)\ndef create_order(order: Order):\n    if order.sku.startswith("X"):\n        raise HTTPException(422, "该商品已下架")\n    return {"id": "ord_1", **order.model_dump()}' },
          pitfall: '把 ORM 对象直接当响应模型，导致敏感字段泄露或序列化失败。',
          homework: '实现 /orders 的创建与查询，加上分页与统一错误格式。',
          ref: { label: 'FastAPI 教程', url: 'https://fastapi.tiangolo.com/tutorial/' }
        },
        {
          title: '打包、容器与部署', meta: '120 MIN',
          points: [
            'wheel 是分发单位，版本号遵循语义化版本',
            'Docker 多阶段构建，运行镜像只带依赖不带编译器',
            'uvicorn 跑应用，进程数按 CPU 核数配置',
            '健康检查与日志是上线的最低要求'
          ],
          code: { lang: 'dockerfile', src: 'FROM python:3.13-slim AS base\nWORKDIR /app\nCOPY pyproject.toml uv.lock ./\nRUN pip install uv && uv sync --frozen --no-dev\nCOPY src ./src\nEXPOSE 8000\nCMD ["uv", "run", "uvicorn", "atlas.api:app", "--host", "0.0.0.0", "--port", "8000"]' },
          pitfall: '镜像里包含 .env 和测试数据。用 .dockerignore，密钥走环境变量。',
          homework: '把 FastAPI 服务容器化，镜像小于 300MB，并写一份启动说明。',
          ref: { label: 'Docker Python 指南', url: 'https://docs.docker.com/language/python/' }
        },
        {
          title: '性能剖析与优化顺序', meta: '120 MIN',
          points: [
            '先测量再优化：cProfile 看函数级，py-spy 看线上火焰图',
            '缓存只加在纯函数和热点上，失效策略先想清楚',
            '算法与数据结构优化通常比换语言收益大',
            '真的需要极限性能时，把热点下沉到 C / Rust 扩展'
          ],
          code: { lang: 'python', src: 'import cProfile, pstats\n\ndef workload():\n    return sum(i * i for i in range(2_000_000))\n\ncProfile.run("workload()", "prof.out")\npstats.Stats("prof.out").sort_stats("cumtime").print_stats(10)' },
          pitfall: '在没有基线与压测的情况下直接上缓存、上异步、上微服务。',
          homework: '给一个慢接口做压测，画出优化前后的 P95 延迟对比。',
          ref: { label: 'profile 模块', url: 'https://docs.python.org/3/library/profile.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'CPython 解释器是怎么跑起来的', desc: '读 dis 反汇编、理解字节码与栈帧，再去看 LOAD_FAST 为什么快。' },
    { tag: '技能扩展', title: '工程习惯：pre-commit + ruff + pyright', desc: '把格式化、lint、类型检查串成提交钩子，代码 Review 只谈设计。' },
    { tag: '领域扩展', title: '从脚本到数据管道', desc: 'Airflow / Dagster 的任务编排模型，以及幂等与重跑。' },
    { tag: '领域扩展', title: 'LLM 应用层', desc: '上下文管理、结构化输出、工具调用与评测，见 AI/Agent 专项。' }
  ],
  projects: [
    { level: 'L1', title: '命令行文件整理器', desc: '按扩展名与日期归档文件，支持 dry-run 与撤销。', weeks: '1 周', stack: 'stdlib' },
    { level: 'L2', title: '销售数据分析报告', desc: '读 CSV/Parquet，输出区域汇总、趋势图与异常订单清单。', weeks: '1–2 周', stack: 'pandas' },
    { level: 'L2', title: '异步网站健康检查器', desc: '并发探测 200 个域名，输出状态码、耗时分布与告警。', weeks: '2 周', stack: 'httpx' },
    { level: 'L3', title: '订单服务 API', desc: '带鉴权、分页、幂等键与测试的 FastAPI 服务。', weeks: '2–3 周', stack: 'FastAPI' },
    { level: 'L3', title: '本地 RAG 知识库', desc: '文档切分、向量检索、引用溯源与离线评测。', weeks: '3 周', stack: 'AI 专项' }
  ],
  ecosystem: [
    { name: 'uv', desc: '极快的包与环境管理器，已可替代 pip + poetry' },
    { name: 'Ruff', desc: 'Rust 写的 lint + format，一个工具替代 flake8/isort/black' },
    { name: 'Pydantic', desc: '运行时数据校验，FastAPI 的基石' }
  ]
});

window.LANGS.push({
  id: 'javascript',
  name: 'JavaScript',
  cn: 'JS · Web 的母语',
  cats: ['web', 'backend'],
  tags: ['Web 前端', 'Node.js', '全栈'],
  difficulty: 2,
  depth: 'full',
  version: 'ES2024 / Node 22 LTS',
  year: 1995,
  typing: '动态弱类型',
  paradigm: '多范式 / 事件驱动',
  positioning: '唯一能在浏览器里原生运行的语言',
  blurb: '语法一天能学完，语义要学一年。JS 的难点不是写法，是异步、作用域和类型转换这三件事。',
  teacherNote: '我的教学顺序是：先彻底搞懂执行上下文与闭包，再学 Promise，最后碰框架。跳过前两步直接学 React，你会在 useEffect 里反复交学费。<strong>不要一开始就用 TypeScript 掩盖 JS 的不确定性</strong>，先知道坑在哪，再加类型。',
  useCases: ['浏览器交互与页面逻辑', 'Node.js 服务端与 BFF', '工具链与脚手架', '跨端应用（React Native / Electron）'],
  official: [
    { label: 'MDN JavaScript 指南', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript', note: '最权威的二手文档' },
    { label: 'ECMAScript 规范', url: 'https://tc39.es/ecma262/', note: '查语义细节' },
    { label: 'Node.js 文档', url: 'https://nodejs.org/docs/latest-v22.x/api/', note: '运行时 API' }
  ],
  video: [
    { label: 'freeCodeCamp · JS 算法与数据结构', url: 'https://www.youtube.com/@freecodecamp', note: '英文 · 练习驱动' },
    { label: 'The Net Ninja · 现代 JS', url: 'https://www.youtube.com/@NetNinja', note: '短小分集' }
  ],
  curriculum: [
    {
      no: '01', title: '语言内核', goal: '搞清楚值、作用域、this 与原型',
      lessons: [
        {
          title: '执行上下文、作用域与提升', meta: '90 MIN',
          points: [
            'var 提升到函数作用域并初始化为 undefined',
            'let / const 提升但不初始化，访问即 TDZ 报错',
            '函数声明整体提升，函数表达式不会',
            '每个函数调用都会创建新的执行上下文'
          ],
          code: { lang: 'javascript', src: 'console.log(a);   // undefined\nvar a = 1;\n\ntry { console.log(b); } catch (e) { console.log(e.name); } // ReferenceError\nlet b = 2;\n\nfunction outer() {\n  let n = 0;\n  return () => ++n;   // 闭包持有 n，而不是复制 n\n}\nconst inc = outer();\ninc(); inc();\nconsole.log(inc());   // 3' },
          pitfall: '在 for 循环里用 var 创建回调，所有回调共享同一个变量。用 let 或 IIFE 固定。',
          homework: '不看文档，手写一个输出 1、2、3 的循环，并解释为什么 var 版本输出 4、4、4。',
          ref: { label: 'MDN · 闭包', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures' }
        },
        {
          title: '值、引用与类型转换', meta: '90 MIN',
          points: [
            '原始值按值传递，对象按引用传递（引用本身按值传）',
            '== 会做隐式转换，=== 不会；团队规范统一用 ===',
            'NaN 不等于自身，判断用 Number.isNaN',
            '对象比较的是引用，结构相同也不相等'
          ],
          code: { lang: 'javascript', src: 'console.log([] + {});        // "[object Object]"\nconsole.log(0.1 + 0.2);      // 0.30000000000000004\nconsole.log(null == undefined);  // true\nconsole.log(null === undefined); // false\n\nconst a = { n: 1 };\nconst b = a;\nb.n = 2;\nconsole.log(a.n);            // 2' },
          pitfall: '用 JSON.parse(JSON.stringify(obj)) 做深拷贝，会丢 Date、Map、undefined 和循环引用。用 structuredClone。',
          homework: '写出 5 个隐式转换的结果并解释规则，再用 structuredClone 做一次嵌套对象拷贝。',
          ref: { label: 'MDN · 相等比较', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness' }
        },
        {
          title: '函数、this 与原型链', meta: '120 MIN',
          points: [
            'this 由调用方式决定：默认、隐式、显式、new、箭头函数',
            '箭头函数没有自己的 this，继承外层',
            'class 是原型继承的语法糖，方法在 prototype 上',
            'Object.create 与原型链是理解框架继承的基础'
          ],
          code: { lang: 'javascript', src: 'const counter = {\n  n: 0,\n  inc() { this.n++; return this; },\n};\nconst inc = counter.inc;\n// inc();  // this 丢失 → TypeError\n\nconsole.log(counter.inc().inc().n); // 2\n\nclass Animal {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name} makes a sound`; }\n}\nclass Dog extends Animal {\n  speak() { return `${this.name} barks`; }\n}' },
          pitfall: '把对象方法当回调直接传（setTimeout(obj.method)），this 会丢。用 bind 或箭头函数。',
          homework: '用原型手写一个简单的继承链，再用 class 写一遍，对比 prototype 属性。',
          ref: { label: 'MDN · this', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this' }
        },
        {
          title: '数组方法与不可变思维', meta: '90 MIN',
          points: [
            'map / filter / reduce 是数据变换的主力，for 只用于副作用',
            'sort 原地修改且默认按字符串排序，数字要传比较函数',
            '展开运算符做浅拷贝，嵌套结构仍需逐层复制',
            'toSorted / toReversed 等不可变方法已进入标准'
          ],
          code: { lang: 'javascript', src: 'const orders = [\n  { id: 1, amount: 120, status: "paid" },\n  { id: 2, amount: 80,  status: "refund" },\n  { id: 3, amount: 200, status: "paid" },\n];\n\nconst revenue = orders\n  .filter(o => o.status === "paid")\n  .reduce((sum, o) => sum + o.amount, 0);\n\nconsole.log(revenue); // 320\nconsole.log(orders.toSorted((a, b) => b.amount - a.amount)[0].id); // 3' },
          pitfall: '[3, 10, 1].sort() 得到 [1, 10, 3]。默认排序把元素转成字符串。',
          homework: '实现 groupBy 与 orderBy 两个纯函数，不允许修改入参。',
          ref: { label: 'MDN · Array', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array' }
        }
      ]
    },
    {
      no: '02', title: '异步模型', goal: '把回调地狱改写成可读的异步流程',
      lessons: [
        {
          title: '事件循环：宏任务与微任务', meta: '120 MIN',
          points: [
            '同步代码先跑完，再清空微任务队列，然后取一个宏任务',
            'Promise.then 是微任务，setTimeout 是宏任务',
            '微任务可以饿死渲染，长任务会掉帧',
            'requestAnimationFrame 在渲染前执行，适合动画'
          ],
          code: { lang: 'javascript', src: 'console.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");\n\n// 输出：1 4 3 2' },
          pitfall: '以为 setTimeout(fn, 0) 会立刻执行。它至少要等一轮事件循环。',
          homework: '画出含两个 then、一个 setTimeout、一个 async 函数的输出顺序图。',
          ref: { label: 'MDN · 事件循环', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Event_loop' }
        },
        {
          title: 'Promise 与错误传播', meta: '120 MIN',
          points: [
            'Promise 三态不可逆：pending → fulfilled / rejected',
            'then 返回新 Promise，链式调用才能串行',
            'catch 捕获链上任意一环的错误，但要放在正确位置',
            'Promise.all 快速失败，allSettled 收集全部结果'
          ],
          code: { lang: 'javascript', src: 'async function loadUser(id) {\n  const res = await fetch(`/api/users/${id}`);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}\n\nconst results = await Promise.allSettled([loadUser(1), loadUser(2)]);\nfor (const r of results) {\n  if (r.status === "fulfilled") console.log(r.value.name);\n  else console.warn("失败：", r.reason.message);\n}' },
          pitfall: '在 forEach 里 await，外层不会等待。改用 for...of 或 Promise.all(map)。',
          homework: '实现一个带超时与重试的 fetch 封装，超时用 AbortController。',
          ref: { label: 'MDN · Promise', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise' }
        },
        {
          title: 'async / await 与并发控制', meta: '120 MIN',
          points: [
            'await 只是 then 的语法糖，函数仍然是同步返回 Promise',
            '串行 await 会累加耗时，能并行的用 Promise.all',
            '并发上限用信号量或分批，避免打爆下游',
            'try / catch 能捕获 await 的拒绝，但捕获不了未返回的 Promise'
          ],
          code: { lang: 'javascript', src: 'async function mapLimit(items, limit, fn) {\n  const out = [];\n  const queue = [...items];\n  const workers = Array.from({ length: limit }, async () => {\n    while (queue.length) {\n      const item = queue.shift();\n      out.push(await fn(item));\n    }\n  });\n  await Promise.all(workers);\n  return out;\n}' },
          pitfall: 'await 写在循环里逐个请求 100 次，耗时是并发的 100 倍。',
          homework: '把 50 个请求改为并发上限 5，打印每批完成时间。',
          ref: { label: 'MDN · async function', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function' }
        }
      ]
    },
    {
      no: '03', title: '浏览器与工程', goal: '从语言走向真正能上线的应用',
      lessons: [
        {
          title: 'DOM、事件与渲染性能', meta: '120 MIN',
          points: [
            '事件委托把监听挂在父节点，减少监听器数量',
            '批量改 DOM：先读后写，避免强制同步布局',
            'IntersectionObserver 做懒加载，比 scroll 监听省性能',
            '频繁更新的 UI 要合并到一帧内处理'
          ],
          code: { lang: 'javascript', src: 'const list = document.querySelector("#list");\nlist.addEventListener("click", (e) => {\n  const btn = e.target.closest("button[data-id]");\n  if (!btn) return;\n  console.log("选中", btn.dataset.id);\n});\n\n// 批量插入，避免 100 次重排\nconst frag = document.createDocumentFragment();\nfor (let i = 0; i < 100; i++) {\n  const li = document.createElement("li");\n  li.textContent = `item ${i}`;\n  frag.append(li);\n}\nlist.append(frag);' },
          pitfall: '在循环里读取 offsetHeight 再写样式，触发布局抖动（layout thrashing）。',
          homework: '实现一个 1000 行的可筛选列表，筛选响应时间低于 100ms。',
          ref: { label: 'MDN · 事件委托', url: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Scripting/Event_bubbling' }
        },
        {
          title: '模块、构建与包管理', meta: '90 MIN',
          points: [
            'ESM 是标准，Node 与浏览器都支持；CJS 只存在于旧生态',
            'import 是静态分析，动态加载用 import()',
            '打包器的核心工作是依赖图 + 代码分割 + 资源处理',
            'lockfile 必须入库，版本漂移是线上事故常见原因'
          ],
          code: { lang: 'javascript', src: '// 静态导入：参与打包与 tree-shaking\nimport { formatPrice } from "./money.js";\n\n// 动态导入：按需加载，返回 Promise\nconst editor = await import("./editor.js");\neditor.mount(document.querySelector("#app"));' },
          pitfall: '混用 require 与 import，或者忘记 "type": "module" 导致 ESM 文件被当 CJS 解析。',
          homework: '用 Vite 建一个多页应用，把首屏不需要的模块改成动态导入，对比产物体积。',
          ref: { label: 'MDN · JavaScript 模块', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules' }
        },
        {
          title: 'Node.js 服务端基础', meta: '120 MIN',
          points: [
            'Node 适合 I/O 密集场景，CPU 密集任务要拆进程或 worker_threads',
            '流（Stream）处理大文件，背压是必须理解的概念',
            '错误优先回调已过时，现代 API 以 Promise 为主',
            '环境变量管理配置，密钥不进仓库'
          ],
          code: { lang: 'javascript', src: 'import { createServer } from "node:http";\nimport { readFile } from "node:fs/promises";\n\nconst server = createServer(async (req, res) => {\n  if (req.url === "/health") {\n    res.writeHead(200, { "content-type": "application/json" });\n    return res.end(JSON.stringify({ ok: true }));\n  }\n  const html = await readFile("./public/index.html", "utf8");\n  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });\n  res.end(html);\n});\n\nserver.listen(3000);' },
          pitfall: '在请求处理函数里做同步大计算，单个请求会阻塞所有连接。',
          homework: '写一个静态文件服务器，支持 ETag、Range 与 404，然后用 ab 压测。',
          ref: { label: 'Node.js 入门', url: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '从事件循环到渲染管线', desc: '理解 style → layout → paint → composite，才知道 transform 为什么比 top 便宜。' },
    { tag: '技能扩展', title: '调试技能：Sources 面板', desc: '断点、条件断点、性能录制、内存快照，比 console.log 高效一个量级。' },
    { tag: '领域扩展', title: '前端架构', desc: '状态管理、路由、数据请求层与组件边界，见 Web 前端路径。' },
    { tag: '领域扩展', title: 'Node 服务端', desc: 'Express / Fastify、鉴权、限流、日志与优雅退出。' }
  ],
  projects: [
    { level: 'L1', title: '待办清单（原生 DOM）', desc: '增删改查 + localStorage 持久化，不借助框架。', weeks: '1 周', stack: 'DOM' },
    { level: 'L2', title: '天气仪表盘', desc: '调用公开 API，处理加载、错误、缓存与空状态。', weeks: '1 周', stack: 'fetch' },
    { level: 'L2', title: '无限滚动图库', desc: 'IntersectionObserver + 分页 + 图片懒加载。', weeks: '2 周', stack: 'DOM' },
    { level: 'L3', title: '实时协作文档', desc: 'WebSocket 同步、冲突合并、在线状态。', weeks: '3 周', stack: 'Node + WS' }
  ],
  ecosystem: [
    { name: 'Vite', desc: '开发服务器与构建工具的事实标准' },
    { name: 'pnpm', desc: '硬链接 + 严格依赖，节省磁盘且避免幽灵依赖' },
    { name: 'Biome', desc: 'Rust 实现的 lint / format，替代 ESLint + Prettier' }
  ]
});

window.LANGS.push({
  id: 'typescript',
  name: 'TypeScript',
  cn: '带类型的 JS',
  cats: ['web', 'backend'],
  tags: ['Web 前端', 'Node.js', '类型系统'],
  difficulty: 3,
  depth: 'full',
  version: '5.7 / 5.8',
  year: 2012,
  typing: '静态结构化类型',
  paradigm: '多范式 + 类型编程',
  positioning: '大型前端与 Node 服务的默认选择',
  blurb: 'TS 的价值不在「少写 bug」，而在「让重构敢下手」。类型是设计工具，不是注释。',
  teacherNote: '很多人学 TS 只学到「给变量加类型」，这等于没学。真正拉开差距的是：泛型约束、联合类型收窄、以及<strong>用类型表达业务状态</strong>。当你把「已支付 / 待支付 / 已退款」写成可穷举的联合类型，编译器就开始替你查漏了。',
  useCases: ['大型前端应用', 'Node / Bun 服务端', 'SDK 与组件库', '全栈类型共享'],
  official: [
    { label: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html', note: '官方手册' },
    { label: 'TS 5.x 发布说明', url: 'https://devblogs.microsoft.com/typescript/', note: '跟版本变化' },
    { label: '类型挑战（Type Challenges）', url: 'https://github.com/type-challenges/type-challenges', note: '练类型编程' }
  ],
  video: [
    { label: 'freeCodeCamp · TypeScript 课程', url: 'https://www.youtube.com/@freecodecamp', note: '英文 · 基础向' },
    { label: 'Matt Pocock · TypeScript 技巧', url: 'https://www.totaltypescript.com/', note: '进阶类型体操' }
  ],
  curriculum: [
    {
      no: '01', title: '类型基础', goal: '建立「类型是集合」的心智模型',
      lessons: [
        {
          title: '结构化类型与对象形状', meta: '90 MIN',
          points: [
            'TS 比较的是结构，不是名字，只要形状兼容就通过',
            'interface 可声明合并，type 更适合联合与映射',
            '可选属性与 exactOptionalPropertyTypes 的区别',
            'readonly 只约束编译期，运行时不冻结'
          ],
          code: { lang: 'typescript', src: 'interface User {\n  readonly id: string;\n  name: string;\n  email?: string;\n}\n\nfunction greet(user: User) {\n  return `Hi ${user.name}`;\n}\n\n// 结构兼容：多余字段在变量赋值时允许\ngreet({ id: "u1", name: "Ada", age: 36 });' },
          pitfall: '以为把对象标成 readonly 就不可变，运行时照样能被改。',
          homework: '用 type 与 interface 各定义一个订单模型，说明你选择的原因。',
          ref: { label: '对象类型', url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html' }
        },
        {
          title: '联合类型与收窄', meta: '120 MIN',
          points: [
            '联合类型表示「或」，交叉类型表示「且」',
            'typeof / in / instanceof / 字面量判别式都能收窄',
            '可辨识联合（discriminated union）是建模状态的最佳工具',
            'never 用于穷尽检查，漏掉分支编译期就报错'
          ],
          code: { lang: 'typescript', src: 'type Order =\n  | { status: "pending"; createdAt: string }\n  | { status: "paid"; paidAt: string; amount: number }\n  | { status: "refunded"; refundedAt: string; reason: string };\n\nfunction describe(order: Order): string {\n  switch (order.status) {\n    case "pending":  return `等待支付，创建于 ${order.createdAt}`;\n    case "paid":     return `已支付 ${order.amount} 元`;\n    case "refunded": return `已退款：${order.reason}`;\n    default: {\n      const _exhaustive: never = order;\n      return _exhaustive;\n    }\n  }\n}' },
          pitfall: '用 boolean 组合表达状态（isLoading、isError、isSuccess），会出现互相矛盾的状态。改成联合类型。',
          homework: '把一个用 3 个布尔值管理的表单状态，重构为可辨识联合。',
          ref: { label: '收窄', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html' }
        },
        {
          title: '泛型与约束', meta: '120 MIN',
          points: [
            '泛型是「类型参数」，让函数保留输入输出之间的关系',
            'extends 做约束，keyof 取键集合',
            '默认类型参数减少调用方负担',
            '泛型不是越多越好，两个以上就要怀疑抽象是否过度'
          ],
          code: { lang: 'typescript', src: 'function groupBy<T, K extends keyof T>(items: T[], key: K) {\n  const out = new Map<T[K], T[]>();\n  for (const item of items) {\n    const k = item[key];\n    out.set(k, [...(out.get(k) ?? []), item]);\n  }\n  return out;\n}\n\nconst byStatus = groupBy(orders, "status");' },
          pitfall: '用 any 当万能胶。any 会关闭检查并污染下游，优先 unknown + 收窄。',
          homework: '写一个类型安全的 pick(obj, keys) 工具函数。',
          ref: { label: '泛型', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html' }
        }
      ]
    },
    {
      no: '02', title: '类型工程', goal: '让类型替你表达约束与迁移',
      lessons: [
        {
          title: '类型运算：映射、条件与模板字面量', meta: '150 MIN',
          points: [
            '映射类型批量改属性，修饰符可用 -? / -readonly 去除',
            '条件类型配合 infer 提取类型，是工具类型的核心',
            '模板字面量类型可以给字符串加约束',
            '分布式条件类型在裸类型参数上会自动展开联合'
          ],
          code: { lang: 'typescript', src: 'type EventName<T extends string> = `on${Capitalize<T>}`;\ntype Handlers = { [K in EventName<"click" | "focus">]: () => void };\n// { onClick: () => void; onFocus: () => void }\n\ntype Awaited2<T> = T extends Promise<infer U> ? Awaited2<U> : T;\ntype R = Awaited2<Promise<Promise<number>>>; // number' },
          pitfall: '在类型层面过度炫技，团队没人能维护。类型要服务于可读性。',
          homework: '实现 DeepReadonly<T> 与 DeepPartial<T>。',
          ref: { label: '类型操作', url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html' }
        },
        {
          title: '模块、声明文件与严格模式', meta: '120 MIN',
          points: [
            'strict 是一组开关的集合，新项目一律打开',
            'noUncheckedIndexedAccess 能挡住大量数组越界',
            '第三方无类型包用 declare module 补声明',
            'paths 别名要与打包器配置保持一致'
          ],
          code: { lang: 'typescript', src: '// types/legacy-sdk.d.ts\ndeclare module "legacy-sdk" {\n  export interface Client {\n    query(sql: string): Promise<unknown[]>;\n  }\n  export function createClient(url: string): Client;\n}' },
          pitfall: '开着 strict 却到处 as any，等于花钱买了保险又主动退保。',
          homework: '给一个无类型的 npm 包写最小声明文件，覆盖你用到的 3 个 API。',
          ref: { label: 'tsconfig 参考', url: 'https://www.typescriptlang.org/tsconfig' }
        },
        {
          title: '前后端共享类型', meta: '120 MIN',
          points: [
            '用 Zod / Valibot 从 schema 推导类型，运行时校验与静态类型同源',
            'OpenAPI 生成客户端类型，避免手写接口模型',
            '共享包只放类型与协议，不放实现',
            '版本不一致时，用契约测试兜底'
          ],
          code: { lang: 'typescript', src: 'import { z } from "zod";\n\nexport const OrderSchema = z.object({\n  id: z.string().uuid(),\n  amount: z.number().positive(),\n  status: z.enum(["pending", "paid", "refunded"]),\n});\n\nexport type Order = z.infer<typeof OrderSchema>;\n\nconst parsed = OrderSchema.safeParse(JSON.parse(raw));\nif (!parsed.success) console.error(parsed.error.flatten());' },
          pitfall: '类型定义与后端实际返回不一致，编译通过但运行时崩。契约必须有单一来源。',
          homework: '用 Zod 定义订单 schema，同时导出类型与校验函数，在前端表单复用。',
          ref: { label: 'Zod 文档', url: 'https://zod.dev/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '类型系统理论入门', desc: '结构类型、子类型、协变与逆变，理解为什么函数参数是逆变的。' },
    { tag: '技能扩展', title: '性能：tsc --diagnostics', desc: '大型项目类型检查慢，学会拆项目引用（project references）。' },
    { tag: '领域扩展', title: '全栈类型安全', desc: 'tRPC / GraphQL Codegen，让 API 改动在编译期暴露。' }
  ],
  projects: [
    { level: 'L1', title: '类型安全的表单库', desc: '从 schema 推导字段类型与错误信息。', weeks: '1 周', stack: 'Zod' },
    { level: 'L2', title: 'SDK 客户端', desc: '泛型请求方法、错误类型分层、声明文件完整。', weeks: '2 周', stack: 'fetch' },
    { level: 'L3', title: '全栈订单系统', desc: '共享 schema、契约测试、端到端类型推导。', weeks: '3 周', stack: 'TS 全栈' }
  ],
  ecosystem: [
    { name: 'tsx / tsdown', desc: '直接运行与打包 TS，开发体验接近原生' },
    { name: 'Zod', desc: 'schema 即类型，运行时校验首选' },
    { name: 'typescript-eslint', desc: '让 lint 理解类型信息' }
  ]
});

window.LANGS.push({
  id: 'htmlcss',
  name: 'HTML & CSS',
  cn: '结构与样式',
  cats: ['web'],
  tags: ['Web 前端', '布局', '可访问性'],
  difficulty: 1,
  depth: 'core',
  version: 'HTML Living Standard / CSS 2025',
  year: 1991,
  typing: '标记 / 声明式',
  paradigm: '声明式',
  positioning: '所有 Web 界面的地基，不是「不算编程语言」的边角料',
  blurb: 'CSS 不是画画，是约束求解。学会盒模型、层叠上下文和布局算法，你就不再靠试。',
  teacherNote: '我见过太多人跳过 HTML/CSS 直接学框架，结果每个页面都在和居中较劲。<strong>先把语义标签、盒模型、Flex/Grid、层叠上下文四件事练熟</strong>，后面所有 UI 工作都会快得离谱。',
  useCases: ['页面结构与语义', '响应式布局', '设计系统与组件样式', '可访问性与 SEO'],
  official: [
    { label: 'MDN · Web 开发学习区', url: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development', note: '系统课程' },
    { label: 'web.dev · Learn CSS', url: 'https://web.dev/learn/css', note: '现代 CSS 教程' },
    { label: 'WCAG 快速参考', url: 'https://www.w3.org/WAI/WCAG21/quickref/', note: '可访问性标准' }
  ],
  video: [
    { label: 'Kevin Powell · CSS 精讲', url: 'https://www.youtube.com/@KevinPowell', note: '布局与响应式' },
    { label: 'freeCodeCamp · 响应式设计', url: 'https://www.youtube.com/@freecodecamp', note: '练习驱动' }
  ],
  curriculum: [
    {
      no: '01', title: '结构与布局', goal: '写出语义正确、布局可控的页面',
      lessons: [
        {
          title: '语义化标签与文档大纲', meta: '60 MIN',
          points: [
            'header / nav / main / article / aside / footer 各有职责',
            '一个页面只应有一个 h1，标题层级不要跳级',
            'button 用于动作，a 用于跳转，别互相顶替',
            '语义标签直接决定屏幕阅读器与 SEO 的理解方式'
          ],
          code: { lang: 'html', src: '<header>\n  <nav aria-label="主导航">...</nav>\n</header>\n<main>\n  <article>\n    <h1>课程标题</h1>\n    <p>正文段落。</p>\n    <button type="button">开始学习</button>\n  </article>\n</main>\n<footer>...</footer>' },
          pitfall: '用 div 堆出整页，再用 onclick 模拟按钮。键盘用户和读屏用户会直接失去操作能力。',
          homework: '找一个常用网站，用语义标签重写它的首页骨架。',
          ref: { label: 'MDN · HTML 基础', url: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content' }
        },
        {
          title: '盒模型、单位与层叠', meta: '90 MIN',
          points: [
            'box-sizing: border-box 让宽高包含内边距与边框',
            'margin 折叠只发生在常规流的垂直方向',
            'em 相对父级字号，rem 相对根字号，ch 适合控制行宽',
            '层叠上下文由定位 + z-index、transform、opacity 等触发'
          ],
          code: { lang: 'css', src: '*, *::before, *::after { box-sizing: border-box; }\n\n.card {\n  max-inline-size: 62ch;\n  padding: 1.5rem;\n  border: 1px solid #dcd5c5;\n  background: #f7f4ed;\n}\n\n.card > h2 {\n  font-size: clamp(1.25rem, 2vw, 1.75rem);\n  line-height: 1.2;\n}' },
          pitfall: '用 z-index: 9999 解决遮挡。z-index 只在同一层叠上下文里比较，父级 opacity 会改变规则。',
          homework: '实现一个卡片，标题随视口缩放但不小于 20px，正文行宽不超过 65 个字符。',
          ref: { label: 'MDN · 盒模型', url: 'https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_box_model' }
        },
        {
          title: 'Flex 与 Grid：选对布局工具', meta: '120 MIN',
          points: [
            'Flex 是一维内容驱动，Grid 是二维容器驱动',
            'Grid 的 minmax + auto-fit 可以做无媒体查询的响应式',
            'gap 取代 margin 负值技巧',
            '容器查询让组件按自身宽度响应，而不是视口'
          ],
          code: { lang: 'css', src: '.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1px;\n  border: 1px solid #dcd5c5;\n}\n\n.row {\n  display: flex;\n  align-items: baseline;\n  gap: 1rem;\n  flex-wrap: wrap;\n}' },
          pitfall: '用 Grid 做一维排列，或者用 Flex 硬凑二维网格，最后靠 margin 补缝隙。',
          homework: '用 Grid 实现一个 3 列卡片墙，在 900px 与 600px 断点自动降为 2 列与 1 列，不使用媒体查询。',
          ref: { label: 'web.dev · Grid', url: 'https://web.dev/learn/css/grid' }
        },
        {
          title: '响应式与可访问性', meta: '90 MIN',
          points: [
            '移动优先：基础样式适配小屏，再用 min-width 增强',
            '用 rem 与 clamp 做流式排版，减少断点数量',
            '对比度至少 4.5:1，焦点样式不能删',
            'prefers-reduced-motion 要尊重'
          ],
          code: { lang: 'css', src: ':root { --step-0: clamp(1rem, .95rem + .25vw, 1.125rem); }\n\nbody { font-size: var(--step-0); }\n\n:focus-visible {\n  outline: 2px solid #b03a1c;\n  outline-offset: 3px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}' },
          pitfall: '用 outline: none 去掉焦点框，键盘用户将无法判断当前位置。',
          homework: '用键盘完整走一遍你的页面，修复所有无法到达或无法识别的控件。',
          ref: { label: 'web.dev · 响应式', url: 'https://web.dev/learn/design' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '渲染管线与合成层', desc: '重排、重绘、合成三者的成本差异，以及 will-change 的正确用法。' },
    { tag: '技能扩展', title: '设计系统落地', desc: '用 CSS 变量组织颜色、字号、间距与圆角，输出一套可复用 token。' },
    { tag: '领域扩展', title: '动效与滚动', desc: 'scroll-driven animations、view transitions，用 CSS 完成大部分交互。' }
  ],
  projects: [
    { level: 'L1', title: '个人主页', desc: '语义化结构 + 响应式布局 + 深浅色适配。', weeks: '3 天', stack: 'HTML/CSS' },
    { level: 'L2', title: '设计系统页面', desc: '一套 token、组件样式与文档页。', weeks: '1–2 周', stack: 'CSS' },
    { level: 'L3', title: '杂志式长文排版', desc: '多栏、首字下沉、图文混排、打印样式。', weeks: '1 周', stack: 'CSS' }
  ],
  ecosystem: [
    { name: '现代 CSS', desc: ':has()、容器查询、嵌套、subgrid 已全面可用' },
    { name: 'Stylelint', desc: '样式 lint，约束团队规范' },
    { name: 'Lighthouse', desc: '性能与可访问性审计' }
  ]
});

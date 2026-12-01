/* SYNTAX · 语言课程数据（由 langs-*.js 合并） */
window.LANGS = window.LANGS || [];
window.SPECS = window.SPECS || {};

/* ---- langs-web.js ---- */
;(function () {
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
  version: '3.15（核验于 2026.11；兼容 3.13 / 3.14）',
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
            '现代项目通常以 pyproject.toml 为主配置入口，setup.py 在旧项目里仍可能承担构建逻辑',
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
          code: { lang: 'python', src: '# 项目结构：\n# src/atlas/__init__.py\n# src/atlas/core.py\n# tests/test_core.py\n\n# 包内部模块用绝对导入（安装成 wheel 后路径永远可预测）：\n# from atlas.core import normalize\n\n# 下面是 core.py 里的实现，可独立运行：\ndef normalize(text: str) -> str:\n    return " ".join(text.split()).lower()\n\nprint(normalize("  Hello   World "))' },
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
          code: { lang: 'python', src: '# 真实项目里用 pytest：\n# import pytest\n# from atlas.core import normalize\n\n# 这里内联定义，保证示例可独立运行\ndef normalize(text: str) -> str:\n    return " ".join(text.split()).lower()\n\n# pytest.mark.parametrize 的思想：一组输入 → 期望输出\ncases = [("  Hello   World ", "hello world"), ("  A  B  ", "a b"), ("", "")]\nfor raw, expected in cases:\n    assert normalize(raw) == expected, (raw, expected)\nprint("全部通过")' },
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
  version: 'ES2026 / Node 26 LTS（核验于 2026.11）',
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
          code: { lang: 'javascript', src: 'async function mapLimit(items, limit, fn) {\n  // 按下标写回，保证结果顺序与输入一致，不受完成先后影响\n  const results = new Array(items.length);\n  let cursor = 0;\n  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {\n    while (true) {\n      const index = cursor++;\n      if (index >= items.length) break;\n      results[index] = await fn(items[index], index);\n    }\n  });\n  await Promise.all(workers);\n  return results;\n}' },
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
  version: '7.0（核验于 2026.11；5.x 仍常见）',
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
          code: { lang: 'typescript', src: 'interface User {\n  readonly id: string;\n  name: string;\n  email?: string;\n}\n\nfunction greet(user: User) {\n  return `Hi ${user.name}`;\n}\n\n// 结构兼容：把对象先赋给未标注类型的变量，再传入即可（多余字段放行）\nconst u = { id: "u1", name: "Ada", age: 36 };\ngreet(u);\n// 注意：直接 greet({ id: "u1", name: "Ada", age: 36 }) 会触发「新鲜对象字面量」的多余属性检查' },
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
})();

/* ---- langs-mobile.js ---- */
;(function () {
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
            'record 适合做值对象，组件隐式 final，并自动生成 equals/hashCode/toString；但若组件本身是可变引用，对象状态仍可变',
            'final 约束引用不变，不保证对象内部不变'
          ],
          code: { lang: 'java', src: 'public record Money(long cents, String currency) {\n    public Money {\n        if (cents < 0) throw new IllegalArgumentException("金额不能为负");\n    }\n    public Money plus(Money other) {\n        if (!currency.equals(other.currency)) throw new IllegalArgumentException("币种不同");\n        return new Money(cents + other.cents, currency);\n    }\n}' },
          pitfall: '用 == 比较 String 或包装类型比较的是引用而非内容，应用 equals；== 适用于基本类型、枚举与同一 interned 常量的场景。',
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
  version: '2.4 / K2 编译器（核验于 2026.11）',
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
  version: '6.2（核验于 2026.11；6.0 兼容）',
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
          code: { lang: 'swift', src: 'protocol Repository {\n    associatedtype Item\n    func all() async throws -> [Item]\n}\n\n// 带 associatedtype 的协议用泛型约束，而不是 any Repository\nfinal class OrderListViewModel<R: Repository> where R.Item == Order {\n    private let repo: R\n    init(repo: R) { self.repo = repo }\n\n    func load() async throws -> [Order] { try await repo.all() }\n}\n\nstruct Order: Equatable {\n    let id: Int\n    let total: Decimal\n}\n\nfinal class DetailVC {\n    var onClose: (() -> Void)?\n\n    func dismiss() { onClose?() }\n\n    func bind() {\n        // 写成 { self.dismiss() } 会形成 vc → onClose → vc 的循环引用；\n        // 用 [weak self] 让闭包弱引用 self，断开环。\n        onClose = { [weak self] in self?.dismiss() }\n    }\n}' },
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
})();

/* ---- langs-systems.js ---- */
;(function () {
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
          code: { lang: 'cpp', src: '#include <algorithm>\n#include <vector>\n#include <ranges>\n#include <iostream>\n\nint main() {\n    std::vector<int> xs{5, 2, 9, 1, 7};\n    std::ranges::sort(xs);\n\n    auto evens = xs | std::views::filter([](int x) { return x % 2 == 0; });\n    for (int x : evens) std::cout << x << "\\n";\n}' },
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
  version: 'Edition 2024（Rust 1.85+）',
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
  version: '1.27（核验于 2026.11）',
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
            'GOMAXPROCS 默认值在 Go 1.25+ 已感知容器 CPU limit'
          ],
          code: { lang: 'go', src: 'import _ "net/http/pprof"\n\ngo func() {\n\tlog.Println(http.ListenAndServe("localhost:6060", nil))\n}()\n\n// go tool pprof -http=:8081 http://localhost:6060/debug/pprof/profile?seconds=30' },
          pitfall: 'Go 1.25 以前，容器里不设 GOMAXPROCS 会按宿主机核数调度，开销变大；1.25+ 已默认读取 cgroup CPU limit，旧教程的「必须手动设」结论已过时，但要确认你的运行时版本。',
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
          ref: { label: 'Fortran 官方文档', url: 'https://fortran-lang.org/' }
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
    { label: 'Nim 官方概览', url: 'https://nim-lang.org/docs/overview.html', note: '依赖管理与生态' }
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
})();

/* ---- langs-backend.js ---- */
;(function () {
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
  version: '.NET 11 / C# 15（核验于 2026.11）',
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
  version: '8.5 / 8.6（核验于 2026.11）',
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
          ref: { label: 'Either API', url: 'https://www.scala-lang.org/api/current/scala/util/Either.html' }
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
          ref: { label: 'OCaml 教程', url: 'https://ocaml.org/learn/tutorials/' }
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
})();

/* ---- langs-data.js ---- */
;(function () {
/* 语言课程数据 · 第五部分：数据、科学与 AI */
window.LANGS = window.LANGS || [];

window.LANGS.push({
  id: 'sql',
  name: 'SQL',
  cn: '数据世界的通用语',
  cats: ['data'],
  tags: ['数据库', '分析', '后端'],
  difficulty: 2,
  depth: 'full',
  version: 'SQL:2023 / PostgreSQL 17',
  year: 1974,
  typing: '声明式',
  paradigm: '声明式查询',
  positioning: '所有后端与数据岗位的硬通货',
  blurb: '写得出 JOIN 只是入门，能读懂执行计划、设计出正确索引，才算会用数据库。',
  teacherNote: 'SQL 的坑集中在三处：<strong>NULL 的三值逻辑、JOIN 的基数变化、以及索引与查询计划的错配</strong>。每写一个查询，先问「结果集有多少行」，再问「走哪个索引」。不要用 ORM 逃避 SQL，你迟早要在慢查询日志里面对它。',
  useCases: ['业务数据查询与报表', '数据仓库与 BI', '后端持久化', '数据分析与风控'],
  official: [
    { label: 'PostgreSQL 教程', url: 'https://www.postgresql.org/docs/current/tutorial.html', note: '最严谨的开源实现' },
    { label: 'SQLBolt 交互练习', url: 'https://sqlbolt.com/', note: '入门练习' },
    { label: 'Use The Index, Luke', url: 'https://use-the-index-luke.com/', note: '索引与性能必读' }
  ],
  video: [
    { label: 'CMU 15-445 数据库系统', url: 'https://15445.courses.cs.cmu.edu/', note: '实现原理，硬核' },
    { label: 'freeCodeCamp · SQL', url: 'https://www.youtube.com/@freecodecamp', note: '英文基础' }
  ],
  curriculum: [
    {
      no: '01', title: '查询与建模', goal: 'JOIN、聚合、NULL 与范式',
      lessons: [
        {
          title: 'SELECT 的执行顺序', meta: '90 MIN',
          points: [
            '逻辑顺序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT',
            'WHERE 过滤行，HAVING 过滤分组',
            'SELECT 别名不能在同一层 WHERE 使用',
            'NULL 参与比较结果是 UNKNOWN，不是 false'
          ],
          code: { lang: 'sql', src: 'SELECT region,\n       count(*) FILTER (WHERE status = \'paid\') AS paid_orders,\n       sum(amount_cents) / 100.0 AS revenue_yuan\nFROM orders\nWHERE created_at >= date \'2025-01-01\'\nGROUP BY region\nHAVING count(*) > 10\nORDER BY revenue_yuan DESC\nLIMIT 10;' },
          pitfall: '用 != NULL 判断空值。必须写 IS NULL 或 IS NOT NULL。',
          homework: '写一个查询：统计每个区域每月已支付订单数与客单价，按月份排序。',
          ref: { label: 'SELECT 语法', url: 'https://www.postgresql.org/docs/current/sql-select.html' }
        },
        {
          title: 'JOIN 与基数', meta: '120 MIN',
          points: [
            'INNER / LEFT / RIGHT / FULL 的差异在「保留哪边」',
            '一对多 JOIN 会让行数膨胀，聚合前要确认粒度',
            'LEFT JOIN 后的 WHERE 条件可能把外连接变内连接',
            'EXISTS 通常比 IN 更安全，尤其是子查询含 NULL 时'
          ],
          code: { lang: 'sql', src: 'SELECT o.id,\n       o.amount_cents,\n       c.name AS customer_name,\n       count(i.id) AS item_count\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nLEFT JOIN order_items i ON i.order_id = o.id\nWHERE o.status = \'paid\'\nGROUP BY o.id, o.amount_cents, c.name;' },
          pitfall: '在 LEFT JOIN 的右表上写 WHERE i.qty > 0，等于把左连接退化成内连接。',
          homework: '对比 INNER JOIN 与 LEFT JOIN 的行数，解释差异来源。',
          ref: { label: 'JOIN 类型', url: 'https://www.postgresql.org/docs/current/queries-table-expressions.html' }
        },
        {
          title: '窗口函数与 CTE', meta: '120 MIN',
          points: [
            '窗口函数不折叠行，适合排名、累计、同比',
            'PARTITION BY 定义分组，ORDER BY 定义窗口内顺序',
            'CTE 提升可读性，但物化行为因数据库而异',
            '递归 CTE 处理树形结构'
          ],
          code: { lang: 'sql', src: 'WITH monthly AS (\n  SELECT date_trunc(\'month\', created_at) AS month,\n         region,\n         sum(amount_cents) AS revenue\n  FROM orders\n  WHERE status = \'paid\'\n  GROUP BY 1, 2\n)\nSELECT month, region, revenue,\n       lag(revenue) OVER (PARTITION BY region ORDER BY month) AS prev_revenue,\n       round(100.0 * (revenue - lag(revenue) OVER (PARTITION BY region ORDER BY month))\n             / nullif(lag(revenue) OVER (PARTITION BY region ORDER BY month), 0), 1) AS mom_pct\nFROM monthly\nORDER BY region, month;' },
          pitfall: '用自连接算排名，数据量大时性能崩。窗口函数是正解。',
          homework: '用窗口函数计算每个区域的月环比增长与累计收入。',
          ref: { label: '窗口函数', url: 'https://www.postgresql.org/docs/current/tutorial-window.html' }
        }
      ]
    },
    {
      no: '02', title: '性能与事务', goal: '索引、执行计划、并发控制',
      lessons: [
        {
          title: '索引与执行计划', meta: '150 MIN',
          points: [
            'B-tree 适合等值与范围，哈希适合等值，GIN 适合全文与 JSON',
            '复合索引遵循最左前缀，列顺序要匹配查询',
            'EXPLAIN ANALYZE 看真实耗时与行数估算偏差',
            '索引不是越多越好，写入也要付出代价'
          ],
          code: { lang: 'sql', src: 'CREATE INDEX idx_orders_region_created\n  ON orders (region, created_at DESC)\n  WHERE status = \'paid\';\n\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT id, amount_cents\nFROM orders\nWHERE region = \'east\'\n  AND status = \'paid\'\nORDER BY created_at DESC\nLIMIT 20;' },
          pitfall: '在索引列上套函数（where date(created_at) = ...），索引直接失效。改写成范围查询。',
          homework: '为一个慢查询设计索引，用 EXPLAIN 对比优化前后的扫描行数。',
          ref: { label: '索引类型', url: 'https://www.postgresql.org/docs/current/indexes-types.html' }
        },
        {
          title: '事务、隔离级别与锁', meta: '120 MIN',
          points: [
            'ACID 中隔离性有代价，默认读已提交不等于无并发问题',
            '丢失更新用 SELECT FOR UPDATE 或乐观锁版本号',
            '长事务会阻塞 vacuum，导致表膨胀',
            '死锁按固定顺序加锁可避免'
          ],
          code: { lang: 'sql', src: 'BEGIN;\n\nUPDATE accounts SET balance = balance - 100\nWHERE id = 1 AND balance >= 100;\n-- 检查影响行数，为 0 则 ROLLBACK\n\nUPDATE accounts SET balance = balance + 100\nWHERE id = 2;\n\nCOMMIT;' },
          pitfall: '在事务里调用外部 API，网络超时导致锁持有几十秒。',
          homework: '用两个会话复现丢失更新，再用行锁修复。',
          ref: { label: '事务隔离', url: 'https://www.postgresql.org/docs/current/transaction-iso.html' }
        },
        {
          title: '建模与规范化', meta: '120 MIN',
          points: [
            '第三范式减少冗余，分析场景可以适度反规范化',
            '主键用无业务含义的 ID，避免业务变更牵动全表',
            '金额用整数分或 decimal，不要用浮点',
            '软删除要考虑唯一索引与查询过滤'
          ],
          code: { lang: 'sql', src: 'CREATE TABLE orders (\n  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),\n  customer_id uuid NOT NULL REFERENCES customers(id),\n  status      text NOT NULL CHECK (status IN (\'pending\',\'paid\',\'refunded\')),\n  amount_cents bigint NOT NULL CHECK (amount_cents >= 0),\n  created_at  timestamptz NOT NULL DEFAULT now()\n);' },
          pitfall: '用 varchar(255) 存所有文本，或者用 float 存金额。',
          homework: '为电商订单设计 5 张表，画出 ER 图并写出约束。',
          ref: { label: '数据定义', url: 'https://www.postgresql.org/docs/current/ddl.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '查询优化器原理', desc: '统计信息、代价模型、连接顺序搜索，理解优化器为什么会选错。' },
    { tag: '技能扩展', title: '分析型 SQL', desc: '列存、分区、物化视图，OLTP 与 OLAP 的建模差异。' },
    { tag: '领域扩展', title: '数据仓库', desc: '星型模型、缓慢变化维、dbt 的转换分层。' }
  ],
  projects: [
    { level: 'L1', title: '销售报表查询集', desc: '20 个从简单到复杂的分析查询。', weeks: '1 周', stack: 'PostgreSQL' },
    { level: 'L2', title: '电商数据库设计', desc: '表结构、索引、约束、慢查询优化。', weeks: '2 周', stack: 'SQL' },
    { level: 'L3', title: '千万级数据仓库', desc: '分区、物化视图、增量聚合。', weeks: '3 周', stack: 'OLAP' }
  ],
  ecosystem: [
    { name: 'PostgreSQL', desc: '功能最完整的开源关系数据库' },
    { name: 'DuckDB', desc: '嵌入式分析型数据库，本地 OLAP 利器' },
    { name: 'dbt', desc: 'SQL 转换与数据建模工具' }
  ]
});

window.LANGS.push({
  id: 'r',
  name: 'R',
  cn: '统计学家的工作台',
  cats: ['data'],
  tags: ['统计', '可视化', '生物信息'],
  difficulty: 2,
  depth: 'core',
  version: '4.4',
  year: 1993,
  typing: '动态弱类型',
  paradigm: '函数式 / 向量化',
  positioning: '统计建模与科研绘图的第一选择',
  blurb: '为统计而生的语言，向量化、公式语法、ggplot2 让数据分析像写文章。',
  teacherNote: 'R 的学习路径要围绕「数据框 + 可视化 + 模型」三件事。别一上来就学 tidyverse 全家桶，<strong>先理解向量化与因子（factor）</strong>，再学 dplyr 的动词。统计基础比语法重要，不然你只会画图不会解释。',
  useCases: ['统计分析与假设检验', '生物信息与医学研究', '数据可视化与报告', 'A/B 实验分析'],
  official: [
    { label: 'R 官方手册', url: 'https://cran.r-project.org/manuals.html', note: '官方文档' },
    { label: 'R for Data Science', url: 'https://r4ds.hadley.nz/', note: '免费经典教材' },
    { label: 'CRAN 任务视图', url: 'https://cran.r-project.org/web/views/', note: '按领域找包' }
  ],
  video: [
    { label: 'RStudio / Posit 资源', url: 'https://posit.co/resources/videos/', note: '官方视频' },
    { label: 'freeCodeCamp · R', url: 'https://www.youtube.com/@freecodecamp', note: '英文基础' }
  ],
  curriculum: [
    {
      no: '01', title: '数据操作', goal: '向量、数据框与 tidyverse',
      lessons: [
        {
          title: '向量、因子与缺失值', meta: '90 MIN',
          points: [
            '向量是同类型元素的集合，索引从 1 开始',
            '因子（factor）用于分类变量，levels 决定顺序',
            'NA 表示缺失，is.na 判断，运算默认传播',
            '向量化运算避免显式循环'
          ],
          code: { lang: 'r', src: 'amounts <- c(120, 80, NA, 200)\nmean(amounts, na.rm = TRUE)   # 133.33\n\nstatus <- factor(c("paid", "refund", "paid"),\n                 levels = c("pending", "paid", "refund"))\ntable(status)' },
          pitfall: '用 == NA 判断缺失，结果仍是 NA。必须用 is.na()。',
          homework: '读入一份带缺失值的 CSV，统计各列缺失比例并做合理填补。',
          ref: { label: 'R 入门', url: 'https://cran.r-project.org/doc/manuals/r-release/R-intro.html' }
        },
        {
          title: 'dplyr：数据变换动词', meta: '120 MIN',
          points: [
            'filter / select / mutate / summarise / arrange 五件套',
            'group_by + summarise 是分组聚合的核心',
            '管道 |> 让步骤线性可读',
            'join 系列注意行数膨胀与键的唯一性'
          ],
          code: { lang: 'r', src: 'library(dplyr)\n\nreport <- orders |>\n  filter(status == "paid") |>\n  mutate(amount = amount_cents / 100) |>\n  group_by(region, month = lubridate::floor_date(created_at, "month")) |>\n  summarise(orders = n(), revenue = sum(amount), .groups = "drop") |>\n  arrange(region, month)' },
          pitfall: '在 summarise 里引用未分组的列，得到意外结果且不报错。',
          homework: '用 dplyr 完成一份区域月度销售汇总，并导出 CSV。',
          ref: { label: 'dplyr 文档', url: 'https://dplyr.tidyverse.org/' }
        },
        {
          title: 'ggplot2：图形语法', meta: '120 MIN',
          points: [
            '图形 = 数据 + 映射 + 几何对象 + 标度 + 分面',
            'aes 映射列，不要映射常量',
            'facet_wrap 做分面，比多张图更易比较',
            '配色要考虑色盲可读性'
          ],
          code: { lang: 'r', src: 'library(ggplot2)\n\nggplot(report, aes(x = month, y = revenue, color = region)) +\n  geom_line(linewidth = 0.8) +\n  geom_point(size = 1.8) +\n  scale_y_continuous(labels = scales::comma) +\n  labs(title = "区域月度收入", x = NULL, y = "收入（元）", color = NULL) +\n  theme_minimal(base_size = 12) +\n  theme(legend.position = "top")' },
          pitfall: '把分类变量映射成连续色阶，读者无法区分。用离散标度。',
          homework: '用 ggplot2 画一张带分面的趋势图，并解释你选择的几何对象。',
          ref: { label: 'ggplot2 书', url: 'https://ggplot2-book.org/' }
        }
      ]
    },
    {
      no: '02', title: '统计建模', goal: '回归、检验与可复现报告',
      lessons: [
        {
          title: '假设检验与回归', meta: '120 MIN',
          points: [
            't 检验比较均值，卡方检验比较分类分布',
            '线性回归用 lm，公式 y ~ x1 + x2',
            '关注系数、置信区间与残差诊断，不只看 p 值',
            '多重比较要校正，避免假阳性'
          ],
          code: { lang: 'r', src: 'fit <- lm(revenue ~ region + marketing_spend, data = report)\nsummary(fit)\n\nplot(fit, which = 1)   # 残差 vs 拟合值\nconfint(fit, level = 0.95)' },
          pitfall: '把相关当因果，或者用 p < 0.05 当作「有效」的唯一标准。',
          homework: '对一份实验数据做回归分析，写出系数解释与模型局限。',
          ref: { label: 'R 中的统计', url: 'https://cran.r-project.org/doc/manuals/r-release/R-intro.html#Statistical-models-in-R' }
        },
        {
          title: 'Quarto 与可复现报告', meta: '90 MIN',
          points: [
            '代码、结果、文字在同一文档中，改数据自动更新',
            'renv 锁定包版本，保证半年后还能跑',
            '参数化报告批量生成区域报表',
            '输出 HTML / PDF / Word 一份源文件'
          ],
          code: { lang: 'r', src: '# quarto render report.qmd --to html\n# report.qmd 头部：\n# ---\n# title: "月度经营报告"\n# format: html\n# params:\n#   region: east\n# ---' },
          pitfall: '在报告里手动复制粘贴数字，第二天数据变了就对不上。',
          homework: '把一次分析写成 Quarto 报告，用参数生成两个区域的版本。',
          ref: { label: 'Quarto 文档', url: 'https://quarto.org/docs/guide/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '统计推断的底层逻辑', desc: '抽样分布、中心极限定理、p 值的真正含义。' },
    { tag: '技能扩展', title: 'Shiny 交互应用', desc: '把分析做成可点击的仪表盘，供业务方自助查询。' },
    { tag: '领域扩展', title: '生物信息', desc: 'Bioconductor、差异表达分析、单细胞数据处理。' }
  ],
  projects: [
    { level: 'L1', title: '数据清洗脚本', desc: '缺失值、异常值、类型转换。', weeks: '3 天', stack: 'tidyverse' },
    { level: 'L2', title: 'A/B 实验分析', desc: '样本量、检验、效应量、可视化。', weeks: '1–2 周', stack: 'R' },
    { level: 'L3', title: '交互式数据产品', desc: 'Shiny 仪表盘 + 参数化报告。', weeks: '3 周', stack: 'Shiny' }
  ],
  ecosystem: [
    { name: 'tidyverse', desc: '数据处理与可视化的套件' },
    { name: 'Quarto', desc: '可复现报告与文档系统' },
    { name: 'renv', desc: '项目级依赖锁定' }
  ]
});

window.LANGS.push({
  id: 'julia',
  name: 'Julia',
  cn: '为科学计算而生',
  cats: ['data'],
  tags: ['科学计算', '数值', '高性能'],
  difficulty: 3,
  depth: 'core',
  version: '1.11',
  year: 2012,
  typing: '动态 + 可选类型标注',
  paradigm: '多重派发',
  positioning: '像 Python 一样好写，像 C 一样快跑',
  blurb: '多重派发是它的灵魂：函数行为由所有参数类型共同决定，既灵活又能编译出高效代码。',
  teacherNote: 'Julia 的性能秘诀不是语法，而是<strong>类型稳定性</strong>。函数内部变量类型一旦不稳定，就会退化成动态派发。学会用 @code_warntype 检查，比背一百个技巧都有用。',
  useCases: ['数值模拟与微分方程', '机器学习研究', '信号与图像处理', '高性能数据分析'],
  official: [
    { label: 'Julia 官方文档', url: 'https://docs.julialang.org/', note: '含性能提示章节' },
    { label: 'JuliaAcademy', url: 'https://juliaacademy.com/', note: '官方课程' },
    { label: 'JuliaHub 包生态', url: 'https://juliahub.com/', note: '找包' }
  ],
  video: [
    { label: 'Julia 官方频道', url: 'https://www.youtube.com/@julialang', note: '大会与教程' },
    { label: 'MIT 18.S191 计算思维', url: 'https://computationalthinking.mit.edu/', note: 'Julia 教学经典' }
  ],
  curriculum: [
    {
      no: '01', title: '语言与性能', goal: '多重派发、类型稳定、广播',
      lessons: [
        {
          title: '多重派发与类型标注', meta: '120 MIN',
          points: [
            '函数由参数类型组合决定具体方法',
            '抽象类型用于接口，具体类型用于字段',
            '类型标注放在字段与函数签名上，不在局部变量上',
            'struct 不可变，mutable struct 需要显式声明'
          ],
          code: { lang: 'julia', src: 'abstract type Shape end\n\nstruct Circle <: Shape\n    r::Float64\nend\n\nstruct Rect <: Shape\n    w::Float64\n    h::Float64\nend\n\narea(c::Circle) = π * c.r^2\narea(r::Rect) = r.w * r.h\n\narea.([Circle(1.0), Rect(2.0, 3.0)])   # [3.14159, 6.0]' },
          pitfall: '在函数里用全局变量，性能直接降一个数量级。传参或 const。',
          homework: '用多重派发实现一个支持多种数值类型的积分函数。',
          ref: { label: '方法', url: 'https://docs.julialang.org/en/v1/manual/methods/' }
        },
        {
          title: '性能：类型稳定性与分配', meta: '150 MIN',
          points: [
            '@code_warntype 检查类型不稳定（红色）',
            '避免 Any 容器，用具体类型或参数化',
            '@views 避免切片复制，@. 做广播融合',
            '基准测试用 BenchmarkTools，不要用 @time 单次结果'
          ],
          code: { lang: 'julia', src: 'using BenchmarkTools\n\nfunction moving_avg(xs::Vector{Float64}, w::Int)\n    out = Vector{Float64}(undef, length(xs) - w + 1)\n    s = sum(@view xs[1:w])\n    out[1] = s / w\n    for i in 2:length(out)\n        s += xs[i + w - 1] - xs[i - 1]\n        out[i] = s / w\n    end\n    out\nend\n\n@btime moving_avg($(rand(1_000_000)), 50)' },
          pitfall: '用全局作用域写脚本循环，测出来的性能差得莫名其妙。包进函数。',
          homework: '把一段 Python 数值循环移植到 Julia，对比耗时并解释差异。',
          ref: { label: '性能提示', url: 'https://docs.julialang.org/en/v1/manual/performance-tips/' }
        },
        {
          title: '生态：DataFrames 与微分方程', meta: '120 MIN',
          points: [
            'DataFrames 的列式存储与 select/transform',
            'DifferentialEquations.jl 求解 ODE/SDE',
            'Plots / Makie 可视化',
            '包管理用 Project.toml 锁定版本'
          ],
          code: { lang: 'julia', src: 'using DataFrames, Statistics\n\ndf = DataFrame(region = ["east","east","west"],\n               amount = [120.0, 80.0, 200.0])\n\ncombine(groupby(df, :region), :amount => sum => :revenue,\n        :amount => mean => :avg)\n\nusing DifferentialEquations\nf(u, p, t) = 0.5u\nprob = ODEProblem(f, 1.0, (0.0, 10.0))\nsol = solve(prob)' },
          pitfall: '在 DataFrame 上逐行 push! 构造数据，性能极差。批量构造列。',
          homework: '用 DataFrames 做一次分组聚合，并用 DifferentialEquations 解一个衰减模型。',
          ref: { label: 'DataFrames', url: 'https://dataframes.juliadata.org/stable/' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'LLVM 与代码生成', desc: '@code_llvm、@code_native，看 Julia 如何变成机器码。' },
    { tag: '技能扩展', title: '与 Python 互操作', desc: 'PyCall / PythonCall，复用生态而不牺牲性能。' },
    { tag: '领域扩展', title: 'GPU 计算', desc: 'CUDA.jl，把数组运算搬到显卡。' }
  ],
  projects: [
    { level: 'L1', title: '数值积分对比', desc: '多种方法、误差与性能对比。', weeks: '3 天', stack: 'Julia' },
    { level: 'L2', title: '传染病模型', desc: 'SIR 微分方程、参数拟合、可视化。', weeks: '2 周', stack: 'Julia' },
    { level: 'L3', title: '图像处理管线', desc: '卷积、滤波、GPU 加速。', weeks: '3 周', stack: 'Julia' }
  ],
  ecosystem: [
    { name: 'DataFrames.jl', desc: '表格数据处理' },
    { name: 'Makie.jl', desc: '高性能可视化' },
    { name: 'Flux.jl', desc: '纯 Julia 深度学习框架' }
  ]
});

window.LANGS.push({
  id: 'matlab',
  name: 'MATLAB',
  cn: '工程计算标准工具',
  cats: ['data'],
  tags: ['工程', '控制', '信号处理'],
  difficulty: 2,
  depth: 'core',
  version: 'R2024b',
  year: 1984,
  typing: '动态（矩阵优先）',
  paradigm: '向量化 / 过程式',
  positioning: '控制系统、信号处理与汽车航空工程的行业标准',
  blurb: '矩阵是默认类型，工具箱覆盖了从电机控制到雷达信号的全链路。学术界与工业界共同语言。',
  teacherNote: 'MATLAB 的价值一半在语言，一半在工具箱。<strong>先学矩阵索引与向量化</strong>，再学 Simulink 的模型化设计。不要用 for 循环写数值代码，那是把 MATLAB 当 C 用。',
  useCases: ['控制系统设计', '信号与图像处理', '通信系统仿真', '汽车与航空工程'],
  official: [
    { label: 'MATLAB 入门', url: 'https://www.mathworks.com/help/matlab/getting-started-with-matlab.html', note: '官方教程' },
    { label: 'Simulink 文档', url: 'https://www.mathworks.com/help/simulink/', note: '模型化设计' },
    { label: 'MATLAB 问答社区', url: 'https://www.mathworks.com/matlabcentral/', note: 'File Exchange' }
  ],
  video: [
    { label: 'MATLAB 官方频道', url: 'https://www.youtube.com/@MATLAB', note: '官方教程' },
    { label: 'MIT OCW · 线性系统', url: 'https://ocw.mit.edu/', note: '控制理论' }
  ],
  curriculum: [
    {
      no: '01', title: '矩阵与工程实践', goal: '向量化、绘图、Simulink 入门',
      lessons: [
        {
          title: '矩阵索引与向量化', meta: '90 MIN',
          points: [
            '一切皆矩阵，索引从 1 开始，列优先存储',
            '逻辑索引 A(A > 0) 比循环过滤更高效',
            '点运算 .* ./ .^ 是逐元素，去掉点是矩阵运算',
            '预分配 zeros 避免循环中扩容'
          ],
          code: { lang: 'matlab', src: 't = linspace(0, 2*pi, 1000);\ny = 3*sin(2*t) + 0.5*randn(size(t));\n\nmask = y > 0;\nfprintf("正值比例: %.1f%%\\n", 100 * mean(mask));\n\nplot(t, y, "LineWidth", 1.2);\nxlabel("t (s)"); ylabel("幅值"); grid on;' },
          pitfall: '在循环里不断 A(end+1) = x 扩容，复杂度 O(n²)。预分配。',
          homework: '用向量化方式实现滑动平均，并与 for 循环版本对比耗时。',
          ref: { label: '矩阵与数组', url: 'https://www.mathworks.com/help/matlab/mathematics/arrays-and-matrices.html' }
        },
        {
          title: '信号处理与控制系统', meta: '120 MIN',
          points: [
            'fft 做频谱分析，注意采样率与泄漏',
            '滤波器设计用 designfilt，验证幅频响应',
            '传递函数与状态空间模型可互相转换',
            'PID 整定与阶跃响应分析'
          ],
          code: { lang: 'matlab', src: 'fs = 1000; t = 0:1/fs:1-1/fs;\nx = sin(2*pi*50*t) + 0.5*sin(2*pi*120*t) + 0.2*randn(size(t));\n\nY = fft(x);\nf = (0:length(Y)-1)*fs/length(Y);\namp = abs(Y)/length(x);\n\nplot(f(1:length(f)/2), 2*amp(1:length(f)/2));\nxlim([0 200]); xlabel("Hz"); ylabel("幅值");' },
          pitfall: 'FFT 不做归一化，幅值对不上；也不加窗，频谱泄漏严重。',
          homework: '生成含噪信号，设计低通滤波器并对比滤波前后频谱。',
          ref: { label: '信号处理', url: 'https://www.mathworks.com/help/signal/' }
        },
        {
          title: 'Simulink 与代码生成', meta: '120 MIN',
          points: [
            '模型由模块与信号线组成，支持连续与离散系统',
            'Stateflow 建模状态机与逻辑',
            '定点化与自动代码生成用于嵌入式部署',
            '仿真加速模式提升迭代效率'
          ],
          code: { lang: 'matlab', src: '% 打开模型并配置\nopen_system("motor_control");\nset_param("motor_control", "Solver", "ode45");\nsim("motor_control");\n\n% 生成嵌入式 C 代码\n% slbuild("motor_control")' },
          pitfall: '模型里用连续求解器却部署到离散控制器，行为完全对不上。',
          homework: '搭一个直流电机 PID 控制模型，观察超调与稳态误差。',
          ref: { label: 'Simulink 入门', url: 'https://www.mathworks.com/help/simulink/getting-started-with-simulink.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '数值线性代数', desc: 'LU / QR / SVD 的稳定性，为什么不要显式求逆。' },
    { tag: '技能扩展', title: 'MEX 与性能', desc: '把热点写成 C MEX，或改用 GPU 数组。' },
    { tag: '领域扩展', title: '深度学习工具箱', desc: '导入 ONNX、训练、量化与部署到嵌入式。' }
  ],
  projects: [
    { level: 'L1', title: '信号频谱分析', desc: '采样、加窗、FFT、峰值检测。', weeks: '3 天', stack: 'MATLAB' },
    { level: 'L2', title: '电机控制系统', desc: '建模、PID 整定、Simulink 仿真。', weeks: '2 周', stack: 'Simulink' },
    { level: 'L3', title: '雷达信号处理', desc: '脉冲压缩、CFAR 检测、目标跟踪。', weeks: '4 周', stack: 'Toolbox' }
  ],
  ecosystem: [
    { name: 'Simulink', desc: '模型化系统设计与仿真' },
    { name: 'Signal Processing Toolbox', desc: '滤波器、频谱、小波' },
    { name: 'Embedded Coder', desc: '从模型生成产品级 C 代码' }
  ]
});

window.LANGS.push({
  id: 'mojo',
  name: 'Mojo',
  cn: 'AI 时代的系统语言',
  cats: ['data', 'systems'],
  tags: ['AI 基础设施', '高性能', 'Python 互操作'],
  difficulty: 3,
  depth: 'core',
  version: '24.x / 25.x',
  year: 2023,
  typing: '静态强类型（Python 语法）',
  paradigm: '多范式 + 所有权',
  positioning: '想让 Python 代码跑出 C 速度的尝试',
  blurb: '语法像 Python，语义像 Rust。目标是把 AI 推理与内核开发从多语言拼装中解放出来。',
  teacherNote: 'Mojo 还在快速演进，API 会变。<strong>把它当「未来方向」而不是「明天上班要用的语言」</strong>。学它的收益在于理解：显式所有权、SIMD、以及 Python 生态与系统性能之间那道墙该怎么拆。',
  useCases: ['AI 推理内核', '高性能数值计算', 'GPU / 加速器编程', 'Python 库加速'],
  official: [
    { label: 'Mojo 官方手册', url: 'https://docs.modular.com/mojo/manual/', note: '语言与工具链' },
    { label: 'Mojo 示例集', url: 'https://github.com/modularml/mojo', note: '官方示例' },
    { label: 'Modular 博客', url: 'https://www.modular.com/blog', note: '路线与设计动机' }
  ],
  video: [
    { label: 'Modular 官方频道', url: 'https://www.youtube.com/@modularinc', note: '发布与讲解' },
    { label: 'Mojo 社区资源', url: 'https://docs.modular.com/mojo/', note: '文档为主' }
  ],
  curriculum: [
    {
      no: '01', title: 'Python 语法，系统语义', goal: 'fn/struct、所有权、SIMD',
      lessons: [
        {
          title: 'fn 与 def、强类型', meta: '90 MIN',
          points: [
            'fn 是严格函数：类型必须标注，编译期检查',
            'def 是 Python 兼容的动态函数',
            'struct 是值类型，字段类型固定',
            '变量默认需要声明或推断，避免动态派发'
          ],
          code: { lang: 'mojo', src: 'struct Point:\n    var x: Float64\n    var y: Float64\n\n    fn __init__(out self, x: Float64, y: Float64):\n        self.x = x\n        self.y = y\n\n    fn distance_sq(self, other: Point) -> Float64:\n        let dx = self.x - other.x\n        let dy = self.y - other.y\n        return dx * dx + dy * dy\n\nfn main():\n    let a = Point(0.0, 0.0)\n    let b = Point(3.0, 4.0)\n    print(a.distance_sq(b))' },
          pitfall: '在 fn 里用动态类型，性能与安全性都拿不到。',
          homework: '用 struct 实现一个二维向量类型，支持加法与点积。',
          ref: { label: 'Mojo 基础', url: 'https://docs.modular.com/mojo/manual/basics' }
        },
        {
          title: '所有权、借用与生命周期', meta: '120 MIN',
          points: [
            '值传递默认转移或复制，取决于类型',
            'borrowed / inout / owned 显式表达参数语义',
            '生命周期标注保证引用不悬空',
            '与 Python 对象交互时注意引用计数'
          ],
          code: { lang: 'mojo', src: 'fn sum_slice(borrowed xs: List[Int]) -> Int:\n    var total = 0\n    for x in xs:\n        total += x\n    return total\n\nfn fill(inout xs: List[Int], value: Int):\n    for i in range(len(xs)):\n        xs[i] = value\n\nfn main():\n    var data = List[Int](1, 2, 3)\n    fill(data, 0)\n    print(sum_slice(data))' },
          pitfall: '把 borrowed 参数当可修改的用，编译器会直接拒绝。',
          homework: '写一个函数，原地排序一个 List，并用 borrowed 版本计算总和。',
          ref: { label: '所有权', url: 'https://docs.modular.com/mojo/manual/values' }
        },
        {
          title: 'SIMD 与 GPU 内核', meta: '150 MIN',
          points: [
            'SIMD 类型一次处理多个元素',
            '向量化循环要避免跨迭代依赖',
            'GPU 内核用 thread 索引映射到数据',
            '与 Python 生态通过 PythonObject 互操作'
          ],
          code: { lang: 'mojo', src: 'from math import sqrt\n\nalias N = 8\n\nfn normalize(xs: List[Float32]) -> List[Float32]:\n    var out = List[Float32]()\n    for i in range(0, len(xs), N):\n        let v = xs.load[width=N](i)\n        let norm = sqrt((v * v).reduce_add())\n        out.extend(v / norm)\n    return out' },
          pitfall: '在不了解内存布局的情况下手写 SIMD，收益可能为负。',
          homework: '实现一个 SIMD 版本的向量点积，与标量版本对比。',
          ref: { label: 'SIMD', url: 'https://docs.modular.com/mojo/manual/simd' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'MLIR 与编译栈', desc: 'Mojo 背后的多级 IR，为什么它能同时面向 CPU 与 GPU。' },
    { tag: '技能扩展', title: 'Python 混合编程', desc: '用 Mojo 写热点模块，Python 调用，渐进式提速。' },
    { tag: '领域扩展', title: '推理引擎', desc: '算子融合、量化、KV cache，理解推理性能瓶颈。' }
  ],
  projects: [
    { level: 'L1', title: 'SIMD 数学库', desc: '向量运算、点积、归一化。', weeks: '1 周', stack: 'Mojo' },
    { level: 'L2', title: 'Python 加速模块', desc: '替换 NumPy 热点，对比性能。', weeks: '2 周', stack: 'Mojo' },
    { level: 'L3', title: '小型推理内核', desc: '矩阵乘、softmax、层归一化。', weeks: '3 周', stack: 'AI Infra' }
  ],
  ecosystem: [
    { name: 'MAX Engine', desc: 'Modular 的推理引擎' },
    { name: 'Mojo SDK', desc: '编译器与工具链' },
    { name: 'PythonObject', desc: '与 Python 生态互操作' }
  ]
});
})();

/* ---- langs-script.js ---- */
;(function () {
/* 语言课程数据 · 第六部分：游戏与脚本 */
window.LANGS = window.LANGS || [];

window.LANGS.push({
  id: 'gdscript',
  name: 'GDScript',
  cn: 'Godot 的脚本语言',
  cats: ['game'],
  tags: ['游戏', 'Godot', '2D/3D'],
  difficulty: 1,
  depth: 'core',
  version: 'Godot 4.4',
  year: 2014,
  typing: '动态 + 可选静态类型',
  paradigm: '面向对象 / 信号驱动',
  positioning: '独立游戏开发者最友好的上手路径',
  blurb: '语法接近 Python，引擎一体化，做完就能导出到桌面、移动和 Web。',
  teacherNote: 'Godot 的核心是<strong>场景树 + 信号</strong>。新手常把逻辑全塞进一个脚本，最后难以复用。正确做法是：每个场景自治，通过信号和导出变量通信。先做三个小游戏，再碰 3D。',
  useCases: ['2D / 3D 独立游戏', '游戏原型与 Jam', '交互应用与可视化', '教学与创意编程'],
  official: [
    { label: 'Godot 官方文档', url: 'https://docs.godotengine.org/zh-cn/stable/', note: '含中文' },
    { label: 'GDScript 参考', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/', note: '语言细节' },
    { label: 'Godot 资产库', url: 'https://godotengine.org/asset-library/asset', note: '插件与素材' }
  ],
  video: [
    { label: 'Brackeys · Godot 入门', url: 'https://www.youtube.com/@Brackeys', note: '经典入门系列' },
    { label: 'GDQuest', url: 'https://www.youtube.com/@GDQuest', note: '系统教学' }
  ],
  curriculum: [
    {
      no: '01', title: '场景与脚本', goal: '节点、信号、输入与状态',
      lessons: [
        {
          title: '节点、场景与生命周期', meta: '90 MIN',
          points: [
            '一切皆节点，场景是可复用的节点树',
            '_ready 在入树后调用，_process 每帧调用',
            '@export 把变量暴露到检查器',
            '用 @onready 获取子节点引用'
          ],
          code: { lang: 'gdscript', src: 'extends CharacterBody2D\n\n@export var speed: float = 220.0\n@onready var sprite: Sprite2D = $Sprite2D\n\nfunc _physics_process(delta: float) -> void:\n\tvar dir := Input.get_vector("left", "right", "up", "down")\n\tvelocity = dir * speed\n\tmove_and_slide()\n\n\tif dir.x != 0:\n\t\tsprite.flip_h = dir.x < 0' },
          pitfall: '在 _ready 之前访问子节点，得到 null。用 @onready。',
          homework: '做一个可移动角色，包含动画切换与碰撞。',
          ref: { label: 'GDScript 基础', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html' }
        },
        {
          title: '信号与解耦', meta: '90 MIN',
          points: [
            'signal 定义事件，emit 发出，connect 订阅',
            '信号让子场景不需要知道父场景',
            'Callable 可以带参数绑定',
            '组（group）适合批量操作'
          ],
          code: { lang: 'gdscript', src: 'signal died(points: int)\n\nvar hp: int = 3\n\nfunc take_damage(amount: int) -> void:\n\thp -= amount\n\tif hp <= 0:\n\t\tdied.emit(100)\n\t\tqueue_free()\n\n# 父节点\nfunc _on_enemy_died(points: int) -> void:\n\tscore += points' },
          pitfall: '用 get_parent() 直接调用父节点方法，场景一换就崩。用信号。',
          homework: '把敌人死亡逻辑改成信号驱动，父场景只负责计分。',
          ref: { label: '信号', url: 'https://docs.godotengine.org/en/stable/getting_started/step_by_step/signals.html' }
        },
        {
          title: '状态机与存档', meta: '120 MIN',
          points: [
            '用枚举或节点实现状态机，避免 if 嵌套',
            'Resource 适合做数据资产（武器、关卡配置）',
            '存档用 ConfigFile 或 JSON，注意版本字段',
            '场景切换用 change_scene_to_file，异步加载用 ResourceLoader'
          ],
          code: { lang: 'gdscript', src: 'enum State { IDLE, RUN, JUMP, HURT }\n\nvar state: State = State.IDLE\n\nfunc _physics_process(delta: float) -> void:\n\tmatch state:\n\t\tState.IDLE:\n\t\t\tif Input.is_action_pressed("move"):\n\t\t\t\tstate = State.RUN\n\t\tState.RUN:\n\t\t\t_move(delta)\n\t\t\tif not is_on_floor():\n\t\t\t\tstate = State.JUMP' },
          pitfall: '把所有状态逻辑写在一个 _process 里用布尔值判断，越写越乱。',
          homework: '实现一个三状态的角色控制器（待机/奔跑/跳跃），并支持存档。',
          ref: { label: '状态设计', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_exports.html' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '渲染与性能', desc: '2D 批处理、TileMap、可见性通知，理解 draw call 成本。' },
    { tag: '技能扩展', title: '导出与发布', desc: '多平台导出模板、移动端触控、Web 版体积优化。' },
    { tag: '领域扩展', title: '多人联机', desc: 'ENet / WebSocket、状态同步与权威服务器。' }
  ],
  projects: [
    { level: 'L1', title: '平台跳跃小游戏', desc: '角色控制、关卡、计分、音效。', weeks: '1 周', stack: 'Godot' },
    { level: 'L2', title: 'Roguelike 原型', desc: '随机地图、回合制、物品系统。', weeks: '2–3 周', stack: 'Godot' },
    { level: 'L3', title: '联机对战', desc: '房间、同步、延迟补偿。', weeks: '4 周', stack: 'Godot' }
  ],
  ecosystem: [
    { name: 'Godot', desc: '开源游戏引擎，MIT 协议' },
    { name: 'GDQuest', desc: '高质量教学与开源项目' },
    { name: 'Dialogic', desc: '对话系统插件' }
  ]
});

window.LANGS.push({
  id: 'lua',
  name: 'Lua',
  cn: '嵌入式脚本之王',
  cats: ['game', 'scripting'],
  tags: ['游戏', '嵌入式', '脚本'],
  difficulty: 2,
  depth: 'core',
  version: '5.4 / LuaJIT',
  year: 1993,
  typing: '动态弱类型',
  paradigm: '多范式（原型 / 函数式）',
  positioning: '游戏、网关、嵌入式里最受欢迎的胶水语言',
  blurb: '整个语言只有一张表和一个元表机制，却能撑起 WoW 插件、Redis 脚本和 Nginx 网关。',
  teacherNote: 'Lua 小到可以一周学完，但<strong>元表（metatable）是分水岭</strong>：不懂它，你只会写脚本；懂了它，你能实现面向对象、只读表、运算符重载。另外，注意 1 起始索引和 nil 的边界。',
  useCases: ['游戏逻辑与 Mod 系统', 'Nginx / OpenResty 网关', 'Redis 脚本', '嵌入式设备脚本'],
  official: [
    { label: 'Lua 5.4 手册', url: 'https://www.lua.org/manual/5.4/', note: '官方权威' },
    { label: 'Programming in Lua', url: 'https://www.lua.org/pil/', note: '经典教材（部分免费）' },
    { label: 'LuaJIT 文档', url: 'https://luajit.org/', note: '高性能实现' }
  ],
  video: [
    { label: 'freeCodeCamp · Lua', url: 'https://www.youtube.com/@freecodecamp', note: '英文基础' },
    { label: 'Roblox 官方教学', url: 'https://create.roblox.com/docs', note: 'Luau 实战' }
  ],
  curriculum: [
    {
      no: '01', title: '表与元表', goal: '唯一数据结构与它的魔法',
      lessons: [
        {
          title: 'table 是全部', meta: '90 MIN',
          points: [
            '数组与字典都是 table，索引从 1 开始',
            '#t 只对连续数组部分可靠',
            '函数是一等值，可存进表',
            'pairs 无序，ipairs 按整数顺序'
          ],
          code: { lang: 'lua', src: 'local player = {\n  name = "Ada",\n  hp = 100,\n  inventory = { "sword", "potion" },\n}\n\nfor i, item in ipairs(player.inventory) do\n  print(i, item)\nend\n\nfor key, value in pairs(player) do\n  print(key, value)\nend' },
          pitfall: '用 #t 判断带空洞的表长度，结果未定义。自己维护 count。',
          homework: '实现一个支持增删查的队列，并解释为什么不用 table.remove 做高频出队。',
          ref: { label: '表', url: 'https://www.lua.org/manual/5.4/manual.html#2.1' }
        },
        {
          title: '元表与面向对象', meta: '120 MIN',
          points: [
            '__index 实现继承与默认值',
            '__newindex 拦截赋值，可做只读表',
            '__call / __add 等元方法重载行为',
            '用 setmetatable 实现类与实例'
          ],
          code: { lang: 'lua', src: 'local Account = {}\nAccount.__index = Account\n\nfunction Account.new(balance)\n  return setmetatable({ balance = balance }, Account)\nend\n\nfunction Account:deposit(n)\n  assert(n > 0, "金额必须为正")\n  self.balance = self.balance + n\nend\n\nlocal a = Account.new(100)\na:deposit(50)\nprint(a.balance)   -- 150' },
          pitfall: '忘记 Account.__index = Account，实例方法全找不到。',
          homework: '实现一个只读配置表，写入时抛错，并支持点号访问。',
          ref: { label: '元表', url: 'https://www.lua.org/manual/5.4/manual.html#2.4' }
        },
        {
          title: '协程与 C 互操作', meta: '120 MIN',
          points: [
            'coroutine 实现协作式并发，适合状态机',
            'yield / resume 传递值',
            'C API 用栈交换数据',
            '与宿主语言交互时注意 GC 与生命周期'
          ],
          code: { lang: 'lua', src: 'local function counter(n)\n  return coroutine.create(function()\n    for i = 1, n do\n      coroutine.yield(i)\n    end\n  end)\nend\n\nlocal co = counter(3)\nwhile true do\n  local ok, value = coroutine.resume(co)\n  if not ok or value == nil then break end\n  print(value)\nend' },
          pitfall: '在协程里 yield 跨越 C 调用边界，某些宿主环境会报错。',
          homework: '用协程实现一个分帧加载器，每帧处理固定数量任务。',
          ref: { label: '协程', url: 'https://www.lua.org/manual/5.4/manual.html#6.2' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: 'LuaJIT 与 FFI', desc: 'JIT 编译、FFI 调 C、性能边界在哪里。' },
    { tag: '技能扩展', title: 'OpenResty', desc: '用 Lua 写 Nginx 网关：限流、鉴权、灰度。' },
    { tag: '领域扩展', title: '游戏 Mod 生态', desc: 'WoW / Factorio / Roblox 的沙箱与 API 设计。' }
  ],
  projects: [
    { level: 'L1', title: '配置驱动的 RPG 战斗', desc: '表驱动数值、技能、状态。', weeks: '3 天', stack: 'Lua' },
    { level: 'L2', title: 'Redis 限流脚本', desc: '滑动窗口、原子性、边界处理。', weeks: '1 周', stack: 'Redis' },
    { level: 'L3', title: 'OpenResty 网关', desc: '路由、鉴权、限流、日志。', weeks: '3 周', stack: 'OpenResty' }
  ],
  ecosystem: [
    { name: 'LuaJIT', desc: '高性能 JIT 实现' },
    { name: 'OpenResty', desc: 'Nginx + Lua 的网关平台' },
    { name: 'LÖVE', desc: '2D 游戏框架' }
  ]
});

window.LANGS.push({
  id: 'bash',
  name: 'Bash / Shell',
  cn: '命令行自动化',
  cats: ['scripting', 'systems'],
  tags: ['运维', '自动化', 'Linux'],
  difficulty: 2,
  depth: 'core',
  version: 'Bash 5.2',
  year: 1989,
  typing: '无类型（字符串）',
  paradigm: '过程式 + 管道',
  positioning: '每个工程师都该会一点的系统自动化工具',
  blurb: '它可以三行解决一个重复劳动，也可以三行删掉整个目录。敬畏引号，写好错误处理。',
  teacherNote: 'Shell 的第一课不是语法，是<strong>「默认不报错」这件事</strong>。加 set -euo pipefail，所有变量加引号，临时文件用 mktemp，删除前先 echo。把这三条变成肌肉记忆，能避免绝大多数事故。',
  useCases: ['服务器运维与部署', '日志处理与批量任务', 'CI/CD 脚本', '本地开发自动化'],
  official: [
    { label: 'GNU Bash 手册', url: 'https://www.gnu.org/software/bash/manual/', note: '官方参考' },
    { label: 'Bash 指南（Wooledge）', url: 'https://mywiki.wooledge.org/BashGuide', note: '最佳实践' },
    { label: 'ShellCheck', url: 'https://www.shellcheck.net/', note: '在线检查脚本' }
  ],
  video: [
    { label: 'MIT · Missing Semester', url: 'https://missing.csail.mit.edu/', note: '命令行与工具链' },
    { label: 'freeCodeCamp · Bash', url: 'https://www.youtube.com/@freecodecamp', note: '英文基础' }
  ],
  curriculum: [
    {
      no: '01', title: '命令行与脚本', goal: '引号、管道、错误处理',
      lessons: [
        {
          title: '引号、变量与展开', meta: '90 MIN',
          points: [
            '双引号允许变量展开，单引号原样保留',
            '几乎永远给变量加双引号："$var"',
            '命令替换用 $(cmd)，不要用反引号',
            '数组用 "${arr[@]}" 展开，避免空格断裂'
          ],
          code: { lang: 'bash', src: '#!/usr/bin/env bash\nset -euo pipefail\n\nreadonly NAME="${1:-world}"\nprintf \'hello, %s\\n\' "$NAME"\n\nfiles=("a b.txt" "c.txt")\nfor f in "${files[@]}"; do\n  printf \'%s\\n\' "$f"\ndone' },
          pitfall: 'for f in $(ls *.txt)，文件名带空格就全乱。用 glob 或 find -print0。',
          homework: '写一个脚本，安全遍历当前目录文件名含空格的文本文件。',
          ref: { label: 'Bash 入门', url: 'https://mywiki.wooledge.org/BashGuide' }
        },
        {
          title: '管道、重定向与文本处理', meta: '120 MIN',
          points: [
            '管道连接标准输出到下一个命令的标准输入',
            '2>&1 合并错误输出，tee 分流',
            'grep / sed / awk 是文本三件套，各有所长',
            'xargs -0 配合 find -print0 处理特殊文件名'
          ],
          code: { lang: 'bash', src: '#!/usr/bin/env bash\nset -euo pipefail\n\n# 统计各状态码数量，输出前 5\nawk \'{print $9}\' access.log \\\n  | sort \\\n  | uniq -c \\\n  | sort -rn \\\n  | head -5\n\n# 找出 7 天前的日志并压缩\nfind /var/log/app -name "*.log" -mtime +7 -print0 \\\n  | xargs -0 -r gzip' },
          pitfall: '在管道里用 while read 却在子 shell 中修改外部变量，循环结束值丢失。',
          homework: '写一个日志分析脚本：统计 Top 10 IP、错误率、响应时间 P95。',
          ref: { label: '管道与重定向', url: 'https://www.gnu.org/software/bash/manual/html_node/Redirections.html' }
        },
        {
          title: '健壮脚本：错误、信号与并发', meta: '120 MIN',
          points: [
            'set -euo pipefail 是脚本的保险带',
            'trap 处理 EXIT / INT，做清理',
            'mktemp 创建临时文件，trap 保证删除',
            '后台任务用 wait 收集退出码'
          ],
          code: { lang: 'bash', src: '#!/usr/bin/env bash\nset -euo pipefail\n\ntmpdir="$(mktemp -d)"\ntrap \'rm -rf "$tmpdir"\' EXIT\n\npids=()\nfor shard in 1 2 3 4; do\n  ./worker.sh "$shard" > "$tmpdir/out.$shard" 2>&1 &\n  pids+=($!)\ndone\n\nstatus=0\nfor pid in "${pids[@]}"; do\n  wait "$pid" || status=1\ndone\nexit "$status"' },
          pitfall: 'set -e 在 if 条件或管道中间不生效，边界要自己判断。',
          homework: '写一个带清理、信号处理与并行分片的备份脚本。',
          ref: { label: 'Bash 陷阱', url: 'https://mywiki.wooledge.org/BashPitfalls' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '进程、文件描述符与信号', desc: 'fork/exec、fd 继承、SIGTERM 与优雅退出。' },
    { tag: '技能扩展', title: 'ShellCheck 与测试', desc: '静态检查、bats 测试框架，把脚本当代码维护。' },
    { tag: '领域扩展', title: '用 Go / Python 替代', desc: '什么时候该停止写 Bash：复杂度、可移植性、错误处理。' }
  ],
  projects: [
    { level: 'L1', title: '开发环境初始化脚本', desc: '幂等安装、版本检查、失败回滚。', weeks: '3 天', stack: 'Bash' },
    { level: 'L2', title: '日志分析工具', desc: '多文件、时间窗口、TopN 报告。', weeks: '1 周', stack: 'awk' },
    { level: 'L3', title: '零停机部署脚本', desc: '健康检查、滚动替换、自动回滚。', weeks: '2 周', stack: 'Bash' }
  ],
  ecosystem: [
    { name: 'ShellCheck', desc: '脚本静态检查' },
    { name: 'bats', desc: 'Bash 测试框架' },
    { name: 'fzf / ripgrep', desc: '命令行效率工具' }
  ]
});

window.LANGS.push({
  id: 'powershell',
  name: 'PowerShell',
  cn: 'Windows 自动化',
  cats: ['scripting'],
  tags: ['运维', 'Windows', '企业 IT'],
  difficulty: 2,
  depth: 'core',
  version: '7.4 LTS',
  year: 2006,
  typing: '动态（.NET 对象）',
  paradigm: '管道 + 命令式',
  positioning: 'Windows 与企业 IT 环境自动化的标准工具',
  blurb: '和 Unix shell 最大的区别：管道里流的是对象，不是文本。少写大量解析代码。',
  teacherNote: '不要把 PowerShell 当 Bash 用。<strong>它的强项是对象管道与 .NET 生态</strong>：Get-Process 返回的是对象，直接取属性、排序、导出，不需要 awk。学会 cmdlet 命名规范（动词-名词），你就掌握了半张地图。',
  useCases: ['Windows 服务器运维', 'Active Directory 管理', 'Azure 云资源自动化', '企业报表与批量任务'],
  official: [
    { label: 'PowerShell 文档', url: 'https://learn.microsoft.com/powershell/', note: '官方，含中文' },
    { label: 'PowerShell Gallery', url: 'https://www.powershellgallery.com/', note: '模块仓库' },
    { label: 'Pester 测试框架', url: 'https://pester.dev/', note: '脚本测试' }
  ],
  video: [
    { label: 'Microsoft Mechanics', url: 'https://www.youtube.com/@MSFTMechanics', note: '官方技术讲解' },
    { label: 'PowerShell 官方频道', url: 'https://www.youtube.com/@powershell', note: '社区与更新' }
  ],
  curriculum: [
    {
      no: '01', title: '对象管道', goal: 'cmdlet、对象流、错误处理',
      lessons: [
        {
          title: 'cmdlet 与对象管道', meta: '90 MIN',
          points: [
            '动词-名词命名，Get-Help 是最重要的命令',
            '管道传递对象，Select-Object 选属性',
            'Where-Object 过滤，ForEach-Object 变换',
            'Format-Table 只影响显示，不改变数据'
          ],
          code: { lang: 'powershell', src: 'Get-Process |\n    Where-Object { $_.WorkingSet64 -gt 200MB } |\n    Sort-Object WorkingSet64 -Descending |\n    Select-Object -First 10 Name, Id,\n        @{ n = "MemMB"; e = { [math]::Round($_.WorkingSet64 / 1MB) } } |\n    Format-Table -AutoSize' },
          pitfall: '用 Format-Table 之后再导出 CSV，得到的是格式化字符串而不是对象。先导数据，再格式化显示。',
          homework: '列出内存占用前 10 的进程，导出为 CSV 并按内存排序。',
          ref: { label: '对象管道', url: 'https://learn.microsoft.com/powershell/scripting/learn/ps101/04-pipelines' }
        },
        {
          title: '函数、模块与错误处理', meta: '120 MIN',
          points: [
            '函数用 Verb-Noun 命名，参数用 [Parameter()] 修饰',
            '$ErrorActionPreference 控制非终止错误',
            'try / catch / finally 处理异常',
            '模块封装可复用命令，导出函数清单'
          ],
          code: { lang: 'powershell', src: 'function Get-StaleFile {\n    [CmdletBinding()]\n    param(\n        [Parameter(Mandatory)][string]$Path,\n        [int]$Days = 30\n    )\n    $cutoff = (Get-Date).AddDays(-$Days)\n    Get-ChildItem -Path $Path -File -Recurse |\n        Where-Object LastWriteTime -lt $cutoff\n}\n\nGet-StaleFile -Path C:\\Logs -Days 7 |\n    Remove-Item -WhatIf' },
          pitfall: '直接 Remove-Item 而不加 -WhatIf 预览，误删无法恢复。',
          homework: '写一个清理脚本，先 -WhatIf 预览，确认后再删除并记录日志。',
          ref: { label: '函数进阶', url: 'https://learn.microsoft.com/powershell/scripting/learn/ps101/09-functions' }
        },
        {
          title: '远程管理与云自动化', meta: '120 MIN',
          points: [
            'Invoke-Command 基于 WinRM 远程执行',
            'PSSession 复用连接，适合批量操作',
            'Az 模块管理 Azure 资源',
            '凭据用 SecretManagement，不硬编码密码'
          ],
          code: { lang: 'powershell', src: '$session = New-PSSession -ComputerName web01, web02\n\nInvoke-Command -Session $session -ScriptBlock {\n    Get-Service W3SVC |\n        Select-Object PSComputerName, Name, Status\n}\n\nRemove-PSSession $session' },
          pitfall: '把密码明文写在脚本里并提交到仓库。用凭据管理器或托管身份。',
          homework: '用 PSSession 批量检查 3 台机器的磁盘剩余空间并汇总。',
          ref: { label: '远程管理', url: 'https://learn.microsoft.com/powershell/scripting/learn/remoting/running-remote-commands' }
        }
      ]
    }
  ],
  extensions: [
    { tag: '课外扩展', title: '.NET 类型系统', desc: '直接在脚本里用 C# 类型、泛型集合与 LINQ 风格方法。' },
    { tag: '技能扩展', title: 'Pester 测试', desc: '为运维脚本写单元测试，改脚本不再靠祈祷。' },
    { tag: '领域扩展', title: 'Desired State Configuration', desc: '声明式配置管理，与 Ansible 的思路对比。' }
  ],
  projects: [
    { level: 'L1', title: '系统巡检脚本', desc: '磁盘、服务、事件日志，输出 HTML 报告。', weeks: '3 天', stack: 'PowerShell' },
    { level: 'L2', title: 'AD 批量管理', desc: '用户创建、组分配、离职禁用。', weeks: '1–2 周', stack: 'AD' },
    { level: 'L3', title: 'Azure 资源巡检', desc: '成本、标签合规、闲置资源识别。', weeks: '2 周', stack: 'Az' }
  ],
  ecosystem: [
    { name: 'PowerShell 7', desc: '跨平台版本，基于 .NET' },
    { name: 'Pester', desc: '测试框架' },
    { name: 'PSReadLine', desc: '命令行编辑体验增强' }
  ]
});
})();

/* ---- langs-extra.js ---- */
;(function () {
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
})();

/* ---- langs-extra2.js ---- */
;(function () {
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
  version: '.NET 11 / VB 17（核验于 2026.11）',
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
})();

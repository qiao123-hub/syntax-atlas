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

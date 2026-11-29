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

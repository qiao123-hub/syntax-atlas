/* SYNTAX · L1 语法档案补全（第 8 批：补齐 26 门语言的「输入输出 / 错误处理」真实代码）
 * 这些语言此前只写了基础章节，第 9、10 章会拿不到代码。
 * 本文件只补 p.io 与 p.err 两块，其余字段原样不动。
 */
(function () {
  'use strict';
  var B = window.BGN || (window.BGN = {});

  function autoTokens(src) {
    var out = [], seen = {};
    String(src || '').split('\n').forEach(function (line) {
      var t = line.trim();
      if (!t || seen[t]) return;
      seen[t] = 1;
      if (out.length < 6) out.push([t.length > 28 ? t.slice(0, 28) + '…' : t, '这一行做一件事：' + (t.length > 40 ? t.slice(0, 40) + '…' : t)]);
    });
    return out;
  }

  function patch(id, io, err) {
    var p = B[id];
    if (!p) return;
    p.io = {
      code: io.code,
      tokens: io.tokens || autoTokens(io.code),
      readCode: io.read || io.code,
      writeCode: io.write || io.code,
      argCode: io.args || io.read || io.code
    };
    p.err = {
      code: err.code,
      tokens: err.tokens || autoTokens(err.code),
      raiseCode: err.raise || err.code,
      finallyCode: err.finally || err.code,
      trap: err.trap || ''
    };
  }

  /* ---------- Objective-C ---------- */
  patch('objectivec', {
    code: '#import <Foundation/Foundation.h>\n\nint main() {\n    @autoreleasepool {\n        printf("请输入你的名字：");\n        char buf[64];\n        scanf("%63s", buf);          // 读到空格为止\n        NSString *name = [NSString stringWithUTF8String:buf];\n        NSLog(@"你好，%@！", name);   // NSLog 会自动加时间戳和换行\n    }\n    return 0;\n}',
    tokens: [
      ['@autoreleasepool { }', '自动释放池。池子结束时，里面创建的临时对象统一释放，是 ObjC 管理内存的基本单位。'],
      ['scanf("%63s", buf)', 'C 标准输入函数。%63s 读一个不含空格的字符串，63 是上限，防止写越界。'],
      ['[NSString stringWithUTF8String:buf]', '把 C 的 char 数组转成 ObjC 的 NSString。方括号是「发消息」的写法。'],
      ['%@', 'NSLog 里的字符串占位符，专门给对象用，会自动调用对象的 description。'],
      ['printf / NSLog', 'printf 是 C 的打印；NSLog 是 Foundation 的打印，多输出时间与进程名。']
    ],
    read: 'char buf[64];\nfgets(buf, sizeof(buf), stdin);\nbuf[strcspn(buf, "\\n")] = 0;   // 去掉末尾换行\nNSString *line = [NSString stringWithUTF8String:buf];',
    write: '// 写文件：三步，出错靠 NSError 接\nNSError *err = nil;\nNSString *text = @"第一行\\n第二行";\nBOOL ok = [text writeToFile:@"/tmp/out.txt"\n                  atomically:YES\n                    encoding:NSUTF8StringEncoding\n                       error:&err];\nif (!ok) {\n    NSLog(@"写入失败：%@", err.localizedDescription);\n}',
    args: 'int main(int argc, const char *argv[]) {\n    @autoreleasepool {\n        for (int i = 1; i < argc; i++) {\n            NSLog(@"第 %d 个参数：%s", i, argv[i]);\n        }\n    }\n    return 0;\n}'
  }, {
    code: '@try {\n    NSArray *arr = @[@1, @2];\n    NSLog(@"%@", arr[5]);            // 越界，抛 NSRangeException\n} @catch (NSException *e) {\n    NSLog(@"出错了：%@", e.reason);\n} @finally {\n    NSLog(@"无论成败都会执行，用来释放资源");\n}',
    tokens: [
      ['@try { }', '把「可能出事的代码」包起来。出事就跳到 @catch，不会让程序直接崩。'],
      ['@catch (NSException *e)', '接住异常对象。e.name 是异常名，e.reason 是给人看的说明。'],
      ['@finally { }', '不管有没有异常都执行，通常用来关文件、断连接。'],
      ['NSRangeException', '数组越界时系统抛的异常名，看到它就去查下标。'],
      ['NSError **', 'ObjC 更常用的错误方式：函数通过指针把错误对象「带出来」，不中断流程。']
    ],
    raise: '// 主动抛异常（只用于「程序员写错了」这类不可恢复的错误）\nif (age < 0) {\n    @throw [NSException exceptionWithName:@"AgeError"\n                                   reason:@"年龄不能为负"\n                                 userInfo:nil];\n}',
    finally: '@try {\n    [self 危险操作];\n} @finally {\n    [fileHandle closeFile];   // 一定要执行\n}',
    trap: 'ObjC 有两套错误机制：异常（@try/@catch，用于编程错误）和 NSError（用 &err 传出，用于可预期的失败，比如文件不存在）。日常业务错误请用 NSError，不要用异常，因为异常在 ObjC 里开销大且容易漏接。'
  });

  /* ---------- Zig ---------- */
  patch('zig', {
    code: 'const std = @import("std");\n\npub fn main() !void {\n    const stdin = std.io.getStdIn().reader();\n    const stdout = std.io.getStdOut().writer();\n\n    try stdout.print("请输入你的名字：", .{});\n\n    var buf: [64]u8 = undefined;\n    const line = (try stdin.readUntilDelimiterOrEof(&buf, \'\\n\')) orelse "";\n\n    try stdout.print("你好，{s}！\\n", .{line});\n}',
    tokens: [
      ['!void', '返回类型。! 表示「这个函数可能失败」，void 表示成功时不返回任何值。'],
      ['try', '如果后面的调用返回错误，立刻向上返回这个错误；成功则取出值继续。'],
      ['std.io.getStdIn().reader()', '拿到标准输入的读取器。Zig 的 IO 是显式传参的，没有全局变量。'],
      ['var buf: [64]u8 = undefined', '在栈上开 64 字节的缓冲区，undefined 表示先不初始化（Zig 不允许读未初始化的值）。'],
      ['orelse ""', '如果前面返回 null（读到文件末尾），就用空字符串代替。']
    ],
    read: 'var buf: [256]u8 = undefined;\nconst n = try std.io.getStdIn().readAll(&buf);\nconst text = buf[0..n];\nstd.debug.print("读到 {d} 字节\\n", .{n});',
    write: 'const file = try std.fs.cwd().createFile("out.txt", .{});\ndefer file.close();                     // 一定执行，等价于 finally\ntry file.writeAll("第一行\\n第二行\\n");',
    args: 'pub fn main() !void {\n    var gpa = std.heap.GeneralPurposeAllocator(.{}){};\n    defer _ = gpa.deinit();\n    const args = try std.process.argsAlloc(gpa.allocator());\n    defer std.process.argsFree(gpa.allocator(), args);\n\n    for (args[1..], 1..) |a, i| {\n        std.debug.print("第 {d} 个参数：{s}\\n", .{ i, a });\n    }\n}'
  }, {
    code: 'const std = @import("std");\n\nfn checkAge(age: i32) !void {\n    if (age < 0) return error.NegativeAge;   // 返回一个错误值\n    std.debug.print("年龄合法：{d}\\n", .{age});\n}\n\npub fn main() void {\n    checkAge(-3) catch |err| {\n        std.debug.print("出错了：{s}\\n", .{@errorName(err)});\n        return;\n    };\n}',
    tokens: [
      ['error.NegativeAge', '错误值。Zig 的错误是「值」而不是异常，不用创建对象，也不分配内存。'],
      ['!void', '这个函数可能返回错误。调用方必须处理，编译器强制检查。'],
      ['catch |err| { }', '接住错误并拿到错误值。不写 catch 就编译不过，这是 Zig 的硬性规定。'],
      ['@errorName(err)', '内建函数，把错误值转成可读的字符串。'],
      ['defer / errdefer', 'defer 在作用域结束时执行；errdefer 只在「因为出错而返回」时执行。']
    ],
    raise: 'fn withdraw(balance: u64, amount: u64) error{InsufficientFunds}!u64 {\n    if (amount > balance) return error.InsufficientFunds;\n    return balance - amount;\n}',
    finally: 'const file = try std.fs.cwd().openFile("data.txt", .{});\ndefer file.close();\n// 下面无论成功还是失败，file 都会被关闭',
    trap: 'Zig 没有异常，只有错误值。所有可能失败的操作都在类型里写明 !，不处理就编译不通过——这让「忘了处理错误」在 Zig 里根本不可能发生。需要携带详细信息时用 error union + 日志，或返回自定义结构体。'
  });

  /* ---------- Assembly (x86-64 Linux) ---------- */
  patch('assembly', {
    code: 'section .data\n    prompt  db "请输入内容：", 0\n    plen    equ $ - prompt\n\nsection .bss\n    buf     resb 64\n\nsection .text\n    global _start\n_start:\n    ; write(1, prompt, plen)\n    mov rax, 1          ; 系统调用号 1 = sys_write\n    mov rdi, 1          ; 参数 1：文件描述符 1 = 标准输出\n    mov rsi, prompt     ; 参数 2：缓冲区地址\n    mov rdx, plen       ; 参数 3：字节数\n    syscall\n\n    ; read(0, buf, 64)\n    mov rax, 0          ; 0 = sys_read\n    mov rdi, 0          ; 0 = 标准输入\n    mov rsi, buf\n    mov rdx, 64\n    syscall\n    mov r12, rax        ; 保存读到的字节数\n\n    ; 原样写回去\n    mov rax, 1\n    mov rdi, 1\n    mov rsi, buf\n    mov rdx, r12\n    syscall\n\n    ; exit(0)\n    mov rax, 60\n    xor rdi, rdi\n    syscall',
    tokens: [
      ['mov rax, 1', '把系统调用号放进 rax。Linux x86-64 用寄存器传参，不是压栈。'],
      ['mov rdi / rsi / rdx', '依次是第 1、2、3 个参数：文件描述符、缓冲区地址、长度。'],
      ['syscall', '陷入内核，执行 rax 里指定的那个调用。返回结果放在 rax。'],
      ['section .data / .bss', '.data 放有初值的数据；.bss 放「只声明、运行时才清零」的空间。'],
      ['global _start', '告诉链接器程序入口是 _start，这是不依赖 C 库时的入口点。']
    ],
    read: '; read(0, buf, 64) —— 返回实际读到的字节数在 rax\n    mov rax, 0\n    mov rdi, 0\n    mov rsi, buf\n    mov rdx, 64\n    syscall',
    write: '; write(1, buf, 5)\n    mov rax, 1\n    mov rdi, 1\n    mov rsi, buf\n    mov rdx, 5\n    syscall',
    args: '; 程序启动时，栈顶结构：\n;   [rsp]      = argc（参数个数）\n;   [rsp+8]    = argv[0] 指针\n;   [rsp+16]   = argv[1] 指针 ...\n_start:\n    mov rcx, [rsp]       ; argc\n    mov rsi, [rsp+16]    ; argv[1]，没有参数时这里是 NULL'
  }, {
    code: '; 汇编没有异常，错误就是「返回值为负」\n; 系统调用失败时 rax = -errno（例如 -2 表示文件不存在）\n\nsection .data\n    path    db "data.txt", 0\n    errmsg  db "打开文件失败", 10\n    errlen  equ $ - errmsg\n\nsection .text\n    global _start\n_start:\n    mov rax, 2              ; 2 = sys_open\n    lea rdi, [path]\n    mov rsi, 0              ; O_RDONLY\n    xor rdx, rdx\n    syscall\n\n    test rax, rax\n    js   .fail              ; 符号位为 1 = 负数 = 出错\n    mov  r12, rax           ; 成功：保存 fd\n    jmp  .done\n\n.fail:\n    mov rax, 1              ; 打印错误信息\n    mov rdi, 1\n    lea rsi, [errmsg]\n    mov rdx, errlen\n    syscall\n    mov rax, 60             ; exit(1)\n    mov rdi, 1\n    syscall\n\n.done:\n    mov rax, 60\n    xor rdi, rdi\n    syscall',
    tokens: [
      ['test rax, rax', '把 rax 和自己做与运算，只改标志位、不改值。用来判断 rax 是正是负是零。'],
      ['js .fail', 'Jump if Sign：符号标志为 1（负数）就跳转。系统调用出错时返回负的 errno。'],
      ['-errno', 'Linux 的约定：失败时 rax 返回 -1 到 -4095 之间的负数，取绝对值就是错误码。'],
      ['exit(1)', '用非 0 退出码告诉调用方「我失败了」，shell 里 echo $? 能查到。'],
      ['标签 .fail / .done', '以点开头的是局部标签，只在当前函数内可见，避免命名冲突。']
    ],
    raise: '; 「抛出错误」= 把错误码放进返回值，然后跳到统一出口\n    mov rax, -22            ; -EINVAL\n    jmp .epilogue',
    finally: '; 「finally」= 所有路径都跳到同一个收尾标签\n.epilogue:\n    mov rdi, r12            ; 恢复保存的寄存器\n    ret',
    trap: '汇编里没有异常这回事。错误处理全是「约定」：调用前定好哪个寄存器放返回值、哪个值代表失败、失败信息放哪。看懂 C 库或内核的调用约定（System V ABI），你就知道每个函数该在哪里检查错误。'
  });

  /* ---------- Verilog ---------- */
  patch('verilog', {
    code: 'module tb_io;\n    integer fd;\n    reg [7:0] mem [0:3];\n\n    initial begin\n        // 1) 写文件\n        fd = $fopen("out.txt", "w");\n        $fdisplay(fd, "结果 = %0d", 42);\n        $fclose(fd);\n\n        // 2) 从文件读进存储器\n        $readmemh("data.hex", mem);\n\n        // 3) 打印到控制台\n        $display("mem[0] = %h，时间 = %0t", mem[0], $time);\n        $finish;\n    end\nendmodule',
    tokens: [
      ['$fopen / $fclose', '打开和关闭文件，返回一个文件描述符存到 integer 变量里。'],
      ['$fdisplay', '像 $display 一样格式化，但输出到文件而不是控制台。'],
      ['$readmemh / $readmemb', '把十六进制（h）或二进制（b）文本文件读进存储器数组，常用于加载测试数据。'],
      ['initial begin ... end', '仿真开始时执行一次的块。测试平台（testbench）主要写在这里。'],
      ['$finish', '结束仿真。不写它会一直跑到超时。']
    ],
    read: 'integer fd;\nreg [7:0] data [0:255];\ninitial begin\n    $readmemh("input.hex", data);   // 每行一个十六进制数\n    $display("第一个数 = %h", data[0]);\nend',
    write: 'integer fd;\ninitial begin\n    fd = $fopen("result.txt", "w");\n    $fdisplay(fd, "%0d,%0d", a, b);\n    $fclose(fd);\nend',
    args: '// 仿真命令行参数：+WIDTH=8 这样传\n// 命令：vsim +WIDTH=8 +FILE=data.hex\ninteger w;\ninitial begin\n    if (!$value$plusargs("WIDTH=%d", w)) begin\n        w = 4;                 // 没传就用默认值\n    end\n    $display("位宽 = %0d", w);\nend'
  }, {
    code: 'module tb_check #(parameter WIDTH = 0);\n    initial begin\n        if (WIDTH <= 0) begin\n            $display("错误：WIDTH 必须大于 0，当前为 %0d", WIDTH);\n            $finish;                 // 提前结束，避免跑出一堆无意义的波形\n        end\n        $display("参数检查通过，WIDTH = %0d", WIDTH);\n    end\nendmodule',
    tokens: [
      ['parameter WIDTH', '模块参数，实例化时可以覆盖，相当于「编译期常量」。'],
      ['$display', '像 C 的 printf，但输出到仿真控制台，时间戳由仿真器加。'],
      ['$finish', '结束仿真。发现致命错误时调用它，比让仿真空转好。'],
      ['$error / $fatal', 'SystemVerilog 提供：$error 报错但继续，$fatal 报错并立即退出。'],
      ['if (...) begin ... end', '硬件描述里的 if 是「生成逻辑」或「仿真行为」，不是软件分支，综合后对应多路选择器。']
    ],
    raise: '// SystemVerilog：\nif (addr > MAX_ADDR) begin\n    $error("地址越界：%0h", addr);\n    $fatal(1, "仿真终止");\nend',
    finally: '// Verilog 没有 finally。需要「一定执行」的收尾，用 final 块：\nfinal begin\n    $display("仿真结束，共跑了 %0t", $time);\n    $fclose(fd);\nend',
    trap: '硬件描述语言里没有「异常」——电路不会抛异常，它只会输出错误的电平。所以 Verilog 的错误处理全部发生在仿真阶段：用 $display 打印、用 $error/$fatal 中断、用断言（assert）检查协议时序。真正上板子后，只能靠设计本身保证不出错。'
  });

  /* ---------- Fortran ---------- */
  patch('fortran', {
    code: 'program hello_io\n    implicit none\n    character(len=64) :: name\n    integer :: age\n\n    write(*, \'(A)\', advance=\'no\') \'请输入你的名字：\'\n    read(*, \'(A)\') name\n\n    write(*, \'(A)\', advance=\'no\') \'请输入你的年龄：\'\n    read(*, *) age\n\n    print \'(A,A,A,I0,A)\', \'你好，\', trim(name), \'！你今年 \', age, \' 岁。\'\nend program hello_io',
    tokens: [
      ['write(*, \'(A)\', advance=\'no\')', '输出到默认设备（*），格式为字符串（A），advance=\'no\' 表示不换行。'],
      ['read(*, *)', '从默认输入读，第二个 * 表示「按变量类型自动判断格式」。'],
      ['character(len=64)', '长度 64 的字符串。Fortran 字符串是定长的，不足补空格。'],
      ['trim(name)', '去掉尾部空格。不 trim 会连空格一起打印出来。'],
      ['implicit none', '禁止隐式声明变量。Fortran 老代码不写它，变量名以 i-n 开头就自动当整数，极易出错。']
    ],
    read: 'integer :: n, ios\nreal :: x\nread(*, *, iostat=ios) n, x     ! iostat 接住错误码，0 表示成功\nif (ios /= 0) print *, \'输入格式不对\'',
    write: 'integer :: u\nopen(newunit=u, file=\'out.txt\', status=\'replace\', action=\'write\')\nwrite(u, \'(A)\') \'第一行\'\nwrite(u, \'(I0)\') 42\nclose(u)',
    args: 'program args_demo\n    implicit none\n    character(len=256) :: arg\n    integer :: i, n\n    n = command_argument_count()\n    do i = 1, n\n        call get_command_argument(i, arg)\n        print *, \'第\', i, \'个参数：\', trim(arg)\n    end do\nend program args_demo'
  }, {
    code: 'program checked\n    implicit none\n    integer :: ios\n    real :: x\n\n    open(unit=10, file=\'data.txt\', status=\'old\', action=\'read\', iostat=ios)\n    if (ios /= 0) then\n        print *, \'打不开文件 data.txt，错误码：\', ios\n        stop 1                        ! 非 0 退出码 = 失败\n    end if\n\n    read(10, *, iostat=ios) x\n    if (ios /= 0) then\n        print *, \'读取失败，文件格式不对\'\n    else\n        print *, \'读到：\', x\n    end if\n\n    close(10)\nend program checked',
    tokens: [
      ['iostat=ios', '把 I/O 操作的错误码存进 ios。0 成功，非 0 是具体错误（如 2 = 文件不存在）。'],
      ['status=\'old\'', '要求文件必须已存在。不存在就直接失败，不会偷偷新建。'],
      ['stop 1', '终止程序并返回退出码 1。现代写法是 error stop。'],
      ['if (ios /= 0) then', '/= 是「不等于」。Fortran 用 .eq. .ne. 或 == /= 比较。'],
      ['close(10)', '关闭文件单元。不关的话数据可能还在缓冲区里没落盘。']
    ],
    raise: 'subroutine check_age(age)\n    integer, intent(in) :: age\n    if (age < 0) then\n        error stop \'年龄不能为负\'      ! 立即终止，打印消息\n    end if\n    print *, \'年龄合法：\', age\nend subroutine check_age',
    finally: '! Fortran 2018 有 block ... end block，但没有 finally。\n! 惯例是「统一在结尾 close」，或用 if 判断 ios 后手动清理：\nopen(newunit=u, file=\'f.txt\', iostat=ios)\nif (ios == 0) then\n    ...\n    close(u)\nend if',
    trap: 'Fortran 的错误处理核心是 iostat：每个 I/O 语句都能把错误码交给你，你不检查它就静默失败。科学计算代码里大量「结果莫名其妙是 0」的 bug，都是因为没检查 iostat。'
  });

  /* ---------- Nim ---------- */
  patch('nim', {
    code: 'echo "请输入你的名字："\nlet name = stdin.readLine()\necho "你好，", name, "！"\n\nstdout.write "请输入你的年龄："\nstdout.flushFile()\nlet age = stdin.readLine().parseInt()\necho "明年你 ", age + 1, " 岁"',
    tokens: [
      ['echo', '打印并换行，可以接多个参数，自动转成字符串。'],
      ['stdin.readLine()', '从标准输入读一整行（不含换行符）。'],
      ['parseInt()', '把字符串转成整数，转不了会抛 ValueError。'],
      ['stdout.write', '不换行地输出。配合 flushFile 才能立刻看到提示语。'],
      ['let / var', 'let 定义不可变的绑定，var 定义可变的变量。']
    ],
    read: 'import std/strutils\n\nlet line = stdin.readLine()\nlet parts = line.split(\' \')\necho "第一段：", parts[0]',
    write: 'writeFile("out.txt", "第一行\\n第二行\\n")\nlet text = readFile("out.txt")\necho text',
    args: 'import std/os\n\nfor i, a in commandLineParams():\n  echo "第 ", i + 1, " 个参数：", a'
  }, {
    code: 'proc checkAge(age: int) =\n  if age < 0:\n    raise newException(ValueError, "年龄不能为负：" & $age)\n  echo "年龄合法：", age\n\ntry:\n  checkAge(-3)\nexcept ValueError as e:\n  echo "出错了：", e.msg\nfinally:\n  echo "检查结束"',
    tokens: [
      ['raise newException(...)', '创建并抛出一个异常对象。Nim 的异常是对象，带类型和消息。'],
      ['try / except / finally', '三段式：试、接住、必执行。except 可以只接特定类型。'],
      ['except ValueError as e', '只接 ValueError，其它异常继续往上抛，不会吞掉。'],
      ['$age', '$ 是「转字符串」操作符，对数字、对象都适用。'],
      ['e.msg', '异常对象里的消息字段，就是 raise 时传的第二个参数。']
    ],
    raise: 'type MyError = object of CatchableError\n\nproc check(x: int) =\n  if x < 0:\n    raise newException(MyError, "自定义错误")\n\n# 也可以直接 raise 一个已存在的异常对象：\n# raise err',
    finally: 'let f = open("data.txt")\ndefer: f.close()          # 作用域结束时一定执行\ntry:\n  discard\nexcept:\n  discard',
    trap: 'Nim 的异常默认全部可被捕获，但如果你用 --panics:on 编译，异常会变成直接终止。另外不要在 except 里写空的 except:（裸捕获），那会把 Ctrl+C 和内存不足也一起吞掉，排查问题时非常难。'
  });

  /* ---------- Elixir ---------- */
  patch('elixir', {
    code: 'name = IO.gets("请输入你的名字：") |> String.trim()\nage = IO.gets("请输入你的年龄：") |> String.trim() |> String.to_integer()\n\nIO.puts("你好，#{name}！你今年 #{age} 岁。")\nIO.puts("明年你 #{age + 1} 岁。")',
    tokens: [
      ['IO.gets("提示")', '打印提示并读一行，返回 {:ok, "内容\\n"} 或 :eof。'],
      ['|>', '管道操作符。把左边的结果作为右边的第一个参数，读起来像流水线。'],
      ['String.trim()', '去掉首尾空白，包括那个换行符。'],
      ['String.to_integer()', '字符串转整数。转不了会抛 ArgumentError。'],
      ['#{name}', '字符串插值。双引号里用 #{} 嵌入表达式。']
    ],
    read: 'case IO.gets("输入数字：") do\n  :eof -> IO.puts("没有输入")\n  {:error, reason} -> IO.puts("读错了：#{reason}")\n  {:ok, line} -> IO.puts("你输入了 #{String.trim(line)}")\nend',
    write: 'File.write!("out.txt", "第一行\\n第二行\\n")\n{:ok, text} = File.read("out.txt")\nIO.puts(text)',
    args: 'args = System.argv()\nEnum.each(args, fn a -> IO.puts("参数：#{a}") end)'
  }, {
    code: 'defmodule 校验 do\n  def 年龄(age) when age < 0 do\n    raise ArgumentError, "年龄不能为负：#{age}"\n  end\n\n  def 年龄(age), do: IO.puts("年龄合法：#{age}")\nend\n\ntry do\n  校验.年龄(-3)\nrescue\n  e in ArgumentError -> IO.puts("出错了：#{e.message}")\nafter\n  IO.puts("检查结束")\nend',
    tokens: [
      ['def ... when', '守卫子句。按条件选择不同的函数定义，比 if 更符合 Elixir 风格。'],
      ['raise ArgumentError, "消息"', '抛出内建异常。也可以 raise "消息"，默认就是 RuntimeError。'],
      ['rescue ... in 类型', '只接指定类型的异常。接不住会继续往上冒。'],
      ['after', '相当于 finally：无论成败都执行。'],
      ['e.message', '异常结构体里的消息字段。']
    ],
    raise: 'defmodule MyError do\n  defexception message: "默认消息"\nend\n\nraise MyError, message: "自定义错误"',
    finally: 'try do\n  危险操作()\nafter\n  IO.puts("清理完成")\nend',
    trap: 'Elixir 的哲学是「让它崩」：进程隔离，一个进程崩了不拖垮系统，由监督树（Supervisor）重启。所以不要到处 try/rescue，只在「边界」处接：HTTP 请求入口、外部数据解析。业务代码里滥用 rescue 会掩盖真正的 bug。'
  });

  /* ---------- Scala ---------- */
  patch('scala', {
    code: 'import scala.io.StdIn\n\nobject HelloIO {\n  def main(args: Array[String]): Unit = {\n    print("请输入你的名字：")\n    val name = StdIn.readLine()\n\n    print("请输入你的年龄：")\n    val age = StdIn.readInt()\n\n    println(s"你好，$name！你今年 $age 岁。")\n  }\n}',
    tokens: [
      ['object HelloIO', 'object 是单例对象，Scala 用它代替 Java 的 static main。'],
      ['val name', 'val 是不可变绑定，赋值后不能再改。var 才是可变的。'],
      ['StdIn.readLine()', '从标准输入读一行，返回 String。'],
      ['s"你好，$name"', '字符串插值。s 前缀后面可以直接写变量名，${表达式} 可以写复杂表达式。'],
      ['Unit', '相当于 Java 的 void：这个函数不返回有意义的值。']
    ],
    read: 'import scala.io.StdIn\n\nval line = StdIn.readLine()\nval n = line.toInt          // 可能抛 NumberFormatException\nval safe = line.toIntOption // 返回 Option[Int]，更安全',
    write: 'import java.nio.file.{Files, Paths}\n\nFiles.writeString(Paths.get("out.txt"), "第一行\\n第二行")\nval text = Files.readString(Paths.get("out.txt"))\nprintln(text)',
    args: 'object Args {\n  def main(args: Array[String]): Unit =\n    args.zipWithIndex.foreach { case (a, i) =>\n      println(s"第 ${i + 1} 个参数：$a")\n    }\n}'
  }, {
    code: 'def 年龄校验(age: Int): Unit =\n  if (age < 0) throw new IllegalArgumentException(s"年龄不能为负：$age")\n  else println(s"年龄合法：$age")\n\ntry {\n  年龄校验(-3)\n} catch {\n  case e: IllegalArgumentException => println(s"出错了：${e.getMessage}")\n} finally {\n  println("检查结束")\n}',
    tokens: [
      ['throw new XxxException(...)', '抛出异常。Scala 没有受检异常，编译器不强制你 catch。'],
      ['catch { case e: 类型 => }', 'catch 里是模式匹配，可以写多个 case 分别处理。'],
      ['finally { }', '一定执行的块，用来关资源。'],
      ['Try / Success / Failure', 'Scala 的函数式错误处理：把「可能失败」变成一个值，不用异常控制流程。'],
      ['Option / Either', '更常用的方式：None 表示没有，Left 表示错误，Right 表示成功。']
    ],
    raise: 'def parse(s: String): Either[String, Int] =\n  s.toIntOption.toRight(s"不是合法整数：$s")\n\nparse("abc") match {\n  case Left(err)  => println(s"出错了：$err")\n  case Right(n)   => println(s"解析成功：$n")\n}',
    finally: 'import scala.util.{Try, Using}\n\nUsing(new java.io.PrintWriter("out.txt")) { w =>\n  w.println("第一行")\n}   // 无论成败都会自动关闭',
    trap: 'Scala 社区更推荐用 Either / Try 而不是 try-catch。异常会打断表达式求值，让类型签名说谎（方法声明返回 Int，实际可能什么都不返回）。把错误写进返回类型（Either[错误, 结果]），调用方就必须处理，这才是 Scala 的做法。'
  });

  /* ---------- Haskell ---------- */
  patch('haskell', {
    code: 'main :: IO ()\nmain = do\n  putStr "请输入你的名字："\n  hFlush stdout          -- 不刷新的话提示语可能不显示\n  name <- getLine\n  putStrLn ("你好，" ++ name ++ "！")',
    tokens: [
      ['main :: IO ()', '类型签名：main 是一个 IO 动作，执行完不返回值。'],
      ['do 块', '把多个 IO 动作按顺序串起来。do 只是 >>= 的语法糖。'],
      ['name <- getLine', '<- 把 IO 动作的结果「取出来」绑定到 name。'],
      ['putStr / putStrLn', '输出字符串（不换行 / 换行）。'],
      ['++', '列表（字符串就是字符列表）拼接。']
    ],
    read: 'main :: IO ()\nmain = do\n  line <- getLine\n  let n = read line :: Int     -- read 把字符串转成任意类型\n  print (n * 2)',
    write: 'main :: IO ()\nmain = do\n  writeFile "out.txt" "第一行\\n第二行\\n"\n  text <- readFile "out.txt"\n  putStr text',
    args: 'import System.Environment (getArgs)\n\nmain :: IO ()\nmain = do\n  args <- getArgs\n  mapM_ putStrLn args'
  }, {
    code: 'import Control.Exception (try, SomeException)\n\n年龄校验 :: Int -> Either String Int\n年龄校验 age\n  | age < 0   = Left ("年龄不能为负：" ++ show age)\n  | otherwise = Right age\n\nmain :: IO ()\nmain = case 年龄校验 (-3) of\n  Left err -> putStrLn ("出错了：" ++ err)\n  Right v  -> putStrLn ("年龄合法：" ++ show v)',
    tokens: [
      ['Either String Int', '两种结果：Left 是错误，Right 是成功值。类型里就写明了「可能失败」。'],
      ['| 守卫', '按条件分支，从上往下第一个成立的分支生效。'],
      ['show', '把值转成字符串（类似 Java 的 toString）。'],
      ['case ... of', '模式匹配，把 Left 和 Right 两种情况都处理掉。'],
      ['Control.Exception.try', '把可能抛异常的 IO 动作转成 Either，异常就进了类型系统。']
    ],
    raise: 'import Control.Exception (throwIO, Exception)\n\ndata MyError = MyError String deriving Show\ninstance Exception MyError\n\ncheck x = if x < 0 then throwIO (MyError "负数") else return x',
    finally: 'import Control.Exception (bracket)\n\nwithFile :: IO a -> IO a\nwithFile act = bracket (openFile "d.txt" ReadMode) hClose (const act)',
    trap: 'Haskell 的纯函数不该抛异常——类型签名会撒谎。正确做法是把失败写进返回类型（Maybe / Either）。只有 IO 层（读文件、网络）才用异常，而且要用 bracket 保证资源释放。看到「运行时报错但类型检查通过」，几乎都是滥用了 error 或 head 这类部分函数。'
  });

  /* ---------- Clojure ---------- */
  patch('clojure', {
    code: '(println "请输入你的名字：")\n(def name (read-line))\n(println (str "你好，" name "！"))\n\n(print "请输入你的年龄：")\n(flush)\n(def age (Integer/parseInt (read-line)))\n(println (str "明年你 " (inc age) " 岁"))',
    tokens: [
      ['(println ...)', 'Lisp 的调用写法：括号里第一个是函数名，后面是参数。'],
      ['(def name ...)', '定义一个全局名字，绑定到后面的值。'],
      ['read-line', '读一行，返回字符串。'],
      ['(str a b c)', '把多个东西拼成一个字符串。'],
      ['Integer/parseInt', '调用 Java 的静态方法。Clojure 跑在 JVM 上，可以随时用 Java 的类。']
    ],
    read: 'with-open [r (java.io.BufferedReader. *in*)]\n  (println "读到：" (.readLine r))',
    write: '(spit "out.txt" "第一行\\n第二行\\n")\n(println (slurp "out.txt"))',
    args: '(doseq [a *command-line-args*]\n  (println (str "参数：" a)))'
  }, {
    code: '(defn 年龄校验 [age]\n  (when (neg? age)\n    (throw (ex-info "年龄不能为负" {:age age})))\n  (println "年龄合法：" age))\n\n(try\n  (年龄校验 -3)\n  (catch clojure.lang.ExceptionInfo e\n    (println "出错了：" (ex-message e) (ex-data e)))\n  (finally\n    (println "检查结束")))',
    tokens: [
      ['ex-info', '创建一个带「数据」的异常。数据是个 map，比纯字符串消息有用得多。'],
      ['ex-message / ex-data', '从异常里取出消息和数据。'],
      ['catch 类名 e', '按 Java 异常类名捕获，因此能接住 JVM 上任何异常。'],
      ['finally', '一定执行，用来释放资源、关连接。'],
      ['when', '只有条件成立才执行，否则返回 nil。']
    ],
    raise: '(throw (ex-info "配置缺失" {:key :db-url}))',
    finally: '(try\n  (do-work)\n  (finally\n    (.close conn)))',
    trap: 'Clojure 里最常见的错误处理错误是「catch Exception 然后只打印一句 log」——这让调用方以为成功了。要么别接，让异常冒到最上层统一处理；要么接住后返回一个明确的结果值（比如 {:ok ...} / {:error ...}）。'
  });

  /* ---------- OCaml ---------- */
  patch('ocaml', {
    code: 'let () =\n  print_string "请输入你的名字：";\n  flush stdout;\n  let name = read_line () in\n  Printf.printf "你好，%s！\\n" name;\n\n  print_string "请输入你的年龄：";\n  flush stdout;\n  let age = int_of_string (read_line ()) in\n  Printf.printf "明年你 %d 岁\\n" (age + 1)',
    tokens: [
      ['let () = ...', '程序入口。绑定到 () 表示「执行一个返回 unit 的表达式」。'],
      ['print_string / flush stdout', '不换行输出。必须 flush，否则提示语可能被缓冲住不显示。'],
      ['read_line ()', '读一行，返回 string。'],
      ['int_of_string', '字符串转整数，失败会抛 Failure。'],
      ['%s / %d', 'Printf 的占位符：字符串、整数。']
    ],
    read: 'let rec 读全部 acc =\n  match (try Some (read_line ()) with End_of_file -> None) with\n  | None -> List.rev acc\n  | Some l -> 读全部 (l :: acc)',
    write: 'let oc = open_out "out.txt" in\noutput_string oc "第一行\\n";\nclose_out oc;\n\nlet ic = open_in "out.txt" in\nprint_string (input_line ic);\nclose_in ic',
    args: 'let () =\n  Array.iteri (fun i a -> Printf.printf "第 %d 个参数：%s\\n" (i + 1) a) Sys.argv'
  }, {
    code: 'let 年龄校验 age =\n  if age < 0 then invalid_arg "年龄不能为负"\n  else Printf.printf "年龄合法：%d\\n" age\n\nlet () =\n  try 年龄校验 (-3)\n  with\n  | Invalid_argument msg -> Printf.printf "出错了：%s\\n" msg\n  | Failure msg -> Printf.printf "失败了：%s\\n" msg',
    tokens: [
      ['invalid_arg "消息"', '抛 Invalid_argument 异常，表示「参数不合法」。'],
      ['failwith "消息"', '抛 Failure 异常，表示「一般性失败」。'],
      ['try ... with', '包住可能抛异常的表达式，按异常类型分支处理。'],
      ['| 模式 -> 处理', '异常也是值，可以用模式匹配逐类处理。'],
      ['Result / option', '更函数式的做法：用 Ok/Error 或 Some/None 把失败写进返回值。']
    ],
    raise: 'let 校验 age =\n  if age < 0 then Error "年龄不能为负"\n  else Ok age\n\nmatch 校验 (-3) with\n| Ok v    -> Printf.printf "%d\\n" v\n| Error e -> print_endline e',
    finally: 'let with_file path f =\n  let ic = open_in path in\n  Fun.protect ~finally:(fun () -> close_in ic) (fun () -> f ic)',
    trap: 'OCaml 的异常不写进类型签名，编译器不会提醒你处理。所以在库的接口上，优先用 result 类型把错误写进返回类型；只在「程序内部不该发生」的情况用异常。另外注意：match 没写全分支只会有警告，运行时才崩，务必把 warning 8 当作错误。'
  });

  /* ---------- Solidity ---------- */
  patch('solidity', {
    code: '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract 计数器 {\n    uint256 public 计数;\n\n    event 已加(address 谁, uint256 新值);   // 事件 = 写进链上日志\n\n    function 加一() public {\n        计数 += 1;\n        emit 已加(msg.sender, 计数);\n    }\n\n    function 查询() public view returns (uint256) {\n        return 计数;                        // view 只读，不消耗 gas\n    }\n}',
    tokens: [
      ['contract 计数器 { }', '合约就是链上的一个对象，部署后有唯一地址，代码和数据都存在链上。'],
      ['uint256 public 计数', '状态变量。public 会自动生成一个同名 getter 函数。'],
      ['event 已加(...)', '事件。链下程序（前端、索引器）通过监听日志知道链上发生了什么。'],
      ['emit 已加(...)', '触发事件，写进交易回执的 logs 里。'],
      ['view', '声明这个函数不修改状态，调用它不需要发交易、不花 gas。']
    ],
    read: '// 链上没有「标准输入」。数据来源有三种：\n// 1) 调用参数\nfunction 存(uint256 x) public { 计数 = x; }\n\n// 2) msg 全局变量\n//    msg.sender 调用者地址，msg.value 附带的 ETH 数量\n\n// 3) 读其它合约\ninterface IERC20 { function balanceOf(address) external view returns (uint256); }',
    write: '// 「输出」= 返回值 + 事件\nfunction 批量加(uint256 n) public returns (uint256) {\n    for (uint256 i = 0; i < n; i++) {\n        计数 += 1;\n        emit 已加(msg.sender, 计数);\n    }\n    return 计数;      // 返回值只有链下调用（call）能直接拿到\n}',
    args: '// 命令行参数在部署/调用时传，由工具（forge / hardhat）负责：\n// forge create Counter --constructor-args 42\nconstructor(uint256 初始值) {\n    计数 = 初始值;\n}'
  }, {
    code: 'contract 银行 {\n    mapping(address => uint256) public 余额;\n\n    error 余额不足(uint256 需要, uint256 实际);   // 自定义错误，比字符串省 gas\n\n    function 取款(uint256 金额) public {\n        uint256 现有 = 余额[msg.sender];\n        if (现有 < 金额) revert 余额不足(金额, 现有);\n        余额[msg.sender] = 现有 - 金额;\n    }\n\n    function 必须正数(uint256 x) public pure {\n        require(x > 0, "必须大于 0");   // 老写法，带一句说明\n    }\n}',
    tokens: [
      ['error 名字(参数)', '自定义错误。Solidity 0.8.4 起支持，编码比字符串便宜得多。'],
      ['revert', '撤销整个交易：所有状态改动全部回滚，已花的 gas 不退。'],
      ['require(条件, "消息")', '条件不成立就 revert。用于校验输入、权限、外部调用结果。'],
      ['mapping(address => uint256)', '哈希表，键是地址，值是余额。没赋过值的键返回 0。'],
      ['msg.sender', '当前调用者的地址。永远不要相信传入的地址参数，用 msg.sender 判断身份。']
    ],
    raise: 'if (msg.sender != owner) revert 不是管理员();\n// 或者：require(msg.sender == owner, "只有管理员能调用");',
    finally: '// Solidity 没有 finally。它的「回滚」就是最强的一致性保证：\n// 一旦 revert，本次交易里所有状态改动、转账全部作废。\n// 需要「无论如何都执行」的逻辑，用 try/catch 包外部调用：\ntry IOther(addr).foo() { /* 成功 */ } catch { /* 失败分支 */ }',
    trap: '新手最容易忽略的是「重入攻击」：先转账给外部地址，再改余额，对方在接收时回调你的合约，趁余额还没改再取一次。正确顺序永远是「检查 → 生效 → 交互」（checks-effects-interactions）。另外 revert 会回滚状态但不会退 gas，所以校验要放在最前面。'
  });

  /* ---------- Mojo ---------- */
  patch('mojo', {
    code: 'fn main() raises:\n    var name = input("请输入你的名字：")\n    print("你好，" + name + "！")\n\n    var age = Int(input("请输入你的年龄："))\n    print("明年你", age + 1, "岁")',
    tokens: [
      ['fn main() raises:', 'raises 声明这个函数可能失败（等价于 Python 的「可能抛异常」）。'],
      ['input("提示")', '打印提示并读一行，返回 String。'],
      ['var name', 'var 声明可变的局部变量。let 声明不可变的。'],
      ['Int(...)', '把字符串转成整数，失败会抛错误。'],
      ['print(a, b)', '输出多个值，自动用空格分隔。']
    ],
    read: 'fn main() raises:\n    var line = input("输入两个数，用空格分开：")\n    var parts = line.split(" ")\n    var a = Int(parts[0])\n    print("第一个数：", a)',
    write: 'fn main() raises:\n    with open("out.txt", "w") as f:\n        f.write("第一行\\n第二行\\n")\n    with open("out.txt") as f:\n        print(f.read())',
    args: 'fn main() raises:\n    var args = sys.argv()\n    for i in range(1, len(args)):\n        print("参数", i, "：", args[i])'
  }, {
    code: 'fn 年龄校验(age: Int) raises:\n    if age < 0:\n        raise Error("年龄不能为负：" + String(age))\n    print("年龄合法：", age)\n\nfn main():\n    try:\n        年龄校验(-3)\n    except e:\n        print("出错了：", e)',
    tokens: [
      ['raises', '写在签名里，明确告诉调用方「我会失败」，不写就必须自己接住。'],
      ['raise Error("消息")', '抛出错误。Mojo 的错误也是值，不依赖 Python 的异常类体系。'],
      ['try / except e', '接住错误，e 里带消息。'],
      ['String(age)', '把整数转成字符串，Mojo 要求类型转换显式写出。'],
      ['fn 与 def', 'fn 是强类型、可编译优化的函数；def 是兼容 Python 的动态函数。']
    ],
    raise: 'fn 检查(x: Int) raises Error:\n    if x < 0:\n        raise Error("负数")\n    print(x)',
    finally: 'fn main():\n    try:\n        危险()\n    finally:\n        print("清理")',
    trap: 'Mojo 同时存在 fn（静态、严格）和 def（动态、兼容 Python）两套函数。在 fn 里调 Python 库会损失性能；错误处理上不要混用 Python 的 Exception 和 Mojo 的 raises，选一套写到底，否则错误会在边界处丢失。'
  });

  /* ---------- GDScript ---------- */
  patch('gdscript', {
    code: 'extends Node\n\nfunc _ready() -> void:\n\tvar name := "玩家"\n\tprint("你好，", name, "！")\n\n\t# 写文件（user:// 指向系统给这个游戏分配的存档目录）\n\tvar f := FileAccess.open("user://save.txt", FileAccess.WRITE)\n\tif f == null:\n\t\tpush_error("打不开存档文件")\n\t\treturn\n\tf.store_line("level=3")\n\tf.store_line("name=" + name)\n\tf.close()\n\n\t# 读文件\n\tvar g := FileAccess.open("user://save.txt", FileAccess.READ)\n\twhile not g.eof_reached():\n\t\tprint(g.get_line())',
    tokens: [
      ['extends Node', '这个脚本挂在一个 Node 上。Godot 里脚本必须依附于节点。'],
      ['func _ready()', '生命周期回调：节点进入场景树时自动调用一次，适合做初始化。'],
      ['FileAccess.open(路径, 模式)', '打开文件。返回 null 表示失败，必须判断。'],
      ['store_line / get_line', '按行写、按行读。文本文件最常用的两个方法。'],
      ['push_error("消息")', '把错误推到调试面板，红色高亮，但不中断运行。']
    ],
    read: 'var f := FileAccess.open("user://save.txt", FileAccess.READ)\nif f:\n\tvar text := f.get_as_text()\n\tprint(text)\n\tf.close()',
    write: 'var f := FileAccess.open("user://log.txt", FileAccess.WRITE)\nf.store_string("第一行\\n第二行\\n")\nf.close()',
    args: 'func _ready() -> void:\n\tvar args := OS.get_cmdline_args()\n\tfor a in args:\n\t\tprint("参数：", a)'
  }, {
    code: 'func 年龄校验(age: int) -> bool:\n\tif age < 0:\n\t\tpush_error("年龄不能为负：%d" % age)\n\t\treturn false\n\treturn true\n\nfunc _ready() -> void:\n\tif not 年龄校验(-3):\n\t\tprint("输入不合法，已中止")\n\t\treturn\n\n\tassert(年龄校验(18), "自检失败")   # 调试期断言，导出发布版会被移除',
    tokens: [
      ['-> bool', '声明返回类型。Godot 会做静态检查，返回错类型会报错。'],
      ['push_error', '输出错误到调试器。还有 push_warning（黄色）。'],
      ['assert(条件, "消息")', '断言。条件不成立时中断执行，只在调试版生效。'],
      ['%d', '格式化占位符：%d 整数、%s 字符串、%f 浮点，配 % 运算符使用。'],
      ['return false', '提前返回。GDScript 没有异常，失败就用返回值表达。']
    ],
    raise: '// GDScript 没有异常机制。\n// 「抛错」的等价写法是：返回错误码 + push_error + 调用方判断\nfunc 加载存档() -> Error:\n\tif not FileAccess.file_exists("user://save.txt"):\n\t\treturn ERR_FILE_NOT_FOUND\n\treturn OK',
    finally: '// 没有 finally。文件用完手动 close()，或用 with 风格的资源管理：\nvar f := FileAccess.open("user://a.txt", FileAccess.WRITE)\nf.store_line("x")\nf.close()   # 必须写，否则可能丢数据',
    trap: 'GDScript 没有 try/catch，所有失败都靠返回值或 null 检查。最容易踩的坑是不检查 FileAccess.open 的返回值——文件打不开时它返回 null，后面调用 .store_line 会直接崩，而且报错位置离真正的原因很远。'
  });

  /* ---------- Lua ---------- */
  patch('lua', {
    code: 'io.write("请输入你的名字：")\nlocal name = io.read("l")        -- l = 读一行（不含换行）\nprint("你好，" .. name .. "！")\n\nio.write("请输入你的年龄：")\nlocal age = tonumber(io.read("l"))\nif age then\n  print("明年你 " .. (age + 1) .. " 岁")\nelse\n  print("这不是一个数字")\nend',
    tokens: [
      ['io.write', '输出，不换行。print 会自动换行并加制表符分隔。'],
      ['io.read("l")', '读一行。参数 "n" 读数字，"a" 读整个文件，"*l" 是旧写法。'],
      ['..', '字符串拼接运算符。数字会自动转成字符串。'],
      ['tonumber(x)', '转数字，转不了返回 nil（不报错），所以要判断。'],
      ['local', '声明局部变量。不加 local 就是全局变量，是 Lua 最常见的 bug 来源。']
    ],
    read: 'local f = assert(io.open("data.txt", "r"))\nfor line in f:lines() do\n  print(line)\nend\nf:close()',
    write: 'local f = assert(io.open("out.txt", "w"))\nf:write("第一行\\n第二行\\n")\nf:close()',
    args: 'for i, a in ipairs(arg) do\n  print("第 " .. i .. " 个参数：" .. a)\nend'
  }, {
    code: 'local function 年龄校验(age)\n  if age < 0 then\n    error("年龄不能为负：" .. age, 2)   -- 2 = 错误位置指向调用者\n  end\n  print("年龄合法：" .. age)\nend\n\nlocal ok, err = pcall(年龄校验, -3)\nif not ok then\n  print("出错了：" .. tostring(err))\nend',
    tokens: [
      ['error(消息, 层级)', '抛出错误。第二个参数 2 表示「报告调用者的位置」，调试时非常有用。'],
      ['pcall(函数, 参数...)', '保护调用：返回 true + 返回值，或 false + 错误信息。'],
      ['xpcall(函数, 处理函数)', '带错误处理器的保护调用，能拿到堆栈。'],
      ['tostring(err)', '错误信息可能是 table，转成字符串才能安全拼接。'],
      ['nil', 'Lua 的「空」。函数出错时通常返回 nil, 错误信息。']
    ],
    raise: 'local function 必须正数(x)\n  assert(type(x) == "number" and x > 0, "必须传正数，收到：" .. tostring(x))\n  return x\nend',
    finally: 'local f = io.open("a.txt", "w")\nlocal ok, err = pcall(function()\n  f:write("x")\nend)\nf:close()          -- 无论成败都关掉\nif not ok then print(err) end',
    trap: 'Lua 里 error 抛出的可以是任意值（字符串、table、数字），所以 catch 到的东西不一定是字符串，必须 tostring。另外别用 pcall 包住整个程序——错误被吞掉后，你只会看到「什么都没发生」，比崩溃更难查。'
  });

  /* ---------- Bash ---------- */
  patch('bash', {
    code: '#!/usr/bin/env bash\nread -r -p "请输入你的名字：" name\necho "你好，${name}！"\n\nread -r -p "请输入你的年龄：" age\nif [[ "$age" =~ ^[0-9]+$ ]]; then\n  echo "明年你 $((age + 1)) 岁"\nelse\n  echo "这不是一个数字" >&2\nfi',
    tokens: [
      ['read -r -p "提示" 变量', '-p 打印提示，-r 不把反斜杠当转义（必加，否则路径会被吃掉）。'],
      ['${name}', '取变量值。写成 "$name" 加双引号可以防止空格被拆成多个参数。'],
      ['[[ ... =~ 正则 ]]', '双中括号是 bash 的增强判断，=~ 做正则匹配。'],
      ['$(( ))', '算术展开，里面可以写 + - * / % 和比较。'],
      ['>&2', '把输出送到标准错误，这样重定向正常输出时错误信息还能看到。']
    ],
    read: 'while IFS= read -r line; do\n  echo "读到：$line"\ndone < data.txt',
    write: 'printf \'%s\\n\' "第一行" "第二行" > out.txt\n# 追加：用 >> ；同时写错误：cmd >> out.txt 2>&1',
    args: 'echo "参数个数：$#"\nfor a in "$@"; do\n  echo "参数：$a"\ndone'
  }, {
    code: '#!/usr/bin/env bash\nset -euo pipefail        # -e 出错即退，-u 用未定义变量报错，pipefail 管道错误也报\n\n年龄校验() {\n  local age=$1\n  if (( age < 0 )); then\n    echo "错误：年龄不能为负：$age" >&2\n    return 1             # 非 0 = 失败\n  fi\n  echo "年龄合法：$age"\n}\n\nif ! 年龄校验 -3; then\n  echo "调用方接住了错误"\nfi',
    tokens: [
      ['set -euo pipefail', '严格模式三件套。不加的话脚本出错会继续往下跑，酿成更大的事故。'],
      ['local age=$1', '函数内的局部变量。不加 local 会污染全局，嵌套调用时互相踩。'],
      ['(( age < 0 ))', '算术判断，成立返回 0（成功），不成立返回 1。'],
      ['return 1', '函数返回非 0 表示失败。调用方用 if 或 $? 检查。'],
      ['if ! 命令', '命令返回非 0 时进入分支。! 取反。']
    ],
    raise: 'die() {\n  echo "致命错误：$*" >&2\n  exit 1\n}\n\n[[ -f "$file" ]] || die "文件不存在：$file"',
    finally: 'cleanup() {\n  rm -f "$tmpfile"\n}\ntrap cleanup EXIT      # 不管怎么退出都会执行',
    trap: 'Bash 默认「出错继续跑」，这是最危险的默认值。任何正式脚本第一行都应该是 set -euo pipefail。另外 $? 只能拿到上一条命令的退出码，中间插一句 echo 就把它覆盖了，要立刻保存到变量。'
  });

  /* ---------- PowerShell ---------- */
  patch('powershell', {
    code: '$name = Read-Host "请输入你的名字"\nWrite-Output "你好，$name！"\n\n$ageText = Read-Host "请输入你的年龄"\n$age = 0\nif ([int]::TryParse($ageText, [ref]$age)) {\n    Write-Output "明年你 $($age + 1) 岁"\n} else {\n    Write-Error "这不是一个数字：$ageText"\n}',
    tokens: [
      ['Read-Host "提示"', '弹出提示并读一行输入。'],
      ['$name', '变量以 $ 开头。PowerShell 变量不区分大小写。'],
      ['"你好，$name"', '双引号内会做变量替换，单引号内原样输出。'],
      ['$($age + 1)', '子表达式：在字符串里执行一段代码并插入结果。'],
      ['[int]::TryParse(...)', '尝试转整数，成功返回 $true 并把结果写进 $age，失败不抛异常。']
    ],
    read: 'Get-Content -Path .\\data.txt -Encoding UTF8 | ForEach-Object {\n    Write-Output "读到：$_"\n}',
    write: '"第一行" | Out-File -FilePath .\\out.txt -Encoding UTF8\n# 追加用 -Append',
    args: 'param(\n    [string]$Name = "默认",\n    [int]$Age = 0\n)\nWrite-Output "参数：$Name，$Age"'
  }, {
    code: 'function Test-Age {\n    param([int]$Age)\n    if ($Age -lt 0) {\n        throw "年龄不能为负：$Age"\n    }\n    Write-Output "年龄合法：$Age"\n}\n\ntry {\n    Test-Age -Age -3\n} catch {\n    Write-Output "出错了：$($_.Exception.Message)"\n} finally {\n    Write-Output "检查结束"\n}',
    tokens: [
      ['function 名字 { param(...) }', '定义函数，param 块声明参数和类型。'],
      ['throw "消息"', '抛出终止性错误，会被外层 catch 接住。'],
      ['$_.Exception.Message', 'catch 块里 $_ 是当前错误对象，取它的异常消息。'],
      ['finally { }', '一定执行，用来清理。'],
      ['-lt / -gt / -eq', '比较运算符。PowerShell 用 -lt 而不是 <，因为 < 是重定向符号。']
    ],
    raise: 'throw [System.ArgumentException]::new("参数不合法")\n# 或者写进错误流但不中断：\nWrite-Error "非终止错误"',
    finally: 'try {\n    危险操作\n} finally {\n    Remove-Item .\\temp -Recurse -Force\n}',
    trap: 'PowerShell 有「终止性错误」和「非终止性错误」两套。Write-Error 默认不中断脚本，所以 try/catch 抓不到它——必须加 -ErrorAction Stop。这是新手最常踩的坑：以为包了 try 就安全了，其实错误从旁边溜走了。'
  });

  /* ---------- Perl ---------- */
  patch('perl', {
    code: '#!/usr/bin/env perl\nuse strict;\nuse warnings;\nuse utf8;\nbinmode(STDOUT, ":encoding(UTF-8)");\n\nprint "请输入你的名字：";\nmy $name = <STDIN>;\nchomp $name;                       # 去掉末尾换行\nprint "你好，$name！\\n";\n\nprint "请输入你的年龄：";\nmy $age = <STDIN>;\nchomp $age;\nif ($age =~ /^\\d+$/) {\n    print "明年你 ", $age + 1, " 岁\\n";\n} else {\n    warn "这不是一个数字：$age\\n";\n}',
    tokens: [
      ['use strict; use warnings;', '必写的两行。strict 禁止未声明变量，warnings 把可疑写法变成警告。'],
      ['my $name', 'my 声明词法作用域变量。$ 是标量（单个值）的记号。'],
      ['<STDIN>', '从标准输入读一行，含换行符。'],
      ['chomp', '去掉字符串末尾的换行。忘了它是最经典的 Perl bug。'],
      ['=~ /正则/', '用正则匹配。\\d+ 表示一个或多个数字。']
    ],
    read: 'open(my $fh, "<:encoding(UTF-8)", "data.txt") or die "打不开：$!";\nwhile (my $line = <$fh>) {\n    chomp $line;\n    print "读到：$line\\n";\n}\nclose($fh);',
    write: 'open(my $fh, ">:encoding(UTF-8)", "out.txt") or die "写不了：$!";\nprint $fh "第一行\\n第二行\\n";\nclose($fh);',
    args: 'foreach my $i (0 .. $#ARGV) {\n    print "第 ", $i + 1, " 个参数：$ARGV[$i]\\n";\n}'
  }, {
    code: 'use strict;\nuse warnings;\n\nsub 年龄校验 {\n    my ($age) = @_;\n    die "年龄不能为负：$age\\n" if $age < 0;\n    print "年龄合法：$age\\n";\n}\n\nif (!eval { 年龄校验(-3); 1 }) {\n    print "出错了：$@";\n}',
    tokens: [
      ['die "消息"', '抛出致命错误：打印消息到 STDERR 并结束程序（除非被 eval 接住）。'],
      ['eval { ... }', '保护块。出错时返回 undef，错误信息放进 $@。'],
      ['eval { ...; 1 }', '末尾的 1 很关键：eval 返回最后一句的值，返回假值会被误判为失败。'],
      ['$@', '上一个 eval 的错误信息。判断成败要看 $@ 是否为空，或看 eval 的返回值。'],
      ['@_', '函数收到的参数数组。my ($age) = @_ 把第一个参数取出来。']
    ],
    raise: 'die "配置缺失：db_url\\n";\n# 面向对象写法：\n# Carp::croak("从调用者角度报错");',
    finally: 'eval {\n    危险操作();\n};\nmy $err = $@;\n清理资源();          # eval 之后一定要执行，等价于 finally\nif ($err) { print "出错：$err"; }',
    trap: 'Perl 的 eval 有两个陷阱：一是没在末尾写 1，成功也被当成失败；二是 $@ 会被后续的 eval 或某些库调用清空，必须立刻存进变量。另外 die 的消息末尾要带 \\n，否则 Perl 会自动加上「at 文件 line 行号」，日志会变得很乱。'
  });

  /* ---------- Pascal ---------- */
  patch('pascal', {
    code: 'program HelloIO;\n{$mode objfpc}{$H+}\nvar\n  name: string;\n  age: Integer;\n  code: Integer;\nbegin\n  Write(\'请输入你的名字：\');\n  ReadLn(name);\n\n  Write(\'请输入你的年龄：\');\n  ReadLn(age);\n\n  WriteLn(\'你好，\', name, \'！明年你 \', age + 1, \' 岁。\');\nend.',
    tokens: [
      ['program HelloIO;', '程序名，必须和文件名大致对应（不强制）。'],
      ['{$mode objfpc}', '编译指令：启用 Object Pascal 模式。Free Pascal 里几乎必写。'],
      ['var ... : string;', '变量声明区。Pascal 要求先声明后使用，编译器会检查类型。'],
      ['Write / WriteLn', '输出。WriteLn 自动换行，多个参数用逗号分隔。'],
      ['ReadLn(age)', '读一行并按变量类型解析。输入不合法会触发 I/O 错误。']
    ],
    read: 'var f: TextFile; s: string;\nbegin\n  AssignFile(f, \'data.txt\');\n  Reset(f);\n  while not Eof(f) do\n  begin\n    ReadLn(f, s);\n    WriteLn(\'读到：\', s);\n  end;\n  CloseFile(f);\nend;',
    write: 'var f: TextFile;\nbegin\n  AssignFile(f, \'out.txt\');\n  Rewrite(f);              // Rewrite = 新建/覆盖；Append = 追加\n  WriteLn(f, \'第一行\');\n  CloseFile(f);\nend;',
    args: 'var i: Integer;\nbegin\n  for i := 1 to ParamCount do\n    WriteLn(\'第 \', i, \' 个参数：\', ParamStr(i));\nend;'
  }, {
    code: 'program Checked;\n{$mode objfpc}{$H+}\nuses SysUtils;\n\nprocedure 年龄校验(age: Integer);\nbegin\n  if age < 0 then\n    raise Exception.Create(\'年龄不能为负：\' + IntToStr(age));\n  WriteLn(\'年龄合法：\', age);\nend;\n\nbegin\n  try\n    年龄校验(-3);\n  except\n    on E: Exception do\n      WriteLn(\'出错了：\', E.Message);\n  end;\n  WriteLn(\'检查结束\');\nend.',
    tokens: [
      ['raise Exception.Create(...)', '创建并抛出异常对象。也可以自定义异常类继承 Exception。'],
      ['try ... except ... end', '包住可能出错的代码，except 里统一处理。'],
      ['on E: Exception do', '按类型捕获，E 是异常对象，可以取 Message。'],
      ['uses SysUtils', '引入单元。IntToStr、Exception 都在 SysUtils 里。'],
      ['try ... finally ... end', '另一种 try：不管成功失败都执行 finally，用来释放资源。']
    ],
    raise: 'type E年龄错误 = class(Exception);\n...\nraise E年龄错误.Create(\'年龄不能为负\');',
    finally: 'sl := TStringList.Create;\ntry\n  sl.LoadFromFile(\'data.txt\');\nfinally\n  sl.Free;          // 一定执行，避免内存泄漏\nend;',
    trap: 'Pascal 的 try 有两种形式：try...except（抓异常）和 try...finally（保证清理），不能混在同一个块里。要既抓异常又保证清理，得嵌套两层。另外 {$H+} 决定 string 是长字符串还是 ShortString，忘了写会在处理中文时出问题。'
  });

  /* ---------- VBA ---------- */
  patch('vba', {
    code: 'Sub HelloIO()\n    Dim name As String\n    Dim age As Long\n\n    name = InputBox("请输入你的名字", "问候")\n    If Len(name) = 0 Then\n        MsgBox "你没有输入", vbExclamation\n        Exit Sub\n    End If\n\n    age = CLng(InputBox("请输入你的年龄", "问候"))\n    MsgBox "你好，" & name & "！明年你 " & (age + 1) & " 岁。", vbInformation\n    Debug.Print "你好，" & name\nEnd Sub',
    tokens: [
      ['Sub ... End Sub', '定义一个过程（不返回值）。要返回值用 Function。'],
      ['Dim name As String', '声明变量并指定类型。VBA 不写类型默认是 Variant，慢且容易出错。'],
      ['InputBox("提示", "标题")', '弹出输入框，返回字符串。点取消会返回空字符串。'],
      ['Len(name) = 0', '判断空字符串。VBA 里用 Len 比 = "" 更稳。'],
      ['&', '字符串拼接。用 + 在数字和字符串混用时可能出奇怪结果，统一用 &。']
    ],
    read: 'Dim fnum As Integer, line As String\nfnum = FreeFile\nOpen "C:\\data.txt" For Input As #fnum\nDo While Not EOF(fnum)\n    Line Input #fnum, line\n    Debug.Print line\nLoop\nClose #fnum',
    write: 'Dim fnum As Integer\nfnum = FreeFile\nOpen "C:\\out.txt" For Output As #fnum\nPrint #fnum, "第一行"\nPrint #fnum, "第二行"\nClose #fnum',
    args: 'Sub 带参数(ByVal name As String, Optional ByVal age As Long = 0)\n    MsgBox name & "，" & age\nEnd Sub'
  }, {
    code: 'Sub Checked()\n    On Error GoTo 出错处理\n\n    Dim age As Long\n    age = -3\n\n    If age < 0 Then\n        Err.Raise vbObjectError + 1001, "CheckAge", "年龄不能为负：" & age\n    End If\n\n    Debug.Print "年龄合法：" & age\n    Exit Sub\n\n出错处理:\n    Debug.Print "出错了（" & Err.Number & "）：" & Err.Description\n    Err.Clear\nEnd Sub',
    tokens: [
      ['On Error GoTo 标签', 'VBA 的错误处理：出错就跳到指定标签。这是它唯一的结构化方式。'],
      ['Err.Raise 编号, 来源, 说明', '主动抛错。编号建议用 vbObjectError + 自定义数字，避免和系统错误冲突。'],
      ['Exit Sub', '正常流程必须在错误标签之前退出，否则会「滑」进错误处理代码。'],
      ['Err.Number / Err.Description', '错误编号和描述。判断错误类型只能靠编号。'],
      ['Err.Clear', '清空错误状态。不清的话下一次 On Error 可能行为异常。']
    ],
    raise: 'Err.Raise vbObjectError + 1002, "模块名", "自定义错误说明"\n\n\' 或者在 Function 里返回错误码：\nFunction 校验(age As Long) As Boolean\n    If age < 0 Then 校验 = False: Exit Function\n    校验 = True\nEnd Function',
    finally: 'Sub 用清理标签()\n    On Error GoTo 出错处理\n    \' ... 业务代码 ...\n清理:\n    Close #fnum          \' 一定要执行\n    Exit Sub\n出错处理:\n    MsgBox Err.Description\n    Resume 清理          \' 出错后跳去清理\nEnd Sub',
    trap: 'VBA 没有 try/finally，只有 On Error GoTo。最常见的两个坑：一是忘了在正常流程末尾写 Exit Sub，导致代码「掉进」错误处理块；二是 On Error Resume Next 用得太随意，错误被跳过但状态已经错了，后面几百行都在错误的假设上跑。'
  });

  /* ---------- Ada ---------- */
  patch('ada', {
    code: 'with Ada.Text_IO;         use Ada.Text_IO;\nwith Ada.Integer_Text_IO; use Ada.Integer_Text_IO;\n\nprocedure Hello_IO is\n   Name : String (1 .. 64);\n   Last : Natural;\n   Age  : Integer;\nbegin\n   Put ("请输入你的名字：");\n   Get_Line (Name, Last);\n\n   Put ("请输入你的年龄：");\n   Get (Age);\n   Skip_Line;\n\n   Put_Line ("你好，" & Name (1 .. Last) & "！明年你"\n             & Integer\'Image (Age + 1) & " 岁。");\nend Hello_IO;',
    tokens: [
      ['with ... ; use ... ;', 'with 引入包，use 让包里的名字可以直接写（不用加包名前缀）。'],
      ['Name : String (1 .. 64)', 'Ada 的字符串是定长数组，必须写明下标范围。'],
      ['Get_Line (Name, Last)', '读一行，Last 返回实际读了多少个字符。'],
      ['Name (1 .. Last)', '切片：只取实际读到的部分，去掉后面的填充。'],
      ['Integer\'Image (x)', '把整数转成字符串。注意它会带一个前导空格（正数）。']
    ],
    read: 'with Ada.Text_IO; use Ada.Text_IO;\n\ndeclare\n   F : File_Type;\n   L : String (1 .. 256);\n   N : Natural;\nbegin\n   Open (F, In_File, "data.txt");\n   while not End_Of_File (F) loop\n      Get_Line (F, L, N);\n      Put_Line (L (1 .. N));\n   end loop;\n   Close (F);\nend;',
    write: 'with Ada.Text_IO; use Ada.Text_IO;\n\ndeclare\n   F : File_Type;\nbegin\n   Create (F, Out_File, "out.txt");\n   Put_Line (F, "第一行");\n   Close (F);\nend;',
    args: 'with Ada.Command_Line; use Ada.Command_Line;\n\nbegin\n   for I in 1 .. Argument_Count loop\n      Put_Line ("参数：" & Argument (I));\n   end loop;\nend;'
  }, {
    code: 'with Ada.Text_IO;         use Ada.Text_IO;\nwith Ada.Integer_Text_IO; use Ada.Integer_Text_IO;\n\nprocedure Checked is\n   Age : constant Integer := -3;\n\n   年龄错误 : exception;          -- 自定义异常，就是一个声明\n\n   procedure 校验 (A : Integer) is\n   begin\n      if A < 0 then\n         raise 年龄错误;\n      end if;\n      Put_Line ("年龄合法：" & Integer\'Image (A));\n   end 校验;\nbegin\n   begin\n      校验 (Age);\n   exception\n      when 年龄错误 =>\n         Put_Line ("出错了：年龄不能为负");\n   end;\nend Checked;',
    tokens: [
      ['X : exception;', '声明一个异常。Ada 的异常是「类型」，不是一个对象，不带消息。'],
      ['raise 名字;', '抛出异常。因为不带数据，所以错误细节要靠日志或参数传。'],
      ['begin ... exception ... end;', '块级异常处理：exception 段列出要捕获的异常。'],
      ['when 异常名 =>', '按异常名分支处理。可以写 when others => 兜底。'],
      ['constant', '常量声明。Ada 的常量在编译期就确定，比变量安全。']
    ],
    raise: 'if 除数 = 0 then\n   raise Constraint_Error;    -- 或自定义异常\nend if;',
    finally: 'begin\n   ...\nexception\n   when others =>\n      Close (F);\n      raise;                  -- 清理后重新抛出，让上层知道\nend;',
    trap: 'Ada 的异常不带任何数据，所以「哪个值出错了」必须另外记录。它也没有 finally，但因为有 Controlled 类型（类似 C++ 析构），资源会在作用域结束时自动释放，比手写清理更可靠。别用 when others => null; 吞掉所有异常，那是把武器保险拆了。'
  });

  /* ---------- Crystal ---------- */
  patch('crystal', {
    code: 'print "请输入你的名字："\nname = gets\nputs "你好，#{name}！"\n\nprint "请输入你的年龄："\nage = gets.to_s.to_i\nputs "明年你 #{age + 1} 岁"',
    tokens: [
      ['print / puts', 'print 不换行，puts 换行。puts 还会把 nil 打印成空行。'],
      ['gets', '读一行，返回 String 或 nil（读到末尾时）。必须处理 nil。'],
      ['.to_s.to_i', '先确保不是 nil 再转整数。Crystal 的 nil 检查是编译期强制的。'],
      ['#{name}', '字符串插值，双引号里生效。'],
      ['name = ...', '变量不用声明类型，编译器会推断。']
    ],
    read: 'File.each_line("data.txt") do |line|\n  puts "读到：#{line}"\nend',
    write: 'File.write("out.txt", "第一行\\n第二行\\n")\nputs File.read("out.txt")',
    args: 'ARGV.each_with_index do |a, i|\n  puts "第 #{i + 1} 个参数：#{a}"\nend'
  }, {
    code: 'def 年龄校验(age : Int32)\n  raise ArgumentError.new("年龄不能为负：#{age}") if age < 0\n  puts "年龄合法：#{age}"\nend\n\nbegin\n  年龄校验(-3)\nrescue e : ArgumentError\n  puts "出错了：#{e.message}"\nensure\n  puts "检查结束"\nend',
    tokens: [
      ['raise X.new("消息")', '抛出异常对象。也可以 raise "消息"（默认 Exception）。'],
      ['rescue e : 类型', '只捕获指定类型。Crystal 会做类型检查，e 在这里就是 ArgumentError。'],
      ['ensure', '相当于 finally，一定执行。'],
      ['if age < 0', '修饰语形式：语句在后，条件在后，读起来像英语。'],
      [': Int32', '类型标注。Crystal 通常能推断，但函数签名写上更清晰、报错更准。']
    ],
    raise: 'class 年龄错误 < Exception\nend\n\nraise 年龄错误.new("年龄不能为负")',
    finally: 'File.open("out.txt", "w") do |f|\n  f.puts "第一行"\nend            # 块结束自动关闭，比 finally 更省心',
    trap: 'Crystal 的 nil 检查是编译期的：可能返回 nil 的地方不处理，编译就通不过。这消灭了空指针，但也意味着 gets、[] 这类方法必须配合 to_s 或 if 使用。别用 not_nil!（!!）来强转，那只是把编译错误推迟成运行时崩溃。'
  });

  /* ---------- Prolog ---------- */
  patch('prolog', {
    code: ':- initialization(main).\n\nmain :-\n    write(\'请输入你的名字：\'),\n    flush_output,\n    read_line_to_string(user_input, Name),\n    format("你好，~w！~n", [Name]),\n    write(\'请输入你的年龄：\'),\n    flush_output,\n    read_line_to_string(user_input, AgeStr),\n    (   catch(number_codes(Age, AgeStr), _, fail)\n    ->  format("明年你 ~w 岁~n", [Age + 1])\n    ;   writeln("这不是一个数字")\n    ).',
    tokens: [
      [':- initialization(main).', '声明程序入口。没有它，加载文件后什么都不会发生。'],
      ['write / writeln', '输出。write 不加引号，writeln 换行。'],
      ['flush_output', '刷新输出缓冲，让提示语立刻显示出来。'],
      ['read_line_to_string', '从流里读一行，返回字符串（不含换行）。'],
      ['format("~w", [X])', '格式化输出。~w 打印任意项，~n 换行。']
    ],
    read: '读一行：read_line_to_string(user_input, S)\n读一个词：read(X)      % 需要结尾有句号\n读整个文件：\n  setup_call_cleanup(open(\'data.txt\', read, In),\n                     read_file_to_string(In, Text, []),\n                     close(In))',
    write: '写文件：\n  open(\'out.txt\', write, Out),\n  format(Out, "结果：~w~n", [X]),\n  close(Out).',
    args: 'main :-\n    current_prolog_flag(argv, Args),\n    maplist([A]>>format("参数：~w~n", [A]), Args).'
  }, {
    code: '年龄校验(Age) :-\n    (   Age < 0\n    ->  throw(error(domain_error(非负整数, Age), 年龄校验/1))\n    ;   format("年龄合法：~w~n", [Age])\n    ).\n\nmain :-\n    catch(\n        年龄校验(-3),\n        error(Type, Context),\n        format("出错了：~w，位置：~w~n", [Type, Context])\n    ).',
    tokens: [
      ['throw(项)', '抛出任意项作为异常。习惯上抛 error(类型, 上下文)。'],
      ['catch(目标, 模式, 恢复)', '执行目标，若抛出匹配模式的异常就执行恢复部分。'],
      ['error(Type, Context)', 'Prolog 约定的异常结构：类型 + 出错位置。'],
      ['-> ;', 'if-then-else 的写法：(条件 -> 成立 ; 否则)。'],
      ['domain_error(期望, 实际)', '标准错误类型之一：值不在允许范围内。']
    ],
    raise: 'must_be(positive_integer, X),\n% 或自己抛：\n( X < 0 -> throw(error(负数, X)) ; true )',
    finally: 'setup_call_cleanup(\n    open(\'f.txt\', read, In),      % setup\n    process(In),                  % 主体\n    close(In)                     % cleanup，一定执行\n).',
    trap: 'Prolog 没有「返回值」，只有「成功或失败」。所以错误有两种表达：失败（fail，静默）和异常（throw，带信息）。把「查不到数据」当成异常抛是常见错误——那会让正常的搜索变成崩溃。规则是：预期内的「没有」用 fail，预期外的「不该发生」才 throw。'
  });

  /* ---------- Scheme ---------- */
  patch('scheme', {
    code: '(display "请输入你的名字：")\n(flush-output-port)\n(define name (read-line))\n(display (string-append "你好，" name "！"))\n(newline)\n\n(display "请输入你的年龄：")\n(flush-output-port)\n(define age (string->number (read-line)))\n(if age\n    (begin (display "明年你 ") (display (+ age 1)) (display " 岁") (newline))\n    (begin (display "这不是一个数字") (newline)))',
    tokens: [
      ['(display x)', '输出，不加引号、不换行。'],
      ['(newline)', '输出一个换行符。'],
      ['(flush-output-port)', '刷新缓冲区，让提示语先显示出来。'],
      ['(read-line)', '读一行，返回字符串；读完返回 eof 对象。'],
      ['(string->number s)', '字符串转数字，失败返回 #f。所以要用 if 判断。']
    ],
    read: '(call-with-input-file "data.txt"\n  (lambda (in)\n    (let loop ((line (read-line in)))\n      (unless (eof-object? line)\n        (display line) (newline)\n        (loop (read-line in))))))',
    write: '(call-with-output-file "out.txt"\n  (lambda (out)\n    (display "第一行" out)\n    (newline out)))',
    args: '(let loop ((args (cdr (command-line))))\n  (unless (null? args)\n    (display "参数：") (display (car args)) (newline)\n    (loop (cdr args))))'
  }, {
    code: '(define (年龄校验 age)\n  (if (< age 0)\n      (error "年龄不能为负" age)\n      (begin (display "年龄合法：") (display age) (newline))))\n\n;; 方式一：安装全局异常处理器\n(with-exception-handler\n  (lambda (e) (display "出错了：") (display e) (newline))\n  (lambda () (年龄校验 -3)))\n\n;; 方式二：guard（R7RS）\n(guard (e (#t (display "捕获到：") (display e) (newline)))\n  (年龄校验 -3))',
    tokens: [
      ['(error "消息" 附加项)', '抛出错误对象。附加项会一起带进错误里。'],
      ['with-exception-handler', '安装处理器，再执行 thunk。处理器返回后原处继续。'],
      ['guard (e (测试 体...))', 'R7RS 的异常捕获，像 try/catch，离开原位置继续执行。'],
      ['(lambda () ...)', '零参数函数，用来把「待执行的代码」当值传进去。'],
      ['begin', '把多个表达式按顺序求值，返回最后一个的值。']
    ],
    raise: '(raise (list \'my-error "说明"))\n;; 或 (error "说明" 附加数据)',
    finally: '(dynamic-wind\n  (lambda () (display "进入"))\n  (lambda () (危险操作))\n  (lambda () (display "离开，一定执行")))',
    trap: 'Scheme 的异常处理器语义很特殊：with-exception-handler 的处理器返回后，控制流会回到抛出点继续，而不是跳出——这跟大多数语言相反，容易写出死循环。要「跳出」请用 guard 或 call/cc。日常写业务代码，guard 是唯一不容易错的选择。'
  });

  /* ---------- Groovy ---------- */
  patch('groovy', {
    code: 'def console = System.console()\ndef name = console?.readLine("请输入你的名字：") ?: "匿名"\nprintln "你好，$name！"\n\ndef ageText = console?.readLine("请输入你的年龄：") ?: "0"\ndef age = ageText.isInteger() ? ageText.toInteger() : 0\nprintln "明年你 ${age + 1} 岁"\n\nnew File("out.txt").text = "你好，$name"',
    tokens: [
      ['def', '声明变量，类型动态推断。也可以写具体类型如 String。'],
      ['?.', '安全导航：左边是 null 就直接返回 null，不报错。'],
      ['?:', 'Elvis 运算符：左边为 null 或假就用右边的值。'],
      ['"你好，$name"', 'GString 插值。${表达式} 可以写复杂计算。'],
      ['new File("x").text = ...', '一句话写文件。Groovy 把常用操作都做成了属性。']
    ],
    read: 'new File("data.txt").eachLine { line ->\n    println "读到：$line"\n}',
    write: 'new File("out.txt").withWriter("UTF-8") { w ->\n    w.writeLine("第一行")\n}',
    args: 'args.eachWithIndex { a, i ->\n    println "第 ${i + 1} 个参数：$a"\n}'
  }, {
    code: 'def 年龄校验(int age) {\n    if (age < 0) {\n        throw new IllegalArgumentException("年龄不能为负：$age")\n    }\n    println "年龄合法：$age"\n}\n\ntry {\n    年龄校验(-3)\n} catch (IllegalArgumentException e) {\n    println "出错了：${e.message}"\n} finally {\n    println "检查结束"\n}',
    tokens: [
      ['throw new XxxException(...)', '抛出异常，和 Java 一样，但不需要在方法签名里声明。'],
      ['catch (类型 e)', '按类型捕获。Groovy 允许多个 catch 块。'],
      ['finally { }', '一定执行，用来清理。'],
      ['${e.message}', '取异常的消息。Groovy 里 e.message 等价于 e.getMessage()。'],
      ['def 函数名(参数)', '定义函数。def 表示返回类型不限。']
    ],
    raise: 'throw new RuntimeException("自定义错误")\n// 或用 Groovy 的断言：\nassert age >= 0 : "年龄不能为负：$age"',
    finally: 'new File("out.txt").withWriter { w ->\n    w.writeLine("x")\n}   // 闭包结束自动关闭，不需要 finally',
    trap: 'Groovy 把 checked exception 也变成非强制的，这让代码更短，但也更容易漏掉错误处理——Java 编译器本来会提醒你的地方，Groovy 不会。在写需要长期维护的 Groovy 代码时，要么在每个可能失败的地方显式检查返回值，要么用 @CompileStatic 让编译器重新帮你把关。'
  });

  /* ---------- VB.NET ---------- */
  patch('vbnet', {
    code: 'Module HelloIO\n    Sub Main()\n        Console.Write("请输入你的名字：")\n        Dim name As String = Console.ReadLine()\n\n        Console.Write("请输入你的年龄：")\n        Dim ageText As String = Console.ReadLine()\n        Dim age As Integer\n\n        If Integer.TryParse(ageText, age) Then\n            Console.WriteLine($"你好，{name}！明年你 {age + 1} 岁。")\n        Else\n            Console.WriteLine("这不是一个数字。")\n        End If\n    End Sub\nEnd Module',
    tokens: [
      ['Module ... End Module', '模块：里面全是静态成员，适合放程序入口。'],
      ['Console.Write / WriteLine', '输出，后者换行。'],
      ['Dim name As String', '声明变量并指定类型。Option Strict On 时类型必须写清楚。'],
      ['Integer.TryParse(s, n)', '尝试转换，成功返回 True 并把结果写进 n。不抛异常。'],
      ['$"你好，{name}"', '插值字符串（VB 14 起支持）。']
    ],
    read: 'For Each line As String In File.ReadLines("data.txt")\n    Console.WriteLine($"读到：{line}")\nNext',
    write: 'File.WriteAllText("out.txt", "第一行" & vbCrLf & "第二行")',
    args: 'Sub Main(args As String())\n    For Each a In args\n        Console.WriteLine($"参数：{a}")\n    Next\nEnd Sub'
  }, {
    code: 'Module Checked\n    Sub Main()\n        Try\n            Dim age As Integer = -3\n            If age < 0 Then\n                Throw New ArgumentException($"年龄不能为负：{age}")\n            End If\n            Console.WriteLine($"年龄合法：{age}")\n        Catch ex As ArgumentException\n            Console.WriteLine($"出错了：{ex.Message}")\n        Finally\n            Console.WriteLine("检查结束")\n        End Try\n    End Sub\nEnd Module',
    tokens: [
      ['Throw New XxxException(...)', '抛出异常对象。'],
      ['Try ... Catch ... Finally ... End Try', '标准三段式结构。'],
      ['Catch ex As 类型', '按类型捕获。可以写多个 Catch，最后用 Catch 兜底。'],
      ['ex.Message', '异常的描述文本。'],
      ['Finally', '一定执行的清理段。']
    ],
    raise: 'Throw New InvalidOperationException("状态不正确")\n\' 或者：\nThrow',
    finally: 'Dim sw As New IO.StreamWriter("out.txt")\nTry\n    sw.WriteLine("x")\nFinally\n    sw.Dispose()\nEnd Try',
    trap: 'VB.NET 默认 Project 设置里 Option Strict 是 Off，允许「字符串偷偷转数字」这类隐式转换，运行时才炸。正式项目一定要打开 Option Strict On 和 Option Explicit On，把错误提前到编译期。另外别用 On Error Resume Next（那是 VB6 的遗留），用 Try/Catch。'
  });

  /* ---------- COBOL ---------- */
  patch('cobol', {
    code: '       IDENTIFICATION DIVISION.\n       PROGRAM-ID. HELLOIO.\n\n       DATA DIVISION.\n       WORKING-STORAGE SECTION.\n       01 WS-NAME  PIC X(20).\n       01 WS-AGE   PIC 9(3).\n\n       PROCEDURE DIVISION.\n           DISPLAY "请输入你的名字：" WITH NO ADVANCING\n           ACCEPT WS-NAME\n           DISPLAY "请输入你的年龄：" WITH NO ADVANCING\n           ACCEPT WS-AGE\n\n           DISPLAY "你好，" FUNCTION TRIM(WS-NAME) "！"\n           ADD 1 TO WS-AGE\n           DISPLAY "明年你 " WS-AGE " 岁"\n           STOP RUN.',
    tokens: [
      ['IDENTIFICATION DIVISION.', '四大部之一：标识部，写程序名等信息。'],
      ['DATA DIVISION.', '数据部：所有变量都在这里声明，分节（SECTION）。'],
      ['01 WS-NAME PIC X(20).', '01 是层级号，PIC X(20) 表示 20 个字符的字符串。'],
      ['PIC 9(3)', '3 位数字。COBOL 的数字是「按位」存储的，不是二进制整数。'],
      ['ACCEPT / DISPLAY', '读一行 / 输出一行。COBOL 的 I/O 就这两个基本动词。']
    ],
    read: '       ENVIRONMENT DIVISION.\n       INPUT-OUTPUT SECTION.\n       FILE-CONTROL.\n           SELECT IN-FILE ASSIGN TO "data.txt"\n               ORGANIZATION IS LINE SEQUENTIAL\n               FILE STATUS IS WS-STATUS.\n       ...\n           OPEN INPUT IN-FILE\n           READ IN-FILE\n               AT END DISPLAY "读完了"\n           END-READ\n           CLOSE IN-FILE',
    write: '           OPEN OUTPUT OUT-FILE\n           MOVE "第一行" TO WS-LINE\n           WRITE WS-RECORD FROM WS-LINE\n           CLOSE OUT-FILE',
    args: '       DATA DIVISION.\n       WORKING-STORAGE SECTION.\n       01 ARG-COUNT PIC 9(2).\n       PROCEDURE DIVISION.\n           ACCEPT ARG-COUNT FROM ARGUMENT-NUMBER\n           DISPLAY "参数个数：" ARG-COUNT.'
  }, {
    code: '       IDENTIFICATION DIVISION.\n       PROGRAM-ID. CHECKED.\n\n       ENVIRONMENT DIVISION.\n       INPUT-OUTPUT SECTION.\n       FILE-CONTROL.\n           SELECT DATA-FILE ASSIGN TO "data.txt"\n               ORGANIZATION IS LINE SEQUENTIAL\n               FILE STATUS IS WS-STATUS.\n\n       DATA DIVISION.\n       FILE SECTION.\n       FD DATA-FILE.\n       01 WS-REC PIC X(80).\n       WORKING-STORAGE SECTION.\n       01 WS-STATUS PIC XX.\n\n       PROCEDURE DIVISION.\n           OPEN INPUT DATA-FILE\n           IF WS-STATUS NOT = "00"\n               DISPLAY "打不开文件，状态码：" WS-STATUS\n               STOP RUN RETURNING 1\n           END-IF\n           CLOSE DATA-FILE\n           STOP RUN.',
    tokens: [
      ['FILE STATUS IS WS-STATUS', '把每次文件操作的返回码存进 WS-STATUS。"00" 表示成功。'],
      ['IF WS-STATUS NOT = "00"', 'COBOL 没有异常，错误判断就是比较状态码。'],
      ['STOP RUN RETURNING 1', '结束程序并返回退出码 1，告诉调用方失败了。'],
      ['FD DATA-FILE.', '文件描述符：定义这个文件的记录结构。'],
      ['END-IF / END-READ', '显式结束符。现代 COBOL 要求写，避免嵌套时配对混乱。']
    ],
    raise: '           IF WS-AGE < 0\n               DISPLAY "错误：年龄不能为负"\n               MOVE 1 TO RETURN-CODE\n               STOP RUN\n           END-IF.',
    finally: '           OPEN INPUT DATA-FILE\n           PERFORM UNTIL WS-STATUS = "00"\n               ...\n           END-PERFORM\n           CLOSE DATA-FILE      *> 无论成功失败都要关，COBOL 没有 finally，靠顺序保证',
    trap: 'COBOL 的错误处理全靠 FILE STATUS 两位码和 RETURN-CODE。新手最容易犯的错是「ACCEPT 之后不校验」——用户输入空值或字母，PIC 9(3) 会把它变成乱码数字，程序照跑不误，结果全错。每个 ACCEPT 后面都要加范围检查。'
  });

  /* ---------- SAS ---------- */
  patch('sas', {
    code: '/* 读外部文本文件 */\ndata work.students;\n    infile "C:\\data\\scores.csv" dlm=\',\' dsd firstobs=2 truncover;\n    input name : $20. age score;\n    label name = \'姓名\' age = \'年龄\' score = \'分数\';\nrun;\n\n/* 输出到文件 */\ndata _null_;\n    set work.students;\n    file "C:\\data\\out.txt";\n    put name age score;\nrun;\n\n/* 打印到结果窗口 */\nproc print data=work.students label;\n    title \'学员名单\';\nrun;',
    tokens: [
      ['infile "路径" dlm=\',\'', '指定要读的外部文件，dlm 是分隔符。'],
      ['dsd', '把连续分隔符当成缺失值，并去掉引号。处理 CSV 几乎必加。'],
      ['input name : $20. age score;', '按顺序读入变量。$20. 表示最长 20 的字符串。'],
      ['data _null_;', '建一个「不产生数据集」的 data 步，只做输出或计算。'],
      ['put', '把变量值写到 file 指定的文件里，或写到日志。']
    ],
    read: 'data work.raw;\n    infile "input.txt" truncover lrecl=32767;\n    input line $char200.;\nrun;',
    write: 'data _null_;\n    file "out.csv" dlm=\',\' dsd;\n    set work.result;\n    put id name score;\nrun;',
    args: '/* 命令行传参：sas -sysparm "2026-01" prog.sas */\n%let month = %sysfunc(getoption(sysparm));\n%put 参数为：&month;'
  }, {
    code: '/* SAS 没有 try/catch，用 _ERROR_ 和 options 控制 */\noptions errors=1;      /* 累计 1 个错误就停止执行 */\n\ndata work.checked;\n    set work.students;\n    if age < 0 then do;\n        put "ERROR: 发现非法年龄 " name= age=;\n        _error_ = 1;               /* 手动置错误标记 */\n        delete;                    /* 丢掉这条观测 */\n    end;\nrun;\n\n/* 宏里用 %if 检查参数 */\n%macro check_age(age=);\n    %if &age < 0 %then %do;\n        %put ERROR: 年龄不能为负：&age;\n    %end;\n    %else %put NOTE: 年龄合法：&age;\n%mend;\n\n%check_age(age=-3)',
    tokens: [
      ['options errors=1', '累计到 1 个错误就终止。默认是 20，小脚本建议设小。'],
      ['_error_ = 1', 'SAS 的自动变量，置 1 表示这条观测有问题。'],
      ['delete', '在 data 步里丢弃当前观测，不写进输出数据集。'],
      ['%if %then %do %end', '宏语言的条件分支，和 data 步的 if 是两套东西。'],
      ['put "ERROR: ..."', '写进日志。以 ERROR: 开头的行会被 SAS 计为错误。']
    ],
    raise: '%put ERROR: 致命问题，终止执行;\n%abort cancel;        /* 立即中止整个作业 */',
    finally: '/* 没有 finally。需要清理就用 %sysfunc 或末尾统一处理 */\nproc datasets lib=work nolist;\n    delete temp1 temp2;    /* 收尾清理临时数据集 */\nquit;',
    trap: 'SAS 的默认行为是「出错继续跑」，而且错误只写进日志，返回值仍然是 0。所以批处理里一定要加 options errors=1 和 %abort，否则跑完看着成功，结果文件其实是残缺的。这是运维层面最常见的事故原因。'
  });

  /* ---------- Tcl ---------- */
  patch('tcl', {
    code: '#!/usr/bin/env tclsh\nputs -nonewline "请输入你的名字："\nflush stdout\ngets stdin name\nputs "你好，$name！"\n\nputs -nonewline "请输入你的年龄："\nflush stdout\ngets stdin ageText\nif {[string is integer -strict $ageText]} then {\n    puts "明年你 [expr {$ageText + 1}] 岁"\n} else {\n    puts stderr "这不是一个数字：$ageText"\n}',
    tokens: [
      ['puts -nonewline "文本"', '输出不加换行。-nonewline 是选项，写在字符串前面。'],
      ['flush stdout', '刷新缓冲区，让提示语立刻显示。'],
      ['gets stdin 变量名', '从标准输入读一行，结果写进这个变量。'],
      ['$name', '取变量值。Tcl 里一切都当字符串处理。'],
      ['[expr { }]', '中括号表示「执行里面的命令，把结果替换到这里」。']
    ],
    read: 'set f [open "data.txt" r]\nwhile {[gets $f line] >= 0} {\n    puts "读到：$line"\n}\nclose $f',
    write: 'set f [open "out.txt" w]\nputs $f "第一行"\nputs $f "第二行"\nclose $f',
    args: 'puts "参数个数：[llength $argv]"\nforeach a $argv {\n    puts "参数：$a"\n}'
  }, {
    code: 'proc 年龄校验 {age} {\n    if {$age < 0} {\n        error "年龄不能为负：$age" "" [list CHECK_AGE $age]\n    }\n    puts "年龄合法：$age"\n}\n\nif {[catch {年龄校验 -3} err opts]} {\n    puts "出错了：$err"\n    puts "错误码：$opts"\n}',
    tokens: [
      ['proc 名字 {参数} { 体 }', '定义函数。参数列表用花括号包住，是变量名列表。'],
      ['error "消息" 信息 错误码', '抛出错误。第三个参数是结构化错误码，catch 的第二返回值能拿到。'],
      ['catch {脚本} 结果变量 选项变量', '执行脚本；返回 0 表示成功、1 表示出错，结果写进变量。'],
      ['$opts', 'catch 的第三个参数，是个字典：-code、-errorinfo、-errorcode 等。'],
      ['{ } 与 " " 的区别', '花括号里不做变量替换，双引号里做。这是 Tcl 最核心的规则。']
    ],
    raise: 'error "自定义错误" "" [list MY_ERROR 细节]',
    finally: 'set f [open "a.txt" w]\ntry {\n    puts $f "x"\n} finally {\n    close $f\n}',
    trap: 'Tcl 的花括号和双引号语义完全不同：{ } 里 $ 不会被替换。新手常写 if {$x > 0} 却误用成 if "$x > 0"，结果字符串比较得出意外结果。另一个坑是 catch 只检查「有没有错」，不看错误类型——真实项目里要读 -errorcode 区分不同错误，否则所有失败都走进同一个分支。'
  });

  /* ---------- Erlang ---------- */
  patch('erlang', {
    code: '-module(hello_io).\n-export([main/0]).\n\nmain() ->\n    io:format("请输入你的名字："),\n    Name = string:trim(io:get_line("")),\n    io:format("你好，~ts！~n", [Name]),\n\n    io:format("请输入你的年龄："),\n    AgeText = string:trim(io:get_line("")),\n    case string:to_integer(AgeText) of\n        {Age, ""} -> io:format("明年你 ~p 岁~n", [Age + 1]);\n        _         -> io:format("这不是一个数字：~ts~n", [AgeText])\n    end.',
    tokens: [
      ['-module(名字).', '声明模块名，必须和文件名一致（hello_io.erl）。'],
      ['-export([main/0]).', '导出 main 函数，/0 表示「参数个数为 0」。'],
      ['io:format("~ts", [X])', '格式化输出。~ts 打印字符串，~p 打印任意项，~n 换行。'],
      ['io:get_line("")', '读一行，返回带换行符的字符串。'],
      ['case ... of 模式 -> 体 end', '模式匹配分支。{Age, ""} 表示「转成功且后面没剩字符」。']
    ],
    read: '{ok, Bin} = file:read_file("data.txt"),\nLines = string:split(binary_to_list(Bin), "\\n", all),\nlists:foreach(fun(L) -> io:format("读到：~ts~n", [L]) end, Lines).',
    write: 'ok = file:write_file("out.txt", unicode:characters_to_binary("第一行\\n第二行\\n")).',
    args: 'main() ->\n    Args = init:get_plain_arguments(),\n    lists:foreach(fun(A) -> io:format("参数：~ts~n", [A]) end, Args).'
  }, {
    code: '-module(checked).\n-export([main/0]).\n\ncheck_age(Age) when Age < 0 ->\n    erlang:error({invalid_age, Age});\ncheck_age(Age) ->\n    io:format("年龄合法：~p~n", [Age]).\n\nmain() ->\n    try\n        check_age(-3)\n    catch\n        error:Reason:Stack ->\n            io:format("出错了：~p~n", [Reason]),\n            io:format("调用栈：~p~n", [Stack])\n    end.',
    tokens: [
      ['erlang:error(原因)', '抛致命错误，Erlang 用「崩溃」来表达不可恢复的失败。'],
      ['throw(值)', '抛出可被 catch 的值，通常用于非局部返回。'],
      ['try ... catch 类:原因:栈 ->', '三段式捕获：错误类（error/exit/throw）、原因、调用栈。'],
      ['when Age < 0', '守卫。模式匹配附加条件，比在函数体里写 if 更地道。'],
      ['_ -> ', '通配分支，匹配剩下所有情况。']
    ],
    raise: 'validate(X) ->\n    case X of\n        N when is_integer(N), N >= 0 -> {ok, N};\n        _ -> {error, {bad_value, X}}\n    end.',
    finally: 'try\n    危险操作()\nafter\n    io:format("清理完成~n")\nend',
    trap: 'Erlang 的哲学是「让它崩，让监督者重启」。所以不要到处 try/catch——那会破坏「快速失败」的模型，还容易把状态搞得半死不活。只在进程边界（gen_server 回调、HTTP 入口）用 try，并且要区分 error（bug）和 throw（正常控制流）。'
  });

  /* ---------- 补全完成标记 ---------- */
  window.__BGN_IO_PATCHED = true;
})();

---
title: 1k行代码操作系统
description: ""
date: 2026-12-16T15:23:09.496Z
draft: false
tags:
  - c
  - 汇编
  - 操作系统
categories:
  - "${folder}"
---

# 1.准备

使用到的系统为ubuntu-server26.04
使用 `apt` 安装所需的包：

```
sudo apt update && sudo apt install -y clang llvm lld qemu-system-riscv32 curl
```

然后下载 OpenSBI（把它理解成是 PC 的 BIOS/UEFI）：

```
curl -LO https://github.com/qemu/qemu/raw/v8.0.4/pc-bios/opensbi-riscv32-generic-fw_dynami
```

# 2.内核

首先是虚拟机的启动脚本`run.sh`和指令

```
#!/bin/bash
set -xue

# QEMU 文件路径
QEMU=qemu-system-riscv32

# 启动 QEMU
$QEMU -machine virt -bios default -nographic -serial mon:stdio --no-reboot
```

> C-a h 打印此帮助
> C-a x 退出模拟器
> C-a s 将磁盘数据保存回文件（如果使用 -snapshot）
> C-a t 切换控制台时间戳
> C-a b 发送中断（magic sysrq）
> C-a c 在控制台和监视器之间切换
> C-a C-a 发送 C-a

由于写的就是操作系统，所以不会有任何玩意帮我们分配内存，所以我们需要手动写个脚本给链接器如何分配脚本

```
# kernel.ld
ENTRY(boot)  //表明到时候程序的入口函数是 boot

SECTIONS {  //这里开始给每个块安排地址，按照.text、.rodata、.data 和 .bss 的顺序放置
    . = 0x80200000;  //基地址

    .text :{    //包含程序的代码的段
        KEEP(*(.text.boot));    //将.text.boot放到这里并且不要丢弃
        *(.text .text.*);   //收集所有目标文件中的 .text 和 .text. 开头的段，放在这里。
    }

    .rodata : ALIGN(4) {    //只读的常量数据。4 字节边界对齐
        *(.rodata .rodata.*);
    }

    .data : ALIGN(4) {  //可读写的数据。4 字节边界对齐
        *(.data .data.*);
    }

    .bss : ALIGN(4) {   //此段包含初始值为零的可读写数据。4 字节边界对齐
        __bss = .;  //记录 .bss 段的起始地址
        *(.bss .bss.* .sbss .sbss.*);
        __bss_end = .;  //记录 .bss 段的结束地址
    }

    . = ALIGN(4);   //4 字节边界对齐
    . += 128 * 1024; /* 128KB */    //后移128kb
    __stack_top = .;    //移完之后就是栈顶了，留个指向
}
```

最小内核实现代码

```c
# kernel.c
typedef unsigned char uint8_t;
typedef unsigned int uint32_t;
typedef uint32_t size_t;

extern char __bss[], __bss_end[], __stack_top[];    //声明外部的定义的变量，这里对应的是上面链接器脚本的三个

void *memset(void *buf, char c, size_t n) { //将一段连续内存中的每个字节都设置成指定的值。
    uint8_t *p = (uint8_t *) buf;
    while (n--)
        *p++ = c;
    return buf;
}

void kernel_main(void) {
    memset(__bss, 0, (size_t) __bss_end - (size_t) __bss);  //.bss 段的所有内存清零。

    for (;;);
}

__attribute__((section(".text.boot")))  //将 boot() 函数放进 .text.boot 段。
__attribute__((naked))  //不要为这个函数生成常规的函数入口和出口代码。
void boot(void) {
    __asm__ __volatile__(
        "mv sp, %[stack_top]\n" // 设置栈指针
        "j kernel_main\n"       // 跳转到内核主函数
        :
        : [stack_top] "r" (__stack_top) // 将栈顶地址作为 %[stack_top] 传递
    );
}

```

然后就可以改脚本运行了

```
#!/bin/bash
set -xue

QEMU=qemu-system-riscv32

# clang 路径和编译器标志
CC=/opt/homebrew/opt/llvm/bin/clang  # Ubuntu 用户：使用 CC=clang
CFLAGS="-std=c11 -O2 -g3 -Wall -Wextra --target=riscv32-unknown-elf -fuse-ld=lld -fno-stack-protector -ffreestanding -nostdlib"

# 构建内核
$CC $CFLAGS -Wl,-Tkernel.ld -Wl,-Map=kernel.map -o kernel.elf \
    kernel.c

# 启动 QEMU
$QEMU -machine virt -bios default -nographic -serial mon:stdio --no-reboot \
    -kernel kernel.elf
```

# 参考

- [**C**: _Operating System in 1,000 Lines_](https://operating-system-in-1000-lines.vercel.app/en/)

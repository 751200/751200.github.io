---
title: 线程安全-CAS
date: 2026-03-12 17:00:00
tags:
  - Java
  - 并发
categories:
  - "${folder}"
---

CAS = Compare And Swap（比较并交换）

是典型的乐观锁

## 它的原子性

CAS操作是CPU的原子指令，所以**不会被线程切换打断**

## java中的CAS

Atomic类都是CAS的实现

## 优点

### 1️⃣ 无锁（性能高）

CAS 是 **非阻塞算法**。

不会像 `synchronized`：

- 线程阻塞
- 线程唤醒
- 上下文切换

所以性能通常更高。

---

### 2️⃣ 不会发生死锁

CAS 没有锁。

自然 **不会死锁**。

---
title: Redis进阶-RDB和AOF机制详解
description: ""
date: 2026-03-15T07:51:22.265Z
draft: true
tags:
    - redis
    - 进阶
    - RDB
    - AOF
categories:
    - redis
---

# 持久化：RDB和AOF机制

## 为什么要持久化
服务器一旦宕机那么Redis里面的数据就会清空，如果直接从数据库恢复数据。
- 一来给数据库带来巨大的压力
- 二来数据库的性能比Redis地
---
title: Collection
date: 2026-03-12 17:00:00
tags:
  - Java
  - Collection
  - 集合
categories:
  - "${folder}"
---

## ArrayList 和LinkedList的区别是什么

###  底层数据结构

● ArrayList 是动态数组的数据结构实现

● LinkedList 是双向链表的数据结构实现

### 操作数据效率

● ArrayList按照下标查询的时间复杂度O(1)【内存是连续的,根据寻址公式】,LinkedList不支持下标查询查找(未知索引):ArrayList需要遍历,链表也需要链表,时间复杂度都是O(n)  
新增和删除  
● ArrayList尾部插入和删除,时间复杂度是O(1);其他部分增删需要挪动数组,时间复杂度是O(n)  
● LinkedList头尾节点增删时间复杂度是O(1),其他都需要遍历链表,时间复杂度是O(n)

### 空间占用

ArrayList底层是数组，内存连续，节省内存  
LinkedList是双向链表，需要存储数据和两个指针，更占用内存

### 线程安全

● ArrayList和LinkedList都不是线程安全的如果需要保证线程安全,有两种方案:

● 在方法内使用,局部变量则是线程安全的

● 使用线程安全的ArrayList和LinkedList

```java
List<Object> syncArrayList = Collections.synchronizedList(new ArrayList<>());
List<Object> syncLinkedList = Collections.synchronizedList(new LinkedList<>());
```

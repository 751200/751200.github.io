---
title: ArrayList
date: 2026-03-12 17:00:00
tags:
- Java
- 反射
- ArrayList
categories:
- Java
- 反射
---
## 变量

```

	//默认的容量大小，这个会赋值给size
    private static final int DEFAULT_CAPACITY = 10;

 	//新建对象时传入的size为0就会用这给elementData赋值
    private static final Object[] EMPTY_ELEMENTDATA = {};
    
    //无参构造用，新对象会先分配空数组而不是10大小的数组
    private static final Object[] DEFAULT_EMPTY_ELEMENTDATA = {}
    
    //数据本体了
    transient Object[] elementData;

	//记录当前大小
    private int size;
```

## 构造函数

### 指定容量ArrayList(int initialCapacity)

指定 initialCapacity>0时就是新建数组，

\=0时就赋值成员变量`EMPTY_ELEMENTDATA`

```java
   	/**
     * Constructs an empty list with the specified initial capacity.
     *
     * @param  initialCapacity  the initial capacity of the list
     * @throws IllegalArgumentException if the specified initial capacity
     *         is negative
     */
     public ArrayList(int initialCapacity) {
        if (initialCapacity > 0) {
        	//指定了大小，新建对应大小的数组
            this.elementData = new Object[initialCapacity];
        } else if (initialCapacity == 0) {
        	//大小为0赋值空数组
            this.elementData = EMPTY_ELEMENTDATA;
        } else {
            throw new IllegalArgumentException("Illegal Capacity: "+
                                               initialCapacity);
        }
    }
```

### 无参ArrayList()

新建的时候是赋值成员变量的默认空数组`DEFAULTCAPACITY_EMPTY_ELEMENTDATA`，

这里是没有设置size的

```
    /**
     * Constructs an empty list with an initial capacity of ten.
     */
    public ArrayList() {
    	//新建的时候是空的
        this.elementData = DEFAULTCAPACITY_EMPTY_ELEMENTDATA;
    }
```

### 从collection对象构建`ArrayList(Collection<? extends E> c)`

```
    /**
     * Constructs a list containing the elements of the specified
     * collection, in the order they are returned by the collection's
     * iterator.
     *
     * @param c the collection whose elements are to be placed into this list
     * @throws NullPointerException if the specified collection is null
     */
    public ArrayList(Collection<? extends E> c) {
        elementData = c.toArray();
        if ((size = elementData.length) != 0) {
            // c.toArray might (incorrectly) not return Object[] (see 6260652)
            if (elementData.getClass() != Object[].class)
                elementData = Arrays.copyOf(elementData, size, Object[].class);
        } else {
            // replace with empty array.
            this.elementData = EMPTY_ELEMENTDATA;
        }
    }
```

## 扩容机制

### 第一次扩容

可以看到默认无参，以及指定大小为0的情况下，虽说赋予的数组不同但都是空数组

最终扩容后为10大小

```
	public boolean add(E e){
		//确保内部容量
		ensureCapacityInternal(size+1)//这里第一次size是0，所以传入参数为1
		elementData[size++] = e;
		return true;
	}

	private void ensureCapacityInternal(int minCapacity){//这里上面传如参数是1
		ensureExplicitCapacity(calculateCapacity(elementData,minCapacity))
	}

	private static int calculateCapacity(Object[] elementData, int minCapacity){
		if(elementData == DEFAULTCAPACITY_EMPTY_ELEMENTDATA){
			return Math.max(DEFAULT_CAPACITY,minCapacity);//(10,1)无参 第一次的时候
		}
		return minCapacity
	}

  private void ensureExplicitCapacity(int minCapacity) {
        modCount++;//用来并发快速失败

        // overflow-conscious code
        if (minCapacity - elementData.length > 0)
            grow(minCapacity);
    }
    
    
    private void grow(int minCapacity) {
        int oldCapacity = elementData.length;
        int newCapacity = oldCapacity + (oldCapacity >> 1);
        
        if (newCapacity - minCapacity < 0)//第一次会进
            newCapacity = minCapacity;
        if (newCapacity - MAX_ARRAY_SIZE > 0)
            newCapacity = hugeCapacity(minCapacity);
            //复制数组到新空间
        elementData = Arrays.copyOf(elementData, newCapacity);
    }

    private static int hugeCapacity(int minCapacity) {
        if (minCapacity < 0) // overflow
            throw new OutOfMemoryError();
        return (minCapacity > MAX_ARRAY_SIZE) ?
            Integer.MAX_VALUE :
            MAX_ARRAY_SIZE;
    }
```

### 第二次扩容（添加11个对象时）

参考上面吧，最终变15

## 数组和List之间的转换

```java
List<String> list = Arrays.asList();

String[] array = list.toArray(new String[list.size()]);
```

### 拷贝

  
● 用Arrays.asList转List后,如果修改了数组内容,list受影响吗

影响，只是吧list对象里面的elementData指向了该数组

  
● List用toArray转数组后,如果修改了List内容,数组受影响吗

不影响

## 快速失败机制

内部变量modCount（记录集合被修改的次数）

expectedModCount 是**迭代器（Iterator）内部特有的一个变量**。它就像是迭代器在开始工作前，给集合的状态拍的一张\*\*“快照”\*\*

当执行某些操作，比如遍历移除的时候会先执行checkForCommodification()方法，最后modCount++

```
final void checkForComodification() {
    // 迭代器开始对比：集合现在的修改次数 vs 我小本本上记的次数
    if (modCount != expectedModCount)
        throw new ConcurrentModificationException(); // 如果对不上，直接罢工报错！
}
```
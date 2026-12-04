---
title: "CS 61A 复盘：高阶函数、闭包与树形递归思维"
description: "梳理 CS 61A 前半程最核心的两个心智模型：环境帧（Environment Diagram）如何解释闭包，以及如何拆解树形递归问题。"
pubDate: 2026-11-28
tags: ["CS61A", "Python", "函数式编程"]
draft: false
---

刚接触 **CS 61A** 时，最容易让人卡壳的往往不是 Python 语法本身，而是**函数作为一等公民**之后带来的作用域与求值模型变化。这篇复盘记录两个高频核心概念。

## 1. 高阶函数与环境帧模型

当一个函数可以作为参数传入、或者作为返回值返回时，理解 **Environment Frame（环境帧）** 比死记语法更重要：

- 每次**调用**函数都会创建一个新的局部帧（Local Frame），其 `parent` 指向该函数**定义时**所在的帧，而不是调用时所在的帧（词法作用域）。
- 这也是**闭包（Closure）**能够记住外层变量的本质原因。

下面是一个经典的高阶函数工厂示例：

```python
from typing import Callable


def make_adder(base: int) -> Callable[[int], int]:
    """返回一个记住 base 状态的新函数。"""
    def adder(delta: int) -> int:
        return base + delta

    return adder


add_ten = make_adder(10)
print(add_ten(5))   # 输出: 15
print(add_ten(23))  # 输出: 33
```

> 关键结论：`make_adder(10)` 返回后，它的局部帧并不会立刻消失，因为返回的 `adder` 函数的父指针依然引用着它。

## 2. 树形递归的「愿望清单」拆解法

遇到**换零钱（Count Partitions）**或**阶梯走法**这类问题时，不要试图在脑海里手动展开整棵递归树，而是坚持两点：

1. **明确 Base Case**：最小边界条件何时返回 `1` 或 `0`？
2. **相信递归假设**：把原问题拆成「选当前元素」与「不选当前元素」两个更小的子问题。

```python
from functools import lru_cache


@lru_cache(maxsize=None)
def count_partitions(n: int, m: int) -> int:
    """使用最大不超过 m 的正整数划分 n 的方案数。"""
    if n == 0:
        return 1
    if n < 0 or m == 0:
        return 0
    # 至少使用一次 m + 完全不使用 m
    return count_partitions(n - m, m) + count_partitions(n, m - 1)


print(count_partitions(6, 4))  # 输出: 9
```

## 3. 递归与记忆化对比

| 维度 | 朴素树形递归 | 记忆化搜索 (`lru_cache`) |
| :--- | :--- | :--- |
| 思维难度 | 极低，贴合数学递推定义 | 几乎一致，仅需补充缓存装饰器 |
| 时间复杂度 | 常呈指数级 `O(2^n)` | 降为状态总数级别 `O(n × m)` |
| 适用场景 | 小规模状态与清晰结构验证 | 存在大量重叠子问题的 DP 前置题 |

## 小结

写递归前先用一句话写清楚函数的**契约（Spec）**——输入什么、保证返回什么，再去写转移分支，调试效率会提高非常多。

---
title: "C++ LeetCode 复盘：滑动窗口通用模板与边界梳理"
description: "总结不定长滑动窗口在 C++ 刷题中的核心不变量、窗口收缩时机，以及字符计数场景的标准模板。"
pubDate: 2026-12-02
tags: ["C++", "LeetCode", "算法"]
draft: false
---

在刷 LeetCode 字符串与子数组题目时，**滑动窗口（Sliding Window）** 是将暴力 `O(n²)` 枚举优化到线性 `O(n)` 的高频利器。刚上手时容易在 `left` 和 `right` 的边界上反复 WA，整理一套固定模板后思路会清晰很多。

## 1. 核心不变量

把窗口定义为一个左闭右闭区间 `[left, right]`（或左闭右开区间，保持全题统一即可）：

1. **右指针 `right` 主动扩张**：每轮循环将 `s[right]` 纳入窗口并更新状态统计。
2. **检查合法性并收缩 `left`**：一旦当前窗口**不再满足条件**（求最长合法子串）或**已经满足条件**（求最短合法子串），用 `while` 循环逐步右移 `left` 维护窗口不变量。
3. **在正确的位置更新答案**：在确保状态稳定后更新最优解。

## 2. C++17 通用代码模板

以「无重复字符的最长子串（LeetCode 3）」为例，使用数组代替哈希表可获得更低的常数开销：

```cpp
#include <algorithm>
#include <array>
#include <string>

class Solution {
public:
    int lengthOfLongestSubstring(const std::string& s) {
        std::array<int, 128> count{};
        int left = 0;
        int best = 0;

        for (int right = 0; right < static_cast<int>(s.size()); ++right) {
            const unsigned char in_char = static_cast<unsigned char>(s[right]);
            ++count[in_char];

            // 当右侧新加入字符导致重复时，持续收缩左边界
            while (count[in_char] > 1) {
                const unsigned char out_char = static_cast<unsigned char>(s[left]);
                --count[out_char];
                ++left;
            }

            // 此时 [left, right] 保证无重复字符
            best = std::max(best, right - left + 1);
        }

        return best;
    }
};
```

> 复杂度分析：每个字符最多进入窗口一次、离开窗口一次，因此总时间复杂度为 `O(n)`，空间复杂度为固定字符集大小 `O(1)`。

## 3. 常见踩坑清单

- **混用 `size_t` 与有符号索引**：`s.size()` 返回无符号类型，做减法前转为 `int` 或使用 `std::ssize(s)`（C++20）可避免无符号下溢。
- **求「最短」与求「最长」搞反 `while` 条件**：
  - 求**最长**合法窗口：`while (窗口不合法)` 时收缩，循环外更新答案。
  - 求**最短**合法窗口：`while (窗口已合法)` 时在循环内先更新答案，再收缩左边界。
- **忘记更新辅助计数器**：例如「最小覆盖子串」中，只有当某个字符计数从达标变为不达标时，才递减 `valid` 种类数。

## 下一步计划

后续继续把「单调队列滑动窗口最大值（LeetCode 239）」和「二分答案 + 滑动窗口检验」补充进这一系列笔记里。

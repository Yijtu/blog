---
title: 用贝叶斯最小期望代价替代实体消歧硬阈值
summary: 过合并的业务代价远高于漏合并，用显式代价矩阵 + matchFloor 红线统一决策 match / create / clarify。
status: shipped
date: 2026-09-22
tags: [Ontology, 贝叶斯, 实体消歧]
relatedWork: dataos
---

传统实体消歧习惯拍一个相似度阈值（比如 `> 0.85` 就合并），但在企业数据里，**把两个不同客户误合并的破坏力远大于暂时新建或追问一次**。

把决策建模成贝叶斯最小期望代价问题后，整个系统瞬间清晰：
- 显式给出 `match / create / clarify` 三类动作的代价矩阵；
- 区分“同指强证据”和“表层模糊相似”，同时保留不可突破的 `matchFloor` 硬红线；
- 处于灰色区间的候选自然落入 `clarify` 交由上下文或人工补证，而非盲目硬合。

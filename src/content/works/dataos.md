---
title: DataOS 企业数据与知识底座
summary: 行业本体包、贝叶斯最小期望代价实体消歧、AND/OR 双时态支撑 DAG 与发布前证据核验。
role: 本体与推理链路研发
period: 2026
year: 2026
category: work
stack: [TypeScript, Ontology, 贝叶斯实体消歧, text2sql, AND/OR DAG, MCP]
featured: true
highlight: 贝叶斯最小期望代价消歧 · AND/OR 双时态 DAG 级联撤回
fromIdea: bayesian-entity-resolution
en:
  title: DataOS — Enterprise Ontology & Bi-Temporal Reasoning Engine
  role: Ontology & Reasoning Engineer
  summary: Modular industry ontology packs, Bayesian min-expected-cost entity resolution with matchFloor guardrails, QueryPlan (text2sql), and bi-temporal AND/OR support DAG with cascading retraction.
  highlight: Bayesian Entity Resolution · Bi-Temporal AND/OR DAG
---

## 解决的问题

面向企业数据分散、业务口径不统一与语义难以复用的痛点，让 Agent 在严格语义约束、可控预算与可核验证据下访问真实业务数据。

## 核心架构与算法

- **行业语义资产分层**：设计可积累、可扩展的本体行业包，彻底解耦行业定义、企业扩展与物理数据映射，配合版本化配置与运行清单冻结隔离 Agent 内核与数据后端。
- **贝叶斯最小期望代价实体消歧**：构建 `NER → 候选召回 → 贝叶斯代价裁决` 流水线，显式建模 `match / create / clarify` 三类期望代价（过合并代价最高），区分同指证据与模糊相似并设置 `matchFloor` 红线；通过 **QueryPlan** 将业务概念编译为后端查询（text2sql）。
- **双时态增量推理与级联撤回**：设计 **AND/OR 支撑 DAG、依赖索引与派生事实物化器**，结合双时态版本与失效围栏，自动处理事实更新、替代依据保留与上游失效后的级联撤回，完整留存推导证据链。
- **受控执行与发布核验**：双运行模式（模板 + 动态 Agent）配合统一网关、预算与检查点；绑定 Claim、证据与草稿版本，发布前自动核验来源时效与推理状态。

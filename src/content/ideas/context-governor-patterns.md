---
title: Swarm 三层上下文治理与隐私隔离
summary: 用相关性过滤 + public/private/subgroup-only 隐私路由 + 跨子群结论裁剪，解决多智能体协作的上下文膨胀。
status: shipped
date: 2026-10-18
tags: [Agent, Swarm, Context Engineering]
relatedWork: agentos
---

多智能体（Swarm）一旦超过 3 个角色并行，最先崩溃的往往不是推理能力，而是**上下文污染**——所有成员的原始日志全塞进共享历史里，Token 爆炸且容易泄露局部隐私。

核心治理思路拆成三层：
1. **相关性过滤**：只注入当前角色职责边界内的上游事实；
2. **隐私分级分发**：显式区分 `public / private / subgroup-only` 三种可见域，点对点投递；
3. **跨子群结论裁剪**：子群内部讨论过程折叠，只向外暴露经过验证的结构化结论。

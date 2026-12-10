---
title: AgentOS 智能体管理与调度基座
summary: 多 SDK 运行时、跨平台 Sandbox 权限审批、Swarm 三层上下文治理与 4.1× 提速评测链路。
role: 核心研发（全栈）
period: 2026.06 — 至今
year: 2026
category: work
stack: [TypeScript, Claude Agent SDK, Pi Agent, Sandbox, Swarm, LLM-Wiki, MCP]
featured: true
highlight: 75 行评测提速 4.1×（30m→7.3m）· 7 类缺陷 100% 阻断
fromIdea: context-governor-patterns
en:
  title: AgentOS — Enterprise Agent Runtime & Workforce Platform
  role: Core Full-Stack Engineer
  summary: Multi-SDK agent harness (Claude / Pi / DeepAgents), cross-platform sandbox & WS HITL approval bridge, Swarm 3-tier ContextGovernor, LLM-Wiki, and 4.1x faster E2E eval pipeline.
  highlight: 4.1x Eval Speedup (30m→7.3m) · 100% Block on 7 Defect Classes
---

## 系统定位

面向业务人员打造开箱即用的企业级 Agent 产品与 24×7 云端 **Agent Workforce** 数字分身平台，全面负责数字分身运行时、沙盒安全、个人/团队 Wiki 知识编译、证据链及评测迭代。

## 核心架构与工程交付

- **多 SDK 运行时抽象**：统一封装 **Claude Agent SDK / Pi Agent / DeepAgents** 的消息协议、工具桥接与并发信号量（防 429 自锁），将角色、知识库与工具接入云端链路，支撑不依赖本地客户端的 24×7 运行。
- **跨平台 Sandbox 与 HITL 审批升级**：接入 Windows Restricted Token / `srt-win` 与 Linux `bwrap/seccomp` 沙盒；设计纯函数拒绝检测器区分沙盒主动拦截与普通 Shell 报错，经 **WebSocket fail-closed 权限桥**触发人工审批升级。
- **Swarm 三层上下文治理（ContextGovernor）**：针对多智能体协作中的上下文膨胀与敏感数据外泄，实现相关性过滤 + `public / private / subgroup-only` 隐私点对点分发 + 跨子群结论摘要裁剪。
- **个人 / 团队 LLM-Wiki 与证据治理**：打通飞书多维表格与 MinIO / WebDAV，以记录与文档级内容指纹识别变更、增量更新索引，贯通知识页、原文快照与来源 URL，修复短词漏召回与引用死链。

## 量化结果

- **评测提速 ~4.1×**：通过 Runtime 复用、并发池调度与基线缓存，单轮 75 行端到端评测从约 **30 分钟**降至 **7.3 分钟**。
- **确定性质量门禁**：六域 DebugTrace（对话/知识/本体/记忆/评测/系统）与阻断框架覆盖 11 类对象 / 16 类关系，**7 类对抗缺陷 100% 阻断**；33 场景 / 45 轮回归中位耗时 **4.96s–6.24s**，145 项测试通过。

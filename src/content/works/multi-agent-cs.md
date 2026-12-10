---
title: 多智能体智能客服系统
summary: LangGraph 9 节点有向图 + 6 个专职 Agent，Checkpointer 画像累积与四维质检。
role: 独立设计与开发
period: 2025
year: 2025
category: opensource
stack: [Python, LangGraph, Chroma RAG, Multi-Agent]
links:
  repo: https://github.com/Yijtu
featured: false
highlight: LangGraph 9 节点有向图 · 6 专职 Agent · 四维质检
en:
  title: Multi-Agent Customer Support System
  role: Solo Developer
  summary: LangGraph 9-node DAG orchestrating 6 specialized agents with Checkpointer profile persistence, Chroma RAG, and 4-dimensional LLM quality inspection.
---

## 架构概览

基于 LangGraph 编排 **9 节点有向图**与 **6 个专职 Agent**（意图路由、技术支持、订单查询、产品咨询、质检、人工接管）：
- **跨轮次画像累积**：借助 Checkpointer 持续维护结构化用户状态与上下文。
- **检索与护栏**：接入 Chroma RAG 知识增强、四层执行中间件与 LLM 四维回答质检，低置信度自动 Hand-off 转人工。

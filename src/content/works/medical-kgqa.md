---
title: 医疗知识图谱智能问答系统
summary: 4.4 万实体 / 30 万关系 Neo4j 医疗图谱，LLM 18 类意图识别 + GraphRAG 多跳子图检索。
role: 独立设计与开发
period: 2025
year: 2025
category: opensource
stack: [Python, Neo4j, GraphRAG, FastAPI, React]
links:
  repo: https://github.com/Yijtu/QASystemOnMedicalKG
featured: true
highlight: 4.4 万实体 / 30 万关系 · 18 类意图 GraphRAG 多跳检索
en:
  title: Medical Knowledge Graph QA System (QASystemOnMedicalKG)
  role: Solo Developer (Open Source)
  summary: Neo4j medical knowledge graph with 44k entities and 300k relations, LLM-driven 18-class intent routing, multi-hop GraphRAG subgraph retrieval, and FastAPI + React web app.
  highlight: 44k Entities / 300k Relations · 18-Intent GraphRAG
---

## 项目亮点

- **知识图谱构建**：通过 Neo4j `UNWIND` 批量写入流水线，从零构建包含 **4.4 万实体、30 万关系**的中文医疗知识图谱。
- **意图驱动多跳子图检索**：结合 LLM 完成 **18 种问句意图**与医疗实体抽取，动态生成 Cypher 多跳子图查询，配合三级降级容错策略保证问答可用性。
- **端到端全栈交付**：FastAPI 异步服务 + React 前端可视化问答界面，完整开源。

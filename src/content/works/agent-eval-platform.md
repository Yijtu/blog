---
title: Agent 自动评估平台
summary: LLM-as-Judge 自动化评测流水线，支持 CSV 批量测试、5 级评分解析与 Next.js 分级报告。
role: 独立设计与开发
period: 2025
year: 2025
category: opensource
stack: [Python, FastAPI, LLM-as-Judge, Next.js]
links:
  repo: https://github.com/Yijtu
featured: false
highlight: LLM-as-Judge 批量评测 · 5 级结构化评分与报告
en:
  title: Automated Agent Evaluation Platform
  role: Solo Developer
  summary: End-to-end LLM-as-Judge evaluation pipeline with CSV batch runs, fault isolation, 5-level rubric parsing, and Next.js color-coded reporting.
---

## 核心能力

面向大模型应用迭代缺少回归抓手的问题，构建端到端自动评测流水线：
- **批量调度与容错**：CSV 测试集导入 → FastAPI 异步并发调度 → 单项失败隔离容错。
- **结构化评审与可视化**：LLM-as-Judge 输出 5 级量化评分与归因理由，通过 Next.js 分级着色报告快速定位坏例。

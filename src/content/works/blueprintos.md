---
title: BlueprintOS 造价本体与 CAD 算量
summary: 电气桥架 / 桥梁专业本体建模、CAD 双线去重语义提取（314 段 / 20 规格组）与公式工具化落地。
role: 专业本体与算法落地
period: 2026
year: 2026
category: work
stack: [TypeScript, Ontology, CAD 解析, 造价建模, 工程量拆分]
featured: true
highlight: CAD 语义提取 314 段 / 20 规格组 · 造价公式工具化落地
en:
  title: BlueprintOS — Construction Cost Ontology & CAD Takeoff
  role: Domain Ontology & Algorithm Engineer
  summary: Electrical tray and bridge domain ontologies, CAD double-line deduplication (314 segments / 20 spec groups), and deterministic cost-formula tooling deployed in production.
  highlight: 314 CAD Segments / 20 Spec Groups · Production Delivery
---

## 解决的问题

建筑造价场景中构件语义口径分散、CAD 图纸解析依赖大量人工识图与重复算量。通过“CAD 语义提取 → 专业本体标准化 → 确定性造价公式工具”打通自动算量链路。

## 工程交付

- **电气桥架与桥梁本体**：系统梳理桥架类型、截面规格、敷设方式与桥梁构件层级语义，建立构件属性到工程量计算规则的显式映射。
- **CAD 语义关联与双线去重**：完成图纸构件信息识别与几何去重（验证涵盖 **314 段 / 20 规格组**），稳定输出结构化构件清单。
- **确定性造价公式工具化**：将复杂算量计算封装为标准化、可复用的工具供 Agent 调用，避免大模型直接心算引入数值幻觉，已在造价软件中实际落地替代部分人工算量环节。

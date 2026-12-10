# AGENTS.md

本项目是站长本人的个人站：想法记录（Ideas）+ 作品集（Works）+ 生活记录（Log）+ 简历（About/CV）。

## 先读
- `ROADMAP.md`：已确定的决策、内容模型、阶段进度。每完成一个阶段，勾选并补充决策记录。

## 约定
- 站长不熟悉前端技术栈：做技术决定时用一两句话解释原因，避免引入不必要的复杂度。
- 风格：极简。少装饰，文字优先，留白充足。
- 语言：界面与内容以中文为主；简历页需要英文版。
- 内容用 Markdown/MDX，放在 `src/content/`，个人信息在 `src/data/profile.ts`，不引入数据库或 CMS，除非站长要求。
- 环境：Windows，Node 24，pnpm 11（`pnpm-workspace.yaml` 使用 `allowBuilds`），Astro 5.18 + TypeScript + MDX。
- 常用命令：`pnpm dev`（开发预览）、`pnpm check`（类型与模板检查）、`pnpm build`（静态构建到 `dist/`）。

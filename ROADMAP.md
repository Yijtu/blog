# 个人站 Roadmap

> 定位：**从想法长到作品，由作品生成简历。**
> 一份内容，三种视角：记录（给自己）、作品集（给同行）、简历（给招聘方/合作方）。

## 已确定的决策

| 项 | 决定 | 备注 |
|---|---|---|
| 位置 | `D:\blog` | |
| 语言 | 中文为主，简历页提供英文版 | |
| 风格 | 极简；首页 **D · 画布** + 内页 **同源瑞士极简纸面排版** | 首页采用 1200×720 三联画缩放 + 瑞士平面动效 + 线框彩蛋；内页单栏专注阅读、支持明暗主题切换 |
| 第一版板块 | 首页+Now、Ideas、Works、Log、About/CV | 全部 |
| 技术栈 | **Astro + TypeScript + Markdown/MDX**（已确认） | 静态极快、原生内容集合、需要时可随时插入 React 组件 |

### 为什么推荐 Astro（给不熟悉前端的你）
- 内容就是 `.md` 文件：写博客 = 新建一个文本文件，不需要后台、数据库。
- 默认输出纯静态 HTML，打开快，免费托管（Vercel / Cloudflare Pages / GitHub Pages）。
- **功能可以往上长**：以后要加交互组件（React/Vue）、接口、搜索、评论、登录，Astro 都支持，不需要推倒重来。
- 内容集合（Content Collections）可以给每类内容定义字段，Idea → Work → 简历的关联靠这个实现。

## 内容模型（草案）

```
src/content/
  ideas/       status: seed | growing | shipped | dropped, tags, date, relatedWork?
  works/       role, period, year, category, stack[], links{demo,repo}, featured(进简历), fromIdea?
  log/         date, summary?, kind: weekly | monthly | note | life, tags
  pages/now.md 最近在做什么（headline 同步到首页 Now 卡片）
src/data/
  profile.ts   名字、首页 6 行介绍、座右铭、联系方式、经历、教育、技能（中英）
```

关联规则：
- Idea 的 `status` 改为 `shipped` 并填 `relatedWork` → 自动链接到作品页。
- Work 的 `featured: true` → 自动出现在简历的"项目经历"中。

## 分阶段计划（每阶段约一个 session）

- [x] **S0 方向与设计探索**：定位、信息架构、技术选型、3 套风格预览 + 参考网站（`design-previews/references.md`）+ D 画布预览
- [x] **S1 脚手架与全站基础版**：Astro 5 + MDX 初始化、内容集合 schema、设计变量、明暗主题、数据驱动的 D 画布首页，以及 `/now`、`/ideas`、`/works`、`/log`、`/about` 全链路初版与示例内容（`astro check` & `astro build` 全通过）
- [x] **S2 内容打磨（真实资料 + 作品/想法联动 + 画布全卡滑动优化）**：已同步陈世杰（Yijtu）真实简历（爱化身科技 / 四川大学数学学院 / 广州 / 1.5 年全栈 AI Agent）、6 篇核心与开源作品（AgentOS / DataOS / BlueprintOS / 医疗 KGQA / 多智能体客服 / 评估平台）、7 篇想法与中英简历页指标重构，并补齐 8 张画布卡片的镜头拉远与大行程字母滑动视差
- [x] **S3 内容与交互精修（Log / Ideas / Works + 首页直达 + ⌘K）**：新增 Works 分类与量化指标高亮、Ideas 标签筛选、Log 52 周红线脉冲条与上下篇导航、画布星群节点与红弦波峰直达详情、全站 `Ctrl+K / ⌘K` 命令面板
- [x] **S4 简历精修（About / CV）**：补齐全部核心作品英文元数据实现 100% 双语对齐（支持 `?lang=en`）、专业 A4 纸面 PDF 打印抬头与防断块排版、本地离线 `Inter Variable` + `JetBrains Mono` 字体打包
- [x] **S5 上线准备与推库**：已完成 Pages CMS 写作/传图配置（`.pages.yml` + `/admin`）、草稿与封面图支持、giscus 评论组件、RSS (`/rss.xml`)、404 页、CI 自动校验工作流（`.github/workflows/ci.yml`），并已推送至公开仓库 `github.com/Yijtu/blog`；在 Vercel / Cloudflare Pages 导入该仓库即可上线
- [x] **S6 子页面 Craft 升级（对标 rauno.me 极致减法）**：全站子页统一顶部空间刻度尺 `SubMinimap` + 上下雾边 `verticalFade`；`/works` & `/ideas` 极致单行生长细线索引；`/log` 全屏巨幅手写红墨画卷；新增 `/craft` 全宽 3 列自由瀑布流交互展厅（8 个可交互工程组件）及首页深墨 `Craft` 卡片
- [ ] **S6+ 扩展（按需）**：
  - 全站搜索（Pagefind）
  - 评论（giscus）
  - 访问统计（Umami / Cloudflare Analytics）
  - 快速记录：手机上发一条 IM 消息 → 自动生成 Idea 草稿（可结合你对 Agent 的兴趣）

## 新 session 怎么接着做
对 agent 说："读一下 `D:\blog\ROADMAP.md` 和 `AGENTS.md`，继续下一个阶段。"

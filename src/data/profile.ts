export interface ExperienceItem {
  year: string;
  period: string;
  zh: { title: string; org: string; summary: string };
  en: { title: string; org: string; summary: string };
}

export interface HighlightMetric {
  label: string;
  value: string;
  zh: string;
  en: string;
}

export interface SkillGroup {
  zhTitle: string;
  enTitle: string;
  items: string[];
}

export const profile = {
  name: '陈世杰',
  handle: 'Yijtu',
  enName: 'Chen Shijie (Yijtu)',
  role: {
    zh: 'AI Agent 工程师（全栈 · 1.5 年）',
    en: 'Full-Stack AI Agent Engineer (1.5 yrs)',
  },
  siteTitle: '陈世杰 (Yijtu) — AI Agent 工程师 · 想法、作品与记录',
  siteDescription:
    '陈世杰 (Yijtu) 个人站 — 广州 AI Agent 全栈工程师（1.5 年经验），专注多 SDK Agent Harness、跨平台 Sandbox 沙盒权限、Swarm 上下文治理、贝叶斯实体消歧与双时态推理。',
  email: '3116009647@qq.com',
  timezone: 'Asia/Shanghai',
  location: { zh: '广东 · 广州', en: 'Guangzhou, China' },

  // 访客评论（giscus，基于 GitHub Discussions）：在 https://giscus.app 获取 repoId 与 categoryId 后填入即可自动启用
  giscus: {
    repo: 'Yijtu/Yijtu.github.io',
    repoId: '',
    category: 'Announcements',
    categoryId: '',
  },

  // 首页第 1 张卡片：纯粹瑞士国际无衬线 6 行主视觉（偶数行缩进）
  heroLines: [
    'Chen Shijie',
    'is an AI Agent',
    'engineer in',
    'Guangzhou',
    'building reliable',
    'AgentOS & DataOS',
  ],

  // 首页第 8 张卡片：亮黄结尾宣言（工程公式）
  motto: ['Agent', '= LLM + Tool + Context', '= LLM + Harness.'],

  // 首页第 7 张卡片四角链接 & 页脚链接
  socials: [
    { label: 'GitHub', href: 'https://github.com/Yijtu', pos: 'tl' as const },
    { label: 'Site', href: 'https://yijtu.github.io', pos: 'tr' as const },
    { label: '广州', href: '/now', pos: 'bl' as const },
    { label: 'CV', href: '/about', pos: 'br' as const },
  ],

  bio: {
    zh: '毕业于四川大学数学学院（统计学 · 人工智能方向），现居广州，1.5 年 AI Agent 全栈工程与科研实践经验。聚焦多 SDK Agent Harness、跨平台沙盒安全与 Swarm 上下文治理（AgentOS）、贝叶斯最小期望代价实体消歧与双时态推理（DataOS），以及建筑造价 CAD 语义算量落地（BlueprintOS）。',
    en: 'B.S. in Statistics (AI Track) from Sichuan University, based in Guangzhou with 1.5 years of full-stack AI Agent engineering and research experience. Focused on multi-SDK Agent Harness, cross-platform sandbox security & Swarm context governance (AgentOS), Bayesian entity resolution & bi-temporal reasoning (DataOS), and CAD ontology delivery (BlueprintOS).',
  },

  // 面向面试官的关键工程指标（精炼直给，不冗余）
  highlights: [
    {
      label: 'Harness & Sandbox',
      value: 'Multi-SDK',
      zh: 'Claude / Pi / DeepAgents 统一抽象 + 跨平台沙盒拦截检测与 WS 审批',
      en: 'Unified Claude / Pi / DeepAgents runtime + cross-platform sandbox & WS HITL approval',
    },
    {
      label: 'Eval Speedup',
      value: '30m → 7.3m',
      zh: '75 行端到端评测提速 ~4.1× + 7 类对抗缺陷 100% 确定性阻断',
      en: '~4.1x speedup on 75-row E2E eval + 100% deterministic block on 7 defect classes',
    },
    {
      label: 'Math & Ontology',
      value: 'Bayes + DAG',
      zh: '贝叶斯最小期望代价消歧 + AND/OR 双时态增量物化与级联撤回',
      en: 'Bayesian min-expected-cost resolution + bi-temporal AND/OR DAG materialization',
    },
    {
      label: 'Domain Delivery',
      value: 'BlueprintOS',
      zh: 'CAD 语义关联与双线去重（314 段 / 20 规格组）+ 造价公式工具化落地',
      en: 'CAD semantic parsing & deduplication (314 segments / 20 spec groups) in production',
    },
  ] satisfies HighlightMetric[],

  // 工作履历与教育背景（按时间倒序）
  experience: [
    {
      year: '2026',
      period: '2026.06 — 至今',
      zh: {
        title: 'AI Agent 工程师（全栈）',
        org: '爱化身科技有限公司 · 广州',
        summary:
          '核心参与企业级智能体基座 AgentOS（多 SDK 运行时、跨平台沙盒权限、Swarm 上下文治理、云端数字分身与评测体系）、数据语义底座 DataOS（贝叶斯实体消歧与双时态推理）及 BlueprintOS 造价软件 CAD 算量研发，支撑造价、交通、制造等行业 POC 落地。',
      },
      en: {
        title: 'AI Agent Engineer (Full-Stack)',
        org: 'Aihuashen Tech · Guangzhou',
        summary:
          'Core engineer across AgentOS (multi-SDK runtime, sandbox permission bridge, Swarm ContextGovernor, LLM-Wiki & eval pipeline), DataOS (Bayesian entity resolution & bi-temporal AND/OR DAG), and BlueprintOS (CAD ontology & automated quantity takeoff).',
      },
    },
    {
      year: '2025',
      period: '2025.07 — 2026.06',
      zh: {
        title: '科研助理',
        org: '四川大学数学学院',
        summary:
          '负责科研项目材料管理、数据统计归档与 Python 脚本自动化提效；同期结合统计学背景系统深耕大模型机制、GraphRAG 与 AI Agent 工程架构。',
      },
      en: {
        title: 'Research Assistant',
        org: 'School of Mathematics, Sichuan University',
        summary:
          'Managed research data pipelines and automated routine reporting in Python while diving deep into LLM internals, GraphRAG, and production Agent engineering.',
      },
    },
    {
      year: '2021',
      period: '2021 — 2025',
      zh: {
        title: '统计学（人工智能方向）· 本科',
        org: '四川大学 · 数学学院',
        summary:
          '主修概率论与数理统计、机器学习、深度学习与时间序列分析，打下扎实的贝叶斯建模与实验对照分析基础。',
      },
      en: {
        title: 'B.S. in Statistics (AI & Data Science)',
        org: 'Sichuan University · School of Mathematics',
        summary:
          'Coursework in probability, mathematical statistics, machine learning, deep learning, and time-series analysis.',
      },
    },
  ] satisfies ExperienceItem[],

  skillGroups: [
    {
      zhTitle: 'Agent 工程 & Harness',
      enTitle: 'Agent Engineering & Harness',
      items: [
        'TypeScript / Python',
        'Claude Agent SDK',
        'Pi Agent / DeepAgents',
        'Sandbox (srt-win / bwrap)',
        'Swarm ContextGovernor',
        'MCP',
        'RAG / LLM-Wiki',
      ],
    },
    {
      zhTitle: '本体建模与增量推理',
      enTitle: 'Ontology & Incremental Reasoning',
      items: [
        'Ontology 行业包',
        '贝叶斯代价实体消歧',
        'QueryPlan (text2sql)',
        'AND/OR 支撑 DAG',
        '双时态增量物化',
        '证据溯源与核验',
      ],
    },
    {
      zhTitle: '模型原理、评测与全栈',
      enTitle: 'LLM Internals, Eval & Full-Stack',
      items: [
        'Transformer / KV Cache',
        'SFT / RL',
        'LLM-as-Judge',
        'A/B 消融 / pass@k',
        'FastAPI / React / Astro',
        'MinIO / WebDAV / Neo4j',
      ],
    },
  ] satisfies SkillGroup[],
};

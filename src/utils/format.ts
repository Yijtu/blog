export const IDEA_STATUS = {
  seed: { label: '萌芽', en: 'Seed', emoji: '🌱' },
  growing: { label: '生长中', en: 'Growing', emoji: '🌿' },
  shipped: { label: '已落地', en: 'Shipped', emoji: '🚀' },
  dropped: { label: '已归档', en: 'Archived', emoji: '○' },
} as const;

export type IdeaStatus = keyof typeof IDEA_STATUS;

export const LOG_KIND = {
  weekly: '周记',
  monthly: '月记',
  note: '随笔',
  life: '生活',
} as const;

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatShortDate(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}.${d}`;
}

export function getWeekOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 1);
  const diff = date.getTime() - start.getTime();
  return Math.min(52, Math.max(1, Math.ceil((diff / 86400000 + start.getDay() + 1) / 7)));
}

import { DigestItem, MindBoundState, QuotePreset } from '../types';

export const DEFAULT_STATE: MindBoundState = {
  guardEnabled: true,
  guardInterval: 30,
  digestEnabled: true,
  digestTime: '20:30',
  includeTags: ['校園動態', '關注創作者', '設計筆記'],
  muteTags: ['高衝突討論', '演算法熱門', '焦慮比較'],
  isolationEnabled: true,
  quietHoursEnabled: true,
  mainDmFilterEnabled: true,
  mainVisibility: 'public',
  altVisibility: 'closeFriends',
  altHideActivityEnabled: true,
  fomoScore: 2,
  replyScore: 3,
  selectedQuote: '「晚上 10 點後不秒回」',
  shareRatio: 'story',
  shareTheme: 'sage',
  snoozedCount: 0,
  completedRests: 0,
};

export const GUARD_INTERVALS: Array<20 | 30 | 45> = [20, 30, 45];

export const DIGEST_TIMES: Array<'08:00' | '12:30' | '20:30'> = [
  '08:00',
  '12:30',
  '20:30',
];

export const QUOTE_PRESETS: QuotePreset[] = [
  {
    id: 'night',
    label: '晚上 10 點後不秒回',
    quote: '「晚上 10 點後不秒回」',
    subtitle: '把時間留給休息與真實生活，明天精神飽滿再好好回覆你。',
  },
  {
    id: 'weekend',
    label: '週末保留離線時間',
    quote: '「週末保留 4 小時離線」',
    subtitle: '週六午後暫時離開螢幕，散步、閱讀，讓思緒慢慢沉澱。',
  },
  {
    id: 'alt',
    label: '小帳只分享給摯友',
    quote: '「小帳只分享給摯友」',
    subtitle: '保留一處不必經營形象的空間，只接住最真實的日常心情。',
  },
];

export const DIGEST_ITEMS: DigestItem[] = [
  {
    id: 'campus-library',
    category: '校園動態',
    time: '18:10',
    title: '學聯會圖書館延長開放至 23:00 公告',
    summary: '期末週期間開放二樓自習室，無需提前預約。',
    keywords: ['校園動態', '圖書館', '期末週', '自習室'],
  },
  {
    id: 'creator-workshop',
    category: '關注創作者',
    time: '15:40',
    title: '週末插畫工作坊：用色鉛筆畫出日常小物',
    summary: '已略過留言區爭論，僅保留活動時間與報名連結。',
    keywords: ['關注創作者', '插畫', '色鉛筆', '設計筆記'],
  },
  {
    id: 'design-notes',
    category: '設計筆記',
    time: '11:25',
    title: '減少通知干擾的三個介面設計原則',
    summary: '整理自關注專欄：以批次摘要取代即時紅點，降低注意力碎裂。',
    keywords: ['設計筆記', '通知', '介面', '專注'],
  },
];

export const USER_PROFILE = {
  initial: '林',
  mainHandle: '@lin_momo',
  altHandle: '@momo_diary',
  closeFriendsCount: 6,
  tagline: '小帳不是逃避，而是防衛陣地',
};

import React from 'react';
import { ChevronRight, Clock, Filter, IdCard, Lock } from 'lucide-react';
import { GUARD_INTERVALS } from '../data/initialData';
import { GuardInterval, MindBoundState, TabId } from '../types';
import { ToggleSwitch } from './ToggleSwitch';

interface WellbeingHomeProps {
  state: MindBoundState;
  onToggleGuard: (enabled: boolean) => void;
  onSelectInterval: (interval: GuardInterval) => void;
  onOpenBreakReminder: () => void;
  onNavigateTab: (tab: TabId) => void;
}

export const WellbeingHome: React.FC<WellbeingHomeProps> = ({
  state,
  onToggleGuard,
  onSelectInterval,
  onOpenBreakReminder,
  onNavigateTab,
}) => {
  const quoteSummary = state.selectedQuote.replace(/[「」]/g, '');

  return (
    <div className="flex flex-col gap-gutter-xl animate-view-fade">
      {/* Page Intro */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
          今日防護總覽
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          為自己保留不被演算法打擾的節奏。
        </p>
      </section>

      {/* Main Content */}
      <div className="flex flex-col gap-gutter-xl">
        <div className="w-full flex flex-col gap-gutter-xl">
          {/* Glanceable Metrics Grid */}
          <section className="grid grid-cols-2 gap-gutter-md items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  今日社群瀏覽
                </span>
                <Clock
                  className="w-[18px] h-[18px] text-light-primary shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-headline-lg text-light-on-surface tabular-nums">
                  42
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  分鐘
                </span>
              </div>
              <p className="font-label text-label-sm text-light-primary tabular-nums">
                較昨日減少 18 分
              </p>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  已過濾高刺激
                </span>
                <Filter
                  className="w-[18px] h-[18px] text-light-primary shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-headline-lg text-light-on-surface tabular-nums">
                  {11 + state.muteTags.length}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  則貼文
                </span>
              </div>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                僅保留關注摘要
              </p>
            </article>
          </section>

          {/* Background Scroll Guard Card */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
            <header className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface">
                  跨 App 連續瀏覽守護
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  滑動 IG 或 YouTube 達設定時間時，顯示溫和停頓提醒。
                </p>
              </div>
              <ToggleSwitch
                id="guardToggleBtn"
                checked={state.guardEnabled}
                onChange={onToggleGuard}
                ariaLabel="跨 App 連續瀏覽守護"
              />
            </header>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                提醒間隔設定
              </span>
              <div
                className="flex flex-wrap items-center gap-gutter-sm"
                role="group"
                aria-label="提醒間隔"
              >
                {GUARD_INTERVALS.map((minutes) => {
                  const isSelected = state.guardInterval === minutes;
                  return (
                    <button
                      key={minutes}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelectInterval(minutes)}
                      className={`px-3.5 py-2 min-h-[38px] rounded-full font-label text-label-sm tabular-nums transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                        isSelected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-variant/70 hover:text-light-on-surface'
                      }`}
                    >
                      {minutes} 分鐘
                    </button>
                  );
                })}
              </div>
            </div>

            <footer className="pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {state.guardEnabled
                  ? `目前設定：每 ${state.guardInterval} 分鐘提醒`
                  : '已暫停連續瀏覽提醒'}
              </span>
              <button
                type="button"
                onClick={onOpenBreakReminder}
                className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm transition-colors duration-150 ease-out hover:bg-light-surface-variant cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                預覽提醒畫面
              </button>
            </footer>
          </article>
        </div>

        {/* Quick Module Links */}
        <section className="w-full flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-light-on-surface">
            防護模組
          </h2>

          <button
            type="button"
            onClick={() => onNavigateTab('digest')}
            className="w-full text-left bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-150 ease-out hover:bg-light-surface-variant cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <div className="flex items-center gap-gutter-md min-w-0">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                <Filter className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface truncate">
                  每日動態摘要與過濾
                </h3>
                <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums truncate">
                  {state.digestEnabled
                    ? `${state.digestTime} 定時推播`
                    : '定時推播已暫停'}{' '}
                  · 已屏蔽 {state.muteTags.length} 項關鍵字
                </p>
              </div>
            </div>
            <ChevronRight
              className="w-5 h-5 text-light-on-surface-variant shrink-0"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('boundary')}
            className="w-full text-left bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-150 ease-out hover:bg-light-surface-variant cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <div className="flex items-center gap-gutter-md min-w-0">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                <Lock className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface truncate">
                  大小帳隱私界線
                </h3>
                <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                  {state.isolationEnabled
                    ? '主小帳關聯隔離已開啟'
                    : '主小帳關聯隔離已暫停'}
                </p>
              </div>
            </div>
            <ChevronRight
              className="w-5 h-5 text-light-on-surface-variant shrink-0"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('declaration')}
            className="w-full text-left bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-150 ease-out hover:bg-light-surface-variant cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <div className="flex items-center gap-gutter-md min-w-0">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                <IdCard className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface truncate">
                  壓力檢測與社群邊界卡
                </h3>
                <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums truncate">
                  目前宣告：{quoteSummary}
                </p>
              </div>
            </div>
            <ChevronRight
              className="w-5 h-5 text-light-on-surface-variant shrink-0"
              aria-hidden="true"
            />
          </button>

          {(state.completedRests > 0 || state.snoozedCount > 0) && (
            <p className="px-1 font-label text-label-sm text-light-on-surface-variant tabular-nums">
              已記錄完成休息 {state.completedRests} 次 · 延後提醒 {state.snoozedCount} 次
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

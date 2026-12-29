import React from 'react';
import { Share2 } from 'lucide-react';
import { QUOTE_PRESETS, USER_PROFILE } from '../data/initialData';
import { MindBoundState } from '../types';

interface BoundaryCardProps {
  state: MindBoundState;
  onChangeFomo: (score: number) => void;
  onChangeReply: (score: number) => void;
  onSelectQuote: (quote: string) => void;
  onOpenShare: () => void;
}

export const BoundaryCard: React.FC<BoundaryCardProps> = ({
  state,
  onChangeFomo,
  onChangeReply,
  onSelectQuote,
  onOpenShare,
}) => {
  const totalScore = state.fomoScore + state.replyScore;

  const stressState =
    totalScore >= 8
      ? {
          label: '負荷偏高 · 建議開啟夜間界線',
          className:
            'bg-light-tertiary-container text-light-on-tertiary-container',
        }
      : totalScore >= 5
        ? {
            label: '輕度負荷 · 適合設定休息提醒',
            className:
              'bg-light-secondary-container text-light-on-secondary-container',
          }
        : {
            label: '狀態平穩',
            className:
              'bg-light-secondary-container text-light-on-secondary-container',
          };

  const activePreset =
    QUOTE_PRESETS.find((preset) => preset.quote === state.selectedQuote) ??
    QUOTE_PRESETS[0];

  return (
    <div className="flex flex-col gap-gutter-xl animate-view-fade">
      {/* Page Intro */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
          壓力檢測與邊界宣告
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          覺察自己的社群負荷，溫和地向朋友表達你的互動界線。
        </p>
      </section>

      <div className="flex flex-col gap-gutter-xl">
        {/* Quick Stress Check */}
        <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-light-on-surface shrink-0">
              今日壓力檢測
            </h2>
            <span
              className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${stressState.className}`}
            >
              {stressState.label}
            </span>
          </header>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="fomoRange"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  錯失恐懼 (FOMO) 感受
                </label>
                <span className="font-mono text-label-sm text-light-on-surface tabular-nums">
                  {state.fomoScore} / 5
                </span>
              </div>
              <input
                id="fomoRange"
                type="range"
                min={1}
                max={5}
                step={1}
                value={state.fomoScore}
                onChange={(e) => onChangeFomo(Number(e.target.value))}
                className="mindbound-slider w-full cursor-pointer"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="replyRange"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  即時秒回訊息壓力
                </label>
                <span className="font-mono text-label-sm text-light-on-surface tabular-nums">
                  {state.replyScore} / 5
                </span>
              </div>
              <input
                id="replyRange"
                type="range"
                min={1}
                max={5}
                step={1}
                value={state.replyScore}
                onChange={(e) => onChangeReply(Number(e.target.value))}
                className="mindbound-slider w-full cursor-pointer"
              />
            </div>
          </div>

          <p className="pt-gutter-md border-t border-light-outline-variant font-label text-label-sm text-light-on-surface-variant leading-relaxed">
            綜合負荷指數：<span className="font-mono tabular-nums text-light-on-surface">{totalScore} / 10</span>
            {totalScore >= 8
              ? ' — 建議今晚開啟夜間安靜防護，先將手機放置臥室外。'
              : totalScore >= 5
                ? ' — 可以選一張合適的邊界卡，讓身邊的人理解你的步調。'
                : ' — 你目前維持著舒服的數位互動節奏。'}
          </p>
        </article>

        {/* Boundary Declaration Card Preview */}
        <section className="w-full flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-light-on-surface">
            我的社群邊界宣告卡
          </h2>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
            <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
              <span className="font-headline text-headline-md">
                {USER_PROFILE.initial}
              </span>
            </div>

            <div className="w-full flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary">
                MindBound 數位邊界宣言
              </span>
              <p className="w-full font-display text-display-lg-mobile text-light-on-surface text-balance">
                {state.selectedQuote}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-md mx-auto">
                {activePreset.subtitle}
              </p>
            </div>

            <div
              className="w-full flex flex-wrap justify-center gap-gutter-sm pt-gutter-md border-t border-light-outline-variant"
              role="group"
              aria-label="選擇宣言內容"
            >
              {QUOTE_PRESETS.map((preset) => {
                const isSelected = state.selectedQuote === preset.quote;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectQuote(preset.quote)}
                    className={`px-3 py-1.5 min-h-[34px] rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-variant/70 hover:text-light-on-surface'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <footer className="w-full flex flex-col gap-gutter-sm pt-1">
              <button
                type="button"
                onClick={onOpenShare}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-primary-container cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Share2 className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>產生並分享邊界卡</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </div>
  );
};

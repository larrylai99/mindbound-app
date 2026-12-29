import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { DIGEST_ITEMS, DIGEST_TIMES } from '../data/initialData';
import { DigestTime, MindBoundState } from '../types';
import { ToggleSwitch } from './ToggleSwitch';

interface FeedFilterProps {
  state: MindBoundState;
  onToggleDigest: (enabled: boolean) => void;
  onSelectDigestTime: (time: DigestTime) => void;
  onAddMuteTag: (tag: string) => boolean;
  onRemoveMuteTag: (tag: string) => void;
  onAddIncludeTag: (tag: string) => boolean;
  onRemoveIncludeTag: (tag: string) => void;
}

export const FeedFilter: React.FC<FeedFilterProps> = ({
  state,
  onToggleDigest,
  onSelectDigestTime,
  onAddMuteTag,
  onRemoveMuteTag,
  onAddIncludeTag,
  onRemoveIncludeTag,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [mode, setMode] = useState<'mute' | 'include'>('mute');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const added =
      mode === 'mute' ? onAddMuteTag(trimmed) : onAddIncludeTag(trimmed);
    if (added) {
      setFeedback(
        mode === 'mute'
          ? `已新增屏蔽關鍵字「${trimmed}」`
          : `已新增關注主題「${trimmed}」`,
      );
      setInputValue('');
    } else {
      setFeedback(`「${trimmed}」已在清單中`);
    }
  };

  const filteredDigest = useMemo(() => {
    return DIGEST_ITEMS.filter((item) => {
      const searchable = `${item.category} ${item.title} ${item.summary} ${item.keywords.join(' ')}`.toLowerCase();
      const isMuted = state.muteTags.some((tag) =>
        searchable.includes(tag.toLowerCase()),
      );
      if (isMuted) return false;
      if (state.includeTags.length === 0) return true;
      return state.includeTags.some((tag) =>
        searchable.includes(tag.toLowerCase()),
      );
    }).slice(0, 3);
  }, [state.includeTags, state.muteTags]);

  return (
    <div className="flex flex-col gap-gutter-xl animate-view-fade">
      {/* Page Intro */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
          每日動態摘要與過濾
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          把主動權拿回來，只在固定時段接收真正關心的訊息。
        </p>
      </section>

      <div className="flex flex-col gap-gutter-xl">
        <div className="w-full flex flex-col gap-gutter-xl">
          {/* Scheduled Digest Card */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  定時摘要推播
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  集中整理今日關注更新，減少零碎滑手機
                </span>
              </div>
              <ToggleSwitch
                id="digestToggleBtn"
                checked={state.digestEnabled}
                onChange={onToggleDigest}
                ariaLabel="定時摘要推播"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                推播時段
              </span>
              <div
                className="flex items-center gap-gutter-sm"
                role="group"
                aria-label="推播時段"
              >
                {DIGEST_TIMES.map((time) => {
                  const isSelected = state.digestTime === time;
                  return (
                    <button
                      key={time}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelectDigestTime(time)}
                      className={`px-3 py-1.5 min-h-[34px] rounded-full font-mono text-mono-md tabular-nums transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                        isSelected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-variant/70 hover:text-light-on-surface'
                      }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>
          </article>

          {/* Keyword Filtering Rules */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
            <header className="flex flex-col gap-1">
              <h2 className="font-title text-title-md text-light-on-surface">
                關鍵字過濾條件
              </h2>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                自訂想看與屏蔽的主題，降低演算法高刺激轟炸。
              </p>
            </header>

            {/* Include Tags */}
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary">
                + 想看主題
              </span>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {state.includeTags.length === 0 ? (
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    目前顯示所有未屏蔽的主題動態
                  </span>
                ) : (
                  state.includeTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 pl-3 pr-1.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        aria-label={`移除 ${tag}`}
                        onClick={() => onRemoveIncludeTag(tag)}
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-light-surface-variant transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Mute Tags */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <span className="font-label text-label-sm text-light-tertiary">
                - 屏蔽關鍵字
              </span>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {state.muteTags.length === 0 ? (
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    尚未設定屏蔽關鍵字
                  </span>
                ) : (
                  state.muteTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 pl-3 pr-1.5 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        aria-label={`移除 ${tag}`}
                        onClick={() => onRemoveMuteTag(tag)}
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-light-error-container transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Add Keyword Row */}
            <div className="flex flex-col gap-2 pt-gutter-xs">
              <div className="flex items-center gap-3 text-label-sm font-label">
                <button
                  type="button"
                  onClick={() => {
                    setMode('mute');
                    setFeedback(null);
                  }}
                  className={`cursor-pointer pb-0.5 border-b-2 transition-colors ${
                    mode === 'mute'
                      ? 'border-light-tertiary text-light-tertiary'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  新增屏蔽
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('include');
                    setFeedback(null);
                  }}
                  className={`cursor-pointer pb-0.5 border-b-2 transition-colors ${
                    mode === 'include'
                      ? 'border-light-primary text-light-primary'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  新增想看
                </button>
              </div>
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-gutter-sm"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder={
                    mode === 'mute'
                      ? '輸入屏蔽關鍵字...'
                      : '輸入想看的主題...'
                  }
                  aria-label={
                    mode === 'mute' ? '新增屏蔽關鍵字' : '新增想看主題'
                  }
                  className="flex-1 min-w-0 rounded-full border border-light-outline-variant bg-light-surface-container-low px-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2 min-h-[40px] rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  {mode === 'mute' ? '新增屏蔽' : '新增主題'}
                </button>
              </form>
              {feedback && (
                <p className="font-label text-label-sm text-light-primary px-1">
                  {feedback}
                </p>
              )}
            </div>
          </article>
        </div>

        {/* Today's Calm Digest Preview */}
        <section className="w-full flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">
              今日精選摘要
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              共 {filteredDigest.length} 則
            </span>
          </div>

          {filteredDigest.length === 0 ? (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col gap-1.5">
              <p className="font-title text-title-md text-light-on-surface">
                目前沒有符合條件的摘要
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                你可以調整想看主題或移除部分屏蔽關鍵字。
              </p>
            </div>
          ) : (
            filteredDigest.map((item) => (
              <article
                key={item.id}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary">
                    {item.category}
                  </span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    {item.time}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface leading-snug">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.summary}
                </p>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
};

import React from 'react';
import { Globe, Lock, ShieldCheck } from 'lucide-react';
import { USER_PROFILE } from '../data/initialData';
import {
  AltAccountVisibility,
  MainAccountVisibility,
  MindBoundState,
} from '../types';
import { ToggleSwitch } from './ToggleSwitch';

interface AccountBoundaryProps {
  state: MindBoundState;
  onToggleIsolation: (enabled: boolean) => void;
  onToggleQuietHours: (enabled: boolean) => void;
  onToggleMainDmFilter: (enabled: boolean) => void;
  onChangeMainVisibility: (visibility: MainAccountVisibility) => void;
  onChangeAltVisibility: (visibility: AltAccountVisibility) => void;
  onToggleAltHideActivity: (enabled: boolean) => void;
}

export const AccountBoundary: React.FC<AccountBoundaryProps> = ({
  state,
  onToggleIsolation,
  onToggleQuietHours,
  onToggleMainDmFilter,
  onChangeMainVisibility,
  onChangeAltVisibility,
  onToggleAltHideActivity,
}) => {
  return (
    <div className="flex flex-col gap-gutter-xl animate-view-fade">
      {/* Page Intro */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
          大小帳隱私界線
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          小帳不是逃避，而是你的心理安全防衛陣地。
        </p>
      </section>

      {/* Isolation Master Switch */}
      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-lg">
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-light-on-surface">
              主小帳關聯隔離
            </span>
            <span
              id="iso-desc"
              className="font-label text-label-sm text-light-on-surface-variant leading-relaxed"
            >
              關閉共同好友推薦、通訊錄同步與跨帳號追蹤。
            </span>
          </div>
          <ToggleSwitch
            id="isoToggleBtn"
            checked={state.isolationEnabled}
            onChange={onToggleIsolation}
            ariaLabel="主小帳關聯隔離"
            ariaDescribedBy="iso-desc"
          />
        </div>

        {state.isolationEnabled ? (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container self-start">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm">
              已建立獨立安全防衛圈
            </span>
          </div>
        ) : (
          <p className="font-label text-label-sm text-light-tertiary">
            已暫停隔離保護，建議保持開啟以避免演算法關聯。
          </p>
        )}
      </article>

      {/* Account Cards */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-title text-title-md text-light-on-surface">
          帳號角色與可見度
        </h2>

        {/* Public Main Account */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
          <header className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant shrink-0">
                <Globe className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <h3 className="font-title text-title-md text-light-on-surface">
                  公開主帳
                </h3>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  {USER_PROFILE.mainHandle}
                </span>
              </div>
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant bg-light-surface-container-low px-3 py-1 rounded-full whitespace-nowrap">
              社交與公開動態
            </span>
          </header>

          <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              帳號可見度
            </span>
            <div
              className="flex items-center gap-1 p-0.5 rounded-full bg-light-surface-container-low"
              role="group"
              aria-label="公開主帳可見度"
            >
              <button
                type="button"
                aria-pressed={state.mainVisibility === 'public'}
                onClick={() => onChangeMainVisibility('public')}
                className={`px-2.5 py-1 rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  state.mainVisibility === 'public'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                公開
              </button>
              <button
                type="button"
                aria-pressed={state.mainVisibility === 'followers'}
                onClick={() => onChangeMainVisibility('followers')}
                className={`px-2.5 py-1 rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  state.mainVisibility === 'followers'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                僅粉絲
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              陌生私訊過濾
            </span>
            <div className="flex items-center gap-2.5">
              <span
                className={`font-label text-label-sm ${
                  state.mainDmFilterEnabled
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {state.mainDmFilterEnabled ? '已開啟' : '已關閉'}
              </span>
              <ToggleSwitch
                id="mainDmFilterBtn"
                checked={state.mainDmFilterEnabled}
                onChange={onToggleMainDmFilter}
                ariaLabel="陌生私訊過濾"
              />
            </div>
          </div>
        </article>

        {/* Private Alt Account */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
          <header className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                <Lock className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <h3 className="font-title text-title-md text-light-on-surface">
                  私密小帳
                </h3>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  {USER_PROFILE.altHandle}
                </span>
              </div>
            </div>
            <span className="font-label text-label-sm text-light-on-secondary-container bg-light-secondary-container px-3 py-1 rounded-full whitespace-nowrap">
              情緒調節與樹洞
            </span>
          </header>

          <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              可見名單
            </span>
            <div
              className="flex items-center gap-1 p-0.5 rounded-full bg-light-surface-container-low"
              role="group"
              aria-label="私密小帳可見名單"
            >
              <button
                type="button"
                aria-pressed={state.altVisibility === 'closeFriends'}
                onClick={() => onChangeAltVisibility('closeFriends')}
                className={`px-2.5 py-1 rounded-full font-label text-label-sm tabular-nums transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  state.altVisibility === 'closeFriends'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                摯友 {USER_PROFILE.closeFriendsCount} 人
              </button>
              <button
                type="button"
                aria-pressed={state.altVisibility === 'onlyMe'}
                onClick={() => onChangeAltVisibility('onlyMe')}
                className={`px-2.5 py-1 rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  state.altVisibility === 'onlyMe'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                僅自己
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              隱藏按讚數與上線狀態
            </span>
            <div className="flex items-center gap-2.5">
              <span
                className={`font-label text-label-sm ${
                  state.altHideActivityEnabled
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {state.altHideActivityEnabled ? '已套用' : '未套用'}
              </span>
              <ToggleSwitch
                id="altHideActivityBtn"
                checked={state.altHideActivityEnabled}
                onChange={onToggleAltHideActivity}
                ariaLabel="隱藏按讚數與上線狀態"
              />
            </div>
          </div>
        </article>
      </section>

      {/* Quiet Hours */}
      <article className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-0.5">
          <span className="font-title text-title-md text-light-on-surface">
            夜間安靜防護
          </span>
          <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
            22:00 – 07:00 自動隱藏已讀狀態
          </span>
        </div>
        <ToggleSwitch
          id="quietToggleBtn"
          checked={state.quietHoursEnabled}
          onChange={onToggleQuietHours}
          ariaLabel="夜間安靜防護"
        />
      </article>
    </div>
  );
};

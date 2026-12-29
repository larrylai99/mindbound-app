import React, { useEffect, useState } from 'react';
import { Bell, Leaf, Shield, X } from 'lucide-react';

interface BreakReminderModalProps {
  minutes: number;
  onClose: () => void;
  onCompleteRest: () => void;
  onSnooze: () => void;
}

const REST_DURATION_SECONDS = 180;

export const BreakReminderModal: React.FC<BreakReminderModalProps> = ({
  minutes,
  onClose,
  onCompleteRest,
  onSnooze,
}) => {
  const [isResting, setIsResting] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(
    REST_DURATION_SECONDS,
  );
  const [snoozed, setSnoozed] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!isResting || completed) return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setCompleted(true);
          onCompleteRest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isResting, completed, onCompleteRest]);

  const handleStartRest = () => {
    setSnoozed(false);
    setCompleted(false);
    setRemainingSeconds(REST_DURATION_SECONDS);
    setIsResting(true);
  };

  const handleSnooze = () => {
    setIsResting(false);
    setCompleted(false);
    setSnoozed(true);
    onSnooze();
  };

  const formattedTime = `${String(Math.floor(remainingSeconds / 60)).padStart(
    2,
    '0',
  )}:${String(remainingSeconds % 60).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 bg-light-surface-container-low sm:bg-light-surface-container flex justify-center overflow-hidden">
      <div className="relative w-full max-w-md mx-auto min-h-screen bg-light-surface-container-low flex flex-col overflow-hidden sm:border-x sm:border-light-outline-variant">
        {/* Simplified Dimmed Background App Context (IG / Social Feed Simulation) */}
        <div
          aria-hidden="true"
          className="flex-1 w-full flex flex-col opacity-40 pointer-events-none select-none bg-light-surface-container-low"
        >
          <div className="px-page-margin py-gutter-lg border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-lowest">
            <span className="font-title text-title-md text-light-on-surface">
              社群動態
            </span>
            <Bell className="w-5 h-5 text-light-on-surface-variant" />
          </div>
          <div className="px-page-margin py-gutter-lg flex items-center gap-gutter-md border-b border-light-outline-variant">
            <div className="w-12 h-12 rounded-full bg-light-surface-container-high" />
            <div className="w-12 h-12 rounded-full bg-light-surface-container-high" />
            <div className="w-12 h-12 rounded-full bg-light-surface-container-high" />
            <div className="w-12 h-12 rounded-full bg-light-surface-container-high" />
          </div>
          <div className="p-page-margin flex flex-col gap-gutter-lg">
            <div className="h-56 rounded-xl bg-light-surface-container-high" />
            <div className="h-4 w-2/3 rounded-full bg-light-surface-container-high" />
            <div className="h-4 w-1/2 rounded-full bg-light-surface-container-high" />
            <div className="h-44 rounded-xl bg-light-surface-container-high" />
          </div>
        </div>

        {/* Scrim + Centered Floating Modal Overlay */}
        <div
          className="absolute inset-0 z-10 bg-light-on-surface/45 backdrop-blur-[2px] flex items-center justify-center p-page-margin"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="breakTitle"
          className="w-full max-w-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg animate-modal-enter"
        >
          {/* Top Pill + Close */}
          <header className="flex items-center justify-between gap-gutter-md">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              <Shield className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>背景偵測提醒</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="返回防護總覽"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </header>

          {/* Main Message or Active Rest Countdown */}
          {!isResting ? (
            <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-sm">
              <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
                <Leaf className="w-8 h-8" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h1
                  id="breakTitle"
                  className="font-headline text-headline-lg text-light-on-surface tabular-nums text-balance"
                >
                  已連續瀏覽 {minutes} 分鐘
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  讓眼睛離開螢幕休息 3 分鐘，喝口水或看看遠方，把專注留給自己。
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-md">
              <div className="w-24 h-24 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
                <span className="font-mono text-headline-md tabular-nums">
                  {formattedTime}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2
                  id="breakTitle"
                  className="font-title text-title-md text-light-on-surface"
                >
                  {completed ? '已完成 3 分鐘護眼休息' : '正在進行 3 分鐘護眼休息'}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {completed
                    ? '感覺好些了嗎？準備好隨時回到日常步調。'
                    : '深呼吸，放鬆肩膀與雙眼。'}
                </p>
              </div>
            </div>
          )}

          {/* Actions */}
          <footer className="flex flex-col gap-gutter-sm">
            {completed ? (
              <button
                type="button"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                返回防護總覽
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={isResting}
                  onClick={handleStartRest}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isResting
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-light-primary-container cursor-pointer'
                  }`}
                >
                  {isResting ? '休息計時中...' : '先休息一下（3 分鐘）'}
                </button>

                <button
                  type="button"
                  onClick={handleSnooze}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg transition-colors duration-150 hover:bg-light-surface-variant cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  稍後 10 分鐘再提醒
                </button>
              </>
            )}

            {snoozed && (
              <p className="text-center font-label text-label-sm text-light-primary pt-1">
                已延後 10 分鐘提醒，記得適時放下手機。
              </p>
            )}
          </footer>
        </section>
        </div>
      </div>
    </div>
  );
};

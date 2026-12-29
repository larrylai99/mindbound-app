import React, { useState } from 'react';
import {
  ArrowLeft,
  ImagePlus,
  Link2,
  MessageCircle,
  Shield,
} from 'lucide-react';
import { QUOTE_PRESETS, USER_PROFILE } from '../data/initialData';
import { CardRatio, CardTheme } from '../types';

interface BoundaryShareViewProps {
  quote: string;
  ratio: CardRatio;
  theme: CardTheme;
  onChangeRatio: (ratio: CardRatio) => void;
  onChangeTheme: (theme: CardTheme) => void;
  onBack: () => void;
}

function drawBoundaryCardCanvas(
  quote: string,
  subtitle: string,
  ratio: CardRatio,
  theme: CardTheme,
): HTMLCanvasElement {
  const width = 1080;
  const height = ratio === 'story' ? 1920 : 1080;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const isSage = theme === 'sage';
  const bg = isSage ? '#C8E6D9' : '#FFFFFF';
  const textColor = isSage ? '#1B352C' : '#181C1B';
  const primary = '#005541';
  const divider = '#BEC9C3';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = divider;
  ctx.lineWidth = 3;
  const pad = 64;
  const radius = 48;
  ctx.beginPath();
  ctx.roundRect(pad, pad, width - pad * 2, height - pad * 2, radius);
  ctx.stroke();

  const badgeW = 340;
  const badgeH = 68;
  const badgeX = (width - badgeW) / 2;
  const badgeY = ratio === 'story' ? 220 : 130;
  ctx.fillStyle = isSage ? '#FFFFFF' : '#F1F4F1';
  ctx.beginPath();
  ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 999);
  ctx.fill();

  ctx.fillStyle = primary;
  ctx.font = '600 28px "Instrument Sans", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MindBound 數位邊界', width / 2, badgeY + badgeH / 2 + 1);

  const avatarY = ratio === 'story' ? height / 2 - 200 : height / 2 - 140;
  ctx.fillStyle = primary;
  ctx.beginPath();
  ctx.arc(width / 2, avatarY, 72, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 56px "Instrument Sans", "Noto Sans TC", sans-serif';
  ctx.fillText(USER_PROFILE.initial, width / 2, avatarY + 2);

  ctx.fillStyle = textColor;
  ctx.font = '400 72px "Instrument Serif", "Noto Serif TC", Georgia, serif';
  ctx.fillText(quote, width / 2, avatarY + 175);

  ctx.font = '400 34px "Instrument Sans", "Noto Sans TC", sans-serif';
  ctx.fillStyle = isSage ? '#1B352C' : '#3F4944';
  const maxChars = 19;
  const lines: string[] = [];
  for (let i = 0; i < subtitle.length; i += maxChars) {
    lines.push(subtitle.slice(i, i + maxChars));
  }
  lines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, avatarY + 275 + idx * 54);
  });

  const footerY = height - (ratio === 'story' ? 190 : 140);
  ctx.strokeStyle = divider;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(130, footerY - 52);
  ctx.lineTo(width - 130, footerY - 52);
  ctx.stroke();

  ctx.fillStyle = isSage ? '#1B352C' : '#3F4944';
  ctx.font = '500 28px "Spline Sans Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(USER_PROFILE.mainHandle, 130, footerY);

  ctx.font = '500 28px "Instrument Sans", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(USER_PROFILE.tagline, width - 130, footerY);

  return canvas;
}

async function copyTextFallback(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const BoundaryShareView: React.FC<BoundaryShareViewProps> = ({
  quote,
  ratio,
  theme,
  onChangeRatio,
  onChangeTheme,
  onBack,
}) => {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const activePreset =
    QUOTE_PRESETS.find((preset) => preset.quote === quote) ?? QUOTE_PRESETS[0];

  const handleStoryDownload = () => {
    try {
      const canvas = drawBoundaryCardCanvas(
        quote,
        activePreset.subtitle,
        ratio,
        theme,
      );
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `mindbound-boundary-${ratio}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setStatusMessage('已完成「Instagram 限時動態」分享準備（已下載圖片）');
    } catch {
      setStatusMessage('已完成「Instagram 限時動態」分享準備');
    }
  };

  const handleSendToFriends = async () => {
    const shareText = `MindBound 數位邊界宣言 ${quote} — ${activePreset.subtitle}`;
    const shareUrl = `${window.location.origin}${window.location.pathname}?screen=share&quote=${encodeURIComponent(quote)}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'MindBound 數位邊界宣言',
          text: shareText,
          url: shareUrl,
        });
        setStatusMessage('已完成「LINE 好友」分享準備');
        return;
      } catch {
        // User cancelled or share not permitted; fall through to copy
      }
    }
    await copyTextFallback(`${shareText}\n${shareUrl}`);
    setStatusMessage('已完成「LINE 好友」分享準備（已複製宣言內容）');
  };

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?screen=share&quote=${encodeURIComponent(quote)}`;
    const copied = await copyTextFallback(shareUrl);
    setStatusMessage(
      copied
        ? '已複製專屬邊界卡連結'
        : '已完成「專屬邊界卡連結」分享準備',
    );
  };

  const isSage = theme === 'sage';

  return (
    <div className="min-h-screen bg-light-surface-container-low sm:bg-light-surface-container flex justify-center">
      <div className="w-full max-w-md mx-auto min-h-screen bg-light-surface text-light-on-surface flex flex-col pb-gutter-xl sm:border-x sm:border-light-outline-variant">
        {/* Contextual Task Flow Header (Back Button, No Root Tabs) */}
        <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={onBack}
              aria-label="返回壓力檢測與宣告卡"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <h1 className="font-headline text-title-md text-light-on-surface">
              分享社群邊界卡
            </h1>
          </div>
          <span className="font-label text-label-sm text-light-primary whitespace-nowrap">
            已準備分享
          </span>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-page-margin pt-gutter-xl flex flex-col gap-gutter-xl animate-view-fade">
          {/* Card Format & Theme Controls */}
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                卡片版型
              </span>
              <div
                className="flex items-center gap-gutter-sm"
                role="group"
                aria-label="卡片版型"
              >
                <button
                  type="button"
                  aria-pressed={ratio === 'story'}
                  onClick={() => onChangeRatio('story')}
                  className={`px-3 py-1.5 min-h-[34px] rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    ratio === 'story'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-variant/70'
                  }`}
                >
                  限動 9:16
                </button>
                <button
                  type="button"
                  aria-pressed={ratio === 'square'}
                  onClick={() => onChangeRatio('square')}
                  className={`px-3 py-1.5 min-h-[34px] rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    ratio === 'square'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-variant/70'
                  }`}
                >
                  貼文 1:1
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                背景風格
              </span>
              <div
                className="flex items-center gap-gutter-sm"
                role="group"
                aria-label="背景風格"
              >
                <button
                  type="button"
                  aria-pressed={theme === 'sage'}
                  onClick={() => onChangeTheme('sage')}
                  className={`px-3 py-1.5 min-h-[34px] rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    theme === 'sage'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-variant/70'
                  }`}
                >
                  晨霧綠
                </button>
                <button
                  type="button"
                  aria-pressed={theme === 'white'}
                  onClick={() => onChangeTheme('white')}
                  className={`px-3 py-1.5 min-h-[34px] rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    theme === 'white'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-variant/70'
                  }`}
                >
                  靜謐白
                </button>
              </div>
            </div>
          </section>

          {/* Live Exportable Card Preview */}
          <section className="flex flex-col items-center">
            <article
              className={`w-full border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col items-center justify-between text-center gap-gutter-xl transition-colors duration-200 ease-out ${
                ratio === 'story' ? 'min-h-96' : 'min-h-72'
              } ${
                isSage
                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                  : 'bg-light-surface-container-lowest text-light-on-surface'
              }`}
            >
              <div
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-light-primary ${
                  isSage
                    ? 'bg-light-surface-container-lowest'
                    : 'bg-light-surface-container-low'
                }`}
              >
                <Shield className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="font-label text-label-sm">MindBound 數位邊界</span>
              </div>

              <div className="w-full flex flex-col items-center gap-gutter-md">
                <div className="w-16 h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
                  <span className="font-headline text-headline-md">
                    {USER_PROFILE.initial}
                  </span>
                </div>
                <p className="w-full font-display text-display-lg-mobile text-balance">
                  {quote}
                </p>
                <p
                  className={`font-body text-body-md text-pretty max-w-xs ${
                    isSage
                      ? 'text-light-on-secondary-container/90'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  {activePreset.subtitle}
                </p>
              </div>

              <div className="w-full pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-mono text-label-sm">
                  {USER_PROFILE.mainHandle}
                </span>
                <span className="font-label text-label-sm">
                  {USER_PROFILE.tagline}
                </span>
              </div>
            </article>
          </section>

          {/* Share Channels */}
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-md text-light-on-surface">
              選擇分享方式
            </h2>

            <div className="grid grid-cols-2 gap-gutter-md">
              <button
                type="button"
                onClick={handleStoryDownload}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[46px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-variant transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <ImagePlus className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>分享至限動</span>
              </button>

              <button
                type="button"
                onClick={handleSendToFriends}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[46px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-variant transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>傳送給好友</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <Link2 className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>複製專屬邊界卡連結</span>
            </button>

            {statusMessage && (
              <p
                role="status"
                className="text-center font-label text-label-sm text-light-primary pt-1"
              >
                {statusMessage}
              </p>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

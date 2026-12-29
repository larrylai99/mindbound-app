import React from 'react';
import { Filter, IdCard, Lock, Shield } from 'lucide-react';
import { TabId } from '../types';

interface NavItem {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: '總覽', icon: Shield },
  { id: 'digest', label: '摘要', icon: Filter },
  { id: 'boundary', label: '界線', icon: Lock },
  { id: 'declaration', label: '宣言', icon: IdCard },
];

interface AppShellProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  protectionActive: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  protectionActive,
  children,
}) => {
  return (
    <div className="min-h-screen bg-light-surface-container-low sm:bg-light-surface-container flex justify-center">
      <div className="w-full max-w-md mx-auto min-h-screen bg-light-surface text-light-on-surface flex flex-col pb-24 sm:border-x sm:border-light-outline-variant">
        {/* Shared Sticky Top Header */}
        <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-gutter-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-lg cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary shrink-0">
              <Shield className="w-[18px] h-[18px]" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-on-surface leading-tight whitespace-nowrap">
                MindBound 心界
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant leading-tight whitespace-nowrap">
                數位邊界守護
              </span>
            </div>
          </button>
          <div
            className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full whitespace-nowrap shrink-0 transition-colors duration-150 ${
              protectionActive
                ? 'bg-light-secondary-container text-light-on-secondary-container'
                : 'bg-light-surface-container-high text-light-on-surface-variant'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                protectionActive ? 'bg-light-primary' : 'bg-light-outline'
              }`}
              aria-hidden="true"
            />
            <span className="font-label text-label-sm">
              {protectionActive ? '防護啟用中' : '已暫停'}
            </span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-page-margin pt-gutter-xl">
          {children}
        </main>

        {/* Shared Bottom Navigation */}
        <nav
          aria-label="主導覽列"
          className="fixed bottom-0 inset-x-0 z-30 max-w-md mx-auto bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant sm:border-x sm:border-light-outline-variant px-gutter-sm pt-gutter-sm pb-safe grid grid-cols-4 gap-gutter-xs"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs min-h-[48px] rounded-lg transition-colors duration-150 ease-out cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center px-gutter-lg py-gutter-xs rounded-full transition-colors duration-150 ${
                    isActive ? 'bg-light-secondary-container' : 'bg-transparent'
                  }`}
                >
                  <Icon
                    className="w-5 h-5"
                    strokeWidth={isActive ? 2.25 : 1.75}
                    aria-hidden="true"
                  />
                </span>
                <span className="font-label text-label-sm leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

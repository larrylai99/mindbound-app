import { useEffect, useState } from 'react';
import { AccountBoundary } from './components/AccountBoundary';
import { AppShell } from './components/AppShell';
import { BoundaryCard } from './components/BoundaryCard';
import { BoundaryShareView } from './components/BoundaryShareView';
import { BreakReminderModal } from './components/BreakReminderModal';
import { FeedFilter } from './components/FeedFilter';
import { WellbeingHome } from './components/WellbeingHome';
import { useMindBoundState } from './hooks/useMindBoundState';
import { TabId } from './types';

export default function App() {
  const {
    state,
    setGuardEnabled,
    setGuardInterval,
    setDigestEnabled,
    setDigestTime,
    addMuteTag,
    removeMuteTag,
    addIncludeTag,
    removeIncludeTag,
    setIsolationEnabled,
    setQuietHoursEnabled,
    setMainDmFilterEnabled,
    setMainVisibility,
    setAltVisibility,
    setAltHideActivityEnabled,
    setFomoScore,
    setReplyScore,
    setSelectedQuote,
    setShareRatio,
    setShareTheme,
    recordRestCompleted,
    recordSnooze,
  } = useMindBoundState();

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isBreakModalOpen, setIsBreakModalOpen] = useState(false);

  // Support deep links like ?screen=share&quote=... or ?screen=break&minutes=45
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const screen = params.get('screen');
    const quote = params.get('quote');
    const minutesParam = params.get('minutes');

    if (quote && quote.trim()) {
      setSelectedQuote(quote.trim());
    }
    if (
      minutesParam === '20' ||
      minutesParam === '30' ||
      minutesParam === '45'
    ) {
      setGuardInterval(Number(minutesParam) as 20 | 30 | 45);
    }
    if (screen === 'share') {
      setActiveTab('declaration');
      setIsShareOpen(true);
    } else if (screen === 'break') {
      setActiveTab('home');
      setIsBreakModalOpen(true);
    } else if (
      screen === 'digest' ||
      screen === 'boundary' ||
      screen === 'declaration'
    ) {
      setActiveTab(screen);
    }
  }, [setGuardInterval, setSelectedQuote]);

  const protectionActive =
    state.guardEnabled || state.digestEnabled || state.isolationEnabled;

  if (isShareOpen) {
    return (
      <BoundaryShareView
        quote={state.selectedQuote}
        ratio={state.shareRatio}
        theme={state.shareTheme}
        onChangeRatio={setShareRatio}
        onChangeTheme={setShareTheme}
        onBack={() => setIsShareOpen(false)}
      />
    );
  }

  return (
    <>
      <AppShell
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        protectionActive={protectionActive}
      >
        {activeTab === 'home' && (
          <WellbeingHome
            state={state}
            onToggleGuard={setGuardEnabled}
            onSelectInterval={setGuardInterval}
            onOpenBreakReminder={() => setIsBreakModalOpen(true)}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'digest' && (
          <FeedFilter
            state={state}
            onToggleDigest={setDigestEnabled}
            onSelectDigestTime={setDigestTime}
            onAddMuteTag={addMuteTag}
            onRemoveMuteTag={removeMuteTag}
            onAddIncludeTag={addIncludeTag}
            onRemoveIncludeTag={removeIncludeTag}
          />
        )}

        {activeTab === 'boundary' && (
          <AccountBoundary
            state={state}
            onToggleIsolation={setIsolationEnabled}
            onToggleQuietHours={setQuietHoursEnabled}
            onToggleMainDmFilter={setMainDmFilterEnabled}
            onChangeMainVisibility={setMainVisibility}
            onChangeAltVisibility={setAltVisibility}
            onToggleAltHideActivity={setAltHideActivityEnabled}
          />
        )}

        {activeTab === 'declaration' && (
          <BoundaryCard
            state={state}
            onChangeFomo={setFomoScore}
            onChangeReply={setReplyScore}
            onSelectQuote={setSelectedQuote}
            onOpenShare={() => setIsShareOpen(true)}
          />
        )}
      </AppShell>

      {isBreakModalOpen && (
        <BreakReminderModal
          minutes={state.guardInterval}
          onClose={() => setIsBreakModalOpen(false)}
          onCompleteRest={recordRestCompleted}
          onSnooze={recordSnooze}
        />
      )}
    </>
  );
}

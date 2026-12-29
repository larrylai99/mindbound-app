import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_STATE } from '../data/initialData';
import {
  AltAccountVisibility,
  CardRatio,
  CardTheme,
  DigestTime,
  GuardInterval,
  MainAccountVisibility,
  MindBoundState,
} from '../types';

const STORAGE_KEY = 'mindbound_state_v1';

function loadInitialState(): MindBoundState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<MindBoundState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      includeTags: Array.isArray(parsed.includeTags)
        ? parsed.includeTags.filter((item) => typeof item === 'string')
        : DEFAULT_STATE.includeTags,
      muteTags: Array.isArray(parsed.muteTags)
        ? parsed.muteTags.filter((item) => typeof item === 'string')
        : DEFAULT_STATE.muteTags,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useMindBoundState() {
  const [state, setState] = useState<MindBoundState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }, [state]);

  const setGuardEnabled = useCallback((guardEnabled: boolean) => {
    setState((prev) => ({ ...prev, guardEnabled }));
  }, []);

  const setGuardInterval = useCallback((guardInterval: GuardInterval) => {
    setState((prev) => ({ ...prev, guardInterval }));
  }, []);

  const setDigestEnabled = useCallback((digestEnabled: boolean) => {
    setState((prev) => ({ ...prev, digestEnabled }));
  }, []);

  const setDigestTime = useCallback((digestTime: DigestTime) => {
    setState((prev) => ({ ...prev, digestTime }));
  }, []);

  const addMuteTag = useCallback(
    (rawTag: string) => {
      const tag = rawTag.trim();
      if (!tag || state.muteTags.includes(tag)) return false;
      setState((prev) =>
        prev.muteTags.includes(tag)
          ? prev
          : { ...prev, muteTags: [...prev.muteTags, tag] },
      );
      return true;
    },
    [state.muteTags],
  );

  const removeMuteTag = useCallback((tag: string) => {
    setState((prev) => ({
      ...prev,
      muteTags: prev.muteTags.filter((t) => t !== tag),
    }));
  }, []);

  const addIncludeTag = useCallback(
    (rawTag: string) => {
      const tag = rawTag.trim();
      if (!tag || state.includeTags.includes(tag)) return false;
      setState((prev) =>
        prev.includeTags.includes(tag)
          ? prev
          : { ...prev, includeTags: [...prev.includeTags, tag] },
      );
      return true;
    },
    [state.includeTags],
  );

  const removeIncludeTag = useCallback((tag: string) => {
    setState((prev) => ({
      ...prev,
      includeTags: prev.includeTags.filter((t) => t !== tag),
    }));
  }, []);

  const setIsolationEnabled = useCallback((isolationEnabled: boolean) => {
    setState((prev) => ({ ...prev, isolationEnabled }));
  }, []);

  const setQuietHoursEnabled = useCallback((quietHoursEnabled: boolean) => {
    setState((prev) => ({ ...prev, quietHoursEnabled }));
  }, []);

  const setMainDmFilterEnabled = useCallback((mainDmFilterEnabled: boolean) => {
    setState((prev) => ({ ...prev, mainDmFilterEnabled }));
  }, []);

  const setMainVisibility = useCallback(
    (mainVisibility: MainAccountVisibility) => {
      setState((prev) => ({ ...prev, mainVisibility }));
    },
    [],
  );

  const setAltVisibility = useCallback((altVisibility: AltAccountVisibility) => {
    setState((prev) => ({ ...prev, altVisibility }));
  }, []);

  const setAltHideActivityEnabled = useCallback(
    (altHideActivityEnabled: boolean) => {
      setState((prev) => ({ ...prev, altHideActivityEnabled }));
    },
    [],
  );

  const setFomoScore = useCallback((fomoScore: number) => {
    setState((prev) => ({ ...prev, fomoScore }));
  }, []);

  const setReplyScore = useCallback((replyScore: number) => {
    setState((prev) => ({ ...prev, replyScore }));
  }, []);

  const setSelectedQuote = useCallback((selectedQuote: string) => {
    setState((prev) => ({ ...prev, selectedQuote }));
  }, []);

  const setShareRatio = useCallback((shareRatio: CardRatio) => {
    setState((prev) => ({ ...prev, shareRatio }));
  }, []);

  const setShareTheme = useCallback((shareTheme: CardTheme) => {
    setState((prev) => ({ ...prev, shareTheme }));
  }, []);

  const recordRestCompleted = useCallback(() => {
    setState((prev) => ({
      ...prev,
      completedRests: prev.completedRests + 1,
    }));
  }, []);

  const recordSnooze = useCallback(() => {
    setState((prev) => ({
      ...prev,
      snoozedCount: prev.snoozedCount + 1,
    }));
  }, []);

  return {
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
  };
}

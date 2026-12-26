import { useCallback, useEffect, useState } from 'react';
import { ACHIEVEMENTS, ORBS, SHOPS } from '../data/portfolioData';
import type { SaveData, Season, ShopId, ThemeMode } from '../types/game';

const STORAGE_KEY = 'liyana_pixel_city_save_v1';

const DEFAULT_SAVE: SaveData = {
  visitedShops: [],
  collectedOrbs: [],
  seasonsTried: ['spring'],
  ghostChats: 0,
  hasJumpedToSky: false,
  unlockedAchievements: [],
  bonusXp: 0,
  theme: 'dark',
  season: 'spring',
  rainEnabled: false,
  soundEnabled: true,
  savedNoteDraft: {
    name: '',
    email: '',
    service: 'UI/UX Design',
    message: '',
  },
};

function readSave(): SaveData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVE;
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      visitedShops: Array.isArray(parsed.visitedShops) ? parsed.visitedShops : [],
      collectedOrbs: Array.isArray(parsed.collectedOrbs) ? parsed.collectedOrbs : [],
      seasonsTried: Array.isArray(parsed.seasonsTried) && parsed.seasonsTried.length > 0 ? parsed.seasonsTried : ['spring'],
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      rainEnabled: Boolean(parsed.rainEnabled),
      savedNoteDraft: {
        ...DEFAULT_SAVE.savedNoteDraft,
        ...(parsed.savedNoteDraft ?? {}),
      },
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

export function computeTotalXp(save: SaveData): number {
  const shopXp = save.visitedShops.reduce((sum, id) => {
    const shop = SHOPS.find((s) => s.id === id);
    return sum + (shop?.xpReward ?? 0);
  }, 0);
  const orbXp = save.collectedOrbs.reduce((sum, id) => {
    const orb = ORBS.find((o) => o.id === id);
    return sum + (orb?.xp ?? 0);
  }, 0);
  const achXp = save.unlockedAchievements.reduce((sum, id) => {
    const ach = ACHIEVEMENTS.find((a) => a.id === id);
    return sum + (ach?.xpBonus ?? 0);
  }, 0);
  return shopXp + orbXp + achXp + save.bonusXp;
}

export function useGameStorage(onAchievement: (achievementId: string) => void) {
  const [save, setSave] = useState<SaveData>(() => readSave());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage quota / privacy mode issues
    }
  }, [save]);

  useEffect(() => {
    const root = document.documentElement;
    if (save.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [save.theme]);

  const checkAndUnlock = useCallback(
    (next: SaveData): SaveData => {
      const newlyUnlocked: string[] = [];
      const tryUnlock = (id: string, condition: boolean) => {
        if (condition && !next.unlockedAchievements.includes(id)) {
          newlyUnlocked.push(id);
        }
      };

      tryUnlock('first-shop', next.visitedShops.length >= 1);
      tryUnlock('all-shops', next.visitedShops.length >= SHOPS.length);
      tryUnlock('sky-jumper', next.hasJumpedToSky);
      tryUnlock('ghost-buddy', next.ghostChats >= 3);
      tryUnlock('season-shifter', next.seasonsTried.length >= 4);
      tryUnlock('orb-collector', next.collectedOrbs.length >= 5);

      if (newlyUnlocked.length > 0) {
        newlyUnlocked.forEach((id) => onAchievement(id));
        return {
          ...next,
          unlockedAchievements: [...next.unlockedAchievements, ...newlyUnlocked],
        };
      }
      return next;
    },
    [onAchievement]
  );

  const visitShop = useCallback(
    (shopId: ShopId): boolean => {
      let isNew = false;
      setSave((prev) => {
        if (prev.visitedShops.includes(shopId)) return prev;
        isNew = true;
        return checkAndUnlock({
          ...prev,
          visitedShops: [...prev.visitedShops, shopId],
        });
      });
      return isNew;
    },
    [checkAndUnlock]
  );

  const collectOrb = useCallback(
    (orbId: string) => {
      setSave((prev) => {
        if (prev.collectedOrbs.includes(orbId)) return prev;
        return checkAndUnlock({
          ...prev,
          collectedOrbs: [...prev.collectedOrbs, orbId],
        });
      });
    },
    [checkAndUnlock]
  );

  const recordGhostChat = useCallback(() => {
    setSave((prev) =>
      checkAndUnlock({
        ...prev,
        ghostChats: prev.ghostChats + 1,
        bonusXp: prev.ghostChats < 5 ? prev.bonusXp + 5 : prev.bonusXp,
      })
    );
  }, [checkAndUnlock]);

  const recordSkyJump = useCallback(() => {
    setSave((prev) => {
      if (prev.hasJumpedToSky) return prev;
      return checkAndUnlock({
        ...prev,
        hasJumpedToSky: true,
      });
    });
  }, [checkAndUnlock]);

  const setSeason = useCallback(
    (season: Season) => {
      setSave((prev) => {
        const seasonsTried = prev.seasonsTried.includes(season)
          ? prev.seasonsTried
          : [...prev.seasonsTried, season];
        return checkAndUnlock({
          ...prev,
          season,
          seasonsTried,
        });
      });
    },
    [checkAndUnlock]
  );

  const setTheme = useCallback((theme: ThemeMode) => {
    setSave((prev) => ({ ...prev, theme }));
  }, []);

  const toggleRain = useCallback(() => {
    setSave((prev) => ({ ...prev, rainEnabled: !prev.rainEnabled }));
  }, []);

  const toggleSound = useCallback(() => {
    setSave((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const updateNoteDraft = useCallback(
    (patch: Partial<SaveData['savedNoteDraft']>) => {
      setSave((prev) => ({
        ...prev,
        savedNoteDraft: { ...prev.savedNoteDraft, ...patch },
      }));
    },
    []
  );

  const resetProgress = useCallback(() => {
    setSave((prev) => ({
      ...DEFAULT_SAVE,
      theme: prev.theme,
      season: prev.season,
      rainEnabled: prev.rainEnabled,
      soundEnabled: prev.soundEnabled,
    }));
  }, []);

  return {
    save,
    totalXp: computeTotalXp(save),
    visitShop,
    collectOrb,
    recordGhostChat,
    recordSkyJump,
    setSeason,
    setTheme,
    toggleRain,
    toggleSound,
    updateNoteDraft,
    resetProgress,
  };
}

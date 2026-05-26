/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { create } from 'zustand';
import { GameStatus, RUN_SPEED_BASE } from './types';

export interface Badge {
  id: string;
  name: string;
  description: string;
  requirement: string;
  category: 'distance' | 'gems' | 'score' | 'victory' | 'special';
  targetValue: number;
  icon: string;
  rewardGems: number;
}

export interface Wearable {
  id: string;
  name: string;
  description: string;
  cost: number;
  armorColor: string;
  glowColor: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export const WEARS: Wearable[] = [
  {
    id: 'default',
    name: 'QUANTUM PROTOCOL',
    description: 'Standard issue high-performance carbon-reinforced suit.',
    cost: 0,
    armorColor: '#00aaff',
    glowColor: '#00ffff',
    rarity: 'Common'
  },
  {
    id: 'inferno',
    name: 'CYBER INFERNO',
    description: 'High-energy thermonuclear shielding forged in solar fire.',
    cost: 1200,
    armorColor: '#ef4444',
    glowColor: '#f97316',
    rarity: 'Rare'
  },
  {
    id: 'nebula_phantom',
    name: 'NEBULA PHANTOM',
    description: 'Ghostly void hyper-alloy woven with bright pink plasma tracers.',
    cost: 1800,
    armorColor: '#ff007f',
    glowColor: '#ec4899',
    rarity: 'Rare'
  },
  {
    id: 'stealth',
    name: 'MIDNIGHT STEALTH',
    description: 'Ultra-low observability composite carbon with emerald accents.',
    cost: 2000,
    armorColor: '#1e293b',
    glowColor: '#10b981',
    rarity: 'Epic'
  },
  {
    id: 'glitch_vanguard',
    name: 'GLITCH VANGUARD',
    description: 'Unstable holographic matrix structure that flickers with hyper-neon green.',
    cost: 2800,
    armorColor: '#00ff3c',
    glowColor: '#10b981',
    rarity: 'Epic'
  },
  {
    id: 'matrix',
    name: 'SPECTRUM MATRIX',
    description: 'Dimensional shift lattice pulsating with void energy.',
    cost: 3500,
    armorColor: '#7c3aed',
    glowColor: '#ec4899',
    rarity: 'Epic'
  },
  {
    id: 'neon_tokyo',
    name: 'NEON TOKYO MD',
    description: 'Kanji-etched cyber armor styled in high-luminosity magenta and electric teal.',
    cost: 4000,
    armorColor: '#ec4899',
    glowColor: '#22d3ee',
    rarity: 'Legendary'
  },
  {
    id: 'gold_legacy',
    name: 'CHRONOS ROYALTY',
    description: 'Prestige hyperalloy plated with pure refined chronos crystal gold.',
    cost: 5000,
    armorColor: '#b45309',
    glowColor: '#fbbf24',
    rarity: 'Legendary'
  }
];

export const MILESTONE_BADGES: Badge[] = [
  {
    id: 'dist_scout',
    name: 'Cosmic Scout',
    description: 'Travel a cumulative distance of 500 lightyears.',
    requirement: '500 LY cumulative distance',
    category: 'distance',
    targetValue: 500,
    icon: 'Compass',
    rewardGems: 100
  },
  {
    id: 'dist_traveler',
    name: 'Warp Voyager',
    description: 'Travel a cumulative distance of 2,500 lightyears.',
    requirement: '2,500 LY cumulative distance',
    category: 'distance',
    targetValue: 2500,
    icon: 'MapPin',
    rewardGems: 300
  },
  {
    id: 'dist_warp',
    name: 'Nebula Nomad',
    description: 'Travel a cumulative distance of 10,000 lightyears.',
    requirement: '10,000 LY cumulative distance',
    category: 'distance',
    targetValue: 10000,
    icon: 'Rocket',
    rewardGems: 1000
  },
  {
    id: 'gems_collector_i',
    name: 'Asteroid Miner',
    description: 'Collect 50 cumulative neon gems.',
    requirement: '50 gems cumulative',
    category: 'gems',
    targetValue: 50,
    icon: 'Sparkles',
    rewardGems: 150
  },
  {
    id: 'gems_collector_ii',
    name: 'Singularity Miner',
    description: 'Collect 100 cumulative neon gems.',
    requirement: '100 gems cumulative',
    category: 'gems',
    targetValue: 100,
    icon: 'Diamond',
    rewardGems: 300
  },
  {
    id: 'gems_collector_iii',
    name: 'Hypercube Hoarder',
    description: 'Collect 300 cumulative neon gems.',
    requirement: '300 gems cumulative',
    category: 'gems',
    targetValue: 300,
    icon: 'Crown',
    rewardGems: 1000
  },
  {
    id: 'score_achiever_i',
    name: 'Supersonic Run',
    description: 'Achieve a score of 5,000 in a single run.',
    requirement: '5,000 points single-run',
    category: 'score',
    targetValue: 5000,
    icon: 'Zap',
    rewardGems: 250
  },
  {
    id: 'score_achiever_ii',
    name: 'Chronos Overlord',
    description: 'Achieve a score of 10,000 in a single run.',
    requirement: '10,000 points single-run',
    category: 'score',
    targetValue: 10000,
    icon: 'Trophy',
    rewardGems: 800
  },
  {
    id: 'victory_champion',
    name: 'Omnipresent Entity',
    description: 'Reach Level 3 Victory and crack the virtual universe.',
    requirement: 'Complete Level 3 and achieve Victory',
    category: 'victory',
    targetValue: 1,
    icon: 'Trophy',
    rewardGems: 1000
  }
];

// Initial lifetime stats loading
const loadLifetimeStats = () => {
  try {
    const saved = localStorage.getItem('neon_runner_lifetime_stats_v2');
    if (saved) {
      return JSON.parse(saved);
    }
    // Attempt migration from v1
    const oldSaved = localStorage.getItem('neon_runner_lifetime_stats_v1');
    if (oldSaved) {
      const parsed = JSON.parse(oldSaved);
      return {
        ...parsed,
        unlockedWearIds: ['default'],
        equippedWearId: 'default'
      };
    }
  } catch (e) {
    console.error("Could not load lifetime stats from localStorage", e);
  }
  return {
    lifetimeGems: 0,
    lifetimeDistance: 0,
    lifetimeVictories: 0,
    highScore: 0,
    unlockedBadgeIds: [],
    unlockedWearIds: ['default'],
    equippedWearId: 'default'
  };
};

const saveLifetimeStats = (stats: {
  lifetimeGems: number;
  lifetimeDistance: number;
  lifetimeVictories: number;
  highScore: number;
  unlockedBadgeIds: string[];
  unlockedWearIds: string[];
  equippedWearId: string;
}) => {
  try {
    localStorage.setItem('neon_runner_lifetime_stats_v2', JSON.stringify(stats));
  } catch (e) {
    console.error("Could not save lifetime stats to localStorage", e);
  }
};

const checkNewBadges = (
  state: { unlockedBadgeIds: string[] },
  statsSnapshot: {
    lifetimeGems: number;
    lifetimeDistance: number;
    lifetimeVictories: number;
    highScore: number;
  }
) => {
  const newUnlocked = [...state.unlockedBadgeIds];
  let scoreReward = 0;
  const toastMessages: string[] = [];

  MILESTONE_BADGES.forEach((badge) => {
    if (newUnlocked.includes(badge.id)) return;

    let meetsRequirement = false;
    if (badge.category === 'gems' && statsSnapshot.lifetimeGems >= badge.targetValue) {
      meetsRequirement = true;
    } else if (badge.category === 'distance' && statsSnapshot.lifetimeDistance >= badge.targetValue) {
      meetsRequirement = true;
    } else if (badge.category === 'score' && statsSnapshot.highScore >= badge.targetValue) {
      meetsRequirement = true;
    } else if (badge.category === 'victory' && statsSnapshot.lifetimeVictories >= badge.targetValue) {
      meetsRequirement = true;
    }

    if (meetsRequirement) {
      newUnlocked.push(badge.id);
      scoreReward += badge.rewardGems;
      toastMessages.push(`🏆 UNLOCKED: ${badge.name}! (+${badge.rewardGems} GEMS)`);
    }
  });

  return {
    newUnlocked,
    scoreReward,
    toastMessages
  };
};

interface GameState {
  status: GameStatus;
  score: number;
  lives: number;
  maxLives: number;
  speed: number;
  collectedLetters: number[]; 
  level: number;
  laneCount: number;
  gemsCollected: number;
  distance: number;
  
  // Inventory / Abilities
  hasDoubleJump: boolean;
  hasImmortality: boolean;
  isImmortalityActive: boolean;

  // Wears/Skins customization
  unlockedWearIds: string[];
  equippedWearId: string;

  // Lifetime Stats & Badges
  lifetimeGems: number;
  lifetimeDistance: number;
  lifetimeVictories: number;
  highScore: number;
  unlockedBadgeIds: string[];
  notifications: { id: string; message: string }[];

  // Actions
  startGame: () => void;
  restartGame: () => void;
  takeDamage: () => void;
  addScore: (amount: number) => void;
  collectGem: (value: number) => void;
  collectLetter: (index: number) => void;
  setStatus: (status: GameStatus) => void;
  setDistance: (dist: number) => void;
  
  // Shop / Abilities
  buyItem: (type: 'DOUBLE_JUMP' | 'MAX_LIFE' | 'HEAL' | 'IMMORTAL', cost: number) => boolean;
  buyWear: (wearId: string, cost: number) => boolean;
  equipWear: (wearId: string) => void;
  advanceLevel: () => void;
  openShop: () => void;
  closeShop: () => void;
  activateImmortality: () => void;

  // New Actions
  addNotification: (message: string) => void;
  removeNotification: (id: string) => void;
  endRun: () => void;
}

const GEMINI_TARGET = ['G', 'E', 'M', 'I', 'N', 'I'];
const MAX_LEVEL = 3;

export const useStore = create<GameState>((set, get) => {
  const initialStats = loadLifetimeStats();

  return {
    status: GameStatus.MENU,
    score: 0,
    lives: 3,
    maxLives: 3,
    speed: 0,
    collectedLetters: [],
    level: 1,
    laneCount: 3,
    gemsCollected: 0,
    distance: 0,
    
    hasDoubleJump: false,
    hasImmortality: false,
    isImmortalityActive: false,

    // Loaded stats
    lifetimeGems: initialStats.lifetimeGems || 0,
    lifetimeDistance: initialStats.lifetimeDistance || 0,
    lifetimeVictories: initialStats.lifetimeVictories || 0,
    highScore: initialStats.highScore || 0,
    unlockedBadgeIds: initialStats.unlockedBadgeIds || [],
    unlockedWearIds: initialStats.unlockedWearIds || ['default'],
    equippedWearId: initialStats.equippedWearId || 'default',
    notifications: [],

    startGame: () => set({ 
      status: GameStatus.PLAYING, 
      score: 0, 
      lives: 3, 
      maxLives: 3,
      speed: RUN_SPEED_BASE,
      collectedLetters: [],
      level: 1,
      laneCount: 3,
      gemsCollected: 0,
      distance: 0,
      hasDoubleJump: false,
      hasImmortality: false,
      isImmortalityActive: false
    }),

    restartGame: () => set({ 
      status: GameStatus.PLAYING, 
      score: 0, 
      lives: 3, 
      maxLives: 3,
      speed: RUN_SPEED_BASE,
      collectedLetters: [],
      level: 1,
      laneCount: 3,
      gemsCollected: 0,
      distance: 0,
      hasDoubleJump: false,
      hasImmortality: false,
      isImmortalityActive: false
    }),

    takeDamage: () => {
      const { lives, isImmortalityActive } = get();
      if (isImmortalityActive) return; // No damage if skill is active

      if (lives > 1) {
        set({ lives: lives - 1 });
      } else {
        set({ lives: 0, status: GameStatus.GAME_OVER, speed: 0 });
        get().endRun();
      }
    },

    addScore: (amount) => set((state) => ({ score: state.score + amount })),
    
    collectGem: (value) => {
      const { score, gemsCollected, lifetimeGems, highScore, lifetimeDistance, lifetimeVictories, unlockedBadgeIds } = get();
      const nextScore = score + value;
      const nextGemsCollected = gemsCollected + 1;
      const nextLifetimeGems = lifetimeGems + 1;
      const nextHighScore = Math.max(highScore, nextScore);

      const statsSnapshot = {
        lifetimeGems: nextLifetimeGems,
        lifetimeDistance: lifetimeDistance,
        lifetimeVictories: lifetimeVictories,
        highScore: nextHighScore
      };

      const { newUnlocked, scoreReward, toastMessages } = checkNewBadges({ unlockedBadgeIds }, statsSnapshot);

      set({ 
        score: nextScore + scoreReward, 
        gemsCollected: nextGemsCollected,
        lifetimeGems: nextLifetimeGems,
        highScore: nextHighScore,
        unlockedBadgeIds: newUnlocked
      });

      if (toastMessages && toastMessages.length > 0) {
        toastMessages.forEach(msg => get().addNotification(msg));
      }

      saveLifetimeStats({
        lifetimeGems: nextLifetimeGems,
        lifetimeDistance: lifetimeDistance,
        lifetimeVictories: lifetimeVictories,
        highScore: nextHighScore,
        unlockedBadgeIds: newUnlocked,
        unlockedWearIds: get().unlockedWearIds || ['default'],
        equippedWearId: get().equippedWearId || 'default'
      });
    },

    setDistance: (dist) => {
      const { distance: currentDist, level, status } = get();
      const diff = dist - currentDist;
      if (diff > 0) {
        // Award 5 credits (points) per unit of distance run in real-time
        const pointsGained = Math.floor(diff * 5);
        const nextDist = dist;
        set((state) => ({
          distance: nextDist,
          score: state.score + pointsGained
        }));

        // Dynamic Level progression based on Distance running!
        if (status === GameStatus.PLAYING) {
          if (level === 1 && nextDist >= 500) {
            get().addNotification("LEVEL ADVANCED! ENTERING LEVEL 2");
            get().advanceLevel();
          } else if (level === 2 && nextDist >= 1200) {
            get().addNotification("LEVEL ADVANCED! ENTERING LEVEL 3");
            get().advanceLevel();
          } else if (level === 3 && nextDist >= 2000) {
            get().addNotification("VICTORY! RUN COMPLETE.");
            set({
              status: GameStatus.VICTORY,
              score: get().score + 5000
            });
            get().endRun();
          }
        }
      } else {
        set({ distance: dist });
      }
    },

    collectLetter: (index) => {
      const { collectedLetters, level, speed } = get();
      
      if (!collectedLetters.includes(index)) {
        const newLetters = [...collectedLetters, index];
        
        // LINEAR SPEED INCREASE: Add 10% of BASE speed per letter
        const speedIncrease = RUN_SPEED_BASE * 0.10;
        const nextSpeed = speed + speedIncrease;

        set({ 
          collectedLetters: newLetters,
          speed: nextSpeed
        });

        // Check if full word collected
        if (newLetters.length === GEMINI_TARGET.length) {
          if (level < MAX_LEVEL) {
              // Immediately advance level
              get().advanceLevel();
          } else {
              // Victory Condition
              set({
                  status: GameStatus.VICTORY,
                  score: get().score + 5000
              });
              get().endRun();
          }
        }
      }
    },

    advanceLevel: () => {
        const { level, laneCount, speed } = get();
        const nextLevel = level + 1;
        
        // LINEAR LEVEL INCREASE: Add 40% of BASE speed per level
        const speedIncrease = RUN_SPEED_BASE * 0.40;
        const newSpeed = speed + speedIncrease;

        set({
            level: nextLevel,
            laneCount: Math.min(laneCount + 2, 9), // Expand lanes
            status: GameStatus.PLAYING, // Keep playing, user runs into shop
            speed: newSpeed,
            collectedLetters: [] // Reset letters
        });
    },

    openShop: () => set({ status: GameStatus.SHOP }),
    
    closeShop: () => set({ status: GameStatus.PLAYING }),

    buyItem: (type, cost) => {
        const { score, maxLives, lives } = get();
        
        if (score >= cost) {
            set({ score: score - cost });
            
            switch (type) {
                case 'DOUBLE_JUMP':
                    set({ hasDoubleJump: true });
                    break;
                case 'MAX_LIFE':
                    set({ maxLives: maxLives + 1, lives: lives + 1 });
                    break;
                case 'HEAL':
                    set({ lives: Math.min(lives + 1, maxLives) });
                    break;
                case 'IMMORTAL':
                    set({ hasImmortality: true });
                    break;
            }
            return true;
        }
        return false;
    },

    activateImmortality: () => {
        const { hasImmortality, isImmortalityActive } = get();
        if (hasImmortality && !isImmortalityActive) {
            set({ isImmortalityActive: true });
            
            // Lasts 5 seconds
            setTimeout(() => {
                set({ isImmortalityActive: false });
            }, 5000);
        }
    },

    setStatus: (status) => set({ status }),
    increaseLevel: () => set((state) => ({ level: state.level + 1 })),

    // New Actions
    addNotification: (message) => {
      const id = Date.now().toString() + Math.random().toString(36).substring(2, 7);
      set(state => ({
        notifications: [...state.notifications, { id, message }]
      }));
      
      // Auto-cleanup after 4 seconds
      setTimeout(() => {
        get().removeNotification(id);
      }, 4000);
    },

    removeNotification: (id) => {
      set(state => ({
        notifications: state.notifications.filter(n => n.id !== id)
      }));
    },

    endRun: () => {
      const { distance, score, status, lifetimeDistance, highScore, lifetimeVictories, lifetimeGems, unlockedBadgeIds } = get();
      const finalRunDistance = distance;
      const finalRunScore = score;
      const isVictory = status === GameStatus.VICTORY;

      const nextLifetimeDistance = lifetimeDistance + finalRunDistance;
      const nextHighScore = Math.max(highScore, finalRunScore);
      const nextLifetimeVictories = lifetimeVictories + (isVictory ? 1 : 0);

      const statsSnapshot = {
        lifetimeGems,
        lifetimeDistance: nextLifetimeDistance,
        lifetimeVictories: nextLifetimeVictories,
        highScore: nextHighScore
      };

      const { newUnlocked, scoreReward, toastMessages } = checkNewBadges({ unlockedBadgeIds }, statsSnapshot);

      set({
        lifetimeDistance: nextLifetimeDistance,
        highScore: nextHighScore,
        lifetimeVictories: nextLifetimeVictories,
        unlockedBadgeIds: newUnlocked,
        score: score + scoreReward
      });

      if (toastMessages && toastMessages.length > 0) {
        toastMessages.forEach(msg => get().addNotification(msg));
      }

      saveLifetimeStats({
        lifetimeGems,
        lifetimeDistance: nextLifetimeDistance,
        lifetimeVictories: nextLifetimeVictories,
        highScore: nextHighScore,
        unlockedBadgeIds: newUnlocked,
        unlockedWearIds: get().unlockedWearIds || ['default'],
        equippedWearId: get().equippedWearId || 'default'
      });
    },

    buyWear: (wearId, cost) => {
      const { score, unlockedWearIds } = get();
      if (score >= cost && !unlockedWearIds.includes(wearId)) {
        const nextUnlocked = [...unlockedWearIds, wearId];
        set({
          score: score - cost,
          unlockedWearIds: nextUnlocked,
          equippedWearId: wearId
        });
        
        saveLifetimeStats({
          lifetimeGems: get().lifetimeGems,
          lifetimeDistance: get().lifetimeDistance,
          lifetimeVictories: get().lifetimeVictories,
          highScore: get().highScore,
          unlockedBadgeIds: get().unlockedBadgeIds,
          unlockedWearIds: nextUnlocked,
          equippedWearId: wearId
        });
        return true;
      }
      return false;
    },

    equipWear: (wearId) => {
      set({ equippedWearId: wearId });
      saveLifetimeStats({
        lifetimeGems: get().lifetimeGems,
        lifetimeDistance: get().lifetimeDistance,
        lifetimeVictories: get().lifetimeVictories,
        highScore: get().highScore,
        unlockedBadgeIds: get().unlockedBadgeIds,
        unlockedWearIds: get().unlockedWearIds,
        equippedWearId: wearId
      });
    }
  };
});

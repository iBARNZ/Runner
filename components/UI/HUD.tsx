import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Heart, Zap, Trophy, MapPin, Diamond, Rocket, ArrowUpCircle, Shield, Activity, 
  PlusCircle, Play, Compass, Sparkles, Crown, Award, Lock, CheckCircle2,
  ArrowLeft, ArrowRight
} from 'lucide-react';
import { useStore, MILESTONE_BADGES, WEARS } from '../../store';
import { GameStatus, GEMINI_COLORS, ShopItem, RUN_SPEED_BASE } from '../../types';
import { audio } from '../System/Audio';

// Available Shop Items
const SHOP_ITEMS: ShopItem[] = [
    {
        id: 'DOUBLE_JUMP',
        name: 'DOUBLE JUMP',
        description: 'Jump again in mid-air. Essential for high obstacles.',
        cost: 1000,
        icon: ArrowUpCircle,
        oneTime: true
    },
    {
        id: 'MAX_LIFE',
        name: 'MAX LIFE UP',
        description: 'Permanently adds a heart slot and heals you.',
        cost: 1500,
        icon: Activity
    },
    {
        id: 'HEAL',
        name: 'REPAIR KIT',
        description: 'Restores 1 Life point instantly.',
        cost: 1000,
        icon: PlusCircle
    },
    {
        id: 'IMMORTAL',
        name: 'IMMORTALITY',
        description: 'Unlock Ability: Press Space/Tap to be invincible for 5s.',
        cost: 3000,
        icon: Shield,
        oneTime: true
    }
];

const BADGE_ICONS: Record<string, any> = {
    Compass: Compass,
    MapPin: MapPin,
    Rocket: Rocket,
    Sparkles: Sparkles,
    Diamond: Diamond,
    Crown: Crown,
    Zap: Zap,
    Trophy: Trophy,
};

const ShopScreen: React.FC = () => {
    const { 
        score, buyItem, buyWear, equipWear, closeShop, hasDoubleJump, hasImmortality,
        unlockedWearIds, equippedWearId,
        lifetimeGems, lifetimeDistance, highScore, lifetimeVictories, unlockedBadgeIds 
    } = useStore();

    const [activeTab, setActiveTab] = useState<'items' | 'wears' | 'badges'>('items');
    const [items, setItems] = useState<ShopItem[]>([]);

    useEffect(() => {
        // Select 3 random items, filtering out one-time items already bought
        let pool = SHOP_ITEMS.filter(item => {
            if (item.id === 'DOUBLE_JUMP' && hasDoubleJump) return false;
            if (item.id === 'IMMORTAL' && hasImmortality) return false;
            return true;
        });

        // Shuffle and pick 3
        pool = pool.sort(() => 0.5 - Math.random());
        setItems(pool.slice(0, 3));
    }, [hasDoubleJump, hasImmortality]);

    return (
        <div className="absolute inset-0 bg-[#050011]/95 z-[100] text-white pointer-events-auto backdrop-blur-md overflow-y-auto">
             <div className="flex flex-col items-center justify-start min-h-full py-8 px-4">
                 <h2 className="text-3xl md:text-5xl font-black text-cyan-400 mb-2 font-cyber tracking-widest text-center drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">CYBER SHOP</h2>
                 
                 <div className="flex items-center text-yellow-400 mb-6 font-cyber select-none">
                     <span className="text-sm md:text-base mr-2 tracking-wide text-gray-400">POINTS:</span>
                     <span className="text-xl md:text-3xl font-black drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">
                         {score.toLocaleString()} <span className="text-xs md:text-sm text-yellow-500/70 font-sans font-bold">PTS</span>
                     </span>
                 </div>

                 {/* Tab Navigation */}
                 <div className="flex space-x-2 md:space-x-4 mb-6 border-b border-gray-800/80 w-full max-w-4xl select-none">
                     <button 
                         onClick={() => setActiveTab('items')}
                         className={`pb-3 px-3 md:px-5 text-sm md:text-lg font-black font-cyber tracking-widest transition-all relative ${
                             activeTab === 'items' 
                             ? 'text-cyan-400 border-b-2 border-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]' 
                             : 'text-gray-500 hover:text-gray-300'
                         }`}
                     >
                         ABILITIES & UPGRADES
                     </button>
                     <button 
                         onClick={() => setActiveTab('wears')}
                         className={`pb-3 px-3 md:px-5 text-sm md:text-lg font-black font-cyber tracking-widest transition-all relative ${
                             activeTab === 'wears' 
                             ? 'text-pink-400 border-b-2 border-pink-400 drop-shadow-[0_0_10px_rgba(236,72,153,0.3)]' 
                             : 'text-gray-500 hover:text-gray-300'
                         }`}
                     >
                         SUITS & WEARS
                     </button>
                     <button 
                         onClick={() => setActiveTab('badges')}
                         className={`pb-3 px-3 md:px-5 text-sm md:text-lg font-black font-cyber tracking-widest transition-all relative ${
                             activeTab === 'badges' 
                             ? 'text-yellow-400 border-b-2 border-yellow-400 drop-shadow-[0_0_10px_rgba(234,179,8,0.3)]' 
                             : 'text-gray-500 hover:text-gray-300'
                         }`}
                     >
                         BADGES & MILESTONES
                     </button>
                 </div>

                 {activeTab === 'items' ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl w-full mb-8">
                          {items.map(item => {
                              const Icon = item.icon;
                              const canAfford = score >= item.cost;
                              return (
                                  <div key={item.id} className="bg-gray-950/45 border border-gray-800/80 p-4 md:p-6 rounded-2xl flex flex-col items-center text-center hover:border-cyan-500/60 transition-all shadow-[0_0_20px_rgba(0,0,0,0.3)]">
                                      <div className="bg-cyan-500/10 p-3 md:p-4 rounded-xl mb-3 md:mb-4 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                                          <Icon className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
                                      </div>
                                      <h3 className="text-lg md:text-xl font-black font-cyber tracking-wide mb-2 text-white">{item.name}</h3>
                                      <p className="text-gray-400 text-xs md:text-sm mb-4 h-10 md:h-12 flex items-center justify-center leading-relaxed">{item.description}</p>
                                      <button 
                                         onClick={() => buyItem(item.id as any, item.cost)}
                                         disabled={!canAfford}
                                         className={`px-4 md:px-6 py-2 rounded-xl font-extrabold w-full text-sm md:text-base border transition-all ${
                                             canAfford 
                                             ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:brightness-110 text-white border-cyan-500/40 shadow-[0_4px_15px_rgba(6,182,212,0.25)]' 
                                             : 'bg-gray-800 cursor-not-allowed opacity-50 text-gray-500 border-transparent'
                                         }`}
                                      >
                                          {item.cost} POINTS
                                      </button>
                                  </div>
                              );
                          })}
                      </div>
                  ) : activeTab === 'wears' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-4xl w-full mb-8 font-cyber">
                          {WEARS.map(wear => {
                              const isUnlocked = unlockedWearIds.includes(wear.id);
                              const isEquipped = equippedWearId === wear.id;
                              const canAfford = score >= wear.cost;
                              
                              const rarityColors = {
                                  Common: { text: 'text-gray-400', border: 'border-gray-800/80', bg: 'bg-gray-900/40' },
                                  Rare: { text: 'text-cyan-400', border: 'border-cyan-900/40', bg: 'bg-cyan-950/20' },
                                  Epic: { text: 'text-purple-400 border-pulse-glow', border: 'border-purple-900/40', bg: 'bg-purple-950/20' },
                                  Legendary: { text: 'text-yellow-400 animate-pulse', border: 'border-yellow-900/40', bg: 'bg-yellow-950/20' }
                              };
                              const style = rarityColors[wear.rarity] || rarityColors.Common;

                              return (
                                  <div key={wear.id} className={`bg-gray-950/65 border ${style.border} p-4 md:p-6 rounded-2xl flex flex-col justify-between hover:border-pink-500/50 transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] relative overflow-hidden group`}>
                                      {/* Color previews */}
                                      <div className="absolute top-3 right-3 flex space-x-1.5 bg-black/50 px-2 py-1 rounded-full border border-gray-800">
                                          <div className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: wear.armorColor }} title="Armor Color" />
                                          <div className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: wear.glowColor }} title="Neon Accent Color" />
                                      </div>

                                      <div className="mb-4 text-left">
                                          <span className={`text-[10px] font-black tracking-widest lowercase bg-black/40 px-2 py-0.5 rounded border border-gray-800 ${style.text}`}>
                                              {wear.rarity}
                                          </span>
                                          <h3 className="text-xl font-black tracking-wide mt-3 mb-1 text-white">{wear.name}</h3>
                                          <p className="text-gray-400 text-xs leading-relaxed font-sans mt-2">{wear.description}</p>
                                      </div>

                                      <div className="mt-auto pt-2">
                                          {isEquipped ? (
                                              <button 
                                                  disabled
                                                  className="px-4 py-2 rounded-xl font-black w-full text-xs border border-emerald-500/30 bg-emerald-950/35 text-emerald-400 cursor-default uppercase tracking-wider"
                                              >
                                                  EQUIPPED
                                              </button>
                                          ) : isUnlocked ? (
                                              <button 
                                                  onClick={() => equipWear(wear.id)}
                                                  className="px-4 py-2 rounded-xl font-black w-full text-xs border border-pink-500 hover:bg-pink-500 text-white transition-all uppercase tracking-wider shadow-[0_0_10px_rgba(236,72,153,0.15)] active:scale-[0.98] cursor-pointer"
                                              >
                                                  EQUIP COSMETIC
                                              </button>
                                          ) : (
                                              <button 
                                                  onClick={() => {
                                                      const success = buyWear(wear.id, wear.cost);
                                                      if (success) {
                                                          audio.playUpgrade();
                                                      }
                                                  }}
                                                  disabled={!canAfford}
                                                  className={`px-4 py-2 rounded-xl font-black w-full text-xs border transition-all uppercase tracking-wider cursor-pointer ${
                                                      canAfford 
                                                      ? 'bg-gradient-to-r from-pink-600 to-pink-500 hover:brightness-110 active:scale-[0.98] text-white border-pink-500/45 shadow-[0_4px_15px_rgba(236,72,153,0.25)]' 
                                                      : 'bg-gray-800/80 cursor-not-allowed opacity-50 text-gray-500 border-transparent'
                                                  }`}
                                              >
                                                  UNLOCK: {wear.cost} POINTS
                                              </button>
                                          )}
                                      </div>
                                  </div>
                              );
                          })}
                      </div>
                  ) : (
                      <div className="w-full max-w-4xl flex flex-col items-center">
                          {/* Stats Overview */}
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full mb-8 bg-gray-950/45 p-4 border border-gray-800/80 rounded-2xl select-none shadow-[0_0_30px_rgba(0,0,0,0.3)] font-cyber">
                              <div className="text-center p-3 border border-gray-800/60 rounded-xl bg-gray-900/30">
                                  <div className="text-[10px] text-gray-500 font-mono tracking-wider">LIFETIME GEMS</div>
                                  <div className="text-lg md:text-2xl font-black text-cyan-400 mt-0.5">{lifetimeGems.toLocaleString()}</div>
                              </div>
                              <div className="text-center p-3 border border-gray-800/60 rounded-xl bg-gray-900/30">
                                  <div className="text-[10px] text-gray-500 font-mono tracking-wider">LIFETIME DISTANCE</div>
                                  <div className="text-lg md:text-2xl font-black text-purple-400 mt-0.5">{lifetimeDistance.toLocaleString()} LY</div>
                              </div>
                              <div className="text-center p-3 border border-gray-800/60 rounded-xl bg-gray-900/30">
                                  <div className="text-[10px] text-gray-400 font-mono tracking-wider font-bold">HIGH SCORE</div>
                                  <div className="text-lg md:text-2xl font-black text-yellow-400 mt-0.5">{highScore.toLocaleString()}</div>
                              </div>
                              <div className="text-center p-3 border border-gray-800/60 rounded-xl bg-gray-900/30">
                                  <div className="text-[10px] text-gray-500 font-mono tracking-wider">MISSION VICTORIES</div>
                                  <div className="text-lg md:text-2xl font-black text-pink-400 mt-0.5">{lifetimeVictories.toLocaleString()}</div>
                              </div>
                          </div>

                          {/* Grid of badges */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full mb-8">
                              {MILESTONE_BADGES.map(badge => {
                                  const isUnlocked = unlockedBadgeIds.includes(badge.id);
                                  const IconComponent = BADGE_ICONS[badge.icon] || Award;
                                  
                                  // Calculate progress
                                  let currentVal = 0;
                                  if (badge.category === 'gems') currentVal = lifetimeGems;
                                  else if (badge.category === 'distance') currentVal = lifetimeDistance;
                                  else if (badge.category === 'score') currentVal = highScore;
                                  else if (badge.category === 'victory') currentVal = lifetimeVictories;
                                  
                                  const percent = Math.min(100, Math.floor((currentVal / badge.targetValue) * 100));

                                  return (
                                      <div 
                                          key={badge.id} 
                                          className={`p-4 md:p-5 rounded-2xl border flex flex-col justify-between transition-all relative overflow-hidden backdrop-blur-sm ${
                                              isUnlocked 
                                              ? 'bg-gradient-to-br from-yellow-500/10 via-amber-500/5 to-transparent border-yellow-500/40 shadow-[0_0_20px_rgba(234,179,8,0.15)]' 
                                              : 'bg-gray-950/45 border-gray-800/80 opacity-70'
                                          }`}
                                      >
                                          {/* Ambient blur back-glow for unlocked badges */}
                                          {isUnlocked && (
                                              <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl -translate-y-6 translate-x-6"></div>
                                          )}

                                          <div>
                                              <div className="flex items-start justify-between mb-3 select-none">
                                                  <div className={`p-2.5 rounded-xl border ${isUnlocked ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-gray-900 border-gray-800'}`}>
                                                      <IconComponent className={`w-5 h-5 md:w-6 md:h-6 ${isUnlocked ? 'text-yellow-400 animate-pulse' : 'text-gray-600'}`} />
                                                  </div>
                                                  {isUnlocked ? (
                                                      <span className="text-[10px] md:text-xs font-black font-cyber bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-2 py-0.5 rounded">
                                                          UNLOCKED
                                                      </span>
                                                  ) : (
                                                      <span className="text-[10px] md:text-xs font-bold font-mono bg-gray-900 text-gray-500 border border-gray-800/80 px-2 py-0.5 rounded flex items-center">
                                                          <Lock className="w-3 h-3 mr-1" /> {percent}%
                                                      </span>
                                                  )}
                                              </div>

                                              <h3 className={`text-base md:text-lg font-black font-cyber tracking-wide ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>
                                                  {badge.name}
                                              </h3>
                                              <p className="text-gray-400 text-xs md:text-sm mt-1 mb-4 leading-relaxed font-sans">
                                                  {badge.description}
                                              </p>
                                          </div>

                                          {/* Progress or Completion metrics */}
                                          <div className="mt-auto pt-3 border-t border-gray-800/40 select-none">
                                              {isUnlocked ? (
                                                  <div className="flex items-center justify-between text-xs text-yellow-400 font-mono font-bold">
                                                      <span>MET: <strong className="text-white">{badge.targetValue.toLocaleString()}</strong></span>
                                                      <span>+{badge.rewardGems} GEMS</span>
                                                  </div>
                                              ) : (
                                                  <div>
                                                      <div className="flex justify-between text-[10px] text-gray-500 font-mono mb-1">
                                                          <span>{currentVal.toLocaleString()} / {badge.targetValue.toLocaleString()}</span>
                                                          <span className="text-cyan-400">+{badge.rewardGems} GEMS</span>
                                                      </div>
                                                      <div className="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden border border-gray-800/40">
                                                          <div 
                                                              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500"
                                                              style={{ width: `${percent}%` }}
                                                          ></div>
                                                      </div>
                                                  </div>
                                              )}
                                          </div>
                                      </div>
                                  );
                              })}
                          </div>
                      </div>
                  )}

                  <button 
                     onClick={closeShop}
                     className="flex items-center mt-4 px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg md:text-xl rounded-xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,0,255,0.4)] hover:shadow-[0_0_30px_rgba(255,0,255,0.6)] font-cyber select-none cursor-pointer"
                  >
                      RESUME MISSION <Play className="ml-2 w-5 h-5 cursor-pointer" fill="white" />
                  </button>
             </div>
        </div>
    );
};

const NotificationsOverlay: React.FC = () => {
    const { notifications, removeNotification } = useStore();

    return (
        <div className="absolute top-28 right-4 z-[150] flex flex-col space-y-3 pointer-events-auto max-w-sm w-full font-sans select-none">
             {notifications.map(notif => (
                 <div 
                     key={notif.id}
                     className="flex items-center space-x-3 bg-gray-950/95 border-2 border-yellow-400 p-4 rounded-xl shadow-[0_0_25px_rgba(234,179,8,0.4)] animate-in slide-in-from-right-10 duration-300 relative overflow-hidden"
                 >
                     <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-yellow-400"></div>
                     <div className="bg-yellow-500/10 p-2 rounded-lg border border-yellow-500/20">
                         <Trophy className="w-6 h-6 text-yellow-400 animate-bounce flex-shrink-0" />
                     </div>
                     <div className="flex-1">
                         <h4 className="text-xs font-black font-cyber text-yellow-400 tracking-wider">MILESTONE UNLOCKED!</h4>
                         <p className="text-xs text-white font-bold mt-0.5 leading-tight">{notif.message.replace('🏆 UNLOCKED: ', '')}</p>
                     </div>
                     <button 
                         onClick={() => removeNotification(notif.id)}
                         className="text-gray-400 hover:text-white transition-colors text-sm font-bold font-mono px-2 cursor-pointer"
                     >
                         ✕
                     </button>
                 </div>
             ))}
        </div>
    );
};

export const HUD: React.FC = () => {
  const { score, lives, maxLives, collectedLetters, status, level, restartGame, startGame, gemsCollected, distance, isImmortalityActive, speed } = useStore();
  const target = ['G', 'E', 'M', 'I', 'N', 'I'];

  // Common container style
  const containerClass = "absolute inset-0 pointer-events-none flex flex-col justify-between p-4 md:p-8 z-50";

  if (status === GameStatus.SHOP) {
      return <ShopScreen />;
  }

  if (status === GameStatus.MENU) {
      return (
          <div className="absolute inset-0 flex items-center justify-center z-[100] bg-black/80 backdrop-blur-sm p-4 pointer-events-auto select-none">
               {/* Card Container */}
               <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,255,255,0.2)] border border-white/10 animate-in zoom-in-95 duration-500">
                 
                 {/* CSS Synthwave Cover Banner */}
                 <div className="relative w-full h-56 bg-gradient-to-b from-[#0a0022] via-[#11003c] to-[#050011] overflow-hidden flex flex-col items-center justify-center border-b border-white/5">
                      {/* Synthwave Retro Grid lines */}
                      <div className="absolute inset-0 opacity-20" style={{
                          backgroundImage: 'linear-gradient(rgba(236,72,153,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(236,72,153,0.3) 1px, transparent 1px)',
                          backgroundSize: '20px 20px',
                          transform: 'perspective(150px) rotateX(60deg) translateY(-20px)',
                          transformOrigin: 'top center'
                      }} />
                      
                      {/* Glowing Sun backdrop */}
                      <div className="absolute w-44 h-44 bg-gradient-to-t from-pink-500 to-yellow-400 rounded-full blur-md opacity-25 -translate-y-4" />
                      
                      {/* Cyber title */}
                      <h1 className="relative z-10 text-5xl md:text-6xl font-black font-cyber tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-300 drop-shadow-[0_0_20px_rgba(236,72,153,0.5)] italic select-none">
                           RUNNER
                      </h1>
                      <div className="text-[10px] font-black text-cyan-400 tracking-[0.4em] font-cyber mt-1.5 uppercase opacity-85">
                           SYNTHWAVE ODYSSEY
                      </div>
                 </div>

                 {/* Controls and Initialization Panel */}
                 <div className="relative w-full bg-[#050011] p-6 pb-8 text-center border-t border-white/5">
                     <button 
                       onClick={() => { audio.init(); startGame(); }}
                       className="w-full group relative px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-black text-xl rounded-xl hover:bg-white/20 transition-all shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:border-cyan-400 overflow-hidden font-cyber cursor-pointer"
                     >
                         <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/40 via-purple-500/40 to-pink-500/40 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                         <span className="relative z-10 tracking-widest flex items-center justify-center">
                             INITIALIZE RUN <Play className="ml-2 w-5 h-5 fill-white animate-pulse" />
                         </span>
                     </button>

                     <p className="text-cyan-400/60 text-[10px] md:text-xs font-mono mt-3 tracking-wider font-bold">
                         [ ARROWS / TOUCH GEMS / SWIPE ]
                     </p>
                 </div>
               </div>
          </div>
      );
  }

  if (status === GameStatus.GAME_OVER) {
      return (
          <div className="absolute inset-0 bg-black/90 z-[100] text-white pointer-events-auto backdrop-blur-sm overflow-y-auto select-none font-cyber">
               <div className="flex flex-col items-center justify-center min-h-full py-8 px-4">
                 <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 mb-6 drop-shadow-[0_0_15px_rgba(239,68,111,0.5)] text-center">GAME OVER</h1>
                 
                 <div className="grid grid-cols-1 gap-3 md:gap-4 text-center mb-8 w-full max-w-md">
                     <div className="bg-gray-900/80 p-3 md:p-4 rounded-xl border border-gray-800 flex items-center justify-between">
                         <div className="flex items-center text-yellow-400 text-sm md:text-base"><Trophy className="mr-2 w-4 h-4 md:w-5 md:h-5"/> LEVEL</div>
                         <div className="text-xl md:text-2xl font-bold font-mono">{level} / 3</div>
                     </div>
                     <div className="bg-gray-900/80 p-3 md:p-4 rounded-xl border border-gray-800 flex items-center justify-between">
                         <div className="flex items-center text-cyan-400 text-sm md:text-base"><Diamond className="mr-2 w-4 h-4 md:w-5 md:h-5"/> GEMS COLLECTED</div>
                         <div className="text-xl md:text-2xl font-bold font-mono">{gemsCollected}</div>
                     </div>
                     <div className="bg-gray-900/80 p-3 md:p-4 rounded-xl border border-gray-800 flex items-center justify-between">
                         <div className="flex items-center text-purple-400 text-sm md:text-base"><MapPin className="mr-2 w-4 h-4 md:w-5 md:h-5"/> DISTANCE</div>
                         <div className="text-xl md:text-2xl font-bold font-mono">{Math.floor(distance)} LY</div>
                     </div>
                      <div className="bg-purple-950/20 p-3 md:p-4 rounded-xl border border-purple-500/30 flex items-center justify-between mt-2 shadow-[0_0_20px_rgba(168,85,247,0.1)]">
                         <div className="flex items-center text-white text-sm md:text-base">TOTAL SCORE</div>
                         <div className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">{score.toLocaleString()}</div>
                     </div>
                 </div>

                 <button 
                   onClick={() => { audio.init(); restartGame(); }}
                   className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg md:text-xl rounded-xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,255,255,0.4)] cursor-pointer"
                 >
                     RUN AGAIN
                 </button>
               </div>
          </div>
      );
  }

  if (status === GameStatus.VICTORY) {
    return (
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/90 to-black/95 z-[100] text-white pointer-events-auto backdrop-blur-md overflow-y-auto select-none animate-fade-in font-cyber">
             <div className="flex flex-col items-center justify-center min-h-full py-8 px-4">
                 <Rocket className="w-16 h-16 md:w-24 md:h-24 text-yellow-400 mb-4 animate-bounce drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]" />
                 <h1 className="text-3xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-500 to-pink-500 mb-2 drop-shadow-[0_0_20px_rgba(255,165,0,0.6)] text-center leading-tight">
                     MISSION COMPLETE
                 </h1>
                 <p className="text-cyan-300 text-sm md:text-2xl font-mono mb-8 tracking-widest text-center">
                     THE ANSWER TO THE UNIVERSE HAS BEEN FOUND
                 </p>
                 
                 <div className="grid grid-cols-1 gap-4 text-center mb-8 w-full max-w-md">
                     <div className="bg-black/60 p-6 rounded-xl border border-yellow-500/30 shadow-[0_0_15px_rgba(255,215,0,0.1)]">
                         <div className="text-xs md:text-sm text-gray-400 mb-1 tracking-wider">FINAL SCORE</div>
                         <div className="text-3xl md:text-4xl font-bold text-yellow-400">{score.toLocaleString()}</div>
                     </div>
                      <div className="grid grid-cols-2 gap-4">
                         <div className="bg-black/60 p-4 rounded-xl border border-white/10">
                             <div className="text-xs text-gray-400">GEMS</div>
                             <div className="text-xl md:text-2xl font-bold text-cyan-400">{gemsCollected}</div>
                         </div>
                         <div className="bg-black/60 p-4 rounded-xl border border-white/10">
                              <div className="text-xs text-gray-400">DISTANCE</div>
                             <div className="text-xl md:text-2xl font-bold text-purple-400">{Math.floor(distance)} LY</div>
                         </div>
                      </div>
                 </div>

                 <button 
                   onClick={() => { audio.init(); restartGame(); }}
                   className="px-8 md:px-12 py-4 md:py-5 bg-white text-black font-black text-lg md:text-xl rounded-xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] tracking-widest cursor-pointer"
                 >
                     RESTART MISSION
                 </button>
             </div>
        </div>
    );
  }

  return (
    <div className={containerClass}>
        {/* Render notification overlays during active run */}
        <NotificationsOverlay />

        {/* Top Bar */}
        <div className="flex justify-between items-start w-full">
            <div className="flex flex-col">
                <div className="text-3xl md:text-5xl font-black text-cyan-400 drop-shadow-[0_0_10px_#00ffff]/40 font-cyber">
                    {score.toLocaleString()} <span className="text-xs md:text-sm text-cyan-500/60 font-sans font-bold">PTS</span>
                </div>
            </div>
            
            <div className="flex space-x-1 md:space-x-2">
                {[...Array(maxLives)].map((_, i) => (
                    <Heart 
                        key={i} 
                        className={`w-6 h-6 md:w-8 md:h-8 ${i < lives ? 'text-pink-500 fill-pink-500' : 'text-gray-800 fill-gray-800'} drop-shadow-[0_0_5px_rgba(255,0,84,0.4)]`} 
                    />
                ))}
            </div>
        </div>
        
        {/* Level Indicator - Top Center */}
        <div className="absolute top-5 left-1/2 transform -translate-x-1/2 text-xs md:text-base text-purple-300 font-bold tracking-widest font-cyber bg-black/60 px-4 py-1.5 rounded-full border border-purple-500/30 backdrop-blur-md z-50 shadow-[0_0_15px_rgba(168,85,247,0.2)] select-none">
            LEVEL {level} <span className="text-gray-500 text-xs font-sans">/ 3</span>
        </div>

        {/* Active Skill Indicator */}
        {isImmortalityActive && (
             <div className="absolute top-28 left-1/2 transform -translate-x-1/2 text-yellow-400 font-black text-lg md:text-2xl animate-pulse flex items-center drop-shadow-[0_0_12px_gold] font-cyber select-none">
                 <Shield className="mr-2 fill-yellow-400" /> IMMORTAL ACTIVE
             </div>
        )}



        {/* Spacer to push content down inside flex column */}
        <div className="flex-1"></div>

        {/* Bottom Panel Display: Real-time Distance, Gems Collected, and Speed */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center bg-black/40 backdrop-blur-md py-2.5 px-4 rounded-full border border-white/5 gap-2 md:gap-0 pointer-events-none select-none mb-4 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
             {/* Distance Tracker */}
             <div className="flex items-center space-x-2 font-cyber">
                 <MapPin className="w-4 h-4 text-purple-400 animate-pulse" />
                 <span className="text-[10px] md:text-xs text-purple-300 font-bold uppercase tracking-wider">DISTANCE: <strong className="text-white text-xs md:text-sm font-mono font-bold leading-none">{distance}</strong> LY</span>
             </div>

             {/* Gems Collected */}
             <div className="flex items-center space-x-2 font-cyber">
                 <Diamond className="w-4 h-4 text-cyan-400 animate-bounce" />
                 <span className="text-[10px] md:text-xs text-cyan-300 font-bold uppercase tracking-wider">GEMS: <strong className="text-white text-xs md:text-sm font-mono font-bold leading-none">{gemsCollected}</strong></span>
              </div>

             {/* Speed Multiplier */}
             <div className="flex items-center space-x-2 font-cyber animate-pulse">
                 <Zap className="w-4 h-4 text-yellow-400" />
                 <span className="text-[10px] md:text-xs text-yellow-400 font-bold uppercase tracking-wider">SPEED: <strong className="text-white text-xs md:text-sm font-mono font-bold leading-none">{Math.round((speed / RUN_SPEED_BASE) * 100)}%</strong></span>
             </div>
        </div>

        {/* Directions Pick - Interactive controller overlay for click/touch accessibility (At absolute bottom) */}
        <div className="w-full flex justify-center items-center gap-4 mb-2 select-none pointer-events-auto">
             <button 
                 onClick={() => window.dispatchEvent(new Event('controls-left'))}
                 className="flex flex-col items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-black/75 hover:bg-cyan-500/10 active:bg-cyan-500/20 border border-cyan-500/25 active:border-cyan-400 rounded-2xl shadow-[0_0_15px_rgba(6,182,212,0.1)] active:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all font-cyber text-cyan-400 group cursor-pointer"
                 title="Move Left (ArrowLeft)"
             >
                 <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 animate-pulse group-active:scale-90" />
                 <span className="text-[8px] font-black font-cyber tracking-wider mt-0.5 text-cyan-400/60 font-sans">LEFT</span>
             </button>

             <button 
                 onClick={() => window.dispatchEvent(new Event('controls-jump'))}
                 className="flex flex-col items-center justify-center w-16 h-16 md:w-18 md:h-18 bg-black/75 hover:bg-pink-500/10 active:bg-pink-500/20 border border-pink-500/25 active:border-pink-400 rounded-2xl shadow-[0_0_15px_rgba(239,68,111,0.15)] active:shadow-[0_0_25px_rgba(239,68,111,0.35)] transition-all font-cyber text-pink-400 -translate-y-2 group cursor-pointer animate-[bounce_3s_infinite]"
                 title="Jump (ArrowUp)"
             >
                 <ArrowUpCircle className="w-6 h-6 md:w-7 md:h-7 group-active:scale-90 text-pink-500 animate-pulse" />
                 <span className="text-[8px] font-black font-cyber tracking-wider mt-0.5 text-pink-400/60 font-sans">JUMP</span>
             </button>

             <button 
                 onClick={() => window.dispatchEvent(new Event('controls-right'))}
                 className="flex flex-col items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-black/75 hover:bg-cyan-500/10 active:bg-cyan-500/20 border border-cyan-500/25 active:border-cyan-400 rounded-2xl shadow-[0_0_15px_rgba(6,182,212,0.1)] active:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all font-cyber text-cyan-400 group cursor-pointer"
                 title="Move Right (ArrowRight)"
             >
                 <ArrowRight className="w-5 h-5 md:w-6 md:h-6 animate-pulse group-active:scale-90" />
                 <span className="text-[8px] font-black font-cyber tracking-wider mt-0.5 text-cyan-400/60 font-sans">RIGHT</span>
             </button>
        </div>
    </div>
  );
};

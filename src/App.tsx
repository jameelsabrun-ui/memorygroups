/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cpu, 
  Coins, 
  Wind, 
  Shirt, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter, 
  MessageCircle,
  Sparkles,
  Calendar,
  BarChart3,
  Zap,
  Layout,
  Target,
  FileText,
  CheckCircle2,
  Copy,
  ExternalLink,
  Users,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HOOKS, CONTENT_PILLARS, AI_PROMPTS, RAMADAN_CALENDAR, YEAR_PLAN, VALIDATION_INDICATORS } from './constants';

// --- Types ---
type BusinessCore = 'Computer' | 'Gold' | 'Parfum' | 'Textile';
type ViewMode = 'Brand' | 'Strategy';
type StrategyTab = 'Audience' | 'Pillars' | 'Hooks' | 'Calendar' | 'Validation';

interface CoreData {
  id: BusinessCore;
  icon: React.ElementType;
  title: string;
  tagline: string;
  description: string;
  color: string;
  bgImage: string;
}

const CORES: CoreData[] = [
  {
    id: 'Computer',
    icon: Cpu,
    title: 'MEMORY TECH',
    tagline: 'The Infrastructure of Innovation',
    description: 'From high-end hardware to AI, IoT, and custom software development. We build the systems that power your future.',
    color: '#3B82F6',
    bgImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'Gold',
    icon: Coins,
    title: 'MEMORY GOLD',
    tagline: 'Wealth That Lasts Generations',
    description: 'Exquisite gold and silver products. Investment-grade precious metals and bespoke jewelry design.',
    color: '#F59E0B',
    bgImage: 'https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'Parfum',
    icon: Wind,
    title: 'MEMORY SCENT',
    tagline: 'The Invisible Signature',
    description: 'Designer fragrances and professional olfactory branding. Crafting scents that trigger deep emotional recall.',
    color: '#EC4899',
    bgImage: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'Textile',
    icon: Shirt,
    title: 'MEMORY FABRIC',
    tagline: 'The Texture of Identity',
    description: 'Premium textiles and avant-garde fashion. We weave quality into every thread of your daily life.',
    color: '#10B981',
    bgImage: 'https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&q=80&w=1000'
  }
];

const ROLES = [
  { id: 'strategist', name: 'Website & Social Media Strategist', icon: Layout, tasks: ['Ecosystem Integration', 'Platform Tactics', 'Automation SOPs'] },
  { id: 'positioning', name: 'Brand Positioning Expert', icon: Target, tasks: ['USP Definition', 'Voice & Tone', 'Visual Identity'] },
  { id: 'content', name: 'Content Strategist', icon: Zap, tasks: ['Pillar Development', 'Viral Growth', 'Engagement'] },
  { id: 'copywriter', name: 'Copywriting Manager', icon: FileText, tasks: ['Hook Generation', 'Caption Writing', 'AI Prompts'] },
  { id: 'validator', name: 'Validator', icon: CheckCircle2, tasks: ['Quality Control', 'Success Indicators', 'Audit'] }
];

const AUDIENCE_SEGMENTS = [
  { name: 'The Tech Visionary', type: 'B2B/B2G', frustration: 'Slow digital transformation', trigger: 'FOMO on AI/IoT efficiency', habit: 'LinkedIn, Tech Blogs' },
  { name: 'The Legacy Investor', type: 'B2C', frustration: 'Inflation & market volatility', trigger: 'Family security & wealth', habit: 'Facebook, News Portals' },
  { name: 'The Scent Enthusiast', type: 'B2C', frustration: 'Generic mass-market smells', trigger: 'Identity & Status', habit: 'Instagram, TikTok' },
  { name: 'The Style Conscious', type: 'B2C', frustration: 'Low-quality fast fashion', trigger: 'Self-expression', habit: 'Pinterest, Instagram' }
];

export default function App() {
  const [activeCore, setActiveCore] = useState<BusinessCore>('Computer');
  const [viewMode, setViewMode] = useState<ViewMode>('Brand');
  const [strategyTab, setStrategyTab] = useState<StrategyTab>('Audience');

  const currentCore = CORES.find(c => c.id === activeCore)!;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-xl">M</span>
          </div>
          <span className="font-bold tracking-tighter text-2xl">MEMORY GROUPS</span>
        </div>
        
        <div className="hidden md:flex gap-4 p-1 bg-white/5 rounded-full border border-white/10">
          <button 
            onClick={() => setViewMode('Brand')}
            className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${viewMode === 'Brand' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
          >
            BRAND HUB
          </button>
          <button 
            onClick={() => setViewMode('Strategy')}
            className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${viewMode === 'Strategy' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
          >
            STRATEGY HUB
          </button>
        </div>

        <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-opacity-90 transition-all">
          CONNECT
        </button>
      </nav>

      <AnimatePresence mode="wait">
        {viewMode === 'Brand' ? (
          <motion.div 
            key="brand-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <main className="relative h-screen flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeCore}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 z-0"
                >
                  <div className="absolute inset-0 bg-black/60 z-10" />
                  <img 
                    src={currentCore.bgImage} 
                    alt={currentCore.title}
                    className="w-full h-full object-cover scale-105"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="container mx-auto px-8 z-20">
                <div className="max-w-4xl">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center gap-4 mb-6"
                  >
                    <div className="h-[1px] w-12 bg-white/40" />
                    <span className="text-sm uppercase tracking-[0.3em] text-white/60">
                      {currentCore.tagline}
                    </span>
                  </motion.div>

                  <motion.h1 
                    key={`title-${activeCore}`}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-7xl md:text-9xl font-bold tracking-tighter mb-8 leading-none"
                  >
                    {currentCore.title.split(' ')[0]}<br />
                    <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>
                      {currentCore.title.split(' ')[1]}
                    </span>
                  </motion.h1>

                  <motion.p 
                    key={`desc-${activeCore}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-xl text-white/70 max-w-xl mb-12 leading-relaxed"
                  >
                    {currentCore.description}
                  </motion.p>

                  <div className="flex gap-6">
                    <button className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold transition-all hover:pr-10">
                      EXPLORE CORE
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-8 py-4 rounded-full border border-white/20 font-bold hover:bg-white/10 transition-all">
                      B2B INQUIRY
                    </button>
                  </div>
                </div>
              </div>

              {/* Vertical Core Selector */}
              <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-12 z-30">
                {CORES.map((core, idx) => (
                  <button
                    key={core.id}
                    onClick={() => setActiveCore(core.id)}
                    className="group relative flex items-center justify-end"
                  >
                    <span className={`mr-4 text-xs font-bold tracking-widest transition-all ${activeCore === core.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
                      0{idx + 1} {core.id.toUpperCase()}
                    </span>
                    <div className={`w-3 h-3 rounded-full border-2 transition-all ${activeCore === core.id ? 'bg-white border-white scale-150' : 'border-white/20 group-hover:border-white/60'}`} />
                  </button>
                ))}
              </div>
            </main>
          </motion.div>
        ) : (
          <motion.div 
            key="strategy-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="pt-32 pb-24 container mx-auto px-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Sidebar: Roles & Sub-nav */}
              <div className="lg:col-span-1 space-y-8">
                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4 px-4">Strategy Menu</h3>
                  {(['Audience', 'Pillars', 'Hooks', 'Calendar', 'Validation'] as StrategyTab[]).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setStrategyTab(tab)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-bold flex items-center justify-between ${strategyTab === tab ? 'bg-white text-black' : 'text-white/40 hover:bg-white/5'}`}
                    >
                      {tab.toUpperCase()}
                      {strategyTab === tab && <ChevronRight className="w-4 h-4" />}
                    </button>
                  ))}
                </div>

                <div className="pt-8 border-t border-white/10">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-6 px-4">Expert Assistants</h3>
                  <div className="space-y-4">
                    {ROLES.map(role => (
                      <div key={role.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center gap-3 mb-3">
                          <role.icon className="w-4 h-4 text-white/60" />
                          <span className="text-sm font-bold">{role.name}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {role.tasks.map(task => (
                            <span key={task} className="text-[10px] px-2 py-1 bg-white/10 rounded-md text-white/60">{task}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Main Content: Strategy Data */}
              <div className="lg:col-span-3 space-y-16">
                <AnimatePresence mode="wait">
                  {strategyTab === 'Audience' && (
                    <motion.section key="audience" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <h2 className="text-4xl font-bold tracking-tight mb-8">Audience Segmentation</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {AUDIENCE_SEGMENTS.map(segment => (
                          <div key={segment.name} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                            <div className="flex justify-between items-center mb-4">
                              <h4 className="text-xl font-bold">{segment.name}</h4>
                              <span className="text-[10px] px-2 py-1 bg-white/10 rounded uppercase font-mono">{segment.type}</span>
                            </div>
                            <div className="space-y-4 text-sm">
                              <div>
                                <span className="text-white/40 block mb-1 uppercase text-[10px] font-mono">Frustration</span>
                                <p className="text-white/80">{segment.frustration}</p>
                              </div>
                              <div>
                                <span className="text-white/40 block mb-1 uppercase text-[10px] font-mono">Emotional Trigger</span>
                                <p className="text-white/80">{segment.trigger}</p>
                              </div>
                              <div className="flex items-center gap-2 text-white/40">
                                <Users className="w-4 h-4" />
                                <span>Habit: {segment.habit}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.section>
                  )}

                  {strategyTab === 'Pillars' && (
                    <motion.section key="pillars" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <h2 className="text-4xl font-bold tracking-tight mb-8">Content Pillars</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {CONTENT_PILLARS.map(pillar => (
                          <div key={pillar.title} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 transition-all">
                            <div className="flex justify-between items-start mb-6">
                              <span className="text-[10px] font-mono px-2 py-1 bg-white text-black rounded uppercase font-bold">{pillar.niche}</span>
                              <span className="text-xs text-white/40 italic">{pillar.psychology}</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                            <p className="text-sm text-white/60 mb-6">{pillar.why}</p>
                            <div className="space-y-2">
                              {pillar.ideas.map((idea, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm text-white/80">
                                  <Zap className="w-3 h-3 text-yellow-400" />
                                  {idea}
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.section>
                  )}

                  {strategyTab === 'Hooks' && (
                    <motion.section key="hooks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <div className="flex justify-between items-end mb-8">
                        <h2 className="text-4xl font-bold tracking-tight">100 Viral Hooks</h2>
                        <button className="flex items-center gap-2 text-xs font-bold text-white/40 hover:text-white transition-colors">
                          <Copy className="w-4 h-4" /> COPY ALL
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.entries(HOOKS).map(([category, items]) => (
                          <div key={category} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                            <h4 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-4">{category}</h4>
                            <ul className="space-y-3">
                              {items.slice(0, 10).map((hook, i) => (
                                <li key={i} className="text-sm text-white/70 flex gap-3">
                                  <span className="text-white/20">{i+1}.</span>
                                  {hook}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.section>
                  )}

                  {strategyTab === 'Calendar' && (
                    <motion.section key="calendar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <h2 className="text-4xl font-bold tracking-tight mb-8">Ramadan 30-Day Calendar</h2>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr className="text-left border-b border-white/10">
                              <th className="pb-4 font-mono text-[10px] uppercase text-white/40">Day</th>
                              <th className="pb-4 font-mono text-[10px] uppercase text-white/40">Core</th>
                              <th className="pb-4 font-mono text-[10px] uppercase text-white/40">Topic</th>
                              <th className="pb-4 font-mono text-[10px] uppercase text-white/40">Hook Preview</th>
                            </tr>
                          </thead>
                          <tbody>
                            {RAMADAN_CALENDAR.map(item => (
                              <tr key={item.day} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="py-4 font-bold">D{item.day}</td>
                                <td className="py-4"><span className="text-[10px] px-2 py-1 bg-white/10 rounded">{item.core}</span></td>
                                <td className="py-4 text-sm">{item.topic}</td>
                                <td className="py-4 text-sm text-white/50 italic">"{item.hook}"</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </motion.section>
                  )}

                  {strategyTab === 'Validation' && (
                    <motion.section key="validation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <h2 className="text-4xl font-bold tracking-tight mb-8">Validation Framework</h2>
                      <div className="space-y-6">
                        {VALIDATION_INDICATORS.map(item => (
                          <div key={item.step} className="p-8 rounded-2xl bg-white/5 border border-white/10">
                            <h4 className="text-xl font-bold mb-6 flex items-center gap-3">
                              <ShieldCheck className="w-6 h-6 text-green-400" />
                              {item.step}
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                              <div>
                                <span className="text-green-400 text-[10px] font-mono uppercase block mb-2">Success Indicator</span>
                                <p className="text-sm text-white/70">{item.success}</p>
                              </div>
                              <div>
                                <span className="text-red-400 text-[10px] font-mono uppercase block mb-2">Failure Warning</span>
                                <p className="text-sm text-white/70">{item.fail}</p>
                              </div>
                              <div>
                                <span className="text-blue-400 text-[10px] font-mono uppercase block mb-2">Checklist Question</span>
                                <p className="text-sm text-white/70 font-bold italic">"{item.check}"</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.section>
                  )}
                </AnimatePresence>

                {/* AI Prompts Section (Always visible at bottom of strategy) */}
                <section className="pt-16 border-t border-white/10">
                  <h2 className="text-4xl font-bold tracking-tight mb-8">AI Export Instructions</h2>
                  <div className="grid grid-cols-1 gap-6">
                    {Object.entries(AI_PROMPTS).map(([type, prompt]) => (
                      <div key={type} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row gap-6 items-center">
                        <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                          <Sparkles className="w-8 h-8" />
                        </div>
                        <div className="grow">
                          <h4 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-2">{type} PROMPT</h4>
                          <code className="text-sm text-green-400 bg-black/40 p-3 rounded block border border-white/5">
                            {prompt}
                          </code>
                        </div>
                        <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all">
                          <Copy className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black">
        <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-white/40 text-sm">
            © 2026 MEMORY GROUPS. CREATE BRANDS WORTH REMEMBERING.
          </div>
          <div className="flex gap-6">
            <Instagram className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
            <Facebook className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
            <Twitter className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
            <MessageCircle className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
}

function AutomationCard({ icon: Icon, title, desc, status }: { icon: any, title: string, desc: string, status: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-white/40 text-sm mb-6">{desc}</p>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/60">{status}</span>
      </div>
    </div>
  );
}

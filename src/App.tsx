/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Github, Twitter, Info } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center py-8 px-4">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-pink/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-cyan/10 blur-[120px] rounded-full animate-pulse delay-700" />
        
        {/* Scanlines Effect */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%' }} />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-6xl flex justify-between items-center mb-12">
        <div className="flex flex-col">
          <h1 className="text-4xl md:text-6xl font-black italic tracking-tightest leading-none">
            <span className="text-white">NEON</span>
            <span className="text-neon-cyan neon-glow-cyan ml-2">PULSE</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.5em] text-white/40 mt-1 font-bold">Arcade x Audio Integration</p>
        </div>
        
        <div className="hidden md:flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-white/40">Status</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-neon-lime animate-pulse shadow-[0_0_8px_#39ff14]" />
              <span className="text-xs font-mono font-bold">SYSTEM_ONLINE</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
        {/* Snake Game Section */}
        <section className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-4 mb-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <Info size={12} className="text-neon-cyan" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/60">Press SPACE to Start Game</span>
            </div>
            <SnakeGame />
          </motion.div>
        </section>

        {/* Music Player Section */}
        <aside className="flex flex-col gap-8 items-center lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <MusicPlayer />
          </motion.div>

          {/* Social / Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            <a href="#" className="p-4 bg-dark-surface rounded-xl border border-white/5 hover:border-white/20 transition-all group">
              <Github className="text-white/40 group-hover:text-white transition-colors mb-3" size={20} />
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Source</p>
              <p className="text-[9px] text-white/30 truncate">github.com/neon-pulse</p>
            </a>
            <a href="#" className="p-4 bg-dark-surface rounded-xl border border-white/5 hover:border-white/20 transition-all group">
              <Twitter className="text-white/40 group-hover:text-neon-cyan transition-colors mb-3" size={20} />
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Updates</p>
              <p className="text-[9px] text-white/30 truncate">twitter.com/neonsignal</p>
            </a>
          </motion.div>
        </aside>
      </div>

      {/* Background Logo Watermark */}
      <div className="fixed bottom-[-10%] right-[-5%] text-[15vw] font-black italic text-white/5 pointer-events-none select-none z-[-1]">
        PULSE
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-12 text-[10px] text-white/20 uppercase tracking-[0.5em] font-bold">
        © 2026 NEON PULSE TECHNOLOGIES // ASIA-SOUTHEAST-1
      </footer>
    </main>
  );
}

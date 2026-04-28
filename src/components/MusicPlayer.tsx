import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, ListMusic, Music2 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "VIRTUAL HORIZON",
    artist: "NEON SIGNAL",
    duration: "3:42",
    color: "neon-pink",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&h=400&fit=crop"
  },
  {
    id: 2,
    title: "DATA DRIFT",
    artist: "CYAN PULSE",
    duration: "4:15",
    color: "neon-cyan",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&h=400&fit=crop"
  },
  {
    id: 3,
    title: "GRID BREAKER",
    artist: "LIME LUMINANCE",
    duration: "3:58",
    color: "neon-lime",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&h=400&fit=crop"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  
  const currentTrack = TRACKS[currentTrackIndex];

  // Auto-progress simulation
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            handleNext();
            return 0;
          }
          return p + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handleBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-[400px] bg-dark-surface rounded-2xl overflow-hidden shadow-2xl border border-white/5">
      {/* Visualizer Header */}
      <div className="h-48 relative overflow-hidden group">
        <motion.img 
          key={currentTrack.cover}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          src={currentTrack.cover} 
          alt={currentTrack.title}
          className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-transparent" />
        
        {/* Animated Bar Visualizer */}
        <div className="absolute bottom-4 left-6 right-6 flex items-end gap-1 h-12">
          {Array.from({ length: 32 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isPlaying ? [10, Math.random() * 40 + 10, 10] : 4 
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 0.5 + Math.random() * 0.5,
                ease: "easeInOut"
              }}
              className={`flex-1 rounded-t-sm bg-${currentTrack.color === 'neon-pink' ? 'neon-pink' : currentTrack.color === 'neon-cyan' ? 'neon-cyan' : 'neon-lime'} opacity-60`}
            />
          ))}
        </div>
      </div>

      {/* Info & Controls */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-white/40 font-bold uppercase mb-1 block">Now Playing</span>
            <h3 className="text-xl font-bold tracking-tight text-white mb-1">{currentTrack.title}</h3>
            <p className="text-sm font-medium text-white/50 uppercase tracking-widest">{currentTrack.artist}</p>
          </div>
          <button 
            onClick={() => setIsPlaylistOpen(!isPlaylistOpen)}
            className={`p-2 rounded-lg transition-colors ${isPlaylistOpen ? 'bg-neon-cyan/20 text-neon-cyan' : 'text-white/40 hover:text-white'}`}
          >
            <ListMusic size={20} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden relative">
            <motion.div 
              className={`h-full bg-neon-cyan shadow-[0_0_10px_#00ffff]`}
              style={{ width: `${progress}%` }}
              layoutId="progress"
            />
          </div>
          <div className="flex justify-between mt-2 font-mono text-[10px] text-white/30 tracking-widest">
            <span>0:45</span>
            <span>{currentTrack.duration}</span>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-between">
          <button className="text-white/40 hover:text-white transition-colors">
            <Volume2 size={18} />
          </button>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={handleBack}
              className="p-2 text-white/60 hover:text-white hover:scale-110 transition-all active:scale-95"
            >
              <SkipBack size={24} fill="currentColor" />
            </button>
            <motion.button 
              onClick={() => setIsPlaying(!isPlaying)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,255,255,0.4)]"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} className="ml-1" fill="currentColor" />}
            </motion.button>
            <button 
              onClick={handleNext}
              className="p-2 text-white/60 hover:text-white hover:scale-110 transition-all active:scale-95"
            >
              <SkipForward size={24} fill="currentColor" />
            </button>
          </div>

          <button className="text-white/40 hover:text-white transition-colors">
            <Music2 size={18} />
          </button>
        </div>
      </div>

      {/* Playlist Drawer */}
      <AnimatePresence>
        {isPlaylistOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="bg-black/40 backdrop-blur-md border-t border-white/5 overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {TRACKS.map((track, i) => (
                <button
                  key={track.id}
                  onClick={() => {
                    setCurrentTrackIndex(i);
                    setIsPlaylistOpen(false);
                    setIsPlaying(true);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                    currentTrackIndex === i ? 'bg-white/10 text-white' : 'text-white/40 hover:bg-white/5 hover:text-white/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs opacity-40">{(i + 1).toString().padStart(2, '0')}</span>
                    <div className="text-left">
                      <p className="text-sm font-bold tracking-wide">{track.title}</p>
                      <p className="text-[10px] uppercase tracking-widest leading-none">{track.artist}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono opacity-50">{track.duration}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

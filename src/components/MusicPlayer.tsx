import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Disc3 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Cybernetic Pulse",
    artist: "AI Generator Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Neon Overdrive",
    artist: "AI Generator Beta",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "Synthwave Dreams",
    artist: "AI Generator Gamma",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  }, []);

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="w-full max-w-2xl mx-auto bg-[#020202] border-4 border-[#00ffff] p-6 shadow-[8px_8px_0px_#ff00ff] relative">
      {/* Decorative corner pieces */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#ff00ff]" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#ff00ff]" />

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={playNext}
        preload="metadata"
      />
      
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-6">
        <div className="flex items-center space-x-4 w-full md:w-auto overflow-hidden border-2 border-[#ff00ff] p-2 bg-[#020202]">
          <div className="w-12 h-12 bg-[#ff00ff] flex items-center justify-center animate-spin" style={{ animationDuration: '3s' }}>
            <Disc3 className="w-8 h-8 text-[#020202]" />
          </div>
          <div className="flex flex-col truncate pr-4">
            <h3 className="text-[#00ffff] font-bold text-xl truncate uppercase glitch-text" data-text={currentTrack.title}>{currentTrack.title}</h3>
            <p className="text-[#ffffff] text-sm truncate uppercase">USR: {currentTrack.artist}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 border-2 border-[#00ffff] p-2 bg-[#020202]">
          <button onClick={toggleMute} className="text-[#ff00ff] hover:text-[#ffffff]">
            {isMuted || volume === 0 ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-24 h-2 bg-[#020202] border border-[#ff00ff] appearance-none cursor-pointer accent-[#00ffff]"
          />
        </div>
      </div>

      <div className="flex items-center justify-center space-x-8 border-t-2 border-dashed border-[#ff00ff] pt-6">
        <button 
          onClick={playPrev}
          className="p-2 bg-[#020202] border-2 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-[#020202] transition-none"
        >
          <SkipBack className="w-8 h-8" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="p-4 bg-[#ff00ff] border-4 border-[#00ffff] text-[#020202] hover:bg-[#ffffff] hover:border-[#ff00ff] transition-none shadow-[4px_4px_0px_#00ffff]"
        >
          {isPlaying ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10 ml-2" />}
        </button>
        
        <button 
          onClick={playNext}
          className="p-2 bg-[#020202] border-2 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-[#020202] transition-none"
        >
          <SkipForward className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#020202] text-[#00ffff] font-mono flex flex-col relative overflow-hidden crt-flicker">
      <div className="scanlines" />
      <div className="static-noise" />
      
      {/* Header */}
      <header className="w-full p-4 flex items-center justify-between z-10 border-b-4 border-[#ff00ff] bg-[#020202]">
        <div className="flex items-center space-x-4">
          <div className="p-2 bg-[#00ffff] text-[#020202] border-2 border-[#00ffff]">
            <Terminal className="w-8 h-8" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold tracking-widest text-[#00ffff] glitch-text" data-text="SYS.SNAKE_OS">
              SYS.SNAKE_OS
            </h1>
            <span className="text-[#ff00ff] text-sm tracking-widest">V. 9.9.9 // GLITCH_PROTOCOL</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="px-6 py-2 border-2 border-[#00ffff] bg-[#020202] flex items-center space-x-4 shadow-[4px_4px_0px_#ff00ff]">
            <span className="text-[#ff00ff] text-xl font-bold tracking-widest">SCORE_</span>
            <span className="text-3xl font-bold text-[#00ffff]">{score.toString().padStart(4, '0')}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 z-10 w-full max-w-5xl mx-auto gap-8">
        <div className="w-full flex-1 flex items-center justify-center min-h-[400px]">
          <div className="w-full max-w-2xl">
            <SnakeGame onScoreChange={setScore} />
          </div>
        </div>

        <div className="w-full pb-8">
          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}

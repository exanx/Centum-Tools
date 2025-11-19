import React, { useState, useEffect } from 'react';
import { GlassButton, GlassCard } from '../components/GlassUI';
import { Play, Pause, RotateCcw, Flag, Globe } from 'lucide-react';

export const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  useEffect(() => {
    let int: any;
    if (running) int = setInterval(() => setTime(t => t + 10), 10);
    return () => clearInterval(int);
  }, [running]);

  const fmt = (ms: number) => {
    const m = Math.floor(ms / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const cent = Math.floor((ms % 1000) / 10);
    return (
      <div className="flex items-baseline justify-center font-mono tabular-nums">
        <span className="w-16 text-right">{m.toString().padStart(2, '0')}</span>
        <span className="opacity-50 mx-1">:</span>
        <span className="w-16 text-center">{s.toString().padStart(2, '0')}</span>
        <span className="opacity-50 mx-1">.</span>
        <span className="w-12 text-left text-5xl">{cent.toString().padStart(2, '0')}</span>
      </div>
    );
  };

  const lap = () => {
    setLaps([time, ...laps]);
  };

  const reset = () => {
    setRunning(false);
    setTime(0);
    setLaps([]);
  };

  return (
    <div className="flex flex-col items-center py-6 h-full">
      <div className="text-7xl font-bold mb-8 tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-purple-400 drop-shadow-2xl">
        {fmt(time)}
      </div>
      
      <div className="flex gap-6 mb-8">
        <GlassButton onClick={() => setRunning(!running)} className={`w-20 h-20 rounded-full !p-0 flex items-center justify-center shadow-xl border-2 ${running ? 'bg-red-500/10 border-red-500 text-red-400' : 'bg-green-500/10 border-green-500 text-green-400'}`}>
          {running ? <Pause size={32} fill="currentColor" /> : <Play size={32} className="ml-1" fill="currentColor" />}
        </GlassButton>
        <GlassButton onClick={running ? lap : reset} disabled={!running && time === 0} className="w-20 h-20 rounded-full !p-0 flex items-center justify-center bg-white/5 border-white/10 hover:bg-white/10">
          {running ? <Flag size={28} /> : <RotateCcw size={28} />}
        </GlassButton>
      </div>

      <div className="w-full max-w-md flex-1 overflow-hidden flex flex-col">
         {laps.length > 0 && (
           <div className="grid grid-cols-3 text-xs text-gray-500 uppercase tracking-wider mb-2 px-4">
             <span>Lap</span>
             <span className="text-center">Split</span>
             <span className="text-right">Total</span>
           </div>
         )}
         <div className="overflow-y-auto space-y-2 pr-1 flex-1 no-scrollbar">
            {laps.map((l, i) => (
              <div key={i} className="grid grid-cols-3 items-center p-3 bg-white/5 rounded-xl border border-white/5 text-sm font-mono">
                 <span className="text-gray-400">#{laps.length - i}</span>
                 <span className="text-center text-gray-300">
                   {i === laps.length - 1 ? fmt(l) : fmt(l - laps[i+1])}
                 </span>
                 <span className="text-right text-white font-medium">
                   {fmt(l)}
                 </span>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export const WorldClock = () => {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const cities = [
    { name: 'New York', tz: 'America/New_York', code: 'NYC' },
    { name: 'London', tz: 'Europe/London', code: 'LON' },
    { name: 'Paris', tz: 'Europe/Paris', code: 'PAR' },
    { name: 'Tokyo', tz: 'Asia/Tokyo', code: 'TYO' },
    { name: 'Sydney', tz: 'Australia/Sydney', code: 'SYD' },
    { name: 'Dubai', tz: 'Asia/Dubai', code: 'DXB' },
    { name: 'Los Angeles', tz: 'America/Los_Angeles', code: 'LAX' },
    { name: 'UTC', tz: 'UTC', code: 'UTC' },
  ];

  const getOffset = (tz: string) => {
    try {
      const now = new Date();
      const local = new Date(now.toLocaleString('en-US', { timeZone: undefined }));
      const target = new Date(now.toLocaleString('en-US', { timeZone: tz }));
      const diff = (target.getTime() - local.getTime()) / 3600000;
      return diff === 0 ? 'Same Time' : diff > 0 ? `+${diff}h` : `${diff}h`;
    } catch { return ''; }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {cities.map(c => {
        const timeStr = time.toLocaleTimeString('en-US', { timeZone: c.tz, hour: '2-digit', minute: '2-digit' });
        const dateStr = time.toLocaleDateString('en-US', { timeZone: c.tz, weekday: 'short', month: 'short', day: 'numeric' });
        const day = time.toLocaleTimeString('en-US', { timeZone: c.tz, hour12: false }).split(':')[0];
        const isNight = Number(day) < 6 || Number(day) > 18;

        return (
          <GlassCard key={c.name} className="flex justify-between items-center py-5 group hover:bg-white/10">
            <div>
              <div className="flex items-center gap-2 text-gray-400 text-xs font-bold tracking-wider uppercase mb-1">
                <Globe size={12} className={isNight ? 'text-blue-900' : 'text-yellow-500'} />
                {c.code} • {getOffset(c.tz)}
              </div>
              <div className="text-lg font-medium text-gray-200">{c.name}</div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-mono font-bold text-white tracking-tight">{timeStr}</div>
              <div className="text-xs text-gray-500 mt-1">{dateStr}</div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
};

export const AgeCalculator = () => {
  const [birth, setBirth] = useState('');
  const [age, setAge] = useState<{y: number, m: number, d: number, nextB: number} | null>(null);

  useEffect(() => {
    if (!birth) return;
    const b = new Date(birth);
    const now = new Date();
    const diff = now.getTime() - b.getTime();
    const date = new Date(diff);
    
    // Next birthday
    const next = new Date(now.getFullYear(), b.getMonth(), b.getDate());
    if (next < now) next.setFullYear(now.getFullYear() + 1);
    const daysToNext = Math.ceil((next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    setAge({
      y: Math.abs(date.getUTCFullYear() - 1970),
      m: date.getUTCMonth(),
      d: date.getUTCDate() - 1,
      nextB: daysToNext
    });
  }, [birth]);

  return (
    <div className="max-w-md mx-auto space-y-8">
      <div>
        <label className="block text-sm text-gray-400 mb-2">Date of Birth</label>
        <input 
          type="date" 
          className="w-full bg-white/10 border border-white/20 rounded-2xl p-4 text-white invert-calendar text-lg outline-none focus:border-blue-500 transition-colors"
          onChange={(e) => setBirth(e.target.value)}
        />
      </div>
      {age && (
        <>
          <div className="grid grid-cols-3 gap-4 text-center">
             <GlassCard className="py-6">
               <div className="text-4xl font-bold text-blue-400 mb-1">{age.y}</div>
               <div className="text-xs text-gray-400 uppercase tracking-wider">Years</div>
             </GlassCard>
             <GlassCard className="py-6">
               <div className="text-4xl font-bold text-purple-400 mb-1">{age.m}</div>
               <div className="text-xs text-gray-400 uppercase tracking-wider">Months</div>
             </GlassCard>
             <GlassCard className="py-6">
               <div className="text-4xl font-bold text-pink-400 mb-1">{age.d}</div>
               <div className="text-xs text-gray-400 uppercase tracking-wider">Days</div>
             </GlassCard>
          </div>
          <GlassCard className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
            <span className="text-gray-300">Next Birthday In</span>
            <span className="text-2xl font-bold text-white">{age.nextB} Days 🎂</span>
          </GlassCard>
        </>
      )}
    </div>
  );
};
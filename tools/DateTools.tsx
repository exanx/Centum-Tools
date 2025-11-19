import React, { useState, useEffect } from 'react';
import { GlassButton, GlassInput, GlassCard } from '../components/GlassUI';
import { Play, Pause, RotateCcw } from 'lucide-react';

// --- Existing Tools ---

export const DateDiff = () => {
  const [d1, setD1] = useState('');
  const [d2, setD2] = useState('');
  
  const diff = (d1 && d2) ? Math.abs(new Date(d1).getTime() - new Date(d2).getTime()) : 0;
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Start Date</label>
          <input type="date" className="w-full bg-white/10 border border-white/20 rounded-xl p-3 invert-calendar" onChange={e => setD1(e.target.value)} />
        </div>
        <div>
          <label className="text-xs text-gray-400 mb-1 block">End Date</label>
          <input type="date" className="w-full bg-white/10 border border-white/20 rounded-xl p-3 invert-calendar" onChange={e => setD2(e.target.value)} />
        </div>
      </div>
      {d1 && d2 && (
        <div className="text-center py-8">
           <div className="text-6xl font-bold text-blue-400 mb-2">{days}</div>
           <div className="text-gray-400">Days Difference</div>
           <div className="text-xs text-gray-500 mt-2">{(days/7).toFixed(1)} weeks • {(days/30.44).toFixed(1)} months</div>
        </div>
      )}
    </div>
  );
};

export const UnixTime = () => {
  const [now, setNow] = useState(Math.floor(Date.now() / 1000));
  const [input, setInput] = useState('');
  
  useEffect(() => {
    const i = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="text-gray-400 mb-2">Current Unix Timestamp</div>
        <div className="text-4xl font-mono font-bold text-green-400">{now}</div>
      </div>
      <div className="space-y-4 bg-white/5 p-6 rounded-2xl">
        <div className="text-lg font-semibold">Converter</div>
        <GlassInput value={input} onChange={e => setInput(e.target.value)} placeholder="Enter timestamp..." />
        <div className="text-center text-xl text-blue-300">
          {input ? new Date(Number(input) * 1000).toLocaleString() : 'Enter timestamp above'}
        </div>
      </div>
    </div>
  );
};

export const Timer = () => {
  const [min, setMin] = useState(5);
  const [sec, setSec] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let i: any;
    if (active && timeLeft > 0) {
      i = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setActive(false);
    }
    return () => clearInterval(i);
  }, [active, timeLeft]);

  const start = () => {
    setTimeLeft(min * 60 + sec);
    setActive(true);
  };

  const fmt = (t: number) => {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
  };

  return (
    <div className="text-center max-w-md mx-auto">
      {active || timeLeft > 0 ? (
        <div className="py-10">
           <div className="text-8xl font-mono font-bold text-blue-400 mb-8">{fmt(timeLeft)}</div>
           <div className="flex justify-center gap-4">
             <GlassButton onClick={() => setActive(!active)} className="w-16 h-16 rounded-full flex items-center justify-center">
                {active ? <Pause /> : <Play />}
             </GlassButton>
             <GlassButton onClick={() => {setActive(false); setTimeLeft(0);}} className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
                <RotateCcw />
             </GlassButton>
           </div>
        </div>
      ) : (
        <div className="space-y-8 py-10">
           <div className="flex items-center justify-center gap-4">
              <div className="flex flex-col">
                 <input type="number" value={min} onChange={e => setMin(Math.max(0, Number(e.target.value)))} className="bg-transparent text-5xl font-bold text-center w-24 border-b border-white/20 outline-none focus:border-blue-500 transition-colors" />
                 <span className="text-xs text-gray-400 mt-1">MIN</span>
              </div>
              <span className="text-4xl text-gray-500">:</span>
              <div className="flex flex-col">
                 <input type="number" value={sec} onChange={e => setSec(Math.max(0, Math.min(59, Number(e.target.value))))} className="bg-transparent text-5xl font-bold text-center w-24 border-b border-white/20 outline-none focus:border-blue-500 transition-colors" />
                 <span className="text-xs text-gray-400 mt-1">SEC</span>
              </div>
           </div>
           
           <div className="flex justify-center gap-2">
              {[1, 5, 10, 30].map(m => (
                <button 
                  key={m}
                  onClick={() => setMin(m)}
                  className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors"
                >
                  {m}m
                </button>
              ))}
           </div>

           <GlassButton onClick={start} className="w-full py-4 text-lg bg-blue-600 hover:bg-blue-500">Start Timer</GlassButton>
        </div>
      )}
    </div>
  );
};

export const Pomodoro = () => {
  const [mode, setMode] = useState<'work'|'break'>('work');
  const [time, setTime] = useState(25 * 60);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let i: any;
    if (active && time > 0) i = setInterval(() => setTime(t => t - 1), 1000);
    else if (time === 0) {
       setActive(false);
    }
    return () => clearInterval(i);
  }, [active, time]);

  const reset = (m: 'work'|'break') => {
    setMode(m);
    setTime(m === 'work' ? 25*60 : 5*60);
    setActive(false);
  };

  return (
    <div className="text-center py-8">
      <div className="flex justify-center gap-2 mb-8 bg-white/5 p-1 rounded-xl inline-flex">
        <button onClick={() => reset('work')} className={`px-6 py-2 rounded-lg transition-colors ${mode === 'work' ? 'bg-red-500/20 text-red-400' : 'text-gray-400'}`}>Focus</button>
        <button onClick={() => reset('break')} className={`px-6 py-2 rounded-lg transition-colors ${mode === 'break' ? 'bg-green-500/20 text-green-400' : 'text-gray-400'}`}>Break</button>
      </div>
      <div className={`text-9xl font-bold font-mono mb-8 ${mode === 'work' ? 'text-red-400' : 'text-green-400'}`}>
        {Math.floor(time / 60).toString().padStart(2,'0')}:{Math.floor(time % 60).toString().padStart(2,'0')}
      </div>
      <div className="flex justify-center gap-4">
        <GlassButton onClick={() => setActive(!active)} className="w-20 h-20 rounded-full flex items-center justify-center text-xl">
          {active ? <Pause size={32}/> : <Play size={32} className="ml-1"/>}
        </GlassButton>
        <GlassButton onClick={() => reset(mode)} className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white">
          <RotateCcw size={24} />
        </GlassButton>
      </div>
    </div>
  );
};

// --- New Tools ---

export const WorkDayCalc = () => {
  const [start, setStart] = useState('');
  const [days, setDays] = useState('5');
  const [res, setRes] = useState('');

  useEffect(() => {
    if (start && days) {
      let count = 0;
      let d = new Date(start);
      const target = parseInt(days);
      while (count < target) {
        d.setDate(d.getDate() + 1);
        if (d.getDay() !== 0 && d.getDay() !== 6) count++;
      }
      setRes(d.toDateString());
    }
  }, [start, days]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
         <input type="date" onChange={e => setStart(e.target.value)} className="bg-white/10 rounded-xl p-3 invert-calendar text-white" />
         <GlassInput type="number" value={days} onChange={e => setDays(e.target.value)} placeholder="Working Days" />
      </div>
      <div className="text-center py-8 bg-white/5 rounded-2xl">
         <div className="text-gray-400 text-sm mb-2">Target Date</div>
         <div className="text-3xl font-bold text-blue-300">{res || 'Select date'}</div>
      </div>
    </div>
  );
};

export const WeekNumber = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  const getWeek = (d: Date) => {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  };

  return (
    <div className="space-y-8 text-center">
      <input type="date" value={date} onChange={e => setDate(e.target.value)} className="bg-white/10 rounded-xl p-3 invert-calendar text-white text-xl" />
      <div className="p-10 bg-blue-500/20 rounded-full w-48 h-48 flex items-center justify-center mx-auto border-4 border-blue-500/30">
         <div>
           <div className="text-6xl font-bold text-white">{getWeek(new Date(date))}</div>
           <div className="text-blue-300 uppercase text-sm tracking-widest mt-1">Week #</div>
         </div>
      </div>
    </div>
  );
};

export const LeapYear = () => {
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
  const y = parseInt(year);

  return (
    <div className="space-y-8 text-center max-w-xs mx-auto">
       <GlassInput type="number" value={year} onChange={e => setYear(e.target.value)} className="text-center text-2xl" />
       <div className={`p-8 rounded-2xl text-3xl font-bold transition-colors ${isLeap(y) ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
         {isLeap(y) ? 'LEAP YEAR' : 'NOT LEAP YEAR'}
       </div>
    </div>
  );
};

export const TimeToDecimal = () => {
  const [h, setH] = useState('1');
  const [m, setM] = useState('30');

  return (
    <div className="space-y-8 text-center max-w-xs mx-auto">
       <div className="flex gap-2 items-center">
         <GlassInput type="number" value={h} onChange={e => setH(e.target.value)} className="text-center" placeholder="HH" />
         <span className="text-2xl">:</span>
         <GlassInput type="number" value={m} onChange={e => setM(e.target.value)} className="text-center" placeholder="MM" />
       </div>
       <div className="bg-white/5 p-6 rounded-2xl">
          <div className="text-4xl font-bold text-blue-400">
            {(parseFloat(h||'0') + parseFloat(m||'0')/60).toFixed(2)}
          </div>
          <div className="text-gray-400 text-xs mt-2">HOURS</div>
       </div>
    </div>
  );
};
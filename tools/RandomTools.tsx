import React, { useState } from 'react';
import { GlassButton, GlassCard, GlassInput, GlassTextArea } from '../components/GlassUI';
import { Dices, Sparkles } from 'lucide-react';

// --- Existing Tools ---

export const DiceRoller = () => {
  const [dice, setDice] = useState([1]);
  const [rolling, setRolling] = useState(false);

  const roll = () => {
    setRolling(true);
    const count = dice.length;
    let i = 0;
    const interval = setInterval(() => {
      setDice(Array(count).fill(0).map(() => Math.floor(Math.random() * 6) + 1));
      i++;
      if (i > 10) {
        clearInterval(interval);
        setRolling(false);
      }
    }, 50);
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="flex flex-wrap justify-center gap-4">
        {dice.map((d, i) => (
          <div key={i} className={`w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl transition-transform ${rolling ? 'rotate-12 scale-110' : ''}`}>
            <span className="text-4xl font-bold text-black">{d}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-4 items-center">
         <GlassButton onClick={() => setDice([...dice, 1])} disabled={dice.length >= 6}>+ Die</GlassButton>
         <GlassButton onClick={() => setDice(dice.slice(0, -1))} disabled={dice.length <= 1}>- Die</GlassButton>
      </div>
      <GlassButton onClick={roll} className="w-full max-w-xs py-4 bg-blue-600 hover:bg-blue-500 text-white text-lg">
        <Dices className="mr-2" /> ROLL
      </GlassButton>
    </div>
  );
};

export const ColorPicker = () => {
  const [color, setColor] = useState('#3b82f6');

  return (
    <div className="space-y-6">
      <div className="h-32 w-full rounded-2xl shadow-lg border border-white/10" style={{backgroundColor: color}}></div>
      <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl">
        <input 
          type="color" 
          value={color} 
          onChange={e => setColor(e.target.value)}
          className="w-12 h-12 rounded-lg cursor-pointer bg-transparent border-0"
        />
        <div className="flex-1 font-mono text-xl">{color.toUpperCase()}</div>
        <GlassButton onClick={() => navigator.clipboard.writeText(color)}>Copy</GlassButton>
      </div>
      <div className="grid grid-cols-3 gap-2">
         {[...Array(9)].map((_,i) => {
           const c = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6,'0');
           return <button key={i} onClick={() => setColor(c)} className="h-12 rounded-lg" style={{backgroundColor: c}} />
         })}
      </div>
    </div>
  );
};

export const CoinFlip = () => {
  const [side, setSide] = useState<'HEADS'|'TAILS'|'?'>('?');
  const [flipping, setFlipping] = useState(false);

  const flip = () => {
    setFlipping(true);
    setSide('?');
    setTimeout(() => {
      setSide(Math.random() > 0.5 ? 'HEADS' : 'TAILS');
      setFlipping(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center py-10 gap-8">
      <div className={`w-40 h-40 rounded-full bg-yellow-500 border-4 border-yellow-300 flex items-center justify-center shadow-[0_0_50px_rgba(234,179,8,0.5)] transition-all duration-1000 ${flipping ? 'animate-spin' : ''}`}>
         <span className="text-3xl font-bold text-yellow-900">{side}</span>
      </div>
      <GlassButton onClick={flip} disabled={flipping} className="px-10 py-4 text-xl">FLIP COIN</GlassButton>
    </div>
  );
};

export const RandomNumber = () => {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [res, setRes] = useState<number|null>(null);

  const gen = () => {
     setRes(Math.floor(Math.random() * (max - min + 1)) + min);
  };

  return (
    <div className="max-w-sm mx-auto text-center space-y-6">
      <div className="flex gap-4">
        <GlassInput type="number" value={min} onChange={e => setMin(Number(e.target.value))} placeholder="Min" />
        <GlassInput type="number" value={max} onChange={e => setMax(Number(e.target.value))} placeholder="Max" />
      </div>
      <div className="h-32 flex items-center justify-center bg-white/5 rounded-2xl border border-white/10">
         <span className="text-6xl font-bold text-blue-400">{res !== null ? res : '-'}</span>
      </div>
      <GlassButton onClick={gen} className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-500">Generate</GlassButton>
    </div>
  );
};

export const DecisionMaker = () => {
  const [opts, setOpts] = useState('');
  const [res, setRes] = useState('');
  const [thinking, setThinking] = useState(false);

  const decide = () => {
    const list = opts.split('\n').filter(x => x.trim());
    if (!list.length) return;
    setThinking(true);
    setTimeout(() => {
      setRes(list[Math.floor(Math.random() * list.length)]);
      setThinking(false);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <GlassTextArea 
        value={opts} 
        onChange={e => setOpts(e.target.value)} 
        placeholder="Enter options (one per line)..." 
        className="h-32"
      />
      <GlassButton onClick={decide} className="w-full" disabled={!opts.trim()}>
        {thinking ? 'Thinking...' : 'Decide for Me'}
      </GlassButton>
      {res && !thinking && (
         <div className="p-6 bg-green-500/20 border border-green-500/50 rounded-xl text-center animate-in zoom-in duration-300">
           <div className="text-sm text-gray-400 mb-1">The chosen one is</div>
           <div className="text-2xl font-bold text-white">{res}</div>
         </div>
      )}
    </div>
  );
};

// --- New Tools ---

export const TeamGenerator = () => {
  const [names, setNames] = useState('');
  const [count, setCount] = useState(2);
  const [teams, setTeams] = useState<string[][]>([]);

  const gen = () => {
    const arr = names.split('\n').filter(n => n.trim());
    // Shuffle
    for(let i = arr.length - 1; i > 0; i--){
       const j = Math.floor(Math.random() * (i + 1));
       [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const t = Array.from({length: count}, () => [] as string[]);
    arr.forEach((n, i) => t[i % count].push(n));
    setTeams(t);
  };

  return (
    <div className="space-y-4">
       <GlassTextArea value={names} onChange={e => setNames(e.target.value)} placeholder="Enter names (one per line)" className="h-32" />
       <div className="flex items-center gap-2">
         <span className="text-sm">Teams:</span>
         <input type="number" value={count} onChange={e => setCount(Number(e.target.value))} className="bg-white/10 w-16 p-2 rounded" />
         <GlassButton onClick={gen} className="flex-1">Generate Teams</GlassButton>
       </div>
       <div className="grid grid-cols-2 gap-2">
         {teams.map((t, i) => (
            <div key={i} className="bg-white/5 p-3 rounded-lg">
               <div className="font-bold text-blue-400 mb-1">Team {i+1}</div>
               <ul className="text-sm space-y-1">
                 {t.map(n => <li key={n}>{n}</li>)}
               </ul>
            </div>
         ))}
       </div>
    </div>
  );
};

export const CardDrawer = () => {
  const [card, setCard] = useState<string|null>(null);
  const suits = ['♠️', '♥️', '♣️', '♦️'];
  const ranks = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];

  const draw = () => {
    const s = suits[Math.floor(Math.random() * suits.length)];
    const r = ranks[Math.floor(Math.random() * ranks.length)];
    setCard(`${r}${s}`);
  };

  return (
    <div className="flex flex-col items-center gap-8 py-12">
       {card ? (
         <div className={`w-48 h-64 bg-white rounded-2xl flex flex-col items-center justify-center text-8xl border-4 shadow-2xl ${card.includes('♥️') || card.includes('♦️') ? 'text-red-600 border-red-600' : 'text-black border-black'}`}>
            {card}
         </div>
       ) : (
         <div className="w-48 h-64 bg-blue-900 rounded-2xl border-4 border-white/20 flex items-center justify-center text-white/20 text-6xl">?</div>
       )}
       <GlassButton onClick={draw} className="px-8 py-3 text-lg">Draw Card</GlassButton>
    </div>
  );
};

export const LotteryPicker = () => {
  const [nums, setNums] = useState<number[]>([]);
  const [max, setMax] = useState(49);
  const [pick, setPick] = useState(6);

  const gen = () => {
     const pool = Array.from({length: max}, (_, i) => i + 1);
     const res = [];
     for(let i=0; i<pick; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        res.push(pool[idx]);
        pool.splice(idx, 1);
     }
     setNums(res.sort((a,b) => a-b));
  };

  return (
    <div className="space-y-6 text-center">
       <div className="flex justify-center gap-4">
         <GlassInput type="number" value={max} onChange={e => setMax(Number(e.target.value))} placeholder="Max Num" className="w-24 text-center" />
         <GlassInput type="number" value={pick} onChange={e => setPick(Number(e.target.value))} placeholder="Count" className="w-24 text-center" />
       </div>
       <div className="flex flex-wrap justify-center gap-2 min-h-[80px]">
          {nums.map(n => (
             <div key={n} className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-black font-bold flex items-center justify-center text-xl shadow-lg">
               {n}
             </div>
          ))}
       </div>
       <GlassButton onClick={gen}>Draw Numbers</GlassButton>
    </div>
  );
};

export const MagicBall = () => {
  const [ans, setAns] = useState('8');
  const [shaking, setShaking] = useState(false);

  const options = ["Yes", "No", "Maybe", "Ask Later", "Definitely", "No Way"];

  const shake = () => {
    setShaking(true);
    setTimeout(() => {
       setAns(options[Math.floor(Math.random() * options.length)]);
       setShaking(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center py-8 gap-8">
       <div onClick={shake} className={`w-64 h-64 bg-black rounded-full shadow-[inset_-10px_-10px_30px_rgba(255,255,255,0.2)] flex items-center justify-center cursor-pointer ${shaking ? 'animate-bounce' : ''}`}>
          <div className="w-32 h-32 bg-blue-900 rounded-full flex items-center justify-center border-4 border-blue-800 text-center p-4">
             <span className="text-blue-200 font-bold text-xl">{shaking ? '...' : ans}</span>
          </div>
       </div>
       <div className="text-gray-400 text-sm">Tap the ball to ask a question</div>
    </div>
  );
};

export const RandomLetter = () => {
  const [char, setChar] = useState('A');
  const gen = () => setChar(String.fromCharCode(65 + Math.floor(Math.random() * 26)));
  
  return (
    <div className="flex flex-col items-center gap-8 py-12">
       <div className="text-9xl font-bold text-white">{char}</div>
       <GlassButton onClick={gen} className="px-8">Next Letter</GlassButton>
    </div>
  );
};
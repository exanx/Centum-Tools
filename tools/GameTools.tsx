import React, { useState, useEffect, useRef } from 'react';
import { GlassButton, GlassCard } from '../components/GlassUI';
import { Scissors, Hand, MousePointer2, Plus, Minus, RotateCcw } from 'lucide-react';

// --- Existing Tools ---

export const RockPaperScissors = () => {
  const opts = ['Rock', 'Paper', 'Scissors'];
  const [p, setP] = useState('');
  const [c, setC] = useState('');
  const [res, setRes] = useState('');

  const play = (choice: string) => {
    setP(choice);
    const comp = opts[Math.floor(Math.random()*3)];
    setC(comp);
    if (choice === comp) setRes("Draw!");
    else if (
      (choice === 'Rock' && comp === 'Scissors') ||
      (choice === 'Paper' && comp === 'Rock') ||
      (choice === 'Scissors' && comp === 'Paper')
    ) setRes("You Win!");
    else setRes("You Lose!");
  };

  return (
    <div className="text-center space-y-8">
      <div className="flex justify-center gap-4 h-32 items-end">
         <div className="text-center w-32">
            <div className="text-4xl mb-2">{p === 'Rock' ? '✊' : p === 'Paper' ? '✋' : p === 'Scissors' ? '✌️' : '❓'}</div>
            <div className="text-sm text-gray-400">You</div>
         </div>
         <div className="text-2xl font-bold text-yellow-400 pb-4">VS</div>
         <div className="text-center w-32">
            <div className="text-4xl mb-2">{c === 'Rock' ? '✊' : c === 'Paper' ? '✋' : c === 'Scissors' ? '✌️' : '❓'}</div>
            <div className="text-sm text-gray-400">CPU</div>
         </div>
      </div>
      <div className="text-3xl font-bold h-10">{res}</div>
      <div className="flex justify-center gap-2">
        <GlassButton onClick={() => play('Rock')}>✊ Rock</GlassButton>
        <GlassButton onClick={() => play('Paper')}>✋ Paper</GlassButton>
        <GlassButton onClick={() => play('Scissors')}>✌️ Scissors</GlassButton>
      </div>
    </div>
  );
};

export const ReactionTime = () => {
  const [state, setState] = useState<'idle'|'wait'|'click'|'result'>('idle');
  const [time, setTime] = useState(0);
  const startRef = useRef(0);
  const timeoutRef = useRef<any>(null);

  const start = () => {
    setState('wait');
    timeoutRef.current = setTimeout(() => {
      setState('click');
      startRef.current = Date.now();
    }, 2000 + Math.random() * 3000);
  };

  const click = () => {
    if (state === 'wait') {
      clearTimeout(timeoutRef.current);
      setState('idle');
      alert("Too early!");
    } else if (state === 'click') {
      setTime(Date.now() - startRef.current);
      setState('result');
    }
  };

  return (
    <div 
      onMouseDown={click}
      onTouchStart={click}
      className={`h-[60vh] rounded-2xl flex flex-col items-center justify-center cursor-pointer select-none transition-colors ${
        state === 'idle' ? 'bg-blue-600/20 hover:bg-blue-600/30' :
        state === 'wait' ? 'bg-red-600' :
        state === 'click' ? 'bg-green-500' : 'bg-blue-600/20'
      }`}
    >
      {state === 'idle' && <div className="text-2xl font-bold">Click to Start</div>}
      {state === 'wait' && <div className="text-2xl font-bold text-white">Wait for Green...</div>}
      {state === 'click' && <div className="text-4xl font-bold text-white">CLICK!</div>}
      {state === 'result' && (
        <div className="text-center">
          <div className="text-6xl font-bold mb-4">{time}ms</div>
          <GlassButton onClick={(e) => {e.stopPropagation(); start();}}>Try Again</GlassButton>
        </div>
      )}
      {state === 'idle' && (
        <div className="mt-4 cursor-pointer" onClick={(e) => {e.stopPropagation(); start();}}>
          <GlassButton>Start</GlassButton>
        </div>
      )}
    </div>
  );
};

export const TallyCounter = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center py-10 gap-8">
      <div className="text-9xl font-bold font-mono text-white">{count}</div>
      <div className="flex gap-6">
         <GlassButton onClick={() => setCount(count-1)} className="w-24 h-24 rounded-full bg-red-500/20 text-red-400"><Minus size={32}/></GlassButton>
         <GlassButton onClick={() => setCount(0)} className="w-20 h-20 rounded-full text-gray-400"><RotateCcw size={24}/></GlassButton>
         <GlassButton onClick={() => setCount(count+1)} className="w-24 h-24 rounded-full bg-green-500/20 text-green-400"><Plus size={32}/></GlassButton>
      </div>
    </div>
  );
};

export const Scoreboard = () => {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <div className="grid grid-cols-2 gap-8 text-center h-[60vh] items-center">
      <div className="space-y-4">
         <input className="bg-transparent text-center text-xl text-red-400 font-bold w-full outline-none" defaultValue="HOME" />
         <div className="text-8xl font-bold font-mono">{a}</div>
         <div className="flex justify-center gap-2">
            <GlassButton onClick={() => setA(Math.max(0, a-1))}>-1</GlassButton>
            <GlassButton onClick={() => setA(a+1)}>+1</GlassButton>
         </div>
      </div>
      <div className="space-y-4">
         <input className="bg-transparent text-center text-xl text-blue-400 font-bold w-full outline-none" defaultValue="GUEST" />
         <div className="text-8xl font-bold font-mono">{b}</div>
         <div className="flex justify-center gap-2">
            <GlassButton onClick={() => setB(Math.max(0, b-1))}>-1</GlassButton>
            <GlassButton onClick={() => setB(b+1)}>+1</GlassButton>
         </div>
      </div>
      <div className="col-span-2">
         <GlassButton onClick={() => {setA(0); setB(0);}} className="text-sm">Reset Scores</GlassButton>
      </div>
    </div>
  );
};

// --- New Tools ---

export const TicTacToe = () => {
  const [b, setB] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);
  
  const check = (s: any[]) => {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (let [a,b,c] of lines) {
      if (s[a] && s[a] === s[b] && s[a] === s[c]) return s[a];
    }
    return null;
  };
  
  const win = check(b);
  
  const tap = (i: number) => {
    if (b[i] || win) return;
    const n = [...b];
    n[i] = xTurn ? 'X' : 'O';
    setB(n);
    setXTurn(!xTurn);
  };

  return (
    <div className="flex flex-col items-center gap-8 py-8">
      <div className="text-2xl font-bold">
        {win ? `Winner: ${win}!` : b.every(x => x) ? 'Draw!' : `Turn: ${xTurn?'X':'O'}`}
      </div>
      <div className="grid grid-cols-3 gap-2 bg-white/5 p-2 rounded-xl">
        {b.map((v, i) => (
           <button 
             key={i} 
             onClick={() => tap(i)}
             className={`w-24 h-24 bg-white/5 text-4xl font-bold rounded-lg hover:bg-white/10 transition-colors ${v === 'X' ? 'text-blue-400' : 'text-red-400'}`}
           >
             {v}
           </button>
        ))}
      </div>
      <GlassButton onClick={() => {setB(Array(9).fill(null)); setXTurn(true);}}>Reset Game</GlassButton>
    </div>
  );
};

export const MemoryMatch = () => {
  const [cards, setCards] = useState<{id: number, v: string, f: boolean, m: boolean}[]>([]);
  const [sel, setSel] = useState<number[]>([]);
  const icons = ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼'];

  useEffect(() => {
    const d = [...icons, ...icons]
      .sort(() => Math.random() - 0.5)
      .map((v, i) => ({id: i, v, f: false, m: false}));
    setCards(d);
  }, []);

  const flip = (i: number) => {
    if (sel.length >= 2 || cards[i].f || cards[i].m) return;
    const n = [...cards];
    n[i].f = true;
    setCards(n);
    const newSel = [...sel, i];
    setSel(newSel);

    if (newSel.length === 2) {
       setTimeout(() => {
         const [a, b] = newSel;
         if (n[a].v === n[b].v) {
            n[a].m = true; n[b].m = true;
         } else {
            n[a].f = false; n[b].f = false;
         }
         setCards([...n]);
         setSel([]);
       }, 1000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8">
       <div className="grid grid-cols-4 gap-2">
          {cards.map((c, i) => (
             <div 
               key={i} 
               onClick={() => flip(i)}
               className={`w-16 h-16 flex items-center justify-center text-3xl rounded-lg cursor-pointer transition-all duration-300 transform ${c.f || c.m ? 'bg-white text-black rotate-0' : 'bg-blue-900 text-transparent rotate-180'}`}
             >
               {c.v}
             </div>
          ))}
       </div>
       <GlassButton onClick={() => window.location.reload()}>Restart</GlassButton>
    </div>
  );
};

export const Simon = () => {
  const [seq, setSeq] = useState<number[]>([]);
  const [playIdx, setPlayIdx] = useState(0);
  const [userTurn, setUserTurn] = useState(false);
  const [msg, setMsg] = useState('Start');
  const colors = ['red', 'green', 'blue', 'yellow'];

  const flash = (idx: number) => {
     const el = document.getElementById(`simon-${idx}`);
     if(el) {
       el.style.opacity = '1';
       setTimeout(() => el.style.opacity = '0.3', 300);
     }
  };

  const nextLevel = () => {
     const n = [...seq, Math.floor(Math.random() * 4)];
     setSeq(n);
     setPlayIdx(0);
     setUserTurn(false);
     setMsg(`Level ${n.length}`);
     
     let i = 0;
     const iv = setInterval(() => {
        flash(n[i]);
        i++;
        if (i >= n.length) {
           clearInterval(iv);
           setUserTurn(true);
        }
     }, 600);
  };

  const tap = (idx: number) => {
     if (!userTurn) return;
     flash(idx);
     if (idx === seq[playIdx]) {
        if (playIdx === seq.length - 1) {
           setUserTurn(false);
           setTimeout(nextLevel, 1000);
        } else {
           setPlayIdx(playIdx + 1);
        }
     } else {
        setMsg('Game Over');
        setSeq([]);
     }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-8">
       <div className="text-2xl font-bold">{msg}</div>
       <div className="grid grid-cols-2 gap-4">
          {colors.map((c, i) => (
             <div 
               key={i}
               id={`simon-${i}`}
               onClick={() => tap(i)}
               className={`w-32 h-32 rounded-2xl opacity-30 transition-opacity duration-100 cursor-pointer`}
               style={{backgroundColor: c}}
             />
          ))}
       </div>
       <GlassButton onClick={() => {setSeq([]); setTimeout(nextLevel, 500);}}>Start Game</GlassButton>
    </div>
  );
};

export const WhackAMole = () => {
  const [grid, setGrid] = useState(Array(9).fill(false));
  const [score, setScore] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if(!active) return;
    const iv = setInterval(() => {
       const n = Array(9).fill(false);
       n[Math.floor(Math.random() * 9)] = true;
       setGrid(n);
    }, 700);
    return () => clearInterval(iv);
  }, [active]);

  const whack = (i: number) => {
     if(grid[i]) {
        setScore(s => s + 1);
        setGrid(Array(9).fill(false));
     }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-8">
       <div className="text-4xl font-bold text-yellow-400">{score}</div>
       <div className="grid grid-cols-3 gap-3">
          {grid.map((isMole, i) => (
             <div 
                key={i}
                onClick={() => whack(i)}
                className={`w-24 h-24 rounded-full bg-white/10 flex items-center justify-center text-4xl cursor-pointer transition-all ${isMole ? 'bg-red-500' : ''}`}
             >
                {isMole ? '🐹' : ''}
             </div>
          ))}
       </div>
       <GlassButton onClick={() => {setActive(!active); setScore(0);}}>{active ? 'Stop' : 'Start'}</GlassButton>
    </div>
  );
};

export const MathSprint = () => {
  const [q, setQ] = useState({a:0, b:0, op:'+', ans:0});
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  
  const gen = () => {
    const a = Math.floor(Math.random()*10);
    const b = Math.floor(Math.random()*10);
    setQ({a, b, op:'+', ans: a+b});
  };

  useEffect(() => {
     if (timeLeft > 0) {
       const i = setInterval(() => setTimeLeft(t => t-1), 1000);
       return () => clearInterval(i);
     }
  }, [timeLeft]);

  const check = (e: any) => {
     if(e.key === 'Enter') {
        if(parseInt(input) === q.ans) {
           setScore(s => s+1);
           gen();
           setInput('');
        } else {
           setTimeLeft(0); // Game over
        }
     }
  };

  const start = () => {
     setScore(0);
     setTimeLeft(30);
     gen();
     setInput('');
  };

  return (
    <div className="flex flex-col items-center gap-8 py-12">
       {timeLeft > 0 ? (
         <>
           <div className="text-xl text-gray-400">Time: {timeLeft}s</div>
           <div className="text-6xl font-bold">{q.a} + {q.b} = ?</div>
           <input 
              type="number" 
              value={input} 
              onChange={e => setInput(e.target.value)} 
              onKeyDown={check}
              autoFocus
              className="bg-transparent text-center text-4xl border-b-2 border-blue-500 w-32 outline-none"
           />
           <div className="text-2xl text-green-400">Score: {score}</div>
         </>
       ) : (
         <div className="text-center">
            <div className="text-4xl font-bold mb-4">Game Over</div>
            <div className="text-2xl mb-8">Final Score: {score}</div>
            <GlassButton onClick={start}>Start Sprint</GlassButton>
         </div>
       )}
    </div>
  );
};
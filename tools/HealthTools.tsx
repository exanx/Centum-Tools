import React, { useState, useEffect, useRef } from 'react';
import { GlassButton, GlassInput, GlassCard, GlassSegmentedControl } from '../components/GlassUI';
import { Droplet, Heart, Wind } from 'lucide-react';

// --- Existing Tools ---

export const BMICalculator = () => {
  const [h, setH] = useState('');
  const [w, setW] = useState('');
  
  const height = parseFloat(h)/100; // cm to m
  const weight = parseFloat(w);
  const bmi = (height && weight) ? weight / (height * height) : 0;
  
  let cat = '';
  let color = '';
  let percent = 0; // For graphical gauge (0-40 scale usually)

  if (bmi < 18.5) { cat = 'Underweight'; color = 'text-blue-400'; }
  else if (bmi < 25) { cat = 'Normal'; color = 'text-green-400'; }
  else if (bmi < 30) { cat = 'Overweight'; color = 'text-yellow-400'; }
  else { cat = 'Obese'; color = 'text-red-400'; }

  // Map BMI 15-40 to 0-100%
  percent = Math.min(Math.max(((bmi - 15) / 25) * 100, 0), 100);

  return (
    <div className="max-w-md mx-auto space-y-8">
      <div className="grid grid-cols-2 gap-4">
        <div>
           <label className="text-xs text-gray-400 mb-1 block">Height (cm)</label>
           <GlassInput type="number" placeholder="180" value={h} onChange={e => setH(e.target.value)} />
        </div>
        <div>
           <label className="text-xs text-gray-400 mb-1 block">Weight (kg)</label>
           <GlassInput type="number" placeholder="75" value={w} onChange={e => setW(e.target.value)} />
        </div>
      </div>
      {bmi > 0 && (
        <div className="space-y-6">
           <div className="text-center py-8 bg-white/5 rounded-3xl border border-white/5 relative overflow-hidden">
             <div className="relative z-10">
               <div className="text-7xl font-bold mb-2 tracking-tighter">{bmi.toFixed(1)}</div>
               <div className={`text-2xl font-medium ${color}`}>{cat}</div>
             </div>
             {/* Background Gauge */}
             <div className="absolute bottom-0 left-0 h-2 w-full bg-gray-700">
                <div className="h-full bg-gradient-to-r from-blue-400 via-green-400 to-red-400" style={{width: '100%'}}></div>
             </div>
             <div 
               className="absolute bottom-0 w-1 h-4 bg-white transition-all duration-500" 
               style={{left: `${percent}%`, transform: 'translateX(-50%)'}}
             />
           </div>
           
           <div className="text-xs text-gray-500 text-center leading-relaxed">
             Healthy range: 18.5 - 24.9 <br/>
             Maintain a balanced diet and regular exercise.
           </div>
        </div>
      )}
    </div>
  );
};

export const BreathingBox = () => {
  const [active, setActive] = useState(false);
  const [text, setText] = useState('Ready');
  const [pattern, setPattern] = useState<'Box' | '4-7-8' | 'Relax'>('Box');

  const patterns = {
    'Box': [
      { t: 'Inhale', d: 4000 }, { t: 'Hold', d: 4000 }, { t: 'Exhale', d: 4000 }, { t: 'Hold', d: 4000 }
    ],
    '4-7-8': [
      { t: 'Inhale', d: 4000 }, { t: 'Hold', d: 7000 }, { t: 'Exhale', d: 8000 }
    ],
    'Relax': [
      { t: 'Inhale', d: 5000 }, { t: 'Exhale', d: 5000 }
    ]
  };

  useEffect(() => {
    if (!active) { setText('Ready'); return; }
    
    let idx = 0;
    const seq = patterns[pattern];
    
    const runStep = () => {
      if (!active) return;
      setText(seq[idx].t);
      setTimeout(() => {
        idx = (idx + 1) % seq.length;
        if(active) runStep();
      }, seq[idx].d);
    };
    
    runStep();
    return () => { idx = -1; }; 
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, pattern]);

  return (
    <div className="flex flex-col items-center py-6 space-y-8">
      <GlassSegmentedControl 
         options={['Box', '4-7-8', 'Relax']}
         value={pattern}
         onChange={(v) => { setActive(false); setPattern(v as any); }}
         className="w-64"
      />

      <div className="relative flex items-center justify-center h-64 w-64">
         {/* Outer Ring */}
         <div className={`absolute inset-0 rounded-full border-2 border-white/10 transition-all duration-1000 ${active ? 'scale-110 opacity-50' : 'scale-100 opacity-20'}`}></div>
         
         {/* Animated Circle */}
         <div className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-[4000ms] ease-in-out shadow-[0_0_50px_rgba(59,130,246,0.3)]
            ${text === 'Inhale' ? 'scale-125 bg-blue-500/30 border-4 border-blue-400' : 
              text === 'Exhale' ? 'scale-75 bg-blue-900/30 border-4 border-blue-800' : 
              'scale-100 bg-blue-500/10 border-4 border-blue-500/50'}
         `}>
            <span className="text-2xl font-light tracking-widest uppercase animate-pulse">{text}</span>
         </div>
      </div>

      <div className="text-center space-y-4">
        <p className="text-sm text-gray-400">
          {pattern === 'Box' && "Inhale 4s, Hold 4s, Exhale 4s, Hold 4s"}
          {pattern === '4-7-8' && "Inhale 4s, Hold 7s, Exhale 8s"}
          {pattern === 'Relax' && "Coherent breathing: 5s in, 5s out"}
        </p>
        <GlassButton onClick={() => setActive(!active)} variant={active ? 'danger' : 'primary'} className="w-32">
           {active ? 'Stop' : 'Start'}
        </GlassButton>
      </div>
    </div>
  );
};

export const WaterTracker = () => {
  const [count, setCount] = useState(() => parseInt(localStorage.getItem('water') || '0'));
  const goal = 8;

  useEffect(() => localStorage.setItem('water', count.toString()), [count]);

  return (
    <div className="flex flex-col items-center py-6 gap-8">
      <div className="relative w-48 h-72 border-4 border-white/10 rounded-[2rem] overflow-hidden bg-black/20 shadow-2xl">
        <div 
          className="absolute bottom-0 w-full bg-blue-500 transition-all duration-700 ease-out"
          style={{ height: `${Math.min((count / goal) * 100, 100)}%` }}
        >
          <div className="absolute top-0 w-full h-4 bg-blue-400 opacity-50 animate-pulse"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center flex-col z-10 mix-blend-difference text-white">
           <div className="text-6xl font-bold">{count}</div>
           <div className="text-sm uppercase tracking-widest opacity-70 mt-2">/ {goal} Cups</div>
        </div>
      </div>
      <div className="flex gap-4">
        <GlassButton onClick={() => setCount(Math.max(0, count - 1))} className="w-16 h-16 rounded-2xl text-2xl">-</GlassButton>
        <GlassButton onClick={() => setCount(count + 1)} variant="primary" className="w-16 h-16 rounded-2xl text-2xl">+</GlassButton>
      </div>
    </div>
  );
};

export const BMRCalculator = () => {
  const [g, setG] = useState<'Male'|'Female'>('Male');
  const [w, setW] = useState('');
  const [h, setH] = useState('');
  const [a, setA] = useState('');
  
  // Mifflin-St Jeor Equation
  let bmr = 0;
  if (w && h && a) {
    const s = g === 'Male' ? 5 : -161;
    bmr = 10 * parseFloat(w) + 6.25 * parseFloat(h) - 5 * parseFloat(a) + s;
  }

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <GlassSegmentedControl options={['Male', 'Female']} value={g} onChange={setG as any} />
      
      <div className="grid grid-cols-2 gap-4">
        <div>
           <label className="text-xs text-gray-400 mb-1 block">Weight (kg)</label>
           <GlassInput type="number" placeholder="70" value={w} onChange={e => setW(e.target.value)} />
        </div>
        <div>
           <label className="text-xs text-gray-400 mb-1 block">Height (cm)</label>
           <GlassInput type="number" placeholder="175" value={h} onChange={e => setH(e.target.value)} />
        </div>
        <div className="col-span-2">
           <label className="text-xs text-gray-400 mb-1 block">Age (years)</label>
           <GlassInput type="number" placeholder="25" value={a} onChange={e => setA(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <GlassCard className="text-center py-6 col-span-2 bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
          <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">Basal Metabolic Rate</div>
          <div className="text-5xl font-bold text-white">{bmr.toFixed(0)} <span className="text-lg text-gray-500 font-normal">kcal</span></div>
          <div className="text-xs text-gray-500 mt-2">Calories burned at complete rest</div>
        </GlassCard>
        
        <GlassCard className="text-center py-4">
          <div className="text-gray-400 text-xs">Sedentary</div>
          <div className="text-xl font-bold text-blue-300">{(bmr * 1.2).toFixed(0)}</div>
        </GlassCard>
        <GlassCard className="text-center py-4">
          <div className="text-gray-400 text-xs">Active</div>
          <div className="text-xl font-bold text-green-300">{(bmr * 1.55).toFixed(0)}</div>
        </GlassCard>
      </div>
    </div>
  );
};

// --- New Tools ---

export const BodyFat = () => {
  const [g, setG] = useState<'Male'|'Female'>('Male');
  const [waist, setWaist] = useState('');
  const [neck, setNeck] = useState('');
  const [hip, setHip] = useState('');
  const [height, setHeight] = useState('');

  // US Navy Method
  let bf = 0;
  if (height && waist && neck) {
    const h = parseFloat(height);
    const w = parseFloat(waist);
    const n = parseFloat(neck);
    if (g === 'Male') {
      bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
    } else if (hip) {
      const hp = parseFloat(hip);
      bf = 495 / (1.29579 - 0.35004 * Math.log10(w + hp - n) + 0.22100 * Math.log10(h)) - 450;
    }
  }

  return (
    <div className="space-y-4 max-w-md mx-auto">
       <GlassSegmentedControl options={['Male', 'Female']} value={g} onChange={setG as any} />
       <div className="grid grid-cols-2 gap-4">
          <GlassInput type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="Height (cm)" />
          <GlassInput type="number" value={waist} onChange={e => setWaist(e.target.value)} placeholder="Waist (cm)" />
          <GlassInput type="number" value={neck} onChange={e => setNeck(e.target.value)} placeholder="Neck (cm)" />
          {g === 'Female' && <GlassInput type="number" value={hip} onChange={e => setHip(e.target.value)} placeholder="Hip (cm)" />}
       </div>
       <GlassCard className="text-center py-8">
         <div className="text-xs text-gray-400 uppercase mb-1">Estimated Body Fat</div>
         <div className="text-5xl font-bold text-blue-400">{bf > 0 && bf < 60 ? bf.toFixed(1) : '--'}%</div>
       </GlassCard>
    </div>
  );
};

export const SleepCalculator = () => {
  const [wake, setWake] = useState('07:00');
  
  const cycles = [6, 5, 4]; // 90 min cycles
  const options = cycles.map(c => {
     const d = new Date(`2000-01-01T${wake}:00`);
     d.setMinutes(d.getMinutes() - (c * 90) - 15); // -15 min to fall asleep
     return d.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
  });

  return (
    <div className="space-y-8 text-center max-w-sm mx-auto">
       <div className="text-gray-400">I want to wake up at:</div>
       <input type="time" value={wake} onChange={e => setWake(e.target.value)} className="bg-white/10 text-4xl rounded-xl p-4 text-center block mx-auto w-full text-white" />
       <div className="space-y-4">
          <div className="text-sm text-gray-400">You should fall asleep at:</div>
          <div className="flex justify-center gap-4">
             {options.map((t, i) => (
                <div key={i} className={`p-4 rounded-xl border ${i===0 ? 'bg-green-500/20 border-green-500/50 text-green-300' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                   <div className="text-xl font-bold">{t}</div>
                   <div className="text-xs mt-1">{cycles[i]} Cycles</div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

export const PaceCalculator = () => {
  const [dist, setDist] = useState('');
  const [time, setTime] = useState(''); // minutes
  
  const d = parseFloat(dist);
  const t = parseFloat(time);
  
  const pace = (d && t) ? t / d : 0;
  
  return (
    <div className="space-y-6 text-center max-w-md mx-auto">
       <div className="grid grid-cols-2 gap-4">
         <GlassInput type="number" value={dist} onChange={e => setDist(e.target.value)} placeholder="Distance (km)" />
         <GlassInput type="number" value={time} onChange={e => setTime(e.target.value)} placeholder="Time (min)" />
       </div>
       <GlassCard className="py-8">
         <div className="text-xs text-gray-400 uppercase mb-1">Pace</div>
         <div className="text-5xl font-bold text-blue-400">
            {pace > 0 ? `${Math.floor(pace)}:${Math.round((pace%1)*60).toString().padStart(2,'0')}` : '--:--'}
         </div>
         <div className="text-xs text-gray-500 mt-2">min / km</div>
       </GlassCard>
    </div>
  );
};
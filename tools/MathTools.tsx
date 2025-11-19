import React, { useState, useMemo } from 'react';
import { GlassButton, GlassInput, GlassSelect, GlassCard, GlassSegmentedControl } from '../components/GlassUI';

// --- Existing Tools ---

export const TipCalculator = () => {
  const [bill, setBill] = useState('');
  const [tip, setTip] = useState(15);
  const [people, setPeople] = useState(1);

  const b = parseFloat(bill) || 0;
  const tipAmt = (b * tip) / 100;
  const total = b + tipAmt;
  const perPerson = total / (people || 1);

  const roundUp = () => {
    const newTotal = Math.ceil(total);
    const newTip = newTotal - b;
    const newTipPercent = (newTip / b) * 100;
    setTip(parseFloat(newTipPercent.toFixed(1)));
  };

  const roundUpPerson = () => {
    const newPerPerson = Math.ceil(perPerson);
    const newTotal = newPerPerson * people;
    const newTip = newTotal - b;
    const newTipPercent = (newTip / b) * 100;
    setTip(parseFloat(newTipPercent.toFixed(1)));
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
        <div className="mb-6">
          <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">Bill Amount</label>
          <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-500">$</span>
             <GlassInput type="number" value={bill} onChange={e => setBill(e.target.value)} placeholder="0.00" className="text-3xl pl-10 font-bold" />
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <label className="text-xs text-gray-400 uppercase tracking-wider">Tip</label>
            <span className="font-bold text-blue-400">{tip}%</span>
          </div>
          <input type="range" min="0" max="50" step="0.1" value={tip} onChange={e => setTip(Number(e.target.value))} className="w-full accent-blue-500" />
          <div className="flex justify-between mt-3 gap-2">
            {[10, 15, 18, 20, 25].map(p => (
              <button key={p} onClick={() => setTip(p)} className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${Math.round(tip)===p ? 'bg-blue-600 text-white shadow-lg' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>{p}%</button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
             <label className="text-xs text-gray-400 uppercase tracking-wider">Split ({people})</label>
          </div>
          <input type="range" min="1" max="20" value={people} onChange={e => setPeople(Number(e.target.value))} className="w-full accent-blue-500" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <GlassCard className="text-center py-4">
           <div className="text-xs text-gray-400 uppercase">Total Tip</div>
           <div className="text-xl font-bold text-green-400">${tipAmt.toFixed(2)}</div>
        </GlassCard>
        <GlassCard className="text-center py-4">
           <div className="text-xs text-gray-400 uppercase">Total Bill</div>
           <div className="text-xl font-bold text-white">${total.toFixed(2)}</div>
        </GlassCard>
      </div>

      <GlassCard className="text-center py-8 bg-gradient-to-b from-blue-600/20 to-purple-600/20 border-blue-500/30">
        <div className="text-sm text-gray-300 uppercase tracking-widest mb-1">Per Person</div>
        <div className="text-5xl font-bold text-white tracking-tight">${perPerson.toFixed(2)}</div>
        
        {b > 0 && (
          <div className="flex justify-center gap-3 mt-6">
             <button onClick={roundUp} className="px-4 py-2 bg-white/10 rounded-lg text-xs hover:bg-white/20 transition-colors">Round Total</button>
             <button onClick={roundUpPerson} className="px-4 py-2 bg-white/10 rounded-lg text-xs hover:bg-white/20 transition-colors">Round Per Person</button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export const DiscountCalculator = () => {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [tax, setTax] = useState('');

  const p = parseFloat(price) || 0;
  const d = parseFloat(discount) || 0;
  const t = parseFloat(tax) || 0;
  
  const saved = (p * d) / 100;
  const afterDisc = p - saved;
  const taxAmt = (afterDisc * t) / 100;
  const final = afterDisc + taxAmt;

  return (
    <div className="max-w-md mx-auto space-y-4">
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
        <GlassInput type="number" placeholder="Original Price" value={price} onChange={e => setPrice(e.target.value)} className="pl-8 text-lg" />
      </div>
      <div className="flex gap-4">
        <div className="relative flex-1">
           <GlassInput type="number" placeholder="Discount" value={discount} onChange={e => setDiscount(e.target.value)} className="pr-8" />
           <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
        </div>
        <div className="relative flex-1">
           <GlassInput type="number" placeholder="Tax" value={tax} onChange={e => setTax(e.target.value)} className="pr-8" />
           <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
        </div>
      </div>
      
      <div className="space-y-3 mt-8">
        <div className="flex justify-between p-4 rounded-xl bg-white/5 border border-white/5 items-center">
          <span className="text-gray-400">Savings</span>
          <span className="text-green-400 font-bold bg-green-400/10 px-2 py-1 rounded text-sm">-${saved.toFixed(2)}</span>
        </div>
        <div className="flex justify-between p-4 rounded-xl bg-white/5 border border-white/5 items-center">
          <span className="text-gray-400">Tax</span>
          <span className="text-red-400 font-bold bg-red-400/10 px-2 py-1 rounded text-sm">+${taxAmt.toFixed(2)}</span>
        </div>
        <div className="flex justify-between p-6 rounded-2xl bg-blue-600/20 border border-blue-500/30 items-center mt-4">
          <span className="text-blue-200 font-medium">Final Price</span>
          <span className="text-white font-bold text-3xl">${final.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export const AspectRatio = () => {
  const [w, setW] = useState(1920);
  const [h, setH] = useState(1080);

  const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
  const div = gcd(w, h);
  
  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="flex gap-4 items-center">
        <GlassInput type="number" value={w} onChange={e => setW(Number(e.target.value))} className="text-center text-xl" />
        <span className="text-2xl text-gray-500 font-bold">:</span>
        <GlassInput type="number" value={h} onChange={e => setH(Number(e.target.value))} className="text-center text-xl" />
      </div>
      
      <div className="text-center py-8">
        <div className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2 tracking-tight">
          {div ? `${w/div}:${h/div}` : "?:?"}
        </div>
        <div className="text-gray-400 uppercase tracking-widest text-sm">Aspect Ratio</div>
      </div>

      <div className="aspect-video bg-black/30 border border-white/10 rounded-xl flex items-center justify-center relative overflow-hidden p-8">
         <div 
            style={{ aspectRatio: `${w}/${h}`, maxHeight: '100%', maxWidth: '100%' }} 
            className="border-2 border-blue-500 bg-blue-500/20 w-full flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.2)]"
         >
           <span className="text-blue-300 font-mono text-xs">{w}x{h}</span>
         </div>
      </div>
    </div>
  );
};

export const RomanNumerals = () => {
  const [num, setNum] = useState('');
  
  const toRoman = (n: number) => {
    if(n < 1 || n > 3999) return "Enter 1-3999";
    const map: [number, string][] = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
    let res = '';
    for (const [val, char] of map) {
      while(n >= val) { res += char; n -= val; }
    }
    return res;
  };

  const fromRoman = (str: string) => {
    const map: Record<string, number> = {I:1, V:5, X:10, L:50, C:100, D:500, M:1000};
    let res = 0;
    let prev = 0;
    for (let i = str.length - 1; i >= 0; i--) {
      const curr = map[str[i].toUpperCase()] || 0;
      if (curr >= prev) res += curr;
      else res -= curr;
      prev = curr;
    }
    return res;
  }

  return (
    <div className="max-w-md mx-auto text-center space-y-6">
      <GlassInput value={num} onChange={e => setNum(e.target.value)} placeholder="Enter number (1-3999) or Roman (XIV)" className="text-center text-xl" />
      <div className="py-12 text-6xl font-serif font-bold text-yellow-500 break-words border border-white/10 bg-white/5 rounded-2xl min-h-[150px] flex items-center justify-center">
        {!isNaN(Number(num)) && num 
          ? toRoman(Number(num)) 
          : (num ? fromRoman(num) : <span className="text-gray-600 text-4xl">XIV...</span>)}
      </div>
    </div>
  );
};

export const NumberBase = () => {
  const [val, setVal] = useState('255');
  const [base, setBase] = useState(10);

  const parsed = parseInt(val, base);
  
  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <div className="flex-1">
           <GlassInput value={val} onChange={e => setVal(e.target.value)} className="text-lg font-mono" />
        </div>
        <div className="w-32">
          <GlassSelect value={base} onChange={e => setBase(Number(e.target.value))}>
             <option value={2} className="text-black">Bin (2)</option>
             <option value={8} className="text-black">Oct (8)</option>
             <option value={10} className="text-black">Dec (10)</option>
             <option value={16} className="text-black">Hex (16)</option>
          </GlassSelect>
        </div>
      </div>

      {!isNaN(parsed) && (
        <div className="grid grid-cols-1 gap-3">
          {[
            { b: 2, l: 'Binary' }, 
            { b: 8, l: 'Octal' }, 
            { b: 10, l: 'Decimal' }, 
            { b: 16, l: 'Hexadecimal' }
          ].map(item => (
            <GlassCard key={item.b} className="flex justify-between items-center py-4 relative overflow-hidden">
               <span className="text-gray-500 font-mono text-xs uppercase tracking-wider w-24">{item.l}</span>
               <span className="font-mono font-bold text-lg text-blue-200 truncate flex-1 text-right pl-4">{parsed.toString(item.b).toUpperCase()}</span>
               {base === item.b && <div className="absolute left-0 top-0 w-1 h-full bg-blue-500"></div>}
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};

export const Statistics = () => {
  const [input, setInput] = useState('1, 2, 3, 4, 5, 8, 2, 4');
  
  const nums = useMemo(() => input.split(/[\s,]+/).map(Number).filter(n => !isNaN(n)).sort((a,b) => a-b), [input]);
  
  const sum = nums.reduce((a,b) => a+b, 0);
  const mean = nums.length ? sum / nums.length : 0;
  const median = nums.length ? (nums.length % 2 === 0 ? (nums[nums.length/2-1] + nums[nums.length/2])/2 : nums[Math.floor(nums.length/2)]) : 0;
  const min = nums.length ? nums[0] : 0;
  const max = nums.length ? nums[nums.length-1] : 0;
  const range = max - min;
  
  // Variance and SD
  const variance = nums.length ? nums.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / nums.length : 0;
  const stdDev = Math.sqrt(variance);

  return (
     <div className="space-y-6">
       <GlassInput value={input} onChange={e => setInput(e.target.value)} placeholder="Enter numbers separated by commas" />
       <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            ['Count', nums.length, 'text-gray-200'], 
            ['Sum', sum, 'text-blue-400'], 
            ['Mean', mean.toFixed(2), 'text-purple-400'],
            ['Median', median, 'text-pink-400'], 
            ['Min', min, 'text-gray-300'], 
            ['Max', max, 'text-gray-300'], 
            ['Range', range, 'text-gray-400'],
            ['Std Dev', stdDev.toFixed(2), 'text-orange-400']
          ].map(([l, v, c]) => (
            <div key={String(l)} className="bg-white/5 rounded-xl p-4 text-center border border-white/5">
              <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">{l}</div>
              <div className={`text-xl font-bold ${c}`}>{v}</div>
            </div>
          ))}
       </div>
       
       {/* Simple Distribution Bar Chart */}
       {nums.length > 0 && (
         <div className="bg-white/5 p-6 rounded-2xl border border-white/5 mt-4">
            <div className="text-xs text-gray-400 uppercase tracking-wider mb-4">Distribution</div>
            <div className="flex items-end gap-1 h-32">
              {nums.map((n, i) => {
                 const height = ((n - min) / (max - min || 1)) * 80 + 10;
                 return (
                   <div key={i} className="flex-1 bg-blue-500/30 hover:bg-blue-500/50 rounded-t-sm relative group" style={{height: `${height}%`}}>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{n}</div>
                   </div>
                 )
              })}
            </div>
         </div>
       )}
     </div>
  );
};

// --- New Tools ---

export const PercentageCalc = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');

  const valA = parseFloat(a);
  const valB = parseFloat(b);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <GlassInput type="number" placeholder="Value A" value={a} onChange={e => setA(e.target.value)} />
        <GlassInput type="number" placeholder="Value B" value={b} onChange={e => setB(e.target.value)} />
      </div>

      <div className="grid gap-4">
         <GlassCard className="p-4">
            <div className="text-sm text-gray-400 mb-1">A is what % of B?</div>
            <div className="text-xl font-bold text-blue-400">{valB ? ((valA/valB)*100).toFixed(2) : 0}%</div>
         </GlassCard>
         <GlassCard className="p-4">
            <div className="text-sm text-gray-400 mb-1">A% of B is?</div>
            <div className="text-xl font-bold text-green-400">{((valA/100)*valB).toFixed(2)}</div>
         </GlassCard>
         <GlassCard className="p-4">
            <div className="text-sm text-gray-400 mb-1">% Change from A to B</div>
            <div className="text-xl font-bold text-purple-400">{valA ? (((valB-valA)/valA)*100).toFixed(2) : 0}%</div>
         </GlassCard>
      </div>
    </div>
  );
};

export const PrimeChecker = () => {
  const [num, setNum] = useState('');
  
  const isPrime = (n: number) => {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  };

  const factors = (n: number) => {
    const f = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i);
    return f;
  }

  const n = parseInt(num);
  const check = !isNaN(n) ? isPrime(n) : false;

  return (
    <div className="space-y-6 text-center">
      <GlassInput type="number" value={num} onChange={e => setNum(e.target.value)} placeholder="Enter number" className="text-center text-xl" />
      {num && (
        <div className={`py-12 text-5xl font-bold rounded-2xl ${check ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
           {check ? 'PRIME' : 'NOT PRIME'}
        </div>
      )}
      {num && !check && (
        <div className="text-sm text-gray-400">
          Factors: {factors(n).slice(0, 20).join(', ')} {factors(n).length > 20 ? '...' : ''}
        </div>
      )}
    </div>
  );
};

export const GCDLCM = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');

  const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
  const lcm = (x: number, y: number): number => (x * y) / gcd(x, y);

  const x = parseInt(a);
  const y = parseInt(b);

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <GlassInput type="number" value={a} onChange={e => setA(e.target.value)} placeholder="Number A" />
        <GlassInput type="number" value={b} onChange={e => setB(e.target.value)} placeholder="Number B" />
      </div>
      <div className="grid grid-cols-2 gap-4">
         <GlassCard className="text-center py-8">
            <div className="text-gray-400 text-xs uppercase mb-2">GCD</div>
            <div className="text-4xl font-bold text-blue-400">{(!isNaN(x) && !isNaN(y)) ? gcd(x,y) : '-'}</div>
         </GlassCard>
         <GlassCard className="text-center py-8">
            <div className="text-gray-400 text-xs uppercase mb-2">LCM</div>
            <div className="text-4xl font-bold text-purple-400">{(!isNaN(x) && !isNaN(y)) ? lcm(x,y) : '-'}</div>
         </GlassCard>
      </div>
    </div>
  );
};

export const GeometryCalc = () => {
  const [shape, setShape] = useState('Circle');
  const [v1, setV1] = useState('');
  const [v2, setV2] = useState('');

  let area = 0, perim = 0;
  const a = parseFloat(v1) || 0;
  const b = parseFloat(v2) || 0;

  if (shape === 'Circle') {
    area = Math.PI * a * a;
    perim = 2 * Math.PI * a;
  } else if (shape === 'Rectangle') {
    area = a * b;
    perim = 2 * (a + b);
  } else if (shape === 'Triangle') {
    area = 0.5 * a * b;
    perim = Math.sqrt(a*a + b*b) + a + b; // Assuming right angle for simplicity
  }

  return (
    <div className="space-y-6">
      <GlassSegmentedControl options={['Circle', 'Rectangle', 'Triangle']} value={shape} onChange={setShape} />
      <div className="flex gap-4">
         <div className="flex-1">
           <label className="text-xs text-gray-400 mb-1 block">{shape === 'Circle' ? 'Radius' : shape === 'Triangle' ? 'Base' : 'Width'}</label>
           <GlassInput type="number" value={v1} onChange={e => setV1(e.target.value)} />
         </div>
         {shape !== 'Circle' && (
           <div className="flex-1">
             <label className="text-xs text-gray-400 mb-1 block">{shape === 'Triangle' ? 'Height' : 'Length'}</label>
             <GlassInput type="number" value={v2} onChange={e => setV2(e.target.value)} />
           </div>
         )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <GlassCard className="p-4 text-center">
          <div className="text-xs text-gray-400 uppercase">Area</div>
          <div className="text-2xl font-bold text-green-400">{area.toFixed(2)}</div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <div className="text-xs text-gray-400 uppercase">Perimeter</div>
          <div className="text-2xl font-bold text-blue-400">{perim.toFixed(2)}</div>
        </GlassCard>
      </div>
    </div>
  );
};

export const QuadraticSolver = () => {
  const [a, setA] = useState('1');
  const [b, setB] = useState('-3');
  const [c, setC] = useState('2');

  const va = parseFloat(a);
  const vb = parseFloat(b);
  const vc = parseFloat(c);
  
  const d = vb*vb - 4*va*vc;
  let r1 = '', r2 = '';
  
  if (d > 0) {
    r1 = ((-vb + Math.sqrt(d)) / (2*va)).toFixed(2);
    r2 = ((-vb - Math.sqrt(d)) / (2*va)).toFixed(2);
  } else if (d === 0) {
    r1 = r2 = (-vb / (2*va)).toFixed(2);
  } else {
    const re = (-vb / (2*va)).toFixed(2);
    const im = (Math.sqrt(-d) / (2*va)).toFixed(2);
    r1 = `${re} + ${im}i`;
    r2 = `${re} - ${im}i`;
  }

  return (
    <div className="space-y-6 text-center">
       <div className="text-xl font-serif italic text-gray-400">ax² + bx + c = 0</div>
       <div className="flex gap-2 justify-center">
          <GlassInput type="number" value={a} onChange={e => setA(e.target.value)} placeholder="a" className="w-20 text-center" />
          <GlassInput type="number" value={b} onChange={e => setB(e.target.value)} placeholder="b" className="w-20 text-center" />
          <GlassInput type="number" value={c} onChange={e => setC(e.target.value)} placeholder="c" className="w-20 text-center" />
       </div>
       <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
          <div className="text-xs text-gray-400 mb-2">Roots</div>
          <div className="text-2xl font-bold text-blue-300">x₁ = {r1}</div>
          <div className="text-2xl font-bold text-blue-300">x₂ = {r2}</div>
       </div>
    </div>
  );
};

export const AverageCalc = () => {
  const [nums, setNums] = useState('');
  
  const arr = nums.split(/[,\s]+/).map(Number).filter(n => !isNaN(n));
  const sum = arr.reduce((a,b) => a+b, 0);
  const avg = arr.length ? sum / arr.length : 0;

  return (
    <div className="space-y-4">
      <GlassInput value={nums} onChange={e => setNums(e.target.value)} placeholder="10, 20, 30..." />
      <div className="grid grid-cols-2 gap-4">
        <GlassCard className="text-center py-6">
           <div className="text-xs text-gray-400 uppercase">Count</div>
           <div className="text-2xl font-bold">{arr.length}</div>
        </GlassCard>
        <GlassCard className="text-center py-6">
           <div className="text-xs text-gray-400 uppercase">Sum</div>
           <div className="text-2xl font-bold text-blue-400">{sum}</div>
        </GlassCard>
        <GlassCard className="text-center py-6 col-span-2 bg-green-500/10 border-green-500/20">
           <div className="text-xs text-gray-400 uppercase">Average</div>
           <div className="text-4xl font-bold text-green-400">{avg.toFixed(2)}</div>
        </GlassCard>
      </div>
    </div>
  );
};

export const SimpleInterest = () => {
  const [p, setP] = useState('1000');
  const [r, setR] = useState('5');
  const [t, setT] = useState('1');

  const interest = (parseFloat(p)*parseFloat(r)*parseFloat(t))/100;
  const total = parseFloat(p) + interest;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
         <GlassInput type="number" value={p} onChange={e => setP(e.target.value)} placeholder="Principal" />
         <GlassInput type="number" value={r} onChange={e => setR(e.target.value)} placeholder="Rate %" />
         <GlassInput type="number" value={t} onChange={e => setT(e.target.value)} placeholder="Years" />
      </div>
      <GlassCard className="text-center py-6">
         <div className="text-xs text-gray-400 uppercase">Interest</div>
         <div className="text-3xl font-bold text-green-400">{interest.toFixed(2)}</div>
         <div className="text-xs text-gray-400 uppercase mt-4">Total Amount</div>
         <div className="text-xl font-bold text-white">{total.toFixed(2)}</div>
      </GlassCard>
    </div>
  );
};

export const CompoundInterest = () => {
  const [p, setP] = useState('1000');
  const [r, setR] = useState('5');
  const [t, setT] = useState('5');
  const [n, setN] = useState('12'); // Monthly

  const amount = parseFloat(p) * Math.pow(1 + (parseFloat(r)/100)/parseFloat(n), parseFloat(n)*parseFloat(t));
  const interest = amount - parseFloat(p);

  return (
    <div className="space-y-4">
       <div className="grid grid-cols-2 gap-4">
          <GlassInput type="number" value={p} onChange={e => setP(e.target.value)} placeholder="Principal" />
          <GlassInput type="number" value={r} onChange={e => setR(e.target.value)} placeholder="Rate %" />
          <GlassInput type="number" value={t} onChange={e => setT(e.target.value)} placeholder="Years" />
          <GlassSelect value={n} onChange={e => setN(e.target.value)}>
             <option value="1" className="text-black">Annually</option>
             <option value="12" className="text-black">Monthly</option>
             <option value="4" className="text-black">Quarterly</option>
          </GlassSelect>
       </div>
       <GlassCard className="text-center py-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
         <div className="text-xs text-gray-400 uppercase">Total Amount</div>
         <div className="text-4xl font-bold text-white">{amount.toFixed(2)}</div>
         <div className="text-sm text-green-400 mt-2">+{interest.toFixed(2)} Interest</div>
       </GlassCard>
    </div>
  );
};
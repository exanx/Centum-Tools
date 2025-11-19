import React, { useState, useEffect } from 'react';
import { GlassInput, GlassSelect, GlassTextArea, GlassButton, GlassSegmentedControl } from '../components/GlassUI';
import { UnitType } from '../types';
import { Upload, Image as ImageIcon, FileText, Copy, Download } from 'lucide-react';

export const UnitConverter = ({ type }: { type: UnitType }) => {
  const units: Record<UnitType, Record<string, number>> = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254, mi: 1609.34 },
    weight: { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495 },
    volume: { l: 1, ml: 0.001, gal: 3.78541, fl_oz: 0.0295735 },
    speed: { 'm/s': 1, 'km/h': 0.277778, 'mph': 0.44704, 'knots': 0.514444 },
    temperature: { C: 1, F: 1, K: 1 }, // Handled specifically
    area: { 'sq_m': 1, 'sq_ft': 0.092903, 'acre': 4046.86, 'hectare': 10000 },
    time: { s: 1, ms: 0.001, min: 60, h: 3600, d: 86400 },
    digital: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
    energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3600000 },
    pressure: { Pa: 1, kPa: 1000, bar: 100000, psi: 6894.76, atm: 101325 },
    power: { W: 1, kW: 1000, hp: 745.7 },
    angle: { deg: 1, rad: 57.2958, grad: 0.9 },
    cooking: { ml: 1, tsp: 4.92892, tbsp: 14.7868, cup: 236.588, fl_oz: 29.5735 }
  };

  const [from, setFrom] = useState(Object.keys(units[type])[0]);
  const [to, setTo] = useState(Object.keys(units[type])[1]);
  const [val, setVal] = useState<string>('1');
  const [res, setRes] = useState<string>('');

  useEffect(() => {
    const v = parseFloat(val);
    if (isNaN(v)) { setRes(''); return; }

    let result = 0;
    if (type === 'temperature') {
      let c = v;
      if (from === 'F') c = (v - 32) * 5/9;
      if (from === 'K') c = v - 273.15;
      
      if (to === 'C') result = c;
      if (to === 'F') result = (c * 9/5) + 32;
      if (to === 'K') result = c + 273.15;
    } else {
      const base = v * units[type][from];
      result = base / units[type][to];
    }
    setRes(result.toFixed(4).replace(/\.?0+$/, ''));
  }, [val, from, to, type, units]);

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
      <div className="space-y-2">
        <GlassInput type="number" value={val} onChange={(e) => setVal(e.target.value)} />
        <GlassSelect value={from} onChange={(e) => setFrom(e.target.value)}>
          {Object.keys(units[type]).map(u => <option key={u} value={u} className="text-black">{u}</option>)}
        </GlassSelect>
      </div>
      <div className="text-2xl text-gray-500">=</div>
      <div className="space-y-2">
        <GlassInput value={res} readOnly className="bg-white/10" />
        <GlassSelect value={to} onChange={(e) => setTo(e.target.value)}>
          {Object.keys(units[type]).map(u => <option key={u} value={u} className="text-black">{u}</option>)}
        </GlassSelect>
      </div>
    </div>
  );
};

export const Base64Converter = () => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode' | 'image'>('encode');
  const [fileName, setFileName] = useState('');
  
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFileName(f.name);
      const reader = new FileReader();
      reader.onload = (ev) => {
        setInput(ev.target?.result as string);
      };
      reader.readAsDataURL(f);
    }
  };

  const output = React.useMemo(() => {
    if (mode === 'image') return input;
    try {
      return mode === 'encode' ? btoa(input) : atob(input);
    } catch {
      return "Invalid input";
    }
  }, [input, mode]);

  const download = () => {
    const link = document.createElement('a');
    link.href = output;
    link.download = fileName || 'download.txt';
    link.click();
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <GlassSegmentedControl 
        options={['encode', 'decode', 'image']} 
        value={mode} 
        onChange={(v) => {
          setMode(v as any);
          setInput('');
          setFileName('');
        }} 
      />

      {mode === 'image' ? (
        <div className="space-y-4 flex-1 flex flex-col">
          <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:bg-white/5 transition-colors relative">
            <input 
              type="file" 
              onChange={handleFile} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="flex flex-col items-center gap-2 text-gray-400">
               <Upload size={32} />
               <span>{fileName || "Drop an image or file here"}</span>
            </div>
          </div>
          
          {input && input.startsWith('data:image') && (
             <div className="h-40 bg-black/20 rounded-xl flex items-center justify-center p-2 border border-white/10">
                <img src={input} alt="Preview" className="max-h-full max-w-full object-contain" />
             </div>
          )}

          <div className="flex-1 relative">
             <GlassTextArea value={input} readOnly placeholder="Base64 output will appear here..." className="h-full font-mono text-xs" />
             <button 
                onClick={() => navigator.clipboard.writeText(input)} 
                className="absolute top-2 right-2 p-2 bg-black/50 rounded-lg text-gray-300 hover:text-white"
             >
               <Copy size={16} />
             </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 flex-1 flex flex-col">
           <GlassTextArea 
             value={input} 
             onChange={e => setInput(e.target.value)} 
             placeholder={mode === 'encode' ? "Text to encode..." : "Base64 to decode..."} 
             className="flex-1" 
           />
           <div className="flex justify-center">
              <div className="p-2 bg-white/10 rounded-full rotate-90 md:rotate-0">
                 ▼
              </div>
           </div>
           <GlassTextArea 
             value={output} 
             readOnly 
             className="flex-1 bg-white/5 font-mono text-sm" 
           />
        </div>
      )}
    </div>
  );
};

export const CSSUnitConverter = () => {
  const [px, setPx] = useState('16');
  const [base, setBase] = useState('16');

  const rem = parseFloat(px) / parseFloat(base);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
         <span className="text-sm text-gray-400">Base Size (px)</span>
         <input type="number" value={base} onChange={e => setBase(e.target.value)} className="bg-white/10 w-16 rounded-lg text-center p-1" />
      </div>
      <div className="flex gap-4 items-center">
         <GlassInput value={px} onChange={e => setPx(e.target.value)} placeholder="Pixels" />
         <span className="text-gray-500">=</span>
         <div className="bg-white/5 flex-1 p-3 rounded-xl font-mono text-center border border-white/5">
            {isNaN(rem) ? '-' : rem.toFixed(4)} rem
         </div>
      </div>
      <div className="flex gap-4 items-center">
         <GlassInput value={isNaN(rem) ? '' : rem.toString()} onChange={e => setPx((parseFloat(e.target.value) * parseFloat(base)).toString())} placeholder="Rem" />
         <span className="text-gray-500">=</span>
         <div className="bg-white/5 flex-1 p-3 rounded-xl font-mono text-center border border-white/5">
            {px} px
         </div>
      </div>
    </div>
  );
};
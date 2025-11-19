import React, { useState } from 'react';
import { GlassButton, GlassTextArea, GlassInput, GlassCard } from '../components/GlassUI';
import { Copy, RefreshCcw, Lock, Unlock, Upload, Key, Code } from 'lucide-react';

// --- Existing Tools ---

export const UUIDGenerator = () => {
  const [uuids, setUuids] = useState<string[]>([]);
  
  const gen = () => {
    const newUuids = Array(5).fill(0).map(() => crypto.randomUUID());
    setUuids(newUuids);
  };

  return (
    <div className="space-y-4">
      <GlassButton onClick={gen} className="w-full py-3 bg-blue-600 hover:bg-blue-500">Generate UUIDs</GlassButton>
      <div className="space-y-2">
        {uuids.map((id, i) => (
          <div key={i} className="flex items-center justify-between bg-white/5 p-3 rounded-xl font-mono text-sm">
            <span>{id}</span>
            <button onClick={() => navigator.clipboard.writeText(id)} className="text-gray-400 hover:text-white"><Copy size={16}/></button>
          </div>
        ))}
        {uuids.length === 0 && <div className="text-center text-gray-500 py-10">Click generate to create UUID v4</div>}
      </div>
    </div>
  );
};

export const JSONFormatter = () => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const format = () => {
    try {
      const obj = JSON.parse(input);
      setInput(JSON.stringify(obj, null, 2));
      setError('');
    } catch (e) {
      setError('Invalid JSON');
    }
  };

  const minify = () => {
     try {
      const obj = JSON.parse(input);
      setInput(JSON.stringify(obj));
      setError('');
    } catch (e) {
      setError('Invalid JSON');
    }
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      const r = new FileReader();
      r.onload = (ev) => setInput(ev.target?.result as string);
      r.readAsText(f);
    }
  };

  return (
    <div className="space-y-2 h-full flex flex-col">
      <div className="flex gap-2">
        <label className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors border border-white/5">
           <Upload size={16} />
           <span className="text-sm font-medium">Load</span>
           <input type="file" accept=".json" onChange={handleFile} className="hidden" />
        </label>
        <GlassButton onClick={format} className="flex-1">Prettify</GlassButton>
        <GlassButton onClick={minify} className="flex-1">Minify</GlassButton>
        <GlassButton onClick={() => setInput('')} className="bg-red-500/20 text-red-400">Clear</GlassButton>
      </div>
      {error && <div className="text-red-400 text-sm">{error}</div>}
      <GlassTextArea 
        value={input} 
        onChange={e => setInput(e.target.value)} 
        placeholder="Paste JSON here..." 
        className="flex-1 font-mono text-xs leading-relaxed min-h-[300px]"
      />
    </div>
  );
};

export const ContrastChecker = () => {
  const [c1, setC1] = useState('#000000');
  const [c2, setC2] = useState('#FFFFFF');

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : {r:0,g:0,b:0};
  }

  const luminance = (r: number, g: number, b: number) => {
    const a = [r, g, b].map(v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  }

  const rgb1 = hexToRgb(c1);
  const rgb2 = hexToRgb(c2);
  const l1 = luminance(rgb1.r, rgb1.g, rgb1.b);
  const l2 = luminance(rgb2.r, rgb2.g, rgb2.b);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Background</label>
          <div className="flex gap-2">
            <input type="color" value={c1} onChange={e => setC1(e.target.value)} className="h-10 w-10 rounded cursor-pointer" />
            <GlassInput value={c1} onChange={e => setC1(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Foreground</label>
          <div className="flex gap-2">
            <input type="color" value={c2} onChange={e => setC2(e.target.value)} className="h-10 w-10 rounded cursor-pointer" />
            <GlassInput value={c2} onChange={e => setC2(e.target.value)} />
          </div>
        </div>
      </div>
      
      <div className="p-8 rounded-xl text-center" style={{backgroundColor: c1, color: c2}}>
        <div className="text-3xl font-bold mb-2">Hello World</div>
        <p>The quick brown fox jumps over the lazy dog.</p>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-white/5 p-4 rounded-xl">
          <div className="text-xs text-gray-400">Contrast Ratio</div>
          <div className="text-2xl font-bold">{ratio.toFixed(2)}:1</div>
        </div>
        <div className={`p-4 rounded-xl ${ratio >= 4.5 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
          <div className="text-xs opacity-80">AA Normal</div>
          <div className="font-bold">{ratio >= 4.5 ? 'PASS' : 'FAIL'}</div>
        </div>
        <div className={`p-4 rounded-xl ${ratio >= 7 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
          <div className="text-xs opacity-80">AAA Normal</div>
          <div className="font-bold">{ratio >= 7 ? 'PASS' : 'FAIL'}</div>
        </div>
      </div>
    </div>
  );
};

export const PaletteGenerator = () => {
  const [colors, setColors] = useState<{hex: string, locked: boolean}[]>([]);

  const gen = () => {
    setColors(prev => {
      if (prev.length === 0) return Array(5).fill(0).map(() => ({ hex: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6,'0'), locked: false }));
      
      return prev.map(c => c.locked ? c : { ...c, hex: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6,'0') });
    });
  };

  React.useEffect(() => gen(), []);

  const toggleLock = (i: number) => {
    setColors(colors.map((c, idx) => idx === i ? { ...c, locked: !c.locked } : c));
  };

  return (
    <div className="h-[60vh] flex flex-col">
      <div className="flex-1 flex flex-col md:flex-row rounded-2xl overflow-hidden mb-4 shadow-2xl">
        {colors.map((c, i) => (
          <div key={i} className="flex-1 flex items-center justify-center relative group transition-all duration-300" style={{backgroundColor: c.hex}}>
             <div className="flex flex-col items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
               <button 
                 onClick={() => toggleLock(i)}
                 className="p-2 bg-black/20 rounded-full text-white hover:bg-black/40 backdrop-blur-md"
               >
                 {c.locked ? <Lock size={16} /> : <Unlock size={16} />}
               </button>
               <div 
                 className="bg-black/20 backdrop-blur-md text-white px-3 py-1 rounded-lg cursor-pointer font-mono" 
                 onClick={() => navigator.clipboard.writeText(c.hex)}
               >
                 {c.hex.toUpperCase()}
               </div>
             </div>
             {c.locked && <div className="absolute bottom-4 text-white/50 group-hover:opacity-0"><Lock size={14}/></div>}
          </div>
        ))}
      </div>
      <GlassButton onClick={gen} className="py-4 text-lg bg-white text-black hover:bg-gray-200">
        <RefreshCcw className={`mr-2 ${colors.every(c => c.locked) ? 'opacity-50' : ''}`} size={20} /> 
        Generate New Palette
      </GlassButton>
    </div>
  );
};

export const HashGenerator = () => {
  const [text, setText] = useState('');
  const [hash, setHash] = useState('');

  const calc = async () => {
    const msgBuffer = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    setHash(hashArray.map(b => b.toString(16).padStart(2, '0')).join(''));
  };

  React.useEffect(() => { calc(); }, [text]);

  return (
    <div className="space-y-4">
      <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Type text to hash..." />
      <div className="bg-black/30 p-4 rounded-xl break-all font-mono text-sm text-gray-300">
        <div className="text-xs text-gray-500 mb-1">SHA-256</div>
        {hash}
      </div>
      <GlassButton onClick={() => navigator.clipboard.writeText(hash)}><Copy size={16} className="mr-2"/> Copy Hash</GlassButton>
    </div>
  );
};

// --- New Tools ---

export const UrlEncoder = () => {
  const [text, setText] = useState('');
  return (
    <div className="space-y-4">
       <div className="grid md:grid-cols-2 gap-4">
          <div>
             <div className="text-xs text-gray-400 mb-2">Decoded</div>
             <GlassTextArea value={text} onChange={e => setText(e.target.value)} className="h-40" />
          </div>
          <div>
             <div className="text-xs text-gray-400 mb-2">Encoded</div>
             <GlassTextArea value={encodeURIComponent(text)} onChange={e => setText(decodeURIComponent(e.target.value))} className="h-40 bg-white/5" />
          </div>
       </div>
    </div>
  );
};

export const HtmlEntity = () => {
  const [text, setText] = useState('');
  const enc = text.replace(/[\u00A0-\u9999<>&]/g, (i) => '&#' + i.charCodeAt(0) + ';');
  
  return (
    <div className="space-y-4">
       <div className="grid md:grid-cols-2 gap-4">
          <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Raw HTML..." className="h-40" />
          <GlassTextArea value={enc} readOnly className="h-40 bg-white/5 font-mono text-xs" placeholder="Entities..." />
       </div>
    </div>
  );
};

export const KeyCodeFinder = () => {
  const [key, setKey] = useState<any>(null);

  React.useEffect(() => {
    const h = (e: KeyboardEvent) => {
       e.preventDefault();
       setKey({ key: e.key, code: e.code, which: e.which });
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  if (!key) return (
    <div className="h-[40vh] flex items-center justify-center text-2xl font-bold text-gray-500 animate-pulse">
       Press any key...
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center py-12 gap-8">
      <div className="text-9xl font-bold text-blue-400">{key.which}</div>
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
         <GlassCard className="text-center p-4">
            <div className="text-xs text-gray-400 uppercase">e.key</div>
            <div className="text-xl font-bold">{key.key}</div>
         </GlassCard>
         <GlassCard className="text-center p-4">
            <div className="text-xs text-gray-400 uppercase">e.code</div>
            <div className="text-xl font-bold">{key.code}</div>
         </GlassCard>
      </div>
    </div>
  );
};

export const MetaTagGen = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [url, setUrl] = useState('');

  const code = `
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
  `.trim();

  return (
    <div className="space-y-4">
       <GlassInput value={title} onChange={e => setTitle(e.target.value)} placeholder="Page Title" />
       <GlassInput value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" />
       <GlassInput value={url} onChange={e => setUrl(e.target.value)} placeholder="URL" />
       <GlassTextArea value={code} readOnly className="bg-black/30 font-mono text-xs h-40" />
    </div>
  );
};

export const JwtParser = () => {
  const [jwt, setJwt] = useState('');
  const [header, setHeader] = useState('');
  const [payload, setPayload] = useState('');

  React.useEffect(() => {
     try {
       const parts = jwt.split('.');
       if(parts.length === 3) {
          setHeader(JSON.stringify(JSON.parse(atob(parts[0])), null, 2));
          setPayload(JSON.stringify(JSON.parse(atob(parts[1])), null, 2));
       }
     } catch {}
  }, [jwt]);

  return (
    <div className="space-y-4 h-full flex flex-col">
       <GlassTextArea value={jwt} onChange={e => setJwt(e.target.value)} placeholder="Paste JWT..." className="h-24" />
       <div className="grid md:grid-cols-2 gap-4 flex-1">
          <GlassTextArea value={header} readOnly placeholder="Header" className="bg-white/5 font-mono text-xs h-full" />
          <GlassTextArea value={payload} readOnly placeholder="Payload" className="bg-white/5 font-mono text-xs h-full" />
       </div>
    </div>
  );
};

export const ChmodCalc = () => {
  const [val, setVal] = useState('755');
  
  const update = (i: number, v: number) => {
    const arr = val.split('').map(Number);
    arr[i] = v;
    setVal(arr.join(''));
  };

  return (
    <div className="space-y-8">
      <div className="text-center text-8xl font-mono font-bold text-green-400">{val}</div>
      <div className="grid grid-cols-3 gap-4">
         {[0,1,2].map(grp => {
           const v = parseInt(val[grp] || '0');
           return (
             <div key={grp} className="bg-white/5 p-4 rounded-xl space-y-2">
                <div className="text-center text-gray-400 font-bold mb-2">
                  {grp === 0 ? 'Owner' : grp === 1 ? 'Group' : 'Public'}
                </div>
                <label className="flex items-center justify-between cursor-pointer bg-white/5 p-2 rounded hover:bg-white/10">
                   <span>Read (4)</span>
                   <input type="checkbox" checked={(v & 4) === 4} onChange={() => update(grp, v ^ 4)} />
                </label>
                <label className="flex items-center justify-between cursor-pointer bg-white/5 p-2 rounded hover:bg-white/10">
                   <span>Write (2)</span>
                   <input type="checkbox" checked={(v & 2) === 2} onChange={() => update(grp, v ^ 2)} />
                </label>
                <label className="flex items-center justify-between cursor-pointer bg-white/5 p-2 rounded hover:bg-white/10">
                   <span>Exec (1)</span>
                   <input type="checkbox" checked={(v & 1) === 1} onChange={() => update(grp, v ^ 1)} />
                </label>
             </div>
           );
         })}
      </div>
      <div className="text-center font-mono text-gray-400">
         {val.split('').map(x => {
            const n = parseInt(x);
            return (n&4?'r':'-')+(n&2?'w':'-')+(n&1?'x':'-');
         }).join('')}
      </div>
    </div>
  );
};
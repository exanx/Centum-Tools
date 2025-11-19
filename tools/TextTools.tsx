import React, { useState, useMemo } from 'react';
import { GlassButton, GlassTextArea, GlassInput, GlassSegmentedControl, GlassCard } from '../components/GlassUI';
import { Copy, RefreshCcw, Check, X, Download, ArrowRightLeft, ArrowDownAZ } from 'lucide-react';

// --- Existing Tools ---

export const WordCounter = () => {
  const [text, setText] = useState('');
  
  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, '').length;
    const lines = text.split('\n').filter(x => x).length;
    const sentences = text.split(/[.!?]+/).filter(x => x.trim()).length;
    const paragraphs = text.split(/\n\n+/).filter(x => x.trim()).length;
    const readTime = Math.ceil(words / 200); // 200 wpm
    const speakTime = Math.ceil(words / 130); // 130 wpm

    // Simple keyword density
    const wordMap: Record<string, number> = {};
    text.toLowerCase().match(/\b\w+\b/g)?.forEach(w => {
      if (w.length > 3) wordMap[w] = (wordMap[w] || 0) + 1;
    });
    const topKeywords = Object.entries(wordMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return { words, chars, charsNoSpace, lines, sentences, paragraphs, readTime, speakTime, topKeywords };
  }, [text]);

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          ['Words', stats.words, 'text-blue-400'],
          ['Characters', stats.chars, 'text-purple-400'],
          ['No Spaces', stats.charsNoSpace, 'text-pink-400'],
          ['Sentences', stats.sentences, 'text-green-400'],
          ['Lines', stats.lines, 'text-yellow-400'],
          ['Paragraphs', stats.paragraphs, 'text-orange-400'],
          ['Read Time', `~${stats.readTime} m`, 'text-teal-400'],
          ['Speak Time', `~${stats.speakTime} m`, 'text-cyan-400'],
        ].map(([label, val, color]) => (
          <div key={String(label)} className="bg-white/5 border border-white/5 p-3 rounded-xl text-center">
            <div className={`text-2xl font-bold ${color}`}>{val}</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">{label}</div>
          </div>
        ))}
      </div>
      
      <div className="flex-1 grid md:grid-cols-[1fr_200px] gap-4 min-h-[300px]">
        <GlassTextArea 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="Type or paste text here to analyze..."
          className="h-full font-mono text-sm resize-none leading-relaxed"
        />
        <div className="bg-white/5 rounded-xl p-4 border border-white/5 h-full overflow-y-auto">
          <div className="text-xs font-bold text-gray-400 uppercase mb-3">Top Keywords</div>
          <div className="space-y-2">
            {stats.topKeywords.map(([word, count]) => (
              <div key={word} className="flex justify-between text-sm">
                <span className="text-gray-300">{word}</span>
                <span className="bg-white/10 px-2 rounded text-gray-400 text-xs flex items-center">{count}</span>
              </div>
            ))}
            {stats.topKeywords.length === 0 && <div className="text-gray-600 text-xs italic">Type more text...</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export const CaseConverter = () => {
  const [text, setText] = useState('');
  
  const convert = (type: string) => {
    let res = text;
    switch (type) {
      case 'UPPER': res = text.toUpperCase(); break;
      case 'lower': res = text.toLowerCase(); break;
      case 'Title': res = text.replace(/\w\S*/g, (w) => (w.replace(/^\w/, (c) => c.toUpperCase()))); break;
      case 'camel': res = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase()); break;
      case 'snake': res = text.toLowerCase().replace(/\s+/g, '_'); break;
      case 'kebab': res = text.toLowerCase().replace(/\s+/g, '-'); break;
      case 'Alternating': res = text.split('').map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join(''); break;
      case 'Inverse': res = text.split('').map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join(''); break;
    }
    setText(res);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 justify-center">
        {['UPPER', 'lower', 'Title', 'camel', 'snake', 'kebab', 'Alternating', 'Inverse'].map(t => (
          <button 
            key={t} 
            onClick={() => convert(t)}
            className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-sm font-medium transition-all"
          >
            {t}
          </button>
        ))}
        <button onClick={() => navigator.clipboard.writeText(text)} className="px-3 py-2 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-500/20"><Copy size={16}/></button>
      </div>
      <GlassTextArea 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Text to convert..."
        className="min-h-[300px] font-mono"
      />
    </div>
  );
};

export const LoremIpsum = () => {
  const [count, setCount] = useState(3);
  const [type, setType] = useState<'paragraphs'|'sentences'>('paragraphs');
  const [startWith, setStartWith] = useState(true);
  const [result, setResult] = useState('');

  const generate = () => {
    const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
    const sentences = lorem.split('. ');
    
    let output = [];
    if (type === 'paragraphs') {
      output = Array(count).fill(lorem);
    } else {
      for(let i=0; i<count; i++) output.push(sentences[i % sentences.length]);
    }
    
    let text = output.join('\n\n');
    if (startWith && !text.startsWith("Lorem ipsum")) {
      text = "Lorem ipsum dolor sit amet " + text;
    } else if (!startWith && text.startsWith("Lorem ipsum")) {
      text = text.replace("Lorem ipsum dolor sit amet, ", "Consectetur ");
    }
    setResult(text);
  };

  React.useEffect(generate, [count, type, startWith]);

  return (
    <div className="space-y-4">
      <div className="bg-white/5 p-4 rounded-xl flex flex-wrap gap-6 items-center border border-white/5">
        <GlassSegmentedControl 
          options={['paragraphs', 'sentences']} 
          value={type} 
          onChange={setType as any} 
          className="w-64"
        />
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Count: {count}</span>
          <input 
            type="range" min="1" max="20" value={count} 
            onChange={(e) => setCount(Number(e.target.value))} 
            className="accent-blue-500"
          />
        </div>
        <label className="flex items-center gap-2 cursor-pointer text-sm">
          <input type="checkbox" checked={startWith} onChange={e => setStartWith(e.target.checked)} className="rounded border-white/20 bg-white/10 text-blue-600" />
          Start with "Lorem ipsum"
        </label>
        <GlassButton onClick={() => navigator.clipboard.writeText(result)} className="ml-auto"><Copy size={16}/></GlassButton>
      </div>
      <GlassTextArea readOnly value={result} className="min-h-[300px] text-gray-300 leading-relaxed" />
    </div>
  );
};

export const PasswordGenerator = () => {
  const [len, setLen] = useState(16);
  const [opts, setOpts] = useState({
    upper: true,
    lower: true,
    num: true,
    sym: true,
    ambiguous: false
  });
  const [pass, setPass] = useState('');
  
  const generate = () => {
    let chars = "";
    if (opts.lower) chars += "abcdefghjkmnpqrstuvwxyz";
    if (opts.upper) chars += "ABCDEFGHJKLMNPQRSTUVWXYZ";
    if (opts.num) chars += "23456789";
    if (opts.sym) chars += "!@#$%^&*()_+";
    
    if (!opts.ambiguous) {
      if (opts.lower) chars += "ilo";
      if (opts.upper) chars += "IO";
      if (opts.num) chars += "10";
    }

    if (!chars) return setPass('');

    let res = "";
    const crypto = window.crypto;
    const array = new Uint32Array(len);
    crypto.getRandomValues(array);
    
    for(let i=0; i<len; i++) {
      res += chars.charAt(array[i] % chars.length);
    }
    setPass(res);
  };

  const strength = useMemo(() => {
    let s = 0;
    if (pass.length > 8) s += 1;
    if (pass.length > 12) s += 1;
    if (pass.match(/[A-Z]/)) s += 1;
    if (pass.match(/[0-9]/)) s += 1;
    if (pass.match(/[^A-Za-z0-9]/)) s += 1;
    return s; // 0-5
  }, [pass]);

  React.useEffect(generate, [len, opts]);

  const toggle = (k: keyof typeof opts) => setOpts(p => ({...p, [k]: !p[k]}));

  return (
    <div className="flex flex-col gap-6 py-4">
      <div className="relative">
         <div className="text-3xl font-mono bg-black/40 p-6 rounded-2xl break-all text-center min-h-[100px] flex items-center justify-center border border-white/10 shadow-inner">
           {pass || "Select options"}
         </div>
         <button 
            onClick={() => navigator.clipboard.writeText(pass)}
            className="absolute top-2 right-2 p-2 text-gray-500 hover:text-white transition-colors"
         >
           <Copy size={20} />
         </button>
      </div>

      {/* Strength Meter */}
      {pass && (
        <div className="flex gap-1 h-1.5 px-1">
          {[1,2,3,4,5].map(i => (
             <div key={i} className={`flex-1 rounded-full transition-all duration-500 ${
                i <= strength 
                  ? strength < 3 ? 'bg-red-500' : strength < 5 ? 'bg-yellow-500' : 'bg-green-500'
                  : 'bg-white/5'
             }`} />
          ))}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
           <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-300">Length</span>
                <span className="font-mono text-blue-400">{len}</span>
              </div>
              <input 
                type="range" min="6" max="64" value={len} 
                onChange={(e) => setLen(Number(e.target.value))} 
                className="w-full accent-blue-500"
              />
           </div>
           <GlassButton onClick={generate} variant="primary" className="w-full py-3">
             <RefreshCcw size={18} className="mr-2"/> Regenerate
           </GlassButton>
        </div>

        <div className="grid grid-cols-2 gap-3">
           {[
             ['Uppercase (A-Z)', 'upper'],
             ['Lowercase (a-z)', 'lower'],
             ['Numbers (0-9)', 'num'],
             ['Symbols (!@#)', 'sym'],
             ['Ambiguous (il1Lo0)', 'ambiguous']
           ].map(([label, key]) => (
             <button
               key={key}
               onClick={() => toggle(key as keyof typeof opts)}
               className={`p-3 rounded-xl border text-left text-sm transition-all flex justify-between items-center ${
                 opts[key as keyof typeof opts]
                   ? 'bg-blue-500/20 border-blue-500/50 text-blue-100'
                   : 'bg-white/5 border-white/5 text-gray-500'
               }`}
             >
               {label}
               {opts[key as keyof typeof opts] ? <Check size={14} /> : <X size={14} />}
             </button>
           ))}
        </div>
      </div>
    </div>
  );
};

export const MarkdownPreview = () => {
  const [input, setInput] = useState('# Hello\n\n**Bold text** and *italic*.\n\n- List item 1\n- List item 2\n\n> A quote');
  
  const html = useMemo(() => {
    let t = input
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mb-4 pb-2 border-b border-white/10">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mb-3 mt-6">$1</h2>')
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mb-2 mt-4">$1</h3>')
      .replace(/\*\*(.*)\*\*/gim, '<b class="text-blue-200">$1</b>')
      .replace(/\*(.*)\*/gim, '<i class="text-purple-200">$1</i>')
      .replace(/`(.*)`/gim, '<code class="bg-white/10 px-1 py-0.5 rounded font-mono text-sm text-yellow-300">$1</code>')
      .replace(/^- (.*$)/gim, '<li class="ml-4 list-disc text-gray-300 mb-1">$1</li>')
      .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-blue-500 pl-4 italic my-4 bg-white/5 p-3 rounded-r-lg text-gray-400">$1</blockquote>')
      .replace(/\n/gim, '<br>');
    return t;
  }, [input]);

  const exportHtml = () => {
    const blob = new Blob([html], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'document.html';
    link.click();
  };

  return (
    <div className="flex flex-col h-[70vh] gap-4">
      <div className="flex justify-end">
         <GlassButton onClick={exportHtml} className="text-sm py-1.5 px-3">
            <Download size={14} className="mr-2" /> Export HTML
         </GlassButton>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-0">
        <GlassTextArea 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          className="h-full font-mono text-sm resize-none" 
          placeholder="# Markdown Input"
        />
        <div 
          className="bg-white/5 rounded-xl p-6 overflow-y-auto border border-white/10 prose prose-invert max-w-none" 
          dangerouslySetInnerHTML={{__html: html}} 
        />
      </div>
    </div>
  );
};

export const MorseCode = () => {
  const [input, setInput] = useState('');
  const map: Record<string, string> = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....',
    'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.',
    'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
    '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----', ' ': '/'
  };

  const encoded = input.toUpperCase().split('').map(c => map[c] || c).join(' ');

  const play = () => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const dot = 0.08;
    let t = ctx.currentTime;
    
    encoded.split('').forEach(char => {
      if (char === '.' || char === '-') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 600;
        osc.start(t);
        const dur = char === '.' ? dot : dot * 3;
        osc.stop(t + dur);
        t += dur + dot;
      } else if (char === ' ' || char === '/') {
        t += dot * 3;
      }
    });
  };

  return (
    <div className="space-y-4">
      <GlassTextArea value={input} onChange={e => setInput(e.target.value)} placeholder="Type to translate to Morse..." />
      <div className="p-6 bg-black/30 rounded-xl font-mono text-xl tracking-widest text-blue-400 min-h-[100px] break-words border border-white/10 shadow-inner relative">
        {encoded}
        {input && (
           <button onClick={play} className="absolute bottom-4 right-4 p-2 bg-blue-600 rounded-full shadow-lg hover:bg-blue-500">
              <span className="sr-only">Play</span>
              🔊
           </button>
        )}
      </div>
    </div>
  );
};

export const CaesarCipher = () => {
  const [text, setText] = useState('');
  const [shift, setShift] = useState(13);

  const result = text.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
  });

  return (
    <div className="space-y-6">
       <div className="bg-white/5 p-4 rounded-xl border border-white/5">
         <div className="flex justify-between mb-2">
            <span className="text-sm text-gray-300">Shift Amount</span>
            <span className="font-mono text-blue-400 font-bold">{shift}</span>
         </div>
         <input type="range" min="1" max="25" value={shift} onChange={e => setShift(Number(e.target.value))} className="w-full accent-blue-500" />
       </div>
       <div className="grid md:grid-cols-2 gap-4">
          <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Plaintext..." className="h-40" />
          <GlassTextArea value={result} readOnly className="bg-blue-500/5 border-blue-500/20 h-40 text-blue-100" placeholder="Ciphertext..." />
       </div>
    </div>
  );
};

export const RegexTester = () => {
  const [regex, setRegex] = useState('');
  const [flags, setFlags] = useState('gm');
  const [text, setText] = useState('');

  const result = useMemo(() => {
    if(!regex) return text;
    try {
      const re = new RegExp(regex, flags);
      return text.replace(re, (match) => `<span class="bg-yellow-500 text-black rounded-sm px-0.5 font-bold shadow-sm">${match}</span>`);
    } catch {
      return text; // Show plain text on invalid regex
    }
  }, [regex, flags, text]);

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex gap-2">
        <div className="relative flex-1">
           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-mono">/</span>
           <GlassInput value={regex} onChange={e => setRegex(e.target.value)} placeholder="Pattern" className="font-mono pl-6" />
           <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 font-mono">/</span>
        </div>
        <GlassInput value={flags} onChange={e => setFlags(e.target.value)} placeholder="Flags" className="w-24 font-mono text-center" />
      </div>
      <div className="grid md:grid-cols-2 gap-4 flex-1 min-h-[300px]">
        <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Test string..." className="font-mono text-sm leading-relaxed h-full resize-none" />
        <div className="bg-black/30 p-4 rounded-xl font-mono text-sm whitespace-pre-wrap break-all border border-white/10 overflow-y-auto h-full" dangerouslySetInnerHTML={{__html: result || '<span class="text-gray-600">Matches will appear here...</span>'}} />
      </div>
    </div>
  );
};

// --- New Tools ---

export const TextReverser = () => {
  const [text, setText] = useState('');
  return (
    <div className="space-y-4">
       <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Text to reverse..." />
       <div className="flex justify-center"><ArrowRightLeft className="text-gray-500"/></div>
       <GlassTextArea value={text.split('').reverse().join('')} readOnly className="bg-white/5" />
    </div>
  );
};

export const TextBinary = () => {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<'To Bin'|'From Bin'>('To Bin');

  const res = useMemo(() => {
     if (mode === 'To Bin') {
       return text.split('').map(c => c.charCodeAt(0).toString(2).padStart(8,'0')).join(' ');
     } else {
       try {
         return text.split(' ').map(b => String.fromCharCode(parseInt(b, 2))).join('');
       } catch { return 'Invalid Binary'; }
     }
  }, [text, mode]);

  return (
    <div className="space-y-4">
      <GlassSegmentedControl options={['To Bin', 'From Bin']} value={mode} onChange={setMode as any} />
      <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Input..." />
      <GlassTextArea value={res} readOnly className="bg-white/5 font-mono text-sm" />
    </div>
  );
};

export const TextHex = () => {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<'To Hex'|'From Hex'>('To Hex');

  const res = useMemo(() => {
     if (mode === 'To Hex') {
       return text.split('').map(c => c.charCodeAt(0).toString(16)).join(' ');
     } else {
       try {
         return text.split(' ').map(h => String.fromCharCode(parseInt(h, 16))).join('');
       } catch { return 'Invalid Hex'; }
     }
  }, [text, mode]);

  return (
    <div className="space-y-4">
      <GlassSegmentedControl options={['To Hex', 'From Hex']} value={mode} onChange={setMode as any} />
      <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Input..." />
      <GlassTextArea value={res} readOnly className="bg-white/5 font-mono text-sm" />
    </div>
  );
};

export const LineSorter = () => {
  const [text, setText] = useState('');
  const [order, setOrder] = useState<'AZ'|'ZA'|'Short'|'Long'>('AZ');

  const sorted = useMemo(() => {
    const lines = text.split('\n').filter(l => l);
    if (order === 'AZ') lines.sort();
    if (order === 'ZA') lines.sort().reverse();
    if (order === 'Short') lines.sort((a,b) => a.length - b.length);
    if (order === 'Long') lines.sort((a,b) => b.length - a.length);
    return lines.join('\n');
  }, [text, order]);

  return (
    <div className="space-y-4">
      <GlassSegmentedControl options={['AZ', 'ZA', 'Short', 'Long']} value={order} onChange={setOrder as any} />
      <div className="grid md:grid-cols-2 gap-4">
         <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Unsorted lines..." className="h-64" />
         <GlassTextArea value={sorted} readOnly className="bg-white/5 h-64" placeholder="Sorted output..." />
      </div>
    </div>
  );
};

export const DuplicateRemover = () => {
  const [text, setText] = useState('');
  
  const unique = useMemo(() => {
    return [...new Set(text.split('\n'))].join('\n');
  }, [text]);

  return (
    <div className="space-y-4">
      <GlassTextArea value={text} onChange={e => setText(e.target.value)} placeholder="Paste list here..." className="h-64" />
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-400">Original: {text.split('\n').length} lines</span>
        <span className="text-sm text-gray-400">Unique: {unique.split('\n').length} lines</span>
      </div>
      <GlassTextArea value={unique} readOnly className="bg-white/5 h-64" />
    </div>
  );
};

export const TextDiff = () => {
  const [t1, setT1] = useState('');
  const [t2, setT2] = useState('');

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
         <GlassTextArea value={t1} onChange={e => setT1(e.target.value)} placeholder="Original Text" className="h-40" />
         <GlassTextArea value={t2} onChange={e => setT2(e.target.value)} placeholder="Modified Text" className="h-40" />
      </div>
      <div className="bg-black/30 p-4 rounded-xl font-mono text-sm min-h-[150px] border border-white/10">
         {t2.split('\n').map((line, i) => {
           const old = t1.split('\n')[i];
           if (line === old) return <div key={i} className="text-gray-500">{line}</div>;
           return (
             <div key={i}>
               {old !== undefined && <div className="bg-red-900/30 text-red-300 line-through select-none">- {old}</div>}
               <div className="bg-green-900/30 text-green-300">+ {line}</div>
             </div>
           );
         })}
      </div>
    </div>
  );
};

export const SlugGenerator = () => {
  const [text, setText] = useState('');
  const slug = text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');

  return (
    <div className="space-y-4">
      <GlassInput value={text} onChange={e => setText(e.target.value)} placeholder="Article Title..." />
      <div className="bg-white/5 p-4 rounded-xl font-mono text-green-400 flex justify-between items-center">
         {slug || 'slug-will-appear-here'}
         <button onClick={() => navigator.clipboard.writeText(slug)}><Copy size={16}/></button>
      </div>
    </div>
  );
};

export const TextRepeater = () => {
  const [text, setText] = useState('');
  const [count, setCount] = useState(10);
  const [sep, setSep] = useState('\\n');

  const res = Array(count).fill(text).join(sep.replace('\\n', '\n'));

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
         <GlassInput value={text} onChange={e => setText(e.target.value)} placeholder="Text to repeat" className="flex-1" />
         <GlassInput type="number" value={count} onChange={e => setCount(Number(e.target.value))} placeholder="Count" className="w-24" />
         <GlassInput value={sep} onChange={e => setSep(e.target.value)} placeholder="Separator" className="w-24" />
      </div>
      <GlassTextArea value={res} readOnly className="bg-white/5 h-64" />
    </div>
  );
};
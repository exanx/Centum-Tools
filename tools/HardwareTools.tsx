import React, { useEffect, useRef, useState } from 'react';
import { GlassButton, GlassCard } from '../components/GlassUI';
import { Camera, Mic, Volume2, Pause, Play, Navigation, Battery, MapPin, Ruler, Hand, Monitor, Speaker } from 'lucide-react';

// --- Existing Tools ---

export const Mirror = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => { if (videoRef.current) videoRef.current.srcObject = stream; })
        .catch(e => console.error(e));
    }
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const stream = videoRef.current?.srcObject as MediaStream;
      stream?.getTracks().forEach(t => t.stop());
    };
  }, [active]);

  return (
    <div className="flex flex-col items-center h-full">
      {!active && (
        <button 
           onClick={() => setActive(true)} 
           className="w-40 h-40 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex flex-col items-center justify-center gap-2 transition-all hover:scale-105"
        >
          <Camera size={40} className="text-blue-400" />
          <span className="text-sm font-medium">Start Mirror</span>
        </button>
      )}
      {active && (
        <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-black flex flex-col">
          <video ref={videoRef} autoPlay playsInline className="flex-1 w-full object-cover transform scale-x-[-1]" />
          <div className="absolute bottom-6 left-0 w-full flex justify-center">
             <button onClick={() => setActive(false)} className="bg-red-500 text-white px-8 py-3 rounded-full shadow-lg font-medium hover:bg-red-600 transition-colors">
               Stop Camera
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const Metronome = () => {
  const [bpm, setBpm] = useState(100);
  const [playing, setPlaying] = useState(false);
  const audioCtx = useRef<AudioContext | null>(null);
  const nextNoteTime = useRef(0);
  const timerID = useRef<number | null>(null);
  
  // Tap Tempo State
  const [taps, setTaps] = useState<number[]>([]);

  const scheduleNote = (time: number) => {
    const osc = audioCtx.current!.createOscillator();
    const env = audioCtx.current!.createGain();
    osc.frequency.value = 1000;
    env.gain.value = 1;
    env.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
    osc.connect(env);
    env.connect(audioCtx.current!.destination);
    osc.start(time);
    osc.stop(time + 0.05);
  };

  const scheduler = () => {
    while (nextNoteTime.current < audioCtx.current!.currentTime + 0.1) {
      scheduleNote(nextNoteTime.current);
      nextNoteTime.current += 60.0 / bpm;
    }
    timerID.current = window.setTimeout(scheduler, 25);
  };

  useEffect(() => {
    if (playing) {
      audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      nextNoteTime.current = audioCtx.current.currentTime + 0.05;
      scheduler();
    } else {
      if (timerID.current) clearTimeout(timerID.current);
      if (audioCtx.current) audioCtx.current.close();
    }
    return () => { if(timerID.current) clearTimeout(timerID.current); };
  }, [playing, bpm]);

  const handleTap = () => {
    const now = Date.now();
    // Reset if pause is too long (2s)
    const newTaps = (taps.length > 0 && now - taps[taps.length-1] > 2000) 
      ? [now] 
      : [...taps, now];
    
    setTaps(newTaps);

    if (newTaps.length > 1) {
       // Calculate average interval
       const intervals = [];
       for(let i=1; i<newTaps.length; i++) intervals.push(newTaps[i] - newTaps[i-1]);
       const avgMs = intervals.reduce((a,b) => a+b, 0) / intervals.length;
       const newBpm = Math.round(60000 / avgMs);
       if (newBpm >= 40 && newBpm <= 220) setBpm(newBpm);
    }
  };

  return (
    <div className="text-center space-y-8 py-6">
       <div className="relative inline-block">
          <div className="text-8xl font-bold text-blue-500 tabular-nums">{bpm}</div>
          <div className="text-gray-400 text-sm uppercase tracking-widest">Beats Per Minute</div>
       </div>
       
       <div className="px-8">
         <input 
           type="range" min="40" max="220" value={bpm} 
           onChange={e => setBpm(Number(e.target.value))}
           className="w-full accent-blue-500 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
         />
         <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
           <span>40</span><span>220</span>
         </div>
       </div>

       <div className="flex justify-center gap-6">
          <GlassButton 
             onClick={() => setPlaying(!playing)} 
             className={`w-24 h-24 rounded-[2rem] flex flex-col items-center justify-center transition-all ${playing ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'hover:bg-white/10'}`}
          >
             {playing ? <Pause size={32} className="mb-1" /> : <Play size={32} className="ml-1 mb-1" />}
             <span className="text-xs">{playing ? 'STOP' : 'START'}</span>
          </GlassButton>
          
          <GlassButton 
             onClick={handleTap}
             className="w-24 h-24 rounded-[2rem] flex flex-col items-center justify-center active:scale-95 bg-white/5 hover:bg-white/10"
          >
             <Hand size={32} className="mb-1 text-purple-400" />
             <span className="text-xs text-purple-300">TAP</span>
          </GlassButton>
       </div>
    </div>
  );
};

export const ScreenInfo = () => {
  const [info, setInfo] = useState({ w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio, ua: navigator.userAgent });

  useEffect(() => {
    const handleResize = () => setInfo({ w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio, ua: navigator.userAgent });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="space-y-4">
      <GlassCard className="p-8 text-center">
        <div className="text-gray-400 text-sm uppercase tracking-widest mb-2">Viewport Resolution</div>
        <div className="text-5xl font-bold font-mono text-blue-400">{info.w} <span className="text-gray-600">x</span> {info.h}</div>
      </GlassCard>
      <div className="grid grid-cols-2 gap-4">
         <GlassCard className="p-6 text-center">
            <div className="text-gray-400 text-xs uppercase mb-2">Pixel Ratio</div>
            <div className="text-3xl font-bold">{info.dpr}x</div>
         </GlassCard>
         <GlassCard className="p-6 text-center">
            <div className="text-gray-400 text-xs uppercase mb-2">Orientation</div>
            <div className="text-3xl font-bold">{info.w > info.h ? 'Land' : 'Port'}</div>
         </GlassCard>
      </div>
      <GlassCard className="p-4 text-xs font-mono text-gray-500 break-all bg-black/20 border-transparent">
        {info.ua}
      </GlassCard>
    </div>
  );
};

export const DogWhistle = () => {
  const [freq, setFreq] = useState(15000);
  const [active, setActive] = useState(false);
  const osc = useRef<OscillatorNode|null>(null);
  const ctx = useRef<AudioContext|null>(null);

  const toggle = () => {
    if (!active) {
       ctx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
       osc.current = ctx.current.createOscillator();
       osc.current.frequency.value = freq;
       osc.current.connect(ctx.current.destination);
       osc.current.start();
       setActive(true);
    } else {
       osc.current?.stop();
       ctx.current?.close();
       setActive(false);
    }
  };

  useEffect(() => {
    if (active && osc.current) osc.current.frequency.value = freq;
  }, [freq, active]);

  return (
    <div className="text-center space-y-8 py-6">
       <div className="bg-black/30 rounded-3xl p-8 border border-white/5">
         <div className="text-6xl font-bold text-yellow-400 mb-2">{freq} <span className="text-lg text-gray-500">Hz</span></div>
         <div className="text-gray-400 text-sm">High Frequency Generator</div>
       </div>
       
       <div className="px-4">
         <input type="range" min="1000" max="22000" step="100" value={freq} onChange={e => setFreq(Number(e.target.value))} className="w-full accent-yellow-500 h-4 rounded-full bg-white/10 appearance-none" />
       </div>

       <div className="flex justify-center">
         <button 
            onClick={toggle} 
            className={`w-32 h-32 rounded-full text-2xl font-bold shadow-2xl transition-all duration-200 ${active ? 'bg-yellow-500 text-black scale-105 shadow-yellow-500/50' : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'}`}
         >
            {active ? 'STOP' : 'PLAY'}
         </button>
       </div>
    </div>
  );
};

export const SoundMeter = () => {
  const [level, setLevel] = useState(0);
  const [active, setActive] = useState(false);
  const raf = useRef<number>(0);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const ana = ctx.createAnalyser();
      ana.fftSize = 256;
      src.connect(ana);
      const buf = new Uint8Array(ana.frequencyBinCount);
      
      setActive(true);
      const loop = () => {
        ana.getByteFrequencyData(buf);
        const avg = buf.reduce((a,b) => a+b) / buf.length;
        setLevel(avg);
        raf.current = requestAnimationFrame(loop);
      };
      loop();
    } catch(e) { console.error(e); }
  };

  const stop = () => {
    cancelAnimationFrame(raf.current);
    setActive(false);
    setLevel(0);
  };

  return (
    <div className="flex flex-col items-center gap-8 py-6">
      <div className="relative w-64 h-64">
         <div className="absolute inset-0 rounded-full border-[12px] border-white/5"></div>
         <div className="absolute inset-0 rounded-full border-[12px] border-blue-500 transition-all duration-100 ease-linear" 
              style={{ clipPath: `inset(${100 - (level/150)*100}% 0 0 0)` }}></div>
         <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-5xl font-bold">{Math.round(level)}</span>
            <span className="text-sm text-gray-400 uppercase tracking-widest mt-2">dB (Est)</span>
         </div>
      </div>
      {!active ? (
        <GlassButton onClick={start} variant="primary" className="px-8 py-3">Start Mic</GlassButton>
      ) : (
        <GlassButton onClick={stop} variant="danger" className="px-8 py-3">Stop Mic</GlassButton>
      )}
      <p className="text-xs text-gray-500 max-w-xs text-center">
        Note: Web audio values are relative. This is not a calibrated decibel meter.
      </p>
    </div>
  );
};

export const BatteryInfo = () => {
  const [batt, setBatt] = useState<any>(null);

  useEffect(() => {
    if ((navigator as any).getBattery) {
      (navigator as any).getBattery().then((b: any) => {
        setBatt(b);
        b.addEventListener('levelchange', () => setBatt({...b}));
        b.addEventListener('chargingchange', () => setBatt({...b}));
      });
    }
  }, []);

  if (!batt) return <div className="text-center py-20 text-gray-500">Battery API not supported on this device</div>;

  const level = Math.round(batt.level * 100);
  const isCharging = batt.charging;

  return (
    <div className="flex flex-col items-center py-10 space-y-8">
       <div className="relative w-40 h-72 border-8 border-white/20 rounded-[2rem] p-3 bg-black/40 backdrop-blur-md">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/20 rounded-t-lg"></div>
          <div 
            className={`w-full h-full rounded-xl transition-all duration-1000 flex items-center justify-center relative overflow-hidden ${
              level < 20 ? 'bg-red-500' : isCharging ? 'bg-green-500' : 'bg-blue-500'
            }`} 
            style={{ height: `${level}%`, marginTop: `${100-level}%` }}
          >
            {isCharging && <div className="absolute inset-0 bg-white/20 animate-pulse"></div>}
          </div>
       </div>
       <div className="text-center">
         <div className="text-6xl font-bold mb-2">{level}%</div>
         <div className={`text-lg font-medium flex items-center justify-center gap-2 ${isCharging ? 'text-green-400' : 'text-gray-400'}`}>
           {isCharging ? 'Charging' : 'Discharging'} 
           {isCharging && '⚡'}
         </div>
       </div>
    </div>
  );
};

export const Vibration = () => {
  const vibe = (pattern: number | number[]) => {
    if (navigator.vibrate) navigator.vibrate(pattern);
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      {[
        { name: 'Short', p: 200, icon: Volume2 },
        { name: 'Long', p: 1000, icon: Volume2 },
        { name: 'Double', p: [200, 100, 200], icon: Volume2 },
        { name: 'Sos', p: [200, 100, 200, 100, 200, 300, 500, 100, 500, 100, 500, 300, 200, 100, 200, 100, 200], icon: Volume2 },
        { name: 'Heart', p: [200, 100, 200, 600], icon: Volume2 },
        { name: 'Ramp', p: [50, 50, 100, 50, 150, 50, 200, 50, 300], icon: Volume2 },
      ].map((v, i) => (
        <GlassButton key={i} onClick={() => vibe(v.p as any)} className="h-24 flex-col hover:bg-blue-500/20 hover:border-blue-500/50">
          <v.icon className="mb-2 opacity-70"/> 
          {v.name}
        </GlassButton>
      ))}
    </div>
  );
};

export const BubbleLevel = () => {
  const [pos, setPos] = useState({x: 0, y: 0});
  
  useEffect(() => {
    const handle = (e: DeviceOrientationEvent) => {
      if (e.beta !== null && e.gamma !== null) {
        setPos({ x: e.gamma || 0, y: e.beta || 0 });
      }
    };
    window.addEventListener('deviceorientation', handle);
    return () => window.removeEventListener('deviceorientation', handle);
  }, []);

  const x = Math.min(Math.max(pos.x, -45), 45);
  const y = Math.min(Math.max(pos.y, -45), 45);
  const balanced = Math.abs(x) < 2 && Math.abs(y) < 2;

  return (
    <div className="flex items-center justify-center h-[60vh] flex-col gap-8">
       <div className={`w-64 h-64 rounded-full border-8 bg-black/40 relative flex items-center justify-center overflow-hidden transition-colors duration-500 ${balanced ? 'border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]' : 'border-white/20'}`}>
          {/* Crosshairs */}
          <div className="absolute w-full h-[1px] bg-white/10"></div>
          <div className="absolute h-full w-[1px] bg-white/10"></div>
          <div className={`w-32 h-32 rounded-full border border-white/10 absolute`}></div>
          
          {/* Bubble */}
          <div 
             className={`w-16 h-16 rounded-full shadow-[inset_-5px_-5px_15px_rgba(0,0,0,0.3)] transition-transform duration-100 ease-out backdrop-blur-sm ${balanced ? 'bg-green-400' : 'bg-blue-500'}`}
             style={{ transform: `translate(${x*2}px, ${y*2}px)` }}
          >
             <div className="w-4 h-4 bg-white/30 rounded-full absolute top-3 left-3"></div>
          </div>
       </div>
       <div className={`text-xl font-mono font-bold ${balanced ? 'text-green-400' : 'text-gray-400'}`}>
         X: {Math.round(pos.x)}° &nbsp; Y: {Math.round(pos.y)}°
       </div>
    </div>
  );
};

export const Geolocation = () => {
  const [loc, setLoc] = useState<GeolocationCoordinates|null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (navigator.geolocation) {
      const w = navigator.geolocation.watchPosition(p => setLoc(p.coords), e => setErr(e.message));
      return () => navigator.geolocation.clearWatch(w);
    } else {
      setErr("Not supported");
    }
  }, []);

  if (err) return <div className="text-red-400 text-center py-20 border border-red-500/20 bg-red-500/10 rounded-2xl">{err}</div>;
  if (!loc) return <div className="text-center py-20 text-gray-500 animate-pulse">Connecting to Satellites...</div>;

  return (
    <div className="space-y-4">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <GlassCard className="flex items-center justify-between p-6">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><MapPin /></div>
             <span className="text-gray-400 text-sm uppercase">Latitude</span>
           </div>
           <span className="font-mono text-2xl font-bold">{loc.latitude.toFixed(6)}</span>
         </GlassCard>
         <GlassCard className="flex items-center justify-between p-6">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><MapPin /></div>
             <span className="text-gray-400 text-sm uppercase">Longitude</span>
           </div>
           <span className="font-mono text-2xl font-bold">{loc.longitude.toFixed(6)}</span>
         </GlassCard>
       </div>

       <div className="grid grid-cols-3 gap-4">
         <GlassCard className="text-center py-4">
            <div className="text-xs text-gray-400 mb-1">Accuracy</div>
            <div className="text-xl font-bold text-green-400">±{Math.round(loc.accuracy)}m</div>
         </GlassCard>
         <GlassCard className="text-center py-4">
            <div className="text-xs text-gray-400 mb-1">Altitude</div>
            <div className="text-xl font-bold">{loc.altitude ? Math.round(loc.altitude)+'m' : 'N/A'}</div>
         </GlassCard>
         <GlassCard className="text-center py-4">
            <div className="text-xs text-gray-400 mb-1">Speed</div>
            <div className="text-xl font-bold">{loc.speed ? (loc.speed * 3.6).toFixed(1) + ' kph' : '0'}</div>
         </GlassCard>
       </div>
       
       <a 
         href={`https://www.google.com/maps/search/?api=1&query=${loc.latitude},${loc.longitude}`} 
         target="_blank" 
         rel="noreferrer"
         className="block w-full"
       >
          <GlassButton className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white">Open in Maps</GlassButton>
       </a>
    </div>
  );
};

// --- New Tools ---

export const ScreenTester = () => {
  const [color, setColor] = useState<string|null>(null);
  const colors = ['red', 'green', 'blue', 'white', 'black'];

  if (color) {
    return (
      <div 
         className="fixed inset-0 z-[100] cursor-pointer" 
         style={{backgroundColor: color}}
         onClick={() => setColor(colors[colors.indexOf(color)+1] || null)}
      />
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-8">
       <Monitor size={64} className="text-gray-500" />
       <div className="text-center text-gray-400 max-w-xs">
         Tap start to cycle through full screen colors to check for dead pixels. Tap screen to advance.
       </div>
       <GlassButton onClick={() => setColor('red')} className="px-8 py-4">Start Test</GlassButton>
    </div>
  );
};

export const TextToSpeech = () => {
  const [text, setText] = useState('');
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);

  const speak = () => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate;
    u.pitch = pitch;
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="space-y-6">
       <textarea 
          value={text} 
          onChange={e => setText(e.target.value)} 
          placeholder="Type something to speak..."
          className="w-full h-40 bg-white/5 rounded-xl p-4 outline-none focus:ring-1 focus:ring-blue-500"
       />
       <div className="grid grid-cols-2 gap-4">
         <div>
            <label className="text-xs text-gray-400">Speed: {rate}x</label>
            <input type="range" min="0.5" max="2" step="0.1" value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full" />
         </div>
         <div>
            <label className="text-xs text-gray-400">Pitch: {pitch}</label>
            <input type="range" min="0.5" max="2" step="0.1" value={pitch} onChange={e => setPitch(Number(e.target.value))} className="w-full" />
         </div>
       </div>
       <GlassButton onClick={speak} className="w-full py-3 bg-blue-600 hover:bg-blue-500" disabled={!text}>
         <Speaker className="mr-2" /> Speak
       </GlassButton>
    </div>
  );
};

export const DeviceMotion = () => {
  const [acc, setAcc] = useState({x:0, y:0, z:0});

  useEffect(() => {
    const h = (e: DeviceMotionEvent) => {
       if(e.accelerationIncludingGravity) {
         setAcc({
           x: e.accelerationIncludingGravity.x || 0,
           y: e.accelerationIncludingGravity.y || 0,
           z: e.accelerationIncludingGravity.z || 0
         });
       }
    };
    window.addEventListener('devicemotion', h);
    return () => window.removeEventListener('devicemotion', h);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-8">
       <div className="grid grid-cols-3 gap-4 w-full max-w-md">
          {['X', 'Y', 'Z'].map(axis => (
            <GlassCard key={axis} className="text-center py-8">
               <div className="text-2xl font-bold text-blue-400">
                 {(acc[axis.toLowerCase() as keyof typeof acc] || 0).toFixed(2)}
               </div>
               <div className="text-xs text-gray-500 mt-2">Axis {axis}</div>
            </GlassCard>
          ))}
       </div>
       <div className="text-xs text-gray-500 text-center">
          Shake your device to see values change
       </div>
    </div>
  );
};
import React, { useState, useEffect, useRef } from 'react';
import { GlassButton, GlassInput, GlassCard, GlassTextArea, GlassSegmentedControl } from '../components/GlassUI';
import { Plus, Trash2, Check, X, Save, Search, History } from 'lucide-react';

export const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const safeEval = (eq: string) => {
    try {
      // Replace scientific functions with Math equivalents
      let evalStr = eq
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E')
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/sqrt\(/g, 'Math.sqrt(')
        .replace(/log\(/g, 'Math.log10(')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/\^/g, '**');
      
      // eslint-disable-next-line no-eval
      const res = eval(evalStr);
      if (!isFinite(res) || isNaN(res)) return 'Error';
      
      // Format to avoid long decimals
      return parseFloat(res.toFixed(8)).toString();
    } catch {
      return 'Error';
    }
  };

  const handlePress = (val: string) => {
    if (val === '=') {
      const res = safeEval(equation);
      if (res !== 'Error') {
        setHistory(prev => [`${equation} = ${res}`, ...prev].slice(0, 10));
        setDisplay(res);
        setEquation(res);
      } else {
        setDisplay('Error');
      }
    } else if (val === 'C') {
      setDisplay('0');
      setEquation('');
    } else if (val === 'DEL') {
      const newEq = equation.slice(0, -1);
      setEquation(newEq);
      setDisplay(newEq || '0');
    } else {
      const newEq = display === '0' || display === 'Error' ? val : equation + val;
      setEquation(newEq);
      setDisplay(newEq);
    }
  };

  const basicBtns = [
    'C', 'DEL', '%', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '(', ')'
  ];

  const sciBtns = [
    'sin(', 'cos(', 'tan(', '^',
    'sqrt(', 'π', 'log(', 'ln('
  ];

  return (
    <div className="max-w-md mx-auto relative">
      {showHistory && (
        <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl z-10 rounded-3xl p-4 border border-white/10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">History</h3>
            <button onClick={() => setShowHistory(false)} className="p-2 bg-white/10 rounded-full"><X size={16}/></button>
          </div>
          <div className="space-y-2">
            {history.map((h, i) => (
              <div key={i} className="p-3 bg-white/5 rounded-xl text-right font-mono text-sm">{h}</div>
            ))}
            {history.length === 0 && <div className="text-center text-gray-500 mt-10">No history yet</div>}
          </div>
        </div>
      )}

      <div className="bg-black/40 p-6 rounded-3xl mb-4 text-right relative overflow-hidden">
        <button onClick={() => setShowHistory(true)} className="absolute top-4 left-4 text-gray-500 hover:text-white"><History size={20}/></button>
        <div className="text-gray-400 text-sm h-6 mb-1 font-mono overflow-hidden text-ellipsis whitespace-nowrap pl-10">{equation}</div>
        <div className="text-5xl font-bold truncate tracking-tight">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-2">
        {sciBtns.map(btn => (
          <button
            key={btn}
            onClick={() => handlePress(btn)}
            className="h-10 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium hover:bg-blue-500/20 transition-colors"
          >
            {btn.replace('(', '')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-3">
        {basicBtns.map((btn) => (
          <GlassButton 
            key={btn} 
            onClick={() => handlePress(btn)}
            className={`h-14 text-xl font-medium ${['C', 'DEL'].includes(btn) ? 'text-red-400' : 'text-gray-200'}`}
          >
            {btn}
          </GlassButton>
        ))}
        <GlassButton 
          onClick={() => handlePress('=')}
          className="col-span-4 bg-blue-600 hover:bg-blue-500 text-white h-14 text-2xl mt-2"
        >
          =
        </GlassButton>
      </div>
    </div>
  );
};

export const TodoList = () => {
  const [todos, setTodos] = useState<{id: number, text: string, done: boolean}[]>(() => {
    const saved = localStorage.getItem('omni_todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<'All'|'Active'|'Done'>('All');

  useEffect(() => {
    localStorage.setItem('omni_todos', JSON.stringify(todos));
  }, [todos]);

  const add = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.done));
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'Active') return !t.done;
    if (filter === 'Done') return t.done;
    return true;
  });

  return (
    <div className="max-w-md mx-auto h-[65vh] flex flex-col">
      <div className="flex gap-2 mb-4">
        <GlassInput 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="Add a task..."
        />
        <GlassButton onClick={add} variant="primary"><Plus /></GlassButton>
      </div>

      <div className="flex justify-between items-center mb-4">
        <GlassSegmentedControl 
          options={['All', 'Active', 'Done']} 
          value={filter} 
          onChange={setFilter}
          className="w-64"
        />
        {todos.some(t => t.done) && (
          <button onClick={clearCompleted} className="text-xs text-red-400 hover:text-red-300 px-2">
            Clear Done
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 no-scrollbar pr-1">
        {filteredTodos.map(t => (
          <GlassCard key={t.id} className="flex items-center justify-between p-3 group">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button 
                onClick={() => setTodos(todos.map(i => i.id === t.id ? {...i, done: !i.done} : i))}
                className={`w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center transition-colors ${t.done ? 'bg-green-500 border-green-500 text-black' : 'border-gray-500 hover:border-blue-400'}`}
              >
                {t.done && <Check size={14} strokeWidth={3} />}
              </button>
              <span className={`truncate transition-all ${t.done ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                {t.text}
              </span>
            </div>
            <button onClick={() => setTodos(todos.filter(i => i.id !== t.id))} className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
              <Trash2 size={16} />
            </button>
          </GlassCard>
        ))}
        {filteredTodos.length === 0 && <div className="text-center text-gray-500 mt-20 italic">No tasks found</div>}
      </div>
      <div className="text-xs text-gray-500 text-center mt-2">
        {todos.filter(t => !t.done).length} items left
      </div>
    </div>
  );
};

export const Notes = () => {
  const [notes, setNotes] = useState<{id: number, text: string, date: string}[]>(() => {
    const saved = localStorage.getItem('omni_notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeNote, setActiveNote] = useState<string>('');
  const [view, setView] = useState<'list'|'edit'>('list');
  const [editId, setEditId] = useState<number|null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('omni_notes', JSON.stringify(notes));
  }, [notes]);

  const save = () => {
    if (!activeNote.trim()) { setView('list'); return; }
    if (editId) {
      setNotes(notes.map(n => n.id === editId ? {...n, text: activeNote, date: new Date().toLocaleString()} : n));
    } else {
      setNotes([{id: Date.now(), text: activeNote, date: new Date().toLocaleString()}, ...notes]);
    }
    setActiveNote('');
    setEditId(null);
    setView('list');
  };

  const del = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if(window.confirm('Delete this note?')) {
      setNotes(notes.filter(n => n.id !== id));
    }
  };

  const filteredNotes = notes.filter(n => n.text.toLowerCase().includes(searchTerm.toLowerCase()));

  if (view === 'edit') {
    return (
      <div className="h-[70vh] flex flex-col">
        <div className="flex justify-between mb-4">
          <GlassButton onClick={() => setView('list')} className="bg-transparent border-0"><X /></GlassButton>
          <div className="text-sm text-gray-400 mt-2">{editId ? 'Editing Note' : 'New Note'}</div>
          <GlassButton onClick={save} variant="primary"><Save size={18} className="mr-2" /> Save</GlassButton>
        </div>
        <GlassTextArea 
          value={activeNote} 
          onChange={e => setActiveNote(e.target.value)} 
          className="flex-1 text-lg leading-relaxed resize-none" 
          placeholder="Write something..." 
          autoFocus
        />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input 
          type="text" 
          placeholder="Search notes..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:bg-white/10 transition-colors"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[160px]">
        <button 
          onClick={() => { setActiveNote(''); setEditId(null); setView('edit'); }}
          className="h-full rounded-2xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center text-gray-400 hover:bg-white/5 hover:border-blue-500/50 hover:text-blue-400 transition-all group"
        >
          <div className="p-3 bg-white/5 rounded-full mb-2 group-hover:scale-110 transition-transform">
            <Plus size={24}/>
          </div>
          <span className="font-medium">New Note</span>
        </button>
        {filteredNotes.map(n => (
          <div 
            key={n.id}
            onClick={() => { setActiveNote(n.text); setEditId(n.id); setView('edit'); }}
            className="bg-glass p-4 rounded-2xl relative group hover:bg-white/10 transition-colors cursor-pointer flex flex-col border border-white/5 hover:border-white/10 shadow-sm"
          >
             <div className="text-xs text-gray-500 mb-2 font-medium">{n.date.split(',')[0]}</div>
             <div className="flex-1 overflow-hidden text-sm text-gray-300 whitespace-pre-wrap line-clamp-5 leading-relaxed">{n.text}</div>
             <button onClick={(e) => del(e, n.id)} className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-lg opacity-0 group-hover:opacity-100 transition-all text-red-400 hover:bg-red-500 hover:text-white">
               <Trash2 size={14} />
             </button>
          </div>
        ))}
      </div>
      {filteredNotes.length === 0 && searchTerm && (
        <div className="text-center text-gray-500 mt-10">No notes found</div>
      )}
    </div>
  );
};
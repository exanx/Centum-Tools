import React, { useState, useMemo } from 'react';
import { TOOLS } from './constants';
import { ToolCategory } from './types';
import { Search, Menu, ChevronLeft, Grid, X } from 'lucide-react';
import { GlassCard } from './components/GlassUI';

function App() {
  const [activeToolId, setActiveToolId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [menuOpen, setMenuOpen] = useState(false);

  const activeTool = useMemo(() => TOOLS.find(t => t.id === activeToolId), [activeToolId]);
  
  const categories = ['All', ...Object.values(ToolCategory)];

  const filteredTools = useMemo(() => {
    return TOOLS.filter(t => {
      const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === 'All' || t.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-gray-100 flex flex-col selection:bg-blue-500/30">
      
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {activeToolId ? (
               <button onClick={() => setActiveToolId(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                 <ChevronLeft />
               </button>
            ) : (
              <div className="bg-blue-600 p-2 rounded-lg">
                <Grid size={20} className="text-white" />
              </div>
            )}
            <h1 className="font-bold text-xl tracking-tight">
              {activeTool ? activeTool.name : 'Centum Tools'}
            </h1>
          </div>
          
          {!activeToolId && (
            <div className="relative hidden md:block w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search 100+ tools..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:bg-white/10 transition-colors"
              />
            </div>
          )}

          {/* Mobile Menu Toggle (Only on Dashboard) */}
          {!activeToolId && (
             <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
               {menuOpen ? <X /> : <Menu />}
             </button>
          )}
        </div>
        
        {/* Categories Bar (Dashboard Only) */}
        {!activeToolId && (
          <div className={`md:block border-t border-white/5 ${menuOpen ? 'block' : 'hidden'}`}>
             <div className="max-w-7xl mx-auto overflow-x-auto no-scrollbar py-2 px-4 flex gap-2">
               {categories.map(c => (
                 <button
                   key={c}
                   onClick={() => setActiveCategory(c)}
                   className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                     activeCategory === c 
                       ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                       : 'text-gray-400 hover:text-white hover:bg-white/5'
                   }`}
                 >
                   {c}
                 </button>
               ))}
             </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6">
        {activeTool ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <activeTool.component />
          </div>
        ) : (
          <>
             {/* Mobile Search */}
             <div className="relative md:hidden mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search tools..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:bg-white/10 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredTools.map(tool => (
                <GlassCard 
                  key={tool.id} 
                  onClick={() => setActiveToolId(tool.id)}
                  className="cursor-pointer flex flex-col items-center text-center gap-3 py-6 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-300 group-hover:from-blue-500/30 group-hover:to-purple-500/30">
                    <tool.icon size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-200">{tool.name}</div>
                    <div className="text-xs text-gray-500 mt-1 line-clamp-1">{tool.description}</div>
                  </div>
                </GlassCard>
              ))}
            </div>

            {filteredTools.length === 0 && (
              <div className="text-center py-20 text-gray-500">
                <div className="text-4xl mb-2">🔍</div>
                <p>No tools found matching "{search}"</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
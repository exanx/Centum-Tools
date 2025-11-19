import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", onClick, ...props }) => (
  <div 
    onClick={onClick}
    className={`bg-glass backdrop-blur-xl border border-glassBorder rounded-2xl p-4 shadow-lg transition-all duration-300 hover:bg-glassHover ${onClick ? 'cursor-pointer hover:scale-[1.01] active:scale-[0.99]' : ''} hover:shadow-blue-500/10 ${className}`}
    {...props}
  >
    {children}
  </div>
);

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  variant?: 'primary' | 'danger' | 'success' | 'default';
}

export const GlassButton: React.FC<GlassButtonProps> = ({ children, onClick, active = false, variant = 'default', className = "", ...props }) => {
  let colors = 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border-white/5';
  
  if (active || variant === 'primary') colors = 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 hover:bg-blue-500 border-transparent';
  if (variant === 'danger') colors = 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border-red-500/20';
  if (variant === 'success') colors = 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border-green-500/20';

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 border ${colors} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const GlassInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    {...props}
    className={`w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all disabled:opacity-50 ${props.className || ''}`}
  />
);

export const GlassTextArea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    {...props}
    className={`w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all disabled:opacity-50 ${props.className || ''}`}
  />
);

export const GlassSelect = (props: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <div className="relative">
    <select
      {...props}
      className={`w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all appearance-none ${props.className || ''}`}
    >
      {props.children}
    </select>
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
      ▼
    </div>
  </div>
);

interface GlassSegmentedControlProps<T extends string> {
  options: T[];
  value: T;
  onChange: (val: T) => void;
  className?: string;
}

export const GlassSegmentedControl = <T extends string>({ options, value, onChange, className="" }: GlassSegmentedControlProps<T>) => (
  <div className={`flex p-1 bg-black/40 border border-white/10 rounded-xl ${className}`}>
    {options.map(opt => (
      <button
        key={opt}
        onClick={() => onChange(opt)}
        className={`flex-1 py-1.5 px-4 rounded-lg text-sm font-medium transition-all capitalize ${
          value === opt 
            ? 'bg-blue-600 text-white shadow-lg' 
            : 'text-gray-400 hover:text-white hover:bg-white/5'
        }`}
      >
        {opt}
      </button>
    ))}
  </div>
);
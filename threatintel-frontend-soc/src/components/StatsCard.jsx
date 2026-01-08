export default function StatsCard({ title, value, icon, trend, color = 'blue' }) {
  const colorClasses = {
    blue: {
      bg: 'from-blue-500/20 to-blue-600/10',
      border: 'border-blue-500/30',
      text: 'text-blue-400',
      glow: 'hover:shadow-blue-500/20',
      iconBg: 'bg-blue-500/20',
    },
    green: {
      bg: 'from-green-500/20 to-green-600/10',
      border: 'border-green-500/30',
      text: 'text-green-400',
      glow: 'hover:shadow-green-500/20',
      iconBg: 'bg-green-500/20',
    },
    red: {
      bg: 'from-red-500/20 to-red-600/10',
      border: 'border-red-500/30',
      text: 'text-red-400',
      glow: 'hover:shadow-red-500/20',
      iconBg: 'bg-red-500/20',
    },
    amber: {
      bg: 'from-amber-500/20 to-amber-600/10',
      border: 'border-amber-500/30',
      text: 'text-amber-400',
      glow: 'hover:shadow-amber-500/20',
      iconBg: 'bg-amber-500/20',
    },
    purple: {
      bg: 'from-purple-500/20 to-purple-600/10',
      border: 'border-purple-500/30',
      text: 'text-purple-400',
      glow: 'hover:shadow-purple-500/20',
      iconBg: 'bg-purple-500/20',
    },
  };

  const c = colorClasses[color] || colorClasses.blue;

  return (
    <div 
      className={`
        relative overflow-hidden rounded-2xl p-6 
        bg-gradient-to-br ${c.bg} 
        border ${c.border}
        hover:scale-[1.02] hover:shadow-xl ${c.glow}
        transition-all duration-300 cursor-pointer group
      `}
    >
      {/* Background decoration */}
      <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-gradient-to-br from-white/5 to-transparent blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
      
      <div className="relative flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</p>
          <p className="text-4xl font-bold text-white">
            {value !== undefined ? value.toLocaleString() : '—'}
          </p>
          {trend && (
            <div className={`flex items-center gap-1 text-sm ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
              <span>{trend > 0 ? '↑' : '↓'}</span>
              <span>{Math.abs(trend)}% from last week</span>
            </div>
          )}
        </div>
        
        {icon && (
          <div className={`w-12 h-12 rounded-xl ${c.iconBg} flex items-center justify-center text-2xl`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
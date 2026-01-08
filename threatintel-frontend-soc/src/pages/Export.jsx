import { useState } from 'react';

const exportOptions = [
  {
    id: 'json',
    title: 'JSON Export',
    description: 'Raw JSON format for custom integrations',
    icon: '📄',
    color: 'blue',
    url: 'http://localhost:8000/export/json',
  },
  {
    id: 'stix',
    title: 'STIX Bundle',
    description: 'Structured Threat Information Expression format',
    icon: '🔐',
    color: 'purple',
    url: 'http://localhost:8000/export/stix',
  },
  {
    id: 'sigma',
    title: 'Sigma Rules',
    description: 'Generic signature format for SIEM systems',
    icon: '📋',
    color: 'amber',
    url: 'http://localhost:8000/export/sigma',
  },
  {
    id: 'soar',
    title: 'SOAR Bundle',
    description: 'Playbook-ready format for automation platforms',
    icon: '🤖',
    color: 'green',
    url: 'http://localhost:8000/export/soar',
  },
];

const colorClasses = {
  blue: {
    bg: 'from-blue-500/20 to-blue-600/10',
    border: 'border-blue-500/30 hover:border-blue-500/50',
    iconBg: 'bg-blue-500/20',
    text: 'text-blue-400',
  },
  purple: {
    bg: 'from-purple-500/20 to-purple-600/10',
    border: 'border-purple-500/30 hover:border-purple-500/50',
    iconBg: 'bg-purple-500/20',
    text: 'text-purple-400',
  },
  amber: {
    bg: 'from-amber-500/20 to-amber-600/10',
    border: 'border-amber-500/30 hover:border-amber-500/50',
    iconBg: 'bg-amber-500/20',
    text: 'text-amber-400',
  },
  green: {
    bg: 'from-green-500/20 to-green-600/10',
    border: 'border-green-500/30 hover:border-green-500/50',
    iconBg: 'bg-green-500/20',
    text: 'text-green-400',
  },
};

export default function Export() {
  const [selected, setSelected] = useState(null);
  const [downloading, setDownloading] = useState(null);

  const handleExport = async (option) => {
    setDownloading(option.id);
    // Simulate download delay
    setTimeout(() => {
      window.open(option.url, '_blank');
      setDownloading(null);
    }, 500);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Export Data</h1>
          <p className="text-slate-400">Download your threat intelligence in various formats</p>
        </div>

        {/* Export Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {exportOptions.map((option) => {
            const c = colorClasses[option.color];
            const isSelected = selected === option.id;
            const isDownloading = downloading === option.id;

            return (
              <div
                key={option.id}
                onClick={() => setSelected(option.id)}
                className={`
                  relative overflow-hidden rounded-2xl p-6 cursor-pointer
                  bg-gradient-to-br ${c.bg}
                  border-2 ${isSelected ? c.border.replace('border-', 'border-').replace('/30', '/60') : c.border}
                  transition-all duration-300 group
                  ${isSelected ? 'ring-2 ring-offset-2 ring-offset-slate-900 ring-blue-500/50 scale-[1.02]' : 'hover:scale-[1.01]'}
                `}
              >
                {/* Background glow */}
                <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-gradient-to-br from-white/5 to-transparent blur-2xl group-hover:scale-150 transition-transform duration-500"></div>

                <div className="relative flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl ${c.iconBg} flex items-center justify-center text-3xl`}>
                    {option.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-1">{option.title}</h3>
                    <p className="text-slate-400 text-sm mb-4">{option.description}</p>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleExport(option);
                      }}
                      disabled={isDownloading}
                      className={`
                        px-4 py-2 rounded-xl text-sm font-medium
                        bg-gradient-to-r from-blue-500 to-purple-600 text-white
                        hover:opacity-90 transition-all shadow-lg shadow-blue-500/25
                        disabled:opacity-50 disabled:cursor-not-allowed
                        flex items-center gap-2
                      `}
                    >
                      {isDownloading ? (
                        <>
                          <span className="animate-spin">⏳</span>
                          Preparing...
                        </>
                      ) : (
                        <>
                          <span>📥</span>
                          Download
                        </>
                      )}
                    </button>
                  </div>

                  {/* Selected indicator */}
                  {isSelected && (
                    <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Batch Export Section */}
        <div className="glass rounded-2xl p-6 border border-slate-700/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Batch Export</h3>
              <p className="text-slate-400 text-sm">Download all formats at once</p>
            </div>
            <button className="px-6 py-3 rounded-xl text-sm font-medium bg-slate-800/50 text-slate-300 border border-slate-600/50 hover:bg-slate-700/50 hover:text-white transition-all flex items-center gap-2">
              <span>📦</span>
              Export All Formats
            </button>
          </div>
        </div>

        {/* Recent Exports */}
        <div className="mt-8 glass rounded-2xl p-6 border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Exports</h3>
          <div className="space-y-3">
            {[
              { format: 'STIX Bundle', time: 'Today, 2:34 PM', size: '1.2 MB', status: 'completed' },
              { format: 'JSON Export', time: 'Today, 11:20 AM', size: '856 KB', status: 'completed' },
              { format: 'Sigma Rules', time: 'Yesterday', size: '234 KB', status: 'completed' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-800/30 hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-400">✓</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{item.format}</p>
                    <p className="text-slate-400 text-xs">{item.time} • {item.size}</p>
                  </div>
                </div>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 transition-all">
                  Re-download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

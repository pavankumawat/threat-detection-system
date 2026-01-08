import { useState } from 'react';

const typeColors = {
  ip: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  domain: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  hash: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  url: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  email: 'bg-green-500/20 text-green-400 border-green-500/30',
  default: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
};

const confidenceColors = {
  high: 'text-red-400',
  medium: 'text-amber-400',
  low: 'text-green-400',
};

export default function IOCtable({ data }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const filteredData = data.filter(item => {
    const matchesSearch = item.indicator?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.source?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || item.type?.toLowerCase() === selectedType;
    return matchesSearch && matchesType;
  });

  const types = ['all', ...new Set(data.map(d => d.type?.toLowerCase()).filter(Boolean))];

  return (
    <div className="glass rounded-2xl border border-slate-700/50 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">Indicators of Compromise</h3>
            <p className="text-sm text-slate-400">{data.length} total indicators</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search indicators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64 px-4 py-2 pl-10 rounded-xl bg-slate-800/50 border border-slate-600/50 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">🔍</span>
            </div>
            
            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-600/50 text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
            >
              {types.map(type => (
                <option key={type} value={type} className="bg-slate-800">
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-800/50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Indicator</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Source</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Confidence</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Tags</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {filteredData.length > 0 ? (
              filteredData.map((item, idx) => (
                <tr 
                  key={idx} 
                  className="hover:bg-slate-800/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center text-sm">
                        {item.type === 'ip' ? '🌐' : item.type === 'domain' ? '🔗' : item.type === 'hash' ? '#️⃣' : '📄'}
                      </div>
                      <span className="text-white font-mono text-sm">{item.indicator}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${typeColors[item.type?.toLowerCase()] || typeColors.default}`}>
                      {item.type?.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-300">{item.source || '—'}</td>
                  <td className="px-6 py-4">
                    <span className={`font-medium ${confidenceColors[item.confidence?.toLowerCase()] || 'text-slate-400'}`}>
                      {item.confidence || '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {item.tags?.length > 0 ? (
                        item.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-md text-xs bg-slate-700/50 text-slate-300">
                            {tag}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="opacity-0 group-hover:opacity-100 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 transition-all">
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center">
                  <div className="text-4xl mb-3">🔍</div>
                  <p className="text-slate-400">No indicators found</p>
                  <p className="text-slate-500 text-sm">Try adjusting your search or filters</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {filteredData.length > 0 && (
        <div className="px-6 py-4 border-t border-slate-700/50 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing <span className="text-white font-medium">{filteredData.length}</span> of <span className="text-white font-medium">{data.length}</span> indicators
          </p>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-800/50 text-slate-400 border border-slate-600/50 hover:bg-slate-700/50 hover:text-white transition-all">
              Previous
            </button>
            <button className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-800/50 text-slate-400 border border-slate-600/50 hover:bg-slate-700/50 hover:text-white transition-all">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
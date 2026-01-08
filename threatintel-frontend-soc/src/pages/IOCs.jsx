import { useEffect, useState } from 'react';
import { api } from '../api/client';
import IOCtable from '../components/IOCtable';

export default function IOCs() {
  const [iocs, setIocs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/iocs')
      .then(r => setIocs(r.data))
      .catch(err => console.error('Failed to fetch IOCs:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Indicators of Compromise</h1>
            <p className="text-slate-400">Browse and manage your threat intelligence indicators</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-xl text-sm font-medium bg-slate-800/50 text-slate-300 border border-slate-600/50 hover:bg-slate-700/50 hover:text-white transition-all flex items-center gap-2">
              <span>📥</span>
              Import
            </button>
            <button className="px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90 transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2">
              <span>➕</span>
              Add IOC
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'IPs', count: iocs.filter(i => i.type?.toLowerCase() === 'ip').length, icon: '🌐' },
            { label: 'Domains', count: iocs.filter(i => i.type?.toLowerCase() === 'domain').length, icon: '🔗' },
            { label: 'Hashes', count: iocs.filter(i => i.type?.toLowerCase() === 'hash').length, icon: '#️⃣' },
            { label: 'URLs', count: iocs.filter(i => i.type?.toLowerCase() === 'url').length, icon: '📄' },
          ].map((item, i) => (
            <div key={i} className="glass rounded-xl p-4 border border-slate-700/50 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center text-xl">
                {item.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{item.count}</p>
                <p className="text-xs text-slate-400">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        {loading ? (
          <div className="glass rounded-2xl p-8 border border-slate-700/50">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-slate-700 rounded w-1/4"></div>
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-12 bg-slate-700/50 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <IOCtable data={iocs} />
        )}
      </div>
    </div>
  );
}

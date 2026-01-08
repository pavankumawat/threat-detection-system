import { useEffect, useState } from 'react';
import { api } from '../api/client';
import StatsCard from '../components/StatsCard';
import IOCChart from '../components/IOCChart';

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [chart, setChart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/stats')
      .then(r => {
        setStats(r.data);
        setChart(r.data.breakdown || []);
      })
      .catch(err => console.error('Failed to fetch stats:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-slate-400">Monitor your threat intelligence in real-time</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-xl text-sm font-medium bg-slate-800/50 text-slate-300 border border-slate-600/50 hover:bg-slate-700/50 hover:text-white transition-all flex items-center gap-2">
              <span>🔄</span>
              Refresh
            </button>
            <button className="px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90 transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2">
              <span>➕</span>
              Add IOC
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="glass rounded-2xl p-6 h-32 animate-pulse">
                <div className="h-4 bg-slate-700 rounded w-24 mb-4"></div>
                <div className="h-8 bg-slate-700 rounded w-16"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard 
              title="Total IOCs" 
              value={stats.total || 0} 
              icon="🎯"
              color="blue"
              trend={12}
            />
            <StatsCard 
              title="High Confidence" 
              value={stats.high || 0} 
              icon="🔴"
              color="red"
              trend={-5}
            />
            <StatsCard 
              title="Medium Confidence" 
              value={stats.medium || 0} 
              icon="🟡"
              color="amber"
            />
            <StatsCard 
              title="Low Confidence" 
              value={stats.low || 0} 
              icon="🟢"
              color="green"
            />
          </div>
        )}

        {/* Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <IOCChart data={chart} />
          
          {/* Recent Activity */}
          <div className="glass rounded-2xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { action: 'New IOC added', type: 'IP', time: '2 min ago', icon: '🆕' },
                { action: 'Export completed', type: 'STIX', time: '15 min ago', icon: '📤' },
                { action: 'Threat detected', type: 'Domain', time: '1 hr ago', icon: '⚠️' },
                { action: 'Rule updated', type: 'Sigma', time: '3 hrs ago', icon: '📝' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/50 transition-colors cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-slate-700/50 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{item.action}</p>
                    <p className="text-slate-400 text-xs">{item.type}</p>
                  </div>
                  <span className="text-slate-500 text-xs">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 glass rounded-2xl p-6 border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Scan URL', icon: '🔗', color: 'blue' },
              { label: 'Check IP', icon: '🌐', color: 'purple' },
              { label: 'Hash Lookup', icon: '#️⃣', color: 'amber' },
              { label: 'Generate Report', icon: '📊', color: 'green' },
            ].map((action, i) => (
              <button
                key={i}
                className={`
                  p-4 rounded-xl border border-slate-600/50 bg-slate-800/30
                  hover:bg-slate-800/50 hover:border-slate-500/50
                  transition-all group flex flex-col items-center gap-3
                `}
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{action.icon}</span>
                <span className="text-sm text-slate-300 font-medium">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

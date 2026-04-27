import { motion } from 'motion/react';
import { Leaf, Users, Droplets, CloudRain, Globe, ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ImpactDashboard() {
  const stats = [
    { label: 'Items Re-homed', value: '12,482', icon: Leaf, trend: '+12%', color: 'text-emerald-600', iconBg: 'bg-emerald-50' },
    { label: 'Families Helped', value: '8,920', icon: Users, trend: '+8%', color: 'text-sky-600', iconBg: 'bg-sky-50' },
    { label: 'Water Saved (L)', value: '2.5M', icon: Droplets, trend: '+15%', color: 'text-emerald-600', iconBg: 'bg-emerald-50' },
    { label: 'CO2 Saved (kg)', value: '3,420', icon: Globe, trend: '+10%', color: 'text-sky-600', iconBg: 'bg-sky-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 py-12 bg-slate-50 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <div className="meta-label text-emerald-600 mb-2">Statistical Overview</div>
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Environmental Impact</h2>
        </div>
        <div className="glass-card px-6 py-3 flex items-center gap-4 bg-white/50 backdrop-blur-sm">
          <div className="w-9 h-9 bg-emerald-100 rounded-full flex items-center justify-center">
            <CloudRain className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="meta-label">Local Demand</p>
            <p className="text-sm font-bold text-slate-700">High (Cold Front Incoming)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 relative group overflow-hidden hover:border-emerald-200 transition-colors"
          >
            <div className={cn("inline-flex p-3 rounded-xl mb-6", stat.iconBg)}>
              <stat.icon className={cn("w-5 h-5", stat.color)} />
            </div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</span>
              <span className="text-xs font-bold text-emerald-500 flex items-center">
                <ArrowUpRight className="w-3 h-3" /> {stat.trend}
              </span>
            </div>
            <p className="meta-label">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 glass-card p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-slate-900">Redistribution Activity</h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="w-3 h-3 rounded-full bg-sky-500"></span>
            </div>
          </div>
          <div className="h-64 flex items-end gap-3 px-2">
            {[40, 70, 45, 90, 65, 80, 100, 85, 60, 75, 55, 95].map((h, i) => (
              <div key={i} className="flex-1 group relative">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className={cn(
                    "w-full rounded-t-lg transition-all cursor-pointer",
                    i % 2 === 0 ? "bg-emerald-500/20 group-hover:bg-emerald-500/40" : "bg-sky-500/20 group-hover:bg-sky-500/40"
                  )}
                ></motion.div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6 px-2">
            {['Jan', 'Mar', 'Jun', 'Sep', 'Dec'].map(m => (
              <span key={m} className="meta-label">{m}</span>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden flex flex-col">
          <div className="relative z-10 flex-grow">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
              <Globe className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight">Your Impact Rank</h3>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">You are in the top 5% of local donors. Your contributions have directly saved 450L of water this month.</p>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>PROGRESS TO GOLD STATUS</span>
                <span className="text-emerald-400">85%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '85%' }}
                  className="h-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]"
                ></motion.div>
              </div>
            </div>
          </div>
          
          <button className="relative z-10 w-full bg-white text-slate-900 py-3 rounded-full font-bold hover:bg-slate-100 transition-all text-sm uppercase tracking-wider">
            Share My Impact
          </button>
          
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl opacity-50 -mr-32 -mt-32"></div>
        </div>
      </div>
    </div>
  );
}

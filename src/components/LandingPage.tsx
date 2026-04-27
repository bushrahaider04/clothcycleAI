import { motion } from 'motion/react';
import { Leaf, Search, MapPin, Wind, Heart, Recycle, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden px-6">
        <div className="max-w-4xl text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="meta-label mb-6 text-emerald-600">Smart Redistribution Platform</div>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight text-slate-900 tracking-tight">
              Give your clothes <br /><span className="text-emerald-600">a new purpose.</span>
            </h1>
            <p className="text-xl mb-12 max-w-2xl mx-auto text-slate-500 font-medium">
              Join our community and redistribute gently used garments using AI matching based on weather, location, and real-time demand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donor/list" className="bg-slate-900 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-slate-800 transition-all transform hover:scale-[1.02] shadow-xl shadow-slate-200">
                Donate Items
              </Link>
              <Link to="/receiver" className="bg-white border border-slate-200 text-slate-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition-all transform hover:scale-[1.02]">
                Receive Help
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Subtle decorative elements */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-emerald-100 opacity-30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-sky-100 opacity-40 rounded-full blur-3xl"></div>
      </section>

      {/* Stats Quickbar */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Re-homed', value: '12K+', color: 'text-emerald-600' },
            { label: 'Families', value: '8.5K', color: 'text-sky-600' },
            { label: 'Waste Saved', value: '45T', color: 'text-emerald-600' },
            { label: 'Water Saved', value: '2.5M', color: 'text-sky-600' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 flex flex-col items-center justify-center text-center">
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
              <span className="meta-label mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">How ClothCycle Works</h2>
          <p className="text-slate-500 font-medium">Simple, efficient, and impactful.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Search, title: 'AI Identification', desc: 'Upload a photo and let our AI handle categorization and tagging automatically.' },
            { icon: MapPin, title: 'Smart Proximity', desc: 'Matches are prioritized based on location to minimize environmental impact.' },
            { icon: Wind, title: 'Weather Priority', desc: 'Thermal wear goes to cold regions, while breathable fabrics are sent to sunny ones.' }
          ].map((feature, i) => (
            <div key={i} className="glass-card p-8 group hover:border-emerald-200 transition-colors">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <feature.icon className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h4>
              <p className="text-slate-500 leading-relaxed text-sm font-medium">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[48px] p-16 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Start your cycle today.</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">Help us turn surplus into support. Your gently used items are exactly what someone nearby is searching for.</p>
            <Link to="/donor/list" className="inline-block bg-emerald-500 text-white px-12 py-4 rounded-full text-lg font-bold hover:bg-emerald-400 transition-all hover:shadow-xl hover:shadow-emerald-500/20">
              Create First Listing
            </Link>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        </div>
      </section>
    </div>
  );
}

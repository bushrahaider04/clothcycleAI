/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Leaf, Package, Heart, BarChart3, User, Search, MapPin, Wind } from 'lucide-react';
import { useState } from 'react';
import LandingPage from './components/LandingPage';
import ClothingListingForm from './components/ClothingListingForm';
import ImpactDashboard from './components/ImpactDashboard';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">ClothCycle <span className="text-emerald-600">AI</span></span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/impact" className="text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors">Impact Statistics</Link>
            <Link to="/how-it-works" className="text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors">How it Works</Link>
            <Link to="/donor/list" className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-shadow shadow-md shadow-slate-100">Donate Now</Link>
          </div>
          
          <div className="md:hidden">
            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </nav>

        <main className="flex-grow bg-slate-50">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/donor" element={<div className="p-8"><div className="glass-card p-12 text-center max-w-lg mx-auto">Donor Dashboard Coming Soon</div></div>} />
            <Route path="/donor/list" element={<ClothingListingForm />} />
            <Route path="/receiver" element={<div className="p-8"><div className="glass-card p-12 text-center max-w-lg mx-auto">Receiver Dashboard Coming Soon</div></div>} />
            <Route path="/impact" element={<ImpactDashboard />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-slate-200 py-12 px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 bg-emerald-600/10 rounded flex items-center justify-center">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <span className="font-bold text-slate-900">ClothCycle AI</span>
            </div>
            <div className="flex gap-8 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <a href="#" className="hover:text-emerald-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

// Temporary components for demonstration

import { useState, useRef, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Loader2, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { analyzeClothingImage } from '../services/geminiService';
import { getRecommendedRecipients, Recipient } from '../services/matchingService';
import { ClothingType, Condition, Gender, Season, AIAnalysisResult } from '../types';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function ClothingListingForm() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [matches, setMatches] = useState<Recipient[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [type, setType] = useState<ClothingType | ''>('');
  const [color, setColor] = useState('');
  const [condition, setCondition] = useState<Condition | ''>('');
  const [size, setSize] = useState('');
  const [gender, setGender] = useState<Gender | ''>('');
  const [season, setSeason] = useState<Season | ''>('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState(false);

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = (event.target?.result as string).split(',')[1];
      setImage(event.target?.result as string);
      setIsAnalyzing(true);
      setError(null);
      setMatches([]);

      try {
        const result = await analyzeClothingImage(base64, file.type);
        setAnalysisResult(result);
        
        // Pre-fill form
        setType(result.type);
        setColor(result.color);
        setCondition(result.condition);
        setDescription(result.description);
        
        // Heuristic for season based on tags
        const tags = result.suggestedTags.map(t => t.toLowerCase());
        if (tags.includes('winter') || tags.includes('warm') || tags.includes('cold')) setSeason('winter');
        else if (tags.includes('summer') || tags.includes('hot') || tags.includes('beach')) setSeason('summer');
        
        if (tags.includes('kids') || tags.includes('children')) setGender('kids');

        // Initial preview matches
        const initialMatches = getRecommendedRecipients({ 
          type: result.type, 
          season: (tags.includes('winter') ? 'winter' : 'summer') as Season 
        });
        setMatches(initialMatches);

      } catch (err) {
        console.error('Analysis failed:', err);
        setError('AI analysis failed. You can still fill the form manually.');
      } finally {
        setIsAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate matching delay
    setTimeout(() => {
      const finalMatches = getRecommendedRecipients({ type: type as ClothingType, season: season as Season, gender: gender as Gender });
      setMatches(finalMatches);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100"
        >
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Item Successfully Listed!</h2>
          <p className="text-lg text-slate-500 mb-12 font-medium">Our AI has identified high-impact matches for your {type}.</p>

          <div className="grid gap-6 text-left mb-12">
            <p className="meta-label">Priority Recommendations</p>
            {matches.map((recipient, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group gap-4"
              >
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-900">{recipient.organization}</span>
                    {recipient.urgencyLevel === 'high' && (
                      <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Urgent Need</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 font-medium mb-3">{recipient.distance}km away • {recipient.location?.address}</p>
                  <p className="text-xs text-slate-500 bg-white border border-slate-100 px-3 py-2 rounded-xl italic leading-relaxed">"{recipient.needDescription}"</p>
                </div>
                <button className="whitespace-nowrap bg-slate-900 text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
                  Select Recipient
                </button>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setIsSuccess(false)} className="px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
              List Another Item
            </button>
            <Link to="/impact" className="px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest bg-emerald-600 text-white hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-100">
              Check Global Impact
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-12">
        <div className="meta-label text-emerald-600 mb-2">Inventory Management</div>
        <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Create Listing</h2>
        <p className="text-slate-500 mt-2 font-medium">Capture a photo to initiate AI-powered categorization.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-12">
        {/* Left Column: Image Upload */}
        <div className="space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "relative aspect-[4/5] rounded-3xl border border-slate-200 flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden bg-white shadow-sm",
              !image && "hover:border-emerald-300 hover:bg-emerald-50/30"
            )}
          >
            {image ? (
              <>
                <img src={image} alt="Upload preview" className="absolute inset-0 w-full h-full object-cover" />
                <button 
                  type="button" 
                  onClick={(e) => { e.stopPropagation(); setImage(null); setAnalysisResult(null); }}
                  className="absolute top-4 right-4 bg-white shadow-lg p-2 rounded-full hover:bg-slate-50 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                  <Upload className="w-6 h-6 text-slate-400" />
                </div>
                <p className="font-bold text-slate-700">Drop image here</p>
                <p className="text-xs meta-label mt-2">Maximum size 10MB</p>
              </div>
            )}
            
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              className="hidden" 
              accept="image/*"
            />

            {isAnalyzing && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-20">
                <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mb-4" />
                <p className="font-bold text-slate-900 text-lg">AI Processing...</p>
                <p className="text-sm text-slate-500 mt-1">Analyzing fabric, color and type</p>
              </div>
            )}
          </div>

          <AnimatePresence>
            {analysisResult && !isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl"
              >
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-3 uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Smart Matching Attributes</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.suggestedTags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-tight bg-white text-emerald-700 px-3 py-1.5 rounded-lg border border-emerald-100 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 bg-red-50 border border-red-100 p-5 rounded-2xl flex items-start gap-3 text-red-600 text-sm font-medium"
            >
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p>{error}</p>
            </motion.div>
          )}
        </div>

        {/* Right Column: Form Fields */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="meta-label">Category</label>
              <select 
                value={type} 
                onChange={(e) => setType(e.target.value as ClothingType)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                required
              >
                <option value="">Select Type</option>
                <option value="shirt">Upperwear / Shirt</option>
                <option value="pants">Bottomwear / Pants</option>
                <option value="jacket">Jackets / Coats</option>
                <option value="shoes">Footwear / Shoes</option>
                <option value="dress">Dresses</option>
                <option value="other">Accessories / Other</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="meta-label">Fabric Color</label>
              <input 
                type="text" 
                value={color} 
                onChange={(e) => setColor(e.target.value)}
                placeholder="e.g. Sage Green"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="meta-label">Standard Size</label>
              <input 
                type="text" 
                value={size} 
                onChange={(e) => setSize(e.target.value)}
                placeholder="e.g. M, EU 42"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="meta-label">Wear Condition</label>
              <select 
                value={condition} 
                onChange={(e) => setCondition(e.target.value as Condition)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                required
              >
                <option value="">Select Condition</option>
                <option value="new">Unworn / Tagged</option>
                <option value="good">Minimal Wear</option>
                <option value="fair">Moderate Wear</option>
                <option value="poor">Recycling Only</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="meta-label">Target Group</label>
              <select 
                value={gender} 
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                required
              >
                <option value="">Select Audience</option>
                <option value="mens">Men's Dept</option>
                <option value="womens">Women's Dept</option>
                <option value="unisex">Unisex / Neutral</option>
                <option value="kids">Children's Dept</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="meta-label">Ideal Season</label>
              <select 
                value={season} 
                onChange={(e) => setSeason(e.target.value as Season)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                required
              >
                <option value="">Select Season</option>
                <option value="summer">Summer / Hot</option>
                <option value="winter">Winter / Cold</option>
                <option value="all-season">Year-Round</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="meta-label">Public Description</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide details for potential recipients..."
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none h-32 resize-none"
              required
            />
          </div>

          <div className="flex items-center gap-3 py-3 px-1">
            <input 
              type="checkbox" 
              id="urgency"
              checked={urgency}
              onChange={(e) => setUrgency(e.target.checked)}
              className="w-5 h-5 rounded-md border-slate-300 text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
            />
            <label htmlFor="urgency" className="text-sm font-bold text-slate-600 cursor-pointer uppercase tracking-tight">Signal High Priority Need</label>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-slate-900 text-white py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 disabled:opacity-50"
          >
            {isSubmitting ? 'Processing matches...' : 'Finalize Listing'}
          </button>
        </div>
      </form>
    </div>
  );
}


import React, { useState } from 'react';
import { detectScam } from '../services/geminiService';
import { ScamDetectionResult, ScamRiskLevel, Language } from '../types';
import { AlertTriangle, ShieldCheck, Loader2, ArrowRight, Trash2 } from 'lucide-react';

interface ScamDetectorProps {
  onHandoff: (content: string, result: ScamDetectionResult) => void;
  language: Language;
}

const ScamDetector: React.FC<ScamDetectorProps> = ({ onHandoff, language }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScamDetectionResult | null>(null);

  const handleDetect = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await detectScam(input, language);
      setResult(res);
    } catch (e) {
      alert("Error analyzing content.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: ScamRiskLevel) => {
    switch (level) {
      case ScamRiskLevel.CRITICAL: return 'text-red-500 bg-red-500/10 border-red-500/20';
      case ScamRiskLevel.HIGH: return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case ScamRiskLevel.MEDIUM: return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      default: return 'text-green-500 bg-green-500/10 border-green-500/20';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-red-500" />
          {language === 'en' ? 'Scam Detection Engine' : 'स्कैम डिटेक्शन इंजन'}
        </h2>
        <p className="text-slate-400">
          {language === 'en' 
            ? 'Analyze messages or URLs for potential threats.' 
            : 'संभावित खतरों के लिए संदेशों या URL का विश्लेषण करें।'}
        </p>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl">
        <textarea
          className="w-full h-40 bg-slate-950/50 text-slate-200 p-4 rounded-2xl border border-slate-700 focus:ring-2 focus:ring-red-500 transition-all outline-none mb-4 mono text-sm"
          placeholder={language === 'en' ? "Paste content here..." : "यहाँ सामग्री पेस्ट करें..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        
        <div className="flex items-center justify-between">
          <button onClick={() => { setInput(''); setResult(null); }} className="flex items-center gap-2 text-slate-500 hover:text-slate-300 text-sm font-medium">
            <Trash2 className="w-4 h-4" /> {language === 'en' ? 'Clear' : 'साफ करें'}
          </button>
          
          <button
            disabled={loading || !input}
            onClick={handleDetect}
            className="bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
            {loading 
              ? (language === 'en' ? "Analyzing..." : "विश्लेषण कर रहा है...") 
              : (language === 'en' ? "Analyze Content" : "सामग्री का विश्लेषण करें")}
          </button>
        </div>
      </div>

      {result && (
        <div className={`border rounded-3xl p-8 space-y-6 animate-in slide-in-from-bottom-4 duration-500 shadow-xl ${getRiskColor(result.riskLevel)}`}>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="text-xl font-bold">
                {result.isScam 
                  ? (language === 'en' ? 'Threat Detected' : 'खतरा पाया गया') 
                  : (language === 'en' ? 'Appears Safe' : 'सुरक्षित लग रहा है')}
              </h3>
              <p className="text-sm font-medium opacity-80">{result.type}</p>
            </div>
            <div className={`px-4 py-1.5 rounded-full border text-sm font-bold uppercase ${getRiskColor(result.riskLevel)}`}>
              {result.riskLevel}
            </div>
          </div>

          <p className="text-slate-200 leading-relaxed bg-black/20 p-4 rounded-xl">{result.explanation}</p>

          {result.isScam && (
            <button
              onClick={() => onHandoff(input, result)}
              className="w-full bg-white text-black hover:bg-slate-100 px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              {language === 'en' ? '✅ Let AI Handle (Honeypot Mode)' : '✅ एआई को संभालने दें (हनीपॉट मोड)'}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ScamDetector;

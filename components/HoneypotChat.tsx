
import React, { useState, useRef, useEffect } from 'react';
import { Persona, Message, ScammerIntel, PersonaType, ScamRiskLevel, Language } from '../types';
import { generateAgentResponse } from '../services/geminiService';
import { PERSONAS } from '../constants';
import { Send, User, Bot, AlertCircle, Info, BrainCircuit, Activity, CheckCircle2, Globe } from 'lucide-react';

interface HoneypotChatProps {
  initialContent: string;
  onFinish: (intel: ScammerIntel) => void;
  language: Language;
}

const HoneypotChat: React.FC<HoneypotChatProps> = ({ initialContent, onFinish, language }) => {
  const [persona] = useState<Persona>(() => {
    const keys = Object.keys(PERSONAS) as PersonaType[];
    return PERSONAS[keys[Math.floor(Math.random() * keys.length)]];
  });

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [intel, setIntel] = useState<ScammerIntel>({
    phoneNumbers: [],
    upiIds: [],
    bankAccounts: [],
    phishingUrls: [],
    scamType: 'Analyzing...',
    requestedAction: 'N/A',
    riskLevel: ScamRiskLevel.HIGH
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (scammerMsg: string) => {
    if (!scammerMsg.trim()) return;

    const newScammerMessage: Message = {
      id: Date.now().toString(),
      role: 'scammer',
      content: scammerMsg,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, newScammerMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await generateAgentResponse(persona, [...messages, newScammerMessage], scammerMsg, language);
      
      const newAgentMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: response.reply,
        timestamp: Date.now(),
        extractedIntel: response.extractedIntel
      };

      setMessages(prev => [...prev, newAgentMessage]);
      
      setIntel(prev => ({
        ...prev,
        phoneNumbers: Array.from(new Set([...prev.phoneNumbers, ...(response.extractedIntel.phoneNumbers || [])])),
        upiIds: Array.from(new Set([...prev.upiIds, ...(response.extractedIntel.upiIds || [])])),
        bankAccounts: Array.from(new Set([...prev.bankAccounts, ...(response.extractedIntel.bankAccounts || [])])),
        phishingUrls: Array.from(new Set([...prev.phishingUrls, ...(response.extractedIntel.phishingUrls || [])])),
        requestedAction: response.extractedIntel.requestedAction || prev.requestedAction
      }));

    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-10rem)] max-w-[1400px] mx-auto animate-in fade-in duration-500">
      <div className="lg:col-span-1 flex flex-col gap-6 overflow-hidden">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-500">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white">{language === 'en' ? 'Active Persona' : 'सक्रिय व्यक्तित्व'}</h3>
              <p className="text-xs text-indigo-400 font-medium">{language === 'en' ? 'Honeypot Active' : 'हनीपॉट सक्रिय है'}</p>
            </div>
          </div>
          <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800 mb-4">
             <div className="flex items-center gap-2 mb-2">
                <Globe className="w-3.5 h-3.5 text-blue-500" />
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{language === 'en' ? 'AI Language' : 'एआई भाषा'}: {language === 'en' ? 'English' : 'Hindi'}</span>
             </div>
             <p className="text-sm font-bold text-slate-200 mb-1">{persona.type}</p>
             <p className="text-xs text-slate-500 italic leading-relaxed">"{persona.description}"</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {persona.traits.map(trait => (
              <span key={trait} className="px-2 py-1 bg-slate-800 text-slate-400 rounded text-[10px] font-medium border border-slate-700">
                {trait}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg overflow-hidden flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white">{language === 'en' ? 'Live Extraction' : 'लाइव एक्सट्रैक्शन'}</h3>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 text-xs">
            {['UPI IDs', 'Phone Numbers', 'Links'].map((lbl, idx) => (
              <div key={idx}>
                <p className="uppercase font-bold text-slate-600 mb-2 tracking-tighter">{lbl}</p>
                <div className="bg-black/20 rounded-xl border border-slate-800 p-2 min-h-[40px] text-red-400 mono">
                   {idx === 0 && (intel.upiIds[0] || '...')}
                   {idx === 1 && (intel.phoneNumbers[0] || '...')}
                   {idx === 2 && (intel.phishingUrls[0] || '...')}
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => onFinish(intel)} className="w-full mt-4 bg-red-600 text-white font-bold py-3 rounded-2xl">
            {language === 'en' ? 'Generate Report' : 'रिपोर्ट देखें'}
          </button>
        </div>
      </div>

      <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl shadow-lg overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-800 bg-slate-950/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <h2 className="text-sm font-bold text-slate-200">
              {language === 'en' ? 'Scammer Engagement Loop' : 'स्कैमर एंगेजमेंट लूप'}
            </h2>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-950/20">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'scammer' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${m.role === 'scammer' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${m.role === 'scammer' ? 'bg-slate-700' : 'bg-red-600'}`}>
                  {m.role === 'scammer' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'scammer' ? 'bg-slate-800 text-slate-100 rounded-tr-none' : 'bg-red-500/10 border border-red-500/20 text-red-50 rounded-tl-none'
                }`}>
                  {m.content}
                </div>
              </div>
            </div>
          ))}
          {loading && <div className="text-xs text-slate-600 animate-pulse ml-12">{language === 'en' ? 'AI is thinking...' : 'एआई सोच रहा है...'}</div>}
        </div>

        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(input); } }}
              placeholder={language === 'en' ? "What did the scammer say?" : "स्कैमर ने क्या कहा?"}
              className="w-full bg-slate-950 text-slate-200 p-4 pr-14 rounded-2xl border border-slate-700 focus:ring-2 focus:ring-red-500 outline-none transition-all resize-none min-h-[60px]"
            />
            <button onClick={() => handleSend(input)} disabled={loading || !input.trim()} className="absolute right-3 top-3 w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoneypotChat;

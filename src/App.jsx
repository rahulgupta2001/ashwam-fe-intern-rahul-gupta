import React, { useState, useEffect } from 'react';
import {
  X, Activity, Thermometer, Plus, Check,
  Brain, Droplets, ChevronRight, Zap, Clock, AlertCircle
} from 'lucide-react';

const SYMPTOM_CATEGORIES = [
  {
    id: 'energy',
    label: 'Energy',
    icon: Activity,
    symptoms: ['Tiredness', 'Low Stamina', 'Exhaustion', 'Weakness']
  },
  {
    id: 'muscles',
    label: 'Muscles',
    icon: Thermometer,
    symptoms: ['Stiffness', 'Aches', 'Cramps', 'Spasms']
  },
  {
    id: 'gut',
    label: 'Gut',
    icon: Activity,
    symptoms: ['Bloating', 'Constipation', 'Nausea', 'Discomfort']
  },
  {
    id: 'brain',
    label: 'Head',
    icon: Brain,
    symptoms: ['Headache', 'Fogginess', 'Dizziness']
  },
  {
    id: 'hormonal',
    label: 'Hormonal',
    icon: Droplets,
    symptoms: ['Hot Flashes', 'Sweats', 'Chills', 'Flushes']
  }
];

export default function App() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [details, setDetails] = useState({});
  const [activeTab, setActiveTab] = useState('all');

  // Smooth scroll to the newest detail card added
  useEffect(() => {
    if (selectedSymptoms.length > 0) {
      const last = selectedSymptoms[selectedSymptoms.length - 1];
      document.getElementById(`symptom-${last}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, [selectedSymptoms]);

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(prev => prev.filter(s => s !== symptom));
      setDetails(prev => {
        const copy = { ...prev };
        delete copy[symptom];
        return copy;
      });
    } else if (selectedSymptoms.length < 5) {
      setSelectedSymptoms(prev => [...prev, symptom]);
      // Initialize with required fields
      setDetails(prev => ({
        ...prev,
        [symptom]: { 
          severity: 'Moderate', 
          duration: 'Hours', 
          impact: 'No', 
          triggers: [] 
        }
      }));
    }
  };

  const updateDetail = (symptom, field, value) => {
    setDetails(prev => ({
      ...prev,
      [symptom]: { ...prev[symptom], [field]: value }
    }));
  };

  const toggleTrigger = (symptom, trigger) => {
    const current = details[symptom]?.triggers || [];
    const updated = current.includes(trigger)
      ? current.filter(t => t !== trigger)
      : [...current, trigger];
    updateDetail(symptom, 'triggers', updated);
  };

  const filteredCategories =
    activeTab === 'all'
      ? SYMPTOM_CATEGORIES
      : SYMPTOM_CATEGORIES.filter(c => c.id === activeTab);

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4 md:p-8">

      {/* MOBILE DEVICE FRAME */}
      <div className="w-full max-w-md bg-white min-h-[85vh] max-h-[92vh] pb-32
                      rounded-[3rem] shadow-2xl border-[8px] border-slate-900 overflow-hidden relative flex flex-col">

        {/* INNER SCROLLABLE AREA */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
          
          {/* HEADER SECTION */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-b-[3rem] text-white shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold">Hi Rahul 👋</h1>
                <p className="text-indigo-100 text-sm">How is your body today?</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-lg">
                R
              </div>
            </div>

            {/* PROGRESS BAR */}
            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/10">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
                <span>Daily Symptom Log</span>
                <span>{selectedSymptoms.length}/5</span>
              </div>
              <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-500 ease-out"
                  style={{ width: `${(selectedSymptoms.length / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* CATEGORY TABS */}
          <div className="px-6 mt-6 flex gap-2 overflow-x-auto no-scrollbar sticky top-0 bg-white/80 backdrop-blur-md z-10 py-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`tab-btn ${activeTab === 'all' && 'tab-active'}`}
            >
              All
            </button>
            {SYMPTOM_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`tab-btn ${activeTab === cat.id && 'tab-active'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* SYMPTOM SELECTION GRID */}
          <div className="p-6 space-y-8">
            {filteredCategories.map(cat => (
              <div key={cat.id}>
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <cat.icon size={14} />
                  {cat.label}
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  {cat.symptoms.map(s => (
                    <button
                      key={s}
                      onClick={() => toggleSymptom(s)}
                      className={`symptom-card ${
                        selectedSymptoms.includes(s) ? 'symptom-selected' : ''
                      }`}
                    >
                      <span className="font-bold text-xs">{s}</span>
                      {selectedSymptoms.includes(s) ? <Check size={16} /> : <Plus size={16} className="text-slate-300" />}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* DYNAMIC ADAPTIVE FLOW CARDS */}
          {selectedSymptoms.length > 0 && (
            <div className="px-6 space-y-6 mt-4">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <AlertCircle className="text-indigo-500" />
                Deep Dive
              </h2>

              {selectedSymptoms.map(s => (
                <div
                  key={s}
                  id={`symptom-${s}`}
                  className="bg-slate-50 border border-slate-200 rounded-[2.5rem] p-6 shadow-sm space-y-6"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-black text-lg text-slate-800 uppercase tracking-tighter">{s}</h4>
                    <button onClick={() => toggleSymptom(s)} className="bg-white p-2 rounded-full shadow-sm text-slate-400">
                      <X size={16} />
                    </button>
                  </div>

                  {/* Q2: Severity */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">How severe?</p>
                    <div className="flex gap-2">
                      {[
                        {v: 'Mild', e: '😌'}, 
                        {v: 'Moderate', e: '😐'}, 
                        {v: 'Severe', e: '😣'}
                      ].map(l => (
                        <button
                          key={l.v}
                          onClick={() => updateDetail(s, 'severity', l.v)}
                          className={`flex-1 py-3 rounded-2xl text-[10px] font-black transition-all border-2 ${
                            details[s]?.severity === l.v
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                              : 'bg-white border-slate-100 text-slate-400'
                          }`}
                        >
                          {l.e} {l.v}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q3: Duration */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                      <Clock size={10} /> How long?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Minutes', 'Hours', 'All Day'].map(time => (
                        <button
                          key={time}
                          onClick={() => updateDetail(s, 'duration', time)}
                          className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all border ${
                            details[s]?.duration === time
                              ? 'bg-slate-900 border-slate-900 text-white shadow-lg'
                              : 'bg-white border-slate-200 text-slate-500'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q4: Impact */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Affect daily activity?</p>
                    <div className="flex gap-2">
                      {['Yes', 'No'].map(choice => (
                        <button
                          key={choice}
                          onClick={() => updateDetail(s, 'impact', choice)}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                            details[s]?.impact === choice
                              ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                              : 'bg-white border-slate-100 text-slate-400'
                          }`}
                        >
                          {choice}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q5: Triggers */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                      <Zap size={10} /> Triggers
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Food', 'Stress', 'Sleep', 'Hormones'].map(t => (
                        <button
                          key={t}
                          onClick={() => toggleTrigger(s, t)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all border ${
                            details[s]?.triggers?.includes(t)
                              ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                              : 'bg-white border-slate-200 text-slate-400'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* FLOATING COMPLETE BUTTON */}
        {selectedSymptoms.length > 0 && (
          <div className="absolute bottom-8 left-0 right-0 px-8 z-30">
            <button className="w-full bg-slate-900 text-white py-5 rounded-[2rem]
                               font-black text-sm flex justify-center items-center gap-3
                               shadow-[0_20px_50px_rgba(0,0,0,0.3)] active:scale-95 transition-all
                               bg-gradient-to-r from-slate-900 to-indigo-950">
              COMPLETE LOG ({selectedSymptoms.length})
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {/* CUSTOM UTILITY STYLES */}
      <style>{`
        .tab-btn {
          padding: 0.6rem 1.5rem;
          border-radius: 1.25rem;
          font-size: 0.75rem;
          font-weight: 800;
          background: white;
          border: 1px solid #f1f5f9;
          color: #94a3b8;
          white-space: nowrap;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
        }
        .tab-active {
          background: #4f46e5;
          color: white;
          border-color: #4f46e5;
          box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.4);
          transform: translateY(-1px);
        }
        .symptom-card {
          padding: 1.25rem;
          border-radius: 2rem;
          border: 2px solid #f8fafc;
          background: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.2s ease;
          box-shadow: 0 2px 4px rgba(0,0,0,0.02);
        }
        .symptom-card:active {
          transform: scale(0.95);
        }
        .symptom-selected {
          background: #f5f3ff;
          border-color: #818cf8;
          color: #4338ca;
          box-shadow: 0 10px 20px -5px rgba(129, 140, 248, 0.2);
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>
    </div>
  );
}
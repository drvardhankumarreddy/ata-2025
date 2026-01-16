
import React from 'react';
import { RiskCategory, PatientData } from '../types';
import { getASCandidacy } from '../constants';

interface RiskAssessmentProps {
  risk: RiskCategory;
  data: PatientData;
  onNext: () => void;
  onBack: () => void;
}

const RiskAssessment: React.FC<RiskAssessmentProps> = ({ risk, data, onNext, onBack }) => {
  const asCandidacy = getASCandidacy(data);

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">2025 Risk Stratification</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-10">
        <div className="md:col-span-2 space-y-6">
          <div className="p-8 rounded-[2.5rem] bg-indigo-950 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">ATA Risk Class</span>
              <h3 className="text-5xl font-black mt-2 mb-4 tracking-tighter">{risk}</h3>
              <p className="text-indigo-200/80 text-sm leading-relaxed max-w-lg">
                Your patient is categorized as <span className="text-white font-bold">{risk} risk</span> for structural recurrence. 
                {risk === 'High' ? " This profile demands aggressive multi-modal therapy." : " Standard monitoring protocols are typically sufficient."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Molecular Risk</span>
                <p className="text-sm font-bold text-slate-800">
                   {data.molecularMarkers.tert ? '⚠️ High Risk (TERT+)' : (data.molecularMarkers.braf ? 'Moderate (BRAF+)' : 'Standard Profile')}
                </p>
             </div>
             <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Staging Impact</span>
                <p className="text-sm font-bold text-slate-800">
                   {data.hasGrossETE ? 'T3b/T4a Stage' : 'T1/T2 Stage'}
                </p>
             </div>
          </div>
        </div>

        <div className="flex flex-col">
           <div className={`p-8 rounded-[2rem] border-2 flex-grow flex flex-col items-center text-center transition-all ${
             asCandidacy.status === 'Ideal' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 
             asCandidacy.status === 'Appropriate' ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-slate-50 border-slate-200 text-slate-400'
           }`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${
                 asCandidacy.status === 'Ideal' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
              }`}>
                <i className={`fas ${asCandidacy.status === 'Inappropriate' ? 'fa-ban' : 'fa-eye'} text-xl`}></i>
              </div>
              <h4 className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-70">Active Surveillance</h4>
              <p className="text-xl font-black leading-tight mb-4">{asCandidacy.status}</p>
              <p className="text-xs font-medium opacity-80 leading-relaxed px-2">
                {asCandidacy.reason}
              </p>
           </div>
        </div>
      </div>

      <div className="flex justify-between pt-8 border-t border-slate-100">
        <button onClick={onBack} className="px-6 py-3 text-slate-500 font-black uppercase text-xs tracking-widest hover:text-slate-800 transition-colors">
          <i className="fas fa-chevron-left mr-2"></i> Previous
        </button>
        <button onClick={onNext} className="px-10 py-4 bg-slate-900 hover:bg-black text-white rounded-2xl font-black transition-all shadow-xl">
          Clinical Guidance <i className="fas fa-chevron-right ml-2"></i>
        </button>
      </div>
    </div>
  );
};

export default RiskAssessment;

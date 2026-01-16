
import React, { useState, useEffect } from 'react';
import { RiskCategory, ResponseType, PatientData } from '../types';

interface ResponseAssessmentProps {
  risk: RiskCategory;
  data: PatientData;
  onNext: (response: ResponseType) => void;
  onBack: () => void;
}

const ResponseAssessment: React.FC<ResponseAssessmentProps> = ({ risk, data, onNext, onBack }) => {
  const [unstimulatedTg, setUnstimulatedTg] = useState<number>(0.1);
  const [hasTgAb, setHasTgAb] = useState<boolean>(false);
  const [imaging, setImaging] = useState<string>('Negative');
  const [response, setResponse] = useState<ResponseType>(ResponseType.EXCELLENT);

  useEffect(() => {
    if (imaging !== 'Negative') {
      setResponse(ResponseType.STRUCTURALLY_INCOMPLETE);
    } else if (hasTgAb || (unstimulatedTg > 0.2 && unstimulatedTg < 1)) {
      setResponse(ResponseType.INDETERMINATE);
    } else if (unstimulatedTg >= 1) {
      setResponse(ResponseType.BIOCHEMICALLY_INCOMPLETE);
    } else {
      setResponse(ResponseType.EXCELLENT);
    }
  }, [unstimulatedTg, hasTgAb, imaging]);

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
        <h2 className="text-xl font-bold text-slate-800">DATA: Response Assessment</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Unstimulated Tg (ng/mL)</label>
            <input 
              type="number" 
              step="0.01"
              value={unstimulatedTg}
              onChange={(e) => setUnstimulatedTg(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          
          <label className="flex items-center gap-3 cursor-pointer group p-3 bg-slate-50 rounded-xl border border-slate-200">
            <input 
              type="checkbox" 
              checked={hasTgAb}
              onChange={(e) => setHasTgAb(e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-blue-600"
            />
            <span className="text-sm font-medium text-slate-700">Anti-Thyroglobulin Antibodies (TgAb) Present</span>
          </label>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Imaging Findings (Neck Ultrasound)</label>
            <select 
              value={imaging}
              onChange={(e) => setImaging(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="Negative">Negative / Normal thyroid bed</option>
              <option value="Suspicious">Suspicious / Atypical findings</option>
              <option value="Confirmed">Confirmed recurrence / Persistence</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col h-full">
          <div className="bg-slate-900 rounded-2xl p-6 text-white flex-grow shadow-xl">
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Response Classification</span>
             <h3 className={`text-2xl font-bold mt-2 ${
               response === ResponseType.EXCELLENT ? 'text-emerald-400' : 
               response === ResponseType.STRUCTURALLY_INCOMPLETE ? 'text-red-400' : 'text-blue-400'
             }`}>{response}</h3>
             
             <div className="mt-6 space-y-4">
               <div className="bg-white/10 p-3 rounded-lg border border-white/5">
                 <p className="text-xs font-medium text-white/70">Clinical Management Plan:</p>
                 <p className="text-sm mt-1 leading-relaxed">
                   {response === ResponseType.EXCELLENT ? 
                    "Sustained excellent response allows for de-escalation of monitoring frequency. Routine ultrasound can be performed every 1–3 years for 5–8 years." : 
                    response === ResponseType.INDETERMINATE ? 
                    "Indeterminate response requires serial biochemical and imaging monitoring. Continue current TSH goals." : 
                    "Further investigation with cross-sectional imaging or biopsy is recommended to evaluate for structural persistence."}
                 </p>
               </div>
             </div>

             {risk === RiskCategory.LOW && response === ResponseType.EXCELLENT && (
               <div className="mt-4 p-3 bg-emerald-500/20 rounded-lg border border-emerald-500/30">
                 <p className="text-xs font-bold text-emerald-400">
                    <i className="fas fa-check-circle mr-1"></i> MONITORING DE-ESCALATION ELIGIBLE
                 </p>
               </div>
             )}
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-slate-100">
        <button onClick={onBack} className="px-6 py-2 text-slate-500 font-bold hover:text-slate-800 transition-colors">
          <i className="fas fa-arrow-left mr-2"></i> Back
        </button>
        <div className="flex gap-3">
          <button onClick={() => window.location.reload()} className="px-6 py-2 bg-slate-100 text-slate-700 border border-slate-200 rounded-xl font-bold hover:bg-white transition-all">
            Reset
          </button>
          <button onClick={() => onNext(response)} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg">
            Final Summary <i className="fas fa-chevron-right ml-2"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResponseAssessment;

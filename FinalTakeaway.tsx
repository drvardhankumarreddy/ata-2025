
import React from 'react';
import { RiskCategory, ResponseType, PatientData, MonitoringPlan } from '../types';
import { generateMonitoringPlan, getRAIRecommendation } from '../constants';

interface FinalTakeawayProps {
  risk: RiskCategory;
  response: ResponseType;
  data: PatientData;
  onBack: () => void;
  onReset: () => void;
}

const FinalTakeaway: React.FC<FinalTakeawayProps> = ({ risk, response, data, onBack, onReset }) => {
  const plan = generateMonitoringPlan(risk, response);
  const rai = getRAIRecommendation(risk);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-2xl font-black text-slate-800">Clinical Management Summary</h2>
        <button onClick={() => window.print()} className="bg-slate-100 p-3 rounded-xl text-slate-600 hover:bg-white border border-slate-200 transition-all shadow-sm">
          <i className="fas fa-print mr-2"></i> Print Report
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-8">
           <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
               <i className="fas fa-clipboard-list text-8xl"></i>
             </div>
             <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200 mb-6">Patient Longitudinal Plan</h3>
             
             <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-vial"></i>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">Tg/TgAb Monitoring</p>
                    <p className="text-xl font-bold">{plan.tgFrequency}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-wave-square"></i>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">Neck Ultrasound</p>
                    <p className="text-xl font-bold">{plan.usFrequency}</p>
                  </div>
                </div>

                <div className="flex gap-4 border-t border-white/10 pt-6">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 text-emerald-300">
                    <i className="fas fa-bullseye"></i>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">TSH Target</p>
                    <p className="text-xl font-bold">{plan.tshTarget}</p>
                  </div>
                </div>
             </div>
           </div>

           <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6">
              <h4 className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest">ATA 2025 Key Guidance</h4>
              <div className="space-y-4">
                 <div className="flex items-start gap-3">
                    <i className="fas fa-check-circle text-emerald-500 mt-1"></i>
                    <p className="text-sm text-slate-700"><strong>RAI Decision:</strong> {rai}</p>
                 </div>
                 <div className="flex items-start gap-3">
                    <i className="fas fa-check-circle text-emerald-500 mt-1"></i>
                    <p className="text-sm text-slate-700"><strong>Surgical Choice:</strong> {data.tumorSizeCm <= 2 ? 'Lobectomy sufficient' : 'Total Thyroidectomy preferred'}</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="p-8 rounded-3xl border border-slate-100 bg-white shadow-lg">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <i className="fas fa-star text-indigo-500"></i> Clinical Pearl (2025)
             </h3>
             <div className="prose prose-sm text-slate-600 leading-relaxed italic border-l-4 border-indigo-200 pl-4">
                "For patients with an <span className="text-indigo-600 font-bold uppercase">Excellent Response</span> to therapy, the 2025 guidelines emphasize de-escalation. Annual neck ultrasounds are no longer standard for low-risk cases; instead, rely on highly sensitive unstimulated thyroglobulin as the primary surveillance marker."
             </div>
           </div>

           <div className="p-8 rounded-3xl bg-slate-900 text-white">
              <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-4">Risk Summary</p>
              <div className="flex justify-between items-end">
                 <div>
                    <p className="text-3xl font-black">{risk}</p>
                    <p className="text-xs text-slate-400 mt-1">Initial Classification</p>
                 </div>
                 <div className="text-right">
                    <p className="text-3xl font-black text-indigo-400">{response}</p>
                    <p className="text-xs text-slate-400 mt-1">Current Response</p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-100 flex justify-center gap-4">
        <button onClick={onBack} className="px-6 py-3 text-slate-500 font-bold hover:text-slate-800 transition-all">
          Modify Assessment
        </button>
        <button onClick={onReset} className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black transition-all shadow-xl shadow-indigo-100">
          New Patient Entry
        </button>
      </div>
    </div>
  );
};

export default FinalTakeaway;

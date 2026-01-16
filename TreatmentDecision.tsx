
import React from 'react';
import { RiskCategory, PatientData } from '../types';
import { getSurgeryRecommendation, getRAIRecommendation } from '../constants';

interface TreatmentDecisionProps {
  risk: RiskCategory;
  data: PatientData;
  onNext: () => void;
  onBack: () => void;
}

const TreatmentDecision: React.FC<TreatmentDecisionProps> = ({ risk, data, onNext, onBack }) => {
  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
        <h2 className="text-xl font-bold text-slate-800">DATA: Treatment Decisions</h2>
      </div>

      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600">
            <i className="fas fa-scalpel"></i>
          </div>
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex-grow">
            <h3 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide">Surgical Strategy</h3>
            <p className="text-slate-600 leading-relaxed">
              {getSurgeryRecommendation(data)}
            </p>
            <div className="mt-3 flex gap-2">
              <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold">2025 UPDATED</span>
              <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-bold">AJCC 8th</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-xl bg-purple-100 flex-shrink-0 flex items-center justify-center text-purple-600">
            <i className="fas fa-radiation"></i>
          </div>
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex-grow">
            <h3 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide">Radioactive Iodine (RAI)</h3>
            <p className="text-slate-600 leading-relaxed">
              {getRAIRecommendation(risk)}
            </p>
            <p className="mt-2 text-xs text-slate-400 italic">
              Goal: {risk === RiskCategory.LOW ? 'None or Remnant Ablation' : 'Adjuvant therapy and persistence control'}
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex-shrink-0 flex items-center justify-center text-emerald-600">
            <i className="fas fa-pills"></i>
          </div>
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex-grow">
            <h3 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide">Thyrotropin (TSH) Target</h3>
            <p className="text-slate-600 leading-relaxed">
              {risk === RiskCategory.LOW 
                ? 'TSH target: 0.5–2.0 mIU/L (Normal reference range).' 
                : 'TSH target: < 0.1 mIU/L (Suppressed range) initially, re-evaluate based on response.'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-10 border-t border-slate-100 mt-8">
        <button onClick={onBack} className="px-6 py-2 text-slate-500 font-bold hover:text-slate-800 transition-colors">
          <i className="fas fa-arrow-left mr-2"></i> Back
        </button>
        <button onClick={onNext} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg">
          Assess Response <i className="fas fa-chevron-right ml-2"></i>
        </button>
      </div>
    </div>
  );
};

export default TreatmentDecision;

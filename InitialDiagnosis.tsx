
import React from 'react';
import { PatientData } from '../types';

interface InitialDiagnosisProps {
  data: PatientData;
  setData: (data: PatientData) => void;
  onNext: () => void;
}

const InitialDiagnosis: React.FC<InitialDiagnosisProps> = ({ data, setData, onNext }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setData({ ...data, [parent]: { ...(data[parent as keyof PatientData] as object), [child]: (e.target as HTMLInputElement).checked } });
    } else {
      setData({ ...data, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : (type === 'number' ? parseFloat(value) : value) });
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Initial Diagnostics</h2>
          <p className="text-slate-500 text-sm">Enter pathology and imaging findings for 2025 staging.</p>
        </div>
        <div className="bg-indigo-50 px-4 py-2 rounded-xl text-indigo-700 text-xs font-bold border border-indigo-100">
           Pathology & Molecular Data
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
             <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
               <i className="fas fa-arrows-alt"></i> Tumor Characteristics
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">Max Size (cm)</label>
                  <input type="number" name="tumorSizeCm" value={data.tumorSizeCm} onChange={handleChange} step="0.1" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">Location</label>
                  <select name="location" value={data.location} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold">
                    <option value="Peripheral">Peripheral</option>
                    <option value="Central">Central</option>
                    <option value="Subcapsular">Subcapsular (Posterior)</option>
                  </select>
                </div>
             </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
             <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
               <i className="fas fa-dna"></i> Molecular Markers
             </h3>
             <div className="space-y-3">
               <label className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-200 cursor-pointer hover:border-indigo-300 transition-all">
                  <span className="text-sm font-bold text-slate-700">BRAF V600E Mutation</span>
                  <input type="checkbox" name="molecularMarkers.braf" checked={data.molecularMarkers.braf} onChange={handleChange} className="w-5 h-5 rounded-lg text-indigo-600 focus:ring-indigo-500" />
               </label>
               <label className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-200 cursor-pointer hover:border-red-300 transition-all">
                  <span className="text-sm font-bold text-slate-700">TERT Promoter Mutation</span>
                  <input type="checkbox" name="molecularMarkers.tert" checked={data.molecularMarkers.tert} onChange={handleChange} className="w-5 h-5 rounded-lg text-red-600 focus:ring-red-500" />
               </label>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
             <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
               <i className="fas fa-network-wired"></i> Nodal & Metastatic Status
             </h3>
             <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all ${data.hasNodalMetastasis ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200'}`}>
                    {data.hasNodalMetastasis && <i className="fas fa-check text-[10px]"></i>}
                  </div>
                  <input type="checkbox" name="hasNodalMetastasis" className="hidden" checked={data.hasNodalMetastasis} onChange={handleChange} />
                  <span className="text-sm font-bold text-slate-700">Lymph Node Involvement (cN1)</span>
                </label>

                {data.hasNodalMetastasis && (
                  <div className="pl-9 animate-fade-in">
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">Positive Node Count</label>
                    <select name="nodalCount" value={data.nodalCount} onChange={handleChange} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold">
                       <option value={1}>1-4 nodes (Microscopic)</option>
                       <option value={5}>≥5 nodes (Macroscopic)</option>
                    </select>
                  </div>
                )}

                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all ${data.hasDistantMetastasis ? 'bg-red-600 border-red-600 text-white' : 'bg-white border-slate-200'}`}>
                    {data.hasDistantMetastasis && <i className="fas fa-bolt text-[10px]"></i>}
                  </div>
                  <input type="checkbox" name="hasDistantMetastasis" className="hidden" checked={data.hasDistantMetastasis} onChange={handleChange} />
                  <span className="text-sm font-bold text-slate-700">Distant Metastasis (cM1)</span>
                </label>
             </div>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
        <button onClick={onNext} className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black transition-all shadow-xl shadow-indigo-200 flex items-center gap-3">
          Analyze Risk Profile <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default InitialDiagnosis;


import React, { useState, useEffect } from 'react';
import { PatientData, RiskCategory, ResponseType } from './types';
import { calculateRisk } from './constants';
import StepIndicator from './components/StepIndicator';
import InitialDiagnosis from './components/InitialDiagnosis';
import RiskAssessment from './components/RiskAssessment';
import TreatmentDecision from './components/TreatmentDecision';
import ResponseAssessment from './components/ResponseAssessment';
import FinalTakeaway from './components/FinalTakeaway';

const App: React.FC = () => {
  const [step, setStep] = useState(1);
  const [patientData, setPatientData] = useState<PatientData>({
    age: 45,
    tumorSizeCm: 1.2,
    hasNodalMetastasis: false,
    nodalCount: 0,
    isBilateral: false,
    hasDistantMetastasis: false,
    hasGrossETE: false,
    molecularMarkers: { braf: false, tert: false },
    location: 'Peripheral'
  });

  const [risk, setRisk] = useState<RiskCategory>(RiskCategory.LOW);
  const [responseType, setResponseType] = useState<ResponseType>(ResponseType.EXCELLENT);

  useEffect(() => {
    setRisk(calculateRisk(patientData));
  }, [patientData]);

  const handleNext = () => setStep(prev => Math.min(prev + 1, 5));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-12">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-indigo-200 shadow-lg">
              <i className="fas fa-dna text-white text-sm"></i>
            </div>
            <div>
              <h1 className="font-bold text-lg text-slate-800 leading-tight">ThyroidDATA <span className="text-indigo-600">Pro</span></h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">2025 Clinical Navigator</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
             <div className="h-8 w-[1px] bg-slate-200"></div>
             <div className="text-right">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Current Risk Profile</p>
                <p className={`text-xs font-black ${risk === 'High' ? 'text-red-500' : 'text-emerald-500'}`}>{risk.toUpperCase()}</p>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-5xl mx-auto w-full p-4 md:p-8">
        <div className="mb-10">
          <StepIndicator currentStep={step} />
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden transition-all duration-500">
          {step === 1 && <InitialDiagnosis data={patientData} setData={setPatientData} onNext={handleNext} />}
          {step === 2 && <RiskAssessment risk={risk} data={patientData} onNext={handleNext} onBack={handleBack} />}
          {step === 3 && <TreatmentDecision risk={risk} data={patientData} onNext={handleNext} onBack={handleBack} />}
          {step === 4 && <ResponseAssessment risk={risk} data={patientData} onNext={(resp) => { setResponseType(resp); handleNext(); }} onBack={handleBack} />}
          {step === 5 && <FinalTakeaway risk={risk} response={responseType} data={patientData} onBack={handleBack} onReset={() => setStep(1)} />}
        </div>
      </main>

      <footer className="max-w-5xl mx-auto w-full px-8 opacity-50 text-[10px] text-slate-400 flex justify-between">
        <p>ATA 2025 COMPLIANT ENGINE v2.1</p>
        <p>NOT A REPLACEMENT FOR CLINICAL JUDGMENT</p>
      </footer>
    </div>
  );
};

export default App;

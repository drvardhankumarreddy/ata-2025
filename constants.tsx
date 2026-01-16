
import { RiskCategory, PatientData, ASCandidacy, ResponseType, MonitoringPlan } from './types';

export const calculateRisk = (patient: PatientData): RiskCategory => {
  if (patient.hasDistantMetastasis || patient.hasGrossETE || patient.molecularMarkers.tert) {
    return RiskCategory.HIGH;
  }
  
  if (patient.nodalCount >= 5 || (patient.hasNodalMetastasis && patient.molecularMarkers.braf)) {
    return RiskCategory.INTERMEDIATE;
  }

  if (patient.tumorSizeCm > 4 || patient.nodalCount > 0) {
    return RiskCategory.LOW_INTERMEDIATE;
  }

  if (patient.tumorSizeCm <= 1 && !patient.hasNodalMetastasis && !patient.isBilateral) {
    return RiskCategory.VERY_LOW;
  }

  return RiskCategory.LOW;
};

export const getASCandidacy = (patient: PatientData): { status: ASCandidacy; reason: string } => {
  if (patient.tumorSizeCm > 1.5 || patient.hasNodalMetastasis || patient.hasGrossETE || patient.location === 'Subcapsular') {
    return { status: ASCandidacy.INAPPROPRIATE, reason: "Ineligible due to size >1.5cm, suspicious nodes, or high-risk location." };
  }
  if (patient.tumorSizeCm <= 1.0 && patient.location === 'Peripheral') {
    return { status: ASCandidacy.IDEAL, reason: "Perfect candidate: small, solitary, peripheral tumor." };
  }
  return { status: ASCandidacy.APPROPRIATE, reason: "Reasonable candidate for AS with close monitoring." };
};

// Renamed from getRAIGuidance to getRAIRecommendation to match usage in TreatmentDecision.tsx
export const getRAIRecommendation = (risk: RiskCategory): string => {
  switch (risk) {
    case RiskCategory.VERY_LOW:
    case RiskCategory.LOW:
      return "RAI Not Recommended. Monitoring alone is sufficient.";
    case RiskCategory.LOW_INTERMEDIATE:
      return "Selective use of RAI (30 mCi) for remnant ablation may be considered if TSH is difficult to manage.";
    case RiskCategory.INTERMEDIATE:
      return "RAI Adjuvant Therapy Recommended (30-100 mCi). Increases sensitivity of future Tg monitoring.";
    case RiskCategory.HIGH:
      return "RAI Treatment Recommended (100-150+ mCi). Goal is treatment of suspected persistence/metastasis.";
    default: return "Individualized decision.";
  }
};

// Added missing getSurgeryRecommendation function
export const getSurgeryRecommendation = (patient: PatientData): string => {
  if (patient.hasDistantMetastasis || patient.hasGrossETE || patient.tumorSizeCm > 4) {
    return "Total Thyroidectomy with therapeutic neck dissection (if nodes involved).";
  }
  if (patient.tumorSizeCm > 1 || patient.hasNodalMetastasis || patient.isBilateral) {
     return "Total Thyroidectomy or Thyroid Lobectomy (depending on patient preference and specific features).";
  }
  return "Thyroid Lobectomy is typically the preferred initial approach for low-risk microcarcinomas.";
};

export const generateMonitoringPlan = (risk: RiskCategory, response: ResponseType): MonitoringPlan => {
  if (response === ResponseType.EXCELLENT) {
    return {
      tgFrequency: "Every 12 months",
      usFrequency: "Every 24-36 months",
      tshTarget: "0.5 - 2.0 mIU/L (Low normal)"
    };
  }
  if (response === ResponseType.BIOCHEMICALLY_INCOMPLETE) {
    return {
      tgFrequency: "Every 3-6 months",
      usFrequency: "Every 6-12 months",
      tshTarget: "< 0.1 mIU/L"
    };
  }
  // Default/Intermediate
  return {
    tgFrequency: "Every 6 months",
    usFrequency: "Every 12 months",
    tshTarget: "0.1 - 0.5 mIU/L"
  };
};

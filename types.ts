
export enum RiskCategory {
  VERY_LOW = 'Very Low',
  LOW = 'Low',
  LOW_INTERMEDIATE = 'Low-Intermediate',
  INTERMEDIATE = 'Intermediate',
  HIGH = 'High'
}

export enum ResponseType {
  EXCELLENT = 'Excellent',
  INDETERMINATE = 'Indeterminate',
  BIOCHEMICALLY_INCOMPLETE = 'Biochemically Incomplete',
  STRUCTURALLY_INCOMPLETE = 'Structurally Incomplete'
}

export enum ASCandidacy {
  IDEAL = 'Ideal',
  APPROPRIATE = 'Appropriate',
  INAPPROPRIATE = 'Inappropriate'
}

export interface PatientData {
  age: number;
  tumorSizeCm: number;
  hasNodalMetastasis: boolean;
  nodalCount: number; // New: <5 or >=5
  isBilateral: boolean;
  hasDistantMetastasis: boolean;
  hasGrossETE: boolean;
  molecularMarkers: {
    braf: boolean;
    tert: boolean;
  };
  location: 'Peripheral' | 'Central' | 'Subcapsular'; // Influence AS
}

export interface MonitoringPlan {
  tgFrequency: string;
  usFrequency: string;
  tshTarget: string;
}

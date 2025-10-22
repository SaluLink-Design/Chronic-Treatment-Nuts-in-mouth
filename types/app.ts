export type WorkflowStep = 
  | 'patient-notes'
  | 'condition-selection'
  | 'icd-mapping'
  | 'treatment-basket'
  | 'test-results'
  | 'medicine-selection'
  | 'prescription-motivation'
  | 'claim-summary'

export type MedicalPlan = 'core' | 'priority' | 'saver' | 'executive' | 'comprehensive'

export interface Condition {
  name: string
  icdCodes: ICDCode[]
}

export interface ICDCode {
  code: string
  description: string
}

export interface Treatment {
  id: string
  description: string
  code: string
  type: 'diagnostic' | 'management'
  maxCount: number
  selectedCount: number
}

export interface TestResult {
  treatmentId: string
  uploadedFiles: File[]
  textResult: string
}

export interface Medicine {
  id: string
  name: string
  strength: string
  activeIngredient: string
  medicineClass: string
  cdaCore: string
  cdaExecutive: string
  plansExcluded: string[]
  isCovered: boolean
}

export interface Prescription {
  medicineId: string
  dosage: string
  instructions: string
}

export interface Motivation {
  medicineId: string
  justification: string
}

export interface AppState {
  patientNotes: string
  selectedCondition: string | null
  selectedICDCodes: ICDCode[]
  selectedTreatments: Treatment[]
  testResults: TestResult[]
  selectedMedicines: Medicine[]
  prescriptions: Prescription[]
  motivations: Motivation[]
  medicalPlan: MedicalPlan
}

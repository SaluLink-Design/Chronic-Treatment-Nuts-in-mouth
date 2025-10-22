import type { NextPage } from 'next'
import Head from 'next/head'
import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import PatientNotesInput from '../components/PatientNotesInput'
import ConditionSelection from '../components/ConditionSelection'
import ICDCodeMapping from '../components/ICDCodeMapping'
import TreatmentBasket from '../components/TreatmentBasket'
import TestResultsUpload from '../components/TestResultsUpload'
import MedicineSelection from '../components/MedicineSelection'
import PrescriptionMotivation from '../components/PrescriptionMotivation'
import ClaimSummary from '../components/ClaimSummary'
import { WorkflowStep, AppState } from '../types/app'

const Home: NextPage = () => {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>('patient-notes')
  const [appState, setAppState] = useState<AppState>({
    patientNotes: '',
    selectedCondition: null,
    selectedICDCodes: [],
    selectedTreatments: [],
    testResults: [],
    selectedMedicines: [],
    prescriptions: [],
    motivations: [],
    medicalPlan: 'core'
  })

  const workflowSteps: WorkflowStep[] = [
    'patient-notes',
    'condition-selection',
    'icd-mapping',
    'treatment-basket',
    'test-results',
    'medicine-selection',
    'prescription-motivation',
    'claim-summary'
  ]

  const handleNextStep = () => {
    const currentIndex = workflowSteps.indexOf(currentStep)
    if (currentIndex < workflowSteps.length - 1) {
      setCurrentStep(workflowSteps[currentIndex + 1])
    }
  }

  const handlePreviousStep = () => {
    const currentIndex = workflowSteps.indexOf(currentStep)
    if (currentIndex > 0) {
      setCurrentStep(workflowSteps[currentIndex - 1])
    }
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'patient-notes':
        return (
          <PatientNotesInput
            notes={appState.patientNotes}
            onNotesChange={(notes) => setAppState(prev => ({ ...prev, patientNotes: notes }))}
            onAnalyze={handleNextStep}
          />
        )
      case 'condition-selection':
        return (
          <ConditionSelection
            patientNotes={appState.patientNotes}
            selectedCondition={appState.selectedCondition}
            onConditionSelect={(condition) => setAppState(prev => ({ ...prev, selectedCondition: condition }))}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        )
      case 'icd-mapping':
        return (
          <ICDCodeMapping
            condition={appState.selectedCondition}
            selectedCodes={appState.selectedICDCodes}
            onCodeSelect={(codes) => setAppState(prev => ({ ...prev, selectedICDCodes: codes }))}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        )
      case 'treatment-basket':
        return (
          <TreatmentBasket
            condition={appState.selectedCondition}
            selectedTreatments={appState.selectedTreatments}
            onTreatmentSelect={(treatments) => setAppState(prev => ({ ...prev, selectedTreatments: treatments }))}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        )
      case 'test-results':
        return (
          <TestResultsUpload
            treatments={appState.selectedTreatments}
            testResults={appState.testResults}
            onResultsUpdate={(results) => setAppState(prev => ({ ...prev, testResults: results }))}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        )
      case 'medicine-selection':
        return (
          <MedicineSelection
            condition={appState.selectedCondition}
            medicalPlan={appState.medicalPlan}
            selectedMedicines={appState.selectedMedicines}
            onMedicineSelect={(medicines) => setAppState(prev => ({ ...prev, selectedMedicines: medicines }))}
            onPlanChange={(plan) => setAppState(prev => ({ ...prev, medicalPlan: plan }))}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        )
      case 'prescription-motivation':
        return (
          <PrescriptionMotivation
            medicines={appState.selectedMedicines}
            prescriptions={appState.prescriptions}
            motivations={appState.motivations}
            onPrescriptionUpdate={(prescriptions) => setAppState(prev => ({ ...prev, prescriptions }))}
            onMotivationUpdate={(motivations) => setAppState(prev => ({ ...prev, motivations }))}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        )
      case 'claim-summary':
        return (
          <ClaimSummary
            appState={appState}
            onPrevious={handlePreviousStep}
            onNewCase={() => {
              setCurrentStep('patient-notes')
              setAppState({
                patientNotes: '',
                selectedCondition: null,
                selectedICDCodes: [],
                selectedTreatments: [],
                testResults: [],
                selectedMedicines: [],
                prescriptions: [],
                motivations: [],
                medicalPlan: 'core'
              })
            }}
          />
        )
      default:
        return null
    }
  }

  return (
    <>
      <Head>
        <title>SaluLink Chronic Treatment App</title>
        <meta name="description" content="Medical specialist documentation and chronic treatment management app" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </Head>

      <div className="min-h-screen bg-white">
        <div className="flex h-screen">
          <Sidebar />
          <main className="flex-1 flex flex-col">
            <div className="flex-1 p-8">
              {renderCurrentStep()}
            </div>
          </main>
        </div>
      </div>
    </>
  )
}

export default Home

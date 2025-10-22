import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, Download, FileText, CheckCircle, AlertCircle, Upload } from 'lucide-react'
import { AppState } from '../types/app'

interface ClaimSummaryProps {
  appState: AppState
  onPrevious: () => void
  onNewCase: () => void
}

const ClaimSummary: React.FC<ClaimSummaryProps> = ({
  appState,
  onPrevious,
  onNewCase
}) => {
  const handleExport = () => {
    // Create a comprehensive summary document
    const summary = {
      timestamp: new Date().toISOString(),
      patientNotes: appState.patientNotes,
      condition: appState.selectedCondition,
      icdCodes: appState.selectedICDCodes,
      treatments: appState.selectedTreatments,
      testResults: appState.testResults,
      medicines: appState.selectedMedicines,
      prescriptions: appState.prescriptions,
      motivations: appState.motivations,
      medicalPlan: appState.medicalPlan
    }

    const blob = new Blob([JSON.stringify(summary, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `claim-summary-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-instrument font-medium text-primary-500 mb-4">
          Claim Summary & Review
        </h2>
        <p className="text-gray-600 font-inter">
          Review your complete chronic treatment documentation:
        </p>
      </div>

      <div className="space-y-8 mb-8">
        {/* Patient Notes */}
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
            Patient Notes
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-inter text-gray-700">{appState.patientNotes}</p>
          </div>
        </div>

        {/* Condition & ICD Codes */}
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
            Condition & ICD-10 Codes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-inter font-medium mb-2">Selected Condition:</h4>
              <p className="text-gray-700">{appState.selectedCondition}</p>
            </div>
            <div>
              <h4 className="font-inter font-medium mb-2">ICD-10 Codes:</h4>
              <div className="flex flex-wrap gap-2">
                {appState.selectedICDCodes.map(code => (
                  <span key={code.code} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-inter">
                    {code.code}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Treatments */}
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
            Selected Treatments
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {appState.selectedTreatments.map(treatment => (
              <div key={treatment.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-inter font-medium">{treatment.description}</h4>
                  <span className="text-sm text-gray-600">{treatment.selectedCount}/{treatment.maxCount}</span>
                </div>
                <p className="text-sm text-gray-600">Code: {treatment.code}</p>
                <p className="text-sm text-gray-600">Type: {treatment.type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Test Results */}
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
            Test Results
          </h3>
          <div className="space-y-4">
            {appState.testResults.map(result => {
              const treatment = appState.selectedTreatments.find(t => t.id === result.treatmentId)
              return (
                <div key={result.treatmentId} className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-inter font-medium mb-2">{treatment?.description}</h4>
                  <div className="flex gap-4 text-sm">
                    {result.uploadedFiles.length > 0 && (
                      <span className="flex items-center gap-1 text-blue-600">
                        <Upload className="w-4 h-4" />
                        {result.uploadedFiles.length} file(s)
                      </span>
                    )}
                    {result.textResult && (
                      <span className="flex items-center gap-1 text-green-600">
                        <FileText className="w-4 h-4" />
                        Text result
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Medicines */}
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
            Selected Medicines
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {appState.selectedMedicines.map(medicine => (
              <div key={medicine.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-inter font-medium">{medicine.name}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-inter ${
                    medicine.isCovered 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-orange-100 text-orange-800'
                  }`}>
                    {medicine.isCovered ? 'Covered' : 'Excluded'}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{medicine.strength}</p>
                <p className="text-sm text-gray-600">{medicine.activeIngredient}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prescriptions */}
        {appState.prescriptions.length > 0 && (
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
              Prescriptions
            </h3>
            <div className="space-y-4">
              {appState.prescriptions.map(prescription => {
                const medicine = appState.selectedMedicines.find(m => m.id === prescription.medicineId)
                return (
                  <div key={prescription.medicineId} className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-inter font-medium mb-2">{medicine?.name}</h4>
                    <p className="text-sm text-gray-600 mb-1"><strong>Dosage:</strong> {prescription.dosage}</p>
                    <p className="text-sm text-gray-600"><strong>Instructions:</strong> {prescription.instructions}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Motivations */}
        {appState.motivations.length > 0 && (
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
              Motivations for Excluded Medicines
            </h3>
            <div className="space-y-4">
              {appState.motivations.map(motivation => {
                const medicine = appState.selectedMedicines.find(m => m.id === motivation.medicineId)
                return (
                  <div key={motivation.medicineId} className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <h4 className="font-inter font-medium mb-2 text-orange-800">{medicine?.name}</h4>
                    <p className="text-sm text-orange-700">{motivation.justification}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Medical Plan */}
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
            Medical Plan Information
          </h3>
          <p className="text-gray-700 font-inter">
            Selected Plan: <strong className="capitalize">{appState.medicalPlan}</strong>
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
        <h3 className="font-inter font-medium text-blue-800 mb-4">
          Export & Actions
        </h3>
        <div className="flex flex-wrap gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleExport}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-xl font-inter font-medium hover:bg-blue-600 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export Summary
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 bg-gray-500 text-white rounded-xl font-inter font-medium hover:bg-gray-600 transition-colors"
          >
            <FileText className="w-5 h-5" />
            Print Summary
          </motion.button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onPrevious}
          className="flex items-center gap-2 px-6 py-3 border border-secondary-200 rounded-xl font-inter font-medium text-primary-500 hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNewCase}
          className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-xl font-inter font-medium hover:bg-green-600 transition-colors"
        >
          <CheckCircle className="w-5 h-5" />
          Start New Case
        </motion.button>
      </div>
    </div>
  )
}

export default ClaimSummary

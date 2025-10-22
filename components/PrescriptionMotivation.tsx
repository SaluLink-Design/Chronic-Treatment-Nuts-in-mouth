import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, FileText, AlertCircle } from 'lucide-react'
import { Medicine, Prescription, Motivation } from '../types/app'

interface PrescriptionMotivationProps {
  medicines: Medicine[]
  prescriptions: Prescription[]
  motivations: Motivation[]
  onPrescriptionUpdate: (prescriptions: Prescription[]) => void
  onMotivationUpdate: (motivations: Motivation[]) => void
  onNext: () => void
  onPrevious: () => void
}

const PrescriptionMotivation: React.FC<PrescriptionMotivationProps> = ({
  medicines,
  prescriptions,
  motivations,
  onPrescriptionUpdate,
  onMotivationUpdate,
  onNext,
  onPrevious
}) => {
  const [activeTab, setActiveTab] = useState<'prescription' | 'motivation'>('prescription')

  const handlePrescriptionChange = (medicineId: string, field: 'dosage' | 'instructions', value: string) => {
    const existingPrescription = prescriptions.find(p => p.medicineId === medicineId)
    const updatedPrescriptions = prescriptions.filter(p => p.medicineId !== medicineId)
    
    const newPrescription: Prescription = {
      medicineId,
      dosage: field === 'dosage' ? value : (existingPrescription?.dosage || ''),
      instructions: field === 'instructions' ? value : (existingPrescription?.instructions || '')
    }
    
    onPrescriptionUpdate([...updatedPrescriptions, newPrescription])
  }

  const handleMotivationChange = (medicineId: string, justification: string) => {
    const existingMotivation = motivations.find(m => m.medicineId === medicineId)
    const updatedMotivations = motivations.filter(m => m.medicineId !== medicineId)
    
    const newMotivation: Motivation = {
      medicineId,
      justification
    }
    
    onMotivationUpdate([...updatedMotivations, newMotivation])
  }

  const coveredMedicines = medicines.filter(m => m.isCovered)
  const excludedMedicines = medicines.filter(m => !m.isCovered)

  const MedicineCard: React.FC<{ medicine: Medicine; type: 'prescription' | 'motivation' }> = ({ medicine, type }) => {
    const prescription = prescriptions.find(p => p.medicineId === medicine.id)
    const motivation = motivations.find(m => m.medicineId === medicine.id)

    return (
      <div className="bg-white rounded-xl shadow-soft p-6">
        <div className="mb-4">
          <h3 className="font-inter font-medium text-lg text-primary-500 mb-2">
            {medicine.name}
          </h3>
          <p className="text-sm text-gray-600">{medicine.strength}</p>
          <p className="text-sm text-gray-600">{medicine.activeIngredient}</p>
          <div className="flex items-center gap-2 mt-2">
            {medicine.isCovered ? (
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-inter">
                Covered
              </span>
            ) : (
              <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-inter">
                Requires Motivation
              </span>
            )}
          </div>
        </div>

        {type === 'prescription' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-inter font-medium text-gray-700 mb-2">
                Dosage
              </label>
              <input
                type="text"
                value={prescription?.dosage || ''}
                onChange={(e) => handlePrescriptionChange(medicine.id, 'dosage', e.target.value)}
                placeholder="e.g., 10mg once daily"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-inter font-medium text-gray-700 mb-2">
                Instructions
              </label>
              <textarea
                value={prescription?.instructions || ''}
                onChange={(e) => handlePrescriptionChange(medicine.id, 'instructions', e.target.value)}
                placeholder="e.g., Take with food, monitor blood pressure"
                className="w-full h-24 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-inter font-medium text-gray-700 mb-2">
              Clinical Justification
            </label>
            <textarea
              value={motivation?.justification || ''}
              onChange={(e) => handleMotivationChange(medicine.id, e.target.value)}
              placeholder="Provide clinical justification for prescribing this excluded medicine..."
              className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <div className="flex items-center gap-2 mt-2">
              <AlertCircle className="w-4 h-4 text-orange-500" />
              <p className="text-sm text-orange-600">
                This medicine is excluded from your plan and requires justification
              </p>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-instrument font-medium text-primary-500 mb-4">
          Prescription & Motivation
        </h2>
        <p className="text-gray-600 font-inter">
          Write prescriptions for covered medicines and provide motivations for excluded ones:
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setActiveTab('prescription')}
          className={`px-6 py-3 rounded-xl font-inter font-medium transition-colors ${
            activeTab === 'prescription'
              ? 'bg-primary-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <FileText className="w-5 h-5 inline mr-2" />
          Prescriptions ({coveredMedicines.length})
        </button>
        <button
          onClick={() => setActiveTab('motivation')}
          className={`px-6 py-3 rounded-xl font-inter font-medium transition-colors ${
            activeTab === 'motivation'
              ? 'bg-primary-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <AlertCircle className="w-5 h-5 inline mr-2" />
          Motivations ({excludedMedicines.length})
        </button>
      </div>

      {/* Prescription Tab */}
      {activeTab === 'prescription' && (
        <div className="space-y-6 mb-8">
          {coveredMedicines.length > 0 ? (
            coveredMedicines.map((medicine, index) => (
              <motion.div
                key={medicine.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <MedicineCard medicine={medicine} type="prescription" />
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 font-inter">No covered medicines selected</p>
            </div>
          )}
        </div>
      )}

      {/* Motivation Tab */}
      {activeTab === 'motivation' && (
        <div className="space-y-6 mb-8">
          {excludedMedicines.length > 0 ? (
            excludedMedicines.map((medicine, index) => (
              <motion.div
                key={medicine.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <MedicineCard medicine={medicine} type="motivation" />
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 font-inter">No excluded medicines selected</p>
            </div>
          )}
        </div>
      )}

      {/* Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
        <h3 className="font-inter font-medium text-blue-800 mb-4">
          Documentation Summary:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-inter font-medium">Prescriptions</span>
              <span className="text-green-600">{prescriptions.length}</span>
            </div>
          </div>
          <div className="bg-white p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-inter font-medium">Motivations</span>
              <span className="text-orange-600">{motivations.length}</span>
            </div>
          </div>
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
          onClick={onNext}
          className="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-xl font-inter font-medium hover:bg-primary-600 transition-colors"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  )
}

export default PrescriptionMotivation

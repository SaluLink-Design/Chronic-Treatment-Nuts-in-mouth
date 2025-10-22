import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react'
import { Treatment } from '../types/app'

interface TreatmentBasketProps {
  condition: string | null
  selectedTreatments: Treatment[]
  onTreatmentSelect: (treatments: Treatment[]) => void
  onNext: () => void
  onPrevious: () => void
}

const TreatmentBasket: React.FC<TreatmentBasketProps> = ({
  condition,
  selectedTreatments,
  onTreatmentSelect,
  onNext,
  onPrevious
}) => {
  const [availableTreatments, setAvailableTreatments] = useState<Treatment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!condition) return

    const loadTreatments = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock treatment data based on condition
      const mockTreatments: Treatment[] = [
        {
          id: '1',
          description: 'U & E only',
          code: '4171',
          type: 'diagnostic',
          maxCount: 1,
          selectedCount: 0
        },
        {
          id: '2',
          description: 'ECG – Electrocardiogram',
          code: '1228+1230',
          type: 'diagnostic',
          maxCount: 1,
          selectedCount: 0
        },
        {
          id: '3',
          description: 'Echocardiography',
          code: '3620 & 3621',
          type: 'diagnostic',
          maxCount: 1,
          selectedCount: 0
        },
        {
          id: '4',
          description: 'B-Type natriuretic peptide',
          code: '4488',
          type: 'diagnostic',
          maxCount: 1,
          selectedCount: 0
        },
        {
          id: '5',
          description: 'Creatinine',
          code: '4032',
          type: 'diagnostic',
          maxCount: 1,
          selectedCount: 0
        },
        {
          id: '6',
          description: 'U & E only',
          code: '4171',
          type: 'management',
          maxCount: 4,
          selectedCount: 0
        },
        {
          id: '7',
          description: 'ECG – Electrocardiogram',
          code: '1232',
          type: 'management',
          maxCount: 3,
          selectedCount: 0
        },
        {
          id: '8',
          description: 'Echocardiography',
          code: '3620 & 3621',
          type: 'management',
          maxCount: 2,
          selectedCount: 0
        }
      ]
      
      setAvailableTreatments(mockTreatments)
      setIsLoading(false)
    }

    loadTreatments()
  }, [condition])

  const handleTreatmentToggle = (treatment: Treatment) => {
    const isSelected = selectedTreatments.some(t => t.id === treatment.id)
    if (isSelected) {
      onTreatmentSelect(selectedTreatments.filter(t => t.id !== treatment.id))
    } else {
      const newTreatment = { ...treatment, selectedCount: 1 }
      onTreatmentSelect([...selectedTreatments, newTreatment])
    }
  }

  const handleCountChange = (treatmentId: string, delta: number) => {
    const updatedTreatments = selectedTreatments.map(treatment => {
      if (treatment.id === treatmentId) {
        const newCount = Math.max(0, Math.min(treatment.maxCount, treatment.selectedCount + delta))
        return { ...treatment, selectedCount: newCount }
      }
      return treatment
    })
    onTreatmentSelect(updatedTreatments)
  }

  const diagnosticTreatments = availableTreatments.filter(t => t.type === 'diagnostic')
  const managementTreatments = availableTreatments.filter(t => t.type === 'management')

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-instrument font-medium text-primary-500 mb-4">
          Treatment Basket Selection
        </h2>
        <p className="text-gray-600 font-inter">
          Select diagnostic tests and management procedures for <strong>{condition}</strong>:
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-inter">Loading treatment options...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Diagnostic Basket */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-xl font-instrument font-medium text-primary-500 mb-6">
              Diagnostic Basket
            </h3>
            <div className="space-y-4">
              {diagnosticTreatments.map((treatment, index) => {
                const isSelected = selectedTreatments.some(t => t.id === treatment.id)
                const selectedTreatment = selectedTreatments.find(t => t.id === treatment.id)
                return (
                  <motion.div
                    key={treatment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 border-2 rounded-xl transition-all ${
                      isSelected
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-secondary-200 hover:border-primary-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleTreatmentToggle(treatment)}
                          className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
                        />
                        <div>
                          <h4 className="font-inter font-medium">{treatment.description}</h4>
                          <p className="text-sm text-gray-600">Code: {treatment.code}</p>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        Max: {treatment.maxCount}
                      </span>
                    </div>
                    
                    {isSelected && (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleCountChange(treatment.id, -1)}
                          disabled={selectedTreatment?.selectedCount === 0}
                          className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-inter font-medium min-w-[2rem] text-center">
                          {selectedTreatment?.selectedCount || 0}
                        </span>
                        <button
                          onClick={() => handleCountChange(treatment.id, 1)}
                          disabled={selectedTreatment?.selectedCount === treatment.maxCount}
                          className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Management Basket */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-xl font-instrument font-medium text-primary-500 mb-6">
              Ongoing Management Basket
            </h3>
            <div className="space-y-4">
              {managementTreatments.map((treatment, index) => {
                const isSelected = selectedTreatments.some(t => t.id === treatment.id)
                const selectedTreatment = selectedTreatments.find(t => t.id === treatment.id)
                return (
                  <motion.div
                    key={treatment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 border-2 rounded-xl transition-all ${
                      isSelected
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-secondary-200 hover:border-primary-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleTreatmentToggle(treatment)}
                          className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
                        />
                        <div>
                          <h4 className="font-inter font-medium">{treatment.description}</h4>
                          <p className="text-sm text-gray-600">Code: {treatment.code}</p>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        Max: {treatment.maxCount}
                      </span>
                    </div>
                    
                    {isSelected && (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleCountChange(treatment.id, -1)}
                          disabled={selectedTreatment?.selectedCount === 0}
                          className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-inter font-medium min-w-[2rem] text-center">
                          {selectedTreatment?.selectedCount || 0}
                        </span>
                        <button
                          onClick={() => handleCountChange(treatment.id, 1)}
                          disabled={selectedTreatment?.selectedCount === treatment.maxCount}
                          className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Selected Treatments Summary */}
      {selectedTreatments.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
          <h3 className="font-inter font-medium text-green-800 mb-4">
            Selected Treatments ({selectedTreatments.length}):
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedTreatments.map(treatment => (
              <div key={treatment.id} className="bg-white p-3 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-inter font-medium">{treatment.description}</span>
                  <span className="text-sm text-gray-600">
                    {treatment.selectedCount}/{treatment.maxCount}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Code: {treatment.code}</p>
              </div>
            ))}
          </div>
        </div>
      )}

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

export default TreatmentBasket

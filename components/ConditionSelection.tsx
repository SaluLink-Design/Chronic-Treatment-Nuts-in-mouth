import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ConditionSelectionProps {
  patientNotes: string
  selectedCondition: string | null
  onConditionSelect: (condition: string) => void
  onNext: () => void
  onPrevious: () => void
}

const ConditionSelection: React.FC<ConditionSelectionProps> = ({
  patientNotes,
  selectedCondition,
  onConditionSelect,
  onNext,
  onPrevious
}) => {
  const [suggestedConditions, setSuggestedConditions] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const availableConditions = [
    'Cardiac Failure',
    'Hypertension',
    'Diabetes Insipidus',
    'Diabetes Mellitus Type 1',
    'Diabetes Mellitus Type 2'
  ]

  useEffect(() => {
    // Simulate ClinicalBERT analysis
    const analyzeNotes = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Simple keyword matching for demo
      const suggestions = availableConditions.filter(condition => {
        const keywords = condition.toLowerCase().split(' ')
        return keywords.some(keyword => 
          patientNotes.toLowerCase().includes(keyword) ||
          patientNotes.toLowerCase().includes('heart') && condition.includes('Cardiac') ||
          patientNotes.toLowerCase().includes('diabetes') && condition.includes('Diabetes') ||
          patientNotes.toLowerCase().includes('pressure') && condition.includes('Hypertension')
        )
      })
      
      setSuggestedConditions(suggestions.length > 0 ? suggestions : availableConditions.slice(0, 3))
      setIsLoading(false)
    }

    analyzeNotes()
  }, [patientNotes])

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-instrument font-medium text-primary-500 mb-4">
          Condition Selection
        </h2>
        <p className="text-gray-600 font-inter">
          ClinicalBERT has analyzed your patient notes. Please select the most appropriate condition:
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-soft p-8 mb-8">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-inter">Analyzing patient notes with ClinicalBERT...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-xl font-instrument font-medium text-primary-500 mb-6">
              Suggested Conditions (ranked by confidence):
            </h3>
            
            {suggestedConditions.map((condition, index) => (
              <motion.div
                key={condition}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  selectedCondition === condition
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-secondary-200 hover:border-primary-300 hover:bg-gray-50'
                }`}
                onClick={() => onConditionSelect(condition)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedCondition === condition
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedCondition === condition && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-inter font-medium text-lg">{condition}</h4>
                      <p className="text-sm text-gray-600">
                        Confidence: {Math.max(85 - index * 10, 60)}%
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    #{index + 1}
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <h4 className="font-inter font-medium text-yellow-800 mb-2">Other Available Conditions:</h4>
              <div className="flex flex-wrap gap-2">
                {availableConditions.filter(c => !suggestedConditions.includes(c)).map(condition => (
                  <button
                    key={condition}
                    onClick={() => onConditionSelect(condition)}
                    className={`px-3 py-1 rounded-full text-sm font-inter transition-colors ${
                      selectedCondition === condition
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {condition}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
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
          disabled={!selectedCondition}
          className="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-xl font-inter font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-600 transition-colors"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  )
}

export default ConditionSelection

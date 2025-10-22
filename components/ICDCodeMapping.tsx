import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { ICDCode } from '../types/app'

interface ICDCodeMappingProps {
  condition: string | null
  selectedCodes: ICDCode[]
  onCodeSelect: (codes: ICDCode[]) => void
  onNext: () => void
  onPrevious: () => void
}

const ICDCodeMapping: React.FC<ICDCodeMappingProps> = ({
  condition,
  selectedCodes,
  onCodeSelect,
  onNext,
  onPrevious
}) => {
  const [availableCodes, setAvailableCodes] = useState<ICDCode[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!condition) return

    const loadICDCodes = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Simulate loading ICD codes based on condition
      const mockCodes: ICDCode[] = [
        { code: 'I50.0', description: 'Congestive heart failure' },
        { code: 'I50.1', description: 'Left ventricular failure' },
        { code: 'I50.9', description: 'Heart failure, unspecified' },
        { code: 'I11.0', description: 'Hypertensive heart disease with (congestive) heart failure' },
        { code: 'I13.0', description: 'Hypertensive heart and renal disease with (congestive) heart failure' }
      ]
      
      setAvailableCodes(mockCodes)
      setIsLoading(false)
    }

    loadICDCodes()
  }, [condition])

  const handleCodeToggle = (code: ICDCode) => {
    const isSelected = selectedCodes.some(c => c.code === code.code)
    if (isSelected) {
      onCodeSelect(selectedCodes.filter(c => c.code !== code.code))
    } else {
      onCodeSelect([...selectedCodes, code])
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-instrument font-medium text-primary-500 mb-4">
          ICD-10 Code Mapping
        </h2>
        <p className="text-gray-600 font-inter">
          Authi 1.0 has identified relevant ICD-10 codes for <strong>{condition}</strong>. Select the appropriate codes:
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-soft p-8 mb-8">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-inter">Loading ICD-10 codes...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-xl font-instrument font-medium text-primary-500 mb-6">
              Available ICD-10 Codes:
            </h3>
            
            {availableCodes.map((code, index) => {
              const isSelected = selectedCodes.some(c => c.code === code.code)
              return (
                <motion.div
                  key={code.code}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-secondary-200 hover:border-primary-300 hover:bg-gray-50'
                  }`}
                  onClick={() => handleCodeToggle(code)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? 'border-primary-500 bg-primary-500'
                          : 'border-gray-300'
                      }`}>
                        {isSelected && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <div>
                        <h4 className="font-inter font-medium text-lg">{code.code}</h4>
                        <p className="text-sm text-gray-600">{code.description}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {isSelected ? 'Selected' : 'Click to select'}
                    </div>
                  </div>
                </motion.div>
              )
            })}

            {selectedCodes.length > 0 && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                <h4 className="font-inter font-medium text-green-800 mb-2">
                  Selected Codes ({selectedCodes.length}):
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCodes.map(code => (
                    <span
                      key={code.code}
                      className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-inter"
                    >
                      {code.code}
                    </span>
                  ))}
                </div>
              </div>
            )}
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
          className="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-xl font-inter font-medium hover:bg-primary-600 transition-colors"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  )
}

export default ICDCodeMapping

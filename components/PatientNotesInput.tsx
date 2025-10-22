import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface PatientNotesInputProps {
  notes: string
  onNotesChange: (notes: string) => void
  onAnalyze: () => void
}

const PatientNotesInput: React.FC<PatientNotesInputProps> = ({
  notes,
  onNotesChange,
  onAnalyze
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = async () => {
    if (!notes.trim()) return
    
    setIsAnalyzing(true)
    // Simulate ClinicalBERT analysis
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsAnalyzing(false)
    onAnalyze()
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-instrument font-medium text-primary-500 mb-4">
          SaluLink Specialist Aid Documentation App
        </h1>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <span className="text-2xl font-inter text-primary-500">Authi 1.0</span>
        </div>
      </div>

      {/* Patient Notes Input */}
      <div className="bg-white rounded-xl shadow-soft p-8 mb-8">
        <div className="mb-6">
          <label className="block text-lg font-instrument font-medium text-primary-500 mb-4">
            Patient Notes:
          </label>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Enter patient symptoms, findings, or preliminary diagnosis (e.g., 'Shortness of breath and swelling of the legs for the past two weeks')"
            className="w-full h-48 p-4 border border-secondary-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAnalyze}
          disabled={!notes.trim() || isAnalyzing}
          className="w-full bg-primary-500 text-white py-4 px-6 rounded-xl font-inter font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-600 transition-colors"
        >
          {isAnalyzing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Analyzing with ClinicalBERT...
            </div>
          ) : (
            'Analyze Patient Notes'
          )}
        </motion.button>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
        <p className="text-blue-800 font-inter">
          <strong>Note:</strong> This app does not submit requests to medical aids. All data is processed locally for documentation purposes.
        </p>
      </div>
    </div>
  )
}

export default PatientNotesInput

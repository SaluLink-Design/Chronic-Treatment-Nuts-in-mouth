import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Upload, FileText, X } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { Treatment, TestResult } from '../types/app'

interface TestResultsUploadProps {
  treatments: Treatment[]
  testResults: TestResult[]
  onResultsUpdate: (results: TestResult[]) => void
  onNext: () => void
  onPrevious: () => void
}

const TestResultsUpload: React.FC<TestResultsUploadProps> = ({
  treatments,
  testResults,
  onResultsUpdate,
  onNext,
  onPrevious
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('upload')

  const handleFileUpload = (treatmentId: string, files: File[]) => {
    const existingResult = testResults.find(r => r.treatmentId === treatmentId)
    const updatedResults = testResults.filter(r => r.treatmentId !== treatmentId)
    
    const newResult: TestResult = {
      treatmentId,
      uploadedFiles: [...(existingResult?.uploadedFiles || []), ...files],
      textResult: existingResult?.textResult || ''
    }
    
    onResultsUpdate([...updatedResults, newResult])
  }

  const handleTextResult = (treatmentId: string, text: string) => {
    const existingResult = testResults.find(r => r.treatmentId === treatmentId)
    const updatedResults = testResults.filter(r => r.treatmentId !== treatmentId)
    
    const newResult: TestResult = {
      treatmentId,
      uploadedFiles: existingResult?.uploadedFiles || [],
      textResult: text
    }
    
    onResultsUpdate([...updatedResults, newResult])
  }

  const removeFile = (treatmentId: string, fileIndex: number) => {
    const result = testResults.find(r => r.treatmentId === treatmentId)
    if (result) {
      const updatedFiles = result.uploadedFiles.filter((_, index) => index !== fileIndex)
      handleFileUpload(treatmentId, updatedFiles)
    }
  }

  const TreatmentResultCard: React.FC<{ treatment: Treatment }> = ({ treatment }) => {
    const result = testResults.find(r => r.treatmentId === treatment.id)
    
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop: (files) => handleFileUpload(treatment.id, files),
      accept: {
        'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
        'application/pdf': ['.pdf'],
        'text/*': ['.txt']
      },
      multiple: true
    })

    return (
      <div className="bg-white rounded-xl shadow-soft p-6">
        <div className="mb-4">
          <h3 className="font-inter font-medium text-lg text-primary-500 mb-2">
            {treatment.description}
          </h3>
          <p className="text-sm text-gray-600">Code: {treatment.code}</p>
          <p className="text-sm text-gray-600">Selected Count: {treatment.selectedCount}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-2 rounded-lg font-inter font-medium transition-colors ${
              activeTab === 'upload'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Upload Files
          </button>
          <button
            onClick={() => setActiveTab('text')}
            className={`px-4 py-2 rounded-lg font-inter font-medium transition-colors ${
              activeTab === 'text'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Text Input
          </button>
        </div>

        {/* Upload Tab */}
        {activeTab === 'upload' && (
          <div>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-gray-600 font-inter">
                {isDragActive
                  ? 'Drop files here...'
                  : 'Drag & drop files here, or click to select'}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Supports images, PDFs, and text files
              </p>
            </div>

            {/* Uploaded Files */}
            {result?.uploadedFiles && result.uploadedFiles.length > 0 && (
              <div className="mt-4">
                <h4 className="font-inter font-medium mb-2">Uploaded Files:</h4>
                <div className="space-y-2">
                  {result.uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-gray-500" />
                        <span className="font-inter text-sm">{file.name}</span>
                        <span className="text-xs text-gray-500">
                          {(file.size / 1024).toFixed(1)} KB
                        </span>
                      </div>
                      <button
                        onClick={() => removeFile(treatment.id, index)}
                        className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Text Tab */}
        {activeTab === 'text' && (
          <div>
            <textarea
              value={result?.textResult || ''}
              onChange={(e) => handleTextResult(treatment.id, e.target.value)}
              placeholder="Enter test results, interpretation, or findings..."
              className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-instrument font-medium text-primary-500 mb-4">
          Test Results Upload
        </h2>
        <p className="text-gray-600 font-inter">
          Upload or enter test results for each selected treatment:
        </p>
      </div>

      <div className="space-y-6 mb-8">
        {treatments.map((treatment, index) => (
          <motion.div
            key={treatment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <TreatmentResultCard treatment={treatment} />
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      {testResults.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <h3 className="font-inter font-medium text-blue-800 mb-4">
            Results Summary ({testResults.length} treatments):
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testResults.map(result => {
              const treatment = treatments.find(t => t.id === result.treatmentId)
              return (
                <div key={result.treatmentId} className="bg-white p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-inter font-medium">{treatment?.description}</span>
                    <div className="flex gap-2 text-sm">
                      {result.uploadedFiles.length > 0 && (
                        <span className="text-blue-600">
                          {result.uploadedFiles.length} file(s)
                        </span>
                      )}
                      {result.textResult && (
                        <span className="text-green-600">Text entered</span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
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

export default TestResultsUpload

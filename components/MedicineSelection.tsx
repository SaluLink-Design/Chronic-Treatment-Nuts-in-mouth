import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Check, AlertCircle } from 'lucide-react'
import { Medicine, MedicalPlan } from '../types/app'

interface MedicineSelectionProps {
  condition: string | null
  medicalPlan: MedicalPlan
  selectedMedicines: Medicine[]
  onMedicineSelect: (medicines: Medicine[]) => void
  onPlanChange: (plan: MedicalPlan) => void
  onNext: () => void
  onPrevious: () => void
}

const MedicineSelection: React.FC<MedicineSelectionProps> = ({
  condition,
  medicalPlan,
  selectedMedicines,
  onMedicineSelect,
  onPlanChange,
  onNext,
  onPrevious
}) => {
  const [availableMedicines, setAvailableMedicines] = useState<Medicine[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedClass, setSelectedClass] = useState<string>('')

  const medicalPlans: { value: MedicalPlan; label: string }[] = [
    { value: 'core', label: 'Core' },
    { value: 'priority', label: 'Priority' },
    { value: 'saver', label: 'Saver' },
    { value: 'executive', label: 'Executive' },
    { value: 'comprehensive', label: 'Comprehensive' }
  ]

  useEffect(() => {
    if (!condition) return

    const loadMedicines = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock medicine data based on condition
      const mockMedicines: Medicine[] = [
        {
          id: '1',
          name: 'Enalapril Arya',
          strength: '5mg; 10mg; 20mg',
          activeIngredient: 'Enalapril',
          medicineClass: 'ACE inhibitors: Plain',
          cdaCore: 'R 65.00',
          cdaExecutive: 'R 75.00',
          plansExcluded: [],
          isCovered: true
        },
        {
          id: '2',
          name: 'Natrapress',
          strength: '10mg; 20mg',
          activeIngredient: 'Enalapril',
          medicineClass: 'ACE inhibitors: Plain',
          cdaCore: 'R 65.00',
          cdaExecutive: 'R 75.00',
          plansExcluded: [],
          isCovered: true
        },
        {
          id: '3',
          name: 'Losartan Accord',
          strength: '50mg; 100mg',
          activeIngredient: 'Losartan',
          medicineClass: 'Angiotensin II antagonists: Plain',
          cdaCore: 'R 75.00',
          cdaExecutive: 'R 110.00',
          plansExcluded: ['KeyCare'],
          isCovered: medicalPlan !== 'keycare'
        },
        {
          id: '4',
          name: 'Bisoprolol',
          strength: '5mg; 10mg',
          activeIngredient: 'Bisoprolol',
          medicineClass: 'Beta blocking agents: Selective',
          cdaCore: 'R 60.00',
          cdaExecutive: 'R 70.00',
          plansExcluded: [],
          isCovered: true
        },
        {
          id: '5',
          name: 'Furosemide',
          strength: '40mg',
          activeIngredient: 'Furosemide',
          medicineClass: 'High-ceiling diuretics',
          cdaCore: 'R 20.00',
          cdaExecutive: 'R 40.00',
          plansExcluded: [],
          isCovered: true
        }
      ]
      
      setAvailableMedicines(mockMedicines)
      setIsLoading(false)
    }

    loadMedicines()
  }, [condition, medicalPlan])

  const handleMedicineToggle = (medicine: Medicine) => {
    const isSelected = selectedMedicines.some(m => m.id === medicine.id)
    if (isSelected) {
      onMedicineSelect(selectedMedicines.filter(m => m.id !== medicine.id))
    } else {
      onMedicineSelect([...selectedMedicines, medicine])
    }
  }

  const medicineClasses = [...new Set(availableMedicines.map(m => m.medicineClass))]
  const filteredMedicines = selectedClass 
    ? availableMedicines.filter(m => m.medicineClass === selectedClass)
    : availableMedicines

  const coveredMedicines = filteredMedicines.filter(m => m.isCovered)
  const excludedMedicines = filteredMedicines.filter(m => !m.isCovered)

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-instrument font-medium text-primary-500 mb-4">
          Medicine Selection
        </h2>
        <p className="text-gray-600 font-inter">
          Select appropriate medicines for <strong>{condition}</strong> based on your medical plan:
        </p>
      </div>

      {/* Medical Plan Selection */}
      <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
        <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
          Medical Plan Selection
        </h3>
        <div className="flex flex-wrap gap-3">
          {medicalPlans.map(plan => (
            <button
              key={plan.value}
              onClick={() => onPlanChange(plan.value)}
              className={`px-4 py-2 rounded-lg font-inter font-medium transition-colors ${
                medicalPlan === plan.value
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {plan.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-3">
          Selected plan: <strong>{medicalPlans.find(p => p.value === medicalPlan)?.label}</strong>
        </p>
      </div>

      {/* Medicine Class Filter */}
      <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
        <h3 className="text-xl font-instrument font-medium text-primary-500 mb-4">
          Medicine Classes
        </h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedClass('')}
            className={`px-4 py-2 rounded-lg font-inter font-medium transition-colors ${
              selectedClass === ''
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Classes
          </button>
          {medicineClasses.map(medicineClass => (
            <button
              key={medicineClass}
              onClick={() => setSelectedClass(medicineClass)}
              className={`px-4 py-2 rounded-lg font-inter font-medium transition-colors ${
                selectedClass === medicineClass
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {medicineClass}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-inter">Loading medicine options...</p>
        </div>
      ) : (
        <div className="space-y-8 mb-8">
          {/* Covered Medicines */}
          {coveredMedicines.length > 0 && (
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h3 className="text-xl font-instrument font-medium text-green-700 mb-6">
                Covered Medicines ({coveredMedicines.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coveredMedicines.map((medicine, index) => {
                  const isSelected = selectedMedicines.some(m => m.id === medicine.id)
                  return (
                    <motion.div
                      key={medicine.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-green-200 hover:border-green-400 hover:bg-green-50'
                      }`}
                      onClick={() => handleMedicineToggle(medicine)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-1 ${
                            isSelected
                              ? 'border-primary-500 bg-primary-500'
                              : 'border-gray-300'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <div>
                            <h4 className="font-inter font-medium">{medicine.name}</h4>
                            <p className="text-sm text-gray-600">{medicine.strength}</p>
                            <p className="text-xs text-gray-500 mt-1">{medicine.activeIngredient}</p>
                            <p className="text-xs text-gray-500">{medicine.medicineClass}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-inter font-medium text-green-700">
                            {medicalPlan === 'core' || medicalPlan === 'priority' || medicalPlan === 'saver'
                              ? medicine.cdaCore
                              : medicine.cdaExecutive}
                          </p>
                          <p className="text-xs text-green-600">Covered</p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Excluded Medicines */}
          {excludedMedicines.length > 0 && (
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h3 className="text-xl font-instrument font-medium text-orange-700 mb-6">
                Excluded Medicines ({excludedMedicines.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {excludedMedicines.map((medicine, index) => {
                  const isSelected = selectedMedicines.some(m => m.id === medicine.id)
                  return (
                    <motion.div
                      key={medicine.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-orange-200 hover:border-orange-400 hover:bg-orange-50'
                      }`}
                      onClick={() => handleMedicineToggle(medicine)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-1 ${
                            isSelected
                              ? 'border-primary-500 bg-primary-500'
                              : 'border-gray-300'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <div>
                            <h4 className="font-inter font-medium">{medicine.name}</h4>
                            <p className="text-sm text-gray-600">{medicine.strength}</p>
                            <p className="text-xs text-gray-500 mt-1">{medicine.activeIngredient}</p>
                            <p className="text-xs text-gray-500">{medicine.medicineClass}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <AlertCircle className="w-3 h-3 text-orange-500" />
                              <p className="text-xs text-orange-600">
                                Excluded from: {medicine.plansExcluded.join(', ')}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-inter font-medium text-orange-700">
                            {medicalPlan === 'core' || medicalPlan === 'priority' || medicalPlan === 'saver'
                              ? medicine.cdaCore
                              : medicine.cdaExecutive}
                          </p>
                          <p className="text-xs text-orange-600">Requires motivation</p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Selected Medicines Summary */}
      {selectedMedicines.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <h3 className="font-inter font-medium text-blue-800 mb-4">
            Selected Medicines ({selectedMedicines.length}):
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedMedicines.map(medicine => (
              <div key={medicine.id} className="bg-white p-3 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-inter font-medium">{medicine.name}</span>
                  <span className={`text-sm ${
                    medicine.isCovered ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {medicine.isCovered ? 'Covered' : 'Requires motivation'}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">{medicine.strength}</p>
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

export default MedicineSelection

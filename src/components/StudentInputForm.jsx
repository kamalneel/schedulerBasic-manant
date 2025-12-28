import { useState } from 'react'
import { SUBJECT_CATEGORIES } from '../data/subjects'

function StudentInputForm({ onAddStudent, currentCount }) {
  const [studentName, setStudentName] = useState('')
  const [preferences, setPreferences] = useState({
    math: ['', '', ''],
    science: ['', '', ''],
    history: ['', '', ''],
    english: ['', '', '']
  })

  const handlePreferenceChange = (category, rank, value) => {
    setPreferences(prev => ({
      ...prev,
      [category]: prev[category].map((item, idx) => idx === rank ? value : item)
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate that at least some preferences are selected
    const hasPreferences = Object.values(preferences).some(cat => 
      cat.some(pref => pref !== '')
    )
    
    if (!hasPreferences) {
      alert('Please select at least one course preference.')
      return
    }

    onAddStudent({
      name: studentName || `Student ${currentCount + 1}`,
      preferences: { ...preferences }
    })

    // Reset form
    setStudentName('')
    setPreferences({
      math: ['', '', ''],
      science: ['', '', ''],
      history: ['', '', ''],
      english: ['', '', '']
    })
  }

  const categoryLabels = {
    math: 'Math',
    science: 'Science',
    history: 'History',
    english: 'English'
  }

  return (
    <div className="bg-rh-dark-gray rounded-lg p-6 border border-gray-800">
      <h2 className="text-2xl font-semibold mb-6">Add Student Preferences</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Student Name (Optional)
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder={`Student ${currentCount + 1}`}
            className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:outline-none focus:border-rh-green text-white"
          />
        </div>

        {Object.entries(SUBJECT_CATEGORIES).map(([category, options]) => (
          <div key={category} className="mb-6">
            <label className="block text-sm font-medium mb-3 text-gray-300">
              {categoryLabels[category]} (Select Top 3)
            </label>
            <div className="space-y-3">
              {[0, 1, 2].map((rank) => (
                <div key={rank} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-12">
                    #{rank + 1}
                  </span>
                  <select
                    value={preferences[category][rank]}
                    onChange={(e) => handlePreferenceChange(category, rank, e.target.value)}
                    className="flex-1 px-4 py-2 bg-black border border-gray-700 rounded-lg focus:outline-none focus:border-rh-green text-white"
                  >
                    <option value="">Select {categoryLabels[category]} course...</option>
                    {options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}

        <button
          type="submit"
          className="w-full py-3 bg-rh-green hover:bg-[#00B304] text-black font-bold rounded-lg transition-colors"
        >
          Add Student
        </button>
      </form>
    </div>
  )
}

export default StudentInputForm

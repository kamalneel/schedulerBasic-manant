import { useState } from 'react'

function StudentList({ students }) {
  const [expanded, setExpanded] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)

  const displayStudents = expanded ? students : students.slice(0, 5)

  const categoryLabels = {
    math: 'Math',
    science: 'Science',
    history: 'History',
    english: 'English'
  }

  return (
    <div>
      <h3 className="text-lg font-medium mb-3 text-gray-300">Student Preferences Preview</h3>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {displayStudents.map(student => (
          <div
            key={student.id}
            className={`bg-black rounded-lg p-3 border cursor-pointer transition-all ${
              selectedStudent === student.id 
                ? 'border-rh-green' 
                : 'border-gray-700 hover:border-gray-600'
            }`}
            onClick={() => setSelectedStudent(selectedStudent === student.id ? null : student.id)}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{student.name}</span>
              <span className="text-xs text-gray-500">ID: {student.id}</span>
            </div>
            
            {selectedStudent === student.id && (
              <div className="mt-3 pt-3 border-t border-gray-700 grid grid-cols-2 gap-2">
                {Object.entries(student.preferences).map(([category, prefs]) => (
                  <div key={category} className="text-sm">
                    <div className="text-gray-400 text-xs mb-1">{categoryLabels[category]}</div>
                    <div className="space-y-0.5">
                      {prefs.map((pref, idx) => (
                        <div key={idx} className="text-xs">
                          <span className="text-gray-500">#{idx + 1}</span>{' '}
                          <span className={idx === 0 ? 'text-rh-green' : 'text-gray-300'}>
                            {pref || 'None'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {students.length > 5 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 text-sm text-rh-green hover:text-[#00B304] transition-colors"
        >
          {expanded ? '▲ Show Less' : `▼ Show All ${students.length} Students`}
        </button>
      )}
    </div>
  )
}

export default StudentList

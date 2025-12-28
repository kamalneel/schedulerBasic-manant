import { useState } from 'react'

function ScheduleResults({ schedules, students }) {
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [viewMode, setViewMode] = useState('statistics') // 'statistics', 'teachers', or 'schedules'

  const { assignments, stats } = schedules
  const PERIODS = [1, 2, 3, 4]
  const categoryLabels = {
    math: 'Math',
    science: 'Science',
    history: 'History',
    english: 'English'
  }
  const categoryColors = {
    math: 'bg-blue-600',
    science: 'bg-green-600',
    history: 'bg-yellow-600',
    english: 'bg-purple-600'
  }

  const handleExport = () => {
    const csvRows = ['Student ID,Student Name,Math Class,Math Period,Science Class,Science Period,History Class,History Period,English Class,English Period']
    
    students.forEach(student => {
      const schedule = assignments[student.id] || {}
      const row = [
        student.id,
        student.name,
        schedule.math?.class || 'Not Assigned',
        schedule.math?.period || '',
        schedule.science?.class || 'Not Assigned',
        schedule.science?.period || '',
        schedule.history?.class || 'Not Assigned',
        schedule.history?.period || '',
        schedule.english?.class || 'Not Assigned',
        schedule.english?.period || ''
      ]
      csvRows.push(row.join(','))
    })

    const csvContent = csvRows.join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'schedules.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="bg-rh-dark-gray rounded-lg p-6 border border-gray-800">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Schedule Results</h2>
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-rh-green hover:bg-[#00B304] text-black font-semibold rounded-lg transition-colors"
        >
          Export CSV
        </button>
      </div>

      <div className="flex gap-2 mb-6 border-b border-gray-700">
        <button
          onClick={() => setViewMode('statistics')}
          className={`px-4 py-2 font-medium transition-colors ${
            viewMode === 'statistics'
              ? 'text-rh-green border-b-2 border-rh-green'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Statistics
        </button>
        <button
          onClick={() => setViewMode('teachers')}
          className={`px-4 py-2 font-medium transition-colors ${
            viewMode === 'teachers'
              ? 'text-rh-green border-b-2 border-rh-green'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Teachers
        </button>
        <button
          onClick={() => setViewMode('schedules')}
          className={`px-4 py-2 font-medium transition-colors ${
            viewMode === 'schedules'
              ? 'text-rh-green border-b-2 border-rh-green'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Individual Schedules
        </button>
      </div>

      {viewMode === 'statistics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black rounded-lg p-4 border border-gray-700">
              <div className="text-sm text-gray-400 mb-1">Total Students</div>
              <div className="text-3xl font-bold">{stats.totalStudents}</div>
            </div>
            <div className="bg-black rounded-lg p-4 border border-gray-700">
              <div className="text-sm text-gray-400 mb-1">Avg Classes/Student</div>
              <div className="text-3xl font-bold">{stats.averageClassesPerStudent}</div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Preference Fulfillment</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-black rounded-lg p-3 border border-gray-700">
                <div className="text-xs text-gray-400 mb-1">1st Choice</div>
                <div className="text-2xl font-bold text-rh-green">{stats.totalFirstChoice}</div>
              </div>
              <div className="bg-black rounded-lg p-3 border border-gray-700">
                <div className="text-xs text-gray-400 mb-1">2nd Choice</div>
                <div className="text-2xl font-bold text-yellow-500">{stats.totalSecondChoice}</div>
              </div>
              <div className="bg-black rounded-lg p-3 border border-gray-700">
                <div className="text-xs text-gray-400 mb-1">3rd Choice</div>
                <div className="text-2xl font-bold text-orange-500">{stats.totalThirdChoice}</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Students by Class Count</h3>
            <div className="grid grid-cols-5 gap-2">
              <div className="bg-black rounded-lg p-3 border border-gray-700 text-center">
                <div className="text-xs text-gray-400 mb-1">4 Classes</div>
                <div className="text-xl font-bold text-rh-green">{stats.studentsWithAll4}</div>
              </div>
              <div className="bg-black rounded-lg p-3 border border-gray-700 text-center">
                <div className="text-xs text-gray-400 mb-1">3 Classes</div>
                <div className="text-xl font-bold text-blue-400">{stats.studentsWith3}</div>
              </div>
              <div className="bg-black rounded-lg p-3 border border-gray-700 text-center">
                <div className="text-xs text-gray-400 mb-1">2 Classes</div>
                <div className="text-xl font-bold text-yellow-500">{stats.studentsWith2}</div>
              </div>
              <div className="bg-black rounded-lg p-3 border border-gray-700 text-center">
                <div className="text-xs text-gray-400 mb-1">1 Class</div>
                <div className="text-xl font-bold text-orange-500">{stats.studentsWith1}</div>
              </div>
              <div className="bg-black rounded-lg p-3 border border-gray-700 text-center">
                <div className="text-xs text-gray-400 mb-1">0 Classes</div>
                <div className="text-xl font-bold text-red-500">{stats.studentsWith0}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'teachers' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold mb-3">Teacher Workload</h3>
          <p className="text-sm text-gray-400 mb-4">
            Total students assigned to each teacher across all their classes and periods.
          </p>
          
          {stats.teacherStats && stats.teacherStats.length > 0 ? (
            <div className="space-y-3">
              {stats.teacherStats.map(teacher => (
                <div 
                  key={teacher.id} 
                  className="bg-black rounded-lg p-4 border border-gray-700"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-semibold text-lg">{teacher.name}</div>
                      <div className={`inline-block px-2 py-0.5 rounded text-xs mt-1 ${categoryColors[teacher.category]}`}>
                        {categoryLabels[teacher.category]}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-rh-green">{teacher.totalStudents}</div>
                      <div className="text-xs text-gray-400">total students</div>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-gray-700">
                    <div className="text-xs text-gray-400 mb-2">Classes Teaching:</div>
                    <div className="flex flex-wrap gap-1">
                      {teacher.classesTaught.map((cls, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-gray-800 rounded text-xs"
                        >
                          {cls}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-700">
                    <div className="text-xs text-gray-400 mb-2">Students by Period:</div>
                    <div className="grid grid-cols-4 gap-2">
                      {PERIODS.map(period => (
                        <div key={period} className="text-center">
                          <div className="text-xs text-gray-500">P{period}</div>
                          <div className="font-semibold">
                            {teacher.periodBreakdown[period] || 0}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-gray-500 text-center py-8">
              No teacher assignments to display
            </div>
          )}
        </div>
      )}

      {viewMode === 'schedules' && (
        <div className="space-y-4">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Select Student
            </label>
            <select
              value={selectedStudent || ''}
              onChange={(e) => setSelectedStudent(e.target.value ? parseInt(e.target.value) : null)}
              className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:outline-none focus:border-rh-green text-white"
            >
              <option value="">Select a student...</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} (ID: {student.id})
                </option>
              ))}
            </select>
          </div>

          {selectedStudent && (
            <div className="bg-black rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-4">
                Schedule for {students.find(s => s.id === selectedStudent)?.name}
              </h3>
              
              <div className="grid grid-cols-4 gap-4">
                {PERIODS.map(period => {
                  const periodAssignments = []
                  Object.keys(categoryLabels).forEach(category => {
                    const assignment = assignments[selectedStudent]?.[category]
                    if (assignment?.period === period) {
                      periodAssignments.push({
                        category,
                        ...assignment
                      })
                    }
                  })

                  return (
                    <div key={period} className="border border-gray-700 rounded-lg p-4">
                      <div className="font-semibold mb-3 text-rh-green">Period {period}</div>
                      {periodAssignments.length > 0 ? (
                        periodAssignments.map((assignment, idx) => (
                          <div key={idx} className="mb-2">
                            <div className="text-sm text-gray-400">{categoryLabels[assignment.category]}</div>
                            <div className="font-medium">{assignment.class}</div>
                            <div className="text-xs text-gray-500">
                              {assignment.preferenceRank === 1 && '⭐ 1st Choice'}
                              {assignment.preferenceRank === 2 && '⭐ 2nd Choice'}
                              {assignment.preferenceRank === 3 && '⭐ 3rd Choice'}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-gray-500 text-sm">No class assigned</div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ScheduleResults

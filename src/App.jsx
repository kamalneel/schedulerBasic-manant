import { useState } from 'react'
import StudentInputForm from './components/StudentInputForm'
import ScheduleResults from './components/ScheduleResults'
import StudentList from './components/StudentList'
import { generateSchedules } from './utils/scheduler'
import { generateSampleStudents } from './utils/sampleData'

function App() {
  const [students, setStudents] = useState([])
  const [schedules, setSchedules] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleAddStudent = (studentData) => {
    const newStudent = {
      id: students.length + 1,
      name: studentData.name || `Student ${students.length + 1}`,
      preferences: studentData.preferences
    }
    setStudents([...students, newStudent])
  }

  const handleLoadSampleData = (count = 20) => {
    const sampleStudents = generateSampleStudents(count)
    setStudents(sampleStudents)
    setSchedules(null)
  }

  const handleGenerateSchedules = () => {
    if (students.length === 0) {
      alert('Please add at least one student before generating schedules.')
      return
    }
    setIsGenerating(true)
    // Small delay to show loading state
    setTimeout(() => {
      const result = generateSchedules(students)
      setSchedules(result)
      setIsGenerating(false)
    }, 100)
  }

  const handleReset = () => {
    setStudents([])
    setSchedules(null)
  }

  return (
    <div className="min-h-screen bg-rh-dark text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Basic Scheduler</h1>
          <p className="text-gray-400">High School Course Scheduling System</p>
        </header>

        {/* Quick Test Section */}
        <div className="mb-8 bg-rh-dark-gray rounded-lg p-6 border border-gray-800">
          <h2 className="text-xl font-semibold mb-4">Quick Test with Sample Data</h2>
          <p className="text-gray-400 mb-4">Load pre-generated sample students to quickly test the scheduling system.</p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleLoadSampleData(10)}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              Load 10 Students
            </button>
            <button
              onClick={() => handleLoadSampleData(20)}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              Load 20 Students
            </button>
            <button
              onClick={() => handleLoadSampleData(50)}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
            >
              Load 50 Students
            </button>
            <button
              onClick={() => handleLoadSampleData(100)}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
            >
              Load 100 Students
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <StudentInputForm 
              onAddStudent={handleAddStudent}
              currentCount={students.length}
            />
            
            {students.length > 0 && (
              <div className="mt-6 bg-rh-dark-gray rounded-lg p-6 border border-gray-800">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold">Students ({students.length})</h2>
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    Reset All
                  </button>
                </div>
                
                <div className="mb-4">
                  <button
                    onClick={handleGenerateSchedules}
                    disabled={isGenerating || students.length === 0}
                    className="w-full py-4 bg-rh-green hover:bg-[#00B304] disabled:bg-gray-600 disabled:cursor-not-allowed text-black text-lg font-bold rounded-lg transition-colors"
                  >
                    {isGenerating ? 'Generating Schedules...' : '🗓️ Generate Schedules Now'}
                  </button>
                </div>

                <StudentList students={students} />
              </div>
            )}
          </div>

          <div>
            {schedules && (
              <ScheduleResults schedules={schedules} students={students} />
            )}
            {!schedules && students.length > 0 && (
              <div className="bg-rh-dark-gray rounded-lg p-8 border border-gray-800 text-center text-gray-400">
                <p className="text-lg">👆 Click "Generate Schedules Now" to create student schedules</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

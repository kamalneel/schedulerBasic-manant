import { useState } from 'react'
import QuickAddForm from './components/QuickAddForm'
import StickyBoard from './components/StickyBoard'
import ClassroomBoard from './components/ClassroomBoard'
import { generateSchedules } from './utils/scheduler'
import { generateSampleStudents } from './utils/sampleData'

function App() {
  const [students, setStudents] = useState([])
  const [schedules, setSchedules] = useState(null)
  const [isScheduling, setIsScheduling] = useState(false)
  const [showTransition, setShowTransition] = useState(false)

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
      return
    }
    
    setIsScheduling(true)
    setShowTransition(true)
    
    // Delay for visual effect
    setTimeout(() => {
      const result = generateSchedules(students)
      setSchedules(result)
      setIsScheduling(false)
      
      // Keep transition state for animation
      setTimeout(() => {
        setShowTransition(false)
      }, 500)
    }, 800)
  }

  const handleReset = () => {
    setShowTransition(true)
    setTimeout(() => {
      setSchedules(null)
      setShowTransition(false)
    }, 300)
  }

  const handleFullReset = () => {
    setStudents([])
    setSchedules(null)
  }

  return (
    <div className="app-container">
      {/* Background texture */}
      <div className="bg-texture" />
      
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <span className="logo-icon">✨</span>
            <div>
              <h1 className="app-title">Sticky<span>Scheduler</span></h1>
              <p className="app-subtitle">Organize students like sticky notes on a board</p>
            </div>
          </div>
          
          {students.length > 0 && (
            <button onClick={handleFullReset} className="clear-all-btn">
              🗑️ Clear All
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className={`main-layout ${schedules ? 'has-results' : ''}`}>
          
          {/* Left side: Input Form */}
          <aside className={`sidebar ${schedules ? 'collapsed' : ''}`}>
            <QuickAddForm 
              onAddStudent={handleAddStudent}
              currentCount={students.length}
              onLoadSample={handleLoadSampleData}
            />
          </aside>

          {/* Right side: Board View */}
          <section className={`board-section ${showTransition ? 'transitioning' : ''}`}>
            {!schedules ? (
              <StickyBoard 
                students={students}
                onSchedule={handleGenerateSchedules}
                isScheduling={isScheduling}
              />
            ) : (
              <ClassroomBoard 
                schedules={schedules}
                students={students}
                onReset={handleReset}
              />
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default App

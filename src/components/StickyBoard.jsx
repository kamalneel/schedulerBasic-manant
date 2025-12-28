import { useState } from 'react'
import StickyNote from './StickyNote'
import { CATEGORY_ICONS, CATEGORY_LABELS } from '../utils/colors'

function StickyBoard({ students, onSchedule, isScheduling }) {
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [viewMode, setViewMode] = useState('all') // 'all' or a specific category
  
  const categories = ['math', 'science', 'history', 'english']
  
  // Generate scattered positions for each note
  const getScatterPosition = (studentId, categoryIdx) => {
    const seed = studentId * 17 + categoryIdx * 31
    return {
      x: (seed % 100),
      y: ((seed * 7) % 100),
    }
  }

  const renderStudentNotes = () => {
    if (viewMode === 'all') {
      // Show one note per student (overview)
      return (
        <div className="sticky-grid">
          {students.map((student, idx) => (
            <div 
              key={student.id}
              className="sticky-grid-item"
              style={{ '--index': idx }}
            >
              <StickyNote
                student={student}
                animated={true}
                delay={idx * 30}
                onClick={() => setSelectedStudent(
                  selectedStudent === student.id ? null : student.id
                )}
              />
            </div>
          ))}
        </div>
      )
    } else {
      // Show notes for a specific category
      return (
        <div className="sticky-grid">
          {students.map((student, idx) => (
            <div 
              key={student.id}
              className="sticky-grid-item"
              style={{ '--index': idx }}
            >
              <StickyNote
                student={student}
                category={viewMode}
                animated={true}
                delay={idx * 30}
              />
            </div>
          ))}
        </div>
      )
    }
  }

  return (
    <div className="sticky-board">
      {/* Board Header */}
      <div className="board-header">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-slate-100">
            📋 Student Preferences
          </h2>
          <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-400 font-medium text-sm">
            {students.length} student{students.length !== 1 ? 's' : ''}
          </span>
        </div>
        
        {/* Category Filter Tabs */}
        <div className="flex gap-2 mt-4 flex-wrap">
          <button
            onClick={() => setViewMode('all')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'all'
                ? 'bg-cyan-500 text-slate-900 shadow-md shadow-cyan-500/30'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 hover:text-slate-100'
            }`}
          >
            👥 All Students
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setViewMode(cat)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                viewMode === cat
                  ? 'bg-cyan-500 text-slate-900 shadow-md shadow-cyan-500/30'
                  : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 hover:text-slate-100'
              }`}
            >
              {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Notes Area */}
      <div className="board-notes-area">
        {students.length === 0 ? (
          <div className="empty-board">
            <div className="empty-note">
              <div className="text-6xl mb-4">📝</div>
              <div className="text-lg text-slate-800 font-medium">No students yet!</div>
              <div className="text-sm text-slate-600 mt-2">
                Add students using the form or load sample data
              </div>
            </div>
          </div>
        ) : (
          renderStudentNotes()
        )}
      </div>

      {/* Selected Student Detail */}
      {selectedStudent && viewMode === 'all' && (
        <div className="student-detail-overlay" onClick={() => setSelectedStudent(null)}>
          <div className="student-detail-modal" onClick={e => e.stopPropagation()}>
            <button 
              className="close-btn"
              onClick={() => setSelectedStudent(null)}
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-slate-100 mb-4">
              {students.find(s => s.id === selectedStudent)?.name}'s Choices
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {categories.map(cat => (
                <StickyNote
                  key={cat}
                  student={students.find(s => s.id === selectedStudent)}
                  category={cat}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Schedule Button */}
      {students.length > 0 && (
        <div className="board-footer">
          <button
            onClick={onSchedule}
            disabled={isScheduling}
            className="schedule-btn"
          >
            {isScheduling ? (
              <>
                <span className="animate-spin">⏳</span>
                Organizing...
              </>
            ) : (
              <>
                ✨ Organize into Classrooms
              </>
            )}
          </button>
          <p className="text-slate-400 text-sm mt-2">
            Click to assign students to classrooms based on their preferences
          </p>
        </div>
      )}
    </div>
  )
}

export default StickyBoard


import { useState, useMemo } from 'react'
import StickyNote from './StickyNote'
import { CATEGORY_ICONS, CATEGORY_LABELS, getStudentColor } from '../utils/colors'
import { PERIODS, TEACHERS, SUBJECT_CATEGORIES } from '../data/subjects'

function ClassroomBoard({ schedules, students, onReset }) {
  const [viewMode, setViewMode] = useState('byTeacher') // 'byTeacher', 'byPeriod', 'bySubject', 'byStudent'
  const [selectedPeriod, setSelectedPeriod] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState(null)
  
  const { assignments, stats } = schedules
  const categories = ['math', 'science', 'history', 'english']

  // Organize data by period -> category -> class -> students
  const organizedData = useMemo(() => {
    const byPeriod = {}
    PERIODS.forEach(period => {
      byPeriod[period] = {
        math: {},
        science: {},
        history: {},
        english: {}
      }
    })

    students.forEach(student => {
      const studentAssignments = assignments[student.id] || {}
      Object.entries(studentAssignments).forEach(([category, assignment]) => {
        if (assignment && assignment.period && assignment.class) {
          const { period, class: className, preferenceRank } = assignment
          if (!byPeriod[period][category][className]) {
            byPeriod[period][category][className] = []
          }
          byPeriod[period][category][className].push({
            student,
            preferenceRank
          })
        }
      })
    })

    return byPeriod
  }, [students, assignments])

  // Get all unique classes by category
  const classesByCategory = useMemo(() => {
    const result = {}
    categories.forEach(cat => {
      result[cat] = new Set()
    })
    
    students.forEach(student => {
      const studentAssignments = assignments[student.id] || {}
      Object.entries(studentAssignments).forEach(([category, assignment]) => {
        if (assignment?.class) {
          result[category].add(assignment.class)
        }
      })
    })
    
    return result
  }, [students, assignments])

  const renderPeriodView = () => (
    <div className="classroom-periods">
      {PERIODS.map((period, periodIdx) => (
        <div key={period} className="period-column" style={{ '--period-delay': periodIdx * 100 }}>
          <div className="period-header">
            <span className="period-number">Period {period}</span>
          </div>
          
          <div className="period-content">
            {categories.map(category => {
              const classes = organizedData[period][category]
              const hasClasses = Object.keys(classes).length > 0
              
              if (!hasClasses) return null
              
              return (
                <div key={category} className="category-section">
                  <div className="category-header">
                    <span>{CATEGORY_ICONS[category]}</span>
                    <span>{CATEGORY_LABELS[category]}</span>
                  </div>
                  
                  {Object.entries(classes).map(([className, studentsList]) => (
                    <div key={className} className="classroom-card">
                      <div className="classroom-name">{className}</div>
                      <div className="classroom-count">{studentsList.length} students</div>
                      <div className="classroom-students">
                        {studentsList.map(({ student, preferenceRank }, idx) => (
                          <StickyNote
                            key={student.id}
                            student={student}
                            preference={className}
                            preferenceRank={preferenceRank}
                            compact={true}
                            animated={true}
                            delay={periodIdx * 100 + idx * 20}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )

  const renderSubjectView = () => (
    <div className="classroom-subjects">
      {categories.map((category, catIdx) => {
        const allClasses = {}
        
        // Gather all classes for this category across all periods
        PERIODS.forEach(period => {
          Object.entries(organizedData[period][category]).forEach(([className, studentsList]) => {
            if (!allClasses[className]) {
              allClasses[className] = {}
            }
            allClasses[className][period] = studentsList
          })
        })

        if (Object.keys(allClasses).length === 0) return null

        return (
          <div key={category} className="subject-section" style={{ '--cat-delay': catIdx * 100 }}>
            <div className="subject-header">
              <span className="text-2xl">{CATEGORY_ICONS[category]}</span>
              <span className="text-xl font-bold">{CATEGORY_LABELS[category]}</span>
            </div>
            
            <div className="subject-classes">
              {Object.entries(allClasses).map(([className, periodData]) => (
                <div key={className} className="subject-class-card">
                  <div className="class-title">{className}</div>
                  <div className="class-periods">
                    {PERIODS.map(period => {
                      const studentsList = periodData[period] || []
                      return (
                        <div key={period} className="class-period-slot">
                          <div className="period-label">P{period}</div>
                          <div className="period-students">
                            {studentsList.length > 0 ? (
                              studentsList.map(({ student, preferenceRank }) => (
                                <StickyNote
                                  key={student.id}
                                  student={student}
                                  preferenceRank={preferenceRank}
                                  compact={true}
                                  animated={true}
                                  delay={catIdx * 50}
                                />
                              ))
                            ) : (
                              <div className="no-students">—</div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )

  const renderStudentView = () => (
    <div className="student-schedules">
      {students.map((student, idx) => {
        const studentAssignments = assignments[student.id] || {}
        const color = getStudentColor(student.id)
        const assignedCount = Object.keys(studentAssignments).length
        
        return (
          <div 
            key={student.id} 
            className="student-schedule-card"
            style={{ 
              '--student-color': color.bg,
              '--student-border': color.border,
              '--student-text': color.text,
              '--student-delay': idx * 30
            }}
          >
            <div className="student-header">
              <span className="student-name">{student.name}</span>
              <span className="student-classes-count">
                {assignedCount}/4 classes
              </span>
            </div>
            
            <div className="student-periods">
              {PERIODS.map(period => {
                // Find what class is in this period
                const periodClass = Object.entries(studentAssignments).find(
                  ([_, assignment]) => assignment.period === period
                )
                
                return (
                  <div key={period} className="student-period">
                    <div className="period-num">P{period}</div>
                    {periodClass ? (
                      <div className="period-class">
                        <span className="class-icon">{CATEGORY_ICONS[periodClass[0]]}</span>
                        <span className="class-name">{periodClass[1].class}</span>
                        <span className="pref-stars">
                          {'★'.repeat(4 - periodClass[1].preferenceRank)}
                        </span>
                      </div>
                    ) : (
                      <div className="period-empty">Free Period</div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )

  // Build teacher data: which teacher teaches what in which period
  const teacherData = useMemo(() => {
    const data = []
    
    // Get all active courses (courses that actually have students)
    const activeCourses = new Set()
    students.forEach(student => {
      const studentAssignments = assignments[student.id] || {}
      Object.values(studentAssignments).forEach(assignment => {
        if (assignment?.class) {
          activeCourses.add(assignment.class)
        }
      })
    })
    
    // For each category, find teachers who teach active courses
    Object.keys(TEACHERS).forEach(category => {
      TEACHERS[category].forEach(teacher => {
        // Find which of this teacher's subjects are active
        const activeSubjects = teacher.subjects.filter(subj => activeCourses.has(subj))
        
        if (activeSubjects.length === 0) return
        
        // Build period schedule for this teacher
        const periodSchedule = {}
        PERIODS.forEach(period => {
          periodSchedule[period] = []
        })
        
        // Find all students in this teacher's classes
        activeSubjects.forEach(subject => {
          students.forEach(student => {
            const studentAssignments = assignments[student.id] || {}
            Object.entries(studentAssignments).forEach(([cat, assignment]) => {
              if (cat === category && assignment.class === subject) {
                if (!periodSchedule[assignment.period].find(s => s.class === subject)) {
                  periodSchedule[assignment.period].push({
                    class: subject,
                    students: []
                  })
                }
                const classEntry = periodSchedule[assignment.period].find(s => s.class === subject)
                classEntry.students.push({
                  student,
                  preferenceRank: assignment.preferenceRank
                })
              }
            })
          })
        })
        
        // Count total students
        let totalStudents = 0
        let totalPeriods = 0
        Object.values(periodSchedule).forEach(classes => {
          classes.forEach(c => {
            totalStudents += c.students.length
            totalPeriods++
          })
        })
        
        if (totalStudents > 0) {
          data.push({
            teacher,
            category,
            activeSubjects,
            periodSchedule,
            totalStudents,
            totalPeriods
          })
        }
      })
    })
    
    // Sort by total students (most active teachers first)
    data.sort((a, b) => b.totalStudents - a.totalStudents)
    
    return data
  }, [students, assignments])

  const renderTeacherView = () => (
    <div className="teacher-schedules">
      {teacherData.map((data, idx) => (
        <div 
          key={data.teacher.id} 
          className="teacher-card"
          style={{ '--teacher-delay': idx * 100 }}
        >
          <div className="teacher-header">
            <div className="teacher-info">
              <span className="teacher-icon">{CATEGORY_ICONS[data.category]}</span>
              <div>
                <div className="teacher-name">{data.teacher.name}</div>
                <div className="teacher-dept">{CATEGORY_LABELS[data.category]}</div>
              </div>
            </div>
            <div className="teacher-stats">
              <span className="teacher-stat">{data.totalStudents} students</span>
              <span className="teacher-stat">{data.totalPeriods} sections</span>
            </div>
          </div>
          
          <div className="teacher-periods">
            {PERIODS.map(period => {
              const classes = data.periodSchedule[period]
              
              return (
                <div key={period} className="teacher-period">
                  <div className="teacher-period-header">
                    <span className="period-badge">P{period}</span>
                    {classes.length === 0 && <span className="period-free">Free</span>}
                  </div>
                  
                  {classes.map(classInfo => (
                    <div key={classInfo.class} className="teacher-class">
                      <div className="teacher-class-name">{classInfo.class}</div>
                      <div className="teacher-class-count">{classInfo.students.length} students</div>
                      <div className="teacher-class-students">
                        {classInfo.students.map(({ student, preferenceRank }) => (
                          <StickyNote
                            key={student.id}
                            student={student}
                            preferenceRank={preferenceRank}
                            compact={true}
                            animated={true}
                            delay={idx * 50}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      ))}
      
      {teacherData.length === 0 && (
        <div className="no-teachers">
          <p>No teachers assigned yet.</p>
        </div>
      )}
    </div>
  )

  return (
    <div className="classroom-board">
      {/* Board Header */}
      <div className="board-header organized">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-100">
              🏫 Classroom Assignments
            </h2>
            <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-emerald-400 font-medium text-sm">
              Organized!
            </span>
          </div>
          
          <button
            onClick={onReset}
            className="reset-btn"
          >
            🔄 Start Over
          </button>
        </div>

        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-value">{stats.totalStudents}</span>
            <span className="stat-label">Students</span>
          </div>
          <div className="stat-item highlight">
            <span className="stat-value">{stats.studentsWithAll4}</span>
            <span className="stat-label">Full Schedule</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.totalFirstChoice}</span>
            <span className="stat-label">1st Choices ⭐</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.totalSecondChoice}</span>
            <span className="stat-label">2nd Choices</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.totalThirdChoice}</span>
            <span className="stat-label">3rd Choices</span>
          </div>
        </div>
        
        {/* View Mode Tabs */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setViewMode('byTeacher')}
            className={`view-tab ${viewMode === 'byTeacher' ? 'active' : ''}`}
          >
            👩‍🏫 By Teacher
          </button>
          <button
            onClick={() => setViewMode('byPeriod')}
            className={`view-tab ${viewMode === 'byPeriod' ? 'active' : ''}`}
          >
            🕐 By Period
          </button>
          <button
            onClick={() => setViewMode('bySubject')}
            className={`view-tab ${viewMode === 'bySubject' ? 'active' : ''}`}
          >
            📚 By Subject
          </button>
          <button
            onClick={() => setViewMode('byStudent')}
            className={`view-tab ${viewMode === 'byStudent' ? 'active' : ''}`}
          >
            👤 By Student
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="board-content">
        {viewMode === 'byTeacher' && renderTeacherView()}
        {viewMode === 'byPeriod' && renderPeriodView()}
        {viewMode === 'bySubject' && renderSubjectView()}
        {viewMode === 'byStudent' && renderStudentView()}
      </div>
    </div>
  )
}

export default ClassroomBoard


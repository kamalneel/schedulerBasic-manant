import { SUBJECT_CATEGORIES, PERIODS, MAX_CLASS_SIZE, TEACHERS } from '../data/subjects'

/**
 * Generate schedules for all students
 * This algorithm:
 * 1. Tries to assign students to their top preferences first
 * 2. Avoids period conflicts
 * 3. Respects class capacity limits
 */
export function generateSchedules(students) {
  // Initialize class offerings - each subject offered in multiple periods
  const classOfferings = initializeClassOfferings()
  
  // Track assignments: { studentId: { subject: { class, period } } }
  const assignments = {}
  students.forEach(student => {
    assignments[student.id] = {}
  })

  // Track class enrollments: { className: { period: [studentIds] } }
  const enrollments = {}
  Object.keys(SUBJECT_CATEGORIES).forEach(category => {
    SUBJECT_CATEGORIES[category].forEach(className => {
      enrollments[className] = {}
      PERIODS.forEach(period => {
        enrollments[className][period] = []
      })
    })
  })

  // Process students in order, trying to give priority to earlier students
  // (in a real system, you might randomize or use other criteria)
  students.forEach(student => {
    const studentSchedule = {}

    // Process each category
    Object.keys(SUBJECT_CATEGORIES).forEach(category => {
      const prefs = student.preferences[category] || []
      
      // Try preferences in order (1st, 2nd, 3rd)
      for (let rank = 0; rank < prefs.length; rank++) {
        const className = prefs[rank]
        if (!className) continue

        // Try to find a period that doesn't conflict
        const assignedPeriod = findAvailablePeriod(
          className,
          studentSchedule,
          enrollments,
          MAX_CLASS_SIZE
        )

        if (assignedPeriod) {
          studentSchedule[category] = {
            class: className,
            period: assignedPeriod,
            preferenceRank: rank + 1
          }
          enrollments[className][assignedPeriod].push(student.id)
          break // Found a spot, move to next category
        }
      }
    })

    assignments[student.id] = studentSchedule
  })

  // Calculate statistics
  const stats = calculateStatistics(students, assignments, enrollments)

  return {
    assignments,
    enrollments,
    stats
  }
}

/**
 * Initialize class offerings - each class available in all 4 periods
 */
function initializeClassOfferings() {
  const offerings = {}
  Object.keys(SUBJECT_CATEGORIES).forEach(category => {
    offerings[category] = {}
    SUBJECT_CATEGORIES[category].forEach(className => {
      offerings[category][className] = PERIODS
    })
  })
  return offerings
}

/**
 * Find an available period for a class that doesn't conflict with student's existing schedule
 */
function findAvailablePeriod(className, studentSchedule, enrollments, maxSize) {
  // Get periods where this class is offered (all periods for now)
  const availablePeriods = [...PERIODS]
  
  // Filter out periods that conflict with already assigned classes
  const nonConflictPeriods = availablePeriods.filter(period => {
    // Check if this period is already taken by another class
    const hasConflict = Object.values(studentSchedule).some(
      assignment => assignment.period === period
    )
    return !hasConflict
  })

  // Sort periods by current enrollment (prefer less full classes for better distribution)
  nonConflictPeriods.sort((a, b) => {
    const enrollmentA = enrollments[className][a]?.length || 0
    const enrollmentB = enrollments[className][b]?.length || 0
    
    // Prefer periods with fewer students, but both must be under max
    if (enrollmentA >= maxSize && enrollmentB < maxSize) return 1
    if (enrollmentB >= maxSize && enrollmentA < maxSize) return -1
    return enrollmentA - enrollmentB
  })

  // Return first available period that's under capacity
  for (const period of nonConflictPeriods) {
    const currentEnrollment = enrollments[className][period]?.length || 0
    if (currentEnrollment < maxSize) {
      return period
    }
  }

  // If all periods are full, we could still assign (over capacity)
  // Or return null to indicate no assignment possible
  return nonConflictPeriods.length > 0 ? nonConflictPeriods[0] : null
}

/**
 * Calculate statistics about the schedule
 */
function calculateStatistics(students, assignments, enrollments) {
  let totalAssigned = 0
  let totalFirstChoice = 0
  let totalSecondChoice = 0
  let totalThirdChoice = 0
  let studentsWithAll4 = 0
  let studentsWith3 = 0
  let studentsWith2 = 0
  let studentsWith1 = 0
  let studentsWith0 = 0

  const categoryCounts = {
    math: 0,
    science: 0,
    history: 0,
    english: 0
  }

  students.forEach(student => {
    const schedule = assignments[student.id] || {}
    const assignedCount = Object.keys(schedule).length
    totalAssigned += assignedCount

    // Count preference ranks and categories
    Object.entries(schedule).forEach(([category, assignment]) => {
      if (assignment.preferenceRank === 1) totalFirstChoice++
      if (assignment.preferenceRank === 2) totalSecondChoice++
      if (assignment.preferenceRank === 3) totalThirdChoice++
      
      // Count by category
      if (categoryCounts.hasOwnProperty(category)) {
        categoryCounts[category]++
      }
    })

    // Count students by number of classes assigned
    if (assignedCount === 4) studentsWithAll4++
    else if (assignedCount === 3) studentsWith3++
    else if (assignedCount === 2) studentsWith2++
    else if (assignedCount === 1) studentsWith1++
    else studentsWith0++
  })

  // Calculate class size statistics
  const classSizeStats = {}
  Object.keys(enrollments).forEach(className => {
    PERIODS.forEach(period => {
      const size = enrollments[className][period]?.length || 0
      if (size > 0) {
        const key = `${className} - Period ${period}`
        classSizeStats[key] = size
      }
    })
  })

  // Calculate teacher statistics
  const teacherStats = calculateTeacherStats(enrollments)

  return {
    totalStudents: students.length,
    totalAssigned,
    totalFirstChoice,
    totalSecondChoice,
    totalThirdChoice,
    studentsWithAll4,
    studentsWith3,
    studentsWith2,
    studentsWith1,
    studentsWith0,
    categoryCounts,
    classSizeStats,
    teacherStats,
    averageClassesPerStudent: students.length > 0 ? (totalAssigned / students.length).toFixed(2) : '0.00'
  }
}

/**
 * Find the teacher for a given class
 */
function findTeacherForClass(className) {
  for (const category of Object.keys(TEACHERS)) {
    for (const teacher of TEACHERS[category]) {
      if (teacher.subjects.includes(className)) {
        return teacher
      }
    }
  }
  return null
}

/**
 * Calculate teacher workload statistics
 */
function calculateTeacherStats(enrollments) {
  const teacherWorkload = {}
  
  // Initialize all teachers with 0 students
  Object.keys(TEACHERS).forEach(category => {
    TEACHERS[category].forEach(teacher => {
      teacherWorkload[teacher.id] = {
        id: teacher.id,
        name: teacher.name,
        category,
        subjects: teacher.subjects,
        totalStudents: 0,
        classesTaught: [],
        periodBreakdown: {}
      }
    })
  })

  // Calculate workload based on enrollments
  Object.keys(enrollments).forEach(className => {
    const teacher = findTeacherForClass(className)
    if (!teacher) return

    PERIODS.forEach(period => {
      const studentCount = enrollments[className][period]?.length || 0
      if (studentCount > 0) {
        teacherWorkload[teacher.id].totalStudents += studentCount
        
        const classKey = `${className} (Period ${period})`
        if (!teacherWorkload[teacher.id].classesTaught.includes(classKey)) {
          teacherWorkload[teacher.id].classesTaught.push(classKey)
        }
        
        if (!teacherWorkload[teacher.id].periodBreakdown[period]) {
          teacherWorkload[teacher.id].periodBreakdown[period] = 0
        }
        teacherWorkload[teacher.id].periodBreakdown[period] += studentCount
      }
    })
  })

  // Convert to array and sort by total students
  return Object.values(teacherWorkload)
    .filter(t => t.totalStudents > 0)
    .sort((a, b) => b.totalStudents - a.totalStudents)
}

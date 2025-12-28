import { SUBJECT_CATEGORIES, PERIODS, MAX_CLASS_SIZE } from '../data/subjects'

/**
 * OPTIMIZED SCHEDULER
 * 
 * Constraints:
 * 1. Student Constraint: Each student takes exactly 4 courses (one per category)
 *    - They provide 3 ranked preferences per category
 *    - They get assigned their 1st, 2nd, or 3rd choice based on availability
 * 
 * 2. Teacher Constraint: ONE teacher per course
 *    - Each course can only have ONE section per period
 *    - A course can run in multiple periods (same teacher, different times)
 * 
 * 3. Period Constraint: A student cannot be in two classes at the same time
 * 
 * 4. Capacity Constraint: Each section has a max size (balanced distribution)
 * 
 * 5. Optimization Goal: MINIMIZE the number of distinct courses offered
 *    - Consolidate students into fewer courses when possible
 *    - Use 2nd/3rd choices strategically to reduce total courses needed
 */

export function generateSchedules(students) {
  if (students.length === 0) {
    return {
      assignments: {},
      enrollments: {},
      stats: getEmptyStats(),
      offeredCourses: {}
    }
  }

  // Step 1: Analyze demand for each course
  const demand = analyzeDemand(students)
  
  // Step 2: Select which courses to offer (minimize while covering all students)
  const offeredCourses = selectCoursesToOffer(demand, students)
  
  // Step 3: Assign students to courses and periods
  const { assignments, enrollments } = assignStudents(students, offeredCourses)
  
  // Step 4: Calculate statistics
  const stats = calculateStatistics(students, assignments, enrollments, offeredCourses)
  
  return {
    assignments,
    enrollments,
    stats,
    offeredCourses
  }
}

/**
 * Step 1: Analyze how many students want each course
 */
function analyzeDemand(students) {
  const demand = {}
  
  Object.keys(SUBJECT_CATEGORIES).forEach(category => {
    demand[category] = {}
    SUBJECT_CATEGORIES[category].forEach(course => {
      demand[category][course] = {
        first: 0,      // Students with this as 1st choice
        second: 0,     // Students with this as 2nd choice
        third: 0,      // Students with this as 3rd choice
        total: 0,      // Total students interested
        weighted: 0,   // Weighted score (1st=3, 2nd=2, 3rd=1)
        students: []   // List of student IDs interested
      }
    })
  })
  
  students.forEach(student => {
    Object.keys(SUBJECT_CATEGORIES).forEach(category => {
      const prefs = student.preferences[category] || []
      
      if (prefs[0] && demand[category][prefs[0]]) {
        demand[category][prefs[0]].first++
        demand[category][prefs[0]].total++
        demand[category][prefs[0]].weighted += 3
        demand[category][prefs[0]].students.push(student.id)
      }
      if (prefs[1] && demand[category][prefs[1]]) {
        demand[category][prefs[1]].second++
        demand[category][prefs[1]].total++
        demand[category][prefs[1]].weighted += 2
        if (!demand[category][prefs[1]].students.includes(student.id)) {
          demand[category][prefs[1]].students.push(student.id)
        }
      }
      if (prefs[2] && demand[category][prefs[2]]) {
        demand[category][prefs[2]].third++
        demand[category][prefs[2]].total++
        demand[category][prefs[2]].weighted += 1
        if (!demand[category][prefs[2]].students.includes(student.id)) {
          demand[category][prefs[2]].students.push(student.id)
        }
      }
    })
  })
  
  return demand
}

/**
 * Step 2: Select which courses to offer
 * Goal: Minimize courses while ensuring every student can be assigned
 * 
 * Strategy:
 * 1. A student is "covered" if at least one of their 3 preferences is offered
 * 2. Greedily add courses that cover the most uncovered students
 * 3. Stop when all students are covered
 */
function selectCoursesToOffer(demand, students) {
  const offered = {}
  
  Object.keys(SUBJECT_CATEGORIES).forEach(category => {
    offered[category] = []
    
    // Get all courses with any demand, sorted by weighted demand
    const coursesWithDemand = Object.entries(demand[category])
      .filter(([_, d]) => d.total > 0)
      .sort((a, b) => b[1].weighted - a[1].weighted)
    
    if (coursesWithDemand.length === 0) {
      return
    }
    
    // Track which students still need coverage
    const uncoveredStudents = new Set(students.map(s => s.id))
    
    // Greedy selection: add courses until all students are covered
    for (const [course, courseData] of coursesWithDemand) {
      if (uncoveredStudents.size === 0) {
        break
      }
      
      // Count how many uncovered students this course would cover
      const wouldCover = courseData.students.filter(sid => uncoveredStudents.has(sid))
      
      if (wouldCover.length > 0) {
        // Add this course
        offered[category].push(course)
        
        // Mark students who have this course in their preferences as covered
        students.forEach(student => {
          const prefs = student.preferences[category] || []
          if (prefs.includes(course)) {
            uncoveredStudents.delete(student.id)
          }
        })
      }
    }
    
    // Ensure at least one course per category
    if (offered[category].length === 0 && coursesWithDemand.length > 0) {
      offered[category].push(coursesWithDemand[0][0])
    }
  })
  
  return offered
}

/**
 * Step 3: Assign students to courses and periods
 * 
 * Constraints enforced:
 * - Student can only be in one class per period
 * - Each course has only one section per period (one teacher)
 * - Try to give students their highest preference that fits
 */
function assignStudents(students, offeredCourses) {
  // Initialize enrollments for offered courses only
  const enrollments = {}
  Object.keys(SUBJECT_CATEGORIES).forEach(category => {
    offeredCourses[category].forEach(course => {
      enrollments[course] = {}
      PERIODS.forEach(period => {
        enrollments[course][period] = []
      })
    })
  })
  
  // Initialize assignments
  const assignments = {}
  students.forEach(student => {
    assignments[student.id] = {}
  })
  
  // Sort students randomly to avoid bias (could also prioritize by some criteria)
  const shuffledStudents = [...students].sort(() => Math.random() - 0.5)
  
  // Assign each student
  shuffledStudents.forEach(student => {
    const studentSchedule = {}
    const usedPeriods = new Set()
    
    // Process categories in random order to avoid systematic bias
    const categories = Object.keys(SUBJECT_CATEGORIES).sort(() => Math.random() - 0.5)
    
    categories.forEach(category => {
      const prefs = student.preferences[category] || []
      let assigned = false
      
      // Try each preference in order (1st, 2nd, 3rd)
      for (let rank = 0; rank < prefs.length && !assigned; rank++) {
        const course = prefs[rank]
        
        // Skip if course is not being offered
        if (!offeredCourses[category] || !offeredCourses[category].includes(course)) {
          continue
        }
        
        // Find an available period for this course
        // Sort periods by current enrollment (prefer balanced distribution)
        const availablePeriods = PERIODS
          .filter(period => !usedPeriods.has(period))
          .sort((a, b) => {
            const enrollA = enrollments[course]?.[a]?.length || 0
            const enrollB = enrollments[course]?.[b]?.length || 0
            return enrollA - enrollB  // Prefer less-full sections
          })
        
        for (const period of availablePeriods) {
          const currentEnrollment = enrollments[course]?.[period]?.length || 0
          
          // Check capacity
          if (currentEnrollment >= MAX_CLASS_SIZE) {
            continue
          }
          
          // Assign the student!
          studentSchedule[category] = {
            class: course,
            period: period,
            preferenceRank: rank + 1
          }
          enrollments[course][period].push(student.id)
          usedPeriods.add(period)
          assigned = true
          break
        }
      }
      
      // If not assigned, student couldn't get any of their choices for this category
      // This indicates we may need to offer more courses or the problem is infeasible
    })
    
    assignments[student.id] = studentSchedule
  })
  
  return { assignments, enrollments }
}

/**
 * Calculate comprehensive statistics
 */
function calculateStatistics(students, assignments, enrollments, offeredCourses) {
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
    
    Object.entries(schedule).forEach(([category, assignment]) => {
      if (assignment.preferenceRank === 1) totalFirstChoice++
      if (assignment.preferenceRank === 2) totalSecondChoice++
      if (assignment.preferenceRank === 3) totalThirdChoice++
      
      if (categoryCounts.hasOwnProperty(category)) {
        categoryCounts[category]++
      }
    })
    
    if (assignedCount === 4) studentsWithAll4++
    else if (assignedCount === 3) studentsWith3++
    else if (assignedCount === 2) studentsWith2++
    else if (assignedCount === 1) studentsWith1++
    else studentsWith0++
  })
  
  // Count courses offered per category
  const coursesOfferedByCategory = {}
  let totalCoursesOffered = 0
  Object.keys(SUBJECT_CATEGORIES).forEach(category => {
    const count = offeredCourses[category]?.length || 0
    coursesOfferedByCategory[category] = count
    totalCoursesOffered += count
  })
  
  // Count active sections (course-period pairs with students)
  let totalActiveSections = 0
  const sectionDetails = []
  Object.keys(enrollments).forEach(course => {
    PERIODS.forEach(period => {
      const count = enrollments[course][period]?.length || 0
      if (count > 0) {
        totalActiveSections++
        sectionDetails.push({
          course,
          period,
          students: count
        })
      }
    })
  })
  
  // Calculate average class size
  const classSizes = sectionDetails.map(s => s.students)
  const avgClassSize = classSizes.length > 0 
    ? (classSizes.reduce((a, b) => a + b, 0) / classSizes.length).toFixed(1)
    : '0'
  
  return {
    totalStudents: students.length,
    totalAssigned,
    totalFirstChoice,
    totalSecondChoice,
    totalThirdChoice,
    firstChoiceRate: students.length > 0 
      ? ((totalFirstChoice / (students.length * 4)) * 100).toFixed(1) + '%'
      : '0%',
    studentsWithAll4,
    studentsWith3,
    studentsWith2,
    studentsWith1,
    studentsWith0,
    categoryCounts,
    coursesOfferedByCategory,
    totalCoursesOffered,
    totalActiveSections,
    avgClassSize,
    sectionDetails,
    averageClassesPerStudent: students.length > 0 
      ? (totalAssigned / students.length).toFixed(2) 
      : '0.00'
  }
}

function getEmptyStats() {
  return {
    totalStudents: 0,
    totalAssigned: 0,
    totalFirstChoice: 0,
    totalSecondChoice: 0,
    totalThirdChoice: 0,
    firstChoiceRate: '0%',
    studentsWithAll4: 0,
    studentsWith3: 0,
    studentsWith2: 0,
    studentsWith1: 0,
    studentsWith0: 0,
    categoryCounts: { math: 0, science: 0, history: 0, english: 0 },
    coursesOfferedByCategory: { math: 0, science: 0, history: 0, english: 0 },
    totalCoursesOffered: 0,
    totalActiveSections: 0,
    avgClassSize: '0',
    sectionDetails: [],
    averageClassesPerStudent: '0.00'
  }
}

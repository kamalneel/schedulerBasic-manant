// Available subjects for each category
export const SUBJECT_CATEGORIES = {
  math: [
    'Algebra I',
    'Algebra II',
    'Geometry',
    'Pre-Calculus',
    'Calculus',
    'Statistics'
  ],
  science: [
    'Biology',
    'Chemistry',
    'Physics',
    'Environmental Science',
    'Anatomy & Physiology',
    'AP Biology'
  ],
  history: [
    'World History',
    'US History',
    'European History',
    'Government',
    'Economics',
    'AP US History'
  ],
  english: [
    'English 9',
    'English 10',
    'American Literature',
    'British Literature',
    'Creative Writing',
    'AP English Literature'
  ]
}

// Teachers assigned to each subject category
export const TEACHERS = {
  math: [
    { id: 1, name: 'Mr. Johnson', subjects: ['Algebra I', 'Algebra II', 'Geometry'] },
    { id: 2, name: 'Ms. Chen', subjects: ['Pre-Calculus', 'Calculus', 'Statistics'] },
    { id: 3, name: 'Dr. Patel', subjects: ['Algebra I', 'Geometry', 'Pre-Calculus'] }
  ],
  science: [
    { id: 4, name: 'Ms. Rodriguez', subjects: ['Biology', 'AP Biology', 'Anatomy & Physiology'] },
    { id: 5, name: 'Mr. Williams', subjects: ['Chemistry', 'Physics'] },
    { id: 6, name: 'Dr. Kim', subjects: ['Environmental Science', 'Biology', 'Chemistry'] }
  ],
  history: [
    { id: 7, name: 'Mr. Thompson', subjects: ['World History', 'European History'] },
    { id: 8, name: 'Ms. Garcia', subjects: ['US History', 'AP US History', 'Government'] },
    { id: 9, name: 'Dr. Brown', subjects: ['Economics', 'Government', 'World History'] }
  ],
  english: [
    { id: 10, name: 'Ms. Davis', subjects: ['English 9', 'English 10', 'American Literature'] },
    { id: 11, name: 'Mr. Miller', subjects: ['British Literature', 'Creative Writing'] },
    { id: 12, name: 'Dr. Wilson', subjects: ['AP English Literature', 'American Literature', 'Creative Writing'] }
  ]
}

export const PERIODS = [1, 2, 3, 4]
export const MAX_CLASS_SIZE = 20
export const TOTAL_STUDENTS = 240
export const TOTAL_TEACHERS = 12

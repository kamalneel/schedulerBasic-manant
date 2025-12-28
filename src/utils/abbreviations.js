// Abbreviate course names for compact display on sticky notes
const ABBREVIATIONS = {
  // Math
  'Algebra I': 'Alg I',
  'Algebra II': 'Alg II',
  'Geometry': 'Geo',
  'Pre-Calculus': 'PreC',
  'Calculus': 'Calc',
  'Statistics': 'Stats',
  
  // Science
  'Biology': 'Bio',
  'Chemistry': 'Chem',
  'Physics': 'Phys',
  'Environmental Science': 'EnvSci',
  'Anatomy & Physiology': 'A&P',
  'AP Biology': 'AP Bio',
  
  // History
  'World History': 'World',
  'US History': 'USH',
  'European History': 'Euro',
  'Government': 'Gov',
  'Economics': 'Econ',
  'AP US History': 'APUSH',
  
  // English
  'English 9': 'Eng 9',
  'English 10': 'Eng 10',
  'American Literature': 'AmLit',
  'British Literature': 'BrLit',
  'Creative Writing': 'CrWr',
  'AP English Literature': 'AP Lit',
}

export function abbreviate(courseName) {
  if (!courseName) return '—'
  return ABBREVIATIONS[courseName] || courseName.substring(0, 5)
}


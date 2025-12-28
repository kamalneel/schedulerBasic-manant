// Vibrant pastel sticky note colors - each student gets one
export const STICKY_COLORS = [
  { name: 'yellow', bg: '#FFF740', border: '#E6DE00', text: '#5C4B00' },
  { name: 'pink', bg: '#FF87AB', border: '#E6607A', text: '#5C1F30' },
  { name: 'blue', bg: '#7EC8E3', border: '#5AAFCD', text: '#1A4A5C' },
  { name: 'green', bg: '#90EE90', border: '#6FCF6F', text: '#1A5C1A' },
  { name: 'orange', bg: '#FFB347', border: '#E69422', text: '#5C3D00' },
  { name: 'purple', bg: '#DDA0DD', border: '#C47AC4', text: '#4A1F4A' },
  { name: 'coral', bg: '#FF7F7F', border: '#E65C5C', text: '#5C1F1F' },
  { name: 'mint', bg: '#98FB98', border: '#6FCF6F', text: '#1A5C2A' },
  { name: 'peach', bg: '#FFDAB9', border: '#E6B87A', text: '#5C4A30' },
  { name: 'lavender', bg: '#E6E6FA', border: '#C4C4E6', text: '#3D3D5C' },
  { name: 'lemon', bg: '#FFFACD', border: '#E6E0A0', text: '#5C5400' },
  { name: 'sky', bg: '#87CEEB', border: '#5AAFCD', text: '#1A3D5C' },
  { name: 'rose', bg: '#FFB6C1', border: '#E6909A', text: '#5C2830' },
  { name: 'lime', bg: '#BFFF00', border: '#99CC00', text: '#3D5C00' },
  { name: 'aqua', bg: '#7FFFD4', border: '#5CCFAA', text: '#1A5C4A' },
  { name: 'gold', bg: '#FFD700', border: '#CCB000', text: '#5C4B00' },
  { name: 'salmon', bg: '#FFA07A', border: '#E6805A', text: '#5C2A1A' },
  { name: 'turquoise', bg: '#40E0D0', border: '#2ABFB0', text: '#1A5C54' },
  { name: 'hotpink', bg: '#FF69B4', border: '#E64A94', text: '#5C1A3D' },
  { name: 'khaki', bg: '#F0E68C', border: '#D4C96F', text: '#5C5420' },
]

// Get a color for a student based on their ID
export function getStudentColor(studentId) {
  const index = (studentId - 1) % STICKY_COLORS.length
  return STICKY_COLORS[index]
}

// Category icons for visual distinction
export const CATEGORY_ICONS = {
  math: '📐',
  science: '🔬',
  history: '📚',
  english: '✍️'
}

export const CATEGORY_LABELS = {
  math: 'Math',
  science: 'Science',
  history: 'History',
  english: 'English'
}


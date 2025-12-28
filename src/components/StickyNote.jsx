import { getStudentColor, CATEGORY_ICONS } from '../utils/colors'
import { abbreviate } from '../utils/abbreviations'

const CATEGORIES = ['math', 'science', 'history', 'english']

function StickyNote({ 
  student, 
  category = null, 
  preference = null, 
  preferenceRank = null,
  compact = false,
  rotation = 0,
  animated = false,
  delay = 0,
  onClick = null
}) {
  const color = getStudentColor(student.id)
  
  // Get a pseudo-random rotation for natural look (based on student id and category)
  const naturalRotation = rotation || ((student.id * 7 + (category ? category.charCodeAt(0) : 0)) % 11 - 5)
  
  const noteStyle = {
    '--sticky-bg': color.bg,
    '--sticky-border': color.border,
    '--sticky-text': color.text,
    '--rotation': `${naturalRotation}deg`,
    '--delay': `${delay}ms`,
  }

  if (compact) {
    // Compact version for classroom view
    return (
      <div 
        className={`sticky-note sticky-note-compact ${animated ? 'sticky-note-animated' : ''}`}
        style={noteStyle}
        onClick={onClick}
        title={`${student.name} - ${preference || 'All subjects'}`}
      >
        <div className="sticky-note-fold" />
        <div className="sticky-note-content">
          <div className="font-bold text-xs truncate">{student.name}</div>
          {preference && (
            <div className="text-[10px] opacity-80 truncate mt-0.5">
              {preference}
            </div>
          )}
          {preferenceRank && (
            <div className="text-[9px] mt-0.5">
              {'★'.repeat(4 - preferenceRank)}{'☆'.repeat(preferenceRank - 1)}
            </div>
          )}
        </div>
      </div>
    )
  }

  // Full version showing all preferences in a 4×3 grid
  return (
    <div 
      className={`sticky-note ${animated ? 'sticky-note-animated' : ''}`}
      style={noteStyle}
      onClick={onClick}
    >
      <div className="sticky-note-fold" />
      <div className="sticky-note-content">
        {/* Student name */}
        <div className="font-bold text-sm truncate mb-1">{student.name}</div>
        
        {/* Preferences grid: 4 columns × 3 rows */}
        {student.preferences && (
          <div className="preferences-grid">
            {/* Header row with category icons */}
            <div className="pref-grid-row pref-grid-header">
              {CATEGORIES.map(cat => (
                <div key={cat} className="pref-grid-cell pref-icon">
                  {CATEGORY_ICONS[cat]}
                </div>
              ))}
            </div>
            
            {/* 3 rows for 1st, 2nd, 3rd choices */}
            {[0, 1, 2].map(rank => (
              <div 
                key={rank} 
                className={`pref-grid-row ${rank === 0 ? 'pref-first-choice' : ''}`}
              >
                {CATEGORIES.map(cat => (
                  <div key={cat} className="pref-grid-cell">
                    {abbreviate(student.preferences[cat]?.[rank])}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default StickyNote

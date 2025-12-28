import { useState } from 'react'
import { SUBJECT_CATEGORIES } from '../data/subjects'
import { getStudentColor, CATEGORY_ICONS, CATEGORY_LABELS } from '../utils/colors'

function QuickAddForm({ onAddStudent, currentCount, onLoadSample }) {
  const [studentName, setStudentName] = useState('')
  const [preferences, setPreferences] = useState({
    math: ['', '', ''],
    science: ['', '', ''],
    history: ['', '', ''],
    english: ['', '', '']
  })
  const [activeCategory, setActiveCategory] = useState('math')
  
  const categories = ['math', 'science', 'history', 'english']
  const previewColor = getStudentColor(currentCount + 1)

  const handlePreferenceChange = (category, rank, value) => {
    setPreferences(prev => ({
      ...prev,
      [category]: prev[category].map((item, idx) => idx === rank ? value : item)
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const hasPreferences = Object.values(preferences).some(cat => 
      cat.some(pref => pref !== '')
    )
    
    if (!hasPreferences) {
      alert('Please select at least one course preference.')
      return
    }

    onAddStudent({
      name: studentName || `Student ${currentCount + 1}`,
      preferences: { ...preferences }
    })

    // Reset form
    setStudentName('')
    setPreferences({
      math: ['', '', ''],
      science: ['', '', ''],
      history: ['', '', ''],
      english: ['', '', '']
    })
  }

  const getCompletionStatus = (category) => {
    const filled = preferences[category].filter(p => p !== '').length
    return filled
  }

  return (
    <div className="quick-add-form">
      <div className="form-header">
        <h2 className="text-xl font-bold text-slate-100">✏️ Add New Student</h2>
        <div className="flex gap-2 mt-3">
          <button
            type="button"
            onClick={() => onLoadSample(10)}
            className="sample-btn"
          >
            Load 10
          </button>
          <button
            type="button"
            onClick={() => onLoadSample(20)}
            className="sample-btn"
          >
            Load 20
          </button>
          <button
            type="button"
            onClick={() => onLoadSample(50)}
            className="sample-btn accent"
          >
            Load 50
          </button>
        </div>
      </div>

      {/* Preview sticky note */}
      <div className="preview-section">
        <div className="preview-note" style={{ '--preview-bg': previewColor.bg, '--preview-border': previewColor.border }}>
          <div className="preview-fold" />
          <div className="preview-content">
            <div className="preview-name">
              {studentName || `Student ${currentCount + 1}`}
            </div>
            <div className="preview-status">
              {categories.map(cat => (
                <span key={cat} className={`status-dot ${getCompletionStatus(cat) > 0 ? 'filled' : ''}`}>
                  {CATEGORY_ICONS[cat]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="add-form">
        {/* Student Name */}
        <div className="name-input-wrapper">
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder={`Student ${currentCount + 1}`}
            className="name-input"
          />
        </div>

        {/* Category Tabs */}
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`cat-tab ${activeCategory === cat ? 'active' : ''} ${getCompletionStatus(cat) > 0 ? 'has-data' : ''}`}
            >
              <span className="cat-icon">{CATEGORY_ICONS[cat]}</span>
              <span className="cat-name">{CATEGORY_LABELS[cat]}</span>
              {getCompletionStatus(cat) > 0 && (
                <span className="cat-count">{getCompletionStatus(cat)}</span>
              )}
            </button>
          ))}
        </div>

        {/* Preferences for Active Category */}
        <div className="preferences-section">
          <div className="pref-header">
            <span>{CATEGORY_ICONS[activeCategory]}</span>
            <span>Choose {CATEGORY_LABELS[activeCategory]} preferences</span>
          </div>
          
          <div className="pref-selects">
            {[0, 1, 2].map((rank) => (
              <div key={rank} className="pref-row">
                <span className={`pref-rank ${rank === 0 ? 'gold' : rank === 1 ? 'silver' : 'bronze'}`}>
                  {rank === 0 ? '🥇' : rank === 1 ? '🥈' : '🥉'}
                </span>
                <select
                  value={preferences[activeCategory][rank]}
                  onChange={(e) => handlePreferenceChange(activeCategory, rank, e.target.value)}
                  className="pref-select"
                >
                  <option value="">Select {rank + 1}{rank === 0 ? 'st' : rank === 1 ? 'nd' : 'rd'} choice...</option>
                  {SUBJECT_CATEGORIES[activeCategory].map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className="submit-btn">
          📌 Pin Student to Board
        </button>
      </form>
    </div>
  )
}

export default QuickAddForm


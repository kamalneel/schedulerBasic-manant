# Basic Scheduler - High School Course Scheduling System

A web application for scheduling high school students into courses based on their preferences, with conflict resolution and capacity management.

## Features

- **Student Preference Input**: Students can select their top 3 choices for each subject category (Math, Science, History, English)
- **Conflict Resolution**: Automatically avoids scheduling conflicts where students would have multiple classes in the same period
- **Capacity Management**: Respects maximum class sizes (default: 20 students per class)
- **Preference Optimization**: Prioritizes giving students their first choice courses when possible
- **Schedule Visualization**: View individual student schedules and overall statistics
- **CSV Export**: Export schedules to CSV for easy distribution

## Design

The UI is inspired by Robinhood.com with:
- Dark theme with green accent colors
- Clean, minimalist design
- Modern card-based layouts
- Responsive grid system

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- JavaScript (ES6+)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Usage

1. **Add Students**: Use the form to add students and their course preferences
2. **Generate Schedules**: Click "Generate Schedules" to create optimized schedules
3. **View Results**: Review statistics and individual student schedules
4. **Export**: Download schedules as CSV for distribution

## Scheduling Algorithm

The scheduler:
1. Processes students sequentially
2. For each student, attempts to assign their top preferences first
3. Checks for period conflicts before assignment
4. Respects class capacity limits
5. Distributes students across periods to balance class sizes

## Configuration

Key constants can be adjusted in `src/data/subjects.js`:
- Number of periods (default: 4)
- Maximum class size (default: 20)
- Available courses per category

# Cow Catalog

A modern Angular web application for managing cattle inventory. Track your cows, their details, locations, and events history through an intuitive interface with real-time search and filtering capabilities.

## Features

- View all cows in a card list
- Add new cows with details and events
- Search by tag number
- Filter by pen and status
- Filters persist across navigation
- Data saved to localStorage

## Tech Stack

- Angular 20.2.0
- PrimeNG 20.3.0
- Bootstrap 5.3.8
- RxJS BehaviorSubject for state
- localStorage for persistence
- TypeScript 5.9.2

## Installation and Running Locally

### Prerequisites
- Node.js v18+
- npm
- Angular CLI 20.2.2 (optional, install with `npm install -g @angular/cli@20.2.2`)

### Setup

1. Clone and install:
```bash
git clone <repository-url>
cd cow-catalog
npm install
```

2. Start dev server:
```bash
npm start
# or
ng serve
```

3. Open `http://localhost:4200/`

### Build for Production
```bash
npm run build
```

## Approach and Design Choices

### Architecture
Feature-based folder structure - everything related to a feature (like cow) is grouped together. `core` folder has shared models/services, `features` has feature modules.

### State Management
Using RxJS BehaviorSubject instead of NgRx because it's simpler for this project size and gives reactive updates without extra boilerplate. Trade-off: might need to refactor if the app grows significantly.

### Data Persistence
localStorage instead of a backend - no database setup needed, works offline, simple to implement. Trade-off: data is browser-specific, no multi-device sync, limited storage (~5-10MB).

### Filter Persistence
Saving filters in both URL query parameters (for bookmarking) and sessionStorage (backup). Trade-off: slightly more complex, but ensures filters don't get lost during navigation.

### Component Design
Using standalone components (Angular's newer approach) instead of NgModules - more modular, each component imports only what it needs.

### UI Library
PrimeNG chosen for ready-made components, good docs, and professional look. Trade-off: adds bundle size, but saves development time.

### Form Validation
Simple validation - required fields and basic checks. Kept it straightforward since the use case doesn't need complex rules.

## Known Limitations and Areas for Improvement

### Current Limitations

1. **No Backend**: Data stored in localStorage only - no sync across devices, lost if browser data is cleared, no multi-user support
2. **No Edit Functionality**: Can't edit cows after adding them
3. **No Data Export/Import**: Can't backup or migrate data
4. **Limited Search**: Only searches tag numbers, not other fields
5. **No Pagination**: List view will slow down with many cows
6. **No Image Support**: Can't add photos
7. **Basic Error Handling**: Limited user feedback on errors
8. **No Unit Tests**: Makes refactoring risky

### Areas for Improvement

1. **Edit Functionality**: Most important missing feature
2. **Data Management**: Export/import (JSON/CSV), or connect to a backend
3. **Enhanced Search**: Full-text search, date range filtering
4. **Better UX**: Loading indicators, better error messages, confirmation dialogs
5. **Performance**: Pagination/virtual scrolling, lazy loading
6. **Testing**: Unit tests, component tests, E2E tests
7. **Accessibility**: ARIA labels, keyboard navigation
8. **Mobile**: Better touch interactions, optimize for smaller screens

## Data Models

```typescript
interface Cow {
  id: string;                    // Ear tag (unique)
  sex: 'Male' | 'Female';
  pen: string;
  status: 'Active' | 'In Treatment' | 'Deceased';
  weight?: number;
  lastEventDate?: string;
  events?: CowEvent[];
}

interface CowEvent {
  date: string;
  description: string;
}
```

## Usage

- **Add Cow**: Click "+ Add Cow", fill required fields (Ear Tag, Gender, Pen, Status), optionally add weight, date, and events
- **View Details**: Click any cow card
- **Search/Filter**: Use search box for tag numbers, dropdowns for pen/status filters
- Filters persist in URL and sessionStorage

## Project Structure

```
src/app/
├── core/              # Models, services, state
├── features/cow/      # Cow feature (list, add, detail)
└── shared/           # Shared components (header)
```

## Notes

- Data stored in browser localStorage
- Ear tag is the unique identifier
- Filters persist in URL for bookmarking

---

Built with Angular

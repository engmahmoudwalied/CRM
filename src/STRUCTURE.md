# Project Structure

This document describes the new feature-based project structure following React best practices.

## Directory Structure

```
src/
├── app/                    # App-level configuration
│   ├── App.js             # Main App component with routing
│   ├── App.css            # App-level styles
│   └── App.test.js        # App tests
│
├── features/              # Feature-based modules (domain-driven)
│   ├── auth/              # Authentication feature
│   │   ├── components/    # Auth-specific components
│   │   ├── context/       # AuthContext
│   │   ├── hooks/         # Auth-specific hooks
│   │   ├── pages/         # Login, Register pages
│   │   ├── services/      # Auth API services
│   │   └── types/         # TypeScript types (if using TS)
│   │
│   ├── dashboard/         # Dashboard feature
│   │   ├── components/    # Dashboard widgets
│   │   ├── hooks/         # Dashboard hooks
│   │   ├── pages/         # Dashboard page
│   │   ├── services/      # Dashboard API services
│   │   └── data/          # Mock data for dashboard
│   │
│   ├── deals/             # Deals feature
│   │   ├── components/    # Deal-related components
│   │   ├── hooks/         # Deal hooks
│   │   ├── pages/         # Deals page
│   │   ├── services/      # Deal API services
│   │   └── data/          # Mock deals data
│   │
│   ├── companies/         # Companies feature
│   ├── contacts/          # Contacts feature
│   ├── reports/           # Reports feature
│   └── settings/          # Settings feature
│
├── shared/                # Shared across features
│   ├── components/        # Reusable UI components
│   │   ├── LoadingSpinner.js
│   │   ├── ProtectedLayout.js
│   │   ├── Sidebar.js
│   │   └── index.js       # Barrel exports
│   │
│   ├── hooks/             # Shared custom hooks
│   │   ├── useTranslation.js
│   │   └── index.js
│   │
│   ├── utils/             # Utility functions
│   └── constants/         # App-wide constants
│
├── core/                  # Core app functionality
│   ├── api/               # API configuration
│   │   ├── api.js         # Axios instance
│   │   └── index.js
│   │
│   └── config/            # App configuration
│       ├── i18n.js        # i18n configuration
│       └── i18n.config.js
│
├── assets/                # Static assets
│   ├── images/            # Image files
│   └── icons/              # Icon files
│
├── styles/                # Global styles
│   └── ProtectedLayout.css
│
├── index.js               # Entry point
└── index.css              # Global CSS
```

## Key Principles

### 1. Feature-Based Organization
- Each feature is self-contained with its own components, hooks, services, and pages
- Features can be easily extracted or removed without affecting others
- Clear separation of concerns

### 2. Shared Code
- `shared/` contains code used across multiple features
- `core/` contains app-wide infrastructure (API, config)

### 3. Import Paths
- Use relative paths within a feature: `../components/ComponentName`
- Use absolute paths from `src/` for cross-feature imports: `shared/components/...`
- Use barrel exports (index.js) for cleaner imports

### 4. Naming Conventions
- Components: PascalCase (e.g., `LoadingSpinner.js`)
- Hooks: camelCase starting with "use" (e.g., `useTranslation.js`)
- Services: camelCase (e.g., `authService.js`)
- Pages: PascalCase matching route name (e.g., `Dashboard.js`)

## Import Examples

```javascript
// Within a feature
import DealList from '../components/DealList';
import { mockDeals } from '../data/mockDeals';

// Cross-feature imports
import { LoadingSpinner } from '../../../shared/components';
import { useAuth } from '../../auth/context';

// Core imports
import api from '../../../core/api';
```

## Benefits

1. **Scalability**: Easy to add new features without cluttering
2. **Maintainability**: Clear organization makes code easier to find and modify
3. **Team Collaboration**: Multiple developers can work on different features
4. **Code Reusability**: Shared components are clearly identified
5. **Testing**: Features can be tested in isolation


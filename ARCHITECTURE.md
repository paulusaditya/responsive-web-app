# Application Architecture

Technical documentation for the Internship Test Application.

## Technology Stack

### Core Framework
- **React 18.3.1** - UI library
- **TypeScript** - Type safety
- **Vite 6.3.5** - Build tool and dev server

### Styling
- **Tailwind CSS 4.1.12** - Utility-first CSS framework
- **Custom CSS Variables** - Theme system

### Icons
- **Lucide React 0.487.0** - Icon library

### State Management
- **React Context API** - Global state (Auth, Theme)
- **React Hooks** - Local state (useState, useEffect)
- **localStorage** - Data persistence

### Browser APIs
- **localStorage** - Data persistence
- **History API** - URL state management
- **MediaQuery API** - System theme detection

---

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── Navbar.tsx              # Navigation component
│   │   │   └── ProtectedRoute.tsx      # Auth guard
│   │   │
│   │   ├── contexts/
│   │   │   ├── AuthContext.tsx         # Authentication context
│   │   │   └── ThemeContext.tsx        # Theme context
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx           # Main CRUD page
│   │   │   ├── Login.tsx               # Login page
│   │   │   └── Profile.tsx             # User profile page
│   │   │
│   │   ├── utils/
│   │   │   ├── queryParams.ts          # URL utilities
│   │   │   └── storage.ts              # localStorage utilities
│   │   │
│   │   └── App.tsx                     # Root component
│   │
│   └── styles/
│       ├── index.css                   # Global styles
│       ├── theme.css                   # Theme variables
│       └── tailwind.css                # Tailwind imports
│
├── README.md                           # Main documentation
├── SETUP.md                            # Setup instructions
├── TESTING.md                          # Testing guide
├── ARCHITECTURE.md                     # This file
└── package.json                        # Dependencies
```

---

## Component Hierarchy

```
App (ThemeProvider > AuthProvider)
│
├── AppContent
│   ├── ProtectedRoute
│   │   ├── Login (if not authenticated)
│   │   │
│   │   └── Layout (if authenticated)
│   │       ├── Navbar
│   │       │   ├── Logo & Navigation Links
│   │       │   ├── Theme Switcher
│   │       │   └── User Dropdown
│   │       │       ├── User Info
│   │       │       ├── Mobile Theme Switcher
│   │       │       └── Logout Button
│   │       │
│   │       └── Main Content
│   │           ├── Dashboard (if currentPage === 'dashboard')
│   │           │   ├── Search Input
│   │           │   ├── Add Button
│   │           │   ├── Data Table
│   │           │   ├── Pagination
│   │           │   └── CRUD Modal
│   │           │
│   │           └── Profile (if currentPage === 'profile')
│   │               ├── User Avatar
│   │               ├── Username (read-only)
│   │               └── Full Name (editable)
```

---

## Data Flow

### Authentication Flow

```
User Login
    ↓
AuthContext.login()
    ↓
Validate credentials
    ↓
Create user object
    ↓
Save to localStorage ('auth_user')
    ↓
Update React state
    ↓
Component re-renders
    ↓
ProtectedRoute shows Dashboard
```

### CRUD Flow

```
User Action (Create/Update/Delete)
    ↓
Component handler function
    ↓
utils/storage.ts function
    ↓
Modify data array
    ↓
Save to localStorage ('crud_items')
    ↓
Return result
    ↓
Component calls loadItems()
    ↓
Update local state
    ↓
Re-render with new data
```

### Theme Flow

```
User clicks theme button
    ↓
ThemeContext.setTheme()
    ↓
Update theme state
    ↓
Save to localStorage ('theme_preference')
    ↓
Calculate effective theme
    ↓
Update document.documentElement class
    ↓
Tailwind dark: variants apply
    ↓
Page re-renders with new theme
```

### URL State Flow

```
User action (search/pagination)
    ↓
Update component state
    ↓
Call updateQueryParams()
    ↓
Construct URLSearchParams
    ↓
window.history.pushState()
    ↓
URL updates (no page reload)
    ↓
State can be bookmarked/shared
```

---

## State Management

### Global State (Context API)

#### AuthContext
```typescript
{
  user: User | null,              // Current logged-in user
  isAuthenticated: boolean,       // Authentication status
  login: (user, pass) => boolean, // Login function
  logout: () => void,             // Logout function
  updateUserProfile: (name) => void // Update profile
}
```

#### ThemeContext
```typescript
{
  theme: 'light' | 'dark' | 'system',    // Selected theme
  effectiveTheme: 'light' | 'dark',      // Actual applied theme
  setTheme: (theme) => void              // Change theme
}
```

### Local State (Component)

#### Dashboard
```typescript
{
  items: Item[],              // All items from storage
  filteredItems: Item[],      // Filtered by search
  isModalOpen: boolean,       // Modal visibility
  editingItem: Item | null,   // Item being edited
  formData: FormData          // Form input values
}
```

#### App
```typescript
{
  currentPage: string,        // Active page ('dashboard' | 'profile')
  searchQuery: string,        // Search keyword
  pageNumber: number          // Current pagination page
}
```

---

## Persistence Layer

### localStorage Schema

#### auth_user
```json
{
  "username": "admin",
  "fullName": "Administrator"
}
```

#### user_profile
```json
{
  "fullName": "Administrator"
}
```

#### theme_preference
```json
"light" | "dark" | "system"
```

#### crud_items
```json
[
  {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Developer",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  ...
]
```

---

## Routing Strategy

### Client-Side Routing
This app uses **state-based routing** (not React Router):
- `currentPage` state variable determines which page to show
- No actual URL path changes (stays at `/`)
- Navigation via state updates
- Simple and lightweight

### Why Not React Router?
- Single-page application with only 2 pages
- Query string state is more important than path
- Simpler implementation for demo purposes
- Fewer dependencies

### URL Structure
```
/                           → Dashboard page 1
/?page=3                    → Dashboard page 3
/?search=john               → Dashboard with search
/?page=2&search=developer   → Dashboard page 2 with search
```

---

## Performance Considerations

### Optimization Strategies

1. **Pagination**
   - Only renders 10 items at a time
   - Keeps DOM small
   - Fast re-renders

2. **Search**
   - Filters array before pagination
   - No debounce (instant feedback)
   - Fast for reasonable data sizes (<1000 items)

3. **localStorage**
   - Synchronous but fast for small data
   - ~1KB per 15 items
   - Browser limit: 5-10MB (plenty of room)

4. **Context Updates**
   - Minimal context providers (only 2)
   - Specific update functions
   - Re-renders only consumers

5. **Theme Switching**
   - CSS class toggle (hardware accelerated)
   - No JavaScript color calculations
   - Instant visual feedback

### Potential Bottlenecks

- **Large Datasets**: Search and filter on >10,000 items might be slow
- **localStorage**: Writing large arrays repeatedly
- **Solution**: Consider IndexedDB or virtual scrolling for scale

---

## Security Model

### ⚠️ Important: This is a Demo App

**Not Secure for Production:**
- Hardcoded credentials in source code
- No password hashing
- No server-side validation
- localStorage visible in DevTools
- No XSS protection beyond React defaults
- No CSRF tokens
- No rate limiting

### What's Included:
- React's built-in XSS protection (JSX escaping)
- TypeScript type safety
- Form validation (HTML5)
- Confirmation dialogs (destructive actions)

### For Production:
- Implement real authentication server
- Use JWT or session tokens
- Hash passwords (bcrypt, argon2)
- Add HTTPS
- Implement CSRF protection
- Add rate limiting
- Validate on server
- Sanitize inputs
- Use secure cookies

---

## Browser Compatibility

### Supported Browsers
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS 14+, Android Chrome 90+)

### Required Browser Features
- **ES2020** JavaScript features
- **CSS Custom Properties**
- **CSS Grid & Flexbox**
- **localStorage API**
- **History API**
- **MediaQuery API** (for system theme)

### Polyfills
None required for modern browsers.

---

## Build Process

### Development
```bash
npm run dev
```
- Starts Vite dev server
- Hot Module Replacement (HMR)
- Fast refresh
- Port: 5173 (default)

### Production
```bash
npm run build
```
- TypeScript compilation
- Code minification
- Asset optimization
- Output: `dist/` folder

### Build Output
```
dist/
├── assets/
│   ├── index-[hash].js      # Bundled JavaScript
│   └── index-[hash].css     # Bundled CSS
└── index.html               # Entry HTML
```

---

## Testing Strategy

### Manual Testing
- Comprehensive test scenarios in TESTING.md
- Browser DevTools for debugging
- localStorage inspection
- Network tab monitoring

### Automated Testing (Not Implemented)
Could add:
- **Unit Tests**: Jest + React Testing Library
- **E2E Tests**: Playwright or Cypress
- **Visual Tests**: Chromatic or Percy

---

## Deployment

### Static Hosting
This is a static site (no server required).

**Compatible Hosts:**
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static file server

### Deployment Steps
1. Run `npm run build`
2. Upload `dist/` folder
3. Configure server to serve `index.html` for all routes
4. Done!

### Environment Variables
None required (all configuration hardcoded).

---

## Future Enhancements

### Possible Improvements

#### Backend Integration
- Replace localStorage with REST API
- Add user registration
- Multi-user support
- Real authentication

#### Features
- Advanced search (filters, sorting)
- Data export (CSV, JSON)
- Bulk operations
- Undo/redo functionality
- Keyboard shortcuts

#### UI/UX
- Drag-and-drop table rows
- Column resizing
- Column sorting
- Column visibility toggle
- Dark mode animations
- Toast notifications

#### Performance
- Virtual scrolling for large lists
- IndexedDB for large datasets
- Service Worker for offline support
- Lazy loading

#### Testing
- Unit tests
- Integration tests
- E2E tests
- Visual regression tests

---

## Code Patterns

### Context Pattern
```typescript
// Create context
const Context = createContext<ContextType | undefined>(undefined);

// Provider component
export function Provider({ children }) {
  const [state, setState] = useState(initialState);
  return (
    <Context.Provider value={{ state, setState }}>
      {children}
    </Context.Provider>
  );
}

// Custom hook
export function useCustomContext() {
  const context = useContext(Context);
  if (context === undefined) {
    throw new Error('useCustomContext must be used within Provider');
  }
  return context;
}
```

### localStorage Pattern
```typescript
// Save
localStorage.setItem('key', JSON.stringify(data));

// Load
const data = JSON.parse(localStorage.getItem('key') || 'null');

// Remove
localStorage.removeItem('key');
```

### URL State Pattern
```typescript
// Write
const params = new URLSearchParams();
params.set('key', 'value');
window.history.pushState({}, '', `?${params.toString()}`);

// Read
const params = new URLSearchParams(window.location.search);
const value = params.get('key');
```

---

## Styling Architecture

### Tailwind CSS
- Utility-first approach
- Custom theme in theme.css
- Dark mode via class strategy
- Responsive breakpoints

### CSS Custom Properties
```css
:root {
  --background: #ffffff;
  --foreground: #000000;
  /* ... */
}

.dark {
  --background: #000000;
  --foreground: #ffffff;
  /* ... */
}
```

### Responsive Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## API Documentation

### AuthContext API

#### `useAuth()`
Returns authentication context.

**Returns:**
```typescript
{
  user: User | null,
  isAuthenticated: boolean,
  login: (username: string, password: string) => boolean,
  logout: () => void,
  updateUserProfile: (fullName: string) => void
}
```

### ThemeContext API

#### `useTheme()`
Returns theme context.

**Returns:**
```typescript
{
  theme: 'light' | 'dark' | 'system',
  effectiveTheme: 'light' | 'dark',
  setTheme: (theme: Theme) => void
}
```

### Storage Utilities

#### `getAllItems(): Item[]`
Get all items from localStorage.

#### `createItem(item: Omit<Item, 'id' | 'createdAt'>): Item`
Create a new item.

#### `updateItem(id: string, updates: Partial<Item>): Item | null`
Update an existing item.

#### `deleteItem(id: string): boolean`
Delete an item by ID.

#### `searchItems(keyword: string): Item[]`
Search items by keyword.

### Query Params Utilities

#### `getQueryParams(): { page: number; search: string }`
Get current URL query parameters.

#### `updateQueryParams(page: number, search: string): void`
Update URL with new parameters.

---

## Troubleshooting

### Common Issues

**"Cannot read property of undefined"**
- Check if context is properly provided
- Ensure component is wrapped in provider

**"localStorage is not defined"**
- localStorage not available in some environments (SSR, private browsing)
- Add error handling

**"Component not re-rendering"**
- Check if state is being mutated instead of replaced
- Use setState with new object/array

---

## Contributing

### Code Style
- TypeScript strict mode
- Functional components only
- Hooks over class components
- Named exports for utilities
- Default export for pages/components

### File Naming
- Components: PascalCase (Navbar.tsx)
- Utilities: camelCase (storage.ts)
- Pages: PascalCase (Dashboard.tsx)
- Contexts: PascalCase + Context suffix

---

## License

Educational/demo purposes only.

---

**Last Updated:** February 2026

For questions, see README.md or SETUP.md

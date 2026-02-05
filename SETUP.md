# Setup & Configuration Guide

Complete setup instructions for the Internship Test Application.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Detailed Setup](#detailed-setup)
3. [Project Structure](#project-structure)
4. [How Features Work](#how-features-work)
5. [Testing Guide](#testing-guide)
6. [Troubleshooting](#troubleshooting)

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

**Login Credentials:**
- Username: `admin`
- Password: `admin123`

---

## Detailed Setup

### Prerequisites

Ensure you have the following installed:
- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher (or pnpm)
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation Steps

1. **Clone or extract the project**
   ```bash
   cd internship-test-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or with pnpm
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173` (or another port if 5173 is busy)

4. **Access the application**
   - Open your browser and navigate to the URL shown in the terminal
   - You'll see the login page
   - Use credentials: `admin` / `admin123`

5. **Build for production**
   ```bash
   npm run build
   ```
   The production build will be in the `dist` folder

---

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── components/           # Reusable React components
│   │   │   ├── Navbar.tsx       # Main navigation bar
│   │   │   └── ProtectedRoute.tsx # Route protection
│   │   │
│   │   ├── contexts/            # React Context providers
│   │   │   ├── AuthContext.tsx  # Authentication logic
│   │   │   └── ThemeContext.tsx # Theme management
│   │   │
│   │   ├── pages/               # Page components
│   │   │   ├── Dashboard.tsx    # Main CRUD interface
│   │   │   ├── Login.tsx        # Login page
│   │   │   └── Profile.tsx      # User profile page
│   │   │
│   │   ├── utils/               # Utility functions
│   │   │   ├── queryParams.ts   # URL query string helpers
│   │   │   └── storage.ts       # localStorage CRUD functions
│   │   │
│   │   └── App.tsx              # Root component
│   │
│   ├── styles/                  # CSS files
│   │   ├── index.css           # Global styles
│   │   ├── theme.css           # Theme variables
│   │   └── tailwind.css        # Tailwind imports
│   │
│   └── main.tsx                # Entry point
│
├── package.json                # Dependencies
├── README.md                   # Main documentation
└── SETUP.md                    # This file
```

---

## How Features Work

### 1. Authentication System

#### How Login Works

```typescript
// Static credentials defined in AuthContext.tsx
const VALID_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

// Login flow:
1. User enters credentials
2. Credentials validated against VALID_CREDENTIALS
3. If valid:
   - User object created: { username, fullName }
   - Saved to localStorage as 'auth_user'
   - User state updated in React context
   - User can access protected pages
4. If invalid:
   - Error message shown
   - User stays on login page
```

#### Session Persistence

```typescript
// On app load (in AuthContext):
useEffect(() => {
  const storedUser = localStorage.getItem('auth_user');
  if (storedUser) {
    setUser(JSON.parse(storedUser)); // Auto-login
  }
}, []);
```

#### Route Protection

```typescript
// ProtectedRoute component:
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Login />; // Show login instead
  }
  
  return <>{children}</>; // Show protected content
}
```

**Testing Authentication:**
1. Open browser DevTools → Application → localStorage
2. Look for key `auth_user`
3. Login → See the key appear with user data
4. Refresh page → User stays logged in
5. Logout → Key is removed

---

### 2. CRUD System

#### Data Structure

```typescript
interface Item {
  id: string;              // Unique identifier (timestamp)
  name: string;            // Person's name
  email: string;           // Email address
  role: string;            // Job role
  status: 'active' | 'inactive'; // Status
  createdAt: string;       // ISO timestamp
}
```

#### Storage Location

```javascript
// All items stored in localStorage:
localStorage.setItem('crud_items', JSON.stringify(items));

// 15 sample items included by default
// Initialized on first load
```

#### CRUD Operations

**CREATE:**
```typescript
function createItem(item) {
  const items = getAllItems();
  const newItem = {
    ...item,
    id: Date.now().toString(),  // Unique ID
    createdAt: new Date().toISOString()
  };
  items.push(newItem);
  localStorage.setItem('crud_items', JSON.stringify(items));
  return newItem;
}
```

**READ:**
```typescript
function getAllItems() {
  const data = localStorage.getItem('crud_items');
  return data ? JSON.parse(data) : [];
}
```

**UPDATE:**
```typescript
function updateItem(id, updates) {
  const items = getAllItems();
  const index = items.findIndex(item => item.id === id);
  items[index] = { ...items[index], ...updates };
  localStorage.setItem('crud_items', JSON.stringify(items));
}
```

**DELETE:**
```typescript
function deleteItem(id) {
  const items = getAllItems();
  const filtered = items.filter(item => item.id !== id);
  localStorage.setItem('crud_items', JSON.stringify(filtered));
}
```

**Testing CRUD:**
1. Open DevTools → Application → localStorage
2. Look for key `crud_items`
3. Add/edit/delete items in the UI
4. Watch the localStorage value update in real-time
5. Refresh page → Data persists

---

### 3. Pagination & Query Strings

#### Custom Pagination (No Library)

```typescript
// Pagination calculations:
const ITEMS_PER_PAGE = 10;
const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
const endIndex = startIndex + ITEMS_PER_PAGE;
const currentItems = items.slice(startIndex, endIndex);
```

#### Smart Page Display

```typescript
// Shows: [1] ... [4] [5] [6] ... [20]
// Always visible: first, last, current, adjacent pages
Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
  if (
    page === 1 ||
    page === totalPages ||
    (page >= currentPage - 1 && page <= currentPage + 1)
  ) {
    return <PageButton page={page} />;
  }
  return <Ellipsis />;
});
```

#### URL Query String Management

```typescript
// Update URL without reload:
function updateQueryParams(page, search) {
  const params = new URLSearchParams();
  if (page > 1) params.set('page', page.toString());
  if (search) params.set('search', search);
  
  const url = params.toString() 
    ? `?${params.toString()}` 
    : window.location.pathname;
  
  window.history.pushState({}, '', url);
}

// Examples:
// Page 1, no search → /
// Page 3, no search → /?page=3
// Page 1, search "agus" → /?search=agus
// Page 3, search "agus" → /?page=3&search=agus
```

#### State Restoration on Refresh

```typescript
// On app load:
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const page = parseInt(params.get('page') || '1');
  const search = params.get('search') || '';
  
  setPageNumber(page);
  setSearchQuery(search);
}, []);
```

**Testing Query Strings:**
1. Navigate to page 3 → URL becomes `/?page=3`
2. Search for "john" → URL becomes `/?page=1&search=john`
3. Go to page 2 → URL becomes `/?page=2&search=john`
4. Copy URL and paste in new tab → State restored
5. Refresh page → State persists

---

### 4. Theme Switching

#### Three Theme Modes

1. **Light**: Fixed light theme
2. **Dark**: Fixed dark theme
3. **System**: Follows OS preference (default)

#### OS Theme Detection

```typescript
// Detect system theme:
const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
const isDark = mediaQuery.matches;

// Listen for OS theme changes:
mediaQuery.addEventListener('change', (e) => {
  setSystemTheme(e.matches ? 'dark' : 'light');
});
```

#### Theme Application

```typescript
// 1. Calculate effective theme
const effectiveTheme = theme === 'system' ? systemTheme : theme;

// 2. Apply to document
useEffect(() => {
  document.documentElement.classList.remove('light', 'dark');
  document.documentElement.classList.add(effectiveTheme);
}, [effectiveTheme]);

// 3. Tailwind's dark: variants activate
// <div className="bg-white dark:bg-gray-800">
```

#### Theme Persistence

```typescript
// Save preference:
function setTheme(theme) {
  setThemeState(theme);
  localStorage.setItem('theme_preference', theme);
}

// Restore on load:
useEffect(() => {
  const saved = localStorage.getItem('theme_preference');
  if (saved) setThemeState(saved);
}, []);
```

**Testing Theme:**
1. Click light theme → Page turns light
2. Open DevTools → localStorage → See `theme_preference: "light"`
3. Refresh → Theme persists
4. Click system theme
5. Change OS theme (System Preferences/Settings)
6. Watch app theme change automatically

---

### 5. Profile Management

#### Full Name Editing

```typescript
// Profile page flow:
1. User clicks "Edit" → Input becomes editable
2. User types new name
3. User clicks "Save Changes"
4. updateUserProfile() called:
   - Updates AuthContext state
   - Saves to localStorage ('auth_user')
   - Saves to localStorage ('user_profile')
5. Navbar re-renders (consuming AuthContext)
6. New name appears immediately
```

#### Real-time Updates

```typescript
// AuthContext manages user state:
const [user, setUser] = useState(null);

// Profile calls update:
updateUserProfile(newName);

// Navbar reads from context:
const { user } = useAuth();
return <span>{user.fullName}</span>; // Auto-updates
```

**Testing Profile:**
1. Go to Profile page
2. Change name to "Test User"
3. Save changes
4. Look at navbar top-right → Name updated
5. Refresh page → Name persists
6. Open DevTools → localStorage → See updated `auth_user`

---

## Testing Guide

### Complete Test Checklist

#### ✅ Authentication
- [ ] Login with valid credentials → Success
- [ ] Login with invalid credentials → Error shown
- [ ] Refresh after login → Stay logged in
- [ ] Logout → Return to login page
- [ ] Try accessing dashboard without login → Redirected to login
- [ ] Check localStorage for `auth_user` key

#### ✅ CRUD Operations
- [ ] Click "Add New" → Modal opens
- [ ] Fill form and submit → Item appears in table
- [ ] Edit item → Changes saved
- [ ] Delete item → Item removed after confirmation
- [ ] Refresh page → All changes persist
- [ ] Check localStorage for `crud_items` key

#### ✅ Search
- [ ] Type in search box → Results filter immediately
- [ ] Search for "john" → Only Johns appear
- [ ] Search for "developer" → Only developers appear
- [ ] Clear search → All items return
- [ ] Search updates URL with `?search=term`

#### ✅ Pagination
- [ ] Navigate through pages → Shows 10 items per page
- [ ] Page number shows in URL `?page=N`
- [ ] Click Previous/Next → Page changes
- [ ] Smart pagination shows correct page numbers
- [ ] Refresh on page 3 → Stays on page 3
- [ ] Search resets to page 1

#### ✅ Query Strings
- [ ] Navigate to page 3 → URL: `/?page=3`
- [ ] Search for "agus" → URL: `/?search=agus`
- [ ] Both together → URL: `/?page=3&search=agus`
- [ ] Copy URL and open in new tab → State restored
- [ ] Bookmark works correctly
- [ ] Browser back/forward buttons work

#### ✅ Theme Switching
- [ ] Click light → Theme changes to light
- [ ] Click dark → Theme changes to dark
- [ ] Click system → Follows OS theme
- [ ] Refresh → Selected theme persists
- [ ] Change OS theme when on "system" → App updates
- [ ] Check localStorage for `theme_preference`

#### ✅ Profile
- [ ] Go to Profile page
- [ ] Edit full name
- [ ] Save changes
- [ ] Navbar updates immediately
- [ ] Refresh → Name persists
- [ ] Check localStorage for updated `auth_user`

#### ✅ Responsive Design
- [ ] Resize to mobile → Layout adapts
- [ ] Hamburger menu appears on mobile
- [ ] Tables scroll horizontally on mobile
- [ ] Theme switcher in dropdown on mobile
- [ ] All buttons are touch-friendly
- [ ] Forms work well on small screens

---

## Troubleshooting

### Common Issues & Solutions

#### Issue: "Login not working"

**Symptoms:** Can't log in with correct credentials

**Solutions:**
1. Ensure exact credentials: `admin` / `admin123` (case-sensitive)
2. Clear browser cache and localStorage
3. Check browser console for JavaScript errors
4. Try in incognito/private browsing mode
5. Disable browser extensions that might interfere

```javascript
// Manual test in browser console:
localStorage.clear();
location.reload();
```

---

#### Issue: "Data not persisting after refresh"

**Symptoms:** Items disappear after page reload

**Solutions:**
1. Check if localStorage is enabled:
   ```javascript
   // In browser console:
   localStorage.setItem('test', 'value');
   console.log(localStorage.getItem('test')); // Should print 'value'
   ```

2. Check browser privacy settings:
   - Safari: Disable "Prevent cross-site tracking"
   - Firefox: Change "Enhanced Tracking Protection"
   - Chrome: Ensure "Third-party cookies" not blocked

3. Check if localStorage quota exceeded:
   ```javascript
   // Check usage:
   console.log(JSON.stringify(localStorage).length);
   ```

4. Try different browser

---

#### Issue: "Theme not changing"

**Symptoms:** Theme stays same regardless of selection

**Solutions:**
1. Check browser console for errors
2. Verify Tailwind CSS is loaded (inspect element, check classes)
3. Clear localStorage theme setting:
   ```javascript
   localStorage.removeItem('theme_preference');
   location.reload();
   ```

4. Check if CSS custom properties are supported:
   ```javascript
   // In console:
   console.log(getComputedStyle(document.documentElement)
     .getPropertyValue('--background'));
   ```

---

#### Issue: "Query strings not working"

**Symptoms:** URL doesn't update or state not restored

**Solutions:**
1. Check browser history API support
2. Verify JavaScript is enabled
3. Check browser console for errors
4. Try manual URL: `http://localhost:5173/?page=3&search=test`
5. Ensure `window.history.pushState` is not blocked

---

#### Issue: "Page is blank/white screen"

**Symptoms:** Nothing renders, blank page

**Solutions:**
1. Open browser console (F12)
2. Look for error messages
3. Common causes:
   - Syntax errors in React components
   - Missing dependencies
   - Port already in use

4. Try:
   ```bash
   # Kill all Node processes
   killall node
   
   # Reinstall dependencies
   rm -rf node_modules
   npm install
   
   # Restart dev server
   npm run dev
   ```

---

#### Issue: "Build fails"

**Symptoms:** `npm run build` throws errors

**Solutions:**
1. Check Node version: `node --version` (should be v16+)
2. Clear cache:
   ```bash
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Check TypeScript errors:
   ```bash
   npx tsc --noEmit
   ```

4. Look for import errors or missing dependencies

---

### Browser-Specific Issues

#### Safari
- LocalStorage might be disabled in Private Browsing
- Solution: Use regular browsing mode

#### Firefox
- Enhanced Tracking Protection might interfere
- Solution: Disable for localhost

#### Chrome
- Extensions might conflict
- Solution: Test in Incognito mode

---

### Development Tips

#### Hot Module Replacement not working
```bash
# Restart dev server with cleared cache
npm run dev -- --force
```

#### Port already in use
```bash
# Use different port
npm run dev -- --port 3000
```

#### TypeScript errors in IDE
```bash
# Restart TypeScript server in VS Code
Ctrl+Shift+P → "TypeScript: Restart TS Server"
```

---

### Getting Help

If you encounter issues not covered here:

1. **Check browser console** (F12) for error messages
2. **Check terminal** for server errors
3. **Clear everything and retry:**
   ```bash
   # Nuclear option
   rm -rf node_modules package-lock.json
   npm install
   localStorage.clear() // in browser console
   npm run dev
   ```

4. **Verify system requirements:**
   - Node.js v16+
   - Modern browser (last 2 versions)
   - localStorage enabled
   - JavaScript enabled

---

## Performance Notes

### localStorage Limits
- Browser limit: ~5-10MB
- Current usage: <1KB per user
- Can store thousands of items comfortably

### Optimization Tips
1. Pagination keeps DOM small (10 items at a time)
2. Search filters before rendering
3. LocalStorage operations are synchronous but fast
4. Theme changes use CSS classes (hardware accelerated)

---

## Production Deployment

### Building for Production

```bash
npm run build
```

Output in `dist/` folder.

### Deployment Options

1. **Static Hosting** (Vercel, Netlify, GitHub Pages):
   - Simply upload `dist/` folder
   - No server required

2. **Traditional Hosting**:
   - Upload `dist/` to web server
   - Configure to serve `index.html` for all routes

3. **Important Notes**:
   - This is a client-side only app
   - No backend required
   - All data in user's browser localStorage
   - Not suitable for multi-user production use

---

## Security Considerations

⚠️ **This is a demonstration/test application**

### Known Limitations
- Hardcoded credentials (visible in source code)
- No password hashing
- No server-side validation
- localStorage data visible in DevTools
- No user isolation
- No data encryption

### For Production Use, Implement:
- Real authentication server (JWT, OAuth, etc.)
- Password hashing (bcrypt, argon2)
- HTTPS only
- CSRF protection
- Rate limiting
- Server-side validation
- Proper user management
- Database storage
- Security headers

---

## Additional Resources

### Documentation
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [localStorage MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

### Learning Resources
- React Context API
- React Hooks (useState, useEffect, useContext)
- Browser localStorage API
- URL Search Params API
- CSS Media Queries (for theme detection)

---

**Last Updated:** February 2026

For questions or issues, please refer to the README.md file or check the browser console for detailed error messages.

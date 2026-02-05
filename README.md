# Internship Test Application

A complete, production-ready web application built with React, TypeScript, and Tailwind CSS. Features full authentication, CRUD operations, theme switching, and comprehensive data persistence using localStorage.

## 🚀 Features

### 1. Authentication System
- **Login-only authentication** with hardcoded credentials
- **Credentials**: 
  - Username: `admin`
  - Password: `admin123`
- Session persistence using localStorage
- Automatic login state restoration after page refresh
- Protected routes that redirect to login when not authenticated
- Secure logout functionality

### 2. Responsive Navbar
- Displays logged-in user's full name
- Custom dropdown menu (no external dropdown library)
- Theme switcher with visual indicators
- Logout button in dropdown
- Fully responsive design for mobile, tablet, and desktop
- Mobile hamburger menu for navigation

### 3. CRUD System (Local Storage)
- **Create**: Add new items with validation
- **Read**: View all items in a paginated table
- **Update**: Edit existing items
- **Delete**: Remove items with confirmation
- All operations persist to localStorage
- 15 sample items included by default

### 4. Search & Filter
- Real-time search across name, email, and role fields
- Case-insensitive search
- Results update instantly
- Search state persists in URL query string

### 5. Custom Pagination
- No third-party pagination library
- 10 items per page
- Smart page number display (shows first, last, current, and adjacent pages)
- Previous/Next navigation buttons
- Pagination state persists in URL
- Auto-scroll to top on page change

### 6. URL Query String State
- Pagination page number stored in URL (`?page=3`)
- Search keyword stored in URL (`?search=agus`)
- Combined example: `?page=3&search=agus`
- State automatically restored after page refresh
- Clean URLs (default values not shown)

### 7. Theme System
- **Three modes**:
  - **Light**: Fixed light theme
  - **Dark**: Fixed dark theme
  - **System**: Automatically follows OS preference (default)
- Detects OS theme changes in real-time
- Theme preference saved to localStorage
- Smooth transitions between themes
- Theme switcher in navbar (desktop) and dropdown (mobile)

### 8. Profile Page
- Edit user's full name
- Changes update navbar immediately (reactive)
- Data persists to localStorage
- Clean, user-friendly interface
- Read-only username field
- Success notifications

### 9. Data Persistence
All application data persists using localStorage:
- **Authentication state**: User login session
- **CRUD data**: All items and modifications
- **Theme preference**: Selected theme mode
- **User profile**: Full name and preferences
- **URL state**: Pagination and search (via browser history)

### 10. Responsive Design
- Mobile-first approach
- Breakpoints for mobile, tablet, and desktop
- Responsive tables (horizontal scroll on mobile)
- Touch-friendly UI elements
- Optimized layouts for all screen sizes

## 📁 Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── Navbar.tsx              # Navigation bar with dropdown
│   │   │   └── ProtectedRoute.tsx      # Route protection wrapper
│   │   ├── contexts/
│   │   │   ├── AuthContext.tsx         # Authentication state management
│   │   │   └── ThemeContext.tsx        # Theme state management
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx           # CRUD interface with table
│   │   │   ├── Login.tsx               # Login page
│   │   │   └── Profile.tsx             # User profile page
│   │   ├── utils/
│   │   │   ├── queryParams.ts          # URL query string utilities
│   │   │   └── storage.ts              # localStorage CRUD utilities
│   │   └── App.tsx                     # Main application component
│   ├── styles/
│   │   └── theme.css                   # Tailwind CSS configuration
│   └── main.tsx                        # Application entry point
├── package.json                        # Dependencies
└── README.md                           # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   # or
   pnpm build
   ```

### First-Time Usage

1. Open the application in your browser
2. You'll see the login page
3. Use these credentials:
   - **Username**: `admin`
   - **Password**: `admin123`
4. After login, you'll be redirected to the Dashboard

## 📖 How It Works

### Authentication Flow

1. **Login Process**:
   - User enters username and password
   - Credentials validated against hardcoded values
   - On success, user object saved to localStorage as `auth_user`
   - User redirected to Dashboard
   - Auth state persists across page refreshes

2. **Session Persistence**:
   - On app load, `AuthContext` checks localStorage for `auth_user`
   - If found, user automatically logged in
   - If not found, user redirected to login page

3. **Protected Routes**:
   - `ProtectedRoute` component wraps authenticated pages
   - Checks `isAuthenticated` from `AuthContext`
   - Redirects to login if not authenticated

4. **Logout**:
   - Clears `auth_user` from localStorage
   - Resets authentication state
   - User redirected to login page

### CRUD Operations

1. **Data Storage**:
   - All items stored in localStorage under key `crud_items`
   - Data structure: Array of Item objects
   - Each item has: id, name, email, role, status, createdAt

2. **Create**:
   - Click "Add New" button
   - Fill form in modal
   - Submit creates item with unique ID (timestamp)
   - New item added to localStorage
   - Table refreshes automatically

3. **Read**:
   - Items loaded from localStorage on mount
   - Displayed in paginated table
   - 10 items per page

4. **Update**:
   - Click edit icon on any row
   - Form pre-filled with current values
   - Submit updates item in localStorage
   - Table refreshes automatically

5. **Delete**:
   - Click delete icon on any row
   - Confirmation dialog appears
   - On confirm, item removed from localStorage
   - Table refreshes automatically

### Search & Pagination with Query Strings

1. **Search Implementation**:
   - User types in search box
   - `searchItems()` filters by name, email, role
   - Results update in real-time
   - Search term added to URL: `?search=keyword`
   - Page resets to 1 on new search

2. **Pagination Implementation**:
   - Custom pagination component (no library)
   - Calculates: totalPages, startIndex, endIndex
   - Displays smart page numbers:
     - Always show first and last page
     - Show current page and adjacent pages
     - Show "..." for gaps
   - Page number added to URL: `?page=3`

3. **URL State Management**:
   ```typescript
   // Reading from URL
   const params = new URLSearchParams(window.location.search);
   const page = params.get('page'); // "3"
   const search = params.get('search'); // "agus"
   
   // Writing to URL
   window.history.pushState({}, '', '?page=3&search=agus');
   ```

4. **State Persistence**:
   - On page load, read query params from URL
   - Initialize search and page state
   - User can refresh page, state preserved
   - User can bookmark specific page/search

### Theme Switching

1. **Theme Modes**:
   - **Light**: Forces light theme
   - **Dark**: Forces dark theme
   - **System**: Follows OS preference (default)

2. **System Theme Detection**:
   ```typescript
   const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
   const isDark = mediaQuery.matches;
   
   // Listen for changes
   mediaQuery.addEventListener('change', (e) => {
     const newIsDark = e.matches;
   });
   ```

3. **Theme Application**:
   - Theme stored in localStorage as `theme_preference`
   - On change, class added to document root: `<html class="dark">`
   - Tailwind's `dark:` variants apply automatically
   - Smooth transitions via CSS

4. **Theme Persistence**:
   - Selected theme saved to localStorage
   - On app load, theme restored
   - System theme changes detected and applied in real-time

### Profile Management

1. **Editing Full Name**:
   - User clicks "Edit" button
   - Input field becomes editable
   - User types new name
   - Click "Save Changes"

2. **Data Flow**:
   ```typescript
   updateUserProfile(fullName)
     → Update user state in AuthContext
     → Save to localStorage (auth_user)
     → Save to localStorage (user_profile)
     → Navbar re-renders with new name
   ```

3. **Real-time Updates**:
   - AuthContext uses React state
   - Navbar consumes user from context
   - Profile updates trigger context update
   - All components re-render automatically

## 🎨 Styling

- **Framework**: Tailwind CSS v4
- **Theme**: Custom light/dark themes
- **Responsiveness**: Mobile-first approach
- **Components**: Custom components (no UI library for core features)
- **Icons**: Lucide React

## 📦 Dependencies

### Core
- React 18.3.1
- TypeScript (via Vite)
- Tailwind CSS 4.1.12

### UI/Icons
- lucide-react 0.487.0 (for icons)

### Build Tools
- Vite 6.3.5
- @vitejs/plugin-react 4.7.0

## 🧪 Testing the Application

### Test Authentication
1. Open application
2. Try invalid credentials → Should show error
3. Use valid credentials → Should log in
4. Refresh page → Should stay logged in
5. Logout → Should return to login

### Test CRUD
1. Click "Add New" → Create item
2. Verify item appears in table
3. Edit item → Save changes
4. Verify changes reflected
5. Delete item → Confirm deletion
6. Verify item removed
7. Refresh page → All changes should persist

### Test Search & Pagination
1. Enter search term → Results filter
2. Check URL → Should show `?search=term`
3. Navigate to page 2 → URL shows `?page=2`
4. Combine search + page → URL shows both
5. Refresh page → State restored
6. Clear search → Back to all results

### Test Theme
1. Click light theme → Theme changes
2. Refresh page → Theme persists
3. Click dark theme → Theme changes
4. Refresh page → Theme persists
5. Click system → Follows OS
6. Change OS theme → App theme updates
7. Refresh → System mode persists

### Test Profile
1. Go to Profile page
2. Click "Edit"
3. Change full name
4. Save changes
5. Check navbar → Name updated
6. Refresh page → Name persists

## 🔒 Security Notes

- This is a **demonstration application** for internship testing
- Uses hardcoded credentials (not suitable for production)
- No password hashing (localStorage is visible in DevTools)
- No server-side validation
- For real applications, implement:
  - Server-side authentication
  - Encrypted password storage
  - JWT tokens or session management
  - HTTPS
  - CSRF protection

## 📱 Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Issue: Login not working
- Ensure credentials are exactly: `admin` / `admin123`
- Check browser console for errors
- Verify localStorage is not disabled

### Issue: Data not persisting
- Check if localStorage is enabled in browser
- Check browser privacy settings
- Try in a different browser

### Issue: Theme not changing
- Check browser DevTools console for errors
- Verify localStorage access
- Try clearing browser cache

### Issue: Query strings not working
- Check browser URL bar
- Verify browser history is not disabled
- Try manual URL: `/?page=2&search=test`

## 📄 License

This project is for educational/internship testing purposes.

## 👨‍💻 Author

Created as an internship test application demonstrating:
- React best practices
- TypeScript usage
- State management patterns
- Browser API integration
- Responsive design
- Clean code architecture

---

**Note**: This application uses localStorage for simplicity. In a production environment, use a proper backend API with database storage, authentication servers, and security best practices.

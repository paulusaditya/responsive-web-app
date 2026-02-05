# Features Documentation

Complete feature documentation for the Internship Test Application.

---

## 1. Authentication System

### Overview
Secure login system with session persistence using localStorage.

### Features
- ✅ Login-only authentication (no registration)
- ✅ Hardcoded static credentials
- ✅ Session persistence across page refreshes
- ✅ Automatic login restoration
- ✅ Secure logout
- ✅ Protected routes

### Credentials
```
Username: admin
Password: admin123
```

### Implementation Details

**Login Process:**
1. User enters credentials
2. System validates against hardcoded credentials
3. On success:
   - User object created and stored in localStorage
   - React context updated
   - User redirected to dashboard
4. On failure:
   - Error message displayed
   - User remains on login page

**Session Persistence:**
- User data stored in localStorage as `auth_user`
- On app load, system checks for existing session
- If valid session found, user automatically logged in
- If no session, user redirected to login

**Route Protection:**
- `ProtectedRoute` component wraps authenticated pages
- Checks authentication status from context
- Redirects to login if not authenticated
- Shows protected content if authenticated

### User Object Structure
```typescript
{
  username: string;    // User's username
  fullName: string;    // User's display name
}
```

### localStorage Keys
- `auth_user`: Current user object
- `user_profile`: User profile data

---

## 2. CRUD System

### Overview
Full Create, Read, Update, Delete operations using localStorage.

### Features
- ✅ Create new items with validation
- ✅ View items in paginated table
- ✅ Update existing items
- ✅ Delete items with confirmation
- ✅ All operations persist to localStorage
- ✅ 15 sample items included

### Data Structure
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

### Operations

#### Create
- Click "Add New" button
- Fill modal form with required fields
- Submit creates item with unique ID
- New item appears in table immediately
- Data saved to localStorage

#### Read
- Items displayed in responsive table
- Shows 10 items per page
- Columns: Name, Email, Role, Status, Actions
- Sorting by creation date

#### Update
- Click edit icon on any row
- Modal opens with current values pre-filled
- Modify fields as needed
- Submit updates item in localStorage
- Table refreshes with new data

#### Delete
- Click delete icon on any row
- Confirmation dialog appears
- On confirm, item removed from localStorage
- Table updates immediately

### Sample Data
15 pre-populated items including:
- Developers
- Designers
- Managers
- Testers
- Product Owners

### Validation
- Name: Required
- Email: Required, must be valid email format
- Role: Required
- Status: Required, dropdown selection

### localStorage Key
- `crud_items`: Array of all items

---

## 3. Search & Filter

### Overview
Real-time search with URL persistence.

### Features
- ✅ Instant search results
- ✅ Case-insensitive matching
- ✅ Multi-field search
- ✅ URL persistence
- ✅ No results message

### Search Fields
Search queries match against:
1. **Name** - Person's full name
2. **Email** - Email address
3. **Role** - Job title

### Implementation
```typescript
// Search is case-insensitive
const results = items.filter(item =>
  item.name.toLowerCase().includes(keyword) ||
  item.email.toLowerCase().includes(keyword) ||
  item.role.toLowerCase().includes(keyword)
);
```

### Search Behavior
- **Instant Results**: Updates as you type
- **Resets Pagination**: Automatically goes to page 1
- **URL Update**: Search term added to URL
- **Persistent**: Survives page refresh

### URL Format
```
?search=keyword
?search=john
?search=developer
```

### Edge Cases
- Empty search shows all items
- No results shows "No results found"
- Special characters handled correctly
- Whitespace trimmed

---

## 4. Pagination

### Overview
Custom pagination system with URL state management.

### Features
- ✅ 10 items per page
- ✅ Smart page number display
- ✅ Previous/Next navigation
- ✅ URL persistence
- ✅ No external library

### Configuration
```typescript
const ITEMS_PER_PAGE = 10;
```

### Page Display Logic
Shows:
- First page (always)
- Last page (always)
- Current page (always)
- Adjacent pages (current ± 1)
- Ellipsis (...) for gaps

**Example:**
- 20 pages, on page 10: `[1] ... [9] [10] [11] ... [20]`
- 5 pages, on page 3: `[1] [2] [3] [4] [5]`

### Navigation Controls
- **Previous Button**: Disabled on first page
- **Next Button**: Disabled on last page
- **Page Numbers**: Click to jump to page
- **Auto-scroll**: Scrolls to top on page change

### URL Format
```
?page=1    → First page (default, not shown in URL)
?page=2    → Second page
?page=3    → Third page
```

### Pagination + Search
```
?page=2&search=developer
```

### Edge Cases
- Page 0 or negative → Defaults to page 1
- Page > total pages → Shows last page
- Empty results → Shows appropriate message

---

## 5. URL Query String State

### Overview
Complete application state in URL for shareability and persistence.

### Features
- ✅ Page number in URL
- ✅ Search term in URL
- ✅ Bookmarkable URLs
- ✅ Shareable links
- ✅ Browser back/forward support
- ✅ State restoration on refresh

### URL Examples
```
/                           → Default state
/?page=3                    → Page 3
/?search=john               → Search for "john"
/?page=2&search=developer   → Page 2 of "developer" results
```

### Implementation
```typescript
// Writing to URL
const params = new URLSearchParams();
if (page > 1) params.set('page', page.toString());
if (search) params.set('search', search);
window.history.pushState({}, '', `?${params.toString()}`);

// Reading from URL
const params = new URLSearchParams(window.location.search);
const page = parseInt(params.get('page') || '1');
const search = params.get('search') || '';
```

### Benefits
- **Bookmarkable**: Save any state
- **Shareable**: Send exact view to others
- **Persistent**: Survives refresh
- **History**: Browser back/forward works
- **Clean**: Default values not shown

### State Restoration
On page load:
1. Parse URL query parameters
2. Extract page and search values
3. Set initial component state
4. Render with restored state

---

## 6. Theme System

### Overview
Complete theme management with OS integration.

### Modes

#### Light Theme
- Fixed light color scheme
- Best for bright environments
- High contrast
- Classic look

#### Dark Theme
- Fixed dark color scheme
- Best for low-light environments
- Reduced eye strain
- Modern look

#### System Theme (Default)
- Follows OS preference
- Automatically detects OS theme
- Responds to OS changes in real-time
- Best of both worlds

### Features
- ✅ Three theme modes
- ✅ OS theme detection
- ✅ Real-time OS theme updates
- ✅ Preference persistence
- ✅ Instant switching
- ✅ No flash on load

### Implementation

**OS Theme Detection:**
```typescript
const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
const isDark = mediaQuery.matches;

// Listen for changes
mediaQuery.addEventListener('change', (e) => {
  setSystemTheme(e.matches ? 'dark' : 'light');
});
```

**Theme Application:**
```typescript
// Calculate effective theme
const effectiveTheme = theme === 'system' ? systemTheme : theme;

// Apply to document
document.documentElement.classList.add(effectiveTheme);
```

**Tailwind Integration:**
```tsx
// Components use dark: variants
<div className="bg-white dark:bg-gray-800">
```

### Theme Switcher UI

**Desktop:**
- Three buttons in navbar
- Sun icon = Light
- Moon icon = Dark
- Monitor icon = System
- Active state highlighted

**Mobile:**
- Buttons in user dropdown
- Same icon system
- Tap to switch

### localStorage Key
- `theme_preference`: Selected theme ('light' | 'dark' | 'system')

### Color Scheme
- Custom CSS variables in `theme.css`
- Separate light and dark palettes
- Smooth transitions

---

## 7. Profile Management

### Overview
User profile editing with real-time updates.

### Features
- ✅ Edit full name
- ✅ Real-time navbar update
- ✅ Persistence across sessions
- ✅ Success notifications
- ✅ Cancel/save controls

### Editable Fields
- **Full Name**: User's display name (editable)
- **Username**: Login username (read-only)

### Edit Flow
1. Navigate to Profile page
2. Click "Edit" button
3. Input becomes editable
4. Type new name
5. Click "Save Changes" or "Cancel"
6. If saved:
   - Success message appears
   - Navbar updates immediately
   - Data saved to localStorage
7. If cancelled:
   - Changes discarded
   - Original value restored

### Real-time Updates
- Profile page updates → AuthContext state updates
- All components consuming AuthContext re-render
- Navbar shows new name immediately
- No page refresh needed

### Persistence
Updated in two places:
1. `auth_user` → Current session
2. `user_profile` → Persistent preference

On next login:
- System checks for saved profile
- Applies saved name to new session

### UI Features
- Large avatar placeholder
- Gradient header
- Clear form layout
- Success feedback
- Info messages
- Responsive design

---

## 8. Responsive Design

### Overview
Mobile-first responsive design using Tailwind CSS.

### Breakpoints

#### Mobile (< 768px)
- Stacked layouts
- Hamburger menu
- Full-width components
- Touch-friendly buttons (44px min)
- Theme switcher in dropdown
- Horizontal scrolling tables
- Simplified navigation

#### Tablet (768px - 1024px)
- Two-column layouts
- Condensed navigation
- Optimized spacing
- Readable tables
- Balanced UI

#### Desktop (> 1024px)
- Multi-column layouts
- Full navigation bar
- Expanded tables
- Hover states
- Keyboard navigation
- Optimal use of space

### Responsive Features

**Navbar:**
- Desktop: Full nav + theme switcher visible
- Tablet: Compact nav
- Mobile: Hamburger menu

**Tables:**
- Desktop: All columns visible
- Tablet: All columns, tighter spacing
- Mobile: Horizontal scroll

**Forms:**
- Desktop: Side-by-side fields
- Mobile: Stacked fields

**Modals:**
- Desktop: Centered, max-width
- Mobile: Full-width, bottom sheet style

### Testing
Use Chrome DevTools device toolbar (Ctrl+Shift+M) to test:
- iPhone SE (375px)
- iPhone 12 Pro (390px)
- iPad (768px)
- iPad Pro (1024px)
- Desktop (1920px)

---

## 9. Data Persistence

### Overview
Complete data persistence using localStorage.

### Persisted Data

#### Authentication
- User session
- Login state
- Auto-login on return

#### CRUD Items
- All created items
- All modifications
- All deletions

#### User Profile
- Full name preference
- Carries across sessions

#### Theme Preference
- Selected theme mode
- Restored on load

#### URL State
- Via browser history
- Bookmarkable
- Shareable

### Storage Limits
- Browser limit: 5-10MB
- Current usage: ~1KB per 15 items
- Thousands of items supported

### Data Lifecycle

**On App Start:**
1. Load theme preference
2. Check for user session
3. If logged in, load user data
4. Initialize CRUD data if needed

**During Usage:**
- Every change immediately saved
- No manual save required
- Real-time synchronization

**On App Close:**
- Data remains in localStorage
- Available on next visit
- No data loss

### Clearing Data
```javascript
// Via browser console
localStorage.clear();
location.reload();
```

### Data Export/Import
Not currently implemented, but data is accessible:
```javascript
// Export all data
const data = {
  auth: localStorage.getItem('auth_user'),
  items: localStorage.getItem('crud_items'),
  theme: localStorage.getItem('theme_preference'),
  profile: localStorage.getItem('user_profile')
};
console.log(JSON.stringify(data, null, 2));
```

---

## 10. User Interface

### Design System

**Colors:**
- Primary: Blue (#3B82F6)
- Success: Green
- Error: Red
- Warning: Yellow
- Neutral: Gray scale

**Typography:**
- Base size: 16px
- Headings: Medium weight
- Body: Normal weight
- Monospace: Code/credentials

**Spacing:**
- Base unit: 4px
- Consistent padding/margins
- Comfortable touch targets

**Borders:**
- Rounded corners (0.625rem)
- Subtle borders
- Shadow for depth

### Components

**Buttons:**
- Primary: Blue, white text
- Secondary: White, gray text
- Danger: Red (delete actions)
- Disabled: Reduced opacity

**Forms:**
- Clear labels
- Helpful placeholders
- Validation messages
- Focus indicators

**Tables:**
- Striped rows
- Hover effects
- Action buttons
- Status badges

**Modals:**
- Overlay backdrop
- Centered content
- Close button
- Keyboard support (ESC)

**Dropdown:**
- Custom implementation
- Click outside to close
- Keyboard navigation
- Smooth animations

### Accessibility
- Semantic HTML
- Keyboard navigation
- Focus indicators
- ARIA labels (where needed)
- Color contrast (WCAG AA)

---

## Feature Matrix

| Feature | Implemented | Persistent | Responsive | Tested |
|---------|-------------|------------|------------|--------|
| Authentication | ✅ | ✅ | ✅ | ✅ |
| Login | ✅ | ✅ | ✅ | ✅ |
| Logout | ✅ | N/A | ✅ | ✅ |
| Protected Routes | ✅ | N/A | ✅ | ✅ |
| Create Items | ✅ | ✅ | ✅ | ✅ |
| Read Items | ✅ | ✅ | ✅ | ✅ |
| Update Items | ✅ | ✅ | ✅ | ✅ |
| Delete Items | ✅ | ✅ | ✅ | ✅ |
| Search | ✅ | ✅ (URL) | ✅ | ✅ |
| Pagination | ✅ | ✅ (URL) | ✅ | ✅ |
| URL State | ✅ | ✅ | ✅ | ✅ |
| Light Theme | ✅ | ✅ | ✅ | ✅ |
| Dark Theme | ✅ | ✅ | ✅ | ✅ |
| System Theme | ✅ | ✅ | ✅ | ✅ |
| Profile Edit | ✅ | ✅ | ✅ | ✅ |
| Navbar | ✅ | N/A | ✅ | ✅ |
| Dropdown | ✅ | N/A | ✅ | ✅ |

---

## Future Enhancements

### Potential Additions
- [ ] User registration
- [ ] Password reset
- [ ] Email verification
- [ ] Multi-user support
- [ ] Role-based access
- [ ] Advanced search filters
- [ ] Column sorting
- [ ] Data export (CSV/JSON)
- [ ] Bulk operations
- [ ] Undo/redo
- [ ] Keyboard shortcuts
- [ ] Drag & drop
- [ ] File uploads
- [ ] Notifications
- [ ] Activity log
- [ ] API integration

---

**Last Updated:** February 2026

For implementation details, see ARCHITECTURE.md

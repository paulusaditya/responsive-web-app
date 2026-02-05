# Testing Guide - Quick Reference

Quick reference for testing all features of the Internship Test Application.

## Test Credentials

```
Username: admin
Password: admin123
```

---

## 1. Authentication Testing

### Test Login Flow
```
1. Open app → Should see login page
2. Enter wrong credentials → Should see error
3. Enter correct credentials → Should login and see dashboard
4. Check localStorage → Should have 'auth_user' key
```

### Test Session Persistence
```
1. Login successfully
2. Refresh page (F5) → Should stay logged in
3. Close browser
4. Reopen → Should still be logged in
```

### Test Logout
```
1. Click user dropdown (top-right)
2. Click "Logout"
3. Should return to login page
4. Check localStorage → 'auth_user' should be removed
5. Try to access dashboard → Should redirect to login
```

---

## 2. CRUD Testing

### Create (Add)
```
1. Click "Add New" button
2. Fill form:
   - Name: "Test User"
   - Email: "test@example.com"
   - Role: "Tester"
   - Status: "Active"
3. Click "Create"
4. Should see new item in table
5. Refresh page → Item should persist
```

### Read (View)
```
1. Check table shows items
2. Navigate through pages
3. Each page should show 10 items
4. Item details should be visible
```

### Update (Edit)
```
1. Click edit icon (pencil) on any row
2. Change name to "Updated Name"
3. Click "Update"
4. Row should update immediately
5. Refresh page → Changes should persist
```

### Delete
```
1. Click delete icon (trash) on any row
2. Confirm deletion
3. Item should disappear from table
4. Refresh page → Item should stay deleted
```

### Check Persistence
```
Open DevTools (F12) → Application → localStorage
Look for key: 'crud_items'
Value should be array of all items
```

---

## 3. Search & Filter Testing

### Basic Search
```
1. Type "john" in search box
2. Results should filter immediately
3. Only items with "john" in name/email/role should show
4. URL should update: ?search=john
```

### Search Different Fields
```
Test searching by:
- Name: "alice"
- Email: "example"
- Role: "developer"
Each should filter correctly
```

### Search Persistence
```
1. Search for "developer"
2. Copy URL from browser
3. Open URL in new tab
4. Should show same search results
```

### Clear Search
```
1. Search for something
2. Clear search box
3. Should show all items again
4. URL should reset (no ?search parameter)
```

---

## 4. Pagination Testing

### Navigate Pages
```
1. Should start on page 1
2. Click "Next" → Go to page 2
3. URL should show: ?page=2
4. Click page number → Jump to that page
5. Click "Previous" → Go back
```

### Page Persistence
```
1. Navigate to page 3
2. URL shows: ?page=3
3. Refresh page
4. Should stay on page 3
5. Copy URL, open in new tab
6. Should open on page 3
```

### Pagination with Search
```
1. Search for "developer"
2. Should reset to page 1
3. URL: ?search=developer
4. If results > 10, navigate to page 2
5. URL: ?page=2&search=developer
6. Refresh → Both search and page persist
```

### Edge Cases
```
- First page: "Previous" should be disabled
- Last page: "Next" should be disabled
- Empty search results: Should show "No results found"
- Page number in URL > total pages: Should handle gracefully
```

---

## 5. Theme Testing

### Switch Between Themes
```
1. Click Sun icon → Light theme
2. Page should be light colored
3. Click Moon icon → Dark theme
4. Page should be dark colored
5. Click Monitor icon → System theme
6. Should match OS theme
```

### Theme Persistence
```
1. Select "Light" theme
2. Refresh page → Should stay light
3. Close and reopen browser → Should stay light
4. Check localStorage → 'theme_preference': 'light'
```

### System Theme Mode
```
1. Click "System" (Monitor icon)
2. Change OS theme (System Preferences/Settings):
   - Mac: System Preferences → Appearance
   - Windows: Settings → Personalization → Colors
   - Linux: Varies by desktop environment
3. App theme should change automatically
4. Refresh → Should stay in system mode
```

### Mobile Theme Switcher
```
1. Resize window to mobile (< 640px)
2. Sun/Moon/Monitor icons move to dropdown
3. Click user avatar → Dropdown opens
4. Theme buttons should be at top
5. Switching themes should work same as desktop
```

---

## 6. Profile Testing

### Edit Profile
```
1. Click "Profile" in navbar
2. Click "Edit" button
3. Change full name to "Test Administrator"
4. Click "Save Changes"
5. Success message should appear
6. Check navbar → Name should update immediately
```

### Profile Persistence
```
1. Change name on profile page
2. Save changes
3. Navigate to Dashboard
4. Check navbar → New name visible
5. Refresh page → Name persists
6. Check localStorage → 'auth_user' has new name
```

### Cancel Edit
```
1. Click "Edit"
2. Change name
3. Click "Cancel"
4. Name should revert to original
5. No changes saved
```

---

## 7. Responsive Design Testing

### Desktop (> 1024px)
```
✓ Full navbar with theme switcher visible
✓ Table shows all columns
✓ Pagination horizontal
✓ Dropdown on hover
```

### Tablet (768px - 1024px)
```
✓ Navbar adapts
✓ Table still readable
✓ Theme switcher still visible
✓ Touch-friendly buttons
```

### Mobile (< 768px)
```
✓ Hamburger menu appears
✓ User name may hide on small screens
✓ Theme switcher in dropdown
✓ Table scrolls horizontally
✓ Forms stack vertically
✓ Buttons are large enough for touch
```

### Test Responsive
```
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different devices:
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - iPad Pro (1024px)
4. Check all pages work correctly
```

---

## 8. URL State Testing

### Manual URL Testing
```
Try these URLs directly:

/?page=1
→ Should show page 1

/?page=5
→ Should show page 5

/?search=john
→ Should show search results for "john"

/?page=2&search=developer
→ Should show page 2 of "developer" results

/?page=999
→ Should handle gracefully (show last page or empty)

/?search=nonexistent
→ Should show "No results found"
```

### Browser Navigation
```
1. Navigate to page 3
2. Search for something
3. Navigate to page 2 of results
4. Click browser back button → Should go back through history
5. Click browser forward button → Should go forward
6. Each step should restore exact state
```

### Bookmarking
```
1. Navigate to specific page with search
2. Bookmark the page (Ctrl+D)
3. Close browser
4. Open bookmark
5. Should restore exact state
```

---

## 9. Edge Cases & Error Handling

### Empty States
```
- Delete all items → Should show "No data available"
- Search for non-existent → Should show "No results found"
- Page 1 should always exist even if empty
```

### Invalid Input
```
- Try login without credentials → Should show error
- Try empty form in CRUD → Required fields should prevent submit
- Invalid email format → HTML5 validation should catch
```

### Boundary Testing
```
- Navigate to page 0 → Should default to page 1
- Navigate to page > total → Should handle gracefully
- Very long search query → Should work
- Special characters in search → Should work
- Items with special characters → Should display correctly
```

---

## 10. Performance Testing

### Load Testing
```
1. Add 50+ items
2. Search should still be instant
3. Pagination should work smoothly
4. No noticeable lag
```

### localStorage Size
```
Open DevTools → Application → localStorage
Check size of data:
- Should be < 100KB for normal usage
- Browser limit is ~5-10MB
```

---

## Quick Test Script

**5-Minute Smoke Test:**
```
1. Login → ✓ Works
2. Add item → ✓ Appears
3. Edit item → ✓ Updates
4. Delete item → ✓ Removes
5. Search → ✓ Filters
6. Pagination → ✓ Navigates
7. Refresh → ✓ State persists
8. Theme → ✓ Switches
9. Profile → ✓ Updates name
10. Logout → ✓ Returns to login
```

**15-Minute Full Test:**
```
- All CRUD operations
- Search with multiple keywords
- Navigate through multiple pages
- Test all three themes
- Edit profile multiple times
- Test responsive on 3 screen sizes
- Test URL state with refresh
- Test browser back/forward
- Check localStorage in DevTools
- Test logout and re-login
```

---

## Debugging Checklist

If something doesn't work:

```
1. Open browser console (F12) → Check for errors
2. Check Network tab → Look for failed requests
3. Check Application → localStorage → Verify data
4. Try in incognito mode → Rule out extensions
5. Try different browser → Rule out browser issues
6. Clear localStorage → Start fresh
7. Check terminal → Look for server errors
```

---

## Expected localStorage Keys

After full usage, you should see:
```
auth_user           → Current logged-in user
user_profile        → User's full name
theme_preference    → Selected theme (light/dark/system)
crud_items          → Array of all CRUD items
```

---

## Automated Testing Checklist

You can copy this checklist to test systematically:

### Authentication
- [ ] Login with valid credentials
- [ ] Login with invalid credentials shows error
- [ ] Session persists after refresh
- [ ] Logout works correctly
- [ ] Protected routes redirect to login

### CRUD
- [ ] Create new item
- [ ] Read/view items in table
- [ ] Update existing item
- [ ] Delete item with confirmation
- [ ] All changes persist after refresh

### Search
- [ ] Search filters results
- [ ] Search is case-insensitive
- [ ] Clear search shows all results
- [ ] Search updates URL
- [ ] Search state persists on refresh

### Pagination
- [ ] Navigate through pages
- [ ] Page number in URL
- [ ] Pagination state persists
- [ ] Previous/Next buttons work
- [ ] Page numbers are clickable

### Query Strings
- [ ] ?page=N works
- [ ] ?search=term works
- [ ] Combined ?page=N&search=term works
- [ ] URL state restores on refresh
- [ ] Browser back/forward works

### Theme
- [ ] Light theme works
- [ ] Dark theme works
- [ ] System theme follows OS
- [ ] Theme persists after refresh
- [ ] Theme stored in localStorage

### Profile
- [ ] Edit full name
- [ ] Changes reflected in navbar
- [ ] Changes persist after refresh
- [ ] Cancel button works

### Responsive
- [ ] Works on mobile (< 768px)
- [ ] Works on tablet (768-1024px)
- [ ] Works on desktop (> 1024px)
- [ ] Touch-friendly on mobile

---

## Success Criteria

The application passes testing if:

✅ All CRUD operations work and persist  
✅ Search filters correctly and persists in URL  
✅ Pagination works and persists in URL  
✅ Authentication persists across refreshes  
✅ Theme switching works and persists  
✅ Profile updates reflect immediately  
✅ Responsive design works on all screen sizes  
✅ No console errors  
✅ All data persists in localStorage  
✅ URL state can be bookmarked/shared  

---

**Last Updated:** February 2026

For detailed troubleshooting, see SETUP.md

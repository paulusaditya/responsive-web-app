import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import { initializeFromQueryParams, updateQueryParams } from './utils/queryParams';

/**
 * Main App Component
 * Features:
 * - Authentication with localStorage persistence
 * - Theme switching (light/dark/system)
 * - URL query string state management
 * - Full CRUD operations
 * - Responsive design
 */
function AppContent() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [pageNumber, setPageNumber] = useState(1);

  // Initialize state from URL on mount
  useEffect(() => {
    const params = initializeFromQueryParams();
    setSearchQuery(params.search);
    setPageNumber(params.page);
  }, []);

  // Handle search query changes
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    // Reset to page 1 when search changes
    setPageNumber(1);
    updateQueryParams(1, query);
  };

  // Handle page number changes
  const handlePageChange = (page: number) => {
    setPageNumber(page);
    updateQueryParams(page, searchQuery);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle navigation between pages
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    // Reset query params when navigating away from dashboard
    if (page !== 'dashboard') {
      setSearchQuery('');
      setPageNumber(1);
      updateQueryParams(1, '');
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
        
        <main>
          {currentPage === 'dashboard' && (
            <Dashboard
              searchQuery={searchQuery}
              currentPage={pageNumber}
              onSearchChange={handleSearchChange}
              onPageChange={handlePageChange}
            />
          )}
          {currentPage === 'profile' && <Profile />}
        </main>
      </div>
    </ProtectedRoute>
  );
}

/**
 * Root App Component with Providers
 */
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

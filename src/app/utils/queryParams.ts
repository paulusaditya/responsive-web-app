/**
 * Query Parameter Utility Functions
 * Manages URL query string state for pagination and search
 * Enables state persistence across page refreshes
 */

/**
 * Get query parameters from URL
 */
export function getQueryParams(): { page: number; search: string } {
  const params = new URLSearchParams(window.location.search);
  const page = parseInt(params.get('page') || '1', 10);
  const search = params.get('search') || '';

  return {
    page: page > 0 ? page : 1,
    search
  };
}

/**
 * Update URL with new query parameters without page reload
 */
export function updateQueryParams(page: number, search: string): void {
  const params = new URLSearchParams();
  
  // Only add params if they're not default values
  if (page > 1) {
    params.set('page', page.toString());
  }
  
  if (search.trim()) {
    params.set('search', search.trim());
  }

  const newUrl = params.toString()
    ? `${window.location.pathname}?${params.toString()}`
    : window.location.pathname;

  window.history.pushState({}, '', newUrl);
}

/**
 * Initialize state from URL query parameters
 */
export function initializeFromQueryParams(): { page: number; search: string } {
  return getQueryParams();
}

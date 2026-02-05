/**
 * Storage Utility Functions
 * Handles localStorage operations for CRUD data
 */

export interface Item {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

const STORAGE_KEY = 'crud_items';

/**
 * Initialize localStorage with sample data if empty
 */
export function initializeStorage(): void {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    const sampleData: Item[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'Developer',
        status: 'active',
        createdAt: '2024-01-15T10:30:00Z'
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        role: 'Designer',
        status: 'active',
        createdAt: '2024-01-16T14:20:00Z'
      },
      {
        id: '3',
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        role: 'Manager',
        status: 'inactive',
        createdAt: '2024-01-17T09:15:00Z'
      },
      {
        id: '4',
        name: 'Alice Williams',
        email: 'alice.williams@example.com',
        role: 'Developer',
        status: 'active',
        createdAt: '2024-01-18T11:45:00Z'
      },
      {
        id: '5',
        name: 'Charlie Brown',
        email: 'charlie.brown@example.com',
        role: 'Tester',
        status: 'active',
        createdAt: '2024-01-19T13:00:00Z'
      },
      {
        id: '6',
        name: 'Diana Prince',
        email: 'diana.prince@example.com',
        role: 'Product Owner',
        status: 'active',
        createdAt: '2024-01-20T08:30:00Z'
      },
      {
        id: '7',
        name: 'Evan Davis',
        email: 'evan.davis@example.com',
        role: 'Developer',
        status: 'inactive',
        createdAt: '2024-01-21T15:20:00Z'
      },
      {
        id: '8',
        name: 'Fiona Garcia',
        email: 'fiona.garcia@example.com',
        role: 'Designer',
        status: 'active',
        createdAt: '2024-01-22T10:10:00Z'
      },
      {
        id: '9',
        name: 'George Martinez',
        email: 'george.martinez@example.com',
        role: 'Developer',
        status: 'active',
        createdAt: '2024-01-23T12:40:00Z'
      },
      {
        id: '10',
        name: 'Hannah Lee',
        email: 'hannah.lee@example.com',
        role: 'Manager',
        status: 'active',
        createdAt: '2024-01-24T09:50:00Z'
      },
      {
        id: '11',
        name: 'Ivan Rodriguez',
        email: 'ivan.rodriguez@example.com',
        role: 'Tester',
        status: 'inactive',
        createdAt: '2024-01-25T14:30:00Z'
      },
      {
        id: '12',
        name: 'Julia Anderson',
        email: 'julia.anderson@example.com',
        role: 'Developer',
        status: 'active',
        createdAt: '2024-01-26T11:15:00Z'
      },
      {
        id: '13',
        name: 'Kevin Taylor',
        email: 'kevin.taylor@example.com',
        role: 'Designer',
        status: 'active',
        createdAt: '2024-01-27T10:00:00Z'
      },
      {
        id: '14',
        name: 'Laura Thomas',
        email: 'laura.thomas@example.com',
        role: 'Product Owner',
        status: 'active',
        createdAt: '2024-01-28T13:25:00Z'
      },
      {
        id: '15',
        name: 'Michael Moore',
        email: 'michael.moore@example.com',
        role: 'Manager',
        status: 'active',
        createdAt: '2024-01-29T15:45:00Z'
      }
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
  }
}

/**
 * Get all items from localStorage
 */
export function getAllItems(): Item[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

/**
 * Get a single item by ID
 */
export function getItemById(id: string): Item | undefined {
  const items = getAllItems();
  return items.find(item => item.id === id);
}

/**
 * Create a new item
 */
export function createItem(item: Omit<Item, 'id' | 'createdAt'>): Item {
  const items = getAllItems();
  const newItem: Item = {
    ...item,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  };
  items.push(newItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return newItem;
}

/**
 * Update an existing item
 */
export function updateItem(id: string, updates: Partial<Omit<Item, 'id' | 'createdAt'>>): Item | null {
  const items = getAllItems();
  const index = items.findIndex(item => item.id === id);
  
  if (index === -1) return null;
  
  items[index] = { ...items[index], ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return items[index];
}

/**
 * Delete an item
 */
export function deleteItem(id: string): boolean {
  const items = getAllItems();
  const filteredItems = items.filter(item => item.id !== id);
  
  if (filteredItems.length === items.length) return false;
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredItems));
  return true;
}

/**
 * Search items by keyword (searches name, email, and role)
 */
export function searchItems(keyword: string): Item[] {
  const items = getAllItems();
  const lowerKeyword = keyword.toLowerCase().trim();
  
  if (!lowerKeyword) return items;
  
  return items.filter(item =>
    item.name.toLowerCase().includes(lowerKeyword) ||
    item.email.toLowerCase().includes(lowerKeyword) ||
    item.role.toLowerCase().includes(lowerKeyword)
  );
}

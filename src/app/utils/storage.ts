import { Expense, Person } from '../types/expense';

const STORAGE_KEY = 'shared_expenses';

// Migration map from old to new person names
const PERSON_MIGRATION: Record<string, Person> = {
  'A': 'Rajeev',
  'B': 'Nagaraj',
  'C': 'Sanket',
};

export function getExpenses(): Expense[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const expenses = JSON.parse(data);
    
    // Migrate old person names to new ones
    const migratedExpenses = expenses.map((expense: any) => {
      if (PERSON_MIGRATION[expense.person]) {
        return {
          ...expense,
          person: PERSON_MIGRATION[expense.person],
          category: expense.category || 'Other', // Add default category if missing
        };
      }
      return {
        ...expense,
        category: expense.category || 'Other', // Add default category if missing
      };
    });
    
    // Save migrated data
    if (JSON.stringify(expenses) !== JSON.stringify(migratedExpenses)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migratedExpenses));
    }
    
    return migratedExpenses;
  } catch (error) {
    console.error('Error loading expenses:', error);
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error('Error saving expenses:', error);
  }
}

export function addExpense(expense: Expense): void {
  const expenses = getExpenses();
  expenses.push(expense);
  saveExpenses(expenses);
}

export function deleteExpense(id: string): void {
  const expenses = getExpenses();
  const filtered = expenses.filter(e => e.id !== id);
  saveExpenses(filtered);
}
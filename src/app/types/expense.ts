export type Person = 'Rajeev' | 'Nagaraj' | 'Sanket';

export type ExpenseCategory = 'Ration' | 'Vegetables' | 'Utilities' | 'Transport' | 'Entertainment' | 'Other';

export interface Expense {
  id: string;
  person: Person;
  amount: number;
  description: string;
  category: ExpenseCategory;
  date: string; // ISO date string
  createdAt: string;
}

export interface Settlement {
  from: Person;
  to: Person;
  amount: number;
}

export const PERSON_COLORS = {
  Rajeev: { bg: 'bg-blue-500', light: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-500' },
  Nagaraj: { bg: 'bg-purple-500', light: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-500' },
  Sanket: { bg: 'bg-green-500', light: 'bg-green-100', text: 'text-green-800', border: 'border-green-500' },
};

export const CATEGORY_ICONS = {
  Ration: '🛒',
  Vegetables: '🥬',
  Utilities: '💡',
  Transport: '🚗',
  Entertainment: '🎬',
  Other: '📝',
};
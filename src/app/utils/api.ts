import { projectId, publicAnonKey } from '/utils/supabase/info';
import { Expense } from '../types/expense';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-ec5de4b0`;

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`,
};

export async function fetchExpenses(): Promise<Expense[]> {
  try {
    const response = await fetch(`${BASE_URL}/expenses`, { headers });
    const data = await response.json();
    
    if (!data.success) {
      console.error('Error fetching expenses from server:', data.error);
      return [];
    }
    
    return data.expenses || [];
  } catch (error) {
    console.error('Error fetching expenses:', error);
    return [];
  }
}

export async function addExpense(expense: Expense): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/expenses`, {
      method: 'POST',
      headers,
      body: JSON.stringify(expense),
    });
    
    const data = await response.json();
    
    if (!data.success) {
      console.error('Error adding expense to server:', data.error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error adding expense:', error);
    return false;
  }
}

export async function deleteExpenseAPI(id: string): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/expenses/${id}`, {
      method: 'DELETE',
      headers,
    });
    
    const data = await response.json();
    
    if (!data.success) {
      console.error('Error deleting expense from server:', data.error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error deleting expense:', error);
    return false;
  }
}

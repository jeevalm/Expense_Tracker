import { useState, useEffect } from 'react';
import { Expense } from '../types/expense';
import { fetchExpenses } from '../utils/api';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const loadExpenses = async () => {
    setLoading(true);
    const data = await fetchExpenses();
    setExpenses(data);
    setLoading(false);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  return { expenses, loading, refreshExpenses: loadExpenses };
}
import { ExpenseForm } from '../components/ExpenseForm';
import { ExpenseList } from '../components/ExpenseList';
import { useExpenses } from '../hooks/useExpenses';

export function ExpensesPage() {
  const { expenses, loading, refreshExpenses } = useExpenses();

  return (
    <>
      <ExpenseList 
        expenses={expenses} 
        onExpenseDeleted={refreshExpenses} 
        loading={loading}
      />
      <ExpenseForm onExpenseAdded={refreshExpenses} />
    </>
  );
}
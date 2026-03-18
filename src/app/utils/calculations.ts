import { Expense, Person, Settlement } from '../types/expense';

export function calculateMonthlyReport(expenses: Expense[], year: number, month: number) {
  // Filter expenses for the selected month
  const monthExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getFullYear() === year && expenseDate.getMonth() === month;
  });

  // Calculate total spent by each person
  const totals: Record<Person, number> = { Rajeev: 0, Nagaraj: 0, Sanket: 0 };
  monthExpenses.forEach(expense => {
    totals[expense.person] += expense.amount;
  });

  // Calculate total and equal share
  const grandTotal = totals.Rajeev + totals.Nagaraj + totals.Sanket;
  const equalShare = grandTotal / 3;

  // Calculate balances (positive means overpaid, negative means underpaid)
  const balances: Record<Person, number> = {
    Rajeev: totals.Rajeev - equalShare,
    Nagaraj: totals.Nagaraj - equalShare,
    Sanket: totals.Sanket - equalShare,
  };

  // Calculate settlements
  const settlements: Settlement[] = [];
  const people: Person[] = ['Rajeev', 'Nagaraj', 'Sanket'];
  const balancesCopy = { ...balances };

  // Simple settlement algorithm
  for (const debtor of people) {
    if (balancesCopy[debtor] < -0.01) { // owes money
      for (const creditor of people) {
        if (balancesCopy[creditor] > 0.01) { // is owed money
          const amount = Math.min(-balancesCopy[debtor], balancesCopy[creditor]);
          if (amount > 0.01) {
            settlements.push({
              from: debtor,
              to: creditor,
              amount: Math.round(amount * 100) / 100,
            });
            balancesCopy[debtor] += amount;
            balancesCopy[creditor] -= amount;
          }
        }
      }
    }
  }

  return {
    monthExpenses,
    totals,
    grandTotal,
    equalShare,
    balances,
    settlements,
  };
}

export function getAvailableMonths(expenses: Expense[]): { year: number; month: number; label: string }[] {
  const monthsSet = new Set<string>();
  
  expenses.forEach(expense => {
    const date = new Date(expense.date);
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    monthsSet.add(key);
  });

  const months = Array.from(monthsSet).map(key => {
    const [year, month] = key.split('-').map(Number);
    const date = new Date(year, month, 1);
    return {
      year,
      month,
      label: date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' }),
    };
  });

  // Sort by date descending
  months.sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    return b.month - a.month;
  });

  return months;
}
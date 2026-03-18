import { MonthlyReport } from '../components/MonthlyReport';
import { useExpenses } from '../hooks/useExpenses';
import { motion } from 'motion/react';

export function ReportPage() {
  const { expenses, loading } = useExpenses();

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-2xl shadow-lg p-8 text-center"
      >
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <p className="text-gray-600">Loading report data...</p>
      </motion.div>
    );
  }

  return <MonthlyReport expenses={expenses} />;
}
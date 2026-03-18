import { Expense, PERSON_COLORS, CATEGORY_ICONS } from "../types/expense";
import {
  calculateMonthlyReport,
  getAvailableMonths,
} from "../utils/calculations";
import { useState } from "react";
import {
  ArrowRight,
  TrendingUp,
  DollarSign,
  Calendar,
  Eye,
  EyeOff,
} from "lucide-react";
import { motion } from "motion/react";
import { Calendar as CalendarComponent } from "./Calendar";

interface MonthlyReportProps {
  expenses: Expense[];
}

export function MonthlyReport({ expenses }: MonthlyReportProps) {
  const availableMonths = getAvailableMonths(expenses);
  const currentDate = new Date();

  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth());
  const [filterMode, setFilterMode] = useState<"all" | "custom">("all");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [showAll, setShowAll] = useState(false);

  if (expenses.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-8 text-center"
      >
        <div className="text-6xl mb-4">📊</div>
        <p className="text-gray-500">
          No expenses to generate a report. Start adding expenses!
        </p>
      </motion.div>
    );
  }

  const report = calculateMonthlyReport(expenses, selectedYear, selectedMonth);

  const getFilteredExpenses = () => {
    switch (filterMode) {
      case "custom":
        if (!selectedDate) return report.monthExpenses;
        const filterDate = new Date(selectedDate);
        filterDate.setHours(0, 0, 0, 0);
        return report.monthExpenses.filter((expense) => {
          const expenseDate = new Date(expense.date);
          expenseDate.setHours(0, 0, 0, 0);
          return expenseDate.getTime() === filterDate.getTime();
        });
      default:
        return report.monthExpenses;
    }
  };

  const filteredExpenses = getFilteredExpenses();
  const displayExpenses = showAll
    ? filteredExpenses
    : filteredExpenses.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Month Selector */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white"
      >
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5" />
          <label htmlFor="month-select" className="font-medium">
            Select Month
          </label>
        </div>
        <select
          id="month-select"
          value={`${selectedYear}-${selectedMonth}`}
          onChange={(e) => {
            const [year, month] = e.target.value.split("-").map(Number);
            setSelectedYear(year);
            setSelectedMonth(month);
          }}
          className="w-full md:w-auto px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
        >
          {availableMonths.length > 0 ? (
            availableMonths.map((month) => (
              <option
                key={`${month.year}-${month.month}`}
                value={`${month.year}-${month.month}`}
              >
                {month.label}
              </option>
            ))
          ) : (
            <option value={`${selectedYear}-${selectedMonth}`}>
              {new Date(selectedYear, selectedMonth).toLocaleDateString(
                "en-US",
                {
                  year: "numeric",
                  month: "long",
                },
              )}
            </option>
          )}
        </select>
      </motion.div>

      {/* Filter Controls */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-lg font-medium mb-4">📅 Filter Records</h3>
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={() => {
              setFilterMode("all");
              setSelectedDate(undefined);
              setShowAll(false);
            }}
            className={`px-4 py-2 rounded-xl transition-colors ${
              filterMode === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All Records
          </button>

          <div className="flex items-center gap-2">
            <CalendarComponent
              selectedDate={selectedDate}
              onDateSelect={(date) => {
                setSelectedDate(date);
                setFilterMode("custom");
                setShowAll(false);
              }}
            />
            {filterMode === "custom" && selectedDate && (
              <button
                onClick={() => {
                  setSelectedDate(undefined);
                  setFilterMode("all");
                  setShowAll(false);
                }}
                className="px-3 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors text-sm"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-6 h-6" />
            <h3 className="text-lg">Filtered Expenses</h3>
          </div>
          <p className="text-4xl">
            ₹
            {filteredExpenses
              .reduce((sum, expense) => sum + expense.amount, 0)
              .toFixed(2)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-6 h-6" />
            <h3 className="text-lg">Equal Share per Person</h3>
          </div>
          <p className="text-4xl">₹{report.equalShare.toFixed(2)}</p>
        </motion.div>
      </div>

      {/* Individual Totals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl shadow-lg p-4 sm:p-6"
      >
        <h3 className="mb-6 text-xl">Individual Totals</h3>
        <div className="space-y-4">
          {(["Rajeev", "Nagaraj", "Sanket"] as const).map((person, index) => (
            <motion.div
              key={person}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`p-4 sm:p-5 rounded-xl border-2 ${PERSON_COLORS[person].border} bg-gradient-to-r ${PERSON_COLORS[person].light} to-white`}
            >
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${PERSON_COLORS[person].bg} text-white flex items-center justify-center text-lg sm:text-xl`}
                  >
                    {person.charAt(0)}
                  </div>
                  <div>
                    <p className="text-base sm:text-lg font-medium">{person}</p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {
                        report.monthExpenses.filter((e) => e.person === person)
                          .length
                      }{" "}
                      expenses
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl sm:text-2xl font-medium">
                    ₹{report.totals[person].toFixed(2)}
                  </p>
                  <p
                    className={`text-xs sm:text-sm font-medium ${report.balances[person] >= 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    {report.balances[person] >= 0
                      ? "✓ Overpaid"
                      : "⚠ Underpaid"}
                    : ₹{Math.abs(report.balances[person]).toFixed(2)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Settlements */}
      {report.settlements.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl shadow-lg p-4 sm:p-6"
        >
          <h3 className="mb-6 text-xl">💰 Settlement Transactions</h3>
          <div className="space-y-4">
            {report.settlements.map((settlement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="relative bg-gradient-to-r from-orange-50 via-yellow-50 to-orange-50 rounded-xl p-4 sm:p-5 border-2 border-orange-200"
              >
                <div className="flex items-center justify-between gap-3 sm:gap-4 flex-wrap">
                  <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${PERSON_COLORS[settlement.from].bg} text-white flex items-center justify-center font-medium shadow-md flex-shrink-0`}
                    >
                      {settlement.from.charAt(0)}
                    </div>
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 flex-shrink-0" />
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${PERSON_COLORS[settlement.to].bg} text-white flex items-center justify-center font-medium shadow-md flex-shrink-0`}
                    >
                      {settlement.to.charAt(0)}
                    </div>
                    <div className="ml-1 sm:ml-2 min-w-0">
                      <p className="font-medium text-gray-800 text-sm sm:text-base truncate">
                        {settlement.from} → {settlement.to}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600">
                        Settlement payment
                      </p>
                    </div>
                  </div>
                  <div className="bg-green-100 px-3 sm:px-4 py-2 rounded-lg">
                    <p className="text-xl sm:text-2xl font-medium text-green-700">
                      ₹{settlement.amount.toFixed(2)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-4 text-xs sm:text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
            ℹ️ After these transactions, all expenses will be split equally
            among the three people.
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-lg p-8 text-center border-2 border-green-200"
        >
          <div className="text-6xl mb-3">✓</div>
          <p className="text-xl text-green-700 font-medium">
            All expenses are already equally balanced!
          </p>
          <p className="text-sm text-gray-600 mt-2">
            No settlements needed this month.
          </p>
        </motion.div>
      )}

      {/* Expense Details */}
      {filteredExpenses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-white rounded-2xl shadow-lg p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">
              📋 Expense Details ({filteredExpenses.length} transactions)
            </h3>
            {filteredExpenses.length > 5 && !showAll && (
              <button
                onClick={() => setShowAll(true)}
                className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
              >
                <Eye className="w-4 h-4" />
                View More
              </button>
            )}
            {showAll && filteredExpenses.length > 5 && (
              <button
                onClick={() => setShowAll(false)}
                className="flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                <EyeOff className="w-4 h-4" />
                Show Less
              </button>
            )}
          </div>
          <div className="space-y-2">
            {displayExpenses
              .sort(
                (a, b) =>
                  new Date(b.date).getTime() - new Date(a.date).getTime(),
              )
              .map((expense, index) => {
                const personColors =
                  PERSON_COLORS[expense.person] || PERSON_COLORS.Rajeev; // Fallback color
                return (
                  <motion.div
                    key={expense.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.02 }}
                    className={`p-3 sm:p-4 rounded-xl border-l-4 ${personColors.border} bg-gray-50 hover:bg-gray-100 transition-colors`}
                  >
                    <div className="flex items-center justify-between gap-3 sm:gap-4 flex-wrap">
                      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                        <span className="text-lg sm:text-xl">
                          {CATEGORY_ICONS[expense.category] || "📝"}
                        </span>
                        <div
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${personColors.bg} text-white flex items-center justify-center text-xs sm:text-sm flex-shrink-0`}
                        >
                          {expense.person.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm sm:text-base truncate">
                            {expense.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(expense.date).toLocaleDateString(
                              "en-IN",
                              {
                                month: "short",
                                day: "numeric",
                              },
                            )}{" "}
                            • {expense.person}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-base sm:text-lg font-medium text-green-600">
                          ₹{expense.amount.toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {expense.category}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </motion.div>
      )}
    </div>
  );
}

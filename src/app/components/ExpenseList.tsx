import { Expense, PERSON_COLORS, CATEGORY_ICONS } from "../types/expense";
import { deleteExpenseAPI } from "../utils/api";
import { Trash2, Calendar as CalendarIcon, Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Calendar } from "./Calendar";
import { useAuth } from "../hooks/useAuth";

interface ExpenseListProps {
  expenses: Expense[];
  onExpenseDeleted: () => void;
  loading?: boolean;
}

export function ExpenseList({
  expenses,
  onExpenseDeleted,
  loading = false,
}: ExpenseListProps) {
  const { currentUser, isAdmin } = useAuth();
  const [filterMode, setFilterMode] = useState<"today" | "all" | "custom">(
    "today",
  );
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [showAll, setShowAll] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, expensePerson: string) => {
    // Only allow deletion if user is admin or it's their own expense
    if (!isAdmin && expensePerson !== currentUser?.name) {
      alert("You can only delete your own expenses.");
      return;
    }

    if (confirm("Are you sure you want to delete this expense?")) {
      setDeletingId(id);
      const success = await deleteExpenseAPI(id);
      setDeletingId(null);

      if (success) {
        onExpenseDeleted();
      } else {
        alert("Failed to delete expense. Please try again.");
      }
    }
  };

  const getFilteredExpenses = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (filterMode) {
      case "today":
        return expenses.filter((expense) => {
          const expenseDate = new Date(expense.date);
          expenseDate.setHours(0, 0, 0, 0);
          return expenseDate.getTime() === today.getTime();
        });
      case "custom":
        if (!selectedDate) return expenses;
        const filterDate = new Date(selectedDate);
        filterDate.setHours(0, 0, 0, 0);
        return expenses.filter((expense) => {
          const expenseDate = new Date(expense.date);
          expenseDate.setHours(0, 0, 0, 0);
          return expenseDate.getTime() === filterDate.getTime();
        });
      default:
        return expenses;
    }
  };

  const filteredExpenses = getFilteredExpenses();
  const displayExpenses = showAll
    ? filteredExpenses
    : filteredExpenses.slice(0, 5);

  const sortedExpenses = [...filteredExpenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const totalAmount = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  if (expenses.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-8 text-center text-gray-500"
      >
        <div className="text-6xl mb-4">💸</div>
        <p>
          No expenses recorded yet. Tap the + button to add your first expense!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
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
              setFilterMode("today");
              setSelectedDate(undefined);
              setShowAll(false);
            }}
            className={`px-4 py-2 rounded-xl transition-colors ${
              filterMode === "today"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Today's Records
          </button>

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
            <Calendar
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
                  setFilterMode("today");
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
      {!loading && filteredExpenses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-medium mb-4">📊 Expense Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(["Rajeev", "Nagaraj", "Sanket"] as const).map((person, index) => {
              const personExpenses = filteredExpenses.filter(
                (expense) => expense.person === person,
              );
              const personTotal = personExpenses.reduce(
                (sum, expense) => sum + expense.amount,
                0,
              );
              const personColors =
                PERSON_COLORS[person] || PERSON_COLORS.Rajeev;
              return (
                <motion.div
                  key={person}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl border-2 ${personColors.border} bg-gradient-to-r ${personColors.light} to-white`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${personColors.bg} text-white flex items-center justify-center text-sm`}
                    >
                      {person.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium">{person}</p>
                      <p className="text-sm text-gray-600">
                        {personExpenses.length} expense
                        {personExpenses.length !== 1 ? "s" : ""}
                      </p>
                      <p className="text-sm font-medium text-green-600">
                        ₹{personTotal.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Loading State */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-lg p-8 text-center"
        >
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading expenses...</p>
        </motion.div>
      )}

      {/* Expenses List */}
      {!loading &&
        displayExpenses.length === 0 &&
        filteredExpenses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg p-8 text-center text-gray-500"
          >
            <div className="text-4xl mb-3">📅</div>
            <p>No expenses found for the selected filter.</p>
            <p className="text-sm mt-2">
              {filterMode === "today"
                ? "Try selecting a different date or view all records."
                : "Add an expense to see it appear here!"}
            </p>
          </motion.div>
        )}

      {!loading && sortedExpenses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl shadow-lg p-6 text-white mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">💰 Total Expenses</h3>
              <p className="text-green-100 text-sm">
                Combined spending from all members
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">₹{totalAmount.toFixed(2)}</p>
              <p className="text-green-100 text-sm">
                {filteredExpenses.length} transaction
                {filteredExpenses.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {!loading && sortedExpenses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">
              💰 Expenses ({filteredExpenses.length})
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

          <div className="space-y-3">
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
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden border-l-4 ${personColors.border}`}
                  >
                    <div className="p-4">
                      <div className="flex items-start gap-4">
                        {/* Person Avatar */}
                        <div
                          className={`w-12 h-12 rounded-full ${personColors.bg} text-white flex items-center justify-center flex-shrink-0`}
                        >
                          {expense.person.charAt(0)}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span className="font-medium">
                                  {expense.person}
                                </span>
                                <span className="text-xl">
                                  {CATEGORY_ICONS[expense.category] || "📝"}
                                </span>
                                <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">
                                  {expense.category}
                                </span>
                              </div>
                              <p className="text-gray-600 text-sm break-words">
                                {expense.description}
                              </p>
                              <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                <CalendarIcon className="w-3 h-3" />
                                {new Date(expense.date).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  },
                                )}
                              </div>
                            </div>

                            {/* Amount & Actions */}
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <div className="text-right">
                                <div className="text-lg sm:text-xl font-medium text-green-600">
                                  ₹{expense.amount.toFixed(2)}
                                </div>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() =>
                                  handleDelete(expense.id, expense.person)
                                }
                                disabled={
                                  deletingId === expense.id ||
                                  (!isAdmin &&
                                    expense.person !== currentUser?.name)
                                }
                                className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title={
                                  !isAdmin &&
                                  expense.person !== currentUser?.name
                                    ? "You can only delete your own expenses"
                                    : "Delete expense"
                                }
                              >
                                {deletingId === expense.id ? (
                                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                                ) : (
                                  <Trash2 className="w-4 h-4" />
                                )}
                              </motion.button>
                            </div>
                          </div>
                        </div>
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

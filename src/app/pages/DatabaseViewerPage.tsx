import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Database, RefreshCw, Check, Shield, Eye, EyeOff } from "lucide-react";
import { fetchExpenses } from "../utils/api";
import { Expense } from "../types/expense";
import { useAuth } from "../hooks/useAuth";
import { Calendar } from "../components/Calendar";

export function DatabaseViewerPage() {
  const { currentUser } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [filterMode, setFilterMode] = useState<"today" | "all" | "custom">(
    "today",
  );
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [showAll, setShowAll] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchExpenses();
    setExpenses(data);
    setLastRefresh(new Date());
    setLoading(false);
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

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">Supabase Database</h2>
                <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg text-xs">
                  <Shield className="w-3 h-3" />
                  <span>Admin: {currentUser?.name}</span>
                </div>
              </div>
              <p className="text-blue-100 text-sm">
                View data stored in the cloud
              </p>
            </div>
          </div>

          <button
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </motion.div>

      {/* Filter Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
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

      {/* Connection Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-lg font-medium mb-4">Connection Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="font-medium">Connected to Supabase</span>
            </div>
            <span className="text-sm text-green-600">✓ Active</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <span className="text-sm text-gray-600">Last Refresh:</span>
            <span className="text-sm font-medium">
              {lastRefresh.toLocaleTimeString("en-IN")}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
            <span className="text-sm text-gray-600">Total Records:</span>
            <span className="text-sm font-medium text-purple-600">
              {expenses.length} expense{expenses.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Raw Database Data */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium">
            📊 Database Records ({filteredExpenses.length})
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

        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-3"></div>
            <p className="text-gray-600">Loading from cloud...</p>
          </div>
        ) : displayExpenses.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Database className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No records found for the selected filter.</p>
            <p className="text-sm mt-2">
              {filterMode === "today"
                ? "Try selecting a different date or view all records."
                : "Add an expense to see it appear here!"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {displayExpenses.map((expense, index) => (
              <motion.div
                key={expense.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 transition-colors"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">ID:</span>
                    <span className="ml-2 font-mono text-xs">{expense.id}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Person:</span>
                    <span className="ml-2 font-medium">{expense.person}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Amount:</span>
                    <span className="ml-2 font-medium text-green-600">
                      ₹{expense.amount}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Category:</span>
                    <span className="ml-2">{expense.category}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Description:</span>
                    <span className="ml-2">{expense.description}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Date:</span>
                    <span className="ml-2">
                      {new Date(expense.date).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* How it Works */}
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-lg p-6 border-2 border-blue-200"
      > */}
      {/* <h3 className="text-lg font-medium mb-4">💡 How Supabase Sharing Works</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs">
              1
            </div>
            <div>
              <p className="font-medium">Add Expense</p>
              <p className="text-gray-600">When you add an expense, it's saved to Supabase cloud (not just your device)</p>
            </div>
          </div> */}

      {/* <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs">
              2
            </div>
            <div>
              <p className="font-medium">Cloud Storage</p>
              <p className="text-gray-600">Data is stored in Supabase's servers (accessible from anywhere)</p>
            </div>
          </div> */}

      {/* <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-pink-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs">
              3
            </div>
            <div>
              <p className="font-medium">Share with All</p>
              <p className="text-gray-600">Rajeev, Nagaraj, and Sanket can all see the same data from any device</p>
            </div>
          </div>
        </div>
      </motion.div> */}

      {/* Test Instructions */}
      {/* <motion.div */}
      {/* initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-yellow-50 rounded-2xl shadow-lg p-6 border-2 border-yellow-200" */}
      {/* > */}
      {/* <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
          🧪 Test Data Sharing
        </h3>
        <ol className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span className="font-medium">Step 1:</span>
            <span>Add an expense from this device → Click refresh on this page → You'll see it in the database</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-medium">Step 2:</span>
            <span>Open the app on a different device (or different browser) → Login with RSN2024</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-medium">Step 3:</span>
            <span>You'll see the same expense on the new device! That's cloud sharing! ✨</span>
          </li>
        </ol> */}
      {/* </motion.div> */}
    </div>
  );
}

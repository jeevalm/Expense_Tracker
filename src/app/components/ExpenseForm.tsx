// import { useState } from 'react';
// import { motion, AnimatePresence } from 'motion/react';
// import { Plus, X } from 'lucide-react';
// import { Expense, CATEGORY_ICONS, Category } from '../types/expense';
// import { addExpense } from '../utils/api';
// import { useAuth } from '../hooks/useAuth';

// interface ExpenseFormProps {
//   onExpenseAdded: () => void;
// }

// export function ExpenseForm({ onExpenseAdded }: ExpenseFormProps) {
//   const { currentUser, isAdmin } = useAuth();
//   const [isOpen, setIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     person: currentUser?.name || 'Rajeev' as const,
//     amount: '',
//     category: 'Ration' as Category,
//     description: '',
//     date: new Date().toISOString().split('T')[0],
//   });

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!formData.amount || parseFloat(formData.amount) <= 0) {
//       alert('Please enter a valid amount');
//       return;
//     }

//     const expense: Expense = {
//       id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
//       person: formData.person,
//       amount: parseFloat(formData.amount),
//       category: formData.category,
//       description: formData.description,
//       date: formData.date,
//     };

//     setLoading(true);
//     const success = await addExpense(expense);
//     setLoading(false);

//     if (success) {
//       setFormData({
//         person: currentUser?.name || 'Rajeev',
//         amount: '',
//         category: 'Ration',
//         description: '',
//         date: new Date().toISOString().split('T')[0],
//       });
//       setIsOpen(false);
//       onExpenseAdded();
//     } else {
//       alert('Failed to add expense. Please try again.');
//     }
//   };

//   return (
//     <>
//       <motion.button
//         onClick={() => setIsOpen(true)}
//         className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow z-50"
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.9 }}
//       >
//         <Plus className="w-6 h-6" />
//       </motion.button>

//       <AnimatePresence>
//         {isOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
//               onClick={() => setIsOpen(false)}
//             />

//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9, y: 20 }}
//               className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg bg-white rounded-2xl shadow-2xl z-50 overflow-auto max-h-[90vh]"
//             >
//               <form onSubmit={handleSubmit} className="p-6">
//                 <div className="flex justify-between items-center mb-6">
//                   <h2 className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Add New Expense</h2>
//                   <button
//                     type="button"
//                     onClick={() => setIsOpen(false)}
//                     className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                   >
//                     <X className="w-5 h-5" />
//                   </button>
//                 </div>

//                 <div className="space-y-5">
//                   <div>
//                     <label htmlFor="person" className="block mb-2 text-gray-700 font-medium">
//                       Who Paid? {isAdmin && <span className="text-xs text-blue-600">(Admin can add for anyone)</span>}
//                     </label>
//                     <select
//                       id="person"
//                       value={formData.person}
//                       onChange={(e) => setFormData({ ...formData, person: e.target.value as any })}
//                       disabled={!isAdmin}
//                       className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
//                     >
//                       <option value="Rajeev">Rajeev</option>
//                       <option value="Nagaraj">Nagaraj</option>
//                       <option value="Sanket">Sanket</option>
//                     </select>
//                     {!isAdmin && (
//                       <p className="text-xs text-gray-500 mt-1">
//                         ℹ️ You can only add expenses for yourself
//                       </p>
//                     )}
//                   </div>

//                   <div>
//                     <label htmlFor="amount" className="block mb-2">
//                       Amount (₹)
//                     </label>
//                     <input
//                       type="number"
//                       id="amount"
//                       value={formData.amount}
//                       onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
//                       step="0.01"
//                       min="0"
//                       placeholder="0.00"
//                       className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label className="block mb-3">Category</label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {Object.keys(CATEGORY_ICONS).map((cat) => (
//                         <motion.button
//                           key={cat}
//                           type="button"
//                           onClick={() => setFormData({ ...formData, category: cat as Category })}
//                           className={`p-3 rounded-xl border-2 transition-all ${
//                             formData.category === cat
//                               ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent'
//                               : 'bg-white border-gray-200 hover:border-blue-300'
//                           }`}
//                           whileTap={{ scale: 0.95 }}
//                         >
//                           <div className="text-xl mb-1">{CATEGORY_ICONS[cat]}</div>
//                           <div className="text-xs">{cat}</div>
//                         </motion.button>
//                       ))}
//                     </div>
//                   </div>

//                   <div>
//                     <label htmlFor="description" className="block mb-2">
//                       Description
//                     </label>
//                     <input
//                       type="text"
//                       id="description"
//                       value={formData.description}
//                       onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                       placeholder="What was this expense for?"
//                       className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="date" className="block mb-2">
//                       Date
//                     </label>
//                     <input
//                       type="date"
//                       id="date"
//                       value={formData.date}
//                       onChange={(e) => setFormData({ ...formData, date: e.target.value })}
//                       className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                       required
//                     />
//                   </div>

//                   <motion.button
//                     type="submit"
//                     disabled={loading}
//                     className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
//                     whileHover={loading ? {} : { scale: 1.02 }}
//                     whileTap={loading ? {} : { scale: 0.98 }}
//                   >
//                     {loading ? 'Adding...' : 'Add Expense'}
//                   </motion.button>
//                 </div>
//               </form>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, X } from "lucide-react";
import {
  Expense,
  CATEGORY_ICONS,
  Category,
} from "../types/expense";
import { addExpense } from "../utils/api";
import { useAuth } from "../hooks/useAuth";

interface ExpenseFormProps {
  onExpenseAdded: () => void;
}

export function ExpenseForm({
  onExpenseAdded,
}: ExpenseFormProps) {
  const { currentUser, isAdmin } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    person: "" as string,
    amount: "",
    category: "Ration" as Category,
    description: "",
    date: new Date().toISOString().split("T")[0],
  });

  // ⭐ Auto set logged-in user name
  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        person: currentUser.name,
      }));
    }
  }, [currentUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      alert("Please enter valid amount");
      return;
    }

    const expense: Expense = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      person: isAdmin ? formData.person : currentUser!.name,
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description,
      date: formData.date,
    };

    setLoading(true);
    const success = await addExpense(expense);
    setLoading(false);

    if (success) {
      setFormData({
        person: currentUser?.name || "",
        amount: "",
        category: "Ration",
        description: "",
        date: new Date().toISOString().split("T")[0],
      });

      setIsOpen(false);
      onExpenseAdded();
    } else {
      alert("Failed to add expense");
    }
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Plus className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg bg-white rounded-2xl shadow-2xl z-50 overflow-auto max-h-[90vh]"
            >
              <form
                onSubmit={handleSubmit}
                className="p-6 space-y-5"
              >
                <div className="flex justify-between">
                  <h2 className="text-2xl font-bold">
                    Add Expense
                  </h2>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                  >
                    <X />
                  </button>
                </div>

                {/* PERSON */}
                <div>
                  <label className="block mb-2 font-medium">
                    Who Paid?
                    {isAdmin && (
                      <span className="text-xs text-blue-600 ml-2">
                        Admin can add for anyone
                      </span>
                    )}
                  </label>

                  <select
                    value={formData.person}
                    disabled={!isAdmin}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        person: e.target.value,
                      })
                    }
                    className="w-full border-2 p-3 rounded-xl"
                  >
                    <option value="Rajeev">Rajeev</option>
                    <option value="Nagaraj">Nagaraj</option>
                    <option value="Sanket">Sanket</option>
                  </select>
                </div>

                {/* AMOUNT */}
                <input
                  type="number"
                  placeholder="Amount"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      amount: e.target.value,
                    })
                  }
                  className="w-full border-2 p-3 rounded-xl"
                  required
                />

                {/* CATEGORY */}
                <div>
                  <label className="block mb-2 font-medium">
                    Category
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      Object.keys(CATEGORY_ICONS) as Category[]
                    ).map((cat) => (
                      <motion.button
                        key={cat}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          setFormData({
                            ...formData,
                            category: cat,
                          })
                        }
                        className={`p-3 rounded-xl border-2 ${
                          formData.category === cat
                            ? "bg-blue-600 text-white"
                            : "bg-white"
                        }`}
                      >
                        <div>{CATEGORY_ICONS[cat]}</div>
                        <div className="text-xs">{cat}</div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* DESCRIPTION */}
                <input
                  type="text"
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  className="w-full border-2 p-3 rounded-xl"
                  required
                />

                {/* DATE */}
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      date: e.target.value,
                    })
                  }
                  className="w-full border-2 p-3 rounded-xl"
                  required
                />

                <motion.button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white p-3 rounded-xl"
                >
                  {loading ? "Adding..." : "Add Expense"}
                </motion.button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
import { useState, useEffect } from 'react';
import { X, Plus, CheckCircle } from 'lucide-react';
import useStore from '../../store/useStore';
import { ALL_CATEGORIES } from '../../utils/mockData';

const DEFAULT_FORM = {
  amount: '',
  category: 'Salary',
  type: 'income',
  date: new Date().toISOString().split('T')[0],
};

export default function AddTransactionModal({ onClose }) {
  const addTransaction = useStore((s) => s.addTransaction);
  const [form, setForm]     = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  function validate() {
    const errs = {};
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      errs.amount = 'Enter a valid amount greater than 0';
    }
    if (!form.date) errs.date = 'Please select a date';
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    addTransaction({
      amount:   Number(form.amount),
      category: form.category,
      type:     form.type,
      date:     form.date,
    });
    setSuccess(true);
    setTimeout(onClose, 900);
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal card */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md z-10 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
              <Plus size={16} className="text-violet-600" />
            </div>
            <h2 id="modal-title" className="text-base font-semibold text-slate-800">
              Add Transaction
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Success overlay */}
        {success && (
          <div className="absolute inset-0 bg-white flex flex-col items-center justify-center gap-3 z-20">
            <CheckCircle size={48} className="text-emerald-500" />
            <p className="text-base font-semibold text-slate-700">Transaction Added!</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Amount */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="amount">
              Amount (₹)
            </label>
            <input
              id="amount"
              type="number"
              min="1"
              step="any"
              placeholder="e.g. 5000"
              value={form.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
              className={`w-full px-4 py-2.5 text-sm border rounded-lg outline-none transition focus:ring-2 focus:ring-violet-100 ${
                errors.amount
                  ? 'border-rose-400 focus:border-rose-400'
                  : 'border-slate-200 focus:border-violet-400'
              }`}
            />
            {errors.amount && (
              <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="category">
              Category
            </label>
            <select
              id="category"
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition bg-white"
            >
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Type */}
          <div>
            <p className="block text-xs font-semibold text-slate-600 mb-2">Type</p>
            <div className="flex gap-3">
              {['income', 'expense'].map((t) => (
                <label
                  key={t}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border cursor-pointer text-sm font-medium transition-all ${
                    form.type === t
                      ? t === 'income'
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                        : 'bg-rose-50 border-rose-400 text-rose-600'
                      : 'border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="type"
                    value={t}
                    checked={form.type === t}
                    onChange={() => handleChange('type', t)}
                    className="sr-only"
                  />
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </label>
              ))}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="date">
              Date
            </label>
            <input
              id="date"
              type="date"
              value={form.date}
              max={new Date().toISOString().split('T')[0]}
              onChange={(e) => handleChange('date', e.target.value)}
              className={`w-full px-4 py-2.5 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-violet-100 transition ${
                errors.date
                  ? 'border-rose-400 focus:border-rose-400'
                  : 'border-slate-200 focus:border-violet-400'
              }`}
            />
            {errors.date && (
              <p className="text-xs text-rose-500 mt-1">{errors.date}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors shadow-sm"
            >
              Add Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

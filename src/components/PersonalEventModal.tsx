import { AnimatePresence, motion } from 'framer-motion';
import { CalendarHeart, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface PersonalEventModalProps {
  isOpen: boolean;
  initialDate: string;
  countryName: string;
  onClose: () => void;
  onSave: (data: { date: string; name: string; description?: string }) => void;
}

export function PersonalEventModal({
  isOpen,
  initialDate,
  countryName,
  onClose,
  onSave,
}: PersonalEventModalProps) {
  const [date, setDate] = useState(initialDate);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDate(initialDate);
      setName('');
      setDescription('');
    }
  }, [isOpen, initialDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !date) return;
    onSave({
      date,
      name: name.trim(),
      description: description.trim() || undefined,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Add personal reminder"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="glass-card-strong relative z-10 w-full max-w-md rounded-3xl p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
                  <CalendarHeart className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Add Personal Event
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Saved locally for {countryName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-900/5 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="personal-date"
                  className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Date
                </label>
                <input
                  id="personal-date"
                  name="personalDate"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-slate-900/80 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="personal-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Event Title
                </label>
                <input
                  id="personal-name"
                  name="personalName"
                  type="text"
                  required
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Family Dinner, Flight to Tokyo..."
                  className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-slate-900/80 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="personal-desc"
                  className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Notes (optional)
                </label>
                <textarea
                  id="personal-desc"
                  name="personalDescription"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Any helpful details..."
                  className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-slate-900/80 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-indigo-400"
                >
                  Save Event
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

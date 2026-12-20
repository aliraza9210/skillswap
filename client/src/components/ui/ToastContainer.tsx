import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import clsx from 'clsx';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  const iconMap = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-500 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
  };

  const bgMap = {
    success: 'border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900',
    error: 'border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900',
    info: 'border-sky-200 dark:border-sky-900/60 bg-white dark:bg-slate-900',
    warning: 'border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900',
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={clsx(
              'pointer-events-auto flex items-start gap-3 p-4 rounded-2xl shadow-xl border text-sm',
              bgMap[t.type]
            )}
          >
            {iconMap[t.type]}
            <p className="flex-1 text-slate-800 dark:text-slate-200 font-medium leading-snug">
              {t.message}
            </p>
            <button
              onClick={() => removeToast(t.id)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export const STATUS_CONFIG = {
  TODO:        { label: 'To Do',        color: 'bg-slate-100 text-slate-700 border-slate-200', dot: 'bg-slate-400',      order: 0 },
  IN_PROGRESS: { label: 'In Progress',  color: 'bg-primary-50 text-primary-600 border-primary-100',    dot: 'bg-primary-500',        order: 1 },
  DONE:        { label: 'Done',         color: 'bg-emerald-50 text-emerald-700 border-emerald-100', dot: 'bg-emerald-500', order: 3 },
  OVERDUE:     { label: 'Overdue',      color: 'bg-red-50 text-red-700 border-red-100',    dot: 'bg-red-500',        order: 2 },
};

export const PRIORITY_CONFIG = {
  LOW:    { label: 'Low',    color: 'bg-slate-50 text-slate-600 border-slate-200',   icon: 'fa-arrow-down',  bar: 'bg-slate-300' },
  MEDIUM: { label: 'Medium', color: 'bg-primary-50 text-primary-600 border-primary-100',      icon: 'fa-minus',       bar: 'bg-primary-400' },
  HIGH:   { label: 'High',   color: 'bg-amber-50 text-amber-700 border-amber-100',  icon: 'fa-arrow-up',    bar: 'bg-amber-500' },
  URGENT: { label: 'Urgent', color: 'bg-red-50 text-red-700 border-red-100',      icon: 'fa-angles-up',   bar: 'bg-red-500' },
};

export const ALLOWED_TRANSITIONS = {
  TODO:        ['IN_PROGRESS'],
  IN_PROGRESS: ['TODO', 'DONE'],
  DONE:        ['TODO'],
  OVERDUE:     ['DONE'],
};
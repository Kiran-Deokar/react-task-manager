import { STATUS_CONFIG, PRIORITY_CONFIG } from '../../lib/constants.js';

export function Badge({ status, priority, className = '' }) {
  if (status) {
    const cfg = STATUS_CONFIG[status];
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${cfg.color} ${status === 'OVERDUE' ? 'overdue-pulse' : ''} ${className}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}></span>{cfg.label}
      </span>
    );
  }
  if (priority) {
    const cfg = PRIORITY_CONFIG[priority];
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${cfg.color} ${className}`}>
        <i className={`fa-solid ${cfg.icon} text-[10px]`}></i>{cfg.label}
      </span>
    );
  }
  return null;
}
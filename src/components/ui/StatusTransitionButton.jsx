import { useMemo, useState } from 'react';
import { useToast } from '../../contexts/ToastContext.jsx';
import { taskService } from '../../services/taskService.js';
import { STATUS_CONFIG } from '../../lib/constants.js';

export function StatusTransitionButton({ task, userRole, onStatusChange }) {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  const nextStatuses = useMemo(() => {
    const statuses = ['TODO', 'IN_PROGRESS', 'DONE'];
    return statuses.filter(s => {
      const check = taskService.canTransition(task, s, userRole);
      return check.allowed;
    });
  }, [task, userRole]);

  if (nextStatuses.length === 0) {
    const isOverdue = task.status === 'OVERDUE';

    if (isOverdue && userRole !== 'admin') {
      return (
        <span className="text-xs text-red-500 font-medium italic px-2 py-1 bg-red-50 rounded-lg">
          Admin required
        </span>
      );
    }

    return <span className="text-xs text-text-light italic">No actions</span>;
  }

  const handleClick = async (newStatus) => {
    if (loading) return;

    try {
      setLoading(true);

      await onStatusChange(newStatus); // ✅ only call parent

      addToast(
        `Task moved to ${STATUS_CONFIG[newStatus].label}`,
        'success'
      );
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-1.5">
      {nextStatuses.map(s => (
        <button
          key={s}
          disabled={loading}
          onClick={() => handleClick(s)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
          } ${STATUS_CONFIG[s].color}`}
        >
          {loading ? '...' : STATUS_CONFIG[s].label}
        </button>
      ))}
    </div>
  );
}
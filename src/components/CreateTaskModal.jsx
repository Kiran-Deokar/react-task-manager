import { useState } from 'react';
import { useToast } from '../contexts/ToastContext.jsx';
import { taskService } from '../services/taskService.js';
import { Modal } from './ui/Modal.jsx';
import { Input } from './ui/Input.jsx';
import { Textarea } from './ui/Textarea.jsx';
import { Select } from './ui/Select.jsx';
import { Button } from './ui/Button.jsx';
import { PRIORITY_CONFIG } from '../lib/constants.js';

export function CreateTaskModal({
  isOpen,
  onClose,
  projectId,
  onCreated
}) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM',
    due_date: '',
    assigned_to: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const updateField = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Task title is required';
    if (!form.due_date) errs.due_date = 'Due date is required';
    if (!form.assigned_to) errs.assigned_to = 'Assignee is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const res = await taskService.create(projectId, {
        title: form.title,
        description: form.description,
        priority: form.priority,
        due_date: form.due_date,
        project_id: projectId,
        assigned_to_user_id: parseInt(form.assigned_to)
      });

      onCreated(res.data);

      setForm({
        title: '',
        description: '',
        priority: 'MEDIUM',
        due_date: '',
        assigned_to: ''
      });

      onClose();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Task" maxWidth="max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-5">

        <Input
          label="Task Title"
          value={form.title}
          onInput={(e) => updateField('title', e.target.value)}
          error={errors.title}
        />

        <Textarea
          label="Description"
          value={form.description}
          onInput={(e) => updateField('description', e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

          <Select
            label="Priority"
            value={form.priority}
            onInput={(e) => updateField('priority', e.target.value)}
            options={Object.entries(PRIORITY_CONFIG).map(([k, v]) => ({
              value: k,
              label: v.label
            }))}
          />

          <Input
            label="Due Date"
            type="date"
            value={form.due_date}
            onInput={(e) => updateField('due_date', e.target.value)}
            error={errors.due_date}
          />

          <Select
            label="Assign To"
            value={form.assigned_to}
            onInput={(e) => updateField('assigned_to', e.target.value)}
            error={errors.assigned_to}
            options={[
              { value: '', label: 'Select User'},
              { value: '2', label: 'Demo User 1' }
            ]}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" variant="gradient" loading={loading}>
            Create Task
          </Button>
        </div>
      </form>
    </Modal>
  );
}
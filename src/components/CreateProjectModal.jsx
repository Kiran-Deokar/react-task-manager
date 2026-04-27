import { useState } from 'react';
import { useToast } from '../contexts/ToastContext.jsx';
import { projectService } from '../services/projectService.js';
import { Modal } from './ui/Modal.jsx';
import { Input } from './ui/Input.jsx';
import { Textarea } from './ui/Textarea.jsx';
import { Button } from './ui/Button.jsx';

export function CreateProjectModal({ isOpen, onClose, onCreated }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Project name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const newProject = await projectService.create({ name, description });

      onCreated(newProject); // 🔥 pass data up
      setName('');
      setDescription('');
    } catch (err) {
      addToast(err.message || 'Failed to create project', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Project">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Project Name"
          value={name}
          onInput={e => setName(e.target.value)}
          error={errors.name}
        />

        <Textarea
          label="Description"
          rows="3"
          value={description}
          onInput={e => setDescription(e.target.value)}
        />

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" variant="gradient" loading={loading}>
            Create Project
          </Button>
        </div>
      </form>
    </Modal>
  );
}
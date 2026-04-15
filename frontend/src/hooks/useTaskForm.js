import { useState, useCallback } from 'react';

const initialFormState = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  status: 'PENDING',
  dueDate: '',
};

export const useTaskForm = (initialTask = null) => {
  const [formData, setFormData] = useState(() => {
    if (initialTask) {
      return {
        title: initialTask.title || '',
        description: initialTask.description || '',
        priority: initialTask.priority || 'MEDIUM',
        status: initialTask.status || 'PENDING',
        dueDate: initialTask.dueDate
          ? new Date(initialTask.dueDate).toISOString().slice(0, 16)
          : '',
      };
    }
    return initialFormState;
  });

  const [errors, setErrors] = useState({});

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  }, [errors]);

  const validate = useCallback(() => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 200) {
      newErrors.title = 'Title cannot exceed 200 characters';
    }

    if (formData.description && formData.description.length > 2000) {
      newErrors.description = 'Description cannot exceed 2000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const getSubmitData = useCallback(() => {
    return {
      ...formData,
      dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null,
    };
  }, [formData]);

  const resetForm = useCallback(() => {
    setFormData(initialFormState);
    setErrors({});
  }, []);

  return {
    formData,
    errors,
    handleChange,
    validate,
    getSubmitData,
    resetForm,
  };
};

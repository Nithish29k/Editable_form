import React, { useState } from 'react';

const FormBuilder = ({ formSchema, setFormSchema }) => {
  const [newField, setNewField] = useState({
    label: '',
    name: '',
    type: 'text',
    required: false,
    options: []
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewField({
      ...newField,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleAddField = () => {
    if (!newField.label || !newField.name) return alert("Label & Name are required");

    const updatedField = {
      ...newField,
      options: newField.type === 'select' ? newField.options : undefined
    };

    const updatedFields = [...formSchema.fields, updatedField];
    const updatedSchema = { ...formSchema, fields: updatedFields };

    setFormSchema(updatedSchema);
    setNewField({ label: '', name: '', type: 'text', required: false, options: [] });
  };

  return (
    <div className="form-builder">
      <h2>Form Builder</h2>
      <div className="builder-form">
        <input type="text" name="label" placeholder="Field Label" value={newField.label} onChange={handleChange} />
        <input type="text" name="name" placeholder="Field Name" value={newField.name} onChange={handleChange} />
        <select name="type" value={newField.type} onChange={handleChange}>
          <option value="text">Text</option>
          <option value="email">Email</option>
          <option value="file">File</option>
          <option value="link">Link</option>
          <option value="select">Select</option>
        </select>
        {newField.type === 'select' && (
          <input
            type="text"
            name="options"
            placeholder="Options (comma separated)"
            value={newField.options.join(',')}
            onChange={(e) => setNewField({ ...newField, options: e.target.value.split(',') })}
          />
        )}
        <label>
          <input type="checkbox" name="required" checked={newField.required} onChange={handleChange} />
          Required
        </label>
        <button onClick={handleAddField} className="add-btn">Add Field</button>
      </div>
    </div>
  );
};

export default FormBuilder;

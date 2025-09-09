import React, { useState } from 'react';

const DynamicForm = ({ formSchema }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'file' ? files[0] : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted! Check console.");
    console.log("Submitted Data:", formData);
  };

  return (
    <div className="form-renderer">
      <h2>{formSchema.title}</h2>
      <form onSubmit={handleSubmit}>
        {formSchema.fields.map((field, i) => (
          <div key={i} className="form-group">
            <label>{field.label}</label>
            {field.type === 'select' ? (
              <select name={field.name} required={field.required} onChange={handleChange}>
                <option value="">-- Select --</option>
                {field.options.map((opt, idx) => (
                  <option key={idx} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                name={field.name}
                required={field.required}
                onChange={handleChange}
              />
            )}
          </div>
        ))}
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default DynamicForm;

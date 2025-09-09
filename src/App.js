import React, { useEffect, useState } from 'react';
import DynamicForm from './components/DynamicForm';
import FormBuilder from './components/FormBuilder';
import formSchemaData from './formSchema.json';
import './styles/style.css';

function App() {
  const [formSchema, setFormSchema] = useState(() => {
    const saved = localStorage.getItem('formSchema');
    return saved ? JSON.parse(saved) : formSchemaData;
  });

  useEffect(() => {
    localStorage.setItem('formSchema', JSON.stringify(formSchema));
  }, [formSchema]);

  const resetSchema = () => {
    localStorage.removeItem('formSchema');
    setFormSchema(formSchemaData);
  };

  return (
    <div className="app-container">
      <h1>Form Builder</h1>
      <div className="top-buttons">
        <button onClick={resetSchema} className="reset-btn">Reset to Default</button>
      </div>
      <div className="main-content">
        <FormBuilder formSchema={formSchema} setFormSchema={setFormSchema} />
        <DynamicForm formSchema={formSchema} />
      </div>
    </div>
  );
}

export default App;

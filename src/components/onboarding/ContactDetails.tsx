import React from 'react';

interface ContactDetailsProps {
  form: any;
  updateForm: (updates: any) => void;
  errors: Record<string, string>;
  isDarkMode: boolean;
}

const ContactDetails: React.FC<ContactDetailsProps> = ({ form, updateForm, errors, isDarkMode }) => {
  const inputClass = `w-full mt-1 p-3 rounded-lg transition-colors border ${
    isDarkMode 
      ? 'bg-qc-dark-700 border-white/10 text-white focus:border-qc-blue focus:ring-1 focus:ring-qc-blue' 
      : 'bg-slate-50 border-slate-300 text-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
  }`;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Contact Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Full Name *
          </label>
          <input 
            type="text" 
            value={form.fullName}
            onChange={(e) => updateForm({ fullName: e.target.value })}
            placeholder="John Smith" 
            className={inputClass}
          />
          {errors.fullName && <div className="text-red-400 text-sm mt-1">{errors.fullName}</div>}
        </div>
        
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Position *
          </label>
          <input 
            type="text" 
            value={form.position}
            onChange={(e) => updateForm({ position: e.target.value })}
            placeholder="Head of Compliance" 
            className={inputClass}
          />
          {errors.position && <div className="text-red-400 text-sm mt-1">{errors.position}</div>}
        </div>
        
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Email *
          </label>
          <input 
            type="email" 
            value={form.email}
            onChange={(e) => updateForm({ email: e.target.value })}
            placeholder="john@quantumcha.in" 
            className={inputClass}
          />
          {errors.email && <div className="text-red-400 text-sm mt-1">{errors.email}</div>}
        </div>
        
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Phone *
          </label>
          <input 
            type="tel" 
            value={form.phone}
            onChange={(e) => updateForm({ phone: e.target.value })}
            placeholder="+65 8123 4567" 
            className={inputClass}
          />
          {errors.phone && <div className="text-red-400 text-sm mt-1">{errors.phone}</div>}
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
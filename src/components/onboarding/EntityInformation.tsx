import React from 'react';

interface EntityInformationProps {
  form: any;
  updateForm: (updates: any) => void;
  errors: Record<string, string>;
  isDarkMode: boolean;
}

const EntityInformation: React.FC<EntityInformationProps> = ({ form, updateForm, errors, isDarkMode }) => {
  const inputClass = `w-full mt-1 p-3 rounded-lg transition-colors border ${
    isDarkMode 
      ? 'bg-qc-dark-700 border-white/10 text-white focus:border-qc-blue focus:ring-1 focus:ring-qc-blue' 
      : 'bg-slate-50 border-slate-300 text-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
  }`;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Entity Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Entity Name *
          </label>
          <input 
            type="text" 
            value={form.companyName}
            onChange={(e) => updateForm({ companyName: e.target.value })}
            placeholder="Quantum Chain Pte Ltd" 
            className={inputClass}
          />
          {errors.companyName && <div className="text-red-400 text-sm mt-1">{errors.companyName}</div>}
        </div>
        
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            UEN (Registration No.) *
          </label>
          <input 
            type="text" 
            value={form.uen}
            onChange={(e) => updateForm({ uen: e.target.value })}
            placeholder="201912345Z" 
            className={inputClass}
          />
          {errors.uen && <div className="text-red-400 text-sm mt-1">{errors.uen}</div>}
        </div>
        
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Incorporation Date *
          </label>
          <input 
            type="date" 
            value={form.incorporationDate}
            onChange={(e) => updateForm({ incorporationDate: e.target.value })}
            className={inputClass}
          />
          {errors.incorporationDate && <div className="text-red-400 text-sm mt-1">{errors.incorporationDate}</div>}
        </div>
        
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Registered Address *
          </label>
          <input 
            type="text" 
            value={form.address}
            onChange={(e) => updateForm({ address: e.target.value })}
            placeholder="8 Marina View, #24-01" 
            className={inputClass}
          />
          {errors.address && <div className="text-red-400 text-sm mt-1">{errors.address}</div>}
        </div>
        
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Country *
          </label>
          <input 
            type="text" 
            value={form.country}
            onChange={(e) => updateForm({ country: e.target.value })}
            placeholder="Singapore" 
            className={inputClass}
          />
          {errors.country && <div className="text-red-400 text-sm mt-1">{errors.country}</div>}
        </div>
        
        <div>
          <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Website
          </label>
          <input 
            type="url" 
            value={form.website}
            onChange={(e) => updateForm({ website: e.target.value })}
            placeholder="https://quantumcha.in" 
            className={inputClass}
          />
          {errors.website && <div className="text-red-400 text-sm mt-1">{errors.website}</div>}
        </div>
        
        <div className="md:col-span-2">
          <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
            Ultimate Beneficial Owner
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              value={form.uboName}
              onChange={(e) => updateForm({ uboName: e.target.value })}
              placeholder="Full Name" 
              className={inputClass}
            />
            <input 
              type="text" 
              value={form.uboId}
              onChange={(e) => updateForm({ uboId: e.target.value })}
              placeholder="Passport/ID No." 
              className={inputClass}
            />
          </div>
          {(errors.uboName || errors.uboId) && (
            <div className="text-red-400 text-sm mt-1">{errors.uboName || errors.uboId}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EntityInformation;
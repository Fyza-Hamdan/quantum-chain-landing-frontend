import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ReviewSubmitProps {
  form: any;
  isDarkMode: boolean;
}

const ReviewSubmit: React.FC<ReviewSubmitProps> = ({ form, isDarkMode }) => {
  const formatFieldName = (key: string) => {
    return key
      .replace(/[A-Z]/g, match => ' ' + match)
      .replace(/^./, str => str.toUpperCase())
      .replace(/Kyb/, 'KYB')
      .replace(/Uen/, 'UEN')
      .replace(/Ubo/, 'UBO');
  };

  const getFieldValue = (key: string, value: any) => {
    if (!value) return 'Not provided';
    if (key === 'kybStatus' && value === 'Completed') {
      return (
        <span className="flex items-center text-qc-green">
          <CheckCircle2 className="w-4 h-4 mr-1" />
          Completed
        </span>
      );
    }
    return value;
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Review & Submit</h2>
      <div className={`p-6 rounded-lg border ${
        isDarkMode ? 'bg-qc-dark-700/50 border-white/10' : 'bg-slate-50 border-slate-200'
      }`}>
        <h3 className="text-lg font-medium mb-4">Application Summary</h3>
        <div className="space-y-4">
          {Object.entries(form).map(([key, value]) => (
            <div key={key} className="flex justify-between items-start py-2 border-b border-white/10 last:border-b-0">
              <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                {formatFieldName(key)}:
              </span>
              <span className={`text-right max-w-xs ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                {getFieldValue(key, value)}
              </span>
            </div>
          ))}
        </div>
        
        <div className={`mt-6 p-4 rounded-lg ${
          isDarkMode ? 'bg-qc-blue/10 border border-qc-blue/20' : 'bg-indigo-50 border border-indigo-200'
        }`}>
          <p className={`text-sm ${isDarkMode ? 'text-qc-blue' : 'text-indigo-700'}`}>
            ✓ By submitting this application, you confirm that all information provided is accurate and complete.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewSubmit;
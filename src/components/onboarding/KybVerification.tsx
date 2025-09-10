import React from 'react';
import { Shield, CheckCircle2, Clock } from 'lucide-react';

interface KybVerificationProps {
  form: any;
  startKYB: () => void;
  isDarkMode: boolean;
}

const KybVerification: React.FC<KybVerificationProps> = ({ form, startKYB, isDarkMode }) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">KYB Verification</h2>
      <div className={`p-6 rounded-lg border ${
        isDarkMode ? 'bg-qc-dark-700/50 border-white/10' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="flex items-center mb-4">
          <Shield className="w-8 h-8 text-qc-blue mr-3" />
          <div>
            <h3 className="text-lg font-medium">Secure Identity Verification</h3>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
              We partner with VerifyCorp for automated entity verification and compliance checks.
            </p>
          </div>
        </div>
        
        {!form.kybStatus ? (
          <button 
            type="button" 
            onClick={startKYB}
            className="btn-primary flex items-center"
          >
            <Shield className="w-5 h-5 mr-2" />
            Start KYB with VerifyCorp
          </button>
        ) : (
          <div className={`p-4 rounded-lg ${
            isDarkMode ? 'bg-qc-dark-800/50' : 'bg-white'
          }`}>
            <div className="flex items-center mb-2">
              {form.kybStatus === 'In Progress' ? (
                <Clock className="w-5 h-5 text-qc-blue mr-2" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-qc-green mr-2" />
              )}
              <span className="font-medium">
                KYB Status: {form.kybStatus}
              </span>
            </div>
            {form.kybStatus === 'In Progress' && (
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-slate-500'}`}>
                Redirecting to partner portal for verification...
              </p>
            )}
            {form.kybStatus === 'Completed' && (
              <p className={`text-sm text-qc-green`}>
                ✓ Entity verification completed successfully
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default KybVerification;
import React, { useState } from 'react';
import { CircleUser, Building2, FileCheck, Send, Sun, Moon, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import EntityInformation from '../components/onboarding/EntityInformation';
import ContactDetails from '../components/onboarding/ContactDetails';
import KybVerification from '../components/onboarding/KybVerification';
import ReviewSubmit from '../components/onboarding/ReviewSubmit';
import Logo from '../components/Logo';

const OnboardingPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const totalSteps = 4;
  
  const [form, setForm] = useState({
    companyName: '',
    uen: '',
    incorporationDate: '',
    address: '',
    country: '',
    website: '',
    uboName: '',
    uboId: '',
    fullName: '',
    position: '',
    email: '',
    phone: '',
    kybStatus: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateForm = (updates: Partial<typeof form>) => {
    setForm(prev => ({ ...prev, ...updates }));
  };
  
  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!form.companyName) newErrors.companyName = 'Required';
      if (!form.uen) newErrors.uen = 'Required';
      if (!form.incorporationDate) newErrors.incorporationDate = 'Required';
      if (!form.address) newErrors.address = 'Required';
      if (!form.country) newErrors.country = 'Required';
    }
    
    if (currentStep === 2) {
      if (!form.fullName) newErrors.fullName = 'Required';
      if (!form.position) newErrors.position = 'Required';
      if (!/.+@.+\..+/.test(form.email)) newErrors.email = 'Invalid email format';
      if (!form.phone) newErrors.phone = 'Required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const nextStep = () => {
    if (!validate()) return;
    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };
  
  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };
  
  const startKYB = () => {
    updateForm({ kybStatus: 'In Progress' });
    setTimeout(() => {
      updateForm({ kybStatus: 'Completed' });
    }, 2000);
  };
  
  const submit = () => {
    if (!validate()) return;
    alert('Form submitted successfully!');
  };
  
  const getStepIcon = (step: number) => {
    switch(step) {
      case 1: return <Building2 className="w-5 h-5" />;
      case 2: return <CircleUser className="w-5 h-5" />;
      case 3: return <FileCheck className="w-5 h-5" />;
      case 4: return <Send className="w-5 h-5" />;
      default: return null;
    }
  };
  
  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return <EntityInformation form={form} updateForm={updateForm} errors={errors} isDarkMode={isDarkMode} />;
      case 2:
        return <ContactDetails form={form} updateForm={updateForm} errors={errors} isDarkMode={isDarkMode} />;
      case 3:
        return <KybVerification form={form} startKYB={startKYB} isDarkMode={isDarkMode} />;
      case 4:
        return <ReviewSubmit form={form} isDarkMode={isDarkMode} />;
      default:
        return null;
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen antialiased relative ${isDarkMode ? 'bg-qc-dark-900 text-gray-100' : 'bg-slate-50 text-slate-800'}`}>
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className={`rounded-2xl shadow-xl w-full max-w-2xl p-8 relative z-10 backdrop-blur-lg ${
          isDarkMode ? 'bg-qc-dark-800/80 border border-white/10' : 'bg-white/90'
        }`}>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <Link 
                to="/" 
                className={`mr-4 p-2 rounded-full transition-colors ${
                  isDarkMode ? 'hover:bg-qc-dark-700' : 'hover:bg-slate-100'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <Logo />
            </div>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${
                isDarkMode 
                  ? 'bg-qc-dark-700 hover:bg-qc-dark-600' 
                  : 'bg-slate-200 hover:bg-slate-300'
              }`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          
          <div className="mb-6">
            <h1 className="text-2xl font-bold mb-2">Get Started with Quantum Chain</h1>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
              Complete your onboarding to access our quantum-secure blockchain infrastructure
            </p>
          </div>
          
          {/* Progress */}
          <div className="flex items-center mb-8">
            <div className={`text-sm font-medium mr-2 ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
              Step {currentStep} of {totalSteps}
            </div>
            <div className="flex-1">
              <div className={`rounded-full h-2 ${isDarkMode ? 'bg-qc-dark-700' : 'bg-slate-200'}`}>
                <div 
                  className="rounded-full h-2 transition-all duration-300 ease-in-out bg-qc-blue"
                  style={{ width: `${(currentStep/totalSteps)*100}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          {/* Step indicators */}
          <div className="flex justify-between mb-8">
            {[1, 2, 3, 4].map(step => (
              <div key={step} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  currentStep >= step 
                    ? 'bg-qc-blue text-qc-dark-900'
                    : isDarkMode ? 'bg-qc-dark-700 text-gray-400' : 'bg-slate-200 text-slate-400'
                }`}>
                  {getStepIcon(step)}
                </div>
                <div className={`text-xs mt-1 font-medium ${
                  currentStep >= step 
                    ? 'text-qc-blue'
                    : isDarkMode ? 'text-gray-400' : 'text-slate-400'
                }`}>
                  {step === 1 ? 'Entity' : 
                   step === 2 ? 'Contact' : 
                   step === 3 ? 'KYB' : 'Review'}
                </div>
              </div>
            ))}
          </div>
          
          {/* Form Structure */}
          <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="space-y-6">
            {renderStep()}
            
            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <button 
                type="button" 
                onClick={prevStep} 
                disabled={currentStep === 1}
                className={`px-4 py-2 rounded transition-colors ${
                  currentStep === 1 
                    ? isDarkMode 
                      ? 'bg-qc-dark-700 text-gray-400 cursor-not-allowed'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : isDarkMode
                      ? 'bg-qc-dark-700 hover:bg-qc-dark-600 text-gray-100'
                      : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                }`}
              >
                Back
              </button>
              
              {currentStep < totalSteps ? (
                <button 
                  type="button" 
                  onClick={nextStep}
                  className="btn-primary"
                >
                  Next
                </button>
              ) : (
                <button 
                  type="submit"
                  className="btn-primary"
                >
                  Submit
                </button>
              )}
            </div>
          </form>
          
          <footer className={`mt-8 text-center text-sm ${isDarkMode ? 'text-gray-500' : 'text-slate-500'}`}>
            <p>Support: <a href="mailto:support@quantumcha.in" className="text-qc-blue hover:text-qc-cyan transition-colors">support@quantumcha.in</a></p>
            <p>Powered by Quantum Chain</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
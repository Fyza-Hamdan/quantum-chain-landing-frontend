import { CircleOff, ShieldCheck } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center">
      <div className="relative mr-2">
        <CircleOff className="w-8 h-8 text-qc-blue absolute" />
        <ShieldCheck className="w-8 h-8 text-qc-purple opacity-75 transform translate-x-1 translate-y-1" />
      </div>
      <div>
        <h1 className="text-xl font-bold text-white">Quantum<span className="text-qc-blue">Chain</span></h1>
        <p className="text-xs text-gray-400 leading-none">Quantum-Secure · AI-Compliant</p>
      </div>
    </div>
  );
};

export default Logo;
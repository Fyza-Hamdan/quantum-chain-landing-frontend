import { FC } from 'react';
import { 
  ShieldCheck, ArrowRightLeft, Scale, Layers, 
  LineChart, LockKeyhole
} from 'lucide-react';

interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureItem: FC<FeatureItemProps> = ({ icon, title, description }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 mt-1">
      <div className="w-12 h-12 rounded-lg bg-qc-blue/10 flex items-center justify-center">
        {icon}
      </div>
    </div>
    <div>
      <h3 className="text-lg font-medium text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  </div>
);

const features = [
  {
    icon: <LockKeyhole className="w-6 h-6 text-qc-blue" />,
    title: "End-to-End Quantum Encryption",
    description: "All data is encrypted using post-quantum algorithms resistant to quantum computer attacks."
  },
  {
    icon: <ArrowRightLeft className="w-6 h-6 text-qc-blue" />,
    title: "Real-Time Transaction Monitoring",
    description: "Track and verify transactions across the blockchain with millisecond latency."
  },
  {
    icon: <Scale className="w-6 h-6 text-qc-blue" />,
    title: "AI-Based AML & KYC Engine",
    description: "Automated compliance checks reduce manual workload and minimize human error."
  },
  {
    icon: <Layers className="w-6 h-6 text-qc-blue" />,
    title: "Modular Architecture for Scalability",
    description: "Easily scale specific components of your infrastructure as your business grows."
  },
  {
    icon: <LineChart className="w-6 h-6 text-qc-blue" />,
    title: "Transparent Ledger with Permissioned Access",
    description: "Balance transparency with privacy through customizable permission controls."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-qc-blue" />,
    title: "Enterprise-Grade Security",
    description: "Military-grade security protocols protect your financial data at all times."
  }
];

const FeatureShowcase = () => {
  return (
    <section id="security" className="section relative">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">
            <span className="bg-gradient-to-r from-qc-blue to-qc-purple bg-clip-text text-transparent">
              Advanced Features
            </span> for Financial Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {features.map((feature, index) => (
              <FeatureItem 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;
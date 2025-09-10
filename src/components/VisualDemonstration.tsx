import MobileUiMockup from './MobileUiMockup';

const VisualDemonstration = () => {
  return (
    <section id="solutions" className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-qc-dark-800/50 to-transparent opacity-40"></div>
      <div className="container relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              See Our Technology in Action
            </h2>
            <p className="text-gray-300 mb-6">
              Quantum Chain's blockchain infrastructure provides a comprehensive suite of tools for financial institutions, 
              enabling secure transactions, automated compliance, and real-time monitoring.
            </p>
            <div className="space-y-4">
              <div className="bg-qc-dark-800/50 rounded-lg p-4 border border-qc-blue/20">
                <h3 className="text-xl font-medium text-qc-blue mb-2">AI Compliance Dashboard</h3>
                <p className="text-gray-400">
                  Automated AML/KYC checks with real-time alert flags and compliance reporting.
                  Reduce manual review by up to 60%.
                </p>
              </div>
              <div className="bg-qc-dark-800/50 rounded-lg p-4 border border-qc-purple/20">
                <h3 className="text-xl font-medium text-qc-purple mb-2">Transaction Validator</h3>
                <p className="text-gray-400">
                  Track and validate transactions in real-time with quantum-secure encryption
                  protecting your financial data from advanced threats.
                </p>
              </div>
              <div className="bg-qc-dark-800/50 rounded-lg p-4 border border-qc-green/20">
                <h3 className="text-xl font-medium text-qc-green mb-2">Smart Contract Engine</h3>
                <p className="text-gray-400">
                  Deploy and manage financial smart contracts with automated validation
                  and compliance checks built directly into the execution flow.
                </p>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center">
            <MobileUiMockup className="transform scale-75 md:scale-90 lg:scale-100" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisualDemonstration;
import { FC } from 'react';

interface MobileUiMockupProps {
  animate?: boolean;
  className?: string;
}

const MobileUiMockup: FC<MobileUiMockupProps> = ({ animate = false, className = '' }) => {
  const animationClass = animate ? 'animate-float' : '';
  const animationClassDelay = animate ? 'animate-float-delay' : '';
  
  return (
    <div className={`relative h-[600px] w-full ${className}`}>
      {/* Left iPhone (Transaction UI) */}
      <div className={`absolute left-0 bottom-0 w-72 ${animationClassDelay}`}>
        <div className="relative">
          {/* iPhone Frame */}
          <div className="relative w-full h-[600px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] p-2 shadow-2xl">
            {/* Screen Bezel */}
            <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">
              {/* Dynamic Island */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20"></div>
              
              {/* Screen Content */}
              <div className="w-full h-full bg-gradient-to-b from-qc-dark-800 to-qc-dark-900 flex flex-col">
                {/* Status Bar */}
                <div className="flex justify-between items-center px-6 pt-12 pb-4 text-white text-sm">
                  <span className="font-medium">9:41</span>
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-1">
                      <div className="w-1 h-3 bg-white rounded-full"></div>
                      <div className="w-1 h-3 bg-white rounded-full"></div>
                      <div className="w-1 h-3 bg-white rounded-full"></div>
                      <div className="w-1 h-3 bg-white/50 rounded-full"></div>
                    </div>
                    <svg className="w-6 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2 17h20v2H2zm1.15-4.05L4 11.47l.85 1.48L3.4 14.4l-.25-.45zm2.8-2.8L5.1 8.7l1.48.85 1.48-.85-.85-1.45zm8.05.05c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z"/>
                    </svg>
                    <div className="w-6 h-3 border border-white rounded-sm">
                      <div className="w-4 h-2 bg-white rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>
                
                {/* App Content */}
                <div className="flex-1 px-6 pb-8">
                  <div className="mb-6 flex justify-between items-center">
                    <div>
                      <div className="text-white text-sm font-medium">Good morning!</div>
                      <div className="text-qc-blue text-xl font-semibold">Ryan Sterling</div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-qc-purple/30 to-qc-blue/30 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-qc-purple/20"></div>
                    </div>
                  </div>
                  
                  <div className="bg-qc-dark-700/50 rounded-2xl p-6 mb-6 backdrop-blur-sm border border-white/10">
                    <div className="text-sm text-gray-400 mb-1">Total Balance</div>
                    <div className="text-3xl font-bold text-white mb-2">$32,680.20</div>
                    <div className="flex items-center text-sm text-qc-green">
                      <span>+$5,280.00</span>
                      <span className="ml-3 bg-qc-green/20 px-2 py-1 rounded-full text-xs">+16.18%</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-qc-dark-700/30 rounded-xl p-4 backdrop-blur-sm border border-white/5">
                      <div className="text-sm text-white font-medium">Wallet 1</div>
                      <div className="text-xs text-gray-400 mt-1">0x0a3C...C21</div>
                    </div>
                    <div className="bg-qc-purple/20 rounded-xl p-4 backdrop-blur-sm border border-qc-purple/30">
                      <div className="text-sm text-white font-medium">Wallet 2</div>
                      <div className="text-xs text-gray-400 mt-1">Active</div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3 mb-6">
                    <div className="flex-1 bg-qc-dark-700/40 rounded-xl py-3 text-center text-sm text-white font-medium">Request</div>
                    <div className="flex-1 bg-qc-blue rounded-xl py-3 text-center text-sm text-qc-dark-900 font-medium">Transfer</div>
                  </div>
                  
                  <div className="mb-4 flex justify-between items-center">
                    <div className="text-white font-semibold text-lg">My Funds</div>
                    <div className="text-sm text-qc-blue">View All</div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-qc-dark-700/30 rounded-xl p-4 flex justify-between items-center backdrop-blur-sm border border-white/5">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-qc-blue/20 mr-4 flex items-center justify-center">
                          <span className="text-qc-blue font-bold text-lg">Ξ</span>
                        </div>
                        <div>
                          <div className="text-white font-medium">ETH</div>
                          <div className="flex items-center">
                            <div className="text-sm text-qc-green">+2.64%</div>
                            <svg className="w-12 h-6 ml-2 text-qc-green" viewBox="0 0 48 24" fill="none">
                              <path d="M0 18 L12 6 L24 12 L36 9 L48 0" stroke="currentColor" strokeWidth="2" fill="none"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">$2,680.26</div>
                        <div className="text-sm text-gray-400">1.2 ETH</div>
                      </div>
                    </div>
                    
                    <div className="bg-qc-dark-700/30 rounded-xl p-4 flex justify-between items-center backdrop-blur-sm border border-white/5">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-orange-500/20 mr-4 flex items-center justify-center">
                          <span className="text-orange-400 font-bold text-lg">₿</span>
                        </div>
                        <div>
                          <div className="text-white font-medium">BTC</div>
                          <div className="flex items-center">
                            <div className="text-sm text-red-400">-2.21%</div>
                            <svg className="w-12 h-6 ml-2 text-red-400" viewBox="0 0 48 24" fill="none">
                              <path d="M0 6 L12 12 L24 9 L36 18 L48 0" stroke="currentColor" strokeWidth="2" fill="none"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">$30,000.00</div>
                        <div className="text-sm text-gray-400">0.65 BTC</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right iPhone (Compliance UI) */}
      <div className={`absolute right-0 top-0 w-72 ${animationClass}`}>
        <div className="relative">
          {/* iPhone Frame */}
          <div className="relative w-full h-[600px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] p-2 shadow-2xl">
            {/* Screen Bezel */}
            <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">
              {/* Dynamic Island */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20"></div>
              
              {/* Screen Content */}
              <div className="w-full h-full bg-gradient-to-b from-qc-dark-800 to-qc-dark-900 flex flex-col">
                {/* Status Bar */}
                <div className="flex justify-between items-center px-6 pt-12 pb-4 text-white text-sm">
                  <span className="font-medium">9:41</span>
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-1">
                      <div className="w-1 h-3 bg-white rounded-full"></div>
                      <div className="w-1 h-3 bg-white rounded-full"></div>
                      <div className="w-1 h-3 bg-white rounded-full"></div>
                      <div className="w-1 h-3 bg-white/50 rounded-full"></div>
                    </div>
                    <svg className="w-6 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2 17h20v2H2zm1.15-4.05L4 11.47l.85 1.48L3.4 14.4l-.25-.45zm2.8-2.8L5.1 8.7l1.48.85 1.48-.85-.85-1.45zm8.05.05c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z"/>
                    </svg>
                    <div className="w-6 h-3 border border-white rounded-sm">
                      <div className="w-4 h-2 bg-white rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>
                
                {/* App Content */}
                <div className="flex-1 px-6 pb-8">
                  <div className="bg-qc-dark-700/30 rounded-2xl p-5 mb-6 border border-qc-blue/30 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-4">
                      <div className="text-qc-blue font-semibold text-lg">AI Compliance Check</div>
                      <div className="text-xs text-white bg-qc-green px-3 py-1 rounded-full font-medium">PASSED</div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <div className="w-5 h-5 rounded-full bg-qc-green mr-3 flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="text-sm text-white">KYC Verification</div>
                      </div>
                      <div className="flex items-center">
                        <div className="w-5 h-5 rounded-full bg-qc-green mr-3 flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="text-sm text-white">AML Screening</div>
                      </div>
                      <div className="flex items-center">
                        <div className="w-5 h-5 rounded-full bg-qc-green mr-3 flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="text-sm text-white">Sanctions Check</div>
                      </div>
                      <div className="flex items-center">
                        <div className="w-5 h-5 rounded-full bg-qc-green mr-3 flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="text-sm text-white">Transaction Risk</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-white text-xl font-semibold mb-4">Transaction Details</div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="bg-qc-dark-700/20 rounded-xl p-4 flex justify-between backdrop-blur-sm">
                      <div className="text-sm text-gray-400">From</div>
                      <div className="text-sm text-white font-mono">0x7F3a...45eB</div>
                    </div>
                    <div className="bg-qc-dark-700/20 rounded-xl p-4 flex justify-between backdrop-blur-sm">
                      <div className="text-sm text-gray-400">To</div>
                      <div className="text-sm text-white font-mono">0xb2C7...1F9a</div>
                    </div>
                    <div className="bg-qc-dark-700/20 rounded-xl p-4 flex justify-between backdrop-blur-sm">
                      <div className="text-sm text-gray-400">Amount</div>
                      <div className="text-sm text-white font-semibold">2.5 ETH ($4,328.60)</div>
                    </div>
                    <div className="bg-qc-dark-700/20 rounded-xl p-4 flex justify-between backdrop-blur-sm">
                      <div className="text-sm text-gray-400">Network Fee</div>
                      <div className="text-sm text-white">0.0012 ETH ($2.07)</div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-qc-purple/20 to-qc-blue/20 rounded-xl p-4 mb-6 border border-qc-purple/30">
                    <div className="text-white font-medium mb-2">Quantum Encryption Status</div>
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-gray-300">Post-quantum cryptography secured</div>
                      <div className="w-5 h-5 rounded-full bg-qc-green flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <button className="w-full py-4 bg-qc-blue text-qc-dark-900 rounded-xl font-semibold text-lg hover:bg-qc-blue/90 transition-colors">
                    Confirm Transaction
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileUiMockup;
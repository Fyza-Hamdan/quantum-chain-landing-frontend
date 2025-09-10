import Logo from './Logo';
import { Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-qc-dark-900 border-t border-white/10 pt-12 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <Logo />
            <p className="text-gray-400 mt-4 mb-6">
              Building the next generation of quantum-secure blockchain infrastructure for financial services.
            </p>
            <div className="flex space-x-4">
              <a href="#twitter" className="text-gray-400 hover:text-qc-blue transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#linkedin" className="text-gray-400 hover:text-qc-blue transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#github" className="text-gray-400 hover:text-qc-blue transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-qc-blue transition-colors">About Us</a></li>
              <li><a href="#careers" className="text-gray-400 hover:text-qc-blue transition-colors">Careers</a></li>
              <li><a href="#blog" className="text-gray-400 hover:text-qc-blue transition-colors">Blog</a></li>
              <li><a href="#press" className="text-gray-400 hover:text-qc-blue transition-colors">Press</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#documentation" className="text-gray-400 hover:text-qc-blue transition-colors">Documentation</a></li>
              <li><a href="#whitepaper" className="text-gray-400 hover:text-qc-blue transition-colors">Whitepaper</a></li>
              <li><a href="#roadmap" className="text-gray-400 hover:text-qc-blue transition-colors">Roadmap</a></li>
              <li><a href="#support" className="text-gray-400 hover:text-qc-blue transition-colors">Support</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-qc-blue mr-2" />
                <span className="text-gray-400">10 Marina View, #24-01<br />Singapore 018980</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-qc-blue mr-2" />
                <a href="mailto:support@quantumcha.in" className="text-gray-400 hover:text-qc-blue transition-colors">
                  support@quantumcha.in
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-qc-blue mr-2" />
                <a href="tel:+6581234567" className="text-gray-400 hover:text-qc-blue transition-colors">
                  +65 8123 4567
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Quantum Chain. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#privacy" className="text-gray-500 text-sm hover:text-qc-blue transition-colors">Privacy Policy</a>
            <a href="#terms" className="text-gray-500 text-sm hover:text-qc-blue transition-colors">Terms of Service</a>
            <a href="#cookies" className="text-gray-500 text-sm hover:text-qc-blue transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
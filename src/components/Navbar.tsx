import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-qc-dark-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container py-4">
        <div className="flex items-center justify-between">
          <Logo />
          
          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm font-medium text-gray-200 hover:text-qc-blue transition-colors">
              Features
            </a>
            <a href="#security" className="text-sm font-medium text-gray-200 hover:text-qc-blue transition-colors">
              Security
            </a>
            <a href="#solutions" className="text-sm font-medium text-gray-200 hover:text-qc-blue transition-colors">
              Solutions
            </a>
            <a href="#testimonials" className="text-sm font-medium text-gray-200 hover:text-qc-blue transition-colors">
              Testimonials
            </a>
            <a href="/onboarding" className="text-sm font-medium text-gray-200 hover:text-qc-blue transition-colors">
              Get Started
            </a>
            <a 
              href="#contact" 
              className="btn-primary flex items-center text-sm px-4 py-2"
            >
              Book a Demo
              <ChevronRight className="ml-1 h-4 w-4" />
            </a>
          </nav>
          
          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-qc-dark-800/95 backdrop-blur-md">
          <div className="container py-4 space-y-3">
            <a 
              href="#features" 
              className="block text-lg font-medium text-white hover:text-qc-blue"
              onClick={() => setIsOpen(false)}
            >
              Features
            </a>
            <a 
              href="#security" 
              className="block text-lg font-medium text-white hover:text-qc-blue"
              onClick={() => setIsOpen(false)}
            >
              Security
            </a>
            <a 
              href="#solutions" 
              className="block text-lg font-medium text-white hover:text-qc-blue"
              onClick={() => setIsOpen(false)}
            >
              Solutions
            </a>
            <a 
              href="#testimonials" 
              className="block text-lg font-medium text-white hover:text-qc-blue"
              onClick={() => setIsOpen(false)}
            >
              Testimonials
            </a>
            <a 
              href="/onboarding" 
              className="block text-lg font-medium text-white hover:text-qc-blue"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </a>
            <a 
              href="#contact" 
              className="btn-primary inline-flex items-center"
              onClick={() => setIsOpen(false)}
            >
              Book a Demo
              <ChevronRight className="ml-1 h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
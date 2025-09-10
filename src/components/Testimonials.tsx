import { FC, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  position: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Quantum Chain enabled us to slash compliance review times by 60%. Their infrastructure has revolutionized how we handle regulatory requirements.",
    author: "Jane Smith",
    position: "CTO",
    company: "DigitalBank"
  },
  {
    quote: "Finally a blockchain infrastructure solution that speaks the language of enterprise finance. Quantum Chain bridges the gap between emerging technology and institutional requirements.",
    author: "Michael Johnson",
    position: "Head of Operations",
    company: "GlobalFinTech"
  },
  {
    quote: "The post-quantum security features give us confidence that our infrastructure is future-proofed. We're no longer worried about quantum computing threats.",
    author: "Sarah Williams",
    position: "CISO",
    company: "SecureFinance"
  }
];

interface TestimonialCardProps {
  testimonial: Testimonial;
  isActive: boolean;
}

const TestimonialCard: FC<TestimonialCardProps> = ({ testimonial, isActive }) => (
  <div 
    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
    }`}
  >
    <div className="bg-qc-dark-800/70 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
      <div className="mb-6">
        <svg className="w-10 h-10 text-qc-blue opacity-50" fill="currentColor" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 8c-5.5 0-10 4.5-10 10v10h10V18H6c0-4.5 4-5 4-5V8zm20 0c-5.5 0-10 4.5-10 10v10h10V18h-4c0-4.5 4-5 4-5V8z" />
        </svg>
      </div>
      <blockquote className="text-xl text-white mb-6">"{testimonial.quote}"</blockquote>
      <div>
        <p className="font-medium text-qc-blue">{testimonial.author}</p>
        <p className="text-gray-400">{testimonial.position}, {testimonial.company}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const next = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };
  
  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  
  return (
    <section id="testimonials" className="section relative">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">
            What Our Clients Say
          </h2>
          
          <div className="relative h-80 sm:h-64">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={index} 
                testimonial={testimonial} 
                isActive={index === activeIndex} 
              />
            ))}
            
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2 z-20">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === activeIndex ? 'bg-qc-blue' : 'bg-white/30'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            
            <button 
              onClick={prev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-qc-dark-900/60 flex items-center justify-center text-white z-20"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button 
              onClick={next}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-qc-dark-900/60 flex items-center justify-center text-white z-20"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
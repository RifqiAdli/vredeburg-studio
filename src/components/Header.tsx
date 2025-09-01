import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

interface HeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function Header({ mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Features', href: '#features' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  // Debounced scroll end detection
  const debounceScrollEnd = useCallback(() => {
    let timeoutId: NodeJS.Timeout;
    return () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    };
  }, []);

  const handleScrollEnd = debounceScrollEnd();

  // Improved active section detection
  const updateActiveSection = useCallback(() => {
    if (isScrolling) return; // Don't update during programmatic scrolling

    const sections = navItems.map(item => item.href.substring(1));
    const scrollPosition = window.scrollY + 100; // Offset for header height
    
    // Find the section that's currently in view
    let current = 'home';
    
    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop;
        if (scrollPosition >= offsetTop - 200) {
          current = section;
        }
      }
    }
    
    setActiveSection(current);
  }, [isScrolling, navItems]);

  // Handle scroll effect with improved synchronization
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          
          // Update scrolled state
          setScrolled(currentScrollY > 20);
          
          // Show/hide header based on scroll direction
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setHeaderVisible(false); // Scrolling down
          } else {
            setHeaderVisible(true); // Scrolling up
          }
          
          setLastScrollY(currentScrollY);
          
          // Update active section
          updateActiveSection();
          
          // Handle scroll end detection
          setIsScrolling(true);
          handleScrollEnd();
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, updateActiveSection, handleScrollEnd]);

  // Improved scroll to section with better synchronization
  const scrollToSection = useCallback((href: string) => {
    const targetSection = href.substring(1);
    const element = document.querySelector(href);
    
    if (element) {
      // Immediately update active state for better responsiveness
      setActiveSection(targetSection);
      setIsScrolling(true);
      
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerHeight;

      // Use a promise-based approach for better control
      const smoothScroll = () => {
        return new Promise<void>((resolve) => {
          const start = window.pageYOffset;
          const distance = offsetPosition - start;
          const duration = Math.min(Math.abs(distance) / 2, 800); // Dynamic duration based on distance
          const startTime = performance.now();

          const animateScroll = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smoother animation
            const easeInOutCubic = (t: number) => 
              t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
            
            const easedProgress = easeInOutCubic(progress);
            window.scrollTo(0, start + distance * easedProgress);

            if (progress < 1) {
              requestAnimationFrame(animateScroll);
            } else {
              resolve();
            }
          };

          requestAnimationFrame(animateScroll);
        });
      };

      smoothScroll().then(() => {
        // Small delay to ensure scroll is complete
        setTimeout(() => {
          setIsScrolling(false);
          // Force update active section after scroll completes
          setActiveSection(targetSection);
        }, 100);
      });
    }
    
    setMobileMenuOpen(false);
  }, [setMobileMenuOpen]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
      headerVisible ? 'translate-y-0' : '-translate-y-full'
    } ${
      scrolled 
        ? 'bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/80 shadow-2xl shadow-slate-900/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 group cursor-pointer" onClick={() => scrollToSection('#home')}>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/30 to-blue-400/30 rounded-full blur-lg group-hover:blur-xl transition-all duration-500 animate-pulse"></div>
                <Sparkles 
                  size={26} 
                  className="relative text-purple-400 group-hover:text-purple-300 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110" 
                />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent group-hover:from-purple-300 group-hover:via-blue-300 group-hover:to-emerald-300 transition-all duration-500 group-hover:scale-105">
                Vredeburg Studio
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ease-out group overflow-hidden ${
                    isActive
                      ? 'text-white bg-gradient-to-r from-purple-500/30 to-blue-500/30 border border-purple-500/40 shadow-lg shadow-purple-500/10 scale-105'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60 hover:scale-105 hover:shadow-lg hover:shadow-slate-800/20'
                  }`}
                >
                  <span className="relative z-10 transition-colors duration-300">{item.name}</span>
                  
                  {/* Animated background - improved */}
                  <div className={`absolute inset-0 rounded-xl transition-all duration-300 ease-out ${
                    isActive 
                      ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 scale-100' 
                      : 'bg-gradient-to-r from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/10 group-hover:to-blue-500/10 scale-95 group-hover:scale-100'
                  }`}></div>
                  
                  {/* Active indicator - improved positioning */}
                  <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full transition-all duration-300 ease-out ${
                    isActive ? 'w-8 opacity-100' : 'w-0 opacity-0'
                  }`}></div>
                  
                  {/* Hover shine effect - optimized */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out rounded-xl"></div>
                </button>
              );
            })}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex">
            <button className="group relative overflow-hidden bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="relative p-2 text-slate-300 hover:text-white transition-all duration-300 hover:bg-slate-800/50 rounded-lg"
            >
              <div className="relative w-6 h-6">
                <Menu 
                  size={24} 
                  className={`absolute inset-0 transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-0 rotate-180 scale-75' : 'opacity-100 rotate-0 scale-100'
                  }`} 
                />
                <X 
                  size={24} 
                  className={`absolute inset-0 transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-180 scale-75'
                  }`} 
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
          mobileMenuOpen 
            ? 'max-h-96 opacity-100' 
            : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-slate-900/95 backdrop-blur-xl border-t border-slate-700/50 mx-4 rounded-b-xl">
            <nav className="px-6 py-6 space-y-1">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 transform ${
                      isActive
                        ? 'text-white bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 translate-x-2'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50 hover:translate-x-2'
                    }`}
                    style={{ 
                      transitionDelay: mobileMenuOpen ? `${index * 50}ms` : '0ms' 
                    }}
                  >
                    <div className="flex items-center justify-between">
                      {item.name}
                      {isActive && (
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full animate-pulse"></div>
                      )}
                    </div>
                  </button>
                );
              })}
              
              {/* Mobile CTA */}
              <div className="pt-4 mt-4 border-t border-slate-700/50">
                <button className="w-full group relative overflow-hidden bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  <span className="relative z-10">Get Started</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Background blur overlay when mobile menu is open */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm -z-10 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
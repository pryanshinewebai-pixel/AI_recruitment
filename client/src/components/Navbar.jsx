import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserButton, SignedIn, SignedOut } from '@clerk/clerk-react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Force dark styling on html for the whole site whenever the app loads now that we have a dark theme
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.style.backgroundColor = '#000000';
    document.documentElement.style.color = '#ffffff';

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const isScrolled = scrollY > 50;
      setScrolled(isScrolled);
      
      // Calculate progress for smoother shrinking (0 to 1)
      const progress = Math.min(scrollY / 200, 1);
      setScrollProgress(progress);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Calculate dynamic values based on scroll progress
  const logoScale = 1 - scrollProgress * 0.25; // Shrinks from 1 to 0.75
  const padding = 24 - scrollProgress * 8; // Shrinks from 24px to 16px
  const headerHeight = 40 + padding * 0.5; // Dynamic height

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled || !isHomePage 
          ? 'bg-black/95 backdrop-blur-lg border-b border-[#333333]' 
          : 'bg-transparent'
      }`}
      style={{
        padding: `${padding}px 24px`,
        minHeight: `${headerHeight}px`,
      }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: 'min(1200px, 90vw)' }}>
        <div className="flex items-center justify-between" style={{ minHeight: '40px' }}>
          
          {/* Logo */}
          <div className="flex items-center gap-10">
            <Link 
              to="/" 
              className="flex items-center gap-3 transform transition-transform duration-300"
              style={{ transform: `scale(${logoScale})`, transformOrigin: 'left center' }}
            >
              <span 
                className="font-light tracking-wide text-white font-display uppercase hover:opacity-70 transition-opacity duration-300"
                style={{ 
                  fontFamily: "'Jost', sans-serif",
                  fontSize: scrolled ? '18px' : '22px',
                  letterSpacing: scrolled ? '0.08em' : '0.12em',
                  transition: 'all 300ms ease-out'
                }}
              >
                Hire <span style={{ fontWeight: 400, color: '#c8f135' }}>Vision</span>
              </span>
            </Link>
            
            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8 ml-8">
              {[
                { label: 'Jobs', path: '/jobs' },
                { label: 'AI Coach', path: '/prepare-interview' },
                { label: 'Dashboard', path: '/dashboard' }
              ].map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className="text-xs uppercase tracking-widest font-light text-[#a3a3a3] hover:text-white transition-all duration-300 relative group"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    opacity: scrolled ? 0.8 : 1,
                    fontSize: scrolled ? '10px' : '11px',
                  }}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#c8f135] group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-6">
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-6">
              <SignedOut>
                <div className="flex items-center gap-6">
                  <Link 
                    to="/role-selection?action=signin" 
                    className="text-xs uppercase tracking-widest font-light text-[#a3a3a3] hover:text-white transition-colors duration-300"
                    style={{ 
                      fontFamily: "'Inter', sans-serif",
                      fontSize: scrolled ? '9px' : '10px',
                      opacity: scrolled ? 0.8 : 1,
                    }}
                  >
                    Sign In
                  </Link>
                  <Link to="/role-selection?action=signup">
                    <button 
                      className="text-black bg-[#c8f135] rounded-full hover:bg-white hover:shadow-lg transition-all duration-300 font-normal uppercase tracking-widest"
                      style={{ 
                        fontFamily: "'Inter', sans-serif",
                        padding: scrolled ? '6px 16px' : '8px 24px',
                        fontSize: scrolled ? '9px' : '11px',
                        transform: 'translateZ(0)',
                        willChange: 'transform'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05) translateZ(0)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1) translateZ(0)'}
                    >
                      Get Started
                    </button>
                  </Link>
                </div>
              </SignedOut>
              <SignedIn>
                <div className="flex items-center gap-3">
                  <UserButton 
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "w-8 h-8 rounded-full border border-[#333333] transition-all duration-300",
                        userButtonTrigger: "focus:shadow-none hover:opacity-80 transition-opacity duration-300"
                      }
                    }} 
                  />
                </div>
              </SignedIn>
            </div>

            {/* Mobile Actions Container */}
            <div className="flex md:hidden items-center gap-4">
              <SignedIn>
                <UserButton 
                  appearance={{
                    elements: {
                      userButtonAvatarBox: "w-8 h-8 rounded-full border border-[#333333] transition-all duration-300",
                      userButtonTrigger: "focus:shadow-none hover:opacity-80 transition-opacity duration-300"
                    }
                  }} 
                />
              </SignedIn>
              
              {/* Hamburger Button */}
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="text-white hover:text-[#c8f135] transition-colors p-2 z-50 relative focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed inset-y-0 right-0 w-full max-w-[280px] bg-black/95 backdrop-blur-xl border-l border-[#333333] z-40 transform transition-transform duration-300 ease-in-out md:hidden shadow-2xl flex flex-col justify-between p-6 pt-24 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-4">
          <p className="text-[10px] font-black text-[#666666] uppercase tracking-[0.3em] border-b border-[#222222] pb-3 mb-2">Navigation</p>
          {[
            { label: 'Jobs', path: '/jobs' },
            { label: 'AI Coach', path: '/prepare-interview' },
            { label: 'Dashboard', path: '/dashboard' }
          ].map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              onClick={() => setIsOpen(false)}
              className="text-xs uppercase tracking-widest font-semibold text-[#a3a3a3] hover:text-white transition-colors duration-300 py-3 min-h-[44px] flex items-center"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-[#222222] pt-6">
          <SignedOut>
            <Link 
              to="/role-selection?action=signin" 
              onClick={() => setIsOpen(false)}
              className="text-xs uppercase tracking-widest font-black text-[#a3a3a3] hover:text-white transition-colors duration-300 py-3 min-h-[44px] flex items-center justify-center border border-[#333333] rounded-2xl bg-white/5"
            >
              Sign In
            </Link>
            <Link to="/role-selection?action=signup" onClick={() => setIsOpen(false)}>
              <button className="w-full text-black bg-[#c8f135] rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 font-bold uppercase tracking-widest py-3.5 min-h-[44px]">
                Get Started
              </button>
            </Link>
          </SignedOut>
          <SignedIn>
            <div className="flex items-center justify-between p-3 bg-[#111111] rounded-2xl border border-[#222222] min-h-[44px]">
              <span className="text-[10px] uppercase font-black tracking-widest text-[#a3a3a3]">Clerk Profile</span>
              <UserButton 
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-8 h-8 rounded-full border border-[#333333]"
                  }
                }} 
              />
            </div>
          </SignedIn>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-[#c8f135] to-transparent"
        style={{
          width: `${scrollProgress * 100}%`,
          transition: 'width 100ms ease-out',
          opacity: scrolled ? 1 : 0,
        }}
      />
    </nav>
  );
}
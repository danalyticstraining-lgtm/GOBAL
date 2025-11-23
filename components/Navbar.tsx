import React, { useState } from 'react';
import { Menu, X, Globe, User } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Destinations', id: 'destinations' },
    { name: 'Packages', id: 'packages' },
    { name: 'Offers', id: 'offers' },
    { name: 'About Us', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer gap-2"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-primary-600 p-2 rounded-lg">
              <Globe className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500">
              GlobalLY
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => onNavigate(link.id)}
                className="text-slate-600 hover:text-primary-600 font-medium transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => onNavigate('planner')}
              className="bg-primary-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/30 active:scale-95"
            >
              Plan with AI
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-primary-600 focus:outline-none"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-lg animate-in slide-in-from-top-5">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  onNavigate(link.id);
                  setIsOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-base font-medium text-slate-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 px-4">
               <button 
                  onClick={() => {
                    onNavigate('planner');
                    setIsOpen(false);
                  }}
                  className="w-full bg-primary-600 text-white px-4 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors shadow-md"
                >
                  Plan My Trip
                </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
import React from 'react';
import { Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
               <div className="bg-primary-600 p-1.5 rounded-lg">
                <Globe className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">GlobalLY</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Making the world accessible, one journey at a time. We use advanced technology to curate perfect travel experiences suited just for you.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Press</a></li>
            </ul>
          </div>

           <div>
            <h4 className="text-white font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

           <div>
            <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4 text-sm">Subscribe for the latest travel deals and AI planning tips.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-slate-800 text-white px-4 py-2 rounded-l-lg outline-none focus:ring-1 focus:ring-primary-500 w-full border border-slate-700" />
              <button className="bg-primary-600 text-white px-4 py-2 rounded-r-lg font-bold hover:bg-primary-700 transition-colors">Join</button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} GlobalLY Travel. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
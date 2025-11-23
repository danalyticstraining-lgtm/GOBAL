import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="py-20 bg-white" id="contact">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-primary-600 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          <div className="p-10 md:p-14 md:w-5/12 text-white flex flex-col justify-between bg-primary-700">
            <div>
              <h2 className="text-3xl font-extrabold mb-6">Get in Touch</h2>
              <p className="text-primary-100 text-lg mb-10 leading-relaxed">
                Have questions about a package or need help planning? Our team is here to assist you 24/7.
              </p>
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 mr-4 text-accent-400 shrink-0" />
                  <div>
                    <p className="font-bold text-lg">+1 (555) 123-4567</p>
                    <p className="text-primary-200 text-sm">Mon-Fri 9am to 6pm</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 mr-4 text-accent-400 shrink-0" />
                  <div>
                    <p className="font-bold text-lg">support@globally.com</p>
                    <p className="text-primary-200 text-sm">Online support 24/7</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 mr-4 text-accent-400 shrink-0" />
                  <div>
                    <p className="font-bold text-lg">100 Travel Way</p>
                    <p className="text-primary-200 text-sm">San Francisco, CA 94105</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 md:mt-0 flex space-x-4">
              {/* Social icons placeholders */}
              <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer flex items-center justify-center">
                 <span className="font-bold">fb</span>
              </div>
               <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer flex items-center justify-center">
                 <span className="font-bold">in</span>
              </div>
               <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer flex items-center justify-center">
                 <span className="font-bold">tw</span>
              </div>
            </div>
          </div>

          <div className="p-10 md:p-14 md:w-7/12 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="John" />
                </div>
                <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="Tell us about your dream trip..."></textarea>
              </div>
              <button 
                type="submit"
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${sent ? 'bg-green-500 text-white' : 'bg-slate-900 text-white hover:bg-primary-600'}`}
              >
                {sent ? (
                  <>Message Sent!</>
                ) : (
                  <>Send Message <Send className="w-5 h-5" /></>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
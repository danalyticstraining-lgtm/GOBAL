import React from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

interface HeroProps {
  onStartPlanning: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartPlanning }) => {
  return (
    <div className="relative pt-16 pb-32 flex content-center items-center justify-center min-h-[85vh]">
      {/* Background Image */}
      <div 
        className="absolute top-0 w-full h-full bg-center bg-cover z-0" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <span className="w-full h-full absolute opacity-40 bg-black"></span>
        <span className="w-full h-full absolute opacity-40 bg-gradient-to-b from-transparent via-transparent to-slate-900"></span>
      </div>

      <div className="container relative mx-auto px-4 z-10">
        <div className="flex flex-wrap items-center justify-center text-center">
          <div className="w-full lg:w-8/12">
            <h1 className="text-white font-extrabold text-5xl sm:text-6xl md:text-7xl leading-tight mb-6 drop-shadow-lg">
              Discover Your Next <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-primary-400">
                Great Adventure
              </span>
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-slate-200 mb-12 font-medium max-w-2xl mx-auto drop-shadow-md">
              Experience the world like never before. Custom itineraries, premium stays, and unforgettable memories tailored just for you.
            </p>
            
            {/* Quick Search Bar Mockup */}
            <div className="bg-white/95 backdrop-blur-sm p-3 rounded-2xl shadow-2xl max-w-4xl mx-auto transform transition-all hover:scale-[1.01]">
              <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-colors">
                  <MapPin className="text-primary-500 w-5 h-5 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Where to?" 
                    className="bg-transparent w-full outline-none text-slate-700 placeholder-slate-400 font-medium" 
                  />
                </div>
                <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-colors">
                  <Calendar className="text-primary-500 w-5 h-5 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Date" 
                    onFocus={(e) => (e.target.type = 'date')}
                    onBlur={(e) => (e.target.type = 'text')}
                    className="bg-transparent w-full outline-none text-slate-700 placeholder-slate-400 font-medium" 
                  />
                </div>
                 <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-colors">
                  <Users className="text-primary-500 w-5 h-5 mr-3" />
                  <input 
                    type="number" 
                    placeholder="Travelers" 
                    min={1}
                    className="bg-transparent w-full outline-none text-slate-700 placeholder-slate-400 font-medium" 
                  />
                </div>
                <button 
                  onClick={onStartPlanning}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 md:w-auto w-full"
                >
                  <Search className="w-5 h-5" />
                  <span>Search</span>
                </button>
              </div>
            </div>
            
            <div className="mt-8 flex justify-center gap-4 text-white/80 text-sm font-medium">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent-400"></span> Verified Hotels</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent-400"></span> 24/7 Support</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent-400"></span> Best Price Guarantee</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { TripRequest, GeneratedPackage } from '../types';
import { generateTravelPackage } from '../services/geminiService';
import { Loader2, Sparkles, CheckCircle2, Map, Calendar, DollarSign, Hotel, Plane } from 'lucide-react';

export const Planner: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'result' | 'success'>('form');
  const [formData, setFormData] = useState<TripRequest>({
    destination: '',
    duration: 5,
    travelers: 2,
    budget: 'Standard',
    interests: ''
  });
  const [generatedPackage, setGeneratedPackage] = useState<GeneratedPackage | null>(null);

  const handleGenerate = async () => {
    if (!formData.destination) return;
    setStep('loading');
    try {
      const result = await generateTravelPackage(formData);
      setGeneratedPackage(result);
      setStep('result');
    } catch (e) {
      console.error(e);
      setStep('form');
      alert('Failed to generate itinerary. Please try again.');
    }
  };

  const handleBook = () => {
    // Simulate booking API call
    setTimeout(() => setStep('success'), 1000);
  };

  if (step === 'loading') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-primary-200 rounded-full animate-ping opacity-25"></div>
          <div className="bg-white p-4 rounded-full shadow-xl relative z-10">
            <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
          </div>
        </div>
        <h3 className="mt-8 text-2xl font-bold text-slate-800">Designing Your Dream Trip...</h3>
        <p className="text-slate-500 mt-2 max-w-md">Our AI is checking flights, finding the best hotels, and curating activities for {formData.destination}.</p>
      </div>
    );
  }

  if (step === 'success') {
     return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
        <div className="bg-green-100 p-6 rounded-full mb-6">
          <CheckCircle2 className="w-16 h-16 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Booking Confirmed!</h2>
        <p className="text-slate-600 text-lg max-w-lg mb-8">
          Your trip to <span className="font-semibold text-slate-900">{formData.destination}</span> has been reserved. Check your email for the detailed itinerary and tickets.
        </p>
        <button 
          onClick={() => { setStep('form'); setFormData({ ...formData, destination: '' }); }}
          className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors"
        >
          Plan Another Trip
        </button>
      </div>
    );
  }

  if (step === 'result' && generatedPackage) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-bold tracking-wide uppercase">AI Generated Package</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">{generatedPackage.packageName}</h2>
            <p className="text-slate-500 text-lg mt-2 max-w-2xl">{generatedPackage.description}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 text-center min-w-[200px]">
            <p className="text-slate-400 font-medium text-sm uppercase tracking-wider">Total per person</p>
            <p className="text-4xl font-extrabold text-primary-600 mt-1">${generatedPackage.pricePerPerson}</p>
            <button 
              onClick={handleBook}
              className="w-full mt-4 bg-primary-600 text-white py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors shadow-primary-500/20 shadow-lg"
            >
              Book Now
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Itinerary */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-2">
                <Map className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-slate-800 text-lg">Day-by-Day Itinerary</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {generatedPackage.itinerary.map((day) => (
                  <div key={day.day} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary-100 text-primary-700 font-bold w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                        {day.day}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg mb-2">{day.title}</h4>
                        <ul className="space-y-2">
                          {day.activities.map((act, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-slate-600">
                              <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 shrink-0"></span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Hotel */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Hotel className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-slate-800">Accommodation</h3>
              </div>
              <h4 className="font-bold text-lg text-slate-900">{generatedPackage.hotel.name}</h4>
              <div className="flex items-center gap-1 text-accent-500 my-1">
                {'★'.repeat(4)}<span className="text-slate-400 text-sm ml-1">({generatedPackage.hotel.rating})</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {generatedPackage.hotel.amenities.map((am, i) => (
                  <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{am}</span>
                ))}
              </div>
            </div>

            {/* Inclusions */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
               <div className="flex items-center gap-2 mb-4">
                <Plane className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-slate-800">Package Inclusions</h3>
              </div>
              <ul className="space-y-3">
                {generatedPackage.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    {inc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <span className="bg-primary-50 text-primary-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase inline-flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> AI Powered
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 mb-4">Plan Your Perfect Getaway</h2>
        <p className="text-slate-500 text-lg">Tell us a little about what you're looking for, and our AI will build a custom package just for you.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
        <div className="p-8 space-y-6">
          
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Where do you want to go?</label>
            <div className="relative">
              <Map className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({...formData, destination: e.target.value})}
                placeholder="e.g., Kyoto, Japan or Amalfi Coast"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Duration (Days)</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value) || 1})}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all font-medium text-slate-900"
                />
              </div>
            </div>
             <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Travelers</label>
              <div className="relative">
                <Users className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={formData.travelers}
                  onChange={(e) => setFormData({...formData, travelers: parseInt(e.target.value) || 1})}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all font-medium text-slate-900"
                />
              </div>
            </div>
          </div>

           <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Budget Level</label>
            <div className="grid grid-cols-3 gap-4">
              {['Budget', 'Standard', 'Luxury'].map((b) => (
                <button
                  key={b}
                  onClick={() => setFormData({...formData, budget: b as any})}
                  className={`py-3 px-4 rounded-xl border font-semibold text-sm transition-all ${
                    formData.budget === b 
                    ? 'bg-primary-600 text-white border-primary-600 shadow-md transform scale-[1.02]' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:bg-slate-50'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Interests & Preferences</label>
            <textarea
              value={formData.interests}
              onChange={(e) => setFormData({...formData, interests: e.target.value})}
              placeholder="e.g., hiking, food tours, museums, relaxation..."
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400 min-h-[100px]"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!formData.destination}
            className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-primary-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5"
          >
            Generate My Itinerary
          </button>

        </div>
      </div>
    </div>
  );
};
// Icon import needed for the users icon in the form
import { Users } from 'lucide-react';

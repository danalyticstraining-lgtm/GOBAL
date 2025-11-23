import React from 'react';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { PackageCardProps, Testimonial } from '../types';

export const PopularPackages: React.FC = () => {
  const packages: Omit<PackageCardProps, 'onViewDetails'>[] = [
    { id: '1', title: 'Bali Bliss Retreat', location: 'Bali, Indonesia', days: 7, price: 899, rating: 4.8, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800' },
    { id: '2', title: 'Parisian Romance', location: 'Paris, France', days: 5, price: 1250, rating: 4.9, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800' },
    { id: '3', title: 'Santorini Sunset', location: 'Santorini, Greece', days: 6, price: 1400, rating: 4.9, image: 'https://images.unsplash.com/photo-1613395877344-13d4c2ce5d4d?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <section className="py-20 bg-slate-50" id="packages">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
           <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">Popular Packages</h2>
            <p className="text-slate-500">Curated experiences loved by travelers.</p>
           </div>
           <button className="hidden md:flex items-center text-primary-600 font-bold hover:text-primary-700">
             View All <ArrowRight className="ml-2 w-5 h-5" />
           </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-slate-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center shadow-sm">
                  <Star className="w-4 h-4 text-accent-500 fill-current mr-1" />
                  <span className="text-sm font-bold text-slate-800">{pkg.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-slate-500 text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 mr-1 text-primary-500" />
                  {pkg.location}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{pkg.title}</h3>
                <div className="flex items-center justify-between mt-6">
                  <div>
                    <span className="text-slate-400 text-sm">From</span>
                    <div className="text-2xl font-bold text-primary-600">${pkg.price}</div>
                  </div>
                  <div className="text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-lg">
                    {pkg.days} Days
                  </div>
                </div>
                <button className="w-full mt-6 bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Destinations: React.FC = () => {
  const destinations = [
    { name: 'Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800', count: '50+ Packages' },
    { name: 'Italy', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=800', count: '42 Packages' },
    { name: 'Australia', image: 'https://images.unsplash.com/photo-1523482580672-01e6f2eb60b3?auto=format&fit=crop&q=80&w=800', count: '35 Packages' },
    { name: 'Iceland', image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=800', count: '20 Packages' },
  ];

  return (
    <section className="py-20 bg-white" id="destinations">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-12 text-center">Top Destinations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <div key={dest.name} className="relative group cursor-pointer overflow-hidden rounded-2xl h-80">
              <img src={dest.image} alt={dest.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{dest.name}</h3>
                <p className="text-white/80 text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {dest.count}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    { id: 1, name: 'Sarah Jenkins', location: 'New York, USA', text: "GlobalLY planned our honeymoon to perfection. The AI suggestions were spot on!", stars: 5, image: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 2, name: 'Michael Chen', location: 'Toronto, Canada', text: "I love the custom itinerary feature. Saved me hours of research.", stars: 5, image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: 3, name: 'Emma Wilson', location: 'London, UK', text: "Smooth booking process and excellent customer support.", stars: 4, image: 'https://randomuser.me/api/portraits/women/68.jpg' },
  ];

  return (
    <section className="py-20 bg-primary-50 overflow-hidden" id="about">
      <div className="container mx-auto px-4">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Travelers Say</h2>
         </div>
         <div className="flex flex-wrap justify-center gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 max-w-sm flex-1 min-w-[300px]">
                <div className="flex text-accent-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < review.stars ? 'fill-current' : 'text-slate-200 fill-current'}`} />
                  ))}
                </div>
                <p className="text-slate-600 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center">
                  <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div>
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    <p className="text-xs text-slate-400 uppercase tracking-wide font-bold">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
         </div>
      </div>
    </section>
  );
};
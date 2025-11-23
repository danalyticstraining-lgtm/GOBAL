export interface TripRequest {
  destination: string;
  duration: number; // days
  travelers: number;
  budget: 'Budget' | 'Standard' | 'Luxury';
  interests: string;
}

export interface DayItinerary {
  day: number;
  title: string;
  activities: string[];
}

export interface GeneratedPackage {
  packageName: string;
  description: string;
  pricePerPerson: number;
  hotel: {
    name: string;
    rating: string;
    amenities: string[];
  };
  inclusions: string[];
  itinerary: DayItinerary[];
}

export interface PackageCardProps {
  id: string;
  image: string;
  location: string;
  title: string;
  days: number;
  price: number;
  rating: number;
  onViewDetails: (id: string) => void;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  image: string;
  text: string;
  stars: number;
}
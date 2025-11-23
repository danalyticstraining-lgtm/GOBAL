import { GoogleGenAI, Type } from "@google/genai";
import { TripRequest, GeneratedPackage } from "../types";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; // Fallback to empty string to prevent crash on init, handle error later
const ai = new GoogleGenAI({ apiKey });

export const generateTravelPackage = async (request: TripRequest): Promise<GeneratedPackage> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please configure process.env.API_KEY.");
  }

  const modelId = "gemini-2.5-flash"; // Using Flash for speed

  const prompt = `
    Create a detailed travel package for a trip to ${request.destination}.
    Duration: ${request.duration} days.
    Travelers: ${request.travelers}.
    Budget Level: ${request.budget}.
    Interests: ${request.interests}.
    
    The response must be a JSON object containing a catchy package name, a short description, an estimated price per person (in USD), hotel details, a list of inclusions, and a day-by-day itinerary.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            packageName: { type: Type.STRING, description: "A catchy marketing name for the trip package" },
            description: { type: Type.STRING, description: "A comprehensive summary of the experience" },
            pricePerPerson: { type: Type.NUMBER, description: "Estimated price in USD per person" },
            hotel: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                rating: { type: Type.STRING, description: "e.g. 4.5 Stars" },
                amenities: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            inclusions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of what is included (flights, meals, etc)" },
            itinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  title: { type: Type.STRING, description: "Theme or main location of the day" },
                  activities: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          },
          required: ["packageName", "description", "pricePerPerson", "hotel", "inclusions", "itinerary"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeneratedPackage;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Provide a fallback mock for demo purposes if API fails or key is invalid
    if ((error as Error).message.includes("API_KEY") || (error as Error).message.includes("403")) {
       console.warn("Falling back to mock data due to API error.");
       return getMockPackage(request);
    }
    throw error;
  }
};

// Fallback mock data generator to ensure app usability without valid key
const getMockPackage = (request: TripRequest): GeneratedPackage => ({
  packageName: `Classic ${request.destination} Experience`,
  description: `A wonderful ${request.duration}-day journey through ${request.destination} specifically tailored for ${request.interests}. Enjoy local culture and scenic views.`,
  pricePerPerson: 1250,
  hotel: {
    name: "Grand Horizon Hotel",
    rating: "4 Stars",
    amenities: ["Free Wi-Fi", "Pool", "Breakfast Included", "Spa"]
  },
  inclusions: ["Airport Transfers", "Daily Breakfast", "Guided Tours", "Entrance Fees"],
  itinerary: Array.from({ length: request.duration }).map((_, i) => ({
    day: i + 1,
    title: `Day ${i + 1}: Exploring the City`,
    activities: ["Morning City Walk", "Lunch at local cafe", "Museum Visit", "Sunset Dinner"]
  }))
});
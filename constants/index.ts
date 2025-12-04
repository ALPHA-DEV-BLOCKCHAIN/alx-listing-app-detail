export const API_URL = 'https://api.example.com';
export const APP_NAME = 'ALX Listing App';
import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Modern Apartment",
    rating: 4.5,
    address: {
      city: "Nairobi",
      country: "Kenya",
    },
    image: "https://via.placeholder.com/600x400",
    description: "A beautiful modern apartment located in the heart of the city.",
    category: ["Wifi", "Parking", "Kitchen", "Pool", "Air conditioning"],
    price: 120,
    reviews: [
      {
        name: "John Doe",
        avatar: "https://via.placeholder.com/150",
        rating: 5,
        comment: "Amazing place! Very clean and comfortable.",
      },
      {
        name: "Jane Smith",
        avatar: "https://via.placeholder.com/150",
        rating: 4,
        comment: "Great location and friendly host.",
      },
    ],
  },
];

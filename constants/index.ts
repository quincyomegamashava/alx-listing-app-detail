import type { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Villa Ocean Breeze",
    address: { state: "Seminyak", city: "Bali", country: "Indonesia" },
    rating: 4.89,
    category: ["Luxury Villa", "Pool", "Free Parking"],
    price: 3200,
    offers: { bed: "3", shower: "3", occupants: "4-6" },
    image: "https://picsum.photos/id/1018/1000/600/",
    description:
      "Experience serene ocean views with modern amenities and a private pool in this stunning villa.",
    reviews: [
      {
        name: "Alice Johnson",
        avatar: "https://i.pravatar.cc/100?img=1",
        rating: 5,
        comment: "Amazing stay! The view and service were exceptional.",
      },
      {
        name: "David Kim",
        avatar: "https://i.pravatar.cc/100?img=12",
        rating: 4,
        comment: "Beautiful property and great location.",
      },
    ],
  },
  {
    name: "Mountain Escape Chalet",
    address: { state: "Aspen", city: "Colorado", country: "USA" },
    rating: 4.7,
    category: ["Mountain View", "Fireplace", "Self Checkin"],
    price: 1800,
    offers: { bed: "4", shower: "2", occupants: "5-7" },
    image: "https://picsum.photos/id/1036/1000/600/",
    description:
      "Cozy chalet nestled in the mountains with breathtaking views and a warm fireplace.",
    reviews: [
      {
        name: "Sofia Lee",
        avatar: "https://i.pravatar.cc/100?img=22",
        rating: 5,
        comment: "Perfect for a family getaway!",
      },
    ],
  },
];
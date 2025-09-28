import React from "react";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";
import type { PropertyProps } from "@/interfaces";
import Tabs from "@/components/property/Tabs";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left content */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold">{property.name}</h1>
          <div className="flex items-center space-x-2 mt-2 text-sm text-gray-700">
            <span className="text-yellow-500 font-medium">{property.rating} stars</span>
            <span>
              {property.address.city}, {property.address.country}
            </span>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <img
              src={property.image}
              alt={property.name}
              className="col-span-2 w-full h-96 object-cover rounded-lg"
            />
            {/* Additional images could be added here */}
          </div>

          {/* Tabs */}
          <Tabs
            tabs={[
              {
                key: "offer",
                title: "What we offer",
                content: (
                  <div>
                    <h2 className="text-2xl font-semibold mb-2">Description</h2>
                    <p className="text-gray-700">
                      {property.description ||
                        "No description available for this property at the moment."}
                    </p>
                    <div className="mt-6">
                      <h3 className="text-xl font-semibold mb-2">What this place offers</h3>
                      <ul className="flex flex-wrap gap-2">
                        {property.category.map((amenity, index) => (
                          <li key={index} className="bg-gray-200 px-3 py-1 rounded-md">
                            {amenity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ),
              },
              {
                key: "reviews",
                title: "Reviews",
                content: property.reviews ? (
                  <ReviewSection reviews={property.reviews} />
                ) : (
                  <p className="text-gray-600">No reviews yet.</p>
                ),
              },
              {
                key: "host",
                title: "About host",
                content: (
                  <div>
                    <p className="text-gray-700">
                      Your host is a superhost with years of experience welcoming guests and
                      ensuring memorable stays.
                    </p>
                  </div>
                ),
              },
            ]}
          />
        </div>

        {/* Right sidebar - Booking */}
        <aside className="lg:col-span-1">
          <BookingSection price={property.price} />
        </aside>
      </div>
    </div>
  );
};

export default PropertyDetail;
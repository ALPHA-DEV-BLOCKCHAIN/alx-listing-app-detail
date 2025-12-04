import { PropertyProps } from "@/interfaces";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left content */}
      <div className="lg:col-span-2">
        <h1 className="text-4xl font-bold">{property.name}</h1>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-500">{property.rating} stars</span>
          <span>
            {property.address.city}, {property.address.country}
          </span>
        </div>

        {/* Image */}
        <div className="mt-4">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>

        {/* Description */}
        <div className="mt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2">{property.description}</p>
        </div>

        {/* Amenities */}
        <div className="mt-6">
          <h2 className="text-2xl font-semibold">What this place offers</h2>
          <ul className="flex flex-wrap gap-3 mt-2">
            {property.category.map((amenity, index) => (
              <li
                key={index}
                className="bg-gray-100 border p-2 rounded-md text-sm"
              >
                {amenity}
              </li>
            ))}
          </ul>
        </div>

        {/* Reviews */}
        <ReviewSection reviews={property.reviews} />
      </div>

      {/* Booking */}
      <div>
        <BookingSection price={property.price} />
      </div>
    </div>
  );
};

export default PropertyDetail;

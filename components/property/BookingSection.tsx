import React from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  return (
    <div className="bg-white p-6 shadow-md rounded-lg sticky top-6">
      <h3 className="text-xl font-semibold">${price}/night</h3>
      <div className="mt-4">
        <label className="block text-sm text-gray-700">Check-in</label>
        <input type="date" className="border p-2 w-full mt-1 rounded" />
      </div>
      <div className="mt-4">
        <label className="block text-sm text-gray-700">Check-out</label>
        <input type="date" className="border p-2 w-full mt-1 rounded" />
      </div>

      {/* Total payment (placeholder calculation for 7 nights) */}
      <div className="mt-4 text-gray-700">
        <p>
          Total payment: <strong>${price * 7}</strong>
        </p>
      </div>

      {/* Reserve button */}
      <button className="mt-6 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md w-full">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;
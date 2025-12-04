import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const getTotal = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const nights = (end.getTime() - start.getTime()) / (1000 * 3600 * 24);

    return nights > 0 ? nights * price : 0;
  };

  return (
    <div className="bg-white p-6 border shadow-md rounded-lg sticky top-6">
      <h3 className="text-xl font-semibold">${price}/night</h3>

      {/* Check-in */}
      <div className="mt-4">
        <label className="font-medium">Check-in</label>
        <input
          type="date"
          className="border p-2 w-full mt-2"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
        />
      </div>

      {/* Check-out */}
      <div className="mt-4">
        <label className="font-medium">Check-out</label>
        <input
          type="date"
          className="border p-2 w-full mt-2"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>

      {/* Total */}
      <div className="mt-4 text-lg">
        <p>
          Total payment: <strong>${getTotal()}</strong>
        </p>
      </div>

      <button className="mt-4 bg-green-500 text-white py-2 w-full rounded-md">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;

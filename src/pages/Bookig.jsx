import { useState } from "react";
import { useNavigate } from "react-router-dom";

import motorIcon from "../assets/image/motor.png";
import carIcon from "../assets/image/car.png";

function Booking() {
  const navigate = useNavigate();

  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  const [vehicle, setVehicle] = useState(
    localStorage.getItem("vehicle") || "GoRide"
  );

  const price =
    vehicle === "GoRide"
      ? "Rp25.000"
      : "Rp50.000";

  const handleBooking = () => {
    localStorage.setItem("vehicle", vehicle);

    localStorage.setItem(
      "trip",
      JSON.stringify({
        pickup,
        destination,
        vehicle,
        price,
      })
    );

    navigate("/tracking");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 pb-24">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <h1 className="text-3xl font-bold text-green-600 mb-5">
          Booking Perjalanan
        </h1>

        {/* Lokasi */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-4">
            Lokasi Perjalanan
          </h2>

          <input
            type="text"
            placeholder="Lokasi Jemput"
            value={pickup}
            onChange={(e) =>
              setPickup(e.target.value)
            }
            className="w-full border p-3 rounded-xl mb-3"
          />

          <input
            type="text"
            placeholder="Lokasi Tujuan"
            value={destination}
            onChange={(e) =>
              setDestination(e.target.value)
            }
            className="w-full border p-3 rounded-xl"
          />

        </div>

        {/* Kendaraan */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-4">
            Pilih Kendaraan
          </h2>

          <div className="grid grid-cols-2 gap-4">

            {/* GoRide */}
            <div
              onClick={() =>
                setVehicle("GoRide")
              }
              className={`
                cursor-pointer rounded-3xl p-5 shadow
                ${
                  vehicle === "GoRide"
                    ? "border-4 border-green-500 bg-green-50"
                    : "bg-white"
                }
              `}
            >

              <img
                src={motorIcon}
                alt="GoRide"
                className="w-20 h-20 mx-auto"
              />

              <h3 className="text-center font-bold mt-3">
                GoRide
              </h3>

              <p className="text-center text-gray-500">
                Rp25.000
              </p>

            </div>

            {/* GoCar */}
            <div
              onClick={() =>
                setVehicle("GoCar")
              }
              className={`
                cursor-pointer rounded-3xl p-5 shadow
                ${
                  vehicle === "GoCar"
                    ? "border-4 border-green-500 bg-green-50"
                    : "bg-white"
                }
              `}
            >

              <img
                src={carIcon}
                alt="GoCar"
                className="w-20 h-20 mx-auto"
              />

              <h3 className="text-center font-bold mt-3">
                GoCar
              </h3>

              <p className="text-center text-gray-500">
                Rp50.000
              </p>

            </div>

          </div>

        </div>

        {/* Estimasi */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-3">
            Detail Perjalanan
          </h2>

          <div className="flex justify-between mb-2">
            <span>Jarak</span>
            <span>10 KM</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Estimasi Waktu</span>
            <span>15 Menit</span>
          </div>

          <div className="flex justify-between font-bold text-green-600 text-xl">
            <span>Total</span>
            <span>{price}</span>
          </div>

        </div>

        {/* Driver */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-4">
            Driver Terdekat
          </h2>

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-2xl">
              👨
            </div>

            <div>
              <h3 className="font-bold">
                Budi Santoso
              </h3>

              <p className="text-gray-500">
                {vehicle === "GoRide"
                  ? "Honda Beat"
                  : "Toyota Avanza"}
              </p>

              <p>
                ⭐ 4.9
              </p>
            </div>

          </div>

        </div>

        {/* Tombol */}
        <button
          onClick={handleBooking}
          disabled={
            !pickup.trim() ||
            !destination.trim()
          }
          className={`
            w-full py-4 rounded-2xl text-white font-bold shadow-lg
            ${
              pickup.trim() &&
              destination.trim()
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400"
            }
          `}
        >
          Pesan Sekarang
        </button>

      </div>

    </div>
  );
}

export default Booking;
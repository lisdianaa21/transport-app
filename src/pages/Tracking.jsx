import { useNavigate } from "react-router-dom";

function Tracking() {
  const navigate = useNavigate();

  const trip =
    JSON.parse(localStorage.getItem("trip")) || {};

  const handleFinish = () => {
    navigate("/payment");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 pb-24">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <h1 className="text-3xl font-bold text-green-600 mb-5">
          Tracking Driver
        </h1>

        {/* Map */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-5">

          <div className="h-72 bg-green-100 flex items-center justify-center">

            <div className="text-center">
              <h2 className="text-2xl font-bold text-green-700">
                🗺️ Live Tracking
              </h2>

              <p className="text-gray-600 mt-2">
                Integrasi Google Maps dapat ditambahkan nanti
              </p>
            </div>

          </div>

        </div>

        {/* Status */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-4">
            Status Perjalanan
          </h2>

          <div className="space-y-3">

            <div className="flex items-center gap-3">
              <span>✅</span>
              <p>Driver ditemukan</p>
            </div>

            <div className="flex items-center gap-3">
              <span>🚗</span>
              <p>Driver sedang menuju lokasi Anda</p>
            </div>

            <div className="flex items-center gap-3">
              <span>⏱️</span>
              <p>Estimasi tiba 5 menit</p>
            </div>

          </div>

        </div>

        {/* Detail Perjalanan */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-4">
            Detail Perjalanan
          </h2>

          <div className="space-y-3">

            <div>
              <p className="text-gray-500">
                Lokasi Jemput
              </p>

              <p className="font-semibold">
                {trip.pickup}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Tujuan
              </p>

              <p className="font-semibold">
                {trip.destination}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Kendaraan
              </p>

              <p className="font-semibold">
                {trip.vehicle}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Total
              </p>

              <p className="font-bold text-green-600">
                {trip.price}
              </p>
            </div>

          </div>

        </div>

        {/* Driver */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-4">
            Driver Anda
          </h2>

          <div className="flex items-center gap-4">

            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl">
              👨
            </div>

            <div>

              <h3 className="font-bold">
                Budi Santoso
              </h3>

              <p className="text-gray-500">
                {trip.vehicle === "GoRide"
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
          onClick={handleFinish}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-bold shadow-lg"
        >
          Lanjut ke Pembayaran
        </button>

      </div>

    </div>
  );
}

export default Tracking;
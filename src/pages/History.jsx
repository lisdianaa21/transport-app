import { useState } from "react";

function History() {
  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("history")) || []
  );

  const clearHistory = () => {
    localStorage.removeItem("history");
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 pb-24">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-5">

          <h1 className="text-3xl font-bold text-green-600">
            Riwayat Perjalanan
          </h1>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="bg-red-500 text-white px-4 py-2 rounded-xl"
            >
              Hapus
            </button>
          )}

        </div>

        {/* Empty State */}
        {history.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

            <h2 className="text-xl font-bold mb-2">
              Belum Ada Riwayat
            </h2>

            <p className="text-gray-500">
              Riwayat perjalanan akan muncul di sini.
            </p>

          </div>
        ) : (
          <div className="space-y-4">

            {history
              .slice()
              .reverse()
              .map((trip, index) => (

                <div
                  key={index}
                  className="bg-white rounded-3xl shadow-lg p-5"
                >

                  <div className="flex justify-between items-start">

                    <div>

                      <h2 className="font-bold text-lg">
                        {trip.vehicle}
                      </h2>

                      <p className="text-gray-500">
                        {trip.pickup}
                      </p>

                      <p className="text-gray-500">
                        ↓
                      </p>

                      <p className="text-gray-500">
                        {trip.destination}
                      </p>

                    </div>

                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      {trip.status}
                    </span>

                  </div>

                  <hr className="my-4" />

                  <div className="grid grid-cols-2 gap-4">

                    <div>
                      <p className="text-gray-500 text-sm">
                        Pembayaran
                      </p>

                      <p className="font-medium">
                        {trip.paymentMethod}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-sm">
                        Tanggal
                      </p>

                      <p className="font-medium">
                        {trip.date}
                      </p>
                    </div>

                  </div>

                  <div className="mt-4 flex justify-between items-center">

                    <span className="text-gray-500">
                      Total
                    </span>

                    <span className="text-xl font-bold text-green-600">
                      {trip.price}
                    </span>

                  </div>

                </div>

              ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default History;
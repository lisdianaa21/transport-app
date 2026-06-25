import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();

  const trip =
    JSON.parse(localStorage.getItem("trip")) || {};

  const [paymentMethod, setPaymentMethod] =
    useState("");

  const handlePayment = () => {
    const history =
      JSON.parse(localStorage.getItem("history")) || [];

    const newTrip = {
      ...trip,
      paymentMethod,
      date: new Date().toLocaleDateString(),
      status: "Selesai",
    };

    history.push(newTrip);

    localStorage.setItem(
      "history",
      JSON.stringify(history)
    );

    navigate("/review");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 pb-24">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <h1 className="text-3xl font-bold text-green-600 mb-5">
          Pembayaran
        </h1>

        {/* Detail Trip */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-4">
            Detail Perjalanan
          </h2>

          <div className="space-y-3">

            <div>
              <p className="text-gray-500">
                Lokasi Jemput
              </p>

              <p>{trip.pickup}</p>
            </div>

            <div>
              <p className="text-gray-500">
                Tujuan
              </p>

              <p>{trip.destination}</p>
            </div>

            <div>
              <p className="text-gray-500">
                Kendaraan
              </p>

              <p>{trip.vehicle}</p>
            </div>

            <div>
              <p className="text-gray-500">
                Total Bayar
              </p>

              <p className="text-2xl font-bold text-green-600">
                {trip.price}
              </p>
            </div>

          </div>

        </div>

        {/* Pilih Pembayaran */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold text-lg mb-4">
            Pilih Metode Pembayaran
          </h2>

          <div className="space-y-3">

            <button
              onClick={() =>
                setPaymentMethod("Tunai")
              }
              className={`w-full p-4 rounded-2xl border text-left
              ${
                paymentMethod === "Tunai"
                  ? "border-green-500 bg-green-50"
                  : ""
              }`}
            >
              💵 Tunai
            </button>

            <button
              onClick={() =>
                setPaymentMethod("E-Wallet")
              }
              className={`w-full p-4 rounded-2xl border text-left
              ${
                paymentMethod === "E-Wallet"
                  ? "border-green-500 bg-green-50"
                  : ""
              }`}
            >
              📱 E-Wallet
            </button>

            <button
              onClick={() =>
                setPaymentMethod("Kartu Debit")
              }
              className={`w-full p-4 rounded-2xl border text-left
              ${
                paymentMethod === "Kartu Debit"
                  ? "border-green-500 bg-green-50"
                  : ""
              }`}
            >
              💳 Kartu Debit
            </button>

          </div>

        </div>

        {/* Ringkasan */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">

          <h2 className="font-bold mb-3">
            Ringkasan
          </h2>

          <div className="flex justify-between">
            <span>Total</span>
            <span className="font-bold">
              {trip.price}
            </span>
          </div>

          <div className="flex justify-between mt-2">
            <span>Metode</span>
            <span>
              {paymentMethod || "-"}
            </span>
          </div>

        </div>

        {/* Tombol Bayar */}
        <button
          onClick={handlePayment}
          disabled={!paymentMethod}
          className={`
            w-full py-4 rounded-2xl text-white font-bold shadow-lg
            ${
              paymentMethod
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400"
            }
          `}
        >
          Bayar Sekarang
        </button>

      </div>

    </div>
  );
}

export default Payment;
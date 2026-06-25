import banner from "../assets/image/benner.png";

import rideIcon from "../assets/image/motor.png";
import carIcon from "../assets/image/car.png";
import promoIcon from "../assets/image/promo.png";

import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const selectVehicle = (vehicle) => {
    localStorage.setItem("vehicle", vehicle);
    navigate("/booking");
  };

  const menus = [
    {
      title: "GoRide",
      icon: rideIcon,
      action: () => selectVehicle("GoRide"),
    },
    {
      title: "GoCar",
      icon: carIcon,
      action: () => selectVehicle("GoCar"),
    },
    {
      title: "Payment",
      icon: promoIcon,
      action: () => navigate("/payment"),
    },
    {
      title: "History",
      icon: promoIcon,
      action: () => navigate("/history"),
    },
    {
      title: "Review",
      icon: promoIcon,
      action: () => navigate("/review"),
    },
    {
      title: "Profile",
      icon: promoIcon,
      action: () => navigate("/profile"),
    },
    {
      title: "GoSend",
      icon: promoIcon,
      action: () => navigate("/booking"),
    },
    {
      title: "More",
      icon: promoIcon,
      action: () => navigate("Fitur segera hadir"),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 pb-24">

      <div className="bg-green-600 text-white p-5 rounded-b-3xl">
        <div className="flex justify-between items-center">

          <div>
            <p className="text-sm">
              Selamat Datang 👋
            </p>

            <h2 className="text-2xl font-bold">
              Lisdi
            </h2>
          </div>

          <button className="text-2xl">
             🔔
          </button>

        </div>

      </div>

      {/* Search */}
      <div className="bg-white p-4 sticky top-0 shadow-sm z-10">

        <input
          type="text"
          placeholder="Mau ke mana hari ini?"
          className="w-full border rounded-full px-4 py-3"
        />

      </div>

      <div className="p-4 py-5 space-y-5">

        {/* Saldo */}
        <div className="bg-green-600 rounded-3xl p-5 shadow-xl text-white">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-100">
                MovePay
              </p>

              <h2 className="text-2xl font-bold">
                Rp125.000
              </h2>
            </div>
            
            <button className="bg-white text-green-600 px-4 py-2 rounded-xl font-semibold">
              Top Up
            </button>

          </div>

          <div className="grid grid-cols-3 gap-3 mt-5">
            
            <button className="bg-green-500 rounded-cl py-2">
              Bayar
            </button>

            <button className="bg-green-500 rounded-xl py-2">
              Transfer
            </button>

            <button className="bg-green-500 rounded-xl py-2">
              Riwayat
            </button>

          </div>

        </div>

        {/* Menu */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mt-5">

          <div className="grid grid-cols-4 gap-5">

            {menus.map((menu) => (
              <button
                key={menu.title}
                onClick={menu.action}
                className="flex flex-col items-center"
              >
                <img
                  src={menu.icon}
                  alt={menu.title}
                  className="w-14 h-14 p-2 bg-green-50 rounded-2xl"
                />

                <span className="mt-2 text-sm font-semibold">
                  {menu.title}
                </span>
              </button>
            ))}

          </div>

        </div>

        {/* Banner */}
        <div className="mt-5">

          <img
            src={banner}
            alt="Banner"
            className="rounded-3xl shadow-lg"
          />

        </div>

        {/* Promo */}
        <h2 className="font-bold text-xl mt-6 mb-3">
          Promo Untuk Kamu
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-2">

          <div className="bg-white p-5 rounded-3xl shadow">
            <h3 className="font-bold text-green-600">
              Diskon 20%
            </h3>

            <p>
              Perjalanan pertama pengguna baru.
            </p>
          </div>

          <div className="min-w-[280px] bg-white p-5 rounded-3xl shadow">
            <h3 className="font-bold text-green-600">
              Diskon 20%
            </h3>

            <p>
              Perjalanan pertama.
            </p>
          </div>

          
          <div className="bg-white p-5 rounded-3xl shadow">
            <h3 className="font-bold text-green-600">
              Cashback 10%
            </h3>

            <p>
              Pembayaran menggunakan E-Wallet.
            </p>
          </div>

        </div>

      </div>

      <h2 className="font-bold text-xl mt-6 mb-3">
        Aktivitas Terakhir
      </h2>

      <div className="bg-white rounded-3xl p-5 shadow-lg">
        <div className="flex justify-between">
        <h3 className="font-bold">
          GoRide
        </h3>

        <p className="text-gray-500">
          Rumah → Kampus
        </p>

        <span className="text-green-600 font-bold">
          Rp25.000
        </span>

        </div>

      </div>

      

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">

        <div className="grid grid-cols-4 text-center p-3">

          <button onClick={() => navigate("/home")}>
            🏠
            <p className="text-xs">Home</p>
          </button>

          <button onClick={() => navigate("/history")}>
            📜
            <p className="text-xs">History</p>
          </button>

          <button onClick={() => navigate("/payment")}>
            💳
            <p className="text-xs">Payment</p>
          </button>

          <button onClick={() => navigate("/profile")}>
            👤
            <p className="text-xs">Profile</p>
          </button>

        </div>

      </div>

    </div>
  );
}

export default Home;
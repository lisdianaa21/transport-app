import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const history =
    JSON.parse(localStorage.getItem("history")) || [];

  const totalTrips = history.length;

  const totalExpense = history.reduce((total, trip) => {
    const priceString = trip.price || "Rp0";
    
    const price = Number(
      priceString.replace(/[^\d]/g, "")
    );

    return total + price;
  }, 0);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 pb-24">

      <div className="max-w-4xl mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-lg p-6 text-center">

          <div className="w-28 h-28 bg-green-100 rounded-full mx-auto flex items-center justify-center text-5xl">
            👤
          </div>

          <h2 className="text-2xl font-bold mt-4">
            Lisdi
          </h2>

          <p className="text-gray-500">
            lisdi@email.com
          </p>

        </div>

        {/* Statistik */}
        <div className="grid grid-cols-2 gap-4 mt-5">

          <div className="bg-white rounded-3xl shadow-lg p-5 text-center">

            <h3 className="text-gray-500">
              Total Perjalanan
            </h3>

            <p className="text-3xl font-bold text-green-600 mt-2">
              {totalTrips}
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-5 text-center">

            <h3 className="text-gray-500">
              Total Pengeluaran
            </h3>

            <p className="text-2xl font-bold text-green-600 mt-2">
              Rp{totalExpense.toLocaleString("id-ID")}
            </p>

          </div>

        </div>

        {/* Menu */}
        <div className="bg-white rounded-3xl shadow-lg mt-5 overflow-hidden">

          <button className="w-full text-left p-5 border-b hover:bg-gray-50">
            ✏️ Edit Profil
          </button>

          <button className="w-full text-left p-5 border-b hover:bg-gray-50">
            🔒 Keamanan Akun
          </button>

          <button className="w-full text-left p-5 border-b hover:bg-gray-50">
            ⭐ Riwayat Review
          </button>

          <button className="w-full text-left p-5 hover:bg-gray-50">
            ℹ️ Tentang Aplikasi
          </button>

        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full mt-5 bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-bold"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;
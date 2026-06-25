import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-500 to-green-700">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-green-600">
          🚖 MoveRide
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Selamat Datang Kembali
        </p>

        <div className="mt-6">
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded-lg mb-3"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <Link to="/home">
            <button className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700">
              Masuk
            </button>
          </Link>

          <p className="text-center mt-4 text-gray-500">
            Belum punya akun?
            <Link
              to="/register"
              className="text-green-600 font-semibold ml-1"
            >
              Daftar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
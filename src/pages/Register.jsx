import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-green-600">
          Daftar Akun
        </h1>

        <div className="mt-6">
          <input
            type="text"
            placeholder="Nama Lengkap"
            className="w-full border p-3 rounded-lg mb-3"
          />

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

          <button className="w-full bg-green-600 text-white p-3 rounded-lg">
            Daftar
          </button>

          <p className="text-center mt-4">
            Sudah punya akun?
            <Link
              to="/"
              className="text-green-600 font-semibold ml-1"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
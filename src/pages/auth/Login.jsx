import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
      <h2 className="text-3xl font-bold text-center">
        Welcome Back
      </h2>

      <p className="text-center text-slate-500 mt-2 mb-8">
        Sign in to continue
      </p>

      <form className="space-y-5">
        <div>
          <label className="block mb-2">
            Email
          </label>

          <input
            type="email"
            className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block mb-2">
            Password
          </label>

          <input
            type="password"
            className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <button
          className="w-full rounded-xl bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>

      <p className="text-center mt-6">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-blue-600 font-semibold"
        >
          Register
        </Link>
      </p>
    </div>
  );
}

export default Login;
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
      <h2 className="text-3xl font-bold text-center">
        Create Account
      </h2>

      <p className="text-center text-slate-500 mt-2 mb-8">
        Register to start using StudyMind AI.
      </p>

      <form className="space-y-5">
        <div>
          <label className="block mb-2">
            Full name
          </label>

          <input
            type="text"
            className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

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
          Register
        </button>
      </form>

      <p className="text-center mt-6">
        Already have an account?{' '}
        <Link
          to="/login"
          className="text-blue-600 font-semibold"
        >
          Login
        </Link>
      </p>
    </div>
  );
}

export default Register;

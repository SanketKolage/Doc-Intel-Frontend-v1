import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white items-center justify-center p-10">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold mb-6">
            StudyMind AI
          </h1>

          <p className="text-lg leading-8 text-blue-100">
            Upload documents.

            <br />

            Chat with AI.

            <br />

            Generate quizzes.

            <br />

            Rewrite resumes.

            <br />

            Ace interviews.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center bg-slate-100 p-8">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
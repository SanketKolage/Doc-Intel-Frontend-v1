import PageHeader from "../../components/ui/PageHeader";

function Quiz() {
  return (
    <div className="container-fluid py-4">
      <PageHeader
        title="Quiz"
        subtitle="Create quick knowledge quizzes from your study material."
      />

      <div className="rounded-3xl border bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">
          Quiz generation coming soon
        </h2>

        <p className="text-slate-600">
          This section will connect to your notes and documents to generate AI-powered quiz questions.
        </p>
      </div>
    </div>
  );
}

export default Quiz;

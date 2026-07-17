import PageHeader from "../../components/ui/PageHeader";

function Flashcards() {
  return (
    <div className="container-fluid py-4">
      <PageHeader
        title="Flashcards"
        subtitle="Review key concepts with AI-generated flashcards."
      />

      <div className="rounded-3xl border bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">
          Flashcards coming soon
        </h2>

        <p className="text-slate-600">
          Flashcard generation will help you memorize important facts from your documents.
        </p>
      </div>
    </div>
  );
}

export default Flashcards;

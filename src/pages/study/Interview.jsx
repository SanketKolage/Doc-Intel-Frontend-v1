import PageHeader from "../../components/ui/PageHeader";

function Interview() {
  return (
    <div className="container-fluid py-4">
      <PageHeader
        title="Interview"
        subtitle="Prepare for interviews with AI-guided practice questions."
      />

      <div className="rounded-3xl border bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">
          Interview practice coming soon
        </h2>

        <p className="text-slate-600">
          Interview prep tools will help you rehearse answers and get feedback on your responses.
        </p>
      </div>
    </div>
  );
}

export default Interview;

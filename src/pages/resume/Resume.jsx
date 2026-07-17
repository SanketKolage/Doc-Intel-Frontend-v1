import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import { analyzeResume, rewriteResume } from "../../api/resumeApi";
import {
  setATSScore,
  setRewrittenResume,
  setLoading,
  clearResume,
} from "../../store/slices/resumeSlice";

function Resume() {
  const dispatch = useDispatch();
  const { rewrittenResume, atsScore, loading } = useSelector(
    (state) => state.resume
  );
  const [resumeText, setResumeText] = useState("");

  const handleAnalyze = async () => {
    dispatch(setLoading(true));

    try {
      const { data } = await analyzeResume({ resume: resumeText });
      dispatch(setATSScore(data.atsScore));
      dispatch(setRewrittenResume(data.rewrittenResume));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleRewrite = async () => {
    dispatch(setLoading(true));

    try {
      const { data } = await rewriteResume({ resume: resumeText });
      dispatch(setRewrittenResume(data.rewrittenResume));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="container-fluid py-4">
      <PageHeader
        title="Resume AI"
        subtitle="Analyze and improve your resume with AI."
      />

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Resume Text</h2>

            <textarea
              value={resumeText}
              onChange={(e) =>
                setResumeText(e.target.value)
              }
              className="w-full min-h-[280px] rounded-3xl border border-slate-200 p-4 outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Paste your resume here..."
            />

            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                loading={loading}
                onClick={handleAnalyze}
              >
                Analyze Resume
              </Button>
              <Button
                variant="secondary"
                loading={loading}
                onClick={handleRewrite}
              >
                Rewrite Resume
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  dispatch(clearResume());
                  setResumeText("");
                }}
              >
                Clear
              </Button>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">
              Resume Output
            </h2>

            {atsScore !== null && (
              <div className="rounded-2xl bg-blue-50 p-4 mb-4">
                <p className="text-sm text-slate-600">
                  ATS Score: <strong>{atsScore}</strong>
                </p>
              </div>
            )}

            <div className="rounded-3xl border border-slate-200 p-4 min-h-[320px] bg-slate-50">
              {rewrittenResume ? (
                <pre className="whitespace-pre-wrap break-words text-slate-700">
                  {rewrittenResume}
                </pre>
              ) : (
                <p className="text-slate-500">
                  Your rewritten resume will appear here.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;

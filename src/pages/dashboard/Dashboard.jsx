import {
    FileText,
    MessageSquare,
    Brain,
    BookOpen,
  } from "lucide-react";
  
  import PageHeader from "../../components/ui/PageHeader";
  import StatCard from "../../components/ui/StatCard";
  import EmptyState from "../../components/ui/EmptyState";
  
  function Dashboard() {
    return (
      <div>
        <PageHeader
          title="Dashboard"
          subtitle="Welcome back! Here's an overview of your AI workspace."
        />
  
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Documents"
            value="0"
            icon={FileText}
            color="blue"
          />
  
          <StatCard
            title="AI Chats"
            value="0"
            icon={MessageSquare}
            color="green"
          />
  
          <StatCard
            title="Resume Analyses"
            value="0"
            icon={Brain}
            color="purple"
          />
  
          <StatCard
            title="Quizzes"
            value="0"
            icon={BookOpen}
            color="yellow"
          />
        </div>
  
        <div className="grid gap-6 mt-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-white border p-6">
            <h2 className="text-xl font-semibold mb-4">
              Recent Documents
            </h2>
  
            <EmptyState
              title="No documents uploaded"
              description="Upload your first PDF or document to start chatting with AI."
            />
          </div>
  
          <div className="rounded-2xl bg-white border p-6">
            <h2 className="text-xl font-semibold mb-4">
              Recent Chats
            </h2>
  
            <EmptyState
              title="No chat history"
              description="Ask your first question to start an AI conversation."
            />
          </div>
        </div>
  
        <div className="mt-8 rounded-2xl bg-white border p-6">
          <h2 className="text-xl font-semibold mb-6">
            Quick Actions
          </h2>
  
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button className="rounded-xl border p-5 text-left hover:border-blue-500 hover:bg-blue-50 transition">
              <h3 className="font-semibold">
                Upload Document
              </h3>
  
              <p className="mt-2 text-sm text-slate-500">
                Upload PDF, DOCX or TXT files.
              </p>
            </button>
  
            <button className="rounded-xl border p-5 text-left hover:border-blue-500 hover:bg-blue-50 transition">
              <h3 className="font-semibold">
                AI Chat
              </h3>
  
              <p className="mt-2 text-sm text-slate-500">
                Ask questions about your documents.
              </p>
            </button>
  
            <button className="rounded-xl border p-5 text-left hover:border-blue-500 hover:bg-blue-50 transition">
              <h3 className="font-semibold">
                Resume AI
              </h3>
  
              <p className="mt-2 text-sm text-slate-500">
                Analyze and improve your resume.
              </p>
            </button>
  
            <button className="rounded-xl border p-5 text-left hover:border-blue-500 hover:bg-blue-50 transition">
              <h3 className="font-semibold">
                Generate Quiz
              </h3>
  
              <p className="mt-2 text-sm text-slate-500">
                Create quizzes from your notes.
              </p>
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  export default Dashboard;
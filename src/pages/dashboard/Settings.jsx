function Settings() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="rounded-3xl border bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold mb-3">Settings</h1>
        <p className="text-slate-600 mb-6">
          Configure your dashboard, chat, and resume preferences.
        </p>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
            <h2 className="text-lg font-semibold mb-3">General</h2>
            <p className="text-slate-500">Manage your app settings and preferences.</p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
            <h2 className="text-lg font-semibold mb-3">Security</h2>
            <p className="text-slate-500">Update your password and account protection options.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;

function Profile() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="rounded-3xl border bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold mb-3">Profile</h1>
        <p className="text-slate-600 mb-6">
          Manage your account profile and user settings.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
            <h2 className="text-lg font-semibold mb-3">Account Details</h2>
            <p className="text-slate-500">Name: User</p>
            <p className="text-slate-500">Email: user@example.com</p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
            <h2 className="text-lg font-semibold mb-3">Preferences</h2>
            <p className="text-slate-500">Theme: Light</p>
            <p className="text-slate-500">Notifications: Enabled</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

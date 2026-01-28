import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">
          Manage your account and application settings.
        </p>
      </header>
      <div className="space-y-8">
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800 border-b pb-3 mb-4">
            Profile
          </h2>
          <p className="text-slate-600">Profile settings will be here.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800 border-b pb-3 mb-4">
            Notifications
          </h2>
          <p className="text-slate-600">
            Notification preferences will be here.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800 border-b pb-3 mb-4">
            API Keys
          </h2>
          <p className="text-slate-600">API key management will be here.</p>
        </div>
      </div>
    </div>
  )
}

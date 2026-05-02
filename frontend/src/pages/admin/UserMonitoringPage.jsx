import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function formatDateTime(value) {
  if (!value) return 'Not available'
  return new Date(value).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function UserMonitoringPage() {
  const [data, setData] = useState({ users: [], total_logins_today: 0, currently_online_users: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/admin/user-monitoring/').then(({ data: response }) => {
      setData(response)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="p-6 text-slate-500">Loading user monitoring...</div>

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] bg-white p-6 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.35)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Admin</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">User Monitoring</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Review staff login activity, last seen time, and current online status.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[24px] bg-white p-5 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.35)]">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Total Logins Today</p>
          <p className="mt-3 text-3xl font-black text-slate-950">{data.total_logins_today}</p>
        </div>
        <div className="rounded-[24px] bg-white p-5 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.35)]">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Currently Online Users</p>
          <p className="mt-3 text-3xl font-black text-emerald-700">{data.currently_online_users}</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_45px_-30px_rgba(15,23,42,0.35)]">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.16em] text-slate-500">
              <tr>
                <th className="px-5 py-4">Username</th>
                <th className="px-5 py-4">Full Name</th>
                <th className="px-5 py-4">Branch</th>
                <th className="px-5 py-4">Login Time</th>
                <th className="px-5 py-4">Logout Time</th>
                <th className="px-5 py-4">Last Seen</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.users.length === 0 ? (
                <tr>
                  <td className="px-5 py-6 text-slate-500" colSpan="8">No monitoring records yet.</td>
                </tr>
              ) : (
                data.users.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold text-slate-950">{row.username}</td>
                    <td className="px-5 py-4 text-slate-700">{row.full_name}</td>
                    <td className="px-5 py-4 text-slate-700">{row.branch_name || 'Global'}</td>
                    <td className="px-5 py-4 text-slate-600">{formatDateTime(row.login_at)}</td>
                    <td className="px-5 py-4 text-slate-600">{formatDateTime(row.logout_at)}</td>
                    <td className="px-5 py-4 text-slate-600">{formatDateTime(row.last_seen_at)}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        row.current_status === 'Online'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {row.current_status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{row.ip_address || 'Not available'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

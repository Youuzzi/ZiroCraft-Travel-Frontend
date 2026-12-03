import Link from 'next/link';
import {
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Plus,
  Users,
} from 'lucide-react';

const metrics = [
  {
    label: 'Bookings this month',
    value: '—',
    detail: 'Waiting for live booking data',
    icon: CalendarDays,
  },
  {
    label: 'Travelers confirmed',
    value: '—',
    detail: 'Confirmed participants',
    icon: Users,
  },
  {
    label: 'Payments to review',
    value: '—',
    detail: 'Pending finance verification',
    icon: CircleDollarSign,
  },
  {
    label: 'Upcoming departures',
    value: '—',
    detail: 'Scheduled trips',
    icon: CalendarClock,
  },
];

const activity = [
  {
    title: 'Booking activity will appear here',
    detail: 'Connect the booking API to show the latest updates.',
    status: 'Not connected',
  },
  {
    title: 'Payment verification queue',
    detail: 'Finance review items will appear after payment workflows are implemented.',
    status: 'Not connected',
  },
  {
    title: 'Upcoming trip operations',
    detail: 'Departure readiness and participant summaries will appear here.',
    status: 'Not connected',
  },
];

const shortcuts = [
  {
    label: 'Create package',
    href: '/dashboard/packages',
    description: 'Prepare a new travel offer',
  },
  {
    label: 'Review bookings',
    href: '/dashboard/bookings',
    description: 'Manage customer reservations',
  },
  {
    label: 'Open finance',
    href: '/dashboard/finance',
    description: 'Review income and expenses',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-brand-700">Operations overview</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Welcome to your workspace <span aria-hidden="true">👋</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Monitor bookings, upcoming trips, and finance activity from one place.
          </p>
        </div>
        <Link
          href="/dashboard/packages"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-900"
        >
          <Plus size={17} /> Create package
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Business metrics">
        {metrics.map(({ label, value, detail, icon: Icon }) => (
          <article
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-100/70"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <span className="rounded-xl bg-slate-100 p-2 text-slate-600">
                <Icon size={18} />
              </span>
            </div>
            <p className="mt-5 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{detail}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <article className="rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-100/70">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-semibold text-slate-900">Recent activity</h2>
              <p className="mt-1 text-xs text-slate-500">
                A single view of booking and operations updates
              </p>
            </div>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-700">
              Setup phase
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {activity.map((item) => (
              <div key={item.title} className="flex gap-4 px-5 py-5 sm:px-6">
                <span className="mt-0.5 rounded-xl bg-slate-100 p-2 text-slate-500">
                  <Clock3 size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-800">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{item.detail}</p>
                </div>
                <span className="shrink-0 self-start text-[11px] text-slate-400">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-100/70 sm:p-6">
          <h2 className="font-semibold text-slate-900">Quick actions</h2>
          <p className="mt-1 text-xs text-slate-500">Jump into the areas you use most</p>
          <div className="mt-5 space-y-3">
            {shortcuts.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
              >
                <span>
                  <span className="block text-sm font-semibold text-slate-800">{item.label}</span>
                  <span className="mt-1 block text-xs text-slate-500">{item.description}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-lg text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-700"
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="rounded-xl bg-white p-2 text-brand-700 shadow-sm">
            <CheckCircle2 size={19} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Dashboard foundation is ready</h2>
            <p className="mt-1 max-w-3xl text-xs leading-5 text-slate-600">
              This screen intentionally uses placeholders, not fabricated business figures. Booking,
              payment, trip, and finance summaries will be connected to authenticated API endpoints
              as those modules are delivered.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

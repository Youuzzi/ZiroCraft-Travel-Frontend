import { notFound } from 'next/navigation';

const sections: Record<string, { title: string; description: string }> = {
  bookings: {
    title: 'Bookings',
    description: 'Manage reservations, participant details, booking status, and payment progress.',
  },
  packages: {
    title: 'Travel packages',
    description: 'Create and maintain the travel products shown on your public website.',
  },
  destinations: {
    title: 'Destinations',
    description: 'Organize destination information and the content used by the public catalogue.',
  },
  customers: {
    title: 'Customers',
    description: 'View customer profiles and their booking history.',
  },
  schedules: {
    title: 'Trip schedules',
    description: 'Plan departure dates, seat quotas, and booking windows.',
  },
  trips: {
    title: 'Trip operations',
    description: 'Coordinate confirmed travelers, trip readiness, and completion.',
  },
  finance: {
    title: 'Finance',
    description:
      'Review verified customer payments, trip expenses, receivables, and operational profit.',
  },
  content: {
    title: 'Website content',
    description: 'Manage public website pages and editorial content.',
  },
  settings: {
    title: 'Settings',
    description: 'Workspace preferences and administrative configuration will live here.',
  },
  help: {
    title: 'Help center',
    description: 'Guides and operational help for your travel team.',
  },
};

export default async function DashboardSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const content = sections[section];

  if (!content) {
    notFound();
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
        Workspace module
      </p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">{content.title}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{content.description}</p>
      <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
        <p className="text-sm font-semibold text-slate-700">Module foundation</p>
        <p className="mt-1 text-xs text-slate-500">
          This area is reserved for its feature workflow and will be connected to the backend API
          incrementally.
        </p>
      </div>
    </section>
  );
}

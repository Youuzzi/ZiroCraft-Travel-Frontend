const metrics = [
  { label: 'Pemesanan aktif', value: '—', detail: 'Menunggu integrasi booking' },
  { label: 'Jadwal mendatang', value: '—', detail: 'Menunggu integrasi jadwal' },
  { label: 'Pembayaran masuk', value: '—', detail: 'Menunggu integrasi pembayaran' },
  { label: 'Estimasi pendapatan', value: '—', detail: 'Belum ada data keuangan' },
];

const workstreams = [
  { title: 'Pemesanan', description: 'Pantau permintaan, status konfirmasi, dan daftar peserta.' },
  { title: 'Operasional trip', description: 'Kelola jadwal, kuota, peserta, dan pelaksanaan perjalanan.' },
  { title: 'Keuangan', description: 'Catat penerimaan, pengeluaran, piutang, dan ringkasan per trip.' },
];

export default function DashboardPage() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-brand-700">Ringkasan operasional</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Selamat datang</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Satu tempat untuk mengelola pemesanan, perjalanan, konten website, dan keuangan bisnis travel.
          </p>
        </div>
        <span className="text-xs text-slate-500">Pratinjau struktur dashboard</span>
      </div>

      <section aria-label="Metrik ringkasan" className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{metric.label}</p>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">{metric.value}</p>
            <p className="mt-2 text-xs text-slate-500">{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">Area kerja</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {workstreams.map((item) => (
            <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <p className="mt-8 rounded-lg border border-dashed border-slate-300 p-4 text-sm leading-6 text-slate-500">
        Angka pada halaman ini sengaja tidak dibuat-buat. Kartu akan menampilkan data nyata setelah API dan
        aturan bisnis dikonfirmasi serta diimplementasikan.
      </p>
    </div>
  );
}

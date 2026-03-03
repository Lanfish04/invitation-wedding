import { prisma } from '@/lib/prisma';

export default async function DaftarPage() {
  const rsvps = await prisma.guest.findMany({ orderBy: { createdAt: 'desc' } });
  const wishes = await prisma.wish.findMany({ orderBy: { createdAt: 'desc' } });

  const hadir = rsvps.filter(r => r.attendance);
  const tidakHadir = rsvps.filter(r => !r.attendance);
  const totalTamu = hadir.reduce((sum, r) => sum + r.guestCount, 0);

  return (
    <main className="min-h-screen bg-[#E8D5D0] p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-serif text-[#1A1A1A] mb-2 text-center">Rekap Tamu</h1>
        <p className="text-center text-sm text-[#8B7267] mb-10">Evi & Raditya</p>

        {/* Statistik */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-5 text-center shadow-sm">
            <p className="text-3xl font-serif text-[#6B5A52]">{hadir.length}</p>
            <p className="text-xs text-[#8B7267] mt-1">Hadir</p>
          </div>
          <div className="bg-white rounded-2xl p-5 text-center shadow-sm">
            <p className="text-3xl font-serif text-[#6B5A52]">{tidakHadir.length}</p>
            <p className="text-xs text-[#8B7267] mt-1">Tidak Hadir</p>
          </div>
          <div className="bg-white rounded-2xl p-5 text-center shadow-sm">
            <p className="text-3xl font-serif text-[#6B5A52]">{totalTamu}</p>
            <p className="text-xs text-[#8B7267] mt-1">Total Tamu</p>
          </div>
        </div>

        {/* Daftar RSVP */}
        <h2 className="text-lg font-serif text-[#1A1A1A] mb-4">Daftar RSVP</h2>
        <div className="space-y-3 mb-10">
          {rsvps.map(r => (
            <div key={r.id} className="bg-white rounded-2xl p-4 shadow-sm flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-[#1A1A1A]">{r.name}</p>
                {r.message && <p className="text-xs text-[#8B7267] mt-1">{r.message}</p>}
              </div>
              <span className={`text-xs px-3 py-1 rounded-full ${r.attendance ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                {r.attendance ? `✅ Hadir (${r.guestCount})` : '❌ Tidak Hadir'}
              </span>
            </div>
          ))}
        </div>

        {/* Wishes */}
        <h2 className="text-lg font-serif text-[#1A1A1A] mb-4">Ucapan & Doa</h2>
        <div className="space-y-3">
          {wishes.map(w => (
            <div key={w.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-sm font-medium text-[#1A1A1A]">{w.name}</p>
              <p className="text-xs text-[#6B5A52] mt-1">{w.message}</p>
              <p className="text-xs text-[#8B7267] mt-2">{w.createdAt.toLocaleDateString('id-ID')}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
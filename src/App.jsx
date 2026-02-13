import React, { useState } from 'react';
import {
  Users, ChefHat, Truck, ClipboardCheck, PieChart, ShoppingBag,
  Package, ChevronDown, CheckCircle2, FileText, LayoutDashboard,
  ShieldCheck, Building2, X, Info, Zap, Link2, ListChecks, Sparkles
} from 'lucide-react';

import logo from './assets/logo.svg';

const App = () => {
  const [selectedActor, setSelectedActor] = useState(null);

  // Focus: Tahap Awal (MVP) - Sesuai Operasional Riil
  const actorDetails = {
    'Kepala Yayasan': {
      needs: [
        'Dashboard Monitoring Realisasi Anggaran Harian',
        'Rekapitulasi Total Porsi Tersalurkan (Seluruh SPPG)',
        'Laporan Transparansi Penggunaan Dana BGN',
        'Melihat Status Operasional (Sudah Masak/Belum/Selesai Kirim)'
      ],
      connections: 'Memantau laporan akhir yang divalidasi oleh Akuntan.',
      mvpFocus: 'Transparansi data keuangan dan gizi untuk pertanggungjawaban ke Badan Gizi Negara.'
    },
    'Kepala SPPG': {
      needs: [
        'Persetujuan Digital (Approval) untuk Pengajuan Belanja & Menu',
        'Pencatatan & Monitoring Absensi Relawan/Karyawan',
        'Daftar Inventaris Aset (Alat dapur, Gadget, Kendaraan)',
        'Monitoring Status Distribusi Makanan ke Sekolah'
      ],
      connections: 'Memverifikasi input dari Ahli Gizi (Menu) dan Akuntan (Biaya).',
      mvpFocus: 'Kontrol harian agar operasional berjalan sesuai jadwal dan anggaran.'
    },
    'Akuntan': {
      needs: [
        'Pencatatan Arus Kas Masuk & Keluar',
        'Verifikasi Nota/Invoice Belanja dari Tim Persiapan',
        'Pembuatan Laporan Keuangan Berkala (Harian/Mingguan)',
        'Penyusunan Format Laporan Sesuai Standar BGN'
      ],
      connections: 'Mencocokkan dana keluar dengan bukti fisik (nota) yang diunggah Tim Persiapan.',
      mvpFocus: 'Otomatisasi laporan keuangan agar tidak perlu input manual dari kertas nota.'
    },
    'Ahli Gizi': {
      needs: [
        'Input Daftar Menu Mingguan',
        'Penentuan Kebutuhan Bahan Baku per Porsi (Gramasi)',
        'Generate Otomatis Daftar Bahan (Shopping List) untuk Tim Persiapan',
        'Database Standar Kalori & Protein per Menu'
      ],
      connections: 'Mengirimkan daftar belanja otomatis ke aplikasi Tim Persiapan setelah menu disetujui.',
      mvpFocus: 'Kepastian bahwa menu yang direncanakan memiliki bahan baku yang tersedia.'
    },
    'Persiapan': {
      needs: [
        'Melihat Daftar Belanja (PO Digital) yang dikirim sistem',
        'Pencatatan Supplier (Nama, Alamat, Kontak)',
        'Upload Foto Nota/Struk Belanja dan Input Total Bayar',
        'Pencatatan Barang Masuk (Stok Awal)'
      ],
      connections: 'Menerima tugas belanja dari Ahli Gizi dan mengirim bukti ke Akuntan.',
      mvpFocus: 'Digitalisasi bukti belanja lapangan agar tidak tercecer.'
    },
    'Chef': {
      needs: [
        'Melihat Daftar Menu & Jumlah Porsi yang Harus Dimasak',
        'Konfirmasi Penggunaan Bahan Baku (Potong Stok)',
        'Update Status "Mulai Memasak" & "Selesai Memasak"',
        'Pencatatan Kerusakan Bahan di Dapur (Misal: Telur Pecah)'
      ],
      connections: 'Mengurangi stok barang yang telah dimasukkan oleh Tim Persiapan.',
      mvpFocus: 'Panduan masak harian agar jumlah porsi tepat sasaran.'
    },
    'Packing': {
      needs: [
        'Daftar Porsian per Sekolah Tujuan',
        'Input Jumlah Wadah/Boks yang Digunakan',
        'Update Status "Siap Kirim" setelah packing selesai',
        'Pencatatan Stok Wadah Makan (Asset)'
      ],
      connections: 'Melaporkan jumlah paket yang siap diambil oleh Driver.',
      mvpFocus: 'Memastikan jumlah kemasan sesuai dengan data sekolah penerima.'
    },
    'Driver': {
      needs: [
        'Melihat Daftar Sekolah Tujuan (Manifest Pengiriman)',
        'Input Penggunaan Bahan Bakar Kendaraan (BBM)',
        'Update Status "Berangkat" & "Sampai di Lokasi"',
        'Pencatatan KM Kendaraan (Asset Monitoring)'
      ],
      connections: 'Membawa boks berdasarkan data dari Tim Packing.',
      mvpFocus: 'Tracking waktu distribusi agar makanan sampai tepat waktu.'
    },
    'Asisten Lapangan': {
      needs: [
        'Daftar Sekolah & Nama Kontak PIC Sekolah',
        'Input Konfirmasi Penerimaan (Foto & Nama Penerima)',
        'Pencatatan Jumlah Wadah Kosong yang Diambil Kembali',
        'Catatan Singkat Keluhan/Masukan dari Pihak Sekolah'
      ],
      connections: 'Memastikan siklus wadah makan (asset) kembali ke SPPG.',
      mvpFocus: 'Bukti fisik serah terima dan monitoring aset wadah makan.'
    },
    'Kebersihan': {
      needs: [
        'Jadwal Pembersihan Area Dapur (Sebelum & Sesudah Memasak)',
        'Ceklist Sanitasi Peralatan Dapur (Sterilisasi, Cuci)',
        'Monitoring Kebersihan Area Packing & Penyimpanan',
        'Pencatatan Penggunaan Bahan Kebersihan (Sabun, Disinfektan, Sarung Tangan)',
        'Laporan Inspeksi Kebersihan Berkala (HACCP)',
        'Koordinasi Pengangkutan Sampah & Limbah Dapur'
      ],
      connections: 'Mendukung standar kebersihan yang diawasi oleh Ahli Gizi dan Kepala SPPG.',
      mvpFocus: 'Menjamin sanitasi dan hygiene area pengolahan makanan sesuai standar BPOM/BGN.'
    }
  };

  const hierarchy = [
    { level: 1, title: 'Strategic', role: 'Kepala Yayasan', icon: <Building2 />, color: 'bg-rose-700', text: 'text-rose-50', border: 'border-rose-200', desc: 'Monitor dana & gizi nasional.' },
    { level: 2, title: 'Managerial', role: 'Kepala SPPG', icon: <ShieldCheck />, color: 'bg-red-600', text: 'text-red-50', border: 'border-red-200', desc: 'Approval & Operasional SPPG.' },
    { level: 3, title: 'Specialist', roles: [{ name: 'Akuntan', icon: <FileText /> }, { name: 'Ahli Gizi', icon: <PieChart /> }], color: 'bg-orange-500', text: 'text-orange-50', border: 'border-orange-200', desc: 'Admin keuangan & nutrisi.' },
    { level: 4, title: 'Operational', roles: [{ name: 'Persiapan', icon: <ShoppingBag /> }, { name: 'Chef', icon: <ChefHat /> }, { name: 'Packing', icon: <Package /> }, { name: 'Driver', icon: <Truck /> }, { name: 'Asisten Lapangan', icon: <Users /> }, { name: 'Kebersihan', icon: <Sparkles /> }], color: 'bg-amber-500', text: 'text-amber-50', border: 'border-amber-200', desc: 'Pelaksana harian di lapangan.' }
  ];

  return (
    <div className="min-h-screen bg-rose-50 font-sans text-slate-800">
      <nav className="fixed top-0 left-0 right-0 bg-gradient-to-r from-red-700 via-rose-600 to-red-800 shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 text-white">
            <div className="flex items-center gap-3">
              <img src={logo} alt="POSe" className="h-8 w-auto object-contain" />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-16 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-rose-600 pb-2">Alur Kerja Ekosistem SPPG</h2>
          <div className="w-24 h-1 bg-red-500 mx-auto rounded-full mb-4 opacity-50"></div>
          <p className="text-lg text-slate-500 font-medium">Visualisasi peran dan tanggung jawab operasional</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          {hierarchy.map((tier, idx) => (
            <React.Fragment key={idx}>
              <div className="w-full flex flex-wrap justify-center gap-6 relative z-10">
                {tier.role ? (
                  <button
                    onClick={() => setSelectedActor(tier.role)}
                    className="group w-full max-w-xl bg-white rounded-3xl shadow-xl hover:shadow-2xl shadow-red-900/5 border border-white p-1 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="bg-gradient-to-br from-white to-rose-50 rounded-[22px] p-5 flex items-center gap-5 h-full relative overflow-hidden">
                      <div className={`absolute top-0 right-0 w-32 h-32 ${tier.color} opacity-5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-500`}></div>

                      <div className={`${tier.color} p-4 rounded-2xl text-white shadow-lg shadow-red-900/20 group-hover:scale-110 transition-transform duration-300`}>
                        {React.cloneElement(tier.icon, { className: "w-8 h-8" })}
                      </div>

                      <div className="text-left flex-1 z-10">
                        <div className={`text-[10px] font-bold uppercase tracking-widest mb-1 px-2 py-0.5 rounded-md inline-block ${tier.color} text-white opacity-80`}>{tier.title}</div>
                        <h3 className="font-bold text-slate-800 text-xl group-hover:text-red-700 transition-colors">{tier.role}</h3>
                        <p className="text-xs text-slate-500 mt-1 font-medium">{tier.desc}</p>
                      </div>

                      <div className="bg-white p-2 rounded-full shadow-sm text-slate-300 group-hover:text-red-500 transition-colors">
                        <Info className="w-5 h-5" />
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tier.roles.map((r, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedActor(r.name)}
                        className="group bg-white rounded-3xl shadow-lg hover:shadow-xl shadow-red-900/5 border border-white p-1 transition-all duration-300 hover:-translate-y-1 text-left"
                      >
                        <div className="bg-gradient-to-br from-white to-rose-50 rounded-[22px] p-5 flex items-center gap-4 h-full relative overflow-hidden">
                          <div className={`${tier.color} p-3 rounded-2xl text-white shadow-md shadow-red-900/20 group-hover:scale-110 transition-transform duration-300`}>
                            {React.cloneElement(r.icon, { className: "w-6 h-6" })}
                          </div>
                          <div className="z-10">
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">{tier.title}</p>
                            <h4 className="font-bold text-slate-700 text-base group-hover:text-red-700 transition-colors leading-tight">{r.name}</h4>
                          </div>
                        </div>
                      </button>
                    ))}

                  </div>
                )}
              </div>
              {idx < hierarchy.length - 1 && (
                <div className="relative h-12 w-full flex justify-center items-center">
                  <div className="absolute top-0 bottom-0 w-px border-l-2 border-dashed border-red-200"></div>
                  <div className="bg-white p-1 rounded-full border border-red-100 shadow-sm z-20">
                    <ChevronDown className="text-red-300 w-5 h-5" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </main>

      {selectedActor && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xl rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-300 border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-red-50 to-white">
              <div className="flex items-center gap-4">
                <div className="bg-red-600 text-white p-3 rounded-2xl shadow-lg shadow-red-500/20">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase tracking-widest mb-0.5">Role Detail</p>
                  <h3 className="font-bold text-2xl text-slate-800">{selectedActor}</h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedActor(null)}
                className="p-2 bg-white hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-full transition-all border border-slate-100 hover:border-red-100 shadow-sm hover:rotate-90 duration-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 overflow-y-auto space-y-8 custom-scrollbar">
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-red-100 p-1.5 rounded-lg text-red-600">
                    <ListChecks className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">Kebutuhan Sistem (MVP)</h4>
                </div>
                <div className="space-y-3 pl-2">
                  {actorDetails[selectedActor]?.needs.map((n, i) => (
                    <div key={i} className="group flex gap-4 text-sm text-slate-600 bg-slate-50 hover:bg-red-50 p-4 rounded-2xl border border-slate-100 hover:border-red-100 transition-colors">
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-slate-300 group-hover:bg-red-500 shrink-0 transition-colors" />
                      <span className="leading-relaxed">{n}</span>
                    </div>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-1 gap-5">
                <div className="p-5 bg-gradient-to-br from-blue-50 to-white rounded-3xl border border-blue-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-3 text-blue-700">
                    <div className="bg-blue-100 p-1.5 rounded-lg"><Link2 className="w-4 h-4" /></div>
                    <h4 className="text-xs font-bold uppercase tracking-wider">Kaitan dengan Aktor Lain</h4>
                  </div>
                  <p className="text-sm text-blue-800 italic leading-relaxed pl-1">"{actorDetails[selectedActor]?.connections}"</p>
                </div>

                <div className="p-5 bg-gradient-to-br from-amber-50 to-white rounded-3xl border border-amber-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400 opacity-10 rounded-bl-full -mr-8 -mt-8"></div>
                  <div className="flex items-center gap-3 mb-3 text-amber-700 relative z-10">
                    <div className="bg-amber-100 p-1.5 rounded-lg"><Zap className="w-4 h-4" /></div>
                    <h4 className="text-xs font-bold uppercase tracking-wider">Tujuan Utama</h4>
                  </div>
                  <p className="text-sm text-amber-800 font-semibold pl-1 relative z-10 leading-relaxed">{actorDetails[selectedActor]?.mvpFocus}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
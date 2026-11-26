/* Data contoh bulan November 2026 untuk keluarga Santoso (4 orang, tinggal di Semarang):
   pemasukan, amplop anggaran per kategori, dan transaksi terakhir. Semua angka dalam Rupiah. */

export const BULAN_CONTOH = 'November 2026';

export const PEMASUKAN = [
  { sumber: 'Gaji Ayah (karyawan pabrik)', jumlah: 8500000 },
  { sumber: 'Gaji Ibu (guru honorer)', jumlah: 2500000 },
  { sumber: 'Usaha sampingan (jualan online)', jumlah: 1500000 },
];

export const TOTAL_PEMASUKAN = PEMASUKAN.reduce((a, b) => a + b.jumlah, 0);

export const AMPLOP = [
  { nama: 'Belanja harian & dapur', anggaran: 3500000, terpakai: 2850000, warna: '#166534' },
  { nama: 'Tagihan rumah (listrik, air, internet)', anggaran: 1800000, terpakai: 1800000, warna: '#0e7490' },
  { nama: 'Pendidikan anak', anggaran: 1500000, terpakai: 1500000, warna: '#1d4ed8' },
  { nama: 'Makan di luar & hiburan', anggaran: 1500000, terpakai: 1120000, warna: '#b45309' },
  { nama: 'Transport & bensin', anggaran: 1200000, terpakai: 980000, warna: '#7c3aed' },
  { nama: 'Tabungan & dana darurat', anggaran: 2500000, terpakai: 2500000, warna: '#15803d' },
  { nama: 'Kesehatan', anggaran: 500000, terpakai: 320000, warna: '#be185d' },
];

export const TOTAL_ANGGARAN = AMPLOP.reduce((a, b) => a + b.anggaran, 0);
export const TOTAL_TERPAKAI = AMPLOP.reduce((a, b) => a + b.terpakai, 0);

export const TRANSAKSI = [
  { tanggal: '2026-11-24', keterangan: 'Belanja mingguan di pasar', kategori: 'Belanja harian & dapur', jumlah: 385000 },
  { tanggal: '2026-11-23', keterangan: 'Bensin motor', kategori: 'Transport & bensin', jumlah: 50000 },
  { tanggal: '2026-11-22', keterangan: 'Makan malam keluarga di warung', kategori: 'Makan di luar & hiburan', jumlah: 175000 },
  { tanggal: '2026-11-21', keterangan: 'Obat flu di apotek', kategori: 'Kesehatan', jumlah: 85000 },
  { tanggal: '2026-11-20', keterangan: 'Token listrik 200 kWh', kategori: 'Tagihan rumah (listrik, air, internet)', jumlah: 250000 },
  { tanggal: '2026-11-19', keterangan: 'Buku & alat tulis anak', kategori: 'Pendidikan anak', jumlah: 120000 },
  { tanggal: '2026-11-18', keterangan: 'Sayur & lauk harian', kategori: 'Belanja harian & dapur', jumlah: 95000 },
  { tanggal: '2026-11-17', keterangan: 'Setor tabungan dana darurat', kategori: 'Tabungan & dana darurat', jumlah: 500000 },
];

export const KATEGORI_PENGELUARAN = [
  { nama: 'Belanja harian & dapur', warna: '#166534' },
  { nama: 'Makan di luar & hiburan', warna: '#b45309' },
  { nama: 'Transport & bensin', warna: '#7c3aed' },
  { nama: 'Tagihan rumah', warna: '#0e7490' },
  { nama: 'Pendidikan anak', warna: '#1d4ed8' },
  { nama: 'Kesehatan', warna: '#be185d' },
  { nama: 'Lain-lain', warna: '#78716c' },
];

export const PENGELUARAN_AWAL = [
  { tanggal: '2026-11-24', keterangan: 'Belanja mingguan di pasar', kategori: 'Belanja harian & dapur', jumlah: 385000 },
  { tanggal: '2026-11-23', keterangan: 'Bensin motor', kategori: 'Transport & bensin', jumlah: 50000 },
  { tanggal: '2026-11-22', keterangan: 'Makan malam keluarga di warung', kategori: 'Makan di luar & hiburan', jumlah: 175000 },
  { tanggal: '2026-11-21', keterangan: 'Obat flu di apotek', kategori: 'Kesehatan', jumlah: 85000 },
  { tanggal: '2026-11-20', keterangan: 'Token listrik 200 kWh', kategori: 'Tagihan rumah', jumlah: 250000 },
  { tanggal: '2026-11-19', keterangan: 'Buku & alat tulis anak', kategori: 'Pendidikan anak', jumlah: 120000 },
  { tanggal: '2026-11-18', keterangan: 'Sayur & lauk harian', kategori: 'Belanja harian & dapur', jumlah: 95000 },
  { tanggal: '2026-11-15', keterangan: 'Cicilan motor (angsuran ke-8)', kategori: 'Lain-lain', jumlah: 850000 },
  { tanggal: '2026-11-14', keterangan: 'Jajan anak sekolah', kategori: 'Pendidikan anak', jumlah: 40000 },
  { tanggal: '2026-11-12', keterangan: 'Cuci motor & parkir', kategori: 'Transport & bensin', jumlah: 35000 },
];

/* Tagihan dan langganan bulanan keluarga, bulan November 2026. */

export const TAGIHAN = [
  { nama: 'Internet rumah (50 Mbps)', jatuhTempo: 5, jumlah: 350000, lunas: true },
  { nama: 'SPP anak (SD kelas 4)', jatuhTempo: 5, jumlah: 1200000, lunas: true },
  { nama: 'Listrik PLN', jatuhTempo: 10, jumlah: 450000, lunas: true },
  { nama: 'BPJS Kesehatan (4 jiwa)', jatuhTempo: 10, jumlah: 350000, lunas: true },
  { nama: 'Air PDAM', jatuhTempo: 15, jumlah: 180000, lunas: false },
  { nama: 'Cicilan motor (angsuran ke-8 dari 24)', jatuhTempo: 20, jumlah: 850000, lunas: false },
  { nama: 'Langganan TV streaming', jatuhTempo: 1, jumlah: 150000, lunas: false },
  { nama: 'Iuran RT & keamanan', jatuhTempo: 30, jumlah: 50000, lunas: false },
];

export const TOTAL_TAGIHAN = TAGIHAN.reduce((a, b) => a + b.jumlah, 0);

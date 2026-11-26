/* Format angka menjadi Rupiah dan tanggal Indonesia. */

export function rupiah(nilai) {
  const n = Math.round(Number(nilai) || 0);
  return 'Rp' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function rupiahSingkat(nilai) {
  const n = Number(nilai) || 0;
  if (Math.abs(n) >= 1000000) return 'Rp' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (Math.abs(n) >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function persen(bagian, total) {
  if (!total) return 0;
  return Math.round((bagian / total) * 100);
}

const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function tanggalIndonesia(iso) {
  const potong = String(iso).split('-');
  if (potong.length !== 3) return String(iso);
  const hari = Number(potong[2]);
  const bulan = NAMA_BULAN[Number(potong[1]) - 1] || '';
  return hari + ' ' + bulan + ' ' + potong[0];
}

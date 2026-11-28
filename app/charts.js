/* Grafik SVG yang digambar tangan: donat kategori dan batang anggaran. Tanpa pustaka. */

import { rupiah, rupiahSingkat } from './format.js';

const WARNA = ['#166534', '#b45309', '#7c3aed', '#0e7490', '#1d4ed8', '#be185d', '#78716c'];

export function warnaKategori(nama, daftar) {
  const ketemu = daftar.find((k) => k.nama === nama);
  if (ketemu) return ketemu.warna;
  const i = Math.abs(nama.split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % WARNA.length;
  return WARNA[i];
}

/* Donat: segmen sebagai busur lingkaran dengan stroke-dasharray. */
export function donut(data, ukuran) {
  const total = data.reduce((a, b) => a + b.nilai, 0) || 1;
  const r = 70;
  const keliling = 2 * Math.PI * r;
  let offset = 0;
  const segmen = data
    .filter((d) => d.nilai > 0)
    .map((d) => {
      const bagian = (d.nilai / total) * keliling;
      const hasil = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${d.warna}" stroke-width="34" stroke-dasharray="${bagian.toFixed(1)} ${(keliling - bagian).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
      offset += bagian;
      return hasil;
    })
    .join('');
  const rel = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="#ede5cf" stroke-width="34" />`;
  const tengah = `<text x="100" y="94" text-anchor="middle" font-size="14" fill="#5c665f">Total</text><text x="100" y="120" text-anchor="middle" font-size="21" font-weight="700" font-family="Georgia, 'Liberation Serif', serif" fill="#0a3d2c">${rupiahSingkat(total)}</text>`;
  return `<svg viewBox="0 0 200 200" width="${ukuran}" height="${ukuran}" role="img" aria-label="Diagram donat pengeluaran per kategori">${rel}${segmen}${tengah}</svg>`;
}

/* Cincin pengukur persen untuk panel pahlawan dasbor: rel terang di atas hijau tua,
   isi gradasi emas, angka persen serif di tengah. */
export function cincinPersen(pct, label) {
  const r = 52;
  const keliling = 2 * Math.PI * r;
  const isi = Math.max(0, Math.min(100, pct)) / 100;
  return `<svg viewBox="0 0 132 132" width="132" height="132" role="img" aria-label="Cincin ${label}: ${pct}%">
  <defs><linearGradient id="gradCincin" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#e7c46b" /><stop offset="1" stop-color="#c08a1e" />
  </linearGradient></defs>
  <circle cx="66" cy="66" r="${r}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="13" />
  <circle cx="66" cy="66" r="${r}" fill="none" stroke="url(#gradCincin)" stroke-width="13" stroke-linecap="round" stroke-dasharray="${(isi * keliling).toFixed(1)} ${keliling.toFixed(1)}" transform="rotate(-90 66 66)" />
  <text x="66" y="66" text-anchor="middle" font-size="27" font-weight="700" font-family="Georgia, 'Liberation Serif', serif" fill="#ffffff">${pct}%</text>
  <text x="66" y="86" text-anchor="middle" font-size="11.5" fill="#a9dcc0">${label}</text>
</svg>`;
}

/* Batang horizontal untuk satu amplop anggaran. */
export function batangAnggaran(terpakai, anggaran, warna) {
  const pct = anggaran ? Math.min(100, Math.round((terpakai / anggaran) * 100)) : 0;
  const kelas = terpakai > anggaran ? 'lebih' : pct >= 90 ? 'hampir' : '';
  return `<div class="bar"><span class="${kelas}" style="width:${pct}%;background:${warna}"></span></div>`;
}

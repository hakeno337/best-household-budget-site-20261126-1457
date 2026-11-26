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
  const tengah = `<text x="100" y="95" text-anchor="middle" font-size="15" fill="#57534e">Total</text><text x="100" y="118" text-anchor="middle" font-size="17" font-weight="700" fill="#14532d">${rupiahSingkat(total)}</text>`;
  return `<svg viewBox="0 0 200 200" width="${ukuran}" height="${ukuran}" role="img" aria-label="Diagram donat pengeluaran per kategori">${segmen}${tengah}</svg>`;
}

/* Batang horizontal untuk satu amplop anggaran. */
export function batangAnggaran(terpakai, anggaran, warna) {
  const pct = anggaran ? Math.min(100, Math.round((terpakai / anggaran) * 100)) : 0;
  const kelas = terpakai > anggaran ? 'lebih' : pct >= 90 ? 'hampir' : '';
  return `<div class="bar"><span class="${kelas}" style="width:${pct}%;background:${warna}"></span></div>`;
}

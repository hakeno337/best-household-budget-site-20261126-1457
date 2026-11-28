/* HTML tiap halaman, dibuat dari data. Nilai yang diketik pengguna selalu di-escape. */

import { rupiah, persen, tanggalIndonesia } from './format.js';
import { BULAN_CONTOH, PEMASUKAN, TOTAL_PEMASUKAN, AMPLOP, TOTAL_ANGGARAN, TOTAL_TERPAKAI, TRANSAKSI, KATEGORI_PENGELUARAN } from './data-budget.js';
import { TAGIHAN, TOTAL_TAGIHAN } from './data-bills.js';
import { PANDUAN } from './data-guides.js';
import { donut, batangAnggaran, warnaKategori, cincinPersen } from './charts.js';

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function dashboard() {
  const sisa = TOTAL_PEMASUKAN - TOTAL_TERPAKAI;
  const pctTerpakai = persen(TOTAL_TERPAKAI, TOTAL_PEMASUKAN);
  const amplopPenuh = AMPLOP.filter((a) => a.terpakai >= a.anggaran).length;
  const kartu = `
  <section class="pahlawan">
    <div class="pahlawan-atas">
      <div class="pahlawan-teks">
        <p class="pahlawan-label">Sisa uang bulan ini</p>
        <p class="angka-raksasa">${rupiah(sisa)}</p>
        <p class="pahlawan-sub">Dari pemasukan ${rupiah(TOTAL_PEMASUKAN)} — gaji masuk tanggal 25 November. Sisa ini masuk ke tabungan di akhir bulan.</p>
      </div>
      <div class="pahlawan-cincin">${cincinPersen(pctTerpakai, 'terpakai')}</div>
    </div>
    <div class="arus">
      <div class="arus-bar"><span class="arus-terpakai" style="width:${pctTerpakai}%"></span><span class="arus-sisa" style="width:${100 - pctTerpakai}%"></span></div>
      <div class="arus-label"><span>Terpakai <strong>${rupiah(TOTAL_TERPAKAI)}</strong></span><span>Sisa <strong>${rupiah(sisa)}</strong></span></div>
    </div>
    <div class="strip-ringkas">
      <div class="sel"><p class="label">Pemasukan</p><p class="nilai">${rupiah(TOTAL_PEMASUKAN)}</p><p class="catatan">3 sumber penghasilan</p></div>
      <div class="sel"><p class="label">Terpakai</p><p class="nilai">${rupiah(TOTAL_TERPAKAI)}</p><p class="catatan">${pctTerpakai}% dari pemasukan</p></div>
      <div class="sel"><p class="label">Dana darurat</p><p class="nilai">Rp12 jt</p><p class="catatan">dari target Rp30 jt (40%)</p></div>
      <div class="sel"><p class="label">Amplop terisi penuh</p><p class="nilai">${amplopPenuh} dari ${AMPLOP.length}</p><p class="catatan">tagihan, pendidikan, tabungan</p></div>
    </div>
  </section>`;

  const amplop = AMPLOP.map((a) => {
    const sisaAmplop = a.anggaran - a.terpakai;
    const teksSisa = sisaAmplop >= 0 ? `Sisa ${rupiah(sisaAmplop)}` : `Lebih ${rupiah(-sisaAmplop)}`;
    return `<div class="amplop">
      <div class="amplop-head"><strong>${escape(a.nama)}</strong><span class="sisa">${teksSisa}</span></div>
      ${batangAnggaran(a.terpakai, a.anggaran, a.warna)}
      <div class="amplop-meta">${rupiah(a.terpakai)} dari ${rupiah(a.anggaran)} (${persen(a.terpakai, a.anggaran)}%)</div>
    </div>`;
  }).join('');

  const pemasukan = PEMASUKAN.map((p) => `<tr><td>${escape(p.sumber)}</td><td class="angka">${rupiah(p.jumlah)}</td></tr>`).join('');

  const transaksi = TRANSAKSI.map((t) => `<tr>
      <td>${tanggalIndonesia(t.tanggal)}</td>
      <td>${escape(t.keterangan)}</td>
      <td>${escape(t.kategori)}</td>
      <td class="angka">${rupiah(t.jumlah)}</td>
    </tr>`).join('');

  return `<h1>Dasbor Anggaran — ${BULAN_CONTOH}</h1>
  <p class="lede">Keluarga Santoso, 4 orang. Gaji masuk tanggal 25, semua amplop diisi di awal bulan, dan setiap rupiah punya tempatnya.</p>
  ${kartu}
  <div class="grid-2">
    <section class="kartu">
      <h2>Amplop anggaran</h2>
      ${amplop}
      <p><a href="#/perencana">Sesuaikan dengan aturan 50/30/20</a></p>
    </section>
    <section class="kartu">
      <h2>Pemasukan bulan ini</h2>
      <div class="tabel-gulir"><table>
        <tr><th>Sumber</th><th class="angka">Jumlah</th></tr>
        ${pemasukan}
        <tr class="total"><td>Total pemasukan</td><td class="angka">${rupiah(TOTAL_PEMASUKAN)}</td></tr>
      </table></div>
      <h2>Transaksi terakhir</h2>
      <div class="tabel-gulir"><table>
        <tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="angka">Jumlah</th></tr>
        ${transaksi}
      </table></div>
      <p><a href="#/pengeluaran">Lihat semua &amp; tambah pengeluaran</a></p>
    </section>
  </div>`;
}

export function perencana() {
  return `<h1>Perencana Anggaran 50/30/20</h1>
  <p class="lede">Masukkan penghasilan bulanan keluarga, lalu geser pembagiannya. Aturan 50/30/20: 50% kebutuhan, 30% keinginan, 20% tabungan. Bandingkan dengan rencana contoh keluarga Santoso di bawah.</p>
  <section class="kartu">
    <form id="form-perencana">
      <div class="baris">
        <div class="kolom">
          <label for="penghasilan">Penghasilan bulanan (Rp)</label>
          <input id="penghasilan" type="number" min="0" step="50000" value="12500000">
        </div>
      </div>
      <div class="baris">
        <div class="kolom">
          <label for="sl-kebutuhan">Kebutuhan: <span id="label-kebutuhan">50</span>%</label>
          <input id="sl-kebutuhan" type="range" min="30" max="70" value="50">
        </div>
        <div class="kolom">
          <label for="sl-keinginan">Keinginan: <span id="label-keinginan">30</span>%</label>
          <input id="sl-keinginan" type="range" min="10" max="50" value="30">
        </div>
        <div class="kolom">
          <label for="sl-tabungan">Tabungan: <span id="label-tabungan">20</span>%</label>
          <input id="sl-tabungan" type="range" min="5" max="40" value="20">
        </div>
      </div>
    </form>
    <div class="hasil" id="hasil-perencana" aria-live="polite"></div>
  </section>
  <section class="kartu">
    <h2>Rencana contoh — Keluarga Santoso (Rp12.500.000)</h2>
    <div class="tabel-gulir"><table>
      <tr><th>Kelompok</th><th class="angka">Aturan 50/30/20</th><th class="angka">Rencana keluarga</th><th>Isinya</th></tr>
      <tr><td>Kebutuhan (50%)</td><td class="angka">Rp6.250.000</td><td class="angka">Rp6.800.000</td><td>Belanja harian, tagihan rumah, transport, pendidikan</td></tr>
      <tr><td>Keinginan (30%)</td><td class="angka">Rp3.750.000</td><td class="angka">Rp3.200.000</td><td>Makan di luar, hiburan, jajan anak</td></tr>
      <tr><td>Tabungan (20%)</td><td class="angka">Rp2.500.000</td><td class="angka">Rp2.500.000</td><td>Dana darurat &amp; DP rumah</td></tr>
      <tr class="total"><td>Total</td><td class="angka">Rp12.500.000</td><td class="angka">Rp12.500.000</td><td></td></tr>
    </table></div>
    <p>Keluarga Santoso sedikit di atas 50% untuk kebutuhan karena biaya sekolah dua anak — dan menutupnya dari keinginan, bukan dari tabungan. Tabungan tidak pernah dipotong.</p>
    <p><a href="#/panduan/amplop">Pelajari metode amplop</a></p>
  </section>`;
}

export function pengeluaran(pengeluaranList) {
  const total = pengeluaranList.reduce((a, b) => a + b.jumlah, 0);
  const perKategori = KATEGORI_PENGELUARAN.map((k) => ({
    nama: k.nama,
    warna: k.warna,
    nilai: pengeluaranList.filter((p) => p.kategori === k.nama).reduce((a, b) => a + b.jumlah, 0),
  })).filter((k) => k.nilai > 0);
  const totalKategori = perKategori.reduce((a, b) => a + b.nilai, 0);
  const legenda = perKategori.map((k) => `<li><span class="titik" style="background:${k.warna}"></span>${escape(k.nama)} <span class="persen">(${persen(k.nilai, totalKategori)}%)</span><span class="nilai">${rupiah(k.nilai)}</span></li>`).join('');
  const opsi = KATEGORI_PENGELUARAN.map((k) => `<option>${escape(k.nama)}</option>`).join('');
  const baris = pengeluaranList.map((p, i) => `<tr>
      <td>${tanggalIndonesia(p.tanggal)}</td>
      <td>${escape(p.keterangan)}</td>
      <td>${escape(p.kategori)}</td>
      <td class="angka">${rupiah(p.jumlah)}</td>
      <td><button class="tombol kecil hapus" data-hapus="${i}" type="button">Hapus</button></td>
    </tr>`).join('');

  return `<h1>Pelacak Pengeluaran</h1>
  <p class="lede">Catat setiap pengeluaran begitu terjadi. Tabel dan diagram di bawah langsung ikut berubah — tidak ada angka yang diam.</p>
  <div class="grid-2">
    <section class="kartu">
      <h2>Tambah pengeluaran</h2>
      <form id="form-pengeluaran">
        <div class="baris">
          <div class="kolom"><label for="ket">Keterangan</label><input id="ket" type="text" required maxlength="80" placeholder="cth. Belanja sayur di pasar"></div>
          <div class="kolom"><label for="kat">Kategori</label><select id="kat">${opsi}</select></div>
        </div>
        <div class="baris">
          <div class="kolom"><label for="jml">Jumlah (Rp)</label><input id="jml" type="number" min="1000" step="500" required placeholder="50000"></div>
          <div class="kolom"><label for="tgl">Tanggal</label><input id="tgl" type="date" value="2026-11-25" required></div>
        </div>
        <button class="tombol" type="submit">Tambah ke tabel</button>
      </form>
      <div class="hasil"><p><strong>Total tercatat bulan ini: <span id="total-pengeluaran">${rupiah(total)}</span></strong></p><p>${pengeluaranList.length} pengeluaran tercatat. Rata-rata per hari: ${rupiah(Math.round(total / 25))}.</p></div>
    </section>
    <section class="kartu">
      <h2>Pengeluaran per kategori</h2>
      <div class="donut-wrap">
        ${donut(perKategori, 190)}
        <ul class="legenda">${legenda}</ul>
      </div>
    </section>
  </div>
  <section class="kartu">
    <h2>Semua pengeluaran — November 2026</h2>
    <div class="tabel-gulir"><table>
      <tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="angka">Jumlah</th><th></th></tr>
      ${baris}
      <tr class="total"><td colspan="3">Total</td><td class="angka">${rupiah(total)}</td><td></td></tr>
    </table></div>
  </section>`;
}

export function tabungan() {
  const tujuan = [
    { nama: 'Dana darurat', target: 30000000, terkumpul: 12000000, bulanan: 1500000, warna: '#166534' },
    { nama: 'DP rumah', target: 75000000, terkumpul: 18000000, bulanan: 2000000, warna: '#1d4ed8' },
    { nama: 'Liburan keluarga ke Yogyakarta', target: 12000000, terkumpul: 4500000, bulanan: 750000, warna: '#b45309' },
  ];
  const kartuTujuan = tujuan.map((t, i) => {
    const sisa = t.target - t.terkumpul;
    const bulan = Math.ceil(sisa / t.bulanan);
    const pct = persen(t.terkumpul, t.target);
    return `<div class="kartu">
      <div class="tujuan-head"><h3>${escape(t.nama)}</h3><span class="tujuan-pct">${pct}%</span></div>
      <p class="tujuan-angka"><strong>${rupiah(t.terkumpul)}</strong> terkumpul dari target ${rupiah(t.target)}</p>
      <div class="bar"><span style="width:${pct}%;background:${t.warna}"></span></div>
      <p class="amplop-meta">Sisa ${rupiah(sisa)} · menabung ${rupiah(t.bulanan)}/bulan · tercapai dalam <strong>${bulan} bulan</strong></p>
      <button class="tombol kecil garis" data-isi-tujuan="${i}" type="button">Hitung dengan kalkulator di bawah</button>
    </div>`;
  }).join('');

  return `<h1>Target Tabungan</h1>
  <p class="lede">Tiga target keluarga Santoso, lengkap dengan hitungannya. Pilih satu target, atau isi sendiri angka Anda.</p>
  <div class="grid-2">${kartuTujuan}</div>
  <section class="kartu">
    <h2>Kalkulator target tabungan</h2>
    <form id="form-tabungan">
      <div class="baris">
        <div class="kolom"><label for="target">Target tabungan (Rp)</label><input id="target" type="number" min="0" step="100000" value="30000000"></div>
        <div class="kolom"><label for="sudah">Sudah terkumpul (Rp)</label><input id="sudah" type="number" min="0" step="100000" value="12000000"></div>
        <div class="kolom"><label for="per-bulan">Menabung per bulan (Rp)</label><input id="per-bulan" type="number" min="0" step="50000" value="1500000"></div>
      </div>
    </form>
    <div class="hasil" id="hasil-tabungan" aria-live="polite"></div>
    <p>Perkiraan memakai tanggal hari ini sebagai titik mulai. Kalau menabungnya naik Rp250.000 per bulan, waktunya ikut memendek — coba geser angkanya.</p>
  </section>`;
}

export function tagihan(daftar) {
  const belum = daftar.filter((t) => !t.lunas).reduce((a, b) => a + b.jumlah, 0);
  const baris = daftar.map((t, i) => `<tr>
      <td>${escape(t.nama)}</td>
      <td>${t.jatuhTempo} Nov 2026</td>
      <td class="angka">${rupiah(t.jumlah)}</td>
      <td><span class="${t.lunas ? 'tagihan-lunas' : 'tagihan-belum'}">${t.lunas ? 'Lunas' : 'Belum dibayar'}</span></td>
      <td><button class="tombol kecil ${t.lunas ? 'garis' : ''}" data-toggle-tagihan="${i}" type="button">${t.lunas ? 'Batalkan lunas' : 'Tandai lunas'}</button></td>
    </tr>`).join('');

  return `<h1>Tagihan &amp; Langganan</h1>
  <p class="lede">Semua tagihan rutin keluarga dalam satu daftar. Tandai yang sudah dibayar — total yang belum dibayar langsung berkurang.</p>
  <div class="ringkas">
    <div class="kartu"><div class="label">Total tagihan / bulan</div><div class="angka">${rupiah(TOTAL_TAGIHAN)}</div><div class="catatan">${daftar.length} tagihan &amp; langganan</div></div>
    <div class="kartu"><div class="label">Belum dibayar</div><div class="angka merah" id="total-belum">${rupiah(belum)}</div><div class="catatan" id="hitung-belum">${daftar.filter((t) => !t.lunas).length} tagihan menunggu</div></div>
    <div class="kartu"><div class="label">Jatuh tempo terdekat</div><div class="angka">1 Des</div><div class="catatan">Langganan TV streaming Rp150.000</div></div>
    <div class="kartu"><div class="label">Porsi dari gaji</div><div class="angka">${persen(TOTAL_TAGIHAN, TOTAL_PEMASUKAN)}%</div><div class="catatan">dari pemasukan Rp12.500.000</div></div>
  </div>
  <section class="kartu">
    <h2>Daftar tagihan — November 2026</h2>
    <div class="tabel-gulir"><table>
      <tr><th>Tagihan</th><th>Jatuh tempo</th><th class="angka">Jumlah</th><th>Status</th><th></th></tr>
      ${baris}
    </table></div>
    <p>Tips: bayar tagihan tetap (listrik, internet, SPP) paling lambat tanggal 10, supaya tidak kena denda dan tidak mengganggu amplop belanja harian.</p>
  </section>`;
}

export function panduanDaftar() {
  const kartu = PANDUAN.map((p) => `<article class="kartu"><a href="#/panduan/${p.slug}">
    <h3>${escape(p.judul)}</h3>
    <p>${escape(p.ringkas)}</p>
    <p><strong>Baca panduan</strong></p>
  </a></article>`).join('');
  return `<h1>Panduan Keuangan Keluarga</h1>
  <p class="lede">Tiga panduan singkat yang langsung bisa dipakai: tanpa istilah rumit, dengan angka contoh dari keluarga Indonesia.</p>
  <div class="panduan-daftar">${kartu}</div>
  <section class="kartu">
    <h2>Mulai dari mana?</h2>
    <ol class="langkah">
      <li><strong>Catat dulu selama 1 bulan</strong> — pakai <a href="#/pengeluaran">Pelacak Pengeluaran</a>, tanpa mengubah kebiasaan. Baru ketahuan uang itu larinya ke mana.</li>
      <li><strong>Buat amplop</strong> — ikuti <a href="#/perencana">Perencana 50/30/20</a> dan isi amplop di awal gajian.</li>
      <li><strong>Amankan dana darurat kecil</strong> — target pertama Rp2.000.000, lalu naik bertahap. Hitung waktunya di <a href="#/tabungan">Target Tabungan</a>.</li>
    </ol>
  </section>`;
}

export function panduanSatu(p) {
  const bagian = p.isi.map((b) => `<h2>${escape(b.judul)}</h2><p>${escape(b.teks)}</p>`).join('');
  return `<p><a href="#/panduan">&larr; Semua panduan</a></p>
  <h1>${escape(p.judul)}</h1>
  <p class="lede">${escape(p.ringkas)}</p>
  ${bagian}
  <div class="kotak-tips"><strong>Ingat:</strong> ${escape(p.tips)}</div>
  <p><a href="#/panduan">Kembali ke semua panduan</a> · <a href="#/tabungan">Hitung target tabungan Anda</a></p>`;
}

export function tidakDitemukan() {
  return `<h1>Halaman tidak ditemukan</h1>
  <p>Halaman yang Anda cari tidak ada di DompetKeluarga. Coba salah satu halaman ini:</p>
  <p><a href="#/">Dasbor</a> · <a href="#/perencana">Perencana Anggaran</a> · <a href="#/pengeluaran">Pelacak Pengeluaran</a> · <a href="#/tabungan">Target Tabungan</a> · <a href="#/tagihan">Tagihan &amp; Langganan</a> · <a href="#/panduan">Panduan</a></p>`;
}

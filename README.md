# DompetKeluarga — Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/hakeno337/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/hakeno337/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

DompetKeluarga adalah situs anggaran rumah tangga untuk keluarga Indonesia.
Semua angka dalam Rupiah, semua alat benar-benar berfungsi di halaman, tanpa
server dan tanpa koneksi internet. Contoh datanya adalah anggaran keluarga
Santoso (4 orang) untuk bulan November 2026.

## Halaman dan alat

- **Dasbor** (`#/`): ringkasan bulan — pemasukan Rp12.500.000, terpakai,
  sisa bulan, dan dana darurat — plus amplop anggaran tiap kategori dengan
  batang terpakai/sisa, daftar pemasukan, dan transaksi terakhir.
- **Perencana Anggaran** (`#/perencana`): kalkulator 50/30/20 yang bekerja —
  masukkan penghasilan bulanan dan geser pembagian kebutuhan/keinginan/tabungan,
  hasilnya dihitung ulang langsung, dibandingkan dengan rencana contoh.
- **Pelacak Pengeluaran** (`#/pengeluaran`): tambah pengeluaran lewat formulir
  (keterangan, kategori, jumlah, tanggal), barisnya masuk ke tabel, total dan
  diagram donat per kategori ikut berubah; baris bisa dihapus.
- **Target Tabungan** (`#/tabungan`): tiga target contoh — dana darurat
  Rp30.000.000, DP rumah Rp75.000.000, liburan keluarga Rp12.000.000 — lengkap
  dengan batang progres dan hitungan bulan; kalkulatornya menghitung berapa
  lama target tercapai dari target, uang yang sudah terkumpul, dan tabungan
  bulanan.
- **Tagihan & Langganan** (`#/tagihan`): daftar tagihan bulanan dengan tanggal
  jatuh tempo, jumlah, dan tombol "Tandai lunas" yang mengubah status serta
  total yang belum dibayar.
- **Panduan** (`#/panduan`): tiga panduan praktis — dasar dana darurat, metode
  amplop, dan keluar dari utang cicilan — masing-masing halaman sendiri.

## Menjalankan

```sh
node serve.ts
```

Lalu buka <http://localhost:8080>. Situs ini file statis di `app/`: tanpa
langkah build, tanpa pustaka dari luar, hanya font sistem dan grafik SVG
yang digambar tangan.

## Struktur sumber

- `app/index.html` — kerangka halaman dan navigasi
- `app/style.css` — seluruh gaya (palet hijau dompet + krem)
- `app/main.js` — titik masuk, memuat router
- `app/router.js` — router hash dan semua logika interaktif
- `app/views.js` — HTML tiap halaman
- `app/charts.js` — diagram donat dan batang SVG
- `app/format.js` — format Rupiah dan tanggal Indonesia
- `app/data-budget.js` — data contoh bulan November 2026
- `app/data-bills.js` — data tagihan dan langganan
- `app/data-guides.js` — isi tiga panduan
- `main.ts` — program penyerahan (menyalin `app/` + `screenshots/`, menulis `dossier.json`)
- `vendor/makefun-frontend.ts` — pustaka dossier dari kit make.fun (tidak diubah)

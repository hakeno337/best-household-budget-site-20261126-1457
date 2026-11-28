/* Router hash + semua logika interaktif: kalkulator 50/30/20, pelacak pengeluaran,
   kalkulator tabungan, dan toggle tagihan. State hidup di memori halaman ini. */

import { rupiah } from './format.js';
import { PENGELUARAN_AWAL } from './data-budget.js';
import { TAGIHAN } from './data-bills.js';
import { PANDUAN } from './data-guides.js';
import {
  dashboard, perencana, pengeluaran, tabungan, tagihan, panduanDaftar, panduanSatu, tidakDitemukan,
} from './views.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('[data-nav]');

/* State yang bisa diubah pengguna selama halaman dibuka. */
const state = {
  pengeluaran: PENGELUARAN_AWAL.map((p) => ({ ...p })),
  tagihan: TAGIHAN.map((t) => ({ ...t })),
  tujuanTabungan: [
    { nama: 'Dana darurat', target: 30000000, terkumpul: 12000000, bulanan: 1500000 },
    { nama: 'DP rumah', target: 75000000, terkumpul: 18000000, bulanan: 2000000 },
    { nama: 'Liburan keluarga ke Yogyakarta', target: 12000000, terkumpul: 4500000, bulanan: 750000 },
  ],
};

function tandaiNav(aktif) {
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === aktif));
}

/* ---- Perencana 50/30/20: tiga slider selalu berjumlah 100%. ---- */
function pasangPerencana() {
  const input = document.getElementById('penghasilan');
  const slider = {
    kebutuhan: document.getElementById('sl-kebutuhan'),
    keinginan: document.getElementById('sl-keinginan'),
    tabungan: document.getElementById('sl-tabungan'),
  };
  const label = {
    kebutuhan: document.getElementById('label-kebutuhan'),
    keinginan: document.getElementById('label-keinginan'),
    tabungan: document.getElementById('label-tabungan'),
  };
  const hasil = document.getElementById('hasil-perencana');

  function hitung() {
    const gaji = Math.max(0, Number(input.value) || 0);
    let k = Number(slider.kebutuhan.value);
    let i = Number(slider.keinginan.value);
    let t = Number(slider.tabungan.value);
    const jumlah = k + i + t;
    if (jumlah !== 100) {
      t = 100 - k - i;
      if (t < 5) { t = 5; i = 100 - k - t; }
      slider.tabungan.value = String(t);
      slider.keinginan.value = String(i);
    }
    label.kebutuhan.textContent = String(k);
    label.keinginan.textContent = String(i);
    label.tabungan.textContent = String(t);
    const bagi = (pct) => Math.round((gaji * pct) / 100);
    hasil.innerHTML = `<p class="hasil-judul"><strong>Dari penghasilan ${rupiah(gaji)} per bulan:</strong></p>
      <div class="tumpuk"><span class="t-kebutuhan" style="width:${k}%"></span><span class="t-keinginan" style="width:${i}%"></span><span class="t-tabungan" style="width:${t}%"></span></div>
      <div class="hasil-grid">
        <div class="sel"><span class="hasil-label">Kebutuhan · ${k}%</span><span class="angka-besar">${rupiah(bagi(k))}</span></div>
        <div class="sel"><span class="hasil-label">Keinginan · ${i}%</span><span class="angka-besar">${rupiah(bagi(i))}</span></div>
        <div class="sel"><span class="hasil-label">Tabungan · ${t}%</span><span class="angka-besar">${rupiah(bagi(t))}</span></div>
      </div>
      <p class="hasil-catatan">${t >= 20 ? 'Bagus — tabungan Anda sudah 20% atau lebih.' : 'Tabungan di bawah 20%. Coba kurangi keinginan sedikit demi sedikit sampai tabungan mencapai 20%.'}</p>`;
  }
  [input, slider.kebutuhan, slider.keinginan, slider.tabungan].forEach((el) => {
    el.addEventListener('input', hitung);
  });
  hitung();
}

/* ---- Pelacak pengeluaran: tambah & hapus baris, tabel + diagram ikut berubah. ---- */
function pasangPengeluaran() {
  const form = document.getElementById('form-pengeluaran');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const keterangan = document.getElementById('ket').value.trim();
    const kategori = document.getElementById('kat').value;
    const jumlah = Number(document.getElementById('jml').value);
    const tanggal = document.getElementById('tgl').value;
    if (!keterangan || !jumlah || jumlah <= 0 || !tanggal) return;
    state.pengeluaran.unshift({ tanggal, keterangan, kategori, jumlah });
    render(false);
  });
  app.querySelectorAll('[data-hapus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pengeluaran.splice(Number(btn.dataset.hapus), 1);
      render(false);
    });
  });
}

/* ---- Target tabungan: isi target + tabungan bulanan, dapat lama waktunya. ---- */
function pasangTabungan() {
  const target = document.getElementById('target');
  const sudah = document.getElementById('sudah');
  const perBulan = document.getElementById('per-bulan');
  const hasil = document.getElementById('hasil-tabungan');

  function hitung() {
    const t = Math.max(0, Number(target.value) || 0);
    const s = Math.max(0, Number(sudah.value) || 0);
    const b = Math.max(0, Number(perBulan.value) || 0);
    const sisa = Math.max(0, t - s);
    if (sisa === 0) {
      hasil.innerHTML = `<p><strong>Target sudah tercapai!</strong></p><p>Anda sudah mengumpulkan ${rupiah(s)} dari target ${rupiah(t)}.</p>`;
      return;
    }
    if (b === 0) {
      hasil.innerHTML = `<p><strong>Masih kurang ${rupiah(sisa)}.</strong></p><p>Isi jumlah menabung per bulan untuk melihat berapa lama lagi target ini tercapai.</p>`;
      return;
    }
    const bulan = Math.ceil(sisa / b);
    const selesai = new Date();
    selesai.setMonth(selesai.getMonth() + bulan);
    const namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const tahun = Math.floor(bulan / 12);
    const sisaBulan = bulan % 12;
    const lama = tahun > 0 ? `${tahun} tahun ${sisaBulan} bulan` : `${bulan} bulan`;
    hasil.innerHTML = `<p><strong>Masih kurang ${rupiah(sisa)}.</strong></p>
      <p>Dengan menabung ${rupiah(b)} per bulan, target tercapai dalam <span class="angka-besar">${lama}</span> — sekitar ${namaBulan[selesai.getMonth()]} ${selesai.getFullYear()}.</p>
      <p>Sudah terkumpul ${rupiah(s)} dari ${rupiah(t)} (${Math.round((s / t) * 100)}% dari target).</p>`;
  }
  [target, sudah, perBulan].forEach((el) => el.addEventListener('input', hitung));
  app.querySelectorAll('[data-isi-tujuan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tujuan = state.tujuanTabungan[Number(btn.dataset.isiTujuan)];
      target.value = String(tujuan.target);
      sudah.value = String(tujuan.terkumpul);
      perBulan.value = String(tujuan.bulanan);
      hitung();
      document.getElementById('form-tabungan').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
  hitung();
}

/* ---- Tagihan: tombol lunas/belum mengubah status dan total yang belum dibayar. ---- */
function pasangTagihan() {
  app.querySelectorAll('[data-toggle-tagihan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = state.tagihan[Number(btn.dataset.toggleTagihan)];
      t.lunas = !t.lunas;
      render(false);
    });
  });
}

function render(gulirAtas = true) {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const panduanMatch = hash.match(/^#\/panduan\/([^/?]+)/);
  let html;
  let nav = 'dashboard';
  if (hash === '#/' || hash === '' || hash === '#') {
    html = dashboard();
  } else if (hash === '#/perencana') {
    html = perencana(); nav = 'perencana';
  } else if (hash === '#/pengeluaran') {
    html = pengeluaran(state.pengeluaran); nav = 'pengeluaran';
  } else if (hash === '#/tabungan') {
    html = tabungan(); nav = 'tabungan';
  } else if (hash === '#/tagihan') {
    html = tagihan(state.tagihan); nav = 'tagihan';
  } else if (hash === '#/panduan') {
    html = panduanDaftar(); nav = 'panduan';
  } else if (panduanMatch) {
    const p = PANDUAN.find((g) => g.slug === decodeURIComponent(panduanMatch[1]));
    html = p ? panduanSatu(p) : tidakDitemukan();
    nav = 'panduan';
  } else {
    html = tidakDitemukan();
  }
  app.innerHTML = html;
  tandaiNav(nav);
  if (hash === '#/perencana') pasangPerencana();
  if (hash === '#/pengeluaran') pasangPengeluaran();
  if (hash === '#/tabungan') pasangTabungan();
  if (hash === '#/tagihan') pasangTagihan();
  if (gulirAtas) window.scrollTo(0, 0);
  document.title = nav === 'dashboard'
    ? 'DompetKeluarga — Anggaran Rumah Tangga'
    : `${app.querySelector('h1') ? app.querySelector('h1').textContent : 'DompetKeluarga'} | DompetKeluarga`;
  window.__shotReady = true;
}

window.addEventListener('hashchange', () => render(true));
render(true);

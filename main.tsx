import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Download,
  Menu,
  X,
  CalendarDays,
  Wallet,
  CheckCheck,
  NotebookPen,
  Timer,
  PanelsTopLeft,
} from "lucide-react";
import logo from "./dream.svg";
import dashboard from "./overview.png";
import terang from "./terang.png";
import kalender from "./kalender.png";
import keuangan from "./keuangan.png";
import kebiasaan from "./kebiasaan.png";
import "./style.css";

declare const __RELEASE__: {
  version: string;
  url: string;
  checksum: string;
  bytes: number;
  hash: string;
  account: string;
};
const { version, url, checksum, bytes, hash, account } = __RELEASE__;
const size =
  (bytes / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " MB";
const views = {
  Dashboard: dashboard,
  "Mode terang": terang,
  Kalender: kalender,
  Keuangan: keuangan,
  Kebiasaan: kebiasaan,
};
const links = {
  beranda: "Beranda",
  fitur: "Fitur",
  pratinjau: "Pratinjau",
  panduan: "Panduan",
  faq: "FAQ",
};
const features = [
  [
    CalendarDays,
    "Tugas dan kalender",
    "Pecah proyek menjadi langkah kecil, geser kartu di Kanban, lalu cek tenggat di kalender.",
  ],
  [
    Wallet,
    "Keuangan pribadi",
    "Catat pemasukan dan pengeluaran. Lihat perubahan saldo lewat grafik.",
  ],
  [
    CheckCheck,
    "Kebiasaan dan target",
    "Centang rutinitas hari ini dan ikuti perkembangan targetmu.",
  ],
  [
    NotebookPen,
    "Catatan",
    "Simpan ide yang muncul di tengah pekerjaan dan temukan lagi lewat pencarian.",
  ],
  [
    Timer,
    "Waktu fokus",
    "Mulai sesi Pomodoro dan lihat kembali riwayat waktu fokusmu.",
  ],
  [
    PanelsTopLeft,
    "Mode mini",
    "Sematkan widget di atas jendela lain agar agenda tetap terlihat saat bekerja.",
  ],
] as const;
const answers = [
  [
    "Apakah saya perlu membuat akun?",
    "Tidak. Kamu bisa memakai aplikasi desktop tanpa akun. Fitur utamanya berjalan offline. Web App memerlukan akun dan koneksi internet.",
  ],
  [
    "Di mana data saya disimpan?",
    "Aplikasi menyimpan data di database SQLite pada PC kamu. Buka Pengaturan → Buka folder data untuk menemukan database dan cadangan. Simpan salinan cadangan di drive terpisah sebelum menginstal ulang Windows.",
  ],
  [
    "Bagaimana cara menutup aplikasi sepenuhnya?",
    "Tombol × menyembunyikan aplikasi ke tray. Klik kanan ikon Dream Dashboard di area notifikasi Windows dan pilih Keluar.",
  ],
  [
    "Apakah tersedia untuk Android atau macOS?",
    "Installer dirancang untuk Windows x64.",
  ],
];
const Brand = () => (
  <a href="#beranda" className="brand">
    <img src={logo} alt="" width="36" height="36" />
    dream<span>dashboard</span>
  </a>
);
function Installer() {
  return (
    <a className="button primary" href={url}>
      <svg
        width="19"
        height="19"
        viewBox="0 0 21 21"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 0h10v10H0zM11 0h10v10H11zM0 11h10v10H0zM11 11h10v10H11z" />
      </svg>
      {version ? "Unduh untuk Windows" : "Lihat rilis di GitHub"}
    </a>
  );
}
function App() {
  const [open, toggle] = useState(false);
  const [view, select] = useState<keyof typeof views>("Dashboard");
  const login = account;
  return (
    <>
      <div className="scene" id="beranda">
        <header>
          <div className="wrap bar">
            <Brand />
            <nav className={open ? "open" : ""} onClick={() => toggle(false)}>
              {Object.entries(links).map(([id, title]) => (
                <a href={"#" + id} key={id}>
                  {title}
                </a>
              ))}
            </nav>
            <div className="actions">
              {login && (
                <a href={login}>
                  Masuk <ArrowUpRight size={16} />
                </a>
              )}
              <a className="button small" href="#unduh">
                <Download size={17} /> {version ? "Unduh" : "Info rilis"}
              </a>
              <button
                className="menu"
                aria-label="Menu navigasi"
                aria-expanded={open}
                onClick={() => toggle(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        <div className="wrap hero">
          <a className="pill" href="#pembaruan">
            <i />{" "}
            {version
              ? "Versi " + version + " tersedia"
              : "Rilis publik sedang disiapkan"}{" "}
            <ChevronRight size={15} />
          </a>
          <h1>
            Atur harimu,
            <br />
            <span>raih mimpimu.</span>
          </h1>
          <p>
            Kelola tugas, catatan, kebiasaan, dan keuangan dalam satu aplikasi
            desktop yang bisa kamu gunakan offline.
          </p>
          <div className="buttons">
            <Installer />
            <a className="button secondary" href={login}>
              Buka Web App <ArrowUpRight size={18} />
            </a>
          </div>
          <small>
            Windows 64-bit · {version && size + " · "}Desktop tanpa akun
          </small>
        </div>
      </div>
      <main className="wrap">
        <section id="pratinjau" aria-label="Pratinjau aplikasi">
          <div className="frame">
            <img
              src={views[view]}
              width="1366"
              height="976"
              alt={"Pratinjau " + view + " dengan data contoh"}
            />
          </div>
          <div className="tabs">
            {(Object.keys(views) as (keyof typeof views)[]).map((v) => (
              <button
                key={v}
                aria-pressed={v === view}
                onClick={() => select(v)}
              >
                {v}
              </button>
            ))}
          </div>
        </section>
        <section id="fitur">
          <b>Fitur</b>
          <h2>Satu tempat untuk keseharianmu</h2>
          <div className="grid">
            {features.map(([Icon, title, desc]) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="unduh">
          <b>Windows x64 {version && " · " + size + " · v" + version}</b>
          <h2>
            {version
              ? "Unduh Dream Dashboard"
              : "Installer publik belum tersedia"}
          </h2>
          <Installer />
          <p>
            {version
              ? "Periksa SHA-256 sebelum menginstal. Installer v2.0.0 belum ditandatangani secara digital. Windows dapat menampilkan peringatan penerbit tidak dikenal."
              : "Saat tersedia, installer dan checksum akan diterbitkan di GitHub Releases."}
          </p>
          {version && (
            <details>
              <summary>
                Periksa berkas dengan SHA-256 <ChevronDown />
              </summary>
              <p>
                Bandingkan hasil Get-FileHash di PowerShell dengan nilai berikut
                sebelum instalasi.
              </p>
              <code>{hash}</code>
              <a href={checksum}>Unduh checksum</a>
            </details>
          )}
        </section>
        <section id="panduan">
          <b>Panduan</b>
          <h2>Mulai dalam tiga langkah</h2>
          <ol>
            <li>
              Unduh installer .exe untuk Windows 64-bit dan periksa berkasnya.
            </li>
            <li>
              Jalankan installer dan ikuti petunjuknya. Koneksi internet mungkin
              diperlukan untuk memasang Microsoft Edge WebView2.
            </li>
            <li>
              Pada pemakaian pertama, isi nama panggilan, pilih lokasi data dan
              cadangan, lalu klik <strong>Mulai tanpa akun</strong>. Profil baru
              dimulai kosong.
            </li>
          </ol>
        </section>
        <section id="pembaruan">
          <b>Pembaruan</b>
          <h2>Riwayat versi desktop</h2>
          {version && (
            <p>
              <strong>v2.0.0</strong>　Profil lokal kosong, pilihan drive saat
              pertama dibuka, dan panduan privasi.
            </p>
          )}
          <p>
            <strong>v1.9.0</strong>　Peningkatan kinerja dan stabilitas
            aplikasi.
          </p>
          <p>
            <strong>v1.8.0</strong>　Pencadangan data dan persiapan
            sinkronisasi.
          </p>
          <p>
            <strong>v1.7.0</strong>　Pengaturan widget dan analitik dashboard.
          </p>
        </section>
        <section id="faq">
          <b>FAQ</b>
          <h2>Pertanyaan umum</h2>
          {answers.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <ChevronDown />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <section id="privasi">
          <h3>Lisensi dan privasi</h3>
          <p>
            Web App menggunakan Supabase untuk autentikasi dan penyimpanan
            dashboard terenkripsi. Simpan frasa sandi cloud secara aman. Desktop
            v2.0.0 tetap berjalan lokal.
          </p>
          <p>
            Nice Dream Production mengizinkan penggunaan pribadi dan bisnis
            secara gratis. Kode sumber aplikasi desktop tetap privat. Baca
            lisensi dan pemberitahuan privasi di installer atau Pengaturan
            aplikasi. Hubungi{" "}
            <a href="mailto:instanteen117@gmail.com">instanteen117@gmail.com</a>{" "}
            untuk pertanyaan privasi. Jangan kirim PIN atau cadangan pribadi.
          </p>
          <p>
            Halaman unduhan ini tidak menggunakan cookie pelacak atau analitik.
            Server yang melayani unduhan dapat mencatat alamat IP dan waktu
            akses. Data dashboard edisi lokal tersimpan lokal dan tidak diunggah
            oleh situs ini.
          </p>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <a href="#privasi">Privasi</a>
        <a href="#pembaruan">Pembaruan</a>
        <a href="#beranda">Kembali ke atas ↑</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

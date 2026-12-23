import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Download,
  Menu,
  Moon,
  Sun,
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
const views = {
  Dashboard: dashboard,
  "Mode terang": terang,
  Kalender: kalender,
  Keuangan: keuangan,
  Kebiasaan: kebiasaan,
};
function preference(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
const Brand = () => (
  <a href="/" className="brand">
    <img src={logo} alt="" width="36" height="36" />
    dream<span>dashboard</span>
  </a>
);
function App() {
  const [en, setEn] = useState(() => preference("language") === "en");
  const [dark, setDark] = useState(
    () =>
      (preference("theme") ??
        (matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light")) === "dark",
  );
  const t = (id: string, english: string) => (en ? english : id);
  const size =
    (bytes / 1e6).toLocaleString(t("id-ID", "en-US"), {
      maximumFractionDigits: 1,
    }) + " MB";
  const links = {
    beranda: t("Beranda", "Home"),
    fitur: t("Fitur", "Features"),
    pratinjau: t("Pratinjau", "Preview"),
    panduan: t("Panduan", "Guide"),
    faq: "FAQ",
  };
  const pages = {
    ...links,
    unduh: t("Unduh", "Download"),
    pembaruan: t("Pembaruan", "Updates"),
    privasi: t("Privasi", "Privacy"),
  };
  const legacy = location.hash.slice(1);
  const pathFor = (id: string) => (id === "beranda" ? "/" : "/" + id);

  const page = (location.pathname.slice(1) || "beranda") as keyof typeof pages;

  React.useLayoutEffect(() => {
    if (Object.hasOwn(pages, legacy)) location.replace(pathFor(legacy));
    document.documentElement.lang = en ? "en" : "id";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#202235" : "#eceef8");
    document.title =
      page === "beranda"
        ? t(
            "Dream Dashboard — Aplikasi untuk Windows",
            "Dream Dashboard — Windows app",
          )
        : pages[page] + " — Dream Dashboard";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        t(
          "Atur tugas, catatan, kebiasaan, dan keuangan secara offline tanpa akun.",
          "Manage tasks, notes, habits and finances offline without an account.",
        ),
      );
  }, [en, dark]);
  function save(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Storage may be disabled. */
    }
  }

  const features = [
    [
      CalendarDays,
      t("Tugas dan kalender", "Tasks and calendar"),
      t(
        "Pecah proyek menjadi langkah kecil, geser kartu di Kanban, lalu cek tenggat di kalender.",
        "Break projects into steps, move cards on your Kanban board and check deadlines on the calendar.",
      ),
    ],
    [
      Wallet,
      t("Keuangan pribadi", "Personal finances"),
      t(
        "Catat pemasukan dan pengeluaran. Lihat perubahan saldo lewat grafik.",
        "Track income and expenses. See how your balance changes over time.",
      ),
    ],
    [
      CheckCheck,
      t("Kebiasaan dan target", "Habits and goals"),
      t(
        "Centang rutinitas hari ini dan ikuti perkembangan targetmu.",
        "Check off daily routines and track your progress toward your goals.",
      ),
    ],
    [
      NotebookPen,
      t("Catatan", "Notes"),
      t(
        "Simpan ide yang muncul di tengah pekerjaan dan temukan lagi lewat pencarian.",
        "Capture ideas as you work and find them again with search.",
      ),
    ],
    [
      Timer,
      t("Waktu fokus", "Focus time"),
      t(
        "Mulai sesi Pomodoro dan lihat kembali riwayat waktu fokusmu.",
        "Start a Pomodoro session and review your focus history.",
      ),
    ],
    [
      PanelsTopLeft,
      t("Mode mini", "Mini mode"),
      t(
        "Sematkan widget di atas jendela lain agar agenda tetap terlihat saat bekerja.",
        "Pin widgets above other windows to keep your schedule in sight.",
      ),
    ],
  ] as const;
  const answers = [
    [
      t("Apakah saya perlu membuat akun?", "Do I need an account?"),
      t(
        "Tidak. Kamu bisa memakai aplikasi desktop tanpa akun. Fitur utamanya berjalan offline. Web App memerlukan akun dan koneksi internet.",
        "No. The desktop app works offline without an account. The web app requires an account and an internet connection.",
      ),
    ],
    [
      t("Di mana data saya disimpan?", "Where is my data stored?"),
      t(
        "Aplikasi menyimpan data di database SQLite pada PC kamu. Buka Pengaturan → Buka folder data untuk menemukan database dan cadangan. Simpan salinan cadangan di drive terpisah sebelum menginstal ulang Windows.",
        "The desktop app stores your data in a SQLite database on your PC. Go to Settings \u2192 Open data folder to find the database and backups. Copy a backup to a separate drive before reinstalling Windows.",
      ),
    ],
    [
      t(
        "Bagaimana cara menutup aplikasi sepenuhnya?",
        "How do I quit the app completely?",
      ),
      t(
        "Tombol × menyembunyikan aplikasi ke tray. Klik kanan ikon Dream Dashboard di area notifikasi Windows dan pilih Keluar.",
        "The \u00d7 button hides the app in the system tray. Right-click the Dream Dashboard icon in the Windows notification area and choose Exit.",
      ),
    ],
    [
      t(
        "Apakah tersedia untuk Android atau macOS?",
        "Is there an Android or macOS version?",
      ),
      t(
        "Installer dirancang untuk Windows x64.",
        "The installer is designed for 64-bit Windows.",
      ),
    ],
  ];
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
        {version
          ? t("Unduh untuk Windows", "Download for Windows")
          : t("Lihat rilis di GitHub", "View GitHub releases")}
      </a>
    );
  }

  const [open, toggle] = useState(false);
  const [view, select] = useState<keyof typeof views>("Dashboard");
  const login = account;
  return (
    <>
      <div className="scene" id="atas">
        <header>
          <div className="wrap bar">
            <Brand />
            <nav
              aria-label={t("Menu utama", "Main menu")}
              className={open ? "open" : ""}
              onClick={() => toggle(false)}
            >
              {Object.entries(links).map(([id, title]) => (
                <a
                  href={pathFor(id)}
                  aria-current={page === id ? "page" : undefined}
                  key={id}
                >
                  {title}
                </a>
              ))}
              <a className="mobile-download" href="/unduh">
                {t("Unduh", "Download")}
              </a>
            </nav>
            <div className="actions">
              <button
                className="preference language"
                aria-label={t(
                  "Ganti ke bahasa Inggris",
                  "Switch to Indonesian",
                )}
                title={t("English", "Bahasa Indonesia")}
                onClick={() => {
                  save("language", t("en", "id"));
                  setEn(!en);
                }}
              >
                {t("EN", "ID")}
              </button>
              <button
                className="preference theme"
                aria-label={
                  dark
                    ? t("Mode terang", "Light mode")
                    : t("Mode gelap", "Dark mode")
                }
                onClick={() => {
                  save("theme", dark ? "light" : "dark");
                  setDark(!dark);
                }}
              >
                {dark ? <Sun size={19} /> : <Moon size={19} />}
              </button>
              {login && (
                <a href={login}>
                  {t("Masuk", "Sign in")} <ArrowUpRight size={16} />
                </a>
              )}
              <a className="button small" href="/unduh">
                <Download size={17} />{" "}
                {version
                  ? t("Unduh", "Download")
                  : t("Info rilis", "Release info")}
              </a>
              <button
                className="menu"
                aria-label={t("Menu navigasi", "Navigation menu")}
                aria-expanded={open}
                onClick={() => toggle(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
      </div>
      <main className="wrap">
        {page === "beranda" && (
          <>
            <div className="intro">
              <a className="pill" href="/pembaruan">
                <i />{" "}
                {version
                  ? t(
                      `Versi ${version} tersedia`,
                      `Version ${version} available`,
                    )
                  : t(
                      "Rilis publik sedang disiapkan",
                      "Public release coming soon",
                    )}{" "}
                <ChevronRight size={15} />
              </a>
              <h1>
                {t("Atur harimu,", "Plan your day,")}
                <br />
                <span>{t("raih mimpimu.", "chase your dreams.")}</span>
              </h1>
              <p>
                {t(
                  "Kelola tugas, catatan, kebiasaan, dan keuangan dalam satu aplikasi desktop yang bisa kamu gunakan offline.",
                  "Manage tasks, notes, habits and finances in one desktop app that works offline.",
                )}
              </p>
              <div className="buttons">
                <Installer />
                <a className="button secondary" href={login}>
                  {t("Buka Web App", "Open Web App")} <ArrowUpRight size={18} />
                </a>
              </div>
              <small>
                {t("Windows 64-bit", "64-bit Windows")} ·{" "}
                {version && size + " · "}
                {t("Desktop tanpa akun", "No account needed on desktop")}
              </small>
            </div>
            <a className="frame showcase" href="/pratinjau">
              <img
                src={dashboard}
                alt={t(
                  "Lihat pratinjau Dream Dashboard",
                  "Preview Dream Dashboard",
                )}
              />
            </a>
          </>
        )}
        {page === "pratinjau" && (
          <section
            id="pratinjau"
            aria-label={t("Pratinjau aplikasi", "App preview")}
          >
            <h1>{t("Pratinjau aplikasi", "App preview")}</h1>
            <div className="tabs">
              {(Object.keys(views) as (keyof typeof views)[]).map((v) => (
                <button
                  key={
                    en
                      ? {
                          Dashboard: "Dashboard",
                          "Mode terang": "Light mode",
                          Kalender: "Calendar",
                          Keuangan: "Finances",
                          Kebiasaan: "Habits",
                        }[v]
                      : v
                  }
                  aria-pressed={v === view}
                  onClick={() => select(v)}
                >
                  {en
                    ? {
                        Dashboard: "Dashboard",
                        "Mode terang": "Light mode",
                        Kalender: "Calendar",
                        Keuangan: "Finances",
                        Kebiasaan: "Habits",
                      }[v]
                    : v}
                </button>
              ))}
            </div>
            <div className="frame">
              <img
                src={views[view]}
                width="1366"
                height="976"
                alt={t(
                  "Pratinjau " + view + " dengan data contoh",
                  "Dream Dashboard preview with sample data",
                )}
              />
            </div>
          </section>
        )}
        {page === "fitur" && (
          <section id="fitur">
            <b>{t("Fitur", "Features")}</b>
            <h1>
              {t("Satu tempat untuk keseharianmu", "Your day in one place")}
            </h1>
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
        )}
        {page === "unduh" && (
          <section id="unduh">
            <b>Windows x64 {version && " · " + size + " · v" + version}</b>
            <h1>
              {version
                ? t("Unduh Dream Dashboard", "Download Dream Dashboard")
                : t(
                    "Installer publik belum tersedia",
                    "The installer is not available yet",
                  )}
            </h1>
            <Installer />
            <p>
              {version
                ? t(
                    "Periksa SHA-256 sebelum menginstal. Installer v2.0.0 belum ditandatangani secara digital. Windows dapat menampilkan peringatan penerbit tidak dikenal.",
                    "Check the SHA-256 hash before installing. The v2.0.0 installer is unsigned. Windows may show an unknown publisher warning.",
                  )
                : t(
                    "Saat tersedia, installer dan checksum akan diterbitkan di GitHub Releases.",
                    "The installer and checksum will be published on GitHub Releases when available.",
                  )}
            </p>
            {version && (
              <details>
                <summary>
                  {t(
                    "Periksa berkas dengan SHA-256",
                    "Verify the file with SHA-256",
                  )}{" "}
                  <ChevronDown />
                </summary>
                <p>
                  {t(
                    "Bandingkan hasil Get-FileHash di PowerShell dengan nilai berikut sebelum instalasi.",
                    "Before installing, compare the output of Get-FileHash in PowerShell with the value below.",
                  )}
                </p>
                <code>{hash}</code>
                <a href={checksum}>
                  {t("Unduh checksum", "Download checksum")}
                </a>
              </details>
            )}
          </section>
        )}
        {page === "panduan" && (
          <section id="panduan">
            <b>{t("Panduan", "Guide")}</b>
            <h1>
              {t("Mulai dalam tiga langkah", "Get started in three steps")}
            </h1>
            <ol>
              <li>
                {t(
                  "Unduh installer .exe untuk Windows 64-bit dan periksa berkasnya.",
                  "Download the .exe installer for 64-bit Windows and verify the file.",
                )}
              </li>
              <li>
                {t(
                  "Jalankan installer dan ikuti petunjuknya. Koneksi internet mungkin diperlukan untuk memasang Microsoft Edge WebView2.",
                  "Run the installer and follow the instructions. You may need an internet connection to install Microsoft Edge WebView2.",
                )}
              </li>
              <li>
                {t(
                  "Pada pemakaian pertama, isi nama panggilan, pilih lokasi data dan cadangan, lalu klik",
                  "The first time you open the app, enter a nickname, choose where to store your data and backups, then click",
                )}{" "}
                <strong>
                  {t("Mulai tanpa akun", "Start without an account")}
                </strong>
                {t(
                  ". Profil baru dimulai kosong.",
                  ". Your new profile starts empty.",
                )}
              </li>
            </ol>
          </section>
        )}
        {page === "pembaruan" && (
          <section id="pembaruan">
            <b>{t("Pembaruan", "Updates")}</b>
            <h1>{t("Riwayat versi desktop", "Desktop release history")}</h1>
            {version && (
              <p>
                <strong>v2.0.0</strong>　
                {t(
                  "Profil lokal kosong, pilihan drive saat pertama dibuka, dan panduan privasi.",
                  "Start with an empty local profile, choose a drive on first launch and review the privacy guide.",
                )}
              </p>
            )}
            <p>
              <strong>v1.9.0</strong>　
              {t(
                "Peningkatan kinerja dan stabilitas aplikasi.",
                "Improved performance and stability.",
              )}
            </p>
            <p>
              <strong>v1.8.0</strong>　
              {t(
                "Pencadangan data dan persiapan sinkronisasi.",
                "Data backups and preparation for sync.",
              )}
            </p>
            <p>
              <strong>v1.7.0</strong>　
              {t(
                "Pengaturan widget dan analitik dashboard.",
                "Widget settings and dashboard analytics.",
              )}
            </p>
          </section>
        )}
        {page === "faq" && (
          <section id="faq">
            <b>FAQ</b>
            <h1>{t("Pertanyaan umum", "Frequently asked questions")}</h1>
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
        )}
        {page === "privasi" && (
          <section id="privasi">
            <h1>{t("Lisensi dan privasi", "License and privacy")}</h1>
            <p>
              {t(
                "Web App menggunakan Supabase untuk autentikasi dan penyimpanan dashboard terenkripsi. Simpan frasa sandi cloud secara aman. Desktop v2.0.0 tetap berjalan lokal.",
                "The web app uses Supabase for authentication and encrypted dashboard storage. Keep your cloud passphrase safe. Desktop v2.0.0 runs locally.",
              )}
            </p>
            <p>
              {t(
                "Nice Dream Production mengizinkan penggunaan pribadi dan bisnis secara gratis. Kode sumber aplikasi desktop tetap privat. Baca lisensi dan pemberitahuan privasi di installer atau Pengaturan aplikasi. Hubungi",
                "Nice Dream Production offers free personal and business use. The desktop source code is private. Read the license and privacy notice in the installer or app settings. Contact",
              )}{" "}
              <a href="mailto:instanteen117@gmail.com">
                instanteen117@gmail.com
              </a>{" "}
              {t(
                "untuk pertanyaan privasi. Jangan kirim PIN atau cadangan pribadi.",
                "for privacy questions. Never send your PIN or personal backups.",
              )}
            </p>
            <p>
              {t(
                "Halaman unduhan ini tidak menggunakan cookie pelacak atau analitik. Server yang melayani unduhan dapat mencatat alamat IP dan waktu akses. Data dashboard edisi lokal tersimpan lokal dan tidak diunggah oleh situs ini.",
                "This download page does not use tracking or analytics cookies. Download servers may log IP addresses and access times. Local dashboard data stays on your device and is never uploaded by this site.",
              )}
            </p>
          </section>
        )}
      </main>
      <footer className="wrap">
        <Brand />
        <a href="/privasi">{t("Privasi", "Privacy")}</a>
        <a href="/pembaruan">{t("Pembaruan", "Updates")}</a>
        <a href="#atas">{t("Kembali ke atas ↑", "Back to top \u2191")}</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

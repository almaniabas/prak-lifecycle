import { useCallback, useEffect, useState } from "react";
import "./App.css";

import PendaftaranMahasiswa from "./components/pendaftaranmahasiswa";
import PengajuanSurat from "./components/pengajuansurat";
import PengajuanBeasiswa from "./components/pengajuanbeasiswa";
import PengajuanCuti from "./components/pengajuancuti";

function App() {
  const [menu, setMenu] = useState("dashboard");
  const [logs, setLogs] = useState([]);
  const [dataPengajuan, setDataPengajuan] = useState([]);
  const [notification, setNotification] = useState("");

  // Mencatat aktivitas lifecycle
  const addLog = useCallback((message) => {
    const waktu = new Date().toLocaleTimeString();
    setLogs((previous) =>
      [
        {
          id: Date.now() + Math.random(),
          waktu,
          message,
        },
        ...previous,
      ].slice(0, 10)
    );
    console.log(message);
  }, []);

  // Effect untuk notifikasi dan cleanup timer
  useEffect(() => {
    if (!notification) return;

    const timerId = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => {
      clearTimeout(timerId);
    };
  }, [notification]);

  // Menyimpan data pengajuan sementara
  function handleSave(judul, detail) {
    setDataPengajuan((previous) => [
      ...previous,
      {
        id: Date.now() + Math.random(),
        judul,
        detail,
      },
    ]);
    setNotification(`${judul} berhasil dikirim!`);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Campus Service</h1>
        <p>Sistem Layanan Administrasi Mahasiswa</p>
      </header>

      <div className="layout">
        {/* MENU NAVIGASI */}
        <aside className="sidebar">
          <h3>Menu Utama</h3>
          <button
            type="button"
            className={menu === "dashboard" ? "active" : ""}
            onClick={() => setMenu("dashboard")}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={menu === "pendaftaran" ? "active" : ""}
            onClick={() => setMenu("pendaftaran")}
          >
            Pendaftaran Mahasiswa
          </button>
          <button
            type="button"
            className={menu === "surat" ? "active" : ""}
            onClick={() => setMenu("surat")}
          >
            Pengajuan Surat
          </button>
          <button
            type="button"
            className={menu === "beasiswa" ? "active" : ""}
            onClick={() => setMenu("beasiswa")}
          >
            Pengajuan Beasiswa
          </button>
          <button
            type="button"
            className={menu === "cuti" ? "active" : ""}
            onClick={() => setMenu("cuti")}
          >
            Pengajuan Cuti
          </button>
        </aside>

        {/* KONTEN UTAMA */}
        <main className="content">
          {notification && <div className="notification">{notification}</div>}

          {/* DASHBOARD */}
          {menu === "dashboard" && (
            <section className="form-card">
              <h2>Dashboard</h2>
              <p>Selamat datang di Campus Service.</p>

              <div className="summary">
                <h3>{dataPengajuan.length}</h3>
                <p>Total pengajuan berhasil dikirim</p>
              </div>

              <h3>Riwayat Pengajuan</h3>
              {dataPengajuan.length === 0 ? (
                <p>Belum ada pengajuan.</p>
              ) : (
                dataPengajuan.map((item) => (
                  <div className="history" key={item.id}>
                    <strong>{item.judul}</strong>
                    <p>{item.detail}</p>
                  </div>
                ))
              )}
            </section>
          )}

          {/* FORM PENDAFTARAN */}
          {menu === "pendaftaran" && (
            <PendaftaranMahasiswa onLifecycle={addLog} onSave={handleSave} />
          )}

          {/* FORM SURAT */}
          {menu === "surat" && (
            <PengajuanSurat onLifecycle={addLog} onSave={handleSave} />
          )}

          {/* FORM BEASISWA */}
          {menu === "beasiswa" && (
            <PengajuanBeasiswa onLifecycle={addLog} onSave={handleSave} />
          )}

          {/* FORM CUTI */}
          {menu === "cuti" && (
            <PengajuanCuti onLifecycle={addLog} onSave={handleSave} />
          )}

          {/* MONITORING LIFECYCLE */}
          <section className="monitor">
            <h3>Monitoring Component Lifecycle</h3>
            <p>Aktivitas komponen yang terakhir terjadi:</p>
            {logs.length === 0 ? (
              <p>Belum ada aktivitas.</p>
            ) : (
              logs.map((log) => (
                <div className="log" key={log.id}>
                  <span>{log.waktu}</span>
                  <p>{log.message}</p>
                </div>
              ))
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
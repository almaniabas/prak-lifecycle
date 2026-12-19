import { useEffect, useRef, useState } from "react";

function PendaftaranMahasiswa({ onLifecycle, onSave }) {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [email, setEmail] = useState("");
  const [prodi, setProdi] = useState("");

  const firstRender = useRef(true);

  // MOUNTING dan UNMOUNTING
  useEffect(() => {
    onLifecycle("Mounting: Form Pendaftaran ditampilkan");

    return () => {
      onLifecycle("Unmounting: Form Pendaftaran dilepas");
    };
  }, [onLifecycle]);

  // UPDATING
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    onLifecycle("Updating: Data Pendaftaran berubah");
  }, [nama, nim, email, prodi, onLifecycle]);

  function handleSubmit(event) {
    event.preventDefault();

    onSave("Pendaftaran Mahasiswa", `Nama: ${nama} | NIM: ${nim}`);

    setNama("");
    setNim("");
    setEmail("");
    setProdi("");
  }

  return (
    <section className="form-card">
      <h2>Form Pendaftaran Mahasiswa</h2>
      <p>Silakan masukkan data mahasiswa baru.</p>

      <form onSubmit={handleSubmit}>
        <label>Nama Mahasiswa</label>
        <input
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Masukkan nama"
          required
        />

        <label>NIM</label>
        <input
          type="text"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Masukkan email"
          required
        />

        <label>Program Studi</label>
        <select
          value={prodi}
          onChange={(e) => setProdi(e.target.value)}
          required
        >
          <option value="">Pilih Program Studi</option>
          <option value="Informatika">Informatika</option>
          <option value="Sistem Informasi">Sistem Informasi</option>
          <option value="Manajemen">Manajemen</option>
        </select>

        <button type="submit">Daftarkan Mahasiswa</button>
      </form>
    </section>
  );
}

export default PendaftaranMahasiswa;
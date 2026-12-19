import { useEffect, useRef, useState } from "react";

function PengajuanSurat({ onLifecycle, onSave }) {
  const [nim, setNim] = useState("");
  const [jenis, setJenis] = useState("");
  const [keperluan, setKeperluan] = useState("");

  const firstRender = useRef(true);

  // MOUNTING dan UNMOUNTING
  useEffect(() => {
    onLifecycle("Mounting: Form Pengajuan Surat ditampilkan");

    return () => {
      onLifecycle("Unmounting: Form Pengajuan Surat dilepas");
    };
  }, [onLifecycle]);

  // UPDATING
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    onLifecycle("Updating: Data Pengajuan Surat berubah");
  }, [nim, jenis, keperluan, onLifecycle]);

  function handleSubmit(event) {
    event.preventDefault();

    onSave("Pengajuan Surat", `NIM: ${nim} | Jenis: ${jenis}`);

    setNim("");
    setJenis("");
    setKeperluan("");
  }

  return (
    <section className="form-card">
      <h2>Form Pengajuan Surat</h2>
      <p>Ajukan surat administrasi mahasiswa.</p>

      <form onSubmit={handleSubmit}>
        <label>NIM</label>
        <input
          type="text"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label>Jenis Surat</label>
        <select
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
          required
        >
          <option value="">Pilih Jenis Surat</option>
          <option value="Surat Aktif Kuliah">Surat Aktif Kuliah</option>
          <option value="Surat Keterangan Mahasiswa">
            Surat Keterangan Mahasiswa
          </option>
          <option value="Surat Pengantar Magang">Surat Pengantar Magang</option>
        </select>

        <label>Keperluan</label>
        <textarea
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          placeholder="Jelaskan keperluan surat"
          required
        />

        <button type="submit">Kirim Pengajuan Surat</button>
      </form>
    </section>
  );
}

export default PengajuanSurat;
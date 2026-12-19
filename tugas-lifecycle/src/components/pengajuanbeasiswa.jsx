import { useEffect, useRef, useState } from "react";

function PengajuanBeasiswa({ onLifecycle, onSave }) {
  const [nim, setNim] = useState("");
  const [jenis, setJenis] = useState("");
  const [alasan, setAlasan] = useState("");

  const firstRender = useRef(true);

  // MOUNTING dan UNMOUNTING
  useEffect(() => {
    onLifecycle("Mounting: Form Beasiswa ditampilkan");

    return () => {
      onLifecycle("Unmounting: Form Beasiswa dilepas");
    };
  }, [onLifecycle]);

  // UPDATING
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    onLifecycle("Updating: Data Form Beasiswa berubah");
  }, [nim, jenis, alasan, onLifecycle]);

  function handleSubmit(event) {
    event.preventDefault();

    onSave("Pengajuan Beasiswa", `NIM: ${nim} | Jenis: ${jenis}`);

    setNim("");
    setJenis("");
    setAlasan("");
  }

  return (
    <section className="form-card">
      <h2>Form Pengajuan Beasiswa</h2>
      <p>Lengkapi informasi pengajuan beasiswa.</p>

      <form onSubmit={handleSubmit}>
        <label>NIM</label>
        <input
          type="text"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label>Jenis Beasiswa</label>
        <select
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
          required
        >
          <option value="">Pilih Beasiswa</option>
          <option value="Beasiswa Prestasi">Beasiswa Prestasi</option>
          <option value="Beasiswa KIP">Beasiswa KIP</option>
          <option value="Beasiswa Bantuan Pendidikan">
            Beasiswa Bantuan Pendidikan
          </option>
        </select>

        <label>Alasan Pengajuan</label>
        <textarea
          value={alasan}
          onChange={(e) => setAlasan(e.target.value)}
          placeholder="Tuliskan alasan pengajuan"
          required
        />

        <button type="submit">Kirim Pengajuan Beasiswa</button>
      </form>
    </section>
  );
}

export default PengajuanBeasiswa;
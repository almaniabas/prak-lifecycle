import { useEffect, useRef, useState } from "react";

function PengajuanCuti({ onLifecycle, onSave }) {
  const [nim, setNim] = useState("");
  const [semester, setSemester] = useState("");
  const [alasan, setAlasan] = useState("");

  const firstRender = useRef(true);

  // MOUNTING dan UNMOUNTING
  useEffect(() => {
    onLifecycle("Mounting: Form Pengajuan Cuti ditampilkan");

    return () => {
      onLifecycle("Unmounting: Form Pengajuan Cuti dilepas");
    };
  }, [onLifecycle]);

  // UPDATING
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    onLifecycle("Updating: Data Pengajuan Cuti berubah");
  }, [nim, semester, alasan, onLifecycle]);

  function handleSubmit(event) {
    event.preventDefault();

    onSave(
      "Pengajuan Cuti",
      `NIM: ${nim} | Semester: ${semester} | Alasan: ${alasan}`
    );

    setNim("");
    setSemester("");
    setAlasan("");
  }

  return (
    <section className="form-card">
      <h2>Form Pengajuan Cuti</h2>
      <p>Lengkapi formulir berikut untuk mengajukan cuti akademik.</p>

      <form onSubmit={handleSubmit}>
        <label>NIM</label>
        <input
          type="text"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label>Semester</label>
        <select
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          required
        >
          <option value="">Pilih Semester</option>
          <option value="Semester 1">Semester 1</option>
          <option value="Semester 2">Semester 2</option>
          <option value="Semester 3">Semester 3</option>
          <option value="Semester 4">Semester 4</option>
          <option value="Semester 5">Semester 5</option>
          <option value="Semester 6">Semester 6</option>
          <option value="Semester 7">Semester 7</option>
          <option value="Semester 8">Semester 8</option>
        </select>

        <label>Alasan Cuti</label>
        <textarea
          value={alasan}
          onChange={(e) => setAlasan(e.target.value)}
          placeholder="Jelaskan alasan pengajuan cuti"
          required
        />

        <button type="submit">Kirim Pengajuan Cuti</button>
      </form>
    </section>
  );
}

export default PengajuanCuti;
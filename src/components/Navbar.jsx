import { useMail } from "../context/MailContext";

export default function Navbar() {
  const { role, setRole } = useMail();

  return (
    <div className="navbar glass">
      <h2>Sistem Informasi Pelayanan Arsip & Surat</h2>

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option>Admin</option>
        <option>Kepala Sekolah</option>
        <option>Guru</option>
      </select>
    </div>
  );
}
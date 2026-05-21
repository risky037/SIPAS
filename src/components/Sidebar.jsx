import {
  FaHome,
  FaInbox,
  FaPaperPlane,
  FaFolderOpen
} from "react-icons/fa";

export default function Sidebar({ setPage }) {
  return (
    <div className="sidebar glass">
      <h1 className="logo">SIPAS</h1>

      <button onClick={() => setPage("dashboard")}>
        <FaHome /> Dashboard
      </button>

      <button onClick={() => setPage("masuk")}>
        <FaInbox /> Surat Masuk
      </button>

      <button onClick={() => setPage("keluar")}>
        <FaPaperPlane /> Surat Keluar
      </button>

      <button onClick={() => setPage("disposisi")}>
        <FaInbox /> Disposisi
      </button>

      <button onClick={() => setPage("arsip")}>
        <FaFolderOpen /> Arsip
      </button>
    </div>
  );
}
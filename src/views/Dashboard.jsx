import { useMail } from "../context/MailContext";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const { incoming, outgoing, disposisi } = useMail();

  return (
    <div>
      <h1 className="page-title">Dashboard SIPAS</h1>

      <div className="stats-grid">
        <StatCard
          title="Surat Masuk"
          value={incoming.length}
          color="#00ffb3"
        />

        <StatCard
          title="Surat Keluar"
          value={outgoing.length}
          color="#ff00ff"
        />

        <StatCard
          title="Disposisi"
          value={disposisi.length}
          color="#ffaa00"
        />
      </div>

      <div className="glass activity">
        <h2>Aktivitas Terbaru</h2>

        {incoming.map((item) => (
          <div key={item.id} className="activity-item">
            📥 {item.perihal}
          </div>
        ))}
      </div>
    </div>
  );
}
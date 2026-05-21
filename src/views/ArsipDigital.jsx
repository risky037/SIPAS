import { useMail } from "../context/MailContext";

export default function ArsipDigital() {
  const { incoming } = useMail();

  return (
    <div>
      <h1 className="page-title">Arsip Digital</h1>

      <div className="archive-grid">
        {incoming.map((item) => (
          <div key={item.id} className="archive-card glass">
            <h3>{item.kategori}</h3>
            <p>{item.perihal}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
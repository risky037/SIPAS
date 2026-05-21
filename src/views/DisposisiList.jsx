import { useMail } from "../context/MailContext";

export default function DisposisiList() {
  const { disposisi } = useMail();

  return (
    <div>
      <h1 className="page-title">Disposisi Surat</h1>

      <div className="table glass">
        {disposisi.map((item) => (
          <div key={item.id} className="table-row">
            <span>{item.kepada}</span>
            <span>{item.instruksi}</span>
            <span>{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
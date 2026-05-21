import { useState } from "react";
import { useMail } from "../context/MailContext";

export default function SuratKeluar() {

  const { outgoing, addOutgoing } = useMail();

  const [form, setForm] = useState({
    tujuan: "",
    perihal: "",
    isi: ""
  });

  const submit = (e) => {

    e.preventDefault();

    addOutgoing({
      ...form,
      id: Date.now()
    });

    setForm({
      tujuan: "",
      perihal: "",
      isi: ""
    });
  };

  return (
    <div>

      <h1 className="page-title">
        Surat Keluar
      </h1>

      <form className="glass form" onSubmit={submit}>

        <input
          placeholder="Tujuan Surat"
          value={form.tujuan}
          onChange={(e) =>
            setForm({
              ...form,
              tujuan: e.target.value
            })
          }
        />

        <input
          placeholder="Perihal Surat"
          value={form.perihal}
          onChange={(e) =>
            setForm({
              ...form,
              perihal: e.target.value
            })
          }
        />

        <textarea
          className="textarea"
          placeholder="Isi Surat"
          value={form.isi}
          onChange={(e) =>
            setForm({
              ...form,
              isi: e.target.value
            })
          }
        />

        <button type="submit">
          Buat Surat
        </button>

      </form>

      <div className="preview glass">

        <h2>Preview Surat</h2>

        <div className="paper">

          <h1 style={{ textAlign: "center" }}>
            SURAT RESMI
          </h1>

          <br />

          <p>
            Kepada Yth:
          </p>

          <h3>{form.tujuan || "Nama Tujuan"}</h3>

          <br />

          <p>
            Perihal:
          </p>

          <h3>{form.perihal || "Perihal Surat"}</h3>

          <br />

          <p>
            {form.isi || "Isi surat akan tampil di sini..."}
          </p>

        </div>

      </div>

      <div className="glass table">

        <div className="table-header">
          <span>Tujuan</span>
          <span>Perihal</span>
        </div>

        {outgoing.map((item) => (

          <div className="table-row" key={item.id}>

            <span>{item.tujuan}</span>

            <span>{item.perihal}</span>

          </div>

        ))}

      </div>

    </div>
  );
}
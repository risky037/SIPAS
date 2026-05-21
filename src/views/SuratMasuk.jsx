import { useState } from "react";

import { useMail } from "../context/MailContext";

import Drawer from "../components/Drawer";

import FileDropzone from "../components/FileDropzone";

export default function SuratMasuk() {

  const { incoming, addIncoming } =
    useMail();

  const [openDrawer, setOpenDrawer] =
    useState(false);

  const [selectedMail, setSelectedMail] =
    useState(null);

  const [uploadedFiles, setUploadedFiles] =
    useState([]);

  const [form, setForm] = useState({
    no: "",
    pengirim: "",
    perihal: "",
    kategori: "",
    status: "Baru"
  });

  const submit = (e) => {

    e.preventDefault();

    addIncoming({
      ...form,
      files: uploadedFiles,
      id: Date.now()
    });

    setForm({
      no: "",
      pengirim: "",
      perihal: "",
      kategori: "",
      status: "Baru"
    });

    setUploadedFiles([]);
  };

  const openDetail = (mail) => {

    setSelectedMail(mail);

    setOpenDrawer(true);
  };

  return (
    <div>

      <h1 className="page-title">
        Surat Masuk
      </h1>

      <form
        className="glass form"
        onSubmit={submit}
      >

        <input
          type="text"
          placeholder="Nomor Surat"
          value={form.no}
          onChange={(e) =>
            setForm({
              ...form,
              no: e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Pengirim"
          value={form.pengirim}
          onChange={(e) =>
            setForm({
              ...form,
              pengirim: e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Perihal"
          value={form.perihal}
          onChange={(e) =>
            setForm({
              ...form,
              perihal: e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Kategori"
          value={form.kategori}
          onChange={(e) =>
            setForm({
              ...form,
              kategori: e.target.value
            })
          }
        />

        <FileDropzone
          files={uploadedFiles}
          setFiles={setUploadedFiles}
        />

        <button type="submit">
          Simpan Surat
        </button>

      </form>

      <div className="glass table">

        <div className="table-header">

          <span>No Surat</span>

          <span>Perihal</span>

          <span>Status</span>

          <span>Aksi</span>

        </div>

        {incoming.map((item) => (

          <div
            className="table-row"
            key={item.id}
          >

            <span>{item.no}</span>

            <span>{item.perihal}</span>

            <span className="status-badge">
              {item.status}
            </span>

            <button
              className="detail-btn"
              onClick={() =>
                openDetail(item)
              }
            >
              Detail
            </button>

          </div>

        ))}

      </div>

      <Drawer
        open={openDrawer}
        onClose={() =>
          setOpenDrawer(false)
        }
        title="Detail Surat"
      >

        {selectedMail && (

          <div className="drawer-card">

            <div className="drawer-detail">

              <span>No Surat</span>

              <span>
                {selectedMail.no}
              </span>

            </div>

            <div className="drawer-detail">

              <span>Pengirim</span>

              <span>
                {selectedMail.pengirim}
              </span>

            </div>

            <div className="drawer-detail">

              <span>Perihal</span>

              <span>
                {selectedMail.perihal}
              </span>

            </div>

            <div className="drawer-detail">

              <span>Kategori</span>

              <span>
                {selectedMail.kategori}
              </span>

            </div>

            <div className="drawer-detail">

              <span>Status</span>

              <span>
                {selectedMail.status}
              </span>

            </div>

            {selectedMail.files &&
              selectedMail.files.length >
                0 && (

                <div
                  style={{
                    marginTop: "20px"
                  }}
                >

                  <h3
                    style={{
                      marginBottom:
                        "15px"
                    }}
                  >
                    Lampiran File
                  </h3>

                  {selectedMail.files.map(
                    (file, index) => (

                      <div
                        className="uploaded-item"
                        key={index}
                      >

                        <div className="uploaded-left">

                          <FaFileAlt className="file-icon" />

                          <div>

                            <h4>
                              {file.name}
                            </h4>

                            <p>
                              {(
                                file.size /
                                1024
                              ).toFixed(
                                2
                              )}{" "}
                              KB
                            </p>

                          </div>

                        </div>

                      </div>

                    )
                  )}

                </div>

              )}

          </div>

        )}

      </Drawer>

    </div>
  );
}
import {
  FaPrint,
  FaSchool
} from "react-icons/fa";

export default function TemplatePreview({
  form
}) {

  const printDocument = () => {

    window.print();
  };

  return (
    <div className="preview-wrapper">

      <div className="preview-toolbar glass">

        <div>

          <h2>
            Preview Cetak A4
          </h2>

          <p>
            Format surat resmi sekolah
          </p>

        </div>

        <button
          className="print-btn"
          onClick={printDocument}
        >
          <FaPrint />
          Print Surat
        </button>

      </div>

      <div className="paper-a4">

        <div className="letter-head">

          <div className="school-logo">

            <FaSchool />

          </div>

          <div>

            <h1>
              SEKOLAH MENENGAH KEJURUAN
            </h1>

            <h2>
              SISTEM INFORMASI SIPAS
            </h2>

            <p>
              Jl. Pendidikan No. 01
            </p>

          </div>

        </div>

        <div className="letter-line"></div>

        <div className="letter-number">

          <p>
            Nomor:
            {" "}
            {form.no || "001/SMK/V/2026"}
          </p>

          <p>
            Tanggal:
            {" "}
            {new Date().toLocaleDateString()}
          </p>

        </div>

        <div className="letter-body">

          <p>
            Kepada Yth:
          </p>

          <h3>
            {form.tujuan || "Nama Tujuan"}
          </h3>

          <br />

          <p>
            Perihal:
          </p>

          <h3>
            {form.perihal || "Perihal Surat"}
          </h3>

          <br />

          <p className="letter-content">

            {form.isi ||
              "Isi surat resmi akan tampil di sini secara realtime."}

          </p>

        </div>

        <div className="signature-area">

          <div className="signature-box">

            <p>
              Kepala Sekolah
            </p>

            <div className="signature-space"></div>

            <h4>
              Drs. Kepala Sekolah
            </h4>

          </div>

        </div>

      </div>

    </div>
  );
}
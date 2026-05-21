import { useRef, useState } from "react";
import { FaCloudUploadAlt, FaFileAlt, FaTrash } from "react-icons/fa";

export default function FileDropzone({ onFileSelect }) {

  const inputRef = useRef();

  const [dragging, setDragging] = useState(false);

  const [files, setFiles] = useState([]);

  const handleFiles = (selectedFiles) => {

    const fileArray = Array.from(selectedFiles);

    setFiles(fileArray);

    onFileSelect(fileArray);
  };

  const handleDrop = (e) => {

    e.preventDefault();

    setDragging(false);

    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index) => {

    const updated = [...files];

    updated.splice(index, 1);

    setFiles(updated);

    onFileSelect(updated);
  };

  return (
    <div className="dropzone-wrapper">

      <div
        className={`dropzone ${dragging ? "dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >

        <FaCloudUploadAlt className="dropzone-icon" />

        <h3>
          Drag & Drop File Surat
        </h3>

        <p>
          atau klik untuk upload file
        </p>

        <input
          ref={inputRef}
          type="file"
          hidden
          multiple
          onChange={(e) =>
            handleFiles(e.target.files)
          }
        />

      </div>

      {files.length > 0 && (

        <div className="uploaded-files glass">

          <h3>
            File Terupload
          </h3>

          {files.map((file, index) => (

            <div
              className="uploaded-item"
              key={index}
            >

              <div className="uploaded-left">

                <FaFileAlt className="file-icon" />

                <div>
                  <h4>{file.name}</h4>

                  <p>
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>

              </div>

              <button
                className="delete-file"
                onClick={() => removeFile(index)}
              >
                <FaTrash />
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}
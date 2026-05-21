import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";

export default function Drawer({
  open,
  onClose,
  title,
  children,
  position = "right"
}) {

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <>
      <div
        className={`drawer-overlay ${open ? "show" : ""}`}
        onClick={onClose}
      />

      <div
        className={`drawer ${position} ${open ? "open" : ""}`}
      >
        <div className="drawer-header">
          <div>
            <h2>{title}</h2>
            <p>Detail informasi surat</p>
          </div>

          <button className="drawer-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="drawer-body">
          {children}
        </div>
      </div>
    </>
  );
}
import { useRef } from "react";

const DropZone = ({
  onFileSelect,
  uploading,
}) => {
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();

    if (uploading) return;

    const file = e.dataTransfer.files[0];

    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      className="border rounded-4 bg-light p-5 text-center"
      style={{
        borderStyle: "dashed",
        cursor: "pointer",
        minHeight: 260,
      }}
      onDragOver={(e) =>
        e.preventDefault()
      }
      onDrop={handleDrop}
      onClick={() =>
        inputRef.current.click()
      }
    >
      <input
        hidden
        ref={inputRef}
        type="file"
        accept=".pdf,.txt"
        onChange={(e) =>
          onFileSelect(
            e.target.files[0]
          )
        }
      />

      <i className="bi bi-cloud-arrow-up display-2 text-primary"></i>

      <h4 className="mt-3">
        Drag & Drop
      </h4>

      <p className="text-muted">
        PDF, TXT
      </p>

      <button
        className="btn btn-primary"
        disabled={uploading}
      >
        Browse File
      </button>
    </div>
  );
};

export default DropZone;
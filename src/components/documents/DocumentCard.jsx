import { format } from "date-fns";

const DocumentCard = ({
  document,
  onOpen,
  onDelete,
}) => {
  return (
<div className="col-lg-4 col-md-6 document-card">      <div className="card shadow-sm h-100 border-0">

        <div className="card-body">

          <div className="d-flex justify-content-between">

            <i className="bi bi-file-earmark-pdf-fill display-6 text-danger"></i>

            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(document)}
            >
              <i className="bi bi-trash"></i>
            </button>

          </div>

          <h5 className="mt-3 text-truncate">
            {document.filename}
          </h5>

          <small className="text-muted d-block">
            {document.mimeType}
          </small>

          <p className="mt-2 mb-1">
            Chunks : {document.chunks}
          </p>

          <small className="text-muted">
            {format(
              new Date(document.createdAt),
              "dd MMM yyyy"
            )}
          </small>

        </div>

        <div className="card-footer bg-white border-0">

          <button
            className="btn btn-primary w-100"
            onClick={() => onOpen(document)}
          >
            <i className="bi bi-chat-dots me-2"></i>

            Open Chat
          </button>

        </div>

      </div>
    </div>
  );
};

export default DocumentCard;
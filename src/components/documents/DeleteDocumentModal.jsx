const DeleteDocumentModal = ({
    document,
    onDelete,
  }) => {
    if (!document) return null;
  
    return (
      <div
        className="modal fade"
        id="deleteDocumentModal"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
  
            <div className="modal-header">
  
              <h5 className="modal-title">
                Delete Document
              </h5>
  
              <button
                className="btn-close"
                data-bs-dismiss="modal"
              />
  
            </div>
  
            <div className="modal-body">
  
              <p>
                Are you sure you want to delete
              </p>
  
              <strong>
                {document.filename}
              </strong>
  
            </div>
  
            <div className="modal-footer">
  
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
  
              <button
                className="btn btn-danger"
                onClick={() =>
                  onDelete(document._id)
                }
                data-bs-dismiss="modal"
              >
                Delete
              </button>
  
            </div>
  
          </div>
        </div>
      </div>
    );
  };
  
  export default DeleteDocumentModal;
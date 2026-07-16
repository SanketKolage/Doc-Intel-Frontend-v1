const EmptyDocuments = () => {
    return (
      <div className="card border-0 shadow-sm">
  
        <div className="card-body text-center py-5">
  
          <i className="bi bi-folder2-open display-1 text-secondary"></i>
  
          <h3 className="mt-4">
            No Documents Yet
          </h3>
  
          <p className="text-muted">
            Upload your first PDF to
            start chatting with AI.
          </p>
  
        </div>
  
      </div>
    );
  };
  
  export default EmptyDocuments;
const SourcePanel = ({ chunks = [] }) => {
    if (!chunks.length) return null;
  
    return (
      <div className="card border-0 shadow-sm mt-3">
        <div className="card-header bg-white">
          <strong>
            Sources ({chunks.length})
          </strong>
        </div>
  
        <div
          className="list-group list-group-flush"
          style={{
            maxHeight: 350,
            overflowY: "auto",
          }}
        >
          {chunks.map((chunk, index) => (
            <div
              key={index}
              className="list-group-item"
            >
              <div className="fw-semibold">
                {chunk.source ||
                  "Unknown Document"}
              </div>
  
              <small className="text-muted">
                {chunk.pageContent?.slice(
                  0,
                  250
                )}
                ...
              </small>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default SourcePanel;
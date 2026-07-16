import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import UploadBox from "../../components/documents/UploadBox";
import DocumentList from "../../components/documents/DocumentList";
import DeleteDocumentModal from "../../components/documents/DeleteDocumentModal";
import SearchBar from "../../components/documents/SearchBar";
import { deleteDocument } from "../../store/actions/documentActions";

const Documents = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const [search,setSearch]=useState("");
  const [selectedDocument, setSelectedDocument] =
    useState(null);

  const openChat = (document) => {
    navigate("/chat", {
      state: {
        document,
      },
    });
  };

  const handleDelete = (id) => {
    dispatch(deleteDocument(id));

    setSelectedDocument(null);
  };

  return (
    <div className="container-fluid py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2 className="fw-bold">
            Documents
          </h2>

          <p className="text-muted">
            Upload and manage your AI documents.
          </p>

        </div>

      </div>

      <div className="row">

        <div className="col-lg-4 mb-4">

          <UploadBox />

        </div>

        <div className="col-lg-8">
        <SearchBar
            onSearch={setSearch}
        />
        <DocumentList
            search={search}
            onOpen={openChat}
            onDelete={(doc)=>setSelectedDocument(doc)}
        />

        </div>

      </div>

      <DeleteDocumentModal
        document={selectedDocument}
        onDelete={handleDelete}
      />

    </div>
  );
};

export default Documents;
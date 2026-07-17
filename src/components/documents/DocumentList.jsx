import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { animateCards } from "../../utils/animation";
import { fetchDocuments } from "../../store/actions/documentActions";
import SkeletonCard from "../ui/SkeletonCard";
import DocumentCard from "./DocumentCard";
import EmptyDocuments from "./EmptyDocuments";

const DocumentList = ({
  onOpen,
  onDelete,
  search,
}) => {
  const dispatch = useDispatch();

  const { documents, loading } = useSelector(
    (state) => state.documents
  );
  useEffect(() => {
    if (documents.length) {
      animateCards();
    }
  }, [documents]);

  useEffect(() => {
    dispatch(fetchDocuments());
  }, [dispatch]);

  const filteredDocuments = documents.filter((doc) =>
    doc.filename
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="row g-4">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!filteredDocuments.length) {
    return <EmptyDocuments />;
  }

  return (
    <div className="row g-4">
      {filteredDocuments.map((doc) => (
        <DocumentCard
        key={doc._id}
        document={doc}
        onOpen={onOpen}
        onDelete={onDelete}
    />
      ))}
    </div>
  );
};

export default DocumentList;
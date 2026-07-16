import { useDispatch, useSelector } from "react-redux";

import {
  uploadDocument,
} from "../../store/actions/documentActions";

import DropZone from "./DropZone";

const UploadBox = () => {
  const dispatch = useDispatch();

  const {
    uploading,
    uploadProgress,
  } = useSelector(
    (state) => state.documents
  );

  const upload = (file) => {
    if (!file) return;

    dispatch(uploadDocument(file));
  };

  return (
    <div className="card shadow-sm border-0">

      <div className="card-body">

        <DropZone
          onFileSelect={upload}
          uploading={uploading}
        />

        {uploading && (
          <>
            <div className="progress mt-4">

              <div
                className="progress-bar progress-bar-striped progress-bar-animated"
                style={{
                  width: `${uploadProgress}%`,
                }}
              >
                {uploadProgress}%
              </div>

            </div>
          </>
        )}

      </div>

    </div>
  );
};

export default UploadBox;
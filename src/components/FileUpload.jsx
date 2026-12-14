// Reusable file picker: a drop zone plus a card for the chosen file.
// The parent owns the state and passes it down as props.
function FileUpload({ file, onSelect, onRemove }) {
  return (
    <div className="stack">
      <label className="well dropzone">
        {/* The invisible input covers the box, so click and drag & drop both work */}
        <input type="file" accept=".pdf,.txt,image/*" onChange={onSelect} aria-label="Choose study material file" />
        <span className="circle lg"><span className="icon text-green" style={{ fontSize: 36 }}>cloud_upload</span></span>
        <h3 className="h3">Drag &amp; drop lecture notes or slides</h3>
        <p className="muted">PrepWise turns PDF chapters, text notes and photos of handwritten pages into practice MCQs.</p>
        <span className="chip text-green"><span className="icon">folder_open</span> Browse Local Files</span>
        <span className="muted small">PDF · PNG / JPG / WEBP · TXT — max 15MB</span>
      </label>

      {file && (
        <div className="card row between">
          <div className="row">
            <span className="circle"><span className="icon text-indigo">description</span></span>
            <div>
              <strong>{file.name}</strong> <span className="chip flat bg-mint">Ready</span>
              <p className="muted small">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
          <button className="icon-btn" onClick={onRemove} aria-label="Remove uploaded file">
            <span className="icon">close</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default FileUpload;

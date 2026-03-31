import React, { useState } from "react";
import { uploadPDF } from "../services/api";

const FileUpload = ({ refresh }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadPDF(formData);
      setSummary(res.data.summary);
      if (refresh) refresh();
    } catch (error) {
      console.error("Error uploading PDF", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card upload-card glass-panel">
      <div className="card-header">
        <span className="icon" style={{fontSize: "1.5rem", marginRight: "8px"}}>📄</span>
        <h3>Upload PDF</h3>
      </div>
      <p className="card-subtitle">Automatically extract tasks from your documents.</p>
      
      <div className="upload-area">
        <input type="file" id="pdf-upload" accept=".pdf" onChange={handleUpload} className="hidden-input" />
        <label htmlFor="pdf-upload" className="upload-btn">
          {loading ? "✨ Extracting..." : "Choose File"}
        </label>
        {fileName && <span className="file-name">{fileName}</span>}
      </div>

      {summary && (
        <div className="summary-result">
          <h4>Extraction Summary:</h4>
          <div className="summary-content" style={{ whiteSpace: 'pre-wrap' }}>
            {summary}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
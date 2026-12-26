import { Upload } from "lucide-react";

function Header({ filename, onNewUpload }) {
  return (
    <header className="header">
      <div>
        <h1>Business Intelligence</h1>

        {filename && <p>Analyzing: {filename}</p>}
      </div>

      {onNewUpload && (
        <button type="button" onClick={onNewUpload}>
          <Upload size={18} />
          Upload New Dataset
        </button>
      )}
    </header>
  );
}

export default Header;

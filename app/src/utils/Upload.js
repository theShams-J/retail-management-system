import { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Select a file first!");

    const formData = new FormData();
    formData.append("photo", file);

    const response = await fetch("https://localhost:5001/api/upload", {
      method: "POST",
      body: formData, // IMPORTANT: no Content-Type header
    });

    const data = await response.json();
    console.log(data);
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
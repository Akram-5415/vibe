import React, { useState } from "react";
import axios from "axios";

const ProfileUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Select file");

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/upload-profile",
        formData
      );

      alert("Uploaded successfully!");

      // show uploaded image
      setImage(res.data.file.filename);

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Profile Upload</h2>

      <input type="file" onChange={handleChange} />
      <br /><br />
      <button onClick={handleUpload}>Upload</button>

      <br /><br />

      {image && (
        <img
          src={`http://localhost:5000/uploads/${image}`}
          alt="profile"
          width="120"
          height="120"
          style={{ borderRadius: "50%" }}
        />
      )}
    </div>
  );
};

export default ProfileUpload;
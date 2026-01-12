import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CloudSetup.css";

const CloudSetup = () => {
  const navigate = useNavigate();
  const [cloudProvider, setCloudProvider] = useState("google");
  const [bucketName, setBucketName] = useState("");
  const [connectionDetails, setConnectionDetails] = useState("");

  const handleSave = () => {
    const cloudData = {
      provider: cloudProvider,
      bucketName,
      connectionDetails,
    };

    localStorage.setItem("cloudData", JSON.stringify(cloudData));
    navigate("/dashboard");
  };

  return (
    <div className="cloud-bg">
      <div className="cloud-card">
        <h1 className="cloud-title">Cloud Setup</h1>

        {/* ONLY THIS TEXT IS CHANGED */}
        <label>Storage Location:</label>

        <select
          className="cloud-input"
          value={cloudProvider}
          onChange={(e) => setCloudProvider(e.target.value)}
        >
          <option value="google">Google Cloud Storage</option>
          <option value="azure">Azure Blob Storage</option>
        </select>

        <input
          className="cloud-input"
          placeholder="Bucket / Container Name"
          value={bucketName}
          onChange={(e) => setBucketName(e.target.value)}
        />

        <input
          className="cloud-input"
          placeholder="Connection Details"
          value={connectionDetails}
          onChange={(e) => setConnectionDetails(e.target.value)}
        />

        <button className="cloud-btn" onClick={handleSave}>
          Save & Continue
        </button>
      </div>
    </div>
  );
};

export default CloudSetup;

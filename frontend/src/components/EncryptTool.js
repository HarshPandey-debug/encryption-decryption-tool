import React, { useState } from "react";

const EncryptTool = () => {
  const [text, setText] = useState(""); // User input text
  const [encryptedText, setEncryptedText] = useState(""); // Encrypted output text
  const [decryptedText, setDecryptedText] = useState(""); // Decrypted output text
  const [file, setFile] = useState(null); // File input
  const [fileResult, setFileResult] = useState(""); // Encrypted/Decrypted file result

  // Handle text encryption
  const handleTextEncryption = () => {
    let encrypted = btoa(text); // Base64 encryption
    setEncryptedText(encrypted);
    setDecryptedText(""); // Reset decrypted text
  };

  // Handle text decryption
  const handleTextDecryption = () => {
    try {
      let decrypted = atob(text); // Base64 decryption
      setDecryptedText(decrypted);
    } catch (error) {
      setDecryptedText("Invalid Base64 input");
    }
    setEncryptedText(""); // Reset encrypted text
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);
  };

  // Handle file encryption
  const handleFileEncryption = async () => {
    if (!file) return alert("Please upload a file first.");
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = btoa(reader.result); // Encrypt file content
      setFileResult(base64);
    };
    reader.readAsBinaryString(file); // Read file as binary string
  };

  // Handle file decryption
  const handleFileDecryption = () => {
    try {
      const decodedData = atob(fileResult); // Decrypt file content
      const blob = new Blob([decodedData], { type: file.type });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `decrypted-${file.name}`;
      a.click();
    } catch (error) {
      alert("Invalid encrypted data or no file uploaded.");
    }
  };

  return (
    <div className="encrypt-tool">
      <h2>Encryption and Decryption Tool</h2>
      
      {/* Text input */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to encrypt or decrypt"
      />
      <button onClick={handleTextEncryption}>Encrypt Text</button>
      <button onClick={handleTextDecryption}>Decrypt Text</button>

      {/* Display encrypted text */}
      {encryptedText && (
        <div className="result">
          <h3>Encrypted Text:</h3>
          <textarea readOnly value={encryptedText} />
        </div>
      )}

      {/* Display decrypted text */}
      {decryptedText && (
        <div className="result">
          <h3>Decrypted Text:</h3>
          <textarea readOnly value={decryptedText} />
        </div>
      )}

      {/* File upload */}
      <div>
        <h3>Encrypt/Decrypt Files</h3>
        <input type="file" onChange={handleFileUpload} />
        <button onClick={handleFileEncryption}>Encrypt File</button>
        <button onClick={handleFileDecryption}>Decrypt File</button>
      </div>

      {/* Display encrypted file result */}
      {fileResult && (
        <div className="result">
          <h3>Encrypted File Data:</h3>
          <textarea readOnly value={fileResult} />
        </div>
      )}
    </div>
  );
};

export default EncryptTool;

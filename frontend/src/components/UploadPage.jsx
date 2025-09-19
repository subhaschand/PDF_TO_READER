import React, { useState } from 'react';
import axios from 'axios';
// ADD useLocation to the import
import { useNavigate, useLocation } from 'react-router-dom';

function UploadPage() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  // --- ADD THESE TWO LINES ---
  const location = useLocation();
  const selectedVoice = location.state?.voice; // Get the voice from the previous page

  // ... (handleFileChange function remains the same)
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError(''); // Clear previous errors
    } else {
      setFile(null);
      setError('Please select a valid PDF file.');
    }
  };


  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://127.0.0.1:5000/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // --- MODIFY THIS LINE ---
      // Pass BOTH the text and the selected voice to the reader page
      navigate('/reader', { state: { text: response.data.text, voice: selectedVoice } });

    } catch (err) {
      setError('Failed to upload and process the file. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container upload-page">
      <h2>Upload Your PDF</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="file" 
          id="file-upload" 
          accept=".pdf" 
          onChange={handleFileChange} 
        />
        <label htmlFor="file-upload">
          {file ? file.name : 'Click to choose a PDF or drag it here'}
        </label>
        <button type="submit" disabled={loading || !file}>
          {loading ? 'Processing...' : 'Read Aloud'}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default UploadPage;
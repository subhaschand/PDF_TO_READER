import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './components/HomePage';
import UploadPage from './components/UploadPage';
import ReaderPage from './components/ReaderPage';
import './App.css'; // We will create this file next

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/reader" element={<ReaderPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
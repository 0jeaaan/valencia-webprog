import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to My React App!</h1>
        
        <div className="personal-info-container">
          <div className="info-card">
            <h2>Personal Information</h2>
            
            <div className="info-item">
              <label>Name:</label>
              <p>Jean Paula C. Valencia</p>
            </div>
            
            <div className="info-item">
              <label>Email:</label>
              <p>jeanpaulavalencia006@gmail.com</p>
            </div>
            
            <div className="info-item">
              <label>Location:</label>
              <p>Manila, Philippines</p>
            </div>
            
            <div className="info-item">
              <label>Phone:</label>
              <p>09510093999</p>
            </div>
            
            <div className="info-item">
              <label>Bio:</label>
              <p>I am a passionate web developer with experience in building dynamic and responsive web applications using React, JavaScript, and CSS.</p>
            </div>
            
            <div className="info-item">
              <label>Skills:</label>
              <p>React, JavaScript, CSS, Web Development</p>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
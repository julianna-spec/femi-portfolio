import React from 'react';
import myprofileImage from './Assets/my profile.jpg'; 
import './App.css';

const App = () => {
  return (
    <div className="myprofile">
      <img 
        src={myprofileImage} 
        alt="profile picture"
        className="profile-picture"
      />
      <div className="student-info">
        <h1>Adenusi Obafemi Joshua</h1>
        <p><strong>Department:</strong> Software Engineering</p>
        <p><strong>Matric Number:</strong> 24/2359</p>
        <p><strong> Gender:</strong> Male</p>
      </div>
    </div>
  );
};

export default App;

 

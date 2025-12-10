
import React from 'react';
import ProfileManager from './components/ProfileManager';


function App() {
  return (
    <div className="container mx-auto p-4 max-w-full">
      <h1 className="text-3xl font-bold text-center mb-8">Profile Management System</h1>
      <ProfileManager />
    </div>
  );
}

export default App;
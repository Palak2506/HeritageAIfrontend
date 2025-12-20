import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './AuthContext'; 
import MainChatApp from './MainChatApp.jsx'; 
import Login from './Login.jsx'; 
import Register from './Register.jsx'; 


const ProtectedRoute = ({ element: Component }) => {
    const { isLoggedIn, isLoading } = useContext(AuthContext);

   
    if (isLoading) return <div>Loading...</div>; 

    
    return isLoggedIn ? Component : <Navigate to="/login" replace />;
};



function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} /> 
      
      {/* Protected routes */}
      {/* The root path is now protected and renders the chat app */}
      <Route 
        path="/" 
        element={<ProtectedRoute element={<MainChatApp />} />} 
      />

      {/* Redirect all other unknown routes to the home/protected route */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
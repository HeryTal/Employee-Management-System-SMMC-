import './App.css';
import Sidebar from "./component/sidebar.jsx";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Employee from "./view/employee.jsx";
import Absent from "./view/Absent.jsx";
import Stat from "./view/stat.jsx";
import Entry from './view/entry.jsx';
import Sortie from './view/sortie.jsx'; // Assurez-vous que ce composant existe
import Login from './view/Login.jsx';
import Hours from './view/Hours.jsx';
import React, { useState } from 'react';

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };
    return (
        <BrowserRouter>
        {isLoggedIn ? (
          <Sidebar>
            <Routes>
              <Route path="/employee" element={<Employee />} />
              <Route path="/Absent" element={<Absent />} />
              <Route path="/stat" element={<Stat />} />
              <Route path="/entry" element={<Entry />} />
              <Route path="/sortie" element={<Sortie />} />
              <Route path="/Hours" element={<Hours />} />
            </Routes>
          </Sidebar>
        ) : (
          <Login onLogin={handleLogin} />
        )}
      </BrowserRouter>
    );
}

export default App;

import React from 'react';
import logo from './logo.svg';
import './App.css';
import AllRoutes from './AllRoutes';
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="App">
     <AllRoutes/>
    <Login/>
    </div>
  );
}

export default App;

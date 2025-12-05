// src/main.tsx

// Point d'entrée de l'application React
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Monte l'application React sur l'élément avec l'id 'root'
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
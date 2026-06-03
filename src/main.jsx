import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/courses/grade-2-math/subtraction-regrouping">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

import React from 'react';
import { BrowserRouter } from "react-router";
import { App } from "./App";
import ReactDOM from 'react-dom/client';


ReactDOM.createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
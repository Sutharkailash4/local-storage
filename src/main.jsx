import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';
import App from './App.jsx';
import { ToastContainer } from "react-toastify";

let root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(
  <>
    <App />
    <ToastContainer />
  </>
)
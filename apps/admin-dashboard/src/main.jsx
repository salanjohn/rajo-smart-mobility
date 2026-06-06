import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import './styles.css';

// React is mounted once so routing and security state can be centralized later.
createRoot(document.getElementById('root')).render(<App />);

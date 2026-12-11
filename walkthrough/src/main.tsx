import React from 'react';
import { createRoot } from 'react-dom/client';
import { HostedApp } from './HostedApp';
import './style.css';
createRoot(document.getElementById('root')!).render(<HostedApp />);

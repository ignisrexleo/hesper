import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';
import {initPrivateStore} from './private-store';

const root=createRoot(document.getElementById('root')!);
void initPrivateStore().then(()=>root.render(<App />)).catch(()=>root.render(<main className="hs-body"><h1>Hesper couldn't open saved data</h1><p>Your saved profile wasn't replaced.</p><button onClick={()=>location.reload()}>Try again</button></main>));

import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import type { Access } from './access';
import './style.css';

function Walkthrough() {
  const [access, setAccess] = useState<Access>('free');
  const [unlock, setUnlock] = useState(0);
  const [reveal, setReveal] = useState(false);
  const choose = (view: Access) => { setReveal(false); setAccess(view); };
  return <div className="hs-hosted-walkthrough">
    <div className="hs-owner-preview" role="group" aria-label="Access view">
      <span>Access view</span>
      <button type="button" aria-pressed={access === 'free'} onClick={() => choose('free')}>Adult CPR only</button>
      <button type="button" aria-pressed={access === 'full'} onClick={() => choose('full')}>All training</button>
    </div>
    <App key={unlock} access={access} unlockReveal={reveal}
      onUnlockCourse={() => { setReveal(true); setAccess('full'); setUnlock(n => n + 1); }} />
  </div>;
}

createRoot(document.getElementById('root')!).render(<Walkthrough />);

// Client-side rendered SPA. ?mode=naive|virtual|serverindex  ?spec=g5|s8|g15|g30
import React from 'react';
import { createRoot } from 'react-dom/client';
import { App, useStore, CSS } from '../../shared/ui.jsx';
import { buildIndex, opDetail } from '../../shared/process.mjs';

const qs = new URLSearchParams(location.search);
const mode = qs.get('mode') || 'naive'; const specName = qs.get('spec') || 'g5';
const listMode = mode === 'naive' ? 'naive' : 'virtual';
const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
let spec = null;
async function onSelect(id) {
  useStore.getState().setSelected(id);
  const d = spec ? opDetail(spec, useStore.getState().index, id) : await (await fetch(`/api/op/${specName}/${id}`)).json();
  useStore.getState().setDetail(d);
}
createRoot(document.getElementById('root')).render(<App listMode={listMode} onSelect={onSelect} specName={specName} />);
(async () => {
  if (mode === 'serverindex') {
    const index = await (await fetch(`/api/index/${specName}`)).json();
    useStore.getState().setIndex(index); onSelect(0);
  } else {
    spec = await (await fetch(`/specs/${specName}.json`)).json(); // download + parse full spec in browser
    useStore.getState().setIndex(buildIndex(spec)); onSelect(0);
  }
})();

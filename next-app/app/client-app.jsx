'use client';
import { useRef } from 'react';
import { App, useStore } from '../shared/ui.jsx';
export default function ClientApp({ index, detail, specName }) {
  const init = useRef(false);
  if (!init.current) { useStore.setState({ index, detail, selected: 0 }); init.current = true; }
  const onSelect = async (id) => {
    useStore.getState().setSelected(id);
    useStore.getState().setDetail(await (await fetch(`/api/op/${specName}/${id}`)).json());
  };
  return <App listMode="virtual" onSelect={onSelect} specName={specName} />;
}

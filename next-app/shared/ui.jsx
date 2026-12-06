'use client';
// UI shared verbatim by every variant. Only the list renderer and data source differ.
import React, { useEffect, useMemo, useState } from 'react';
import { FixedSizeList } from 'react-window';
import { create } from 'zustand';

export const ROW_H = 56;
export const useStore = create((set) => ({
  index: null, detail: null, selected: 0, query: '',
  setIndex: (index) => set({ index }), setDetail: (detail) => set({ detail }),
  setSelected: (selected) => set({ selected }), setQuery: (query) => set({ query }),
}));
const COLORS = { GET: '#1f7a3d', POST: '#1d5fa8', PUT: '#8a5a00', PATCH: '#6b3fa0', DELETE: '#b42318' };

export function Row({ e, style, onSelect, active }) {
  return (
    <div className={'row' + (active ? ' active' : '')} style={{ ...style, height: ROW_H }} onClick={() => onSelect(e.id)} data-id={e.id}>
      <div className="l1">
        <span className="m" style={{ background: COLORS[e.method] || '#555' }}>{e.method}</span>
        <span className="p">{e.path}</span><span className="t">{e.tag}</span>
      </div>
      <div className="l2">
        <span className="s">{e.summary}</span>
        {e.params.map((p, i) => <span key={i} className="chip">{p}</span>)}
        {e.responses.map((r) => <span key={r} className="rc">{r}</span>)}
      </div>
    </div>
  );
}

function JsonNode({ k, v, depth }) {
  const [open, setOpen] = useState(depth < 2);
  if (v === null || typeof v !== 'object') {
    return <div className="jn" style={{ paddingLeft: depth * 12 }}><span className="jk">{k}</span>: <span className="jv">{JSON.stringify(v)}</span></div>;
  }
  const entries = Array.isArray(v) ? v.map((x, i) => [i, x]) : Object.entries(v);
  return (
    <div className="jn" style={{ paddingLeft: depth * 12 }}>
      <span className="jt" onClick={() => setOpen(!open)}>{open ? '▾' : '▸'} <span className="jk">{k}</span> {Array.isArray(v) ? `[${entries.length}]` : `{${entries.length}}`}</span>
      {open && entries.map(([kk, vv]) => <JsonNode key={kk} k={kk} v={vv} depth={depth + 1} />)}
    </div>
  );
}

export function Detail() {
  const detail = useStore((s) => s.detail);
  if (!detail) return <div className="detail">Select an endpoint</div>;
  return (
    <div className="detail" id="detail">
      <h2><span className="m" style={{ background: COLORS[detail.method] || '#555' }}>{detail.method}</span> {detail.path}</h2>
      <p>{detail.summary}</p>
      <JsonNode k="operation" v={{ parameters: detail.parameters, requestBody: detail.requestBody, responses: detail.responses }} depth={0} />
    </div>
  );
}

function useFiltered() {
  const index = useStore((s) => s.index); const query = useStore((s) => s.query);
  return useMemo(() => {
    if (!index) return [];
    const q = query.trim().toLowerCase();
    return q ? index.filter((e) => e.path.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q)) : index;
  }, [index, query]);
}

// listMode: 'naive' renders every row; 'virtual' renders only visible rows (react-window).
export function App({ listMode, onSelect, specName }) {
  const items = useFiltered();
  const index = useStore((s) => s.index); const selected = useStore((s) => s.selected);
  const query = useStore((s) => s.query); const setQuery = useStore((s) => s.setQuery);
  useEffect(() => {
    if (!index) return;
    requestAnimationFrame(() => setTimeout(() => {
      if (!window.__listReady) { window.__listReady = performance.now(); performance.mark('list-ready'); }
    }, 0));
  }, [index]);
  return (
    <div className="app">
      <header><b>API Test Platform</b> · spec <code>{specName}</code> · <span id="count">{index ? index.length : 0} operations</span>
        <input id="search" placeholder="Filter endpoints…" value={query} onChange={(ev) => setQuery(ev.target.value)} />
      </header>
      <main>
        <section className="list" id="list">
          {!index ? <div className="loading">Loading specification…</div> :
            listMode === 'virtual'
              ? <FixedSizeList height={720} width="100%" itemCount={items.length} itemSize={ROW_H} itemKey={(i) => items[i].id} outerElementType={VirtualOuter}>
                  {({ index: i, style }) => <Row e={items[i]} style={style} onSelect={onSelect} active={items[i].id === selected} />}
                </FixedSizeList>
              : <div className="scroller" id="scroller">{items.map((e) => <Row key={e.id} e={e} onSelect={onSelect} active={e.id === selected} />)}</div>}
        </section>
        <Detail />
      </main>
    </div>
  );
}
const VirtualOuter = React.forwardRef((props, ref) => <div ref={ref} id="scroller" {...props} />);

export const CSS = `
*{box-sizing:border-box}body{margin:0;font:13px system-ui,sans-serif;color:#222}
header{display:flex;gap:12px;align-items:center;padding:10px 16px;border-bottom:1px solid #ddd}
header input{margin-left:auto;width:320px;padding:6px 8px}
main{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);height:calc(100vh - 50px)}
.list{border-right:1px solid #ddd;overflow:hidden}.scroller{height:720px;overflow:auto}
.row{padding:6px 12px;border-bottom:1px solid #eee;cursor:pointer;overflow:hidden;white-space:nowrap}
.row.active{background:#eef4ff}.l1,.l2{display:flex;gap:6px;align-items:center;overflow:hidden}
.m{color:#fff;font-weight:600;font-size:11px;padding:1px 6px;border-radius:3px}.p{font-family:monospace}
.t{color:#777;margin-left:auto}.s{color:#555}.chip{background:#f1f1f1;padding:0 5px;border-radius:8px;font-size:11px}
.rc{color:#1d5fa8;font-size:11px}.detail{padding:12px 16px;overflow:auto;font-family:monospace;font-size:12px}
.jt{cursor:pointer}.jk{color:#6b3fa0}.jv{color:#1f7a3d}.loading{padding:24px}
`;

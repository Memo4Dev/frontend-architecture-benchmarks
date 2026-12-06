// Server Component: the OpenAPI document is parsed on the server; only a light index + first detail reach the browser.
import { load, opDetail } from '../lib/server-data.mjs';
import { SPEC_DIR } from '../lib/paths.mjs';
import ClientApp from './client-app.jsx';
export const dynamic = 'force-dynamic';
export default async function Page({ searchParams }) {
  const specName = (await searchParams).spec || 'g5';
  const d = load(SPEC_DIR, specName);
  return <ClientApp index={d.index} detail={opDetail(d.spec, d.index, 0)} specName={specName} />;
}

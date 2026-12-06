import { load, opDetail } from '../../../../../lib/server-data.mjs';
import { SPEC_DIR } from '../../../../../lib/paths.mjs';
export const dynamic = 'force-dynamic';
export async function GET(req, { params }) {
  const { spec, id } = await params; const d = load(SPEC_DIR, spec);
  return Response.json(opDetail(d.spec, d.index, +id));
}

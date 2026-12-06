import { CSS } from '../shared/ui.jsx';
export const metadata = { title: 'API Test Platform (Next.js SSR)' };
export default function Layout({ children }) {
  return <html lang="en"><head><style dangerouslySetInnerHTML={{ __html: CSS }} /></head><body>{children}</body></html>;
}

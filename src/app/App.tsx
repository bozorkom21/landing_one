import { lazy, Suspense } from 'react';
import { productionUrl } from '../config/site';
const Home = lazy(() => import('../pages/Home'));
export default function App() {
  // TODO: inferred from build — only homepage was observed; other paths retain original links.
  if (location.pathname !== '/') return <main><h1>Page not recovered</h1><a href={productionUrl + location.pathname + location.search + location.hash}>Open original page</a><p><a href="/">Home</a></p></main>;
  return <Suspense fallback={<p role="status">Loading…</p>}><Home /></Suspense>;
}

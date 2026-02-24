import { Outlet, useLocation } from 'react-router';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

export function Layout() {
  const location = useLocation();
  const isLiveSession = location.pathname.startsWith('/live/');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {!isLiveSession && <Navigation />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!isLiveSession && <Footer />}
    </div>
  );
}
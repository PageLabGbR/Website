import { createBrowserRouter, Outlet } from 'react-router';
import { Sidebar } from './components/Sidebar';
import { PageBackground } from './components/PageBackground';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { Helmet } from 'react-helmet-async';

function RootLayout() {
  return (
    <div className="flex min-h-screen bg-sky-50 font-sans text-slate-800 selection:bg-sky-200">
      <Helmet>
        <title>PageLab - Ihre Website-Agentur aus Chemnitz</title>
        <meta name="description" content="Wir sind PageLab, eine starke Webdesign-Agentur aus Chemnitz. Wir bauen moderne, schnelle und SEO-optimierte Websites." />
        <html lang="de" />
      </Helmet>
      
      <PageBackground />
      
      {/* Sidebar - z-40 so it stays above content but below modals */}
      <Sidebar />
      
      {/* Main Content Area - margin-left to make room for fixed sidebar */}
      <main className="flex-1 md:ml-[280px] pb-24 md:pb-0 relative z-10">
        <Outlet />
      </main>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: 'admin/login', Component: AdminLogin },
      { path: 'admin/dashboard', Component: AdminDashboard },
      { path: 'admin', Component: () => { window.location.href = '/admin/dashboard'; return null; } },
    ],
  },
]);

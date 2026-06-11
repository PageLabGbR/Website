import { NavLink } from 'react-router';
import { Home, Info, Mail } from 'lucide-react';
import { LogoMark } from './Logo';

export function Sidebar() {
  const navItems = [
    { name: 'Start', path: '/', icon: <Home className="w-5 h-5" /> },
    { name: 'Über uns', path: '/about', icon: <Info className="w-5 h-5" /> },
    { name: 'Kontakt', path: '/contact', icon: <Mail className="w-5 h-5" /> },
  ];

  return (
    <nav className="fixed md:left-4 md:top-4 md:bottom-4 md:w-64 bottom-4 left-4 right-4 h-[72px] md:h-auto bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl z-40 flex flex-row md:flex-col overflow-hidden transition-all">
      <div className="hidden md:flex p-8 items-center gap-3 border-b border-sky-100/50">
        <div className="w-10 h-10">
          <LogoMark />
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-800">PageLab</span>
      </div>

      <div className="flex-1 p-2 md:py-8 md:px-4 flex flex-row md:flex-col items-center justify-around md:justify-start gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={item.name}
            className={({ isActive }) =>
              `flex items-center justify-center md:justify-start gap-4 p-3 md:px-4 md:py-3 rounded-2xl transition-all duration-300 font-medium ${
                isActive
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                  : 'text-slate-500 hover:bg-sky-50 hover:text-sky-600'
              }`
            }
          >
            {item.icon}
            <span className="hidden md:inline">{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="hidden md:block p-6 text-xs text-slate-400 text-center font-medium bg-white/30 backdrop-blur-md">
        © {new Date().getFullYear()} PageLab <br />
        Chemnitz
      </div>
    </nav>
  );
}

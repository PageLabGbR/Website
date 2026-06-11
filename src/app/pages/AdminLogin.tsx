import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Toaster, toast } from 'sonner';

export function AdminLogin() {
  const [password, setPassword] = useState('');
  const [totp, setTotp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, totp }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('adminToken', data.token);
        toast.success('Erfolgreich angemeldet');
        navigate('/admin/dashboard');
      } else {
        toast.error(data.error || 'Fehler bei der Anmeldung');
      }
    } catch (error) {
      toast.error('Netzwerkfehler');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <Toaster position="bottom-right" richColors />
      <div className="bg-white/70 backdrop-blur-xl border border-white/50 p-8 md:p-10 rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.04)] w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-8 text-center">Admin Login</h2>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Passwort
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-sky-50/50 border border-sky-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:bg-white transition-all text-slate-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              2FA Code (TOTP)
            </label>
            <input
              type="text"
              value={totp}
              onChange={(e) => setTotp(e.target.value)}
              className="w-full px-5 py-4 bg-sky-50/50 border border-sky-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:bg-white transition-all text-slate-800 tracking-widest"
              required
              maxLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-2xl px-8 py-4 shadow-lg shadow-sky-500/30 transition-all duration-300 disabled:opacity-70"
          >
            {isLoading ? 'Lädt...' : 'Anmelden'}
          </button>
        </form>
      </div>
    </div>
  );
}

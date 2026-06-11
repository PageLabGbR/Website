import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { Toaster, toast } from 'sonner';
import { format } from 'date-fns';
import { de } from 'date-fns/locale';

interface Appointment {
  id: number;
  client_name: string;
  email: string;
  date: string;
}

export function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const fetchAppointments = async () => {
      try {
        const response = await fetch('/api/admin/appointments', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('adminToken');
          navigate('/admin/login');
          return;
        }

        const data = await response.json();
        setAppointments(data);
      } catch (error) {
        toast.error('Fehler beim Laden der Termine');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointments();
  }, [navigate]);

  const appointmentsForSelectedDate = appointments.filter((app) => {
    if (!selectedDate) return false;
    const appDate = new Date(app.date);
    return appDate.toDateString() === selectedDate.toDateString();
  });

  const bookedDays = appointments.map(app => new Date(app.date));

  return (
    <div className="max-w-6xl mx-auto px-8 py-24">
      <Toaster position="bottom-right" richColors />
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
          Admin Dashboard
        </h1>
        <button
          onClick={() => {
            localStorage.removeItem('adminToken');
            navigate('/admin/login');
          }}
          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-xl text-slate-700 font-medium transition-colors"
        >
          Abmelden
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white/70 backdrop-blur-xl border border-white/50 p-8 rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.04)] flex justify-center">
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            locale={de}
            modifiers={{ booked: bookedDays }}
            modifiersStyles={{
              booked: { fontWeight: 'bold', color: '#0ea5e9', border: '2px solid #e0f2fe' }
            }}
            className="text-slate-800 p-4"
          />
        </div>

        <div className="bg-white/70 backdrop-blur-xl border border-white/50 p-8 rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.04)]">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Termine für {selectedDate ? format(selectedDate, 'dd. MMMM yyyy', { locale: de }) : '...'}
          </h2>

          {isLoading ? (
            <p className="text-slate-500">Lädt...</p>
          ) : appointmentsForSelectedDate.length > 0 ? (
            <div className="space-y-4">
              {appointmentsForSelectedDate.map((app) => (
                <div key={app.id} className="p-4 bg-sky-50 rounded-2xl border border-sky-100">
                  <h3 className="font-semibold text-slate-800">{app.client_name}</h3>
                  <a href={`mailto:${app.email}`} className="text-sm text-sky-600 hover:underline">{app.email}</a>
                  <p className="text-xs text-slate-500 mt-2">
                    Uhrzeit: {format(new Date(app.date), 'HH:mm')} Uhr
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500">Keine Termine an diesem Tag.</p>
          )}
        </div>
      </div>
    </div>
  );
}

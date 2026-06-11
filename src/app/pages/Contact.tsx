import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { toast, Toaster } from 'sonner';
import { Send, MapPin, Phone, Mail } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';
import { useEffect } from 'react';

export function Contact() {
  const [state, handleSubmit] = useForm('xqenjvzv');

  useEffect(() => {
    if (state.succeeded) {
      toast.success('Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns in Kürze!');
      // Assuming a form reset isn't strictly necessary with state.succeeded condition below,
      // but Formspree handles the submission state cleanly.
    }
  }, [state.succeeded]);

  return (
    <>
      <Helmet>
        <title>Kontakt | PageLab</title>
        <meta name="description" content="Kontaktieren Sie PageLab in Chemnitz für Ihr nächstes Web-Projekt. Wir freuen uns auf Ihre Nachricht." />
      </Helmet>
      
      <Toaster position="bottom-right" richColors />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-8 py-24 lg:py-32"
      >
        <div className="mb-16">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-800 tracking-tight mb-6">
            Lass uns <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">sprechen</span>.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl">
            Bereit für ein neues Web-Projekt? Schreiben Sie uns eine Nachricht und wir evaluieren gemeinsam Ihre Möglichkeiten.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white/70 backdrop-blur-xl border border-white/50 p-8 md:p-10 rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.04)]">
            {state.succeeded ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Vielen Dank!</h3>
                <p className="text-slate-600">Wir haben Ihre Nachricht erhalten und melden uns in Kürze bei Ihnen.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                    Name / Unternehmen
                  </label>
                  <input
                    name="name"
                    id="name"
                    required
                    className="w-full px-5 py-4 bg-sky-50/50 border border-sky-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:bg-white transition-all text-slate-800"
                    placeholder="Max Mustermann"
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                    E-Mail Adresse
                  </label>
                  <input
                    name="email"
                    id="email"
                    type="email"
                    required
                    className="w-full px-5 py-4 bg-sky-50/50 border border-sky-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:bg-white transition-all text-slate-800"
                    placeholder="max@beispiel.de"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                    Ihre Nachricht
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={5}
                    className="w-full px-5 py-4 bg-sky-50/50 border border-sky-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:bg-white transition-all text-slate-800 resize-none"
                    placeholder="Beschreiben Sie kurz Ihr Projekt..."
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full group flex items-center justify-center gap-2 px-8 py-4 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-2xl shadow-lg shadow-sky-500/30 transition-all duration-300 active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
                >
                  {state.submitting ? 'Wird gesendet...' : 'Nachricht senden'}
                  {!state.submitting && <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-10 lg:pt-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-8">Kontaktinformationen</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-lg">Unser Büro</h4>
                    <p className="text-slate-600 mt-1">
                      Technologie Campus 1<br />
                      09126 Chemnitz<br />
                      Deutschland
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-lg">E-Mail</h4>
                    <a href="mailto:hallo@pagelab.de" className="text-slate-600 mt-1 hover:text-sky-600 transition-colors">
                      hallo@pagelab.de
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-lg">Telefon</h4>
                    <a href="tel:+493711234567" className="text-slate-600 mt-1 hover:text-sky-600 transition-colors">
                      +49 (0) 371 1234567
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-800 rounded-3xl text-white mt-auto">
              <h4 className="font-semibold text-xl mb-3">Interesse an einer Karriere bei uns?</h4>
              <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                Wir sind immer auf der Suche nach talentierten Designern und Entwicklern in Chemnitz.
              </p>
              <a href="#" className="inline-flex font-semibold text-sky-400 hover:text-sky-300 transition-colors">
                Offene Stellen ansehen →
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

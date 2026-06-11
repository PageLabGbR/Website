import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { toast, Toaster } from 'sonner';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export function Contact() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form data:', data);
    toast.success('Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns in Kürze!');
    reset();
  };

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
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                  Name / Unternehmen
                </label>
                <input
                  {...register('name', { required: true })}
                  id="name"
                  className="w-full px-5 py-4 bg-sky-50/50 border border-sky-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:bg-white transition-all text-slate-800"
                  placeholder="Max Mustermann"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                  E-Mail Adresse
                </label>
                <input
                  {...register('email', { required: true })}
                  id="email"
                  type="email"
                  className="w-full px-5 py-4 bg-sky-50/50 border border-sky-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:bg-white transition-all text-slate-800"
                  placeholder="max@beispiel.de"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                  Ihre Nachricht
                </label>
                <textarea
                  {...register('message', { required: true })}
                  id="message"
                  rows={5}
                  className="w-full px-5 py-4 bg-sky-50/50 border border-sky-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:bg-white transition-all text-slate-800 resize-none"
                  placeholder="Beschreiben Sie kurz Ihr Projekt..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group flex items-center justify-center gap-2 px-8 py-4 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-2xl shadow-lg shadow-sky-500/30 transition-all duration-300 active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
              >
                {isSubmitting ? 'Wird gesendet...' : 'Nachricht senden'}
                {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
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

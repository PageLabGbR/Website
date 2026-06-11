import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { Target, Users, Zap } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <>
      <Helmet>
        <title>Über uns | PageLab</title>
        <meta name="description" content="Lernen Sie das Team hinter PageLab kennen. Ihre Website-Agentur für starkes Design und clevere Technik aus Chemnitz." />
      </Helmet>
      
      <motion.div
        variants={containerVars}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto px-8 py-24 lg:py-32"
      >
        <motion.div variants={itemVars} className="mb-16">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-800 tracking-tight mb-6">
            Wir sind <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">PageLab</span>.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
            Eine junge, ambitionierte Website-Agentur direkt aus dem Herzen von Chemnitz. Wir verbinden pixelgenaues, helles Design mit modernster Web-Technologie.
          </p>
        </motion.div>

        {/* Image Grid */}
        <motion.div variants={itemVars} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_8px_30px_rgb(0,0,0,0.06)] relative group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjcmVhdGl2ZSUyMGFnZW5jeSUyMG9mZmljZXxlbnwxfHx8fDE3ODA5ODg1Njd8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="PageLab Modern Office in Chemnitz"
              className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_8px_30px_rgb(0,0,0,0.06)] relative group mt-8 md:mt-16">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1587440871875-191322ee64b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMGRlc2lnbiUyMGRlc2t8ZW58MXx8fHwxNzgxMTg3NTQwfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="PageLab Team Collaboration"
              className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div variants={itemVars}>
          <h2 className="text-3xl font-bold text-slate-800 mb-12">Unsere Werte</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/60 backdrop-blur-sm rounded-3xl border border-sky-50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Fokus</h3>
              <p className="text-slate-600">
                Wir konzentrieren uns auf das Wesentliche. Keine unnötigen Features, sondern maßgeschneiderte Lösungen, die performen.
              </p>
            </div>
            
            <div className="p-8 bg-white/60 backdrop-blur-sm rounded-3xl border border-sky-50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Performance</h3>
              <p className="text-slate-600">
                Lighthouse-Scores von über 90 sind bei uns Standard. Schnelle Ladezeiten bedeuten glückliche Nutzer und besseres Ranking.
              </p>
            </div>

            <div className="p-8 bg-white/60 backdrop-blur-sm rounded-3xl border border-sky-50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-600 mb-6">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Zusammenhalt</h3>
              <p className="text-slate-600">
                Als Team in Chemnitz arbeiten wir eng mit unseren Kunden zusammen, um Visionen transparent und nahbar umzusetzen.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}

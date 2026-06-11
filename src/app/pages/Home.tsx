import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { LogoMark } from '../components/Logo';
import { ArrowRight, Sparkles, Code, Search, MonitorSmartphone, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';
import { Canvas, useFrame } from '@react-three/fiber';
import { useLoader } from '@react-three/fiber';
import { OBJLoader } from 'three-stdlib';
import { MTLLoader } from 'three-stdlib';
import * as THREE from 'three';

const Model = ({ rotateX, rotateY, scale, y }: any) => {
  const group = useRef<THREE.Group>(null);

  const materials = useLoader(MTLLoader, '/model.mtl');
  const obj = useLoader(OBJLoader, '/model.obj', (loader) => {
    materials.preload();
    loader.setMaterials(materials);
  });

  useFrame(() => {
    if (group.current) {
      group.current.rotation.x = THREE.MathUtils.degToRad(rotateX.get());
      group.current.rotation.y = THREE.MathUtils.degToRad(rotateY.get());
      group.current.scale.setScalar(scale.get() * 0.05); // Adjust multiplier as needed for the model
      group.current.position.y = y.get() * 0.01;
    }
  });

  return (
    <group ref={group}>
      <primitive object={obj} />
    </group>
  );
};

function ScoreCircle({ title, score }: { title: string, score: number }) {
  return (
    <div className="flex flex-col items-center gap-4 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
          <path
            className="text-white/10"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <motion.path
            initial={{ strokeDasharray: "0, 100" }}
            whileInView={{ strokeDasharray: `${score}, 100` }}
            transition={{ duration: 2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-green-400"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            strokeLinecap="round"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <span className="absolute text-2xl font-bold text-white">{score}</span>
      </div>
      <span className="text-sm text-slate-300 font-medium tracking-wide">{title}</span>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-slate-100 hover:shadow-[0_20px_60px_rgba(14,165,233,0.1)] hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">
      <div className="w-16 h-16 bg-sky-50 text-sky-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}

export function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll within the 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Scrollytelling Mapping
  const rotateX = useTransform(scrollYProgress, [0.1, 0.45, 0.8], [0, -15, 0]);
  const rotateY = useTransform(scrollYProgress, [0.1, 0.8], [0, 360]);

  // Scale down the logo slightly to make room for text
  const logoScale = useTransform(scrollYProgress, [0.7, 0.85], [1.2, 0.8]);
  // Move logo up slightly
  const logoY = useTransform(scrollYProgress, [0.75, 0.85], [0, -40]);

  // Text Left Animation
  const leftTextX = useTransform(scrollYProgress, [0.8, 0.9], [-200, 0]);
  const leftTextOpacity = useTransform(scrollYProgress, [0.8, 0.9], [0, 1]);

  // Text Right Animation
  const rightTextX = useTransform(scrollYProgress, [0.8, 0.9], [200, 0]);
  const rightTextOpacity = useTransform(scrollYProgress, [0.8, 0.9], [0, 1]);

  // Buttons Bottom Animation
  const buttonsY = useTransform(scrollYProgress, [0.85, 0.95], [100, 0]);
  const buttonsOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
  const buttonsScale = useTransform(scrollYProgress, [0.85, 0.95], [0.8, 1]);

  return (
    <div className="w-full flex flex-col">
      {/* 1. SCROLLYTELLING HERO (400vh) */}
      <div ref={containerRef} className="relative h-[400vh] w-full">
        {/* Sticky container that holds the viewport visuals */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          
          {/* The 3D Logo Element */}
          <div className="relative z-20 w-full h-[60vh] md:h-[80vh]">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <Model rotateX={rotateX} rotateY={rotateY} scale={logoScale} y={logoY} />
            </Canvas>
          </div>

          {/* Text Container */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-16 lg:px-32">
            {/* Left Text */}
            <motion.div
              style={{ x: leftTextX, opacity: leftTextOpacity }}
              className="flex-1 max-w-sm"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight leading-tight mb-4">
                Starkes <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
                  Design.
                </span>
              </h1>
              <p className="text-slate-600 text-lg font-medium">
                Für Marken, die im Gedächtnis bleiben wollen.
              </p>
            </motion.div>

            {/* Right Text */}
            <motion.div
              style={{ x: rightTextX, opacity: rightTextOpacity }}
              className="flex-1 max-w-sm text-right"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight leading-tight mb-4">
                Clevere <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-400">
                  Technik.
                </span>
              </h2>
              <p className="text-slate-600 text-lg font-medium">
                Aus Chemnitz für die digitale Welt von morgen.
              </p>
            </motion.div>
          </div>

          {/* Bottom Buttons Container */}
          <motion.div
            style={{ y: buttonsY, opacity: buttonsOpacity, scale: buttonsScale }}
            className="absolute bottom-20 left-0 right-0 flex items-center justify-center gap-6 pointer-events-auto"
          >
            <Link
              to="/contact"
              className="group relative flex items-center justify-center gap-2 px-8 py-4 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-2xl shadow-[0_8px_30px_rgb(14,165,233,0.3)] hover:shadow-[0_8px_40px_rgb(14,165,233,0.5)] transition-all duration-300 active:scale-95"
            >
              <Sparkles className="w-5 h-5" />
              Projekt starten
            </Link>
            <Link
              to="/about"
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-sky-50 text-slate-800 font-semibold rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-sky-100 transition-all duration-300 active:scale-95"
            >
              Über uns
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]),
              y: useTransform(scrollYProgress, [0, 0.05], [0, 20])
            }}
            className="absolute bottom-10 flex flex-col items-center gap-2 text-sky-600 font-medium"
          >
            <span className="text-sm uppercase tracking-widest">Scrollen</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-5 h-8 border-2 border-sky-600 rounded-full flex justify-center p-1"
            >
              <div className="w-1 h-2 bg-sky-600 rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 2. CONTENT BELOW THE HERO */}
      <div className="relative z-30 w-full bg-slate-50 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.05)] pt-32 pb-32 px-8 md:px-16 lg:px-32 flex flex-col gap-40">
        
        {/* Services Section */}
        <section className="flex flex-col items-center max-w-7xl mx-auto w-full gap-16">
          <div className="text-center">
            <h3 className="text-sky-500 font-bold tracking-widest uppercase text-sm mb-4">Unsere Expertise</h3>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">Was wir für dich tun.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <ServiceCard 
              icon={<MonitorSmartphone className="w-8 h-8" />} 
              title="Webdesign" 
              desc="Maßgeschneiderte, moderne Websites im starken Design. Optimiert für alle Endgeräte und Bildschirmgrößen." 
            />
            <ServiceCard 
              icon={<Code className="w-8 h-8" />} 
              title="Entwicklung" 
              desc="Sauberer, performanter Code mit modernen Frameworks. Skalierbar, sicher und auf dem neuesten Stand der Technik." 
            />
            <ServiceCard 
              icon={<Search className="w-8 h-8" />} 
              title="SEO & Sichtbarkeit" 
              desc="Gefunden werden, wo es zählt. Wir optimieren Struktur, Content und Performance für Google und Co." 
            />
          </div>
        </section>

        {/* Lighthouse / Performance Section */}
        <section className="flex flex-col xl:flex-row items-center justify-between max-w-7xl mx-auto w-full gap-16 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-10 md:p-16 shadow-2xl overflow-hidden relative">
          {/* Decorative BG element */}
          <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-sky-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          
          <div className="flex-1 relative z-10">
            <h3 className="text-sky-400 font-bold tracking-widest uppercase text-sm mb-4">Performance pur</h3>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Lighthouse-Scores <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-400">
                immer über 90.
              </span>
            </h2>
            <p className="text-slate-300 text-lg mb-10 max-w-lg leading-relaxed">
              Wir bauen keine langsamen Seiten. Jedes Projekt von PageLab ist kompromisslos auf maximale Geschwindigkeit, Barrierefreiheit und Suchmaschinenoptimierung getrimmt.
            </p>
            <ul className="flex flex-col gap-5">
              {[
                'Blitzschnelle Ladezeiten für alle User', 
                'Perfekte Barrierefreiheit (a11y)', 
                'Saubere Code-Struktur & Best Practices'
              ].map(text => (
                <li key={text} className="flex items-center gap-4 text-white font-medium text-lg">
                  <CheckCircle className="text-sky-400 w-6 h-6 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 w-full grid grid-cols-2 gap-6 relative z-10 max-w-lg">
            <ScoreCircle title="Performance" score={98} />
            <ScoreCircle title="Accessibility" score={100} />
            <ScoreCircle title="Best Practices" score={100} />
            <ScoreCircle title="SEO" score={100} />
          </div>
        </section>
        
        {/* Call to Action Section */}
        <section className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">
            Bereit für den nächsten Schritt?
          </h2>
          <p className="text-slate-600 text-xl max-w-2xl">
            Lass uns gemeinsam herausfinden, wie wir dein nächstes digitales Projekt zum Erfolg machen können.
          </p>
          <Link
            to="/contact"
            className="group mt-4 relative flex items-center justify-center gap-3 px-10 py-5 bg-sky-500 hover:bg-sky-600 text-white text-lg font-bold rounded-2xl shadow-[0_8px_30px_rgb(14,165,233,0.3)] hover:shadow-[0_8px_40px_rgb(14,165,233,0.5)] transition-all duration-300 hover:-translate-y-1"
          >
            <Sparkles className="w-6 h-6" />
            Projekt anfragen
          </Link>
        </section>

      </div>
    </div>
  );
}

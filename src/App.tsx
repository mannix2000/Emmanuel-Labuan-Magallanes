/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Download, 
  ExternalLink, 
  ChevronRight,
  Code2,
  Database,
  Globe,
  Cpu,
  Shield,
  BarChart3,
  User,
  ArrowUpRight,
  MapPin
} from "lucide-react";
import { PORTFOLIO_DATA } from "./constants";

// --- Components ---

/**
 * Magnetic element effect
 */
function Magnetic({ children }: { children: React.ReactNode, key?: React.Key }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

// --- Main Application ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-primary text-slate-900 font-serif selection:bg-slate-200 selection:text-black overflow-hidden cursor-none">
      {/* Custom Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-slate-900/50 z-[9999] pointer-events-none mix-blend-difference hidden md:block"
        animate={{ 
          x: mousePosition.x - 16, 
          y: mousePosition.y - 16,
          scale: isHovering ? 2.5 : 1,
          backgroundColor: isHovering ? "rgba(16, 185, 129, 0.1)" : "transparent"
        }}
        transition={{ type: "spring", damping: 20, stiffness: 200, mass: 0.5 }}
      />

      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-400 z-[100] origin-left shadow-[0_0_10px_rgba(52,211,153,0.5)]"
        style={{ scaleX }}
      />

      <Navbar onHover={setIsHovering} />
      
      <main>
        <Hero />
        <div className="max-w-7xl mx-auto px-6 space-y-48 pb-48">
          <About onHover={setIsHovering} />
          <Skills onHover={setIsHovering} />
          <Projects onHover={setIsHovering} />
          <Certificates onHover={setIsHovering} />
          <References onHover={setIsHovering} />
          <Contact onHover={setIsHovering} />
        </div>
      </main>

      <Footer onHover={setIsHovering} />
    </div>
  );
}

function Navbar({ onHover }: { onHover: (h: boolean) => void }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-8 px-6 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Magnetic>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-emerald-400 rounded-lg shadow-lg shadow-indigo-500/20 flex items-center justify-center text-white font-bold text-lg">EM</div>
            <div className="font-display font-black text-xl tracking-tighter text-white">
              EMMANUEL<span className="text-emerald-400">.</span>
            </div>
          </motion.div>
        </Magnetic>

        <div className="hidden md:flex items-center gap-1.5 p-1.5 bg-white/70 backdrop-blur-xl border border-slate-200 rounded-full shadow-lg">
          {['About', 'Skills', 'Projects', 'Certificates'].map((item) => (
            <Magnetic key={item}>
              <a 
                href={`#${item.toLowerCase()}`}
                onMouseEnter={() => onHover(true)}
                onMouseLeave={() => onHover(false)}
                className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-black hover:bg-slate-100 rounded-full transition-all"
              >
                {item}
              </a>
            </Magnetic>
          ))}
          <Magnetic>
            <a 
              href="#contact"
              onMouseEnter={() => onHover(true)}
              onMouseLeave={() => onHover(false)}
              className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-all shadow-lg"
            >
              Hire Me
            </a>
          </Magnetic>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-primary">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[-10%] left-[10%] w-[50vw] h-[50vw] bg-indigo-500/[0.03] rounded-full blur-[150px]" 
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-[0%] right-[10%] w-[40vw] h-[40vw] bg-emerald-500/[0.03] rounded-full blur-[120px]" 
        />
      </div>

      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-slate-200 bg-white/50 text-emerald-700 text-xs uppercase font-bold tracking-[0.3em] rounded-full mb-8 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {PORTFOLIO_DATA.status}
          </span>
          
          <h1 className="text-[12vw] md:text-[8vw] font-display font-black leading-[0.9] mb-10 tracking-tighter text-slate-900">
            <div className="overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: "circOut" }}
                className="inline-block"
              >
                CRAFTING
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.1, ease: "circOut" }}
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-indigo-900 to-emerald-600 bg-[length:200%_auto] animate-[gradient_8s_linear_infinite]"
              >
                HIGH-PERFORMING
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
                className="inline-block"
              >
                WEB SYSTEMS
              </motion.span>
            </div>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-700 text-lg md:text-xl font-light leading-relaxed mb-12">
            Helping businesses bring ideas to life by developing 
            <span className="text-slate-900 font-medium"> scalable web solutions</span> with 
            <span className="text-emerald-700 font-medium font-bold"> PHP</span>, 
            <span className="text-emerald-700 font-medium font-bold"> Laravel</span>, and 
            <span className="text-emerald-700 font-medium font-bold"> React</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Magnetic>
              <a
                href="#projects"
                className="group px-10 py-4 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-black/10"
              >
                Featured Architecture 
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </Magnetic>
            <Magnetic>
              <button className="px-10 py-4 border border-slate-300 hover:border-slate-400 text-slate-800 font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-3 transition-all">
                Download Resume <Download className="w-4 h-4" />
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 flex flex-col items-center gap-3 opacity-40"
      >
        <span className="text-xs font-bold uppercase tracking-[0.4em] text-slate-500">Scroll</span>
        <div className="w-[1px] h-10 bg-slate-300" />
      </motion.div>
    </section>
  );
}

function About({ onHover }: { onHover: (h: boolean) => void }) {
  return (
    <section id="about" className="py-20 scroll-mt-32">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-2 group">
            <img 
              src="https://picsum.photos/seed/mannix_sleek/1200/1500"
              alt="Emmanuel L. Magallanes"
              className="w-full h-full object-cover rounded-xl transition-all duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <motion.div 
            whileHover={{ y: -5 }}
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="absolute -bottom-8 -right-8 p-10 bg-white border border-slate-200 text-slate-900 rounded-2xl shadow-2xl cursor-pointer"
          >
            <div className="font-display font-black text-6xl leading-none text-emerald-700">07+</div>
            <div className="text-xs uppercase tracking-widest font-bold text-slate-500 mt-2">Core Tech Proficiencies</div>
          </motion.div>
        </motion.div>

        <div className="space-y-10">
          <div className="space-y-6">
            <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-emerald-700 flex items-center gap-3">
              <span className="w-10 h-px bg-emerald-700/30" />
              Technical Foundation
            </h2>
            <h3 className="text-5xl md:text-6xl font-black tracking-tighter leading-[1] text-slate-900">
              CRAFTING<br />
              <span className="text-slate-400">USER-CENTRIC</span><br />
              SOLUTIONS.
            </h3>
          </div>
          
          <p className="text-slate-700 text-xl leading-relaxed font-light max-w-xl italic">
            {PORTFOLIO_DATA.about}
          </p>

          <div className="grid grid-cols-2 gap-10 pt-10 border-t border-slate-200">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Status</div>
              <p className="text-lg font-semibold text-slate-900">Available For Work</p>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Base</div>
              <p className="text-lg font-semibold text-slate-900">Philippines</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills({ onHover }: { onHover: (h: boolean) => void }) {
  return (
    <section id="skills" className="py-20 scroll-mt-32">
      <div className="mb-20">
        <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-emerald-700 mb-4">Technical Arsenal</h2>
        <h3 className="text-6xl font-black tracking-tighter text-slate-900 overflow-hidden">TOOLS OF THE TRADE.</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {[
          { title: "Laravel", area: "Backend", color: "text-red-600", icon: <Code2 /> },
          { title: "PHP", area: "Core", color: "text-indigo-600", icon: <Code2 /> },
          { title: "React", area: "Frontend", color: "text-blue-600", icon: <Globe /> },
          { title: "Node.js", area: "Runtime", color: "text-emerald-600", icon: <Database /> },
          { title: "Python", area: "Scripts", color: "text-yellow-600", icon: <Cpu /> },
          { title: "MySQL", area: "Database", color: "text-cyan-600", icon: <Database /> },
          { title: "WordPress", area: "CMS", color: "text-slate-600", icon: <Globe /> },
        ].map((skill, index) => (
          <motion.div
            key={skill.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="p-8 bg-white border border-slate-200 rounded-xl hover:border-slate-400 transition-all group flex flex-col justify-between aspect-square shadow-sm"
          >
            <div className={`text-xs font-mono mb-4 ${skill.color}`}>0{index + 1}</div>
            <div>
              <h4 className="text-lg font-bold text-slate-900 mb-1">{skill.title}</h4>
              <p className="text-xs uppercase tracking-widest text-slate-500 group-hover:text-slate-700 transition-colors">{skill.area}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects({ onHover }: { onHover: (h: boolean) => void }) {
  return (
    <section id="projects" className="py-20 scroll-mt-32">
      <div className="flex items-center justify-between mb-20">
        <h2 className="text-lg font-bold text-slate-900">Featured Architecture</h2>
        <div className="h-px bg-slate-300 flex-1 mx-6 opacity-50" />
        <span className="text-xs text-slate-500 uppercase tracking-[0.3em]">Selected Digital Products</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.projects.map((project, index) => (
          <motion.div 
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="bg-white border border-slate-200 p-8 rounded-2xl group hover:border-emerald-600/50 transition-all flex flex-col shadow-sm"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-50 mb-8 flex items-center justify-center text-emerald-700 font-mono text-xs border border-slate-100">
              0{index + 1}
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-700 transition-colors">{project.title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed mb-10 flex-1">{project.details}</p>
            
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <span className="text-xs uppercase tracking-widest font-bold text-slate-400">{project.description}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Certificates({ onHover }: { onHover: (h: boolean) => void }) {
  return (
    <section id="certificates" className="py-20 scroll-mt-32">
      <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-500 mb-10">Credentials & Validations</h2>
      <div className="grid md:grid-cols-3 gap-12">
        {PORTFOLIO_DATA.certificates.map((cert) => (
          <div key={cert.title} className="flex gap-4 items-start group">
            <div className={`w-2.5 h-2.5 mt-1.5 rounded-full shrink-0 shadow-sm ${
              cert.title.includes('Hardware') ? 'bg-emerald-600' : 
              cert.title.includes('Cyber') ? 'bg-indigo-600' : 'bg-purple-600'
            }`} />
            <div onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)}>
              <h4 className="text-slate-900 text-lg font-bold group-hover:text-emerald-700 transition-colors">{cert.title}</h4>
              <p className="text-sm text-slate-700 mt-2 font-light leading-relaxed">{cert.description}</p>
              <div className="text-xs text-slate-500 uppercase tracking-widest mt-4 font-bold">{cert.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function References({ onHover }: { onHover: (h: boolean) => void }) {
  return (
    <section className="py-20">
      <h2 className="text-lg font-bold text-slate-900 mb-10">Vouching Professionals</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.references.map((ref, index) => (
          <motion.div
            key={ref.email}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-6 group hover:border-slate-300 transition-colors shadow-sm"
          >
            <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm tracking-tighter">
              {ref.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-0.5">{ref.name}</h4>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{ref.role}</p>
              <div className="flex gap-4 mt-2">
                <a href={`mailto:${ref.email}`} className="text-xs text-emerald-700/80 hover:text-emerald-700 transition-colors font-mono tracking-tight">{ref.email}</a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact({ onHover }: { onHover: (h: boolean) => void }) {
  return (
    <section id="contact" className="py-20 scroll-mt-32">
      <div className="grid lg:grid-cols-2 gap-12 bg-white border border-slate-200 rounded-3xl p-10 md:p-20 overflow-hidden relative shadow-xl shadow-black/5">
        {/* Subtle accent line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-600/50 to-transparent" />
        
        <div className="space-y-10 relative z-10">
          <div className="space-y-4">
            <h2 className="text-emerald-700 text-xs font-bold uppercase tracking-[0.4em]">Direct Line</h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 leading-none">LET'S START.<br /><span className="text-slate-300">TOGETHER.</span></h3>
          </div>
          
          <div className="space-y-6">
            <div onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)} className="group cursor-pointer">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-widest block mb-2">Email:</span>
              <a href={`mailto:${PORTFOLIO_DATA.email}`} className="text-2xl md:text-3xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors border-b border-slate-100 pb-2 inline-block">
                {PORTFOLIO_DATA.email}
              </a>
            </div>
            <div onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)} className="group cursor-pointer">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-widest block mb-2">Phone:</span>
              <a href={`tel:${PORTFOLIO_DATA.phone}`} className="text-2xl md:text-3xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors border-b border-slate-100 pb-2 inline-block">
                {PORTFOLIO_DATA.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center lg:justify-end">
          <Magnetic>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => onHover(true)}
              onMouseLeave={() => onHover(false)}
              className="w-48 h-48 md:w-64 md:h-64 bg-slate-900 rounded-full flex items-center justify-center shadow-2xl relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-emerald-600 scale-0 group-hover:scale-100 transition-transform duration-700 origin-center rounded-full" />
              <span className="relative z-10 text-white font-black text-xl tracking-tighter uppercase">Say Hello</span>
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

function Footer({ onHover }: { onHover: (h: boolean) => void }) {
  return (
    <footer className="py-20 border-t border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
          <div 
             onMouseEnter={() => onHover(true)}
             onMouseLeave={() => onHover(false)}
             className="flex items-center gap-3 cursor-pointer"
          >
             <div className="w-8 h-8 bg-slate-900 rounded font-bold text-white flex items-center justify-center text-xs">EM</div>
             <div className="font-display font-black text-xl tracking-tighter text-slate-900">EMMANUEL<span className="text-emerald-600">.</span></div>
          </div>
          
          <div className="flex gap-10">
            {['About', 'Projects', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-black transition-colors">
                {link}
              </a>
            ))}
          </div>

          <div className="flex gap-4">
             {[Github, Linkedin, Mail].map((Icon, i) => (
               <a 
                 key={i}
                 href="#" 
                 onMouseEnter={() => onHover(true)}
                 onMouseLeave={() => onHover(false)}
                 className="w-10 h-10 rounded shadow-sm border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all bg-white"
                >
                 <Icon className="w-5 h-5" />
               </a>
             ))}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200 opacity-50">
           <p className="text-xs font-bold uppercase tracking-widest text-slate-700">© {new Date().getFullYear()} Emmanuel L. Magallanes</p>
           <p className="text-xs font-bold uppercase tracking-widest text-slate-700">Minimalist & High-Performance Architecture</p>
        </div>
      </div>
    </footer>
  );
}
